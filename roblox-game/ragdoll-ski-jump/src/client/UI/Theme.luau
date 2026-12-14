--!strict
-- Theme: the one place for colours, fonts, radii and tween helpers used by every screen.

local TweenService = game:GetService("TweenService")

local Theme = {}

Theme.Colors = {
	Panel = Color3.fromRGB(24, 36, 68),
	PanelLight = Color3.fromRGB(38, 56, 100),
	PanelStroke = Color3.fromRGB(120, 190, 255),
	Card = Color3.fromRGB(46, 68, 118),
	CardDim = Color3.fromRGB(34, 48, 86),
	Text = Color3.fromRGB(255, 255, 255),
	TextDim = Color3.fromRGB(176, 198, 232),
	Primary = Color3.fromRGB(60, 210, 120), -- JUMP / confirm
	PrimaryDark = Color3.fromRGB(32, 140, 76),
	Accent = Color3.fromRGB(255, 196, 64), -- coins / highlights
	Blue = Color3.fromRGB(70, 150, 255),
	Purple = Color3.fromRGB(170, 110, 255),
	Danger = Color3.fromRGB(240, 90, 90),
	Disabled = Color3.fromRGB(90, 102, 130),
	Backdrop = Color3.fromRGB(6, 10, 24),
}

Theme.Fonts = {
	Title = Enum.Font.FredokaOne,
	Body = Enum.Font.GothamBold,
	Light = Enum.Font.GothamMedium,
}

-- Corner radii as a fraction of the element's smaller side.
Theme.Radius = { Small = 0.12, Medium = 0.18, Large = 0.28, Pill = 0.5 }

Theme.Tweens = {
	Fast = TweenInfo.new(0.12, Enum.EasingStyle.Quad, Enum.EasingDirection.Out),
	Normal = TweenInfo.new(0.25, Enum.EasingStyle.Quad, Enum.EasingDirection.Out),
	Pop = TweenInfo.new(0.35, Enum.EasingStyle.Back, Enum.EasingDirection.Out),
	Slow = TweenInfo.new(0.6, Enum.EasingStyle.Quad, Enum.EasingDirection.Out),
}

function Theme.tween(instance: Instance, info: TweenInfo, goal: { [string]: any }): Tween
	local tween = TweenService:Create(instance, info, goal)
	tween:Play()
	return tween
end

-- Returns (creating if needed) the UIScale used for pop / press animations.
function Theme.scaleOf(target: GuiObject): UIScale
	local existing = target:FindFirstChild("ThemeScale")
	if existing and existing:IsA("UIScale") then
		return existing
	end
	local scale = Instance.new("UIScale")
	scale.Name = "ThemeScale"
	scale.Parent = target
	return scale
end

-- Pop-in: scale from 0.6 to 1 with a little overshoot.
function Theme.popIn(target: GuiObject)
	local scale = Theme.scaleOf(target)
	scale.Scale = 0.6
	target.Visible = true
	Theme.tween(scale, Theme.Tweens.Pop, { Scale = 1 })
end

-- Quick "bump" to draw the eye to a value that just changed.
function Theme.bump(target: GuiObject)
	local scale = Theme.scaleOf(target)
	scale.Scale = 1.18
	Theme.tween(scale, Theme.Tweens.Normal, { Scale = 1 })
end

-- Endless gentle pulse (used by the JUMP button and hint arrows). Returns the tween.
function Theme.pulse(target: GuiObject, amount: number?): Tween
	local scale = Theme.scaleOf(target)
	scale.Scale = 1
	local info = TweenInfo.new(0.6, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut, -1, true)
	return Theme.tween(scale, info, { Scale = 1 + (amount or 0.06) })
end

return Theme
