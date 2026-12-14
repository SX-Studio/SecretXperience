--!strict
--[[
	Goals: pure profile logic for daily objectives and the weekly distance chest.
	No dependency on other services, so both PlayerState (snapshot) and JumpService /
	EconomyService (progress) can use it. Claims are handled in RewardsService.

	Rollover is lazy: Goals.refresh() is called whenever a snapshot is built or progress is
	added, and replaces the objective list when the UTC day (or week) number has changed.
]]

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Formulas = require(ReplicatedStorage.Shared.Formulas)
local Types = require(ReplicatedStorage.Shared.Types)

local Goals = {}

local function roundNice(value: number): number
	if value >= 1000 then
		return math.floor(value / 100 + 0.5) * 100
	elseif value >= 100 then
		return math.floor(value / 10 + 0.5) * 10
	end
	return math.max(1, math.floor(value + 0.5))
end

function Goals.questDef(id: string): Config.QuestDef?
	for _, def in Config.QuestPool do
		if def.id == id then
			return def
		end
	end
	return nil
end

local function newQuests(day: number, best: number, jumpValue: number): { Types.Quest }
	local order = {}
	for index = 1, #Config.QuestPool do
		order[index] = index
	end
	Random.new(day):Shuffle(order)
	local list: { Types.Quest } = {}
	for slot = 1, math.min(Config.QuestsPerDay, #order) do
		local def = Config.QuestPool[order[slot]]
		local target = def.base
		if def.bestScale then
			target = math.max(target, best * def.bestScale)
		end
		if def.valueScale then
			target = math.max(target, jumpValue * def.valueScale)
		end
		local param = 0
		if def.id == "long" then
			param = math.max(30, math.floor(best * Config.QuestLongFraction))
		end
		table.insert(list, { id = def.id, target = roundNice(target), param = param, progress = 0, claimed = false })
	end
	return list
end

-- Rolls the daily objectives and the weekly chest over when the day / week has changed.
function Goals.refresh(data: Types.ProfileData, jumpValue: number)
	local day = os.time() // 86400
	if data.quests.day ~= day or #data.quests.list == 0 then
		data.quests.day = day
		data.quests.list = newQuests(day, data.best, jumpValue)
	end
	local week = day // 7
	if data.weekly.week ~= week then
		data.weekly.week = week
		data.weekly.distance = 0
		data.weekly.claimed = {}
		data.weekly.scale = Formulas.mountainTier(data.rebirths)
	end
end

-- Adds progress to every active objective of this kind.
function Goals.progress(data: Types.ProfileData, id: string, amount: number)
	if amount <= 0 then
		return
	end
	for _, quest in data.quests.list do
		if quest.id == id and quest.progress < quest.target then
			quest.progress = math.min(quest.target, quest.progress + amount)
		end
	end
end

-- Records one finished, accepted jump.
function Goals.recordJump(data: Types.ProfileData, distance: number, coins: number, jumpValue: number)
	Goals.refresh(data, jumpValue)
	Goals.progress(data, "jumps", 1)
	Goals.progress(data, "distance", distance)
	Goals.progress(data, "coins", coins)
	for _, quest in data.quests.list do
		if quest.id == "long" and distance >= quest.param and quest.progress < quest.target then
			quest.progress += 1
		end
	end
	data.weekly.distance += distance
end

function Goals.weeklyTarget(data: Types.ProfileData, index: number): number
	local tier = Config.Weekly[index]
	return if tier then tier.distance * math.max(1, data.weekly.scale) else math.huge
end

return Goals
