--!strict
--[[
	Net: the list of every remote in the game plus tiny typed accessors.

	The SERVER creates all of them in one place (server/Remotes.luau calls Net.createAll()).
	Clients only ever wait for them. Nothing else in the codebase calls Instance.new on a
	RemoteEvent or RemoteFunction.
]]

local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")

local Net = {}

Net.FOLDER_NAME = "Remotes"

-- RemoteEvents. Direction is documentation only; the server validates every C->S payload.
Net.Events = {
	-- client -> server
	"ClientReady", -- client UI is built, please send state
	"RequestJump", -- start a jump (also "jump again")
	"JumpLaunched", -- the client rail reached the lip
	"ReturnToLobby", -- leave the results screen
	"UseAirBoost", -- the one mid-air boost of this flight was used
	"UseGimmick", -- a course gimmick (pad, ring, geyser...) was triggered: gimmick index
	"UiEvent", -- analytics only: one of Config.UiEvents
	-- server -> client
	"StateUpdate", -- full public snapshot of the player's profile and session
	"JumpStarted", -- parameters for the in-run rail
	"JumpPhase", -- "Flight" | "Lobby"
	"JumpResult", -- distance, coins, new best
	"Toast", -- short message (text, kind)
	"EventUpdate", -- live coin event (multiplier, endsAt) or nil
	"LeaderboardUpdate", -- array of { rank, name, distance }
	"SystemMessage", -- text for TextChatService:DisplaySystemMessage
}

-- One RemoteFunction: Request(actionName, ...) -> ok: boolean, message: string?, extra: any
Net.Functions = { "Request" }

local function folder(): Instance
	if RunService:IsServer() then
		local existing = ReplicatedStorage:FindFirstChild(Net.FOLDER_NAME)
		assert(existing, "Net.createAll() must run before remotes are used")
		return existing
	end
	return ReplicatedStorage:WaitForChild(Net.FOLDER_NAME)
end

-- Server only. Creates the folder and every remote exactly once.
function Net.createAll()
	assert(RunService:IsServer(), "Net.createAll is server only")
	if ReplicatedStorage:FindFirstChild(Net.FOLDER_NAME) then
		return
	end
	local container = Instance.new("Folder")
	container.Name = Net.FOLDER_NAME
	for _, name in Net.Events do
		local remote = Instance.new("RemoteEvent")
		remote.Name = name
		remote.Parent = container
	end
	for _, name in Net.Functions do
		local remote = Instance.new("RemoteFunction")
		remote.Name = name
		remote.Parent = container
	end
	container.Parent = ReplicatedStorage
end

function Net.event(name: string): RemoteEvent
	local container = folder()
	local remote = if RunService:IsServer() then container:FindFirstChild(name) else container:WaitForChild(name)
	assert(remote and remote:IsA("RemoteEvent"), "Unknown RemoteEvent " .. name)
	return remote
end

function Net.func(name: string): RemoteFunction
	local container = folder()
	local remote = if RunService:IsServer() then container:FindFirstChild(name) else container:WaitForChild(name)
	assert(remote and remote:IsA("RemoteFunction"), "Unknown RemoteFunction " .. name)
	return remote
end

return Net
