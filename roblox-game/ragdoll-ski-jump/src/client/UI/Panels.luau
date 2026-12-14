--!strict
-- Panels: modal window manager. One panel open at a time, dimmed backdrop, pop-in tween,
-- close button, tap-outside-to-close, and gamepad focus when a controller is in use.

local GuiService = game:GetService("GuiService")
local UserInputService = game:GetService("UserInputService")

local Kit = require(script.Parent.Kit)
local Theme = require(script.Parent.Theme)

type Entry = { root: GuiObject, close: TextButton, onOpen: (() -> ())? }

local Panels = {}

local screen: ScreenGui? = nil
local backdrop: TextButton? = nil
local entries: { [string]: Entry } = {}
local current: string? = nil

function Panels.init(gui: ScreenGui)
	screen = gui
	local dim = Kit.new("TextButton", {
		Name = "Backdrop",
		Size = UDim2.fromScale(1, 1),
		BackgroundColor3 = Theme.Colors.Backdrop,
		BackgroundTransparency = 0.45,
		BorderSizePixel = 0,
		AutoButtonColor = false,
		Text = "",
		Visible = false,
		ZIndex = 20,
		Selectable = false,
	}, nil, gui) :: TextButton
	dim.Activated:Connect(function()
		Panels.close()
	end)
	backdrop = dim
end

-- Creates a hidden panel and returns its content frame.
function Panels.create(name: string, title: string, size: UDim2?, maxSize: Vector2?): Frame
	assert(screen, "Panels.init first")
	local root = Kit.panel({
		Name = name,
		AnchorPoint = Vector2.new(0.5, 0.5),
		Position = UDim2.fromScale(0.5, 0.48),
		Size = size or UDim2.fromScale(0.7, 0.8),
		Visible = false,
		ZIndex = 21,
		_max = maxSize or Vector2.new(760, 540),
	}, screen)
	-- Swallow taps on the panel itself so they do not reach the backdrop.
	root.Active = true

	Kit.label({
		Name = "Title",
		Position = UDim2.fromScale(0.12, 0.02),
		Size = UDim2.fromScale(0.76, 0.12),
		Font = Theme.Fonts.Title,
		Text = title,
		_maxText = 36,
		ZIndex = 22,
	}, root)
	local close = Kit.button({
		Name = "Close",
		AnchorPoint = Vector2.new(1, 0),
		Position = UDim2.fromScale(0.98, 0.025),
		Size = UDim2.fromScale(0.11, 0.11),
		BackgroundColor3 = Theme.Colors.Danger,
		Text = "X",
		ZIndex = 23,
		_aspect = 1,
		_corner = Theme.Radius.Large,
		_onClick = function()
			Panels.close()
		end,
	}, root)
	local body = Kit.box({
		Name = "Body",
		Position = UDim2.fromScale(0.03, 0.155),
		Size = UDim2.fromScale(0.94, 0.815),
		ZIndex = 22,
	}, root)

	entries[name] = { root = root, close = close }
	return body
end

function Panels.onOpen(name: string, callback: () -> ())
	local entry = entries[name]
	if entry then
		entry.onOpen = callback
	end
end

function Panels.current(): string?
	return current
end

function Panels.close()
	if current then
		local entry = entries[current]
		if entry then
			entry.root.Visible = false
		end
		current = nil
	end
	if backdrop then
		backdrop.Visible = false
	end
	if GuiService.SelectedObject then
		GuiService.SelectedObject = nil
	end
end

function Panels.open(name: string)
	local entry = entries[name]
	if not entry then
		return
	end
	if current == name then
		return
	end
	Panels.close()
	current = name
	if backdrop then
		backdrop.Visible = true
	end
	if entry.onOpen then
		entry.onOpen()
	end
	Theme.popIn(entry.root)
	if UserInputService:GetLastInputType() == Enum.UserInputType.Gamepad1 then
		GuiService.SelectedObject = entry.close
	end
end

function Panels.toggle(name: string)
	if current == name then
		Panels.close()
	else
		Panels.open(name)
	end
end

return Panels
