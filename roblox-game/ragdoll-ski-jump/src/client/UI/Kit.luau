--!strict
--[[
	Kit: small builders so every screen is created from code in the same style.

	Sizing rules (mobile first): positions and sizes use Scale; UIAspectRatioConstraint and
	UISizeConstraint keep things sensible on phones and on large monitors; text is TextScaled
	with a UITextSizeConstraint so it never becomes huge.

	Special keys understood in `props` (they are not Roblox properties):
	  _corner  number   corner radius as a fraction of the smaller side (Theme.Radius.*)
	  _stroke  Color3   adds a UIStroke of that colour
	  _strokeWidth number
	  _aspect  number   adds a UIAspectRatioConstraint (width / height)
	  _aspectWidth number  same, but height always follows the parent's width (list rows)
	  _maxText number   max text size for scaled text (default 28)
	  _min / _max Vector2  UISizeConstraint in pixels
]]

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Assets = require(ReplicatedStorage.Shared.Assets)
local SoundController = require(script.Parent.Parent.SoundController)
local Theme = require(script.Parent.Theme)

export type Props = { [string]: any }

local Kit = {}

local function decorate(instance: Instance, props: Props)
	if props._corner then
		local corner = Instance.new("UICorner")
		corner.CornerRadius = UDim.new(props._corner, 0)
		corner.Parent = instance
	end
	if props._stroke then
		local stroke = Instance.new("UIStroke")
		stroke.Color = props._stroke
		stroke.Thickness = props._strokeWidth or 2
		stroke.ApplyStrokeMode = Enum.ApplyStrokeMode.Border
		stroke.Parent = instance
	end
	if props._aspect then
		local aspect = Instance.new("UIAspectRatioConstraint")
		aspect.AspectRatio = props._aspect
		aspect.Parent = instance
	end
	if props._aspectWidth then
		-- Height follows width: safe inside auto-sizing scrolling lists.
		local aspect = Instance.new("UIAspectRatioConstraint")
		aspect.AspectRatio = props._aspectWidth
		aspect.AspectType = Enum.AspectType.ScaleWithParentSize
		aspect.DominantAxis = Enum.DominantAxis.Width
		aspect.Parent = instance
	end
	if props._min or props._max then
		local limit = Instance.new("UISizeConstraint")
		if props._min then
			limit.MinSize = props._min
		end
		if props._max then
			limit.MaxSize = props._max
		end
		limit.Parent = instance
	end
	if props._maxText and (instance:IsA("TextLabel") or instance:IsA("TextButton") or instance:IsA("TextBox")) then
		local limit = Instance.new("UITextSizeConstraint")
		limit.MaxTextSize = props._maxText
		limit.MinTextSize = 8
		limit.Parent = instance
	end
end

-- Generic creator: defaults first, then props, special keys, and Parent LAST.
function Kit.new(className: string, defaults: Props, props: Props?, parent: Instance?): Instance
	local instance = Instance.new(className)
	local merged: Props = table.clone(defaults)
	if props then
		for key, value in props do
			merged[key] = value
		end
	end
	for key, value in merged do
		if string.sub(key, 1, 1) ~= "_" then
			(instance :: any)[key] = value
		end
	end
	decorate(instance, merged)
	if parent then
		instance.Parent = parent
	end
	return instance
end

function Kit.frame(props: Props?, parent: Instance?): Frame
	return Kit.new("Frame", { BackgroundColor3 = Theme.Colors.Panel, BorderSizePixel = 0 }, props, parent) :: Frame
end

-- Invisible layout container.
function Kit.box(props: Props?, parent: Instance?): Frame
	return Kit.new("Frame", { BackgroundTransparency = 1, BorderSizePixel = 0 }, props, parent) :: Frame
end

function Kit.label(props: Props?, parent: Instance?): TextLabel
	return Kit.new("TextLabel", {
		BackgroundTransparency = 1,
		BorderSizePixel = 0,
		Font = Theme.Fonts.Body,
		TextColor3 = Theme.Colors.Text,
		TextScaled = true,
		Text = "",
		_maxText = 28,
	}, props, parent) :: TextLabel
end

function Kit.textBox(props: Props?, parent: Instance?): TextBox
	return Kit.new("TextBox", {
		BackgroundColor3 = Theme.Colors.CardDim,
		BorderSizePixel = 0,
		Font = Theme.Fonts.Body,
		TextColor3 = Theme.Colors.Text,
		PlaceholderColor3 = Theme.Colors.TextDim,
		TextScaled = true,
		ClearTextOnFocus = false,
		Text = "",
		_corner = Theme.Radius.Medium,
		_maxText = 26,
	}, props, parent) :: TextBox
end

-- Styled button with press animation and click sound. Use _onClick for the handler.
function Kit.button(props: Props?, parent: Instance?): TextButton
	local button = Kit.new("TextButton", {
		BackgroundColor3 = Theme.Colors.Blue,
		BorderSizePixel = 0,
		AutoButtonColor = false,
		Font = Theme.Fonts.Title,
		TextColor3 = Theme.Colors.Text,
		TextScaled = true,
		Text = "",
		_corner = Theme.Radius.Medium,
		_stroke = Color3.new(0, 0, 0),
		_strokeWidth = 2,
		_maxText = 30,
	}, props, parent) :: TextButton

	local stroke = button:FindFirstChildOfClass("UIStroke")
	if stroke then
		stroke.Transparency = 0.65
	end
	-- Subtle top-to-bottom shading so flat fallback buttons still look deliberate.
	local gradient = Instance.new("UIGradient")
	gradient.Rotation = 90
	gradient.Color = ColorSequence.new(Color3.new(1, 1, 1), Color3.fromRGB(205, 205, 215))
	gradient.Parent = button

	-- A soft dark edge under the text keeps labels readable on bright course colours.
	button.TextStrokeColor3 = Color3.new(0, 0, 0)
	button.TextStrokeTransparency = 0.75

	local scale = Theme.scaleOf(button)
	-- Hover lift for mouse players; press squash for everyone.
	button.MouseEnter:Connect(function()
		if button.Active then
			Theme.tween(scale, Theme.Tweens.Fast, { Scale = 1.04 })
		end
	end)
	button.MouseLeave:Connect(function()
		Theme.tween(scale, Theme.Tweens.Fast, { Scale = 1 })
	end)
	button.InputBegan:Connect(function(input: InputObject)
		if
			input.UserInputType == Enum.UserInputType.MouseButton1
			or input.UserInputType == Enum.UserInputType.Touch
		then
			Theme.tween(scale, Theme.Tweens.Fast, { Scale = 0.93 })
		end
	end)
	button.InputEnded:Connect(function()
		Theme.tween(scale, Theme.Tweens.Fast, { Scale = 1 })
	end)
	local onClick: (() -> ())? = if props then props._onClick else nil
	button.Activated:Connect(function()
		if not button.Active then
			return
		end
		SoundController.play("Sfx_Click", 0.5)
		if onClick then
			onClick()
		end
	end)
	return button
end

-- Greys a button out (and stops clicks) or restores its colour.
function Kit.setEnabled(button: TextButton, enabled: boolean, color: Color3?)
	button.Active = enabled
	button.BackgroundColor3 = if enabled then (color or Theme.Colors.Blue) else Theme.Colors.Disabled
	button.TextTransparency = if enabled then 0 else 0.35
end

function Kit.list(parent: Instance, direction: Enum.FillDirection, padding: UDim, props: Props?): UIListLayout
	return Kit.new("UIListLayout", {
		FillDirection = direction,
		SortOrder = Enum.SortOrder.LayoutOrder,
		Padding = padding,
		HorizontalAlignment = Enum.HorizontalAlignment.Center,
		VerticalAlignment = Enum.VerticalAlignment.Center,
	}, props, parent) :: UIListLayout
end

function Kit.padding(parent: Instance, scaleX: number, scaleY: number): UIPadding
	return Kit.new("UIPadding", {
		PaddingLeft = UDim.new(scaleX, 0),
		PaddingRight = UDim.new(scaleX, 0),
		PaddingTop = UDim.new(scaleY, 0),
		PaddingBottom = UDim.new(scaleY, 0),
	}, nil, parent) :: UIPadding
end

--[[
	Icon: an ImageLabel when the named asset exists, otherwise a coloured badge with a short
	glyph so the UI still reads well before any art is delivered.
]]
function Kit.icon(assetName: string, glyph: string, color: Color3, props: Props?, parent: Instance?): GuiObject
	if Assets.has(assetName) then
		return Kit.new("ImageLabel", {
			BackgroundTransparency = 1,
			Image = Assets.url(assetName),
			ScaleType = Enum.ScaleType.Fit,
			_aspect = 1,
		}, props, parent) :: ImageLabel
	end
	local badge = Kit.new("Frame", {
		BackgroundColor3 = color,
		BorderSizePixel = 0,
		_corner = Theme.Radius.Pill,
		_stroke = Color3.new(1, 1, 1),
		_strokeWidth = 1.5,
		_aspect = 1,
	}, props, parent) :: Frame
	Kit.label({
		Size = UDim2.fromScale(0.8, 0.8),
		Position = UDim2.fromScale(0.5, 0.5),
		AnchorPoint = Vector2.new(0.5, 0.5),
		Font = Theme.Fonts.Title,
		Text = glyph,
		_maxText = 22,
	}, badge)
	return badge
end

-- Panel background: the Panel_Frame image when provided, otherwise a rounded gradient card.
function Kit.panel(props: Props?, parent: Instance?): GuiObject
	if Assets.has("Panel_Frame") then
		return Kit.new("ImageLabel", {
			BackgroundTransparency = 1,
			Image = Assets.url("Panel_Frame"),
			ScaleType = Enum.ScaleType.Slice,
			SliceCenter = Rect.new(64, 64, 192, 192),
		}, props, parent) :: ImageLabel
	end
	local frame = Kit.new("Frame", {
		BackgroundColor3 = Theme.Colors.Panel,
		BorderSizePixel = 0,
		_corner = 0.06,
		_stroke = Theme.Colors.PanelStroke,
		_strokeWidth = 3,
	}, props, parent) :: Frame
	local gradient = Instance.new("UIGradient")
	gradient.Rotation = 90
	gradient.Color = ColorSequence.new(Color3.new(1, 1, 1), Color3.fromRGB(170, 185, 225))
	gradient.Parent = frame
	-- Glossy border: the stroke fades from bright at the top to deep blue at the bottom,
	-- which reads as a lit edge with a shadow underneath.
	local stroke = frame:FindFirstChildOfClass("UIStroke")
	if stroke then
		local edge = Instance.new("UIGradient")
		edge.Rotation = 90
		edge.Color = ColorSequence.new(Color3.new(1, 1, 1), Color3.fromRGB(70, 110, 190))
		edge.Parent = stroke
	end
	return frame
end

-- Vertical scrolling list that grows with its content.
function Kit.scroll(props: Props?, parent: Instance?): ScrollingFrame
	return Kit.new("ScrollingFrame", {
		BackgroundTransparency = 1,
		BorderSizePixel = 0,
		ScrollBarThickness = 6,
		ScrollBarImageColor3 = Theme.Colors.PanelStroke,
		CanvasSize = UDim2.new(),
		AutomaticCanvasSize = Enum.AutomaticSize.Y,
		ScrollingDirection = Enum.ScrollingDirection.Y,
	}, props, parent) :: ScrollingFrame
end

return Kit
