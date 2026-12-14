--!strict
-- AdminService: requests from the admin panel. Every handler re-checks admin status on the
-- server; the panel being hidden on the client is only cosmetic.

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)

local Actions = require(script.Parent.Actions)
local Analytics = require(script.Parent.Analytics)
local LiveConfig = require(script.Parent.LiveConfig)
local Session = require(script.Parent.Session)

local AdminService = {}

local function isNumber(value: any): boolean
	return type(value) == "number" and value == value and math.abs(value) ~= math.huge
end

function AdminService.start()
	Actions.register("AdminStartEvent", 2, function(player: Player, minutes: any, multiplier: any, global: any)
		if not Session.get(player).isAdmin then
			return false, "Admins only"
		end
		if not isNumber(minutes) or not isNumber(multiplier) or type(global) ~= "boolean" then
			return false, "Bad values"
		end
		if minutes < Config.Event.MinMinutes or minutes > Config.Event.MaxMinutes then
			return false, "Minutes out of range"
		end
		if multiplier < 1 or multiplier > Config.Event.MaxMultiplier then
			return false, "Multiplier out of range"
		end
		LiveConfig.startEvent(multiplier, math.floor(minutes * 60), global)
		Analytics.custom(player, "AdminEventStarted", multiplier, { minutes = minutes, global = global })
		return true, "Event started"
	end)

	Actions.register("AdminStopEvent", 2, function(player: Player, global: any)
		if not Session.get(player).isAdmin then
			return false, "Admins only"
		end
		LiveConfig.stopEvent(global == true)
		return true, "Event stopped"
	end)

	Actions.register("AdminSetTunable", 1, function(player: Player, key: any, value: any, global: any)
		if not Session.get(player).isAdmin then
			return false, "Admins only"
		end
		if type(key) ~= "string" or not isNumber(value) then
			return false, "Bad values"
		end
		if not LiveConfig.setTunable(key, value, global == true) then
			return false, "Unknown tunable"
		end
		return true, key .. " = " .. tostring(LiveConfig.get(key))
	end)
end

return AdminService
