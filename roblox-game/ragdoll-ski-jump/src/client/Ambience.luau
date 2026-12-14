--!strict
--[[
	Ambience: per-course sky, light and weather, applied on this client only.

	The server creates the Lighting effects once (WorldBuilder.setupLighting, named RSJ_*).
	Here they are blended towards the theme of the course the player has selected
	(Config.Mountains[i].theme), so two players on different courses each see the right sky.
	Falling "snow" (embers on the volcano, stardust on the moon) is one ParticleEmitter on an
	invisible part that follows the camera: cheap, local, and never replicated.
]]

local Lighting = game:GetService("Lighting")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")

local Config = require(ReplicatedStorage.Shared.Config)
local Types = require(ReplicatedStorage.Shared.Types)

local State = require(script.Parent.State)

local Ambience = {}

local BLEND = TweenInfo.new(1.6, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut)
local WHITE = Color3.new(1, 1, 1)

local currentCourse = 0
local snowPart: Part? = nil
local snowEmitter: ParticleEmitter? = nil

local function tween(instance: Instance?, goal: { [string]: any })
	if instance then
		TweenService:Create(instance, BLEND, goal):Play()
	end
end

local function apply(course: number)
	local mountain = Config.Mountains[course]
	if not mountain or course == currentCourse then
		return
	end
	currentCourse = course
	local theme = mountain.theme

	-- ClockTime is tweened the short way round the clock.
	local from = Lighting.ClockTime
	local to = theme.clockTime
	if to - from > 12 then
		Lighting.ClockTime = from + 24
	elseif from - to > 12 then
		Lighting.ClockTime = from - 24
	end
	tween(Lighting, {
		ClockTime = to,
		Brightness = theme.brightness,
		Ambient = theme.ambient,
		OutdoorAmbient = theme.ambient:Lerp(WHITE, 0.15),
	})
	local atmosphere = Lighting:FindFirstChild("RSJ_Atmosphere")
	if atmosphere and atmosphere:IsA("Atmosphere") then
		tween(atmosphere, {
			Color = theme.fog,
			Decay = theme.fog:Lerp(Color3.fromRGB(120, 150, 200), 0.4),
			Haze = theme.haze,
			Density = theme.density,
		})
	end
	local grade = Lighting:FindFirstChild("RSJ_Grade")
	if grade and grade:IsA("ColorCorrectionEffect") then
		tween(grade, { TintColor = theme.tint })
	end
	local emitter = snowEmitter
	if emitter then
		emitter.Rate = theme.snowfall
		emitter.Color = ColorSequence.new(theme.snowfallColor)
		emitter.LightEmission = if theme.glow then 0.8 else 0.2
	end
end

local function buildSnow()
	local part = Instance.new("Part")
	part.Name = "RSJ_Snowfall"
	part.Anchored = true
	part.CanCollide = false
	part.CanQuery = false
	part.CanTouch = false
	part.CastShadow = false
	part.Transparency = 1
	part.Size = Vector3.new(160, 1, 160)

	local emitter = Instance.new("ParticleEmitter")
	emitter.EmissionDirection = Enum.NormalId.Bottom
	emitter.Rate = 0
	emitter.Lifetime = NumberRange.new(4, 6)
	emitter.Speed = NumberRange.new(10, 18)
	emitter.SpreadAngle = Vector2.new(14, 14)
	emitter.Rotation = NumberRange.new(0, 360)
	emitter.RotSpeed = NumberRange.new(-40, 40)
	emitter.Size = NumberSequence.new(0.35, 0.2)
	emitter.Transparency = NumberSequence.new({
		NumberSequenceKeypoint.new(0, 1),
		NumberSequenceKeypoint.new(0.15, 0.25),
		NumberSequenceKeypoint.new(0.85, 0.25),
		NumberSequenceKeypoint.new(1, 1),
	})
	emitter.LightInfluence = 0.4
	emitter.Parent = part
	part.Parent = workspace
	snowPart = part
	snowEmitter = emitter
end

function Ambience.start()
	buildSnow()
	local timer = 0
	RunService.Heartbeat:Connect(function(dt: number)
		timer += dt
		if timer < 0.1 then
			return
		end
		timer = 0
		local camera = workspace.CurrentCamera
		local part = snowPart
		if camera and part then
			-- Ahead of the camera, so fast flights still fly through the flakes.
			part.CFrame = CFrame.new(camera.CFrame.Position + camera.CFrame.LookVector * 40 + Vector3.new(0, 45, 0))
		end
	end)
	State.changed:connect(function(data: Types.PublicState)
		apply(data.course)
	end)
	if State.data then
		apply(State.data.course)
	end
end

return Ambience
