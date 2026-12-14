--!strict
--[[
	PlayerState: the wallet, the coin multiplier, leaderstats and the public snapshot that is
	replicated to each client. Every change to a profile ends with PlayerState.push(player).

	It also owns the progressive UI reveal flags (profile.onboarding): the shop button appears
	once the first upgrade is affordable, the rebirth button once a rebirth is within reach,
	and everything else only after onboarding is complete.
]]

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Formulas = require(ReplicatedStorage.Shared.Formulas)
local Types = require(ReplicatedStorage.Shared.Types)

local Analytics = require(script.Parent.Analytics)
local DataService = require(script.Parent.DataService)
local Goals = require(script.Parent.Goals)
local LiveConfig = require(script.Parent.LiveConfig)
local Remotes = require(script.Parent.Remotes)
local Session = require(script.Parent.Session)

local PlayerState = {}

-- Called with (player, profileData) after every push. Used by cosmetic services.
PlayerState.onPush = {} :: { (Player, Types.ProfileData) -> () }

local stateUpdate = Remotes.event("StateUpdate")

function PlayerState.today(): number
	return os.time() // 86400
end

-- Total multiplier applied to coins earned from a jump.
function PlayerState.coinMultiplier(player: Player): number
	local profile = DataService.get(player)
	if not profile then
		return 1
	end
	local data = profile.data
	local session = Session.get(player)
	local additive = 1
	local sled = Config.Sleds[data.equippedSled]
	if sled then
		additive += sled.coinBonus
	end
	if session.friendBoost then
		additive += Config.Coins.FriendBoost
	end
	local multiplier = Formulas.rebirthMultiplier(data.rebirths) * additive
	if session.passes.DoubleCoins then
		multiplier *= Config.Coins.PassMultiplier
	end
	return multiplier * LiveConfig.eventMultiplier() * LiveConfig.get("CoinMultiplier")
end

-- What one typical jump is worth to this player (scales rewards and coin packs).
function PlayerState.jumpValue(player: Player): number
	local profile = DataService.get(player)
	if not profile then
		return Config.MinJumpValue
	end
	-- Event multipliers are deliberately excluded so rewards do not spike during events.
	local base = PlayerState.coinMultiplier(player) / LiveConfig.eventMultiplier()
	return Formulas.jumpValue(profile.data.best, base)
end

local function updateLeaderstats(player: Player, data: Types.ProfileData)
	local folder = player:FindFirstChild("leaderstats")
	if not folder then
		return
	end
	local best = folder:FindFirstChild("Best")
	local coins = folder:FindFirstChild("Coins")
	local rebirths = folder:FindFirstChild("Rebirths")
	if best and best:IsA("IntValue") then
		best.Value = math.floor(data.best)
	end
	if coins and coins:IsA("IntValue") then
		coins.Value = math.floor(data.coins)
	end
	if rebirths and rebirths:IsA("IntValue") then
		rebirths.Value = data.rebirths
	end
end

function PlayerState.setupLeaderstats(player: Player)
	if player:FindFirstChild("leaderstats") then
		return
	end
	local folder = Instance.new("Folder")
	folder.Name = "leaderstats"
	for _, name in { "Best", "Coins", "Rebirths" } do
		local value = Instance.new("IntValue")
		value.Name = name
		value.Parent = folder
	end
	folder.Parent = player
end

-- Updates the sticky reveal flags and the onboarding-complete state.
local function refreshOnboarding(player: Player, data: Types.ProfileData)
	local onboarding = data.onboarding
	local tier = Formulas.mountainTier(data.rebirths)

	if not onboarding.shopRevealed and data.stats.jumps >= 1 then
		local _, cost = Formulas.cheapestUpgrade(data.upgrades, tier)
		if data.coins >= cost then
			onboarding.shopRevealed = true
			Analytics.funnel(player, "09_FirstUpgradeAffordable")
		end
	end

	if not onboarding.rebirthRevealed then
		local cost = Formulas.rebirthCost(data.rebirths)
		if data.rebirths > 0 or data.coins >= cost * Config.Onboarding.RebirthRevealFraction then
			onboarding.rebirthRevealed = true
		end
	end

	if not onboarding.complete then
		local jumps = data.stats.jumps
		local learned = jumps >= Config.Onboarding.CompleteAfterJumps and onboarding.usedUpgrade
		if learned or jumps >= Config.Onboarding.ForceCompleteJumps then
			onboarding.complete = true
			onboarding.shopRevealed = true
			Analytics.funnel(player, "12_FirstMajorMilestone")
		end
	end
end

function PlayerState.build(player: Player): Types.PublicState?
	local profile = DataService.get(player)
	if not profile then
		return nil
	end
	local data = profile.data
	local session = Session.get(player)
	refreshOnboarding(player, data)
	Goals.refresh(data, PlayerState.jumpValue(player))

	local today = PlayerState.today()
	local onboarding = data.onboarding
	local offersAt = -1
	if onboarding.complete then
		offersAt = if data.stats.sessions > 1 then 0 else session.joinedAt + Config.Onboarding.OfferDelaySeconds
	end
	-- A missed day pauses the streak, it never resets it.
	local nextStreak = data.daily.streak % #Config.Daily + 1

	return {
		coins = data.coins,
		best = data.best,
		rebirths = data.rebirths,
		tier = Formulas.mountainTier(data.rebirths),
		course = Formulas.activeCourse(data.course, data.best, data.rebirths),
		upgrades = data.upgrades,
		sleds = data.sleds,
		equippedSled = data.equippedSled,
		megaLaunches = data.megaLaunches,
		settings = data.settings,
		passes = session.passes,
		multiplier = PlayerState.coinMultiplier(player),
		daily = { canClaim = data.daily.lastDay < today, streak = data.daily.streak, nextDay = nextStreak },
		playtime = { joinedAt = session.joinedAt, claimed = session.playtimeClaimed },
		friendBoost = session.friendBoost,
		isAdmin = session.isAdmin,
		jumps = data.stats.jumps,
		tunables = LiveConfig.all(),
		style = data.style,
		quests = data.quests.list,
		weekly = { distance = data.weekly.distance, scale = data.weekly.scale, claimed = data.weekly.claimed },
		milestones = data.milestones,
		airBoost = Formulas.airBoostUnlocked(data.stats.jumps),
		ui = {
			shop = onboarding.shopRevealed,
			rebirth = onboarding.rebirthRevealed,
			extras = onboarding.complete,
			offersAt = offersAt,
			shopArrow = onboarding.shopRevealed and not onboarding.upgradeBought,
		},
	}
end

function PlayerState.push(player: Player)
	local profile = DataService.get(player)
	if not profile then
		return
	end
	local state = PlayerState.build(player)
	updateLeaderstats(player, profile.data)
	if state and Session.get(player).clientReady then
		stateUpdate:FireClient(player, state)
	end
	for _, callback in PlayerState.onPush do
		task.spawn(callback, player, profile.data)
	end
end

function PlayerState.pushAll()
	for _, player in Players:GetPlayers() do
		PlayerState.push(player)
	end
end

-- Adds coins and logs an economy source. Does not push; callers push once when done.
function PlayerState.addCoins(
	player: Player,
	amount: number,
	transactionType: Enum.AnalyticsEconomyTransactionType,
	sku: string?
): boolean
	local profile = DataService.get(player)
	if not profile or amount ~= amount or amount <= 0 then
		return false
	end
	local data = profile.data
	amount = math.floor(amount)
	data.coins += amount
	data.totalCoins += amount
	Analytics.source(player, amount, data.coins, transactionType, sku)
	return true
end

-- Removes coins if the player can afford it and logs an economy sink.
function PlayerState.spendCoins(
	player: Player,
	amount: number,
	transactionType: Enum.AnalyticsEconomyTransactionType,
	sku: string?
): boolean
	local profile = DataService.get(player)
	if not profile or amount ~= amount or amount < 0 then
		return false
	end
	local data = profile.data
	if data.coins < amount then
		return false
	end
	data.coins -= amount
	Analytics.sink(player, amount, data.coins, transactionType, sku)
	return true
end

return PlayerState
