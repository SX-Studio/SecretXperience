--!strict
--[[
	GoalsPanel: the medium and long timescale goals in one place.
	  * TODAY      three daily objectives (same set for everyone, new every UTC day)
	  * THIS WEEK  the distance chest, three tiers
	  * NEXT       the next jump milestone and, until it is unlocked, the Air Boost mechanic
	Never opens by itself; the HUD button shows a red dot when something can be claimed.
]]

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Format = require(ReplicatedStorage.Shared.Format)
local Formulas = require(ReplicatedStorage.Shared.Formulas)

local Api = require(script.Parent.Parent.Api)
local State = require(script.Parent.Parent.State)
local Hud = require(script.Parent.Hud)
local Kit = require(script.Parent.Kit)
local Panels = require(script.Parent.Panels)
local Theme = require(script.Parent.Theme)

local C = Theme.Colors

local GoalsPanel = {}

type QuestRow = { frame: Frame, title: TextLabel, fill: Frame, count: TextLabel, button: TextButton }

local questRows: { QuestRow } = {}
local weeklyButtons: { TextButton } = {}
local weeklyFill: Frame
local weeklyLabel: TextLabel
local nextLabel: TextLabel

local function claim(action: string, index: number)
	task.spawn(function()
		local ok, message, extra = Api.request(action, index)
		if ok then
			local coins = if type(extra) == "table" and type(extra.coins) == "number" then extra.coins else 0
			local text = "+" .. Format.short(coins) .. " coins"
			if type(extra) == "table" and type(extra.megaLaunches) == "number" and extra.megaLaunches > 0 then
				text ..= "  +" .. tostring(extra.megaLaunches) .. " Mega Launch"
			end
			Hud.toast(text, "good")
			Hud.coinBurst(coins)
		elseif message then
			Hud.toast(message, "bad")
		end
	end)
end

local function questText(id: string, target: number): string
	for _, def in Config.QuestPool do
		if def.id == id then
			return string.format(def.text, target)
		end
	end
	return id
end

local function refresh()
	local data = State.data
	if not data then
		return
	end
	for index, row in questRows do
		local quest = data.quests[index]
		row.frame.Visible = quest ~= nil
		if quest then
			local done = quest.progress >= quest.target
			row.title.Text = questText(quest.id, quest.target)
			row.fill.Size = UDim2.fromScale(math.clamp(quest.progress / math.max(quest.target, 1), 0, 1), 1)
			row.count.Text = Format.short(math.floor(quest.progress)) .. " / " .. Format.short(quest.target)
			if quest.claimed then
				row.button.Text = "DONE"
				Kit.setEnabled(row.button, false)
			else
				row.button.Text = "CLAIM"
				Kit.setEnabled(row.button, done, C.Primary)
			end
		end
	end

	local scale = math.max(1, data.weekly.scale)
	local top = Config.Weekly[#Config.Weekly].distance * scale
	weeklyFill.Size = UDim2.fromScale(math.clamp(data.weekly.distance / top, 0, 1), 1)
	weeklyLabel.Text = string.format("%s / %s", Format.distance(data.weekly.distance), Format.distance(top))
	for index, button in weeklyButtons do
		local target = Config.Weekly[index].distance * scale
		if data.weekly.claimed[tostring(index)] then
			button.Text = "DONE"
			Kit.setEnabled(button, false)
		elseif data.weekly.distance >= target then
			button.Text = "CLAIM"
			Kit.setEnabled(button, true, C.Primary)
		else
			button.Text = Format.distance(target)
			Kit.setEnabled(button, false)
		end
	end

	local parts = {}
	local milestone = Formulas.nextMilestone(data.milestones)
	if milestone then
		table.insert(parts, string.format("Jump milestone: %d / %d jumps", data.jumps, milestone.jumps))
	end
	if not data.airBoost then
		table.insert(parts, string.format("AIR BOOST unlocks at %d jumps", Config.AirBoost.UnlockJumps))
	end
	nextLabel.Text = if #parts > 0 then table.concat(parts, "     ") else "All milestones reached!"
end

function GoalsPanel.build()
	local body = Panels.create("Goals", "GOALS")

	Kit.label({
		Size = UDim2.fromScale(1, 0.07),
		Text = "TODAY",
		TextColor3 = C.TextDim,
		_maxText = 18,
	}, body)
	for index = 1, Config.QuestsPerDay do
		local frame = Kit.frame({
			Position = UDim2.fromScale(0, 0.08 + (index - 1) * 0.155),
			Size = UDim2.fromScale(1, 0.14),
			BackgroundColor3 = C.Card,
			_corner = 0.2,
		}, body)
		local title = Kit.label({
			Position = UDim2.fromScale(0.03, 0.08),
			Size = UDim2.fromScale(0.66, 0.46),
			TextXAlignment = Enum.TextXAlignment.Left,
			_maxText = 20,
		}, frame)
		local bar = Kit.frame({
			Position = UDim2.fromScale(0.03, 0.62),
			Size = UDim2.fromScale(0.46, 0.26),
			BackgroundColor3 = C.CardDim,
			ClipsDescendants = true,
			_corner = Theme.Radius.Pill,
		}, frame)
		local fill = Kit.frame({
			Size = UDim2.fromScale(0, 1),
			BackgroundColor3 = C.Primary,
			_corner = Theme.Radius.Pill,
		}, bar)
		local count = Kit.label({
			Position = UDim2.fromScale(0.51, 0.58),
			Size = UDim2.fromScale(0.2, 0.34),
			Font = Theme.Fonts.Light,
			TextColor3 = C.TextDim,
			TextXAlignment = Enum.TextXAlignment.Left,
			_maxText = 15,
		}, frame)
		local button = Kit.button({
			AnchorPoint = Vector2.new(1, 0.5),
			Position = UDim2.fromScale(0.98, 0.5),
			Size = UDim2.fromScale(0.24, 0.7),
			BackgroundColor3 = C.Primary,
			_maxText = 20,
			_onClick = function()
				claim("ClaimQuest", index)
			end,
		}, frame)
		questRows[index] = { frame = frame, title = title, fill = fill, count = count, button = button }
	end

	Kit.label({
		Position = UDim2.fromScale(0, 0.56),
		Size = UDim2.fromScale(0.5, 0.07),
		Text = "THIS WEEK: DISTANCE CHEST",
		TextColor3 = C.TextDim,
		TextXAlignment = Enum.TextXAlignment.Left,
		_maxText = 18,
	}, body)
	weeklyLabel = Kit.label({
		Position = UDim2.fromScale(0.5, 0.56),
		Size = UDim2.fromScale(0.5, 0.07),
		TextXAlignment = Enum.TextXAlignment.Right,
		_maxText = 18,
	}, body)
	local weeklyBar = Kit.frame({
		Position = UDim2.fromScale(0, 0.64),
		Size = UDim2.fromScale(1, 0.045),
		BackgroundColor3 = C.CardDim,
		ClipsDescendants = true,
		_corner = Theme.Radius.Pill,
	}, body)
	weeklyFill = Kit.frame({
		Size = UDim2.fromScale(0, 1),
		BackgroundColor3 = C.Accent,
		_corner = Theme.Radius.Pill,
	}, weeklyBar)
	for index in Config.Weekly do
		weeklyButtons[index] = Kit.button({
			Position = UDim2.fromScale((index - 1) * 0.34, 0.71),
			Size = UDim2.fromScale(0.32, 0.14),
			BackgroundColor3 = C.Primary,
			_maxText = 20,
			_onClick = function()
				claim("ClaimWeekly", index)
			end,
		}, body)
	end

	nextLabel = Kit.label({
		Position = UDim2.fromScale(0, 0.89),
		Size = UDim2.fromScale(1, 0.09),
		TextColor3 = C.Accent,
		_maxText = 18,
	}, body)

	Panels.onOpen("Goals", function()
		Api.fire("UiEvent", "GoalsOpened")
		refresh()
	end)
	State.changed:connect(function()
		if Panels.current() == "Goals" then
			refresh()
		end
	end)
end

return GoalsPanel
