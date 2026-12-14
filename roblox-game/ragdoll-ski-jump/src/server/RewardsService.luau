--!strict
-- RewardsService: daily streak (never resets, a missed day only pauses it), daily objectives,
-- the weekly distance chest, redeemable codes, session playtime rewards and the
-- friend-in-server coin boost.

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)

local Actions = require(script.Parent.Actions)
local Analytics = require(script.Parent.Analytics)
local DataService = require(script.Parent.DataService)
local Goals = require(script.Parent.Goals)
local LiveConfig = require(script.Parent.LiveConfig)
local PlayerState = require(script.Parent.PlayerState)
local Session = require(script.Parent.Session)

local RewardsService = {}

local TimedReward = Enum.AnalyticsEconomyTransactionType.TimedReward

local function claimDaily(player: Player): (boolean, string?, any?)
	local profile = DataService.get(player)
	if not profile then
		return false, "Loading"
	end
	local daily = profile.data.daily
	local today = PlayerState.today()
	if daily.lastDay >= today then
		return false, "Come back tomorrow!"
	end
	-- No punitive streak loss: the next claim always continues where the player left off
	-- (wrapping after day 7), however many days were missed.
	daily.streak = daily.streak % #Config.Daily + 1
	daily.lastDay = today
	local reward = Config.Daily[daily.streak]
	local coins = reward.factor * PlayerState.jumpValue(player) * LiveConfig.get("DailyRewardScale")
	if Session.hasPass(player, "VIP") then
		coins *= Config.DailyVipBonus
	end
	coins = math.floor(coins)
	PlayerState.addCoins(player, coins, TimedReward, "Daily_" .. tostring(daily.streak))
	profile.data.megaLaunches += reward.megaLaunches
	Analytics.custom(player, "DailyClaimed", daily.streak)
	PlayerState.push(player)
	return true, nil, { coins = coins, megaLaunches = reward.megaLaunches, day = daily.streak }
end

local function redeemCode(player: Player, raw: any): (boolean, string?, any?)
	local profile = DataService.get(player)
	if not profile or type(raw) ~= "string" or #raw > 32 then
		return false, "Invalid code"
	end
	local code = string.upper((string.gsub(raw, "%s+", "")))
	local entry = Config.Codes[code]
	if code == "" or not entry then
		return false, "Invalid code"
	end
	if entry.expires and os.time() >= entry.expires then
		return false, "That code has expired"
	end
	if profile.data.codes[code] then
		return false, "Already redeemed"
	end
	profile.data.codes[code] = true
	local coins = entry.coins or 0
	local megaLaunches = entry.megaLaunches or 0
	if coins > 0 then
		PlayerState.addCoins(player, coins, TimedReward, "Code_" .. code)
	end
	profile.data.megaLaunches += megaLaunches
	Analytics.custom(player, "CodeRedeemed", 1, "code=" .. code)
	PlayerState.push(player)
	return true, nil, { coins = coins, megaLaunches = megaLaunches }
end

local function claimPlaytime(player: Player, index: any): (boolean, string?, any?)
	local profile = DataService.get(player)
	if not profile or type(index) ~= "number" or index % 1 ~= 0 then
		return false, "Bad request"
	end
	local milestone = Config.Playtime[index]
	if not milestone then
		return false, "Bad request"
	end
	local session = Session.get(player)
	local key = tostring(index)
	if session.playtimeClaimed[key] then
		return false, "Already claimed"
	end
	if workspace:GetServerTimeNow() - session.joinedAt < milestone.minutes * 60 then
		return false, "Not ready yet"
	end
	session.playtimeClaimed[key] = true
	local coins = math.floor(milestone.factor * PlayerState.jumpValue(player) * LiveConfig.get("PlaytimeRewardScale"))
	PlayerState.addCoins(player, coins, TimedReward, "Playtime_" .. key)
	Analytics.custom(player, "PlaytimeClaimed", index)
	PlayerState.push(player)
	return true, nil, { coins = coins }
end

local function claimQuest(player: Player, index: any): (boolean, string?, any?)
	local profile = DataService.get(player)
	if not profile or type(index) ~= "number" or index % 1 ~= 0 then
		return false, "Bad request"
	end
	local data = profile.data
	Goals.refresh(data, PlayerState.jumpValue(player))
	local quest = data.quests.list[index]
	if not quest then
		return false, "Bad request"
	end
	if quest.claimed then
		return false, "Already claimed"
	end
	if quest.progress < quest.target then
		return false, "Not finished yet"
	end
	quest.claimed = true
	local coins = math.floor(Config.QuestRewardFactor * PlayerState.jumpValue(player))
	PlayerState.addCoins(player, coins, TimedReward, "Quest_" .. quest.id)
	Analytics.custom(player, "QuestClaimed", index, "quest=" .. quest.id)
	PlayerState.push(player)
	return true, nil, { coins = coins }
end

local function claimWeekly(player: Player, index: any): (boolean, string?, any?)
	local profile = DataService.get(player)
	if not profile or type(index) ~= "number" or index % 1 ~= 0 then
		return false, "Bad request"
	end
	local reward = Config.Weekly[index]
	if not reward then
		return false, "Bad request"
	end
	local data = profile.data
	Goals.refresh(data, PlayerState.jumpValue(player))
	local key = tostring(index)
	if data.weekly.claimed[key] then
		return false, "Already claimed"
	end
	if data.weekly.distance < Goals.weeklyTarget(data, index) then
		return false, "Not finished yet"
	end
	data.weekly.claimed[key] = true
	local coins = math.floor(reward.factor * PlayerState.jumpValue(player))
	PlayerState.addCoins(player, coins, TimedReward, "Weekly_" .. key)
	data.megaLaunches += reward.megaLaunches
	Analytics.custom(player, "WeeklyClaimed", index)
	PlayerState.push(player)
	return true, nil, { coins = coins, megaLaunches = reward.megaLaunches }
end

-- Friend boost: true while at least one friend is in the same server.
local function refreshFriends(player: Player)
	local hasFriend = false
	for _, other in Players:GetPlayers() do
		if other ~= player then
			local ok, isFriend = pcall(function()
				return player:IsFriendsWithAsync(other.UserId)
			end)
			if ok and isFriend then
				hasFriend = true
				-- Friendship is mutual, so the other player has a friend here as well.
				local otherSession = Session.get(other)
				if not otherSession.friendBoost then
					otherSession.friendBoost = true
					PlayerState.push(other)
				end
			end
		end
	end
	if player.Parent ~= Players then
		return
	end
	local session = Session.get(player)
	if session.friendBoost ~= hasFriend then
		session.friendBoost = hasFriend
		PlayerState.push(player)
	end
end

function RewardsService.onPlayerAdded(player: Player)
	task.spawn(refreshFriends, player)
end

function RewardsService.start()
	Actions.register("ClaimDaily", 1, claimDaily)
	Actions.register("RedeemCode", 1.5, redeemCode)
	Actions.register("ClaimPlaytime", 0.5, claimPlaytime)
	Actions.register("ClaimQuest", 0.5, claimQuest)
	Actions.register("ClaimWeekly", 0.5, claimWeekly)

	Players.PlayerRemoving:Connect(function(leaving)
		-- Someone left: everyone else re-checks whether a friend is still here.
		task.defer(function()
			for _, player in Players:GetPlayers() do
				if player ~= leaving and Session.get(player).friendBoost then
					task.spawn(refreshFriends, player)
				end
			end
		end)
	end)
end

return RewardsService
