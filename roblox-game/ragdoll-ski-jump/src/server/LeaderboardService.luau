--!strict
--[[
	LeaderboardService: global all-time best distance in an OrderedDataStore.

	* Writes are batched: a new best is queued and flushed at most once per REFRESH_SECONDS
	  (and when the player leaves), so the store is never spammed.
	* The top list is read once per refresh, shown on the lobby board, sent to clients for the
	  leaderboard panel, and the #1 distance is planted as a record flag on the slopes.
	* If DataStores are unavailable it falls back to the players in this server.
]]

local DataStoreService = game:GetService("DataStoreService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Format = require(ReplicatedStorage.Shared.Format)
local RampPath = require(ReplicatedStorage.Shared.RampPath)
local Types = require(ReplicatedStorage.Shared.Types)

local Actions = require(script.Parent.Actions)
local DataService = require(script.Parent.DataService)
local Remotes = require(script.Parent.Remotes)

local STORE_NAME = "RSJ_BestDistance_v1"
local REFRESH_SECONDS = 75
local TOP_COUNT = 15

local LeaderboardService = {}

local store: OrderedDataStore? = nil
local storeFailed = false
local pending: { [number]: number } = {}
local entries: { Types.LeaderboardEntry } = {}
local entriesAreGlobal = false
local nameCache: { [number]: string } = {}
local boardList: Frame? = nil
local flagFolder: Instance? = nil

local function getStore(): OrderedDataStore?
	if store or storeFailed then
		return store
	end
	local ok, result = pcall(function()
		return DataStoreService:GetOrderedDataStore(STORE_NAME)
	end)
	if ok then
		store = result
	else
		storeFailed = true
	end
	return store
end

local function nameFor(userId: number): string
	local cached = nameCache[userId]
	if cached then
		return cached
	end
	local player = Players:GetPlayerByUserId(userId)
	local name = if player then player.Name else nil
	if not name then
		local ok, result = pcall(function()
			return Players:GetNameFromUserIdAsync(userId)
		end)
		name = if ok then result else "Player " .. tostring(userId)
	end
	nameCache[userId] = name :: string
	return name :: string
end

local function localEntries(): { Types.LeaderboardEntry }
	local list: { Types.LeaderboardEntry } = {}
	for _, player in Players:GetPlayers() do
		local profile = DataService.get(player)
		if profile and profile.data.best > 0 then
			table.insert(list, { rank = 0, name = player.Name, distance = math.floor(profile.data.best) })
		end
	end
	table.sort(list, function(a: Types.LeaderboardEntry, b: Types.LeaderboardEntry)
		return a.distance > b.distance
	end)
	for index, entry in list do
		entry.rank = index
	end
	return list
end

local function flush()
	local dataStore = getStore()
	if not dataStore then
		return
	end
	for userId, distance in pending do
		pending[userId] = nil
		local ok = pcall(function()
			-- UpdateAsync so an older, larger value is never overwritten by a smaller one.
			dataStore:UpdateAsync(tostring(userId), function(old: any): any
				if type(old) == "number" and old >= distance then
					return nil
				end
				return distance
			end)
		end)
		if not ok then
			pending[userId] = math.max(pending[userId] or 0, distance) -- try again next round
		end
	end
end

local function fetch(): { Types.LeaderboardEntry }?
	local dataStore = getStore()
	if not dataStore then
		return nil
	end
	local ok, page = pcall(function()
		return dataStore:GetSortedAsync(false, TOP_COUNT):GetCurrentPage()
	end)
	if not ok or type(page) ~= "table" then
		return nil
	end
	local list: { Types.LeaderboardEntry } = {}
	for index, item in page do
		local userId = tonumber(item.key) or 0
		table.insert(list, { rank = index, name = nameFor(userId), distance = tonumber(item.value) or 0 })
	end
	return list
end

local function renderBoard()
	local list = boardList
	if not list then
		return
	end
	for _, child in list:GetChildren() do
		if child:IsA("TextLabel") then
			child:Destroy()
		end
	end
	for index = 1, 10 do
		local entry = entries[index]
		local row = Instance.new("TextLabel")
		row.LayoutOrder = index
		row.Size = UDim2.fromScale(1, 0.1)
		row.BackgroundTransparency = if index % 2 == 0 then 1 else 0.9
		row.BackgroundColor3 = Color3.new(1, 1, 1)
		row.Font = Enum.Font.GothamBold
		row.TextScaled = true
		row.TextXAlignment = Enum.TextXAlignment.Left
		row.TextColor3 = if index == 1 then Color3.fromRGB(255, 210, 80) else Color3.new(1, 1, 1)
		row.Text = if entry
			then string.format(" %d.  %s  -  %s", index, entry.name, Format.distance(entry.distance))
			else string.format(" %d.  ---", index)
		row.Parent = list
	end
end

-- Plants a flag at the #1 distance on every mountain long enough to hold it.
local function renderFlags()
	local folder = flagFolder
	if not folder then
		return
	end
	folder:ClearAllChildren()
	local top = entries[1]
	if not top or top.distance <= 0 then
		return
	end
	for tier = 1, RampPath.courseCount() do
		if top.distance < RampPath.slopeLength(tier) then
			local base = RampPath.slopePoint(tier, top.distance, -Config.World.SlopeWidth / 2 + 10)
			local flag = Instance.new("Part")
			flag.Name = "RecordFlag"
			flag.Anchored = true
			flag.CanCollide = false
			flag.CanQuery = false
			flag.CanTouch = false
			flag.CastShadow = false
			flag.Size = Vector3.new(16, 9, 0.5)
			flag.CFrame = CFrame.new(base + Vector3.new(0, 12, 0))
			flag.Material = Enum.Material.Neon
			flag.Color = Color3.fromRGB(255, 200, 60)
			local gui = Instance.new("SurfaceGui")
			gui.Face = Enum.NormalId.Front
			gui.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
			gui.PixelsPerStud = 12
			gui.LightInfluence = 0
			local label = Instance.new("TextLabel")
			label.Size = UDim2.fromScale(1, 1)
			label.BackgroundTransparency = 1
			label.Font = Enum.Font.FredokaOne
			label.TextScaled = true
			label.TextColor3 = Color3.fromRGB(40, 30, 0)
			label.Text = "RECORD\n" .. top.name .. "\n" .. Format.distance(top.distance)
			label.Parent = gui
			gui.Parent = flag
			flag.Parent = folder
		end
	end
end

local function refresh()
	flush()
	local fetched = fetch()
	entriesAreGlobal = fetched ~= nil
	entries = fetched or localEntries()
	renderBoard()
	renderFlags()
	Remotes.event("LeaderboardUpdate"):FireAllClients(entries)
end

function LeaderboardService.getEntries(): { Types.LeaderboardEntry }
	return entries
end

-- Rank (1-based) this distance would take on the GLOBAL list, or nil when the global list
-- is unavailable, still short, or the distance would not make the top `within` places.
-- Used to keep server-wide announcements for genuinely rare jumps.
function LeaderboardService.globalRank(distance: number, within: number): number?
	if not entriesAreGlobal or #entries < within then
		return nil
	end
	for index = 1, within do
		if distance > entries[index].distance then
			return index
		end
	end
	return nil
end

-- Queue a player's best distance for the next flush.
function LeaderboardService.submit(player: Player, distance: number)
	local value = math.floor(distance)
	if value > 0 and player.UserId > 0 then
		pending[player.UserId] = math.max(pending[player.UserId] or 0, value)
	end
end

function LeaderboardService.start(list: Frame, flags: Instance)
	boardList = list
	flagFolder = flags
	Actions.register("GetLeaderboard", 2, function(_player: Player)
		return true, nil, entries
	end)
	Players.PlayerRemoving:Connect(function()
		task.spawn(flush)
	end)
	game:BindToClose(flush)
	task.spawn(function()
		task.wait(4)
		while true do
			local ok, err = pcall(refresh)
			if not ok then
				warn("[Leaderboard] refresh failed: " .. tostring(err))
			end
			task.wait(REFRESH_SECONDS)
		end
	end)
end

return LeaderboardService
