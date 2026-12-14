--!strict
--[[
	Sled: builds the sled model for a jump and the constraints the in-run rail uses.

	The rider lies head-first on the sled (welded by the HumanoidRootPart). Two constraints sit
	on the sled root:
	  * "Rail"      LinearVelocity   - holds the sled still until the owning client drives it
	  * "RailAlign" AlignOrientation - keeps the sled pointing down the ramp
	The server creates them ENABLED with zero velocity so the sled cannot slip before the
	client starts; the owning client then updates their targets locally every frame.
]]

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)

local Sled = {}

-- Rider pose relative to the sled root: lying prone, head towards the nose (-Z).
Sled.RIDER_OFFSET = CFrame.new(0, 1.0, 0.4) * CFrame.Angles(-math.pi / 2, 0, 0)

local function piece(root: BasePart, size: Vector3, offset: CFrame, color: Color3, material: Enum.Material): Part
	local p = Instance.new("Part")
	p.Size = size
	p.Color = color
	p.Material = material
	p.Massless = true
	p.CanCollide = false
	p.CanQuery = false
	p.CanTouch = false
	p.CastShadow = false
	p.CollisionGroup = "Sleds"
	p.CFrame = root.CFrame * offset
	local weld = Instance.new("WeldConstraint")
	weld.Part0 = root
	weld.Part1 = p
	weld.Parent = p
	p.Parent = root.Parent
	return p
end

export type Style = { paint: string, trail: string }

-- style.paint / style.trail are the player's saved customisation (Config.Paints / Trails);
-- "default" keeps the sled's own colours.
function Sled.create(sledId: string, cframe: CFrame, megaLaunch: boolean, style: Style?): (Model, BasePart)
	local info = Config.Sleds[sledId] or Config.Sleds.plank
	local paint = if style then Config.Paints[style.paint] else nil
	local trailStyle = if style then Config.Trails[style.trail] else nil
	local bodyColor = if paint and paint.color then paint.color else info.color

	local model = Instance.new("Model")
	model.Name = "Sled"

	local root = Instance.new("Part")
	root.Name = "Root"
	root.Size = Vector3.new(3.4, 0.5, 6.5)
	root.Color = bodyColor
	root.Material = info.material
	root.CFrame = cframe
	root.CollisionGroup = "Sleds"
	root.CastShadow = false
	-- Slippery, and guaranteed to be the assembly root once the rider is welded on.
	root.CustomPhysicalProperties = PhysicalProperties.new(1, 0.02, 0.1, 100, 1)
	root.RootPriority = 50
	root.Parent = model
	model.PrimaryPart = root

	local dark = bodyColor:Lerp(Color3.new(0, 0, 0), 0.45)
	piece(root, Vector3.new(0.35, 0.45, 7), CFrame.new(-1.3, -0.4, 0), dark, Enum.Material.Metal)
	piece(root, Vector3.new(0.35, 0.45, 7), CFrame.new(1.3, -0.4, 0), dark, Enum.Material.Metal)
	piece(
		root,
		Vector3.new(3.4, 0.5, 1.4),
		CFrame.new(0, 0.35, -3.6) * CFrame.Angles(math.rad(35), 0, 0),
		bodyColor,
		info.material
	)

	local centre = Instance.new("Attachment")
	centre.Name = "Centre"
	centre.Parent = root

	local rail = Instance.new("LinearVelocity")
	rail.Name = "Rail"
	rail.Attachment0 = centre
	rail.RelativeTo = Enum.ActuatorRelativeTo.World
	rail.VelocityConstraintMode = Enum.VelocityConstraintMode.Vector
	rail.VectorVelocity = Vector3.zero
	rail.MaxForce = math.huge
	rail.Parent = root

	local align = Instance.new("AlignOrientation")
	align.Name = "RailAlign"
	align.Mode = Enum.OrientationAlignmentMode.OneAttachment
	align.Attachment0 = centre
	align.CFrame = cframe.Rotation
	align.RigidityEnabled = true
	align.Parent = root

	-- Trail between two rear attachments, coloured per sled.
	local left = Instance.new("Attachment")
	left.Position = Vector3.new(-1.5, 0, 3.2)
	left.Parent = root
	local right = Instance.new("Attachment")
	right.Position = Vector3.new(1.5, 0, 3.2)
	right.Parent = root
	local trail = Instance.new("Trail")
	trail.Attachment0 = left
	trail.Attachment1 = right
	trail.Lifetime = if megaLaunch then 1.2 else 0.6
	trail.MinLength = 0.2
	trail.LightEmission = 0.6
	local trailColors = if trailStyle then trailStyle.colors else nil
	if trailColors and #trailColors >= 2 then
		local keypoints = {}
		for index, color in trailColors do
			table.insert(keypoints, ColorSequenceKeypoint.new((index - 1) / (#trailColors - 1), color))
		end
		trail.Color = ColorSequence.new(keypoints)
		trail.Lifetime += 0.3
	else
		trail.Color = ColorSequence.new(info.trail)
	end
	trail.Transparency = NumberSequence.new(0.2, 1)
	trail.Parent = root

	-- Snow spray. Default particle texture, low rate: cheap on phones.
	local spray = Instance.new("ParticleEmitter")
	spray.Name = "Spray"
	spray.Rate = 25
	spray.Lifetime = NumberRange.new(0.4, 0.8)
	spray.Speed = NumberRange.new(6, 12)
	spray.SpreadAngle = Vector2.new(35, 35)
	spray.EmissionDirection = Enum.NormalId.Back
	spray.Size = NumberSequence.new(1.2, 0)
	spray.Color = ColorSequence.new(Color3.new(1, 1, 1))
	spray.Transparency = NumberSequence.new(0.3, 1)
	spray.Acceleration = Vector3.new(0, -20, 0)
	spray.Parent = root

	return model, root
end

return Sled
