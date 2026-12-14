--!strict
--[[
	IndexPanel: the collection. Everything that can be unlocked is listed from the start;
	locked entries are dark silhouettes that say what unlocks them, so there is always a
	visible "next thing".
	  SLEDS, MOUNTAINS, DISTANCE BADGES, TITLES  - read-only
	  SLED PAINT, SLED TRAIL                      - tap an unlocked tile to use it (other
	                                                players see it on your sled)
]]

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Format = require(ReplicatedStorage.Shared.Format)
local Formulas = require(ReplicatedStorage.Shared.Formulas)
local Types = require(ReplicatedStorage.Shared.Types)

local Api = require(script.Parent.Parent.Api)
local SoundController = require(script.Parent.Parent.SoundController)
local State = require(script.Parent.Parent.State)
local Hud = require(script.Parent.Hud)
local Kit = require(script.Parent.Kit)
local Panels = require(script.Parent.Panels)
local Theme = require(script.Parent.Theme)

local C = Theme.Colors
local SILHOUETTE = Color3.fromRGB(28, 34, 54)

local IndexPanel = {}

type Tile = { button: TextButton, swatch: Frame, name: TextLabel, sub: TextLabel }
-- Returns: unlocked, colour, name, sub text, selected
type Describe = (data: Types.PublicState) -> (boolean, Color3, string, string, boolean)

local tiles: { { tile: Tile, describe: Describe } } = {}
local list: ScrollingFrame
local order = 0

local function requirement(unlock: Config.Unlock): string
	if unlock.rebirths then
		return "Rebirth " .. tostring(unlock.rebirths)
	elseif unlock.best then
		return Format.distance(unlock.best)
	end
	return ""
end

local function section(title: string): Frame
	order += 1
	Kit.label({
		LayoutOrder = order,
		Size = UDim2.fromScale(0.97, 1),
		Text = title,
		TextColor3 = C.TextDim,
		TextXAlignment = Enum.TextXAlignment.Left,
		_aspectWidth = 22,
		_maxText = 18,
	}, list)
	order += 1
	local row = Kit.box({
		LayoutOrder = order,
		Size = UDim2.fromScale(0.97, 1),
		_aspectWidth = 6.2,
	}, list)
	Kit.list(row, Enum.FillDirection.Horizontal, UDim.new(0.012, 0), {
		HorizontalAlignment = Enum.HorizontalAlignment.Left,
	})
	return row
end

local function addTile(row: Frame, index: number, describe: Describe, onClick: (() -> ())?)
	local button = Kit.button({
		LayoutOrder = index,
		Size = UDim2.fromScale(0.131, 1),
		BackgroundColor3 = C.Card,
		Text = "",
		AutoButtonColor = onClick ~= nil,
		Selectable = onClick ~= nil,
		_corner = 0.14,
		_onClick = onClick,
	}, row)
	local swatch = Kit.frame({
		AnchorPoint = Vector2.new(0.5, 0),
		Position = UDim2.fromScale(0.5, 0.08),
		Size = UDim2.fromScale(0.5, 0.42),
		BackgroundColor3 = SILHOUETTE,
		_corner = 0.3,
		_aspect = 1,
	}, button)
	local name = Kit.label({
		Position = UDim2.fromScale(0.04, 0.54),
		Size = UDim2.fromScale(0.92, 0.22),
		_maxText = 14,
	}, button)
	local sub = Kit.label({
		Position = UDim2.fromScale(0.04, 0.77),
		Size = UDim2.fromScale(0.92, 0.18),
		Font = Theme.Fonts.Light,
		TextColor3 = C.TextDim,
		_maxText = 12,
	}, button)
	table.insert(tiles, { tile = { button = button, swatch = swatch, name = name, sub = sub }, describe = describe })
end

local function refresh()
	local data = State.data
	if not data then
		return
	end
	for _, entry in tiles do
		local unlocked, color, name, sub, selected = entry.describe(data)
		local tile = entry.tile
		tile.swatch.BackgroundColor3 = if unlocked then color else SILHOUETTE
		tile.name.Text = if unlocked then name else "???"
		tile.name.TextTransparency = if unlocked then 0 else 0.3
		tile.sub.Text = sub
		tile.button.BackgroundColor3 = if selected then C.PrimaryDark elseif unlocked then C.Card else C.CardDim
	end
end

local function setStyle(kind: string, id: string)
	task.spawn(function()
		local ok, message = Api.request("SetStyle", kind, id)
		if ok then
			SoundController.play("Sfx_Click", 0.6)
		elseif message then
			Hud.toast(message, "bad")
		end
	end)
end

function IndexPanel.build()
	local body = Panels.create("Index", "COLLECTION")
	list = Kit.scroll({ Size = UDim2.fromScale(1, 1) }, body)
	Kit.list(list, Enum.FillDirection.Vertical, UDim.new(0, 6), {
		VerticalAlignment = Enum.VerticalAlignment.Top,
	})

	local sleds = section("SLEDS")
	for index, id in Config.SledOrder do
		local sled = Config.Sleds[id]
		addTile(sleds, index, function(data)
			local owned = if sled.vipOnly then data.passes.VIP else data.sleds[id] == true
			local sub = if owned
				then (if data.equippedSled == id then "in use" else "owned")
				elseif sled.vipOnly then "VIP"
				else Format.short(sled.cost) .. " coins"
			return owned, sled.color, sled.name, sub, data.equippedSled == id
		end, nil)
	end

	local mountains = section("MOUNTAINS")
	for index, mountain in Config.Mountains do
		addTile(mountains, index, function(data)
			local unlocked = Formulas.courseUnlocked(index, data.best, data.rebirths)
			local need = if mountain.unlock.rebirths
				then "Rebirth " .. tostring(mountain.unlock.rebirths)
				else "Reach " .. Format.distance(mountain.unlock.best or 0)
			local sub = if unlocked then Format.distance(mountain.slopeLength) else need
			return unlocked, mountain.accent, mountain.name, sub, data.course == index
		end, nil)
	end

	local badges = section("DISTANCE BADGES")
	for index, distance in Config.Badges do
		addTile(badges, index, function(data)
			local unlocked = data.best >= distance
			return unlocked,
				C.Accent,
				Format.distance(distance),
				if unlocked then "earned" else "land " .. Format.distance(distance),
				false
		end, nil)
	end

	local titles = section("TITLES (shown above your head)")
	for index, title in Config.Titles do
		addTile(titles, index, function(data)
			local unlocked = Formulas.unlocked(title.unlock, data.best, data.rebirths)
			local current = Formulas.titleIndex(data.best, data.rebirths) == index
			local sub = if current then "shown" elseif unlocked then "earned" else requirement(title.unlock)
			return unlocked, C.Purple, title.name, sub, current
		end, nil)
	end

	local paints = section("SLED PAINT (tap to use)")
	for index, id in Config.PaintOrder do
		local paint = Config.Paints[id]
		addTile(paints, index, function(data)
			local unlocked = Formulas.unlocked(paint.unlock, data.best, data.rebirths)
			local selected = data.style.paint == id
			local sub = if selected then "in use" elseif unlocked then "tap to use" else requirement(paint.unlock)
			return unlocked, paint.color or C.Blue, paint.name, sub, selected
		end, function()
			setStyle("paint", id)
		end)
	end

	local trails = section("SLED TRAIL (tap to use)")
	for index, id in Config.TrailOrder do
		local trail = Config.Trails[id]
		addTile(trails, index, function(data)
			local unlocked = Formulas.unlocked(trail.unlock, data.best, data.rebirths)
			local selected = data.style.trail == id
			local sub = if selected then "in use" elseif unlocked then "tap to use" else requirement(trail.unlock)
			local color = if trail.colors then trail.colors[#trail.colors] else C.Blue
			return unlocked, color, trail.name, sub, selected
		end, function()
			setStyle("trail", id)
		end)
	end

	Panels.onOpen("Index", function()
		Api.fire("UiEvent", "IndexOpened")
		refresh()
	end)
	State.changed:connect(function()
		if Panels.current() == "Index" then
			refresh()
		end
	end)
end

return IndexPanel
