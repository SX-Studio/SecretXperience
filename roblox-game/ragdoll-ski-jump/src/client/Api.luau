--!strict
-- Api: the client's only door to the server. Wraps the remotes created by the server.

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Net = require(ReplicatedStorage.Shared.Net)

local Api = {}

local requestRemote: RemoteFunction? = nil

-- Request(action, ...) -> ok, message, extra. Never throws.
function Api.request(action: string, ...: any): (boolean, string?, any)
	if not requestRemote then
		requestRemote = Net.func("Request")
	end
	local remote = requestRemote :: RemoteFunction
	local args = table.pack(...)
	local ok, success, message, extra = pcall(function()
		return remote:InvokeServer(action, table.unpack(args, 1, args.n))
	end)
	if not ok then
		return false, "Connection problem", nil
	end
	return success == true, if type(message) == "string" then message else nil, extra
end

function Api.fire(eventName: string, ...: any)
	Net.event(eventName):FireServer(...)
end

function Api.on(eventName: string, callback: (...any) -> ())
	Net.event(eventName).OnClientEvent:Connect(callback)
end

return Api
