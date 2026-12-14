--!strict
--[[
	Hints: short, device-specific control hints shown in context, plus the on-screen lean
	buttons for touch and the "How to play" page (opened from Settings).

	  ramp     the course's gimmick in one line ("Hit the pink pads") and the lean keys
	  air      steer / speed / brake with the real keys, stick or on-screen buttons
	  boost    the Air Boost key while a boost is available
	  landed   the "jump again" key, printed on the results card's JUMP AGAIN button

	Each hint is a chip: a key cap (or glyph) plus two or three words. Hints are full size
	for a player's first Config.Hints.FullJumps jumps, small and faded until
	Config.Hints.ReminderJumps, then hidden (the Settings page keeps the full list).
	Touch players always get the lean buttons while flying: they are controls, not hints.
	Nothing sits in the bottom corners, where Roblox keeps the thumbstick and jump button.
]]

local ReplicatedStorage = game:GetService("ReplicatedStorage")
local UserInputService = game:GetService("UserInputService")

local Config = require(ReplicatedStorage.Shared.Config)

local Api = require(script.Parent.Parent.Api)
local State = require(script.Parent.Parent.State)
local Kit = require(script.Parent.Kit)
local Panels = require(script.Parent.Panels)
local Theme = require(script.Parent.Theme)

local C = Theme.Colors

type Device = "keyboard" | "gamepad" | "touch"
type Chip = { key: string, text: string }

local LEFT = utf8.char(0x25C0)
local RIGHT = utf8.char(0x25B6)
local UP = utf8.char(0x25B2)

local Hints = {}

local row: Frame
local scale: UIScale
local leanButtons: { TextButton } = {}
local held: { [string]: boolean } = {}
local setLean: (x: number, z: number) -> () = function(_x: number, _z: number) end
local lastKey = ""

local function device(): Device
	local last = UserInputService:GetLastInputType()
	if last.Name:find("Gamepad") then
		return "gamepad"
	elseif last == Enum.UserInputType.Touch then
		return "touch"
	elseif last == Enum.UserInputType.Keyboard or last.Name:find("Mouse") then
		return "keyboard"
	end
	return if UserInputService.TouchEnabled and not UserInputService.KeyboardEnabled then "touch" else "keyboard"
end

local function flightChips(kind: Device, boost: boolean): { Chip }
	local chips: { Chip }
	if kind == "gamepad" then
		chips = { { key = "L", text = "Lean to steer" }, { key = "L" .. UP, text = "Tuck = speed" } }
	elseif kind == "touch" then
		chips = { { key = LEFT .. " " .. RIGHT, text = "Hold to steer" }, { key = UP, text = "Hold = speed" } }
	else
		chips = {
			{ key = "A  D", text = "Steer" },
			{ key = "W", text = "Tuck = speed" },
			{ key = "S", text = "Brake" },
		}
	end
	if boost then
		local key = if kind == "gamepad" then "X" elseif kind == "touch" then "BOOST" else "E"
		table.insert(chips, { key = key, text = "Air Boost!" })
	end
	return chips
end

local function chipsFor(kind: Device): { Chip }
	local data = State.data
	local phase = State.phase
	if not data or phase == "Lobby" then
		return {}
	end
	if phase == "InRun" then
		local chips = flightChips(kind, false)
		local mountain = Config.Mountains[data.course]
		if mountain then
			table.insert(chips, 1, { key = "!", text = mountain.gimmickHint })
		end
		return chips
	elseif phase == "Flight" then
		return flightChips(kind, State.boostReady)
	end
	return {} -- landed: the results card's own JUMP AGAIN button carries the key hint
end

local function addChip(parent: Instance, order: number, chip: Chip)
	local frame = Kit.frame({
		LayoutOrder = order,
		Size = UDim2.fromScale(0, 1),
		AutomaticSize = Enum.AutomaticSize.X,
		BackgroundColor3 = C.Panel,
		BackgroundTransparency = 0.2,
		_corner = Theme.Radius.Pill,
		_stroke = C.PanelStroke,
		_strokeWidth = 1.5,
	}, parent)
	Kit.list(frame, Enum.FillDirection.Horizontal, UDim.new(0, 8))
	Kit.new("UIPadding", { PaddingLeft = UDim.new(0, 8), PaddingRight = UDim.new(0, 14) }, nil, frame)
	local cap = Kit.label({
		LayoutOrder = 1,
		Size = UDim2.fromScale(0, 0.74),
		AutomaticSize = Enum.AutomaticSize.X,
		BackgroundTransparency = 0,
		BackgroundColor3 = Color3.fromRGB(245, 247, 252),
		TextColor3 = Color3.fromRGB(24, 36, 68),
		Font = Theme.Fonts.Title,
		Text = chip.key,
		TextScaled = false,
		TextSize = 20,
		_corner = 0.3,
	}, frame)
	Kit.new("UIPadding", { PaddingLeft = UDim.new(0, 9), PaddingRight = UDim.new(0, 9) }, nil, cap)
	Kit.label({
		LayoutOrder = 2,
		Size = UDim2.fromScale(0, 1),
		AutomaticSize = Enum.AutomaticSize.X,
		Text = chip.text,
		TextScaled = false,
		TextSize = 18,
	}, frame)
end

local function refresh()
	local data = State.data
	if not data then
		return
	end
	local kind = device()
	local phase = State.phase
	local flying = phase == "Flight"

	for _, button in leanButtons do
		button.Visible = flying and kind == "touch"
	end
	if not flying and next(held) ~= nil then
		held = {}
		setLean(0, 0)
	end

	local jumps = data.jumps
	local full = jumps < Config.Hints.FullJumps
	local show = jumps < Config.Hints.ReminderJumps or (flying and State.boostReady and jumps < 200)
	local chips = if show then chipsFor(kind) else {}
	if not full and phase == "InRun" then
		chips = {} -- after the first jumps the ramp stays clean
	end

	local parts = { kind, phase, tostring(full), tostring(State.boostReady), tostring(data.course), tostring(#chips) }
	local key = table.concat(parts, "|")
	if key == lastKey then
		return
	end
	lastKey = key
	for _, child in row:GetChildren() do
		if child:IsA("Frame") then
			child:Destroy()
		end
	end
	row.Visible = #chips > 0
	scale.Scale = if full then 1 else 0.72
	for index, chip in chips do
		addChip(row, index, chip)
	end
	if #chips > 0 and full then
		Theme.bump(row)
	end
end

local function leanButton(screen: ScreenGui, name: string, glyph: string, anchorX: number, y: number): TextButton
	local button = Kit.button({
		Name = "Lean" .. name,
		AnchorPoint = Vector2.new(anchorX, 0.5),
		Position = UDim2.fromScale(if anchorX == 0 then 0.02 else 0.98, y),
		Size = UDim2.fromScale(0.11, 0.2),
		BackgroundColor3 = C.Blue,
		BackgroundTransparency = 0.25,
		Text = glyph,
		Visible = false,
		_aspect = 1,
		_corner = Theme.Radius.Pill,
		_stroke = Color3.new(1, 1, 1),
		_strokeWidth = 2,
		_max = Vector2.new(96, 96),
		_min = Vector2.new(56, 56),
		_maxText = 44,
	}, screen)
	local function update()
		local x = (if held.Right then 1 else 0) - (if held.Left then 1 else 0)
		setLean(x, if held.Tuck then -1 else 0)
	end
	button.InputBegan:Connect(function(input: InputObject)
		if
			input.UserInputType == Enum.UserInputType.Touch
			or input.UserInputType == Enum.UserInputType.MouseButton1
		then
			held[name] = true
			update()
		end
	end)
	button.InputEnded:Connect(function(input: InputObject)
		if
			input.UserInputType == Enum.UserInputType.Touch
			or input.UserInputType == Enum.UserInputType.MouseButton1
		then
			held[name] = nil
			update()
		end
	end)
	table.insert(leanButtons, button)
	return button
end

local function buildHowToPlay()
	local body = Panels.create("HowToPlay", "HOW TO PLAY", UDim2.fromScale(0.66, 0.8), Vector2.new(640, 470))
	local rows = {
		{ "", "KEYBOARD", "GAMEPAD", "TOUCH" },
		{ "Jump / again", "E", "X", "JUMP" },
		{ "Steer", "A  D", "Left stick", LEFT .. "  " .. RIGHT },
		{ "Tuck = speed", "W", "Stick up", UP },
		{ "Brake", "S", "Stick down", "Stick down" },
		{ "Air Boost", "E", "X", "BOOST" },
	}
	for index, cells in rows do
		local header = index == 1
		local line = Kit.frame({
			Position = UDim2.fromScale(0.02, (index - 1) * 0.125),
			Size = UDim2.fromScale(0.96, 0.112),
			BackgroundColor3 = C.Card,
			BackgroundTransparency = if header then 1 else 0,
			_corner = 0.3,
		}, body)
		for column, text in cells do
			Kit.label({
				Position = UDim2.fromScale(if column == 1 then 0.03 else 0.31 + (column - 2) * 0.23, 0.14),
				Size = UDim2.fromScale(if column == 1 then 0.27 else 0.21, 0.72),
				Font = if column == 1 or header then Theme.Fonts.Body else Theme.Fonts.Title,
				TextColor3 = if header then C.TextDim elseif column == 1 then C.Text else C.Accent,
				TextXAlignment = if column == 1 then Enum.TextXAlignment.Left else Enum.TextXAlignment.Center,
				Text = text,
				_maxText = if header then 16 else 22,
			}, line)
		end
	end
	Kit.label({
		Position = UDim2.fromScale(0.03, 0.77),
		Size = UDim2.fromScale(0.94, 0.22),
		Font = Theme.Fonts.Light,
		TextColor3 = C.TextDim,
		TextWrapped = true,
		Text = string.format(
			"Fly far, earn coins, buy upgrades in the SHOP. Air Boost unlocks after %d jumps. "
				.. "Reach the end of the mountain for a summit bonus, then REBIRTH for a longer one. "
				.. "Each course has its own trick: pads, rings, ice, wind, geysers, clouds, low gravity.",
			Config.AirBoost.UnlockJumps
		),
		_maxText = 18,
	}, body)
	Panels.onOpen("HowToPlay", function()
		Api.fire("UiEvent", "HowToPlayOpened")
	end)
end

function Hints.build(screen: ScreenGui, onLean: (x: number, z: number) -> ())
	setLean = onLean
	row = Kit.box({
		Name = "Hints",
		AnchorPoint = Vector2.new(0.5, 1),
		Position = UDim2.fromScale(0.5, 0.775), -- just above the BOOST button
		Size = UDim2.new(0.9, 0, 0, 40),
		Visible = false,
	}, screen)
	Kit.list(row, Enum.FillDirection.Horizontal, UDim.new(0, 8))
	scale = Theme.scaleOf(row)

	-- Mid-height at the screen edges: clear of the thumbstick (bottom left) and the Roblox
	-- jump button (bottom right). The side menus are hidden while flying.
	leanButton(screen, "Left", LEFT, 0, 0.5)
	leanButton(screen, "Right", RIGHT, 1, 0.5)
	leanButton(screen, "Tuck", UP, 1, 0.26)

	buildHowToPlay()

	State.changed:connect(refresh)
	State.phaseChanged:connect(refresh)
	State.boostChanged:connect(refresh)
	UserInputService.LastInputTypeChanged:Connect(refresh)
end

return Hints
