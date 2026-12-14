--!strict
--[[
	Actions: dispatcher for the single "Request" RemoteFunction.

	Services register named handlers with a minimum interval. The dispatcher validates the
	action name, applies the rate limit, requires a loaded profile and runs the handler in
	pcall, so one bad request can never break the remote for everyone.
	Handlers still validate their own arguments (types, ranges, ownership).
]]

local DataService = require(script.Parent.DataService)
local RateLimiter = require(script.Parent.RateLimiter)
local Remotes = require(script.Parent.Remotes)

export type Handler = (player: Player, ...any) -> (boolean, string?, any?)

local Actions = {}

local handlers: { [string]: { interval: number, run: Handler } } = {}

function Actions.register(name: string, minInterval: number, handler: Handler)
	assert(handlers[name] == nil, "Action registered twice: " .. name)
	handlers[name] = { interval = minInterval, run = handler }
end

function Actions.start()
	Remotes.func("Request").OnServerInvoke = function(player: Player, action: any, ...: any): (boolean, string?, any?)
		if type(action) ~= "string" or #action > 40 then
			return false, "Bad request"
		end
		local entry = handlers[action]
		if not entry then
			return false, "Bad request"
		end
		if select("#", ...) > 6 then
			return false, "Bad request"
		end
		if not RateLimiter.allow(player, "action:" .. action, entry.interval) then
			return false, "Slow down a little"
		end
		if not DataService.get(player) then
			return false, "Your data is still loading"
		end
		local ok, success, message, extra = pcall(entry.run, player, ...)
		if not ok then
			warn(string.format("[Actions] %s failed for %s: %s", action, player.Name, tostring(success)))
			return false, "Something went wrong"
		end
		return success == true, if type(message) == "string" then message else nil, extra
	end
end

return Actions
