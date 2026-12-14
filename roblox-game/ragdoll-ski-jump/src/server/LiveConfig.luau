--!strict
--[[
	LiveConfig: the remotely tunable config table and the live "x coins" event.

	Defaults come from Config.Tunables. Overrides and a cross-server event are stored in a
	DataStore (so new servers pick them up) and announced with MessagingService (so running
	servers react within seconds). Everything is pcall-wrapped; with API access off the
	module simply works per-server.
]]

local DataStoreService = game:GetService("DataStoreService")
local MessagingService = game:GetService("MessagingService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Types = require(ReplicatedStorage.Shared.Types)

local STORE_NAME = "RSJ_Global_v1"
local TOPIC = "RSJ_Live"
local POLL_SECONDS = 120

local LiveConfig = {}

local tunables: { [string]: number } = table.clone(Config.Tunables)
local event: Types.LiveEvent? = nil
local listeners: { () -> () } = {}
local store: DataStore? = nil

local function notify()
	for _, listener in listeners do
		task.spawn(listener)
	end
end

local function getStore(): DataStore?
	if store then
		return store
	end
	local ok, result = pcall(function()
		return DataStoreService:GetDataStore(STORE_NAME)
	end)
	if ok then
		store = result
	end
	return store
end

local function clampTunable(key: string, value: any): number?
	local limit = Config.TunableLimits[key]
	if Config.Tunables[key] == nil or not limit or type(value) ~= "number" or value ~= value then
		return nil
	end
	return math.clamp(value, limit.min, limit.max)
end

local function applyTunables(raw: any): boolean
	local changed = false
	if type(raw) ~= "table" then
		return false
	end
	for key, value in raw do
		local clean = if type(key) == "string" then clampTunable(key, value) else nil
		if clean and tunables[key] ~= clean then
			tunables[key] = clean
			changed = true
		end
	end
	return changed
end

local function applyEvent(raw: any): boolean
	local now = workspace:GetServerTimeNow()
	local newEvent: Types.LiveEvent? = nil
	if type(raw) == "table" and type(raw.multiplier) == "number" and type(raw.endsAt) == "number" then
		if raw.endsAt > now then
			newEvent = {
				multiplier = math.clamp(raw.multiplier, 1, Config.Event.MaxMultiplier),
				endsAt = raw.endsAt,
				global = raw.global == true,
			}
		end
	end
	local changed = (newEvent == nil) ~= (event == nil)
		or (
			newEvent ~= nil
			and event ~= nil
			and (newEvent.endsAt ~= event.endsAt or newEvent.multiplier ~= event.multiplier)
		)
	event = newEvent
	return changed
end

function LiveConfig.onChanged(listener: () -> ())
	table.insert(listeners, listener)
end

function LiveConfig.get(key: string): number
	return tunables[key] or Config.Tunables[key] or 1
end

function LiveConfig.all(): { [string]: number }
	return table.clone(tunables)
end

-- The running event, or nil. Expired events are dropped lazily here.
function LiveConfig.getEvent(): Types.LiveEvent?
	if event and event.endsAt <= workspace:GetServerTimeNow() then
		event = nil
		task.defer(notify)
	end
	return event
end

function LiveConfig.eventMultiplier(): number
	local current = LiveConfig.getEvent()
	return if current then current.multiplier else 1
end

local function publish(kind: string, payload: any)
	task.spawn(function()
		pcall(function()
			MessagingService:PublishAsync(TOPIC, { kind = kind, payload = payload })
		end)
	end)
end

local function persist(key: string, value: any)
	task.spawn(function()
		local dataStore = getStore()
		if not dataStore then
			return
		end
		local ok, err = pcall(function()
			dataStore:SetAsync(key, value)
		end)
		if not ok then
			warn("[LiveConfig] could not store " .. key .. ": " .. tostring(err))
		end
	end)
end

-- Sets a tunable. Returns false when the key or value is not allowed.
function LiveConfig.setTunable(key: string, value: number, global: boolean): boolean
	local clean = clampTunable(key, value)
	if not clean then
		return false
	end
	tunables[key] = clean
	if global then
		persist("Tunables", tunables)
		publish("tunables", tunables)
	end
	notify()
	return true
end

function LiveConfig.startEvent(multiplier: number, seconds: number, global: boolean)
	local newEvent: Types.LiveEvent = {
		multiplier = math.clamp(multiplier, 1, Config.Event.MaxMultiplier),
		endsAt = workspace:GetServerTimeNow() + seconds,
		global = global,
	}
	event = newEvent
	if global then
		persist("Event", newEvent)
		publish("event", newEvent)
	end
	notify()
end

function LiveConfig.stopEvent(global: boolean)
	event = nil
	if global then
		persist("Event", false)
		publish("event", false)
	end
	notify()
end

local function poll()
	local dataStore = getStore()
	if not dataStore then
		return
	end
	local changed = false
	local okT, savedTunables = pcall(function()
		return dataStore:GetAsync("Tunables")
	end)
	if okT then
		changed = applyTunables(savedTunables) or changed
	end
	local okE, savedEvent = pcall(function()
		return dataStore:GetAsync("Event")
	end)
	-- Only a stored GLOBAL event may replace state; a server-only event is left alone.
	if okE and (event == nil or event.global) then
		changed = applyEvent(savedEvent) or changed
	end
	if changed then
		notify()
	end
end

function LiveConfig.start()
	task.spawn(function()
		pcall(function()
			MessagingService:SubscribeAsync(TOPIC, function(message: any)
				local data = message.Data
				if type(data) ~= "table" then
					return
				end
				local changed = false
				if data.kind == "tunables" then
					changed = applyTunables(data.payload)
				elseif data.kind == "event" then
					changed = applyEvent(data.payload)
				end
				if changed then
					notify()
				end
			end)
		end)
	end)
	task.spawn(function()
		while true do
			poll()
			task.wait(POLL_SECONDS)
		end
	end)
	-- Tell clients when an event runs out even if nothing else happens.
	task.spawn(function()
		while true do
			task.wait(1)
			LiveConfig.getEvent()
		end
	end)
end

return LiveConfig
