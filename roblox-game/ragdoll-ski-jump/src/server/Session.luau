--!strict
-- Session: per-player data that lives only while the player is in this server
-- (pass ownership cache, friend boost, playtime claims). No dependencies, so any service
-- can read or write it without creating require cycles.

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")

local Config = require(ReplicatedStorage.Shared.Config)
local Types = require(ReplicatedStorage.Shared.Types)

export type SessionData = {
	joinedAt: number, -- workspace:GetServerTimeNow() at join
	controlAt: number, -- server time when the client UI became usable (0 = not yet)
	passes: Types.PassFlags,
	friendBoost: boolean,
	playtimeClaimed: { [string]: boolean },
	isAdmin: boolean,
	clientReady: boolean,
}

local Session = {}

local sessions: { [Player]: SessionData } = {}

local function isAdmin(player: Player): boolean
	if RunService:IsStudio() then
		return true -- every Studio tester can open the admin panel
	end
	return table.find(Config.AdminUserIds, player.UserId) ~= nil
end

function Session.get(player: Player): SessionData
	local data = sessions[player]
	if not data then
		data = {
			joinedAt = workspace:GetServerTimeNow(),
			controlAt = 0,
			passes = { DoubleCoins = false, DoubleLaunch = false, VIP = false },
			friendBoost = false,
			playtimeClaimed = {},
			isAdmin = isAdmin(player),
			clientReady = false,
		}
		sessions[player] = data
	end
	return data
end

function Session.hasPass(player: Player, passKey: string): boolean
	return (Session.get(player).passes :: any)[passKey] == true
end

function Session.setPass(player: Player, passKey: string, owned: boolean)
	(Session.get(player).passes :: any)[passKey] = owned
	-- Attributes replicate to every client; the VIP one drives the chat tag.
	player:SetAttribute("Pass_" .. passKey, owned)
end

Players.PlayerRemoving:Connect(function(player)
	-- Deferred so other PlayerRemoving handlers (data save) can still read the session.
	task.delay(5, function()
		sessions[player] = nil
	end)
end)

return Session
