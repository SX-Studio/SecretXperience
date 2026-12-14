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

local world = WorldBuilder.build()

DataService.start()
LiveConfig.start()
-- ProcessReceipt must be set as early as possible so pending receipts are not missed.
MonetizationService.start()
EconomyService.start()
RewardsService.start()
AdminService.start()
LeaderboardService.start(world.leaderboardList, world.flags)
JumpService.start(world.dynamic, world.jumpPad)
Actions.start()

table.insert(JumpService.onResult, function(player: Player, _distance: number, isNewBest: boolean)
	local profile = DataService.get(player)
	if profile and isNewBest then
		LeaderboardService.submit(player, profile.data.best)
	end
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
	Analytics.funnel(player, "Joined")
	PlayerState.push(player)
	RewardsService.onPlayerAdded(player)
	task.spawn(MonetizationService.loadPasses, player)
end

-- The client fires this once its UI exists. From then on it receives state pushes.
Remotes.event("ClientReady").OnServerEvent:Connect(function(player: Player)
	if not RateLimiter.allow(player, "ready", 2) then
		return
	end
	Session.get(player).clientReady = true
	local profile = DataService.waitFor(player, 45)
	if not profile then
		return
	end
	PlayerState.push(player)
	sendEvent(player)
	Remotes.event("LeaderboardUpdate"):FireClient(player, LeaderboardService.getEntries())
	Analytics.funnel(player, "ControlsReady")
end)

-- Analytics-only UI events. Names are whitelisted and rate limited; never used for gameplay.
Remotes.event("UiEvent").OnServerEvent:Connect(function(player: Player, name: any)
	if type(name) ~= "string" or not table.find(Config.UiEvents, name) then
		return
	end
	if not RateLimiter.allow(player, "ui:" .. name, 2) or not DataService.get(player) then
		return
	end
	if name == "RewardShown" then
		Analytics.funnel(player, "FirstRewardShown")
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
	DataService.release(player)
end)
