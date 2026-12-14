--!strict
-- Remotes: the single place on the server that creates RemoteEvents / RemoteFunctions.
-- Requiring this module guarantees they exist; the names live in shared/Net.

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Net = require(ReplicatedStorage.Shared.Net)

Net.createAll()

local Remotes = {}

function Remotes.event(name: string): RemoteEvent
	return Net.event(name)
end

function Remotes.func(name: string): RemoteFunction
	return Net.func(name)
end

-- Convenience: short message on the player's screen. kind: "info" | "good" | "bad".
function Remotes.toast(player: Player, text: string, kind: string?)
	Net.event("Toast"):FireClient(player, text, kind or "info")
end

return Remotes
