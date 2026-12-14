--!strict
--[[
	DataService: DataStore-backed player profiles.

	* One key per player ("Player_<UserId>") in one DataStore.
	* Every read and write goes through UpdateAsync inside pcall, with retries and backoff.
	* Session lock: the saved value carries { jobId, time }. A server refuses to load a profile
	  that another live server holds, and refuses to overwrite one that was taken over.
	  Autosave refreshes the lock; a lock older than LOCK_TTL is treated as dead (crashed server).
	* Autosave every AUTOSAVE_INTERVAL seconds, save + release on leave and in BindToClose.
	* Versioned template with reconcile (new fields appear for old players) and a migration
	  table for breaking changes.
	* In Studio with API access off (or an unpublished place) it falls back to in-memory
	  profiles and prints one warning, so the game is still fully playable.
]]

local DataStoreService = game:GetService("DataStoreService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")

local Config = require(ReplicatedStorage.Shared.Config)
local Types = require(ReplicatedStorage.Shared.Types)

local STORE_NAME = "RSJ_PlayerData_v1"
local LOCK_TTL = 300
local AUTOSAVE_INTERVAL = 120
local MAX_RETRIES = 4
local LOAD_ATTEMPTS = 6

export type Profile = {
	data: Types.ProfileData,
	userId: number,
	key: string,
	loadedAt: number, -- os.time()
	lastSave: number, -- os.clock()
	saving: boolean,
	released: boolean,
}

local DataService = {}

local JOB_ID = if game.JobId ~= ""
	then game.JobId
	else string.format("studio-%d-%d", os.time(), math.random(1, 1000000))

local profiles: { [Player]: Profile } = {}
local memoryMode = false
local store: DataStore? = nil

local function template(): Types.ProfileData
	return {
		version = Config.DATA_VERSION,
		coins = 0,
		totalCoins = 0,
		best = 0,
		rebirths = 0,
		upgrades = { ramp = 0, wax = 0, power = 0, bounce = 0 },
		sleds = { plank = true },
		equippedSled = "plank",
		megaLaunches = 0,
		daily = { lastDay = 0, streak = 0 },
		codes = {},
		purchases = {},
		settings = { music = true, sfx = true, shake = true },
		stats = { jumps = 0, sessions = 0, playtime = 0, robuxPurchases = 0 },
		funnel = {},
		funnelLogged = 0,
		onboarding = {
			complete = false,
			shopRevealed = false,
			rebirthRevealed = false,
			giftGiven = false,
			upgradeBought = false,
			usedUpgrade = false,
		},
		course = 1,
		style = { paint = "default", trail = "default" },
		quests = { day = 0, list = {} },
		weekly = { week = 0, distance = 0, scale = 1, claimed = {} },
		milestones = 0,
	}
end

-- Breaking changes between data versions go here: Migrations[n] upgrades version n to n + 1.
local Migrations: { [number]: (data: any) -> () } = {}

local function deepCopy(value: any): any
	if type(value) ~= "table" then
		return value
	end
	local copy = {}
	for k, v in value do
		copy[k] = deepCopy(v)
	end
	return copy
end

-- Fills in any field that exists in the template but not in the saved data.
local function reconcile(target: any, source: any)
	for key, value in source do
		if target[key] == nil then
			target[key] = deepCopy(value)
		elseif type(value) == "table" and type(target[key]) == "table" then
			reconcile(target[key], value)
		end
	end
end

local function prepare(raw: any): Types.ProfileData
	local data = if type(raw) == "table" then raw else template()
	if type(data.version) ~= "number" then
		data.version = 1
	end
	while data.version < Config.DATA_VERSION do
		local migrate = Migrations[data.version]
		if migrate then
			migrate(data)
		end
		data.version += 1
	end
	reconcile(data, template())
	-- Defensive repair of values that must never be invalid.
	if type(data.coins) ~= "number" or data.coins ~= data.coins or data.coins < 0 then
		data.coins = 0
	end
	if not Config.Sleds[data.equippedSled] then
		data.equippedSled = "plank"
	end
	data.sleds.plank = true
	if type(data.course) ~= "number" or not Config.Mountains[data.course] then
		data.course = 1
	end
	if not Config.Paints[data.style.paint] then
		data.style.paint = "default"
	end
	if not Config.Trails[data.style.trail] then
		data.style.trail = "default"
	end
	return data
end

local function enterMemoryMode(reason: any)
	if not memoryMode then
		memoryMode = true
		warn(
			"[DataService] DataStores are unavailable ("
				.. tostring(reason)
				.. "). Using in-memory profiles: NOTHING WILL BE SAVED. "
				.. "Publish the place and enable 'Studio Access to API Services' in Game Settings > Security."
		)
	end
end

local function getStore(): DataStore?
	if memoryMode then
		return nil
	end
	if store then
		return store
	end
	local ok, result = pcall(function()
		return DataStoreService:GetDataStore(STORE_NAME)
	end)
	if ok then
		store = result
		return store
	end
	if RunService:IsStudio() then
		enterMemoryMode(result)
	else
		warn("[DataService] GetDataStore failed: " .. tostring(result))
	end
	return nil
end

local function newProfile(player: Player, data: Types.ProfileData): Profile
	return {
		data = data,
		userId = player.UserId,
		key = "Player_" .. tostring(player.UserId),
		loadedAt = os.time(),
		lastSave = os.clock(),
		saving = false,
		released = false,
	}
end

function DataService.isMemoryMode(): boolean
	return memoryMode
end

function DataService.get(player: Player): Profile?
	local profile = profiles[player]
	if profile and not profile.released then
		return profile
	end
	return nil
end

-- Yields until the profile is loaded, the player leaves, or the timeout passes.
function DataService.waitFor(player: Player, timeout: number): Profile?
	local deadline = os.clock() + timeout
	while os.clock() < deadline and player.Parent == Players do
		local profile = DataService.get(player)
		if profile then
			return profile
		end
		task.wait(0.1)
	end
	return DataService.get(player)
end

-- Loads (and session-locks) the profile. Returns nil when it could not be loaded safely;
-- the caller must then kick the player rather than let them play on blank data.
function DataService.load(player: Player): Profile?
	local key = "Player_" .. tostring(player.UserId)
	local dataStore = getStore()

	if dataStore then
		for attempt = 1, LOAD_ATTEMPTS do
			local loaded: any = nil
			local lockedElsewhere = false
			local ok, err = pcall(function()
				dataStore:UpdateAsync(key, function(old: any): any
					local data = if type(old) == "table" then old else template()
					local lock = data.sessionLock
					if
						type(lock) == "table"
						and lock.jobId ~= JOB_ID
						and os.time() - (tonumber(lock.time) or 0) < LOCK_TTL
					then
						lockedElsewhere = true
						return nil -- cancel: another live server owns this profile
					end
					lockedElsewhere = false
					data.sessionLock = { jobId = JOB_ID, time = os.time() }
					loaded = data
					return data
				end)
			end)

			if ok and loaded and not lockedElsewhere then
				local data = prepare(loaded)
				data.stats.sessions += 1
				local profile = newProfile(player, data)
				if player.Parent ~= Players then
					-- Left while loading: release the lock we just took.
					profiles[player] = profile
					DataService.release(player)
					return nil
				end
				profiles[player] = profile
				return profile
			end

			if not ok then
				if RunService:IsStudio() then
					enterMemoryMode(err)
					break
				end
				warn(string.format("[DataService] load attempt %d for %s failed: %s", attempt, key, tostring(err)))
			end
			if player.Parent ~= Players then
				return nil
			end
			-- A locked profile usually frees up within seconds (the old server is saving).
			task.wait(if lockedElsewhere then 5 else 1.5 * attempt)
		end
	end

	if memoryMode then
		local data = prepare(nil)
		data.stats.sessions += 1
		local profile = newProfile(player, data)
		profiles[player] = profile
		return profile
	end
	return nil
end

-- Writes the profile. release = true also drops the session lock (player is leaving).
-- Returns true only when the data is known to be stored.
function DataService.save(player: Player, release: boolean?): boolean
	local profile = profiles[player]
	if not profile or profile.released then
		return false
	end

	-- One save at a time per profile.
	local waited = 0
	while profile.saving and waited < 15 do
		waited += task.wait(0.1)
	end
	if profile.released then
		return false
	end
	profile.saving = true

	if release then
		profile.data.stats.playtime += os.time() - profile.loadedAt
		profile.loadedAt = os.time()
	end

	local dataStore = getStore()
	if not dataStore then
		profile.saving = false
		if release then
			profile.released = true
			profiles[player] = nil
		end
		return memoryMode -- "saved" in memory mode so gameplay continues; false if the store is broken live
	end

	local saved = false
	local takenOver = false
	for attempt = 1, MAX_RETRIES do
		local snapshot = deepCopy(profile.data)
		snapshot.sessionLock = if release then nil else { jobId = JOB_ID, time = os.time() }
		takenOver = false
		local ok, err = pcall(function()
			dataStore:UpdateAsync(profile.key, function(old: any): any
				if type(old) == "table" and type(old.sessionLock) == "table" then
					local lock = old.sessionLock
					if lock.jobId ~= JOB_ID and os.time() - (tonumber(lock.time) or 0) < LOCK_TTL then
						takenOver = true
						return nil -- never overwrite a profile another server has taken over
					end
				end
				return snapshot
			end)
		end)
		if ok then
			saved = not takenOver
			break
		end
		warn(string.format("[DataService] save attempt %d for %s failed: %s", attempt, profile.key, tostring(err)))
		if attempt < MAX_RETRIES then
			task.wait(1.5 * attempt)
		end
	end

	profile.saving = false
	if saved then
		profile.lastSave = os.clock()
	end
	if release then
		profile.released = true
		profiles[player] = nil
	elseif takenOver and player.Parent == Players then
		profile.released = true
		profiles[player] = nil
		player:Kick("Your data was opened on another server. Please rejoin.")
	end
	return saved
end

function DataService.release(player: Player): boolean
	return DataService.save(player, true)
end

-- Starts autosave and the shutdown hook. Call once.
function DataService.start()
	task.spawn(function()
		while true do
			task.wait(15)
			for player, profile in profiles do
				if
					not profile.released
					and not profile.saving
					and os.clock() - profile.lastSave >= AUTOSAVE_INTERVAL
				then
					task.spawn(DataService.save, player, false)
					task.wait(0.5) -- spread writes out
				end
			end
		end
	end)

	game:BindToClose(function()
		if memoryMode then
			return
		end
		local pending = 0
		for player in profiles do
			pending += 1
			task.spawn(function()
				DataService.release(player)
				pending -= 1
			end)
		end
		local deadline = os.clock() + 25
		while pending > 0 and os.clock() < deadline do
			task.wait(0.1)
		end
	end)
end

return DataService
