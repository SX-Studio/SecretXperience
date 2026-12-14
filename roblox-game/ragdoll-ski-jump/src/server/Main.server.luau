--!strict
--[[
	Main: server bootstrap. Builds the world, starts every service in dependency order and
	owns the player lifecycle (load profile -> ready -> save on leave).
]]

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)

-- Remotes first: clients wait for this folder.
local Remotes = require(script.Parent.Remotes)

local Actions = require(script.Parent.Actions)
local AdminService = require(script.Parent.AdminService)
local Analytics = require(script.Parent.Analytics)
local DataService = require(script.Parent.DataService)
local EconomyService = require(script.Parent.EconomyService)
local JumpService = require(script.Parent.JumpService)
local LeaderboardService = require(script.Parent.LeaderboardService)
local LiveConfig = require(script.Parent.LiveConfig)
local MonetizationService = require(script.Parent.MonetizationService)
local PlayerState = require(script.Parent.PlayerState)
local RateLimiter = require(script.Parent.RateLimiter)
local RewardsService = require(script.Parent.RewardsService)
local Session = require(script.Parent.Session)
local WorldBuilder = require(script.Parent.WorldBuilder)

local ShowcaseService = require(script.Parent.ShowcaseService)

-- Essential: the world, profiles, the jump loop and the request dispatcher. If one of these
-- fails the game cannot run, so errors are allowed to surface.
local world = WorldBuilder.build()
DataService.start()

-- Optional systems. Each one starts inside pcall: if the store, live config, rewards, admin
-- tools, leaderboard or cosmetics fail to initialise, jumping, earning and saving still work.
local function optional(name: string, start: () -> ())
	local ok, err = pcall(start)
	if not ok then
		warn(string.format("[Main] optional system %s failed to start: %s", name, tostring(err)))
	end
end

optional("LiveConfig", LiveConfig.start)
-- ProcessReceipt must be set as early as possible so pending receipts are not missed.
optional("Monetization", MonetizationService.start)
EconomyService.start()
optional("Rewards", RewardsService.start)
optional("Admin", AdminService.start)
optional("Leaderboard", function()
	LeaderboardService.start(world.leaderboardList, world.flags)
end)
optional("Showcase", function()
	ShowcaseService.start(world.flags.Parent or workspace)
end)
JumpService.start(world.dynamic, world.jumpPad)
Actions.start()

local systemMessage = Remotes.event("SystemMessage")
local lastAnnounce: { [Player]: number } = {}

table.insert(JumpService.onResult, function(player: Player, distance: number, isNewBest: boolean)
	local profile = DataService.get(player)
	if not profile or not isNewBest then
		return
	end
	-- Server-wide chat line only for genuinely rare jumps: a new personal best that would
	-- enter the global top 3. Ordinary personal bests are celebrated on the player's own screen.
	local rank = if distance >= Config.Coins.AnnounceMinDistance
		then LeaderboardService.globalRank(distance, 3)
		else nil
	local now = os.clock()
	if rank and now - (lastAnnounce[player] or -1000) > 120 then
		lastAnnounce[player] = now
		systemMessage:FireAllClients(
			string.format(
				"%s just landed the #%d jump in the world: %d %s!",
				player.DisplayName,
				rank,
				math.floor(distance),
				Config.DISTANCE_UNIT
			)
		)
	end
	LeaderboardService.submit(player, profile.data.best)
end)

local eventUpdate = Remotes.event("EventUpdate")

local function sendEvent(player: Player?)
	local payload: any = LiveConfig.getEvent() or false
	if player then
		eventUpdate:FireClient(player, payload)
	else
		eventUpdate:FireAllClients(payload)
	end
end

LiveConfig.onChanged(function()
	sendEvent(nil)
	PlayerState.pushAll() -- multipliers changed
end)

local function onPlayerAdded(player: Player)
	Session.get(player)
	PlayerState.setupLeaderstats(player)
	local profile = DataService.load(player)
	if not profile then
		if player.Parent == Players then
			player:Kick("Your data could not be loaded, so nothing was changed. Please rejoin in a minute.")
		end
		return
	end
	Analytics.funnel(player, "01_PlayerJoined")
	PlayerState.push(player)
	task.spawn(function()
		if not player.Character then
			player.CharacterAdded:Wait()
		end
		Analytics.funnel(player, "02_CharacterReady")
	end)
	task.spawn(RewardsService.onPlayerAdded, player)
	task.spawn(MonetizationService.loadPasses, player)
end

-- The client fires this once its UI exists. From then on it receives state pushes.
Remotes.event("ClientReady").OnServerEvent:Connect(function(player: Player)
	if not RateLimiter.allow(player, "ready", 2) then
		return
	end
	local session = Session.get(player)
	session.clientReady = true
	if session.controlAt == 0 then
		session.controlAt = workspace:GetServerTimeNow()
	end
	local profile = DataService.waitFor(player, 45)
	if not profile then
		return
	end
	PlayerState.push(player)
	sendEvent(player)
	Remotes.event("LeaderboardUpdate"):FireClient(player, LeaderboardService.getEntries())
	Analytics.funnel(player, "03_ControlsAvailable")
end)

-- Analytics-only UI events. Names are whitelisted and rate limited; never used for gameplay.
Remotes.event("UiEvent").OnServerEvent:Connect(function(player: Player, name: any)
	if type(name) ~= "string" or not table.find(Config.UiEvents, name) then
		return
	end
	if not RateLimiter.allow(player, "ui:" .. name, 2) or not DataService.get(player) then
		return
	end
	if name == "ObjectiveVisible" then
		Analytics.funnel(player, "04_FirstObjectiveVisible")
	elseif name == "RewardShown" then
		Analytics.funnel(player, "07_FirstReward")
	elseif name == "ShopOpened" then
		Analytics.commerce(player, Config.CommerceEvents.ShopOpened)
	elseif name == "PassPromptShown" or name == "ProductPromptShown" then
		Analytics.commerce(player, name)
	else
		Analytics.custom(player, name)
	end
end)

Players.PlayerAdded:Connect(onPlayerAdded)
for _, player in Players:GetPlayers() do
	task.spawn(onPlayerAdded, player)
end

Players.PlayerRemoving:Connect(function(player: Player)
	local profile = DataService.get(player)
	if profile then
		LeaderboardService.submit(player, profile.data.best)
	end
	lastAnnounce[player] = nil
	DataService.release(player)
end)
