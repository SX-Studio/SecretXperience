--!strict
-- EconomyService: upgrades, sleds, rebirth and settings. All requests arrive through the
-- Actions dispatcher and are validated here (types, ids, caps, ownership, balance).

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Formulas = require(ReplicatedStorage.Shared.Formulas)

local Actions = require(script.Parent.Actions)
local Analytics = require(script.Parent.Analytics)
local DataService = require(script.Parent.DataService)
local Goals = require(script.Parent.Goals)
local JumpService = require(script.Parent.JumpService)
local PlayerState = require(script.Parent.PlayerState)
local Session = require(script.Parent.Session)

local EconomyService = {}

local function buyUpgrade(player: Player, upgradeId: any): (boolean, string?)
	local profile = DataService.get(player)
	if not profile or type(upgradeId) ~= "string" or not Config.Upgrades[upgradeId] then
		return false, "Unknown upgrade"
	end
	local data = profile.data
	local upgrades = data.upgrades :: any
	local level = upgrades[upgradeId] :: number
	local tier = Formulas.mountainTier(data.rebirths)
	if level >= Formulas.levelCap(upgradeId, tier) then
		return false, "Maxed out. Rebirth to raise the cap!"
	end
	local cost = Formulas.upgradeCost(upgradeId, level)
	if not PlayerState.spendCoins(player, cost, Enum.AnalyticsEconomyTransactionType.Shop, "Upgrade_" .. upgradeId) then
		return false, "Not enough coins"
	end
	upgrades[upgradeId] = level + 1
	Goals.refresh(data, PlayerState.jumpValue(player))
	Goals.progress(data, "upgrades", 1)
	if not data.onboarding.upgradeBought then
		data.onboarding.upgradeBought = true
		Analytics.funnel(player, "10_FirstUpgradePurchased")
	end
	PlayerState.push(player)
	return true, nil
end

local function ownsSled(player: Player, sledId: string): boolean
	local profile = DataService.get(player)
	local sled = Config.Sleds[sledId]
	if not profile or not sled then
		return false
	end
	if sled.vipOnly then
		return Session.hasPass(player, "VIP")
	end
	return profile.data.sleds[sledId] == true
end

local function buySled(player: Player, sledId: any): (boolean, string?)
	local profile = DataService.get(player)
	if not profile or type(sledId) ~= "string" or not Config.Sleds[sledId] then
		return false, "Unknown sled"
	end
	local sled = Config.Sleds[sledId]
	if sled.vipOnly then
		return false, "This sled comes with VIP"
	end
	if profile.data.sleds[sledId] then
		return false, "Already owned"
	end
	if not PlayerState.spendCoins(player, sled.cost, Enum.AnalyticsEconomyTransactionType.Shop, "Sled_" .. sledId) then
		return false, "Not enough coins"
	end
	profile.data.sleds[sledId] = true
	profile.data.equippedSled = sledId
	PlayerState.push(player)
	return true, nil
end

local function equipSled(player: Player, sledId: any): (boolean, string?)
	local profile = DataService.get(player)
	if not profile or type(sledId) ~= "string" or not Config.Sleds[sledId] then
		return false, "Unknown sled"
	end
	if not ownsSled(player, sledId) then
		return false, "You do not own this sled"
	end
	profile.data.equippedSled = sledId
	PlayerState.push(player)
	return true, nil
end

-- free = true is used by the Instant Rebirth product (no coin cost, allowed mid-jump because
-- a running jump keeps the tier it started on).
function EconomyService.rebirth(player: Player, free: boolean): (boolean, string?)
	local profile = DataService.get(player)
	if not profile then
		return false, "Your data is still loading"
	end
	local data = profile.data
	if not Formulas.canRebirth(data.rebirths) then
		return false, "You reached the final rebirth"
	end
	if not free then
		if JumpService.isBusy(player) then
			return false, "Finish your jump first"
		end
		local cost = Formulas.rebirthCost(data.rebirths)
		if data.coins < cost then
			return false, "Not enough coins"
		end
	end
	-- Rebirth resets coins and upgrades; sleds, best distance and boosters are kept.
	Analytics.sink(player, data.coins, 0, Enum.AnalyticsEconomyTransactionType.Shop, "Rebirth")
	data.coins = 0
	data.upgrades = { ramp = 0, wax = 0, power = 0, bounce = 0 }
	data.rebirths += 1
	data.course = Formulas.mountainTier(data.rebirths) -- move to the newly unlocked mountain
	data.onboarding.rebirthRevealed = true
	Analytics.custom(player, "Rebirth", data.rebirths, if free then "paid_skip" else "coins")
	Analytics.once(player, Config.ProgressionEvents.NextAreaUnlocked, data.rebirths)
	if not free and JumpService.isJumping(player) then
		JumpService.returnToLobby(player) -- was on the results screen
	end
	PlayerState.push(player)
	return true, nil
end

-- Course selector: any unlocked course can be replayed. Only between jumps.
local function selectCourse(player: Player, index: any): (boolean, string?)
	local profile = DataService.get(player)
	if not profile or type(index) ~= "number" or index % 1 ~= 0 or not Config.Mountains[index] then
		return false, "Bad request"
	end
	local data = profile.data
	if not Formulas.courseUnlocked(index, data.best, data.rebirths) then
		return false, "Not unlocked yet"
	end
	if JumpService.isBusy(player) then
		return false, "Finish your jump first"
	end
	data.course = index
	Analytics.custom(player, "CourseSelected", index)
	PlayerState.push(player)
	return true, nil
end

-- Sled paint / trail. Free cosmetics unlocked by best distance or rebirths.
local function setStyle(player: Player, kind: any, id: any): (boolean, string?)
	local profile = DataService.get(player)
	if not profile or type(kind) ~= "string" or type(id) ~= "string" then
		return false, "Bad request"
	end
	local data = profile.data
	local entry: { unlock: Config.Unlock }? = nil
	if kind == "paint" then
		entry = Config.Paints[id]
	elseif kind == "trail" then
		entry = Config.Trails[id]
	end
	if not entry then
		return false, "Bad request"
	end
	if not Formulas.unlocked(entry.unlock, data.best, data.rebirths) then
		return false, "Not unlocked yet"
	end
	if kind == "paint" then
		data.style.paint = id
	else
		data.style.trail = id
	end
	PlayerState.push(player)
	return true, nil
end

local function setSetting(player: Player, key: any, value: any): (boolean, string?)
	local profile = DataService.get(player)
	if not profile or type(key) ~= "string" or type(value) ~= "boolean" then
		return false, "Bad setting"
	end
	if not table.find(Config.SettingKeys, key) then
		return false, "Bad setting"
	end
	profile.data.settings[key] = value
	PlayerState.push(player)
	return true, nil
end

function EconomyService.start()
	Actions.register("BuyUpgrade", 0.08, buyUpgrade)
	Actions.register("BuySled", 0.3, buySled)
	Actions.register("EquipSled", 0.2, equipSled)
	Actions.register("Rebirth", 1, function(player: Player)
		return EconomyService.rebirth(player, false)
	end)
	Actions.register("SetSetting", 0.1, setSetting)
	Actions.register("SetStyle", 0.3, setStyle)
	Actions.register("SelectCourse", 0.3, selectCourse)
end

return EconomyService
