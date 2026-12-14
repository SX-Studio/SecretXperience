--!strict
--[[
	Ragdoll: turns an R15 character into a physics ragdoll and back again.

	apply():
	  * every limb Motor6D (all except the HumanoidRootPart -> LowerTorso "Root" joint) is
	    DISABLED (not destroyed) and shadowed by a BallSocketConstraint between the two
	    "<JointName>RigAttachment" attachments every R15 rig already has;
	  * a NoCollisionConstraint stops directly connected parts from fighting each other;
	  * the Humanoid keeps limbs non-collidable in most states, so each limb gets an invisible,
	    massless collider welded to it (this is what actually hits the snow);
	  * Humanoid.PlatformStand stops the Humanoid from trying to stand up.
	restore():
	  * destroys everything tagged with the RagdollTemp attribute and re-enables the motors.

	R6 or unusual rigs: apply() returns false and the character simply tumbles as one rigid
	body, so the game still works (the README asks for R15-only in Game Settings).
]]

local Ragdoll = {}

local TEMP_ATTRIBUTE = "RagdollTemp"
local STATE_ATTRIBUTE = "Ragdolled"

-- Cone (UpperAngle) and twist limits per joint family, in degrees.
local LIMITS: { [string]: { cone: number, twist: number } } = {
	Neck = { cone = 35, twist = 40 },
	Waist = { cone = 30, twist = 25 },
	Shoulder = { cone = 95, twist = 70 },
	Elbow = { cone = 75, twist = 10 },
	Wrist = { cone = 30, twist = 20 },
	Hip = { cone = 70, twist = 30 },
	Knee = { cone = 70, twist = 10 },
	Ankle = { cone = 25, twist = 15 },
}

local function limitsFor(jointName: string): { cone: number, twist: number }
	for family, limit in LIMITS do
		if string.find(jointName, family, 1, true) then
			return limit
		end
	end
	return { cone = 45, twist = 30 }
end

local function markTemp(instance: Instance)
	instance:SetAttribute(TEMP_ATTRIBUTE, true)
end

local function bodyParts(character: Model): { BasePart }
	local parts = {}
	for _, child in character:GetChildren() do
		if child:IsA("BasePart") then
			table.insert(parts, child)
		end
	end
	return parts
end

function Ragdoll.isRagdolled(character: Model): boolean
	return character:GetAttribute(STATE_ATTRIBUTE) == true
end

-- Returns true when a full ragdoll was built, false when only rigid-body tumbling applies.
function Ragdoll.apply(character: Model, elasticity: number, friction: number): boolean
	local humanoid = character:FindFirstChildOfClass("Humanoid")
	local root = character:FindFirstChild("HumanoidRootPart")
	if not humanoid or not root or not root:IsA("BasePart") then
		return false
	end
	if Ragdoll.isRagdolled(character) then
		return true
	end

	humanoid.RequiresNeck = false
	humanoid.BreakJointsOnDeath = false
	humanoid.PlatformStand = true
	humanoid.AutoRotate = false

	-- ElasticityWeight 10 makes the Bounce upgrade dominate over whatever it hits.
	local physical = PhysicalProperties.new(0.7, friction, elasticity, 1, 10)
	local built = 0

	if humanoid.RigType == Enum.HumanoidRigType.R15 then
		for _, descendant in character:GetDescendants() do
			if not descendant:IsA("Motor6D") then
				continue
			end
			local part0, part1 = descendant.Part0, descendant.Part1
			-- Only joints between two body parts; keep the root joint so the HRP follows the torso.
			if not part0 or not part1 or part0 == root or part1 == root then
				continue
			end
			if part0.Parent ~= character or part1.Parent ~= character then
				continue
			end
			local attachmentName = descendant.Name .. "RigAttachment"
			local a0 = part0:FindFirstChild(attachmentName)
			local a1 = part1:FindFirstChild(attachmentName)
			if not (a0 and a1 and a0:IsA("Attachment") and a1:IsA("Attachment")) then
				continue -- unusual rig: leave this joint rigid
			end

			local limit = limitsFor(descendant.Name)
			local socket = Instance.new("BallSocketConstraint")
			socket.Name = "Ragdoll_" .. descendant.Name
			socket.Attachment0 = a0
			socket.Attachment1 = a1
			socket.LimitsEnabled = true
			socket.UpperAngle = limit.cone
			socket.TwistLimitsEnabled = true
			socket.TwistLowerAngle = -limit.twist
			socket.TwistUpperAngle = limit.twist
			socket.MaxFrictionTorque = 4
			markTemp(socket)
			socket.Parent = part1

			local noCollide = Instance.new("NoCollisionConstraint")
			noCollide.Name = "Ragdoll_NoCollide"
			noCollide.Part0 = part0
			noCollide.Part1 = part1
			markTemp(noCollide)
			noCollide.Parent = part1

			descendant.Enabled = false
			built += 1
		end
	end

	for _, limb in bodyParts(character) do
		limb.CollisionGroup = "Ragdoll"
		limb.CustomPhysicalProperties = physical
		if limb ~= root and built > 0 then
			local collider = Instance.new("Part")
			collider.Name = "RagdollCollider"
			collider.Size = Vector3.new(
				math.max(limb.Size.X * 0.9, 0.4),
				math.max(limb.Size.Y * 0.9, 0.4),
				math.max(limb.Size.Z * 0.9, 0.4)
			)
			collider.CFrame = limb.CFrame
			collider.Transparency = 1
			collider.CanCollide = true
			collider.CanQuery = false
			collider.CanTouch = false
			collider.Massless = true
			collider.CastShadow = false
			collider.CollisionGroup = "Ragdoll"
			collider.CustomPhysicalProperties = physical
			markTemp(collider)
			local weld = Instance.new("WeldConstraint")
			weld.Part0 = limb
			weld.Part1 = collider
			weld.Parent = collider
			collider.Parent = limb
		end
	end

	character:SetAttribute(STATE_ATTRIBUTE, true)
	return built > 0
end

-- Undoes apply(). Safe to call on a character that is not ragdolled.
function Ragdoll.restore(character: Model)
	for _, descendant in character:GetDescendants() do
		if descendant:GetAttribute(TEMP_ATTRIBUTE) then
			descendant:Destroy()
		elseif descendant:IsA("Motor6D") then
			descendant.Enabled = true
		end
	end
	for _, limb in bodyParts(character) do
		limb.CollisionGroup = "Players"
		limb.CustomPhysicalProperties = nil :: any -- back to the material default
		limb.AssemblyLinearVelocity = Vector3.zero
		limb.AssemblyAngularVelocity = Vector3.zero
	end
	character:SetAttribute(STATE_ATTRIBUTE, false)
end

return Ragdoll
