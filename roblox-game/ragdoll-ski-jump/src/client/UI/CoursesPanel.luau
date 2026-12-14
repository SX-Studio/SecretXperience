--!strict
--[[
	CoursesPanel: the course selector. Every course is a tile; unlocked ones can be picked
	and replayed at any time between jumps, locked ones are teasers that show the theme, the
	course trick and exactly what unlocks them. The server validates every selection.
]]

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Format = require(ReplicatedStorage.Shared.Format)
local Formulas = require(ReplicatedStorage.Shared.Formulas)
local Types = require(ReplicatedStorage.Shared.Types)

local Api = require(script.Parent.Parent.Api)
local State = require(script.Parent.Parent.State)
local Hud = require(script.Parent.Hud)
local Kit = require(script.Parent.Kit)
local Panels = require(script.Parent.Panels)
local Theme = require(script.Parent.Theme)

local C = Theme.Colors

local CoursesPanel = {}

type Tile = { index: number, button: TextButton, status: TextLabel, stroke: UIStroke? }

local tiles: { Tile } = {}
local busy = false

-- Display order: by how early a course unlocks (the distance-unlocked bonus course second).
local function order(): { number }
	local list = {}
	for index in Config.Mountains do
		table.insert(list, index)
	end
	local function rank(index: number): number
		local unlock = Config.Mountains[index].unlock
		return if unlock.rebirths then unlock.rebirths * 10 elseif unlock.best then 1 else 0
	end
	table.sort(list, function(a, b)
		return rank(a) < rank(b)
	end)
	return list
end

local function requirement(mountain: Config.Mountain): string
	local unlock = mountain.unlock
	if unlock.rebirths then
		return "Rebirth " .. tostring(unlock.rebirths)
	elseif unlock.best then
		return "Reach " .. Format.distance(unlock.best)
	end
	return ""
end

local function refresh()
	local data = State.data
	if not data then
		return
	end
	for _, tile in tiles do
		local mountain = Config.Mountains[tile.index]
		local unlocked = Formulas.courseUnlocked(tile.index, data.best, data.rebirths)
		local selected = data.course == tile.index
		tile.button.BackgroundColor3 = if unlocked then mountain.accent else C.Disabled
		tile.button.Active = unlocked and not selected
		tile.status.Text = if selected
			then "SELECTED"
			elseif unlocked then "PLAY"
			else "LOCKED - " .. requirement(mountain)
		tile.status.TextColor3 = if selected then C.Accent else C.Text
		local stroke = tile.stroke
		if stroke then
			stroke.Color = if selected then C.Accent else Color3.new(0, 0, 0)
			stroke.Transparency = if selected then 0 else 0.65
			stroke.Thickness = if selected then 4 else 2
		end
	end
end

local function selectCourse(index: number)
	if busy then
		return
	end
	busy = true
	task.spawn(function()
		local ok, message = Api.request("SelectCourse", index)
		busy = false
		if ok then
			Hud.toast(Config.Mountains[index].name .. " selected. Tap JUMP!", "good")
			Panels.close()
		else
			Hud.toast(message or "Not unlocked yet", "bad")
		end
	end)
end

function CoursesPanel.build()
	local body = Panels.create("Courses", "COURSES", UDim2.fromScale(0.78, 0.84), Vector2.new(780, 540))
	local list = Kit.scroll({ Size = UDim2.fromScale(1, 1) }, body)
	Kit.new("UIGridLayout", {
		CellSize = UDim2.fromScale(0.48, 0.3),
		CellPadding = UDim2.fromScale(0.025, 0.03),
		SortOrder = Enum.SortOrder.LayoutOrder,
		HorizontalAlignment = Enum.HorizontalAlignment.Center,
	}, nil, list)

	for position, index in order() do
		local mountain = Config.Mountains[index]
		local button = Kit.button({
			Name = "Course" .. tostring(index),
			LayoutOrder = position,
			BackgroundColor3 = mountain.accent,
			_corner = 0.14,
			_onClick = function()
				selectCourse(index)
			end,
		}, list)
		Kit.label({
			Position = UDim2.fromScale(0.05, 0.06),
			Size = UDim2.fromScale(0.9, 0.3),
			Font = Theme.Fonts.Title,
			Text = mountain.name,
			TextXAlignment = Enum.TextXAlignment.Left,
			_maxText = 26,
		}, button)
		local bonus = if mountain.coinBonus > 0 then string.format("   +%d%% coins", mountain.coinBonus * 100) else ""
		Kit.label({
			Position = UDim2.fromScale(0.05, 0.36),
			Size = UDim2.fromScale(0.9, 0.2),
			Font = Theme.Fonts.Light,
			Text = string.format("%s   %s%s", mountain.theme.label, Format.distance(mountain.slopeLength), bonus),
			TextXAlignment = Enum.TextXAlignment.Left,
			_maxText = 17,
		}, button)
		Kit.label({
			Position = UDim2.fromScale(0.05, 0.55),
			Size = UDim2.fromScale(0.9, 0.2),
			Text = "Trick: " .. mountain.gimmickHint,
			TextXAlignment = Enum.TextXAlignment.Left,
			_maxText = 17,
		}, button)
		local strip = Kit.frame({
			AnchorPoint = Vector2.new(0.5, 1),
			Position = UDim2.fromScale(0.5, 0.96),
			Size = UDim2.fromScale(0.92, 0.2),
			BackgroundColor3 = Color3.new(0, 0, 0),
			BackgroundTransparency = 0.6,
			_corner = Theme.Radius.Pill,
		}, button)
		local status = Kit.label({
			Position = UDim2.fromScale(0.04, 0.1),
			Size = UDim2.fromScale(0.92, 0.8),
			Font = Theme.Fonts.Title,
			_maxText = 18,
		}, strip)
		table.insert(tiles, {
			index = index,
			button = button,
			status = status,
			stroke = button:FindFirstChildOfClass("UIStroke"),
		})
	end

	Panels.onOpen("Courses", function()
		Api.fire("UiEvent", "CoursesOpened")
		refresh()
	end)
	State.changed:connect(function(_data: Types.PublicState)
		refresh()
	end)
end

return CoursesPanel
