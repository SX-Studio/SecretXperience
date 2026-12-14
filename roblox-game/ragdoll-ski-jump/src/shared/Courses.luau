--!strict
--[[
	Courses: where each course's gimmicks are, as pure deterministic maths.

	The same list is used by
	  * the server world builder (to place the visuals),
	  * the owning client (to detect and apply a gimmick while tumbling),
	  * the server jump monitor (to check a reported gimmick is real, near and unused before
	    widening its speed allowance).
	Nothing is replicated: both sides generate the list from the same seed.

	Trigger shapes
	  ice sheets : a rectangle on the slope (z .. z + length, |x - gx| < width / 2)
	  everything else: a vertical cylinder (horizontal distance < Gimmicks.Radius) reaching
	  `reach` studs above the slope surface. Pads and geysers must be touched (low reach),
	  rings, wind gates and clouds are tall so they can be hit in the air.
]]

local Config = require(script.Parent.Config)
local RampPath = require(script.Parent.RampPath)

local G = Config.Gimmicks
local W = Config.World

export type Gimmick = {
	index: number,
	kind: Config.GimmickKind,
	z: number, -- distance down the slope
	x: number, -- sideways offset from the lane centre
	length: number, -- ice only
	width: number, -- ice only
	reach: number, -- how far above the slope it still triggers
	impulse: Vector3, -- velocity added on trigger (zero for ice)
}

local Courses = {}

local cache: { [number]: { Gimmick } } = {}

local IMPULSE: { [string]: Vector3 } = {
	pads = Vector3.new(0, G.PadUp, G.PadForward),
	rings = Vector3.new(0, G.RingUp, G.RingForward),
	wind = Vector3.new(0, G.WindUp, G.WindForward),
	geyser = Vector3.new(0, G.GeyserUp, G.GeyserForward),
	cloud = Vector3.new(0, G.CloudUp, G.CloudForward),
}

local REACH: { [string]: number } = { pads = 7, geyser = 9, rings = 46, wind = 46, cloud = 46 }

function Courses.gimmicks(course: number): { Gimmick }
	local existing = cache[course]
	if existing then
		return existing
	end
	local mountain = RampPath.mountain(course)
	local list: { Gimmick } = {}
	local kind = mountain.gimmick
	if kind ~= "lowgrav" then
		local rng = Random.new(9100 + course)
		local z = G.FirstZ
		local half = W.SlopeWidth / 2 - 22
		while z < mountain.slopeLength - 120 do
			local x = rng:NextNumber(-half, half)
			if kind == "ice" then
				table.insert(list, {
					index = #list + 1,
					kind = kind,
					z = z,
					x = x * 0.5,
					length = G.IceLength,
					width = 70,
					reach = 5,
					impulse = Vector3.zero,
				})
			else
				table.insert(list, {
					index = #list + 1,
					kind = kind,
					z = z,
					x = x,
					length = 0,
					width = 0,
					reach = REACH[kind] or 10,
					impulse = IMPULSE[kind] or Vector3.zero,
				})
			end
			-- Sparser further down long slopes so the part count stays low.
			z += G.Spacing * rng:NextNumber(0.8, 1.25) * (if z > 3000 then 1.8 else 1)
		end
	end
	cache[course] = list
	return list
end

function Courses.isLowGravity(course: number): boolean
	return RampPath.mountain(course).gimmick == "lowgrav"
end

-- Is a point (world position) inside this gimmick's trigger volume?
function Courses.inside(course: number, gimmick: Gimmick, position: Vector3): boolean
	local z = position.Z
	local x = position.X - RampPath.laneX(course)
	local height = position.Y - RampPath.slopeY(course, z)
	if height > gimmick.reach or height < -6 then
		return false
	end
	if gimmick.kind == "ice" then
		return z >= gimmick.z and z <= gimmick.z + gimmick.length and math.abs(x - gimmick.x) <= gimmick.width / 2
	end
	local dx = x - gimmick.x
	local dz = z - gimmick.z
	return dx * dx + dz * dz <= G.Radius * G.Radius
end

-- Speed allowance the server grants for one use (0 for ice: it only removes drag).
function Courses.allowance(gimmick: Gimmick): number
	return gimmick.impulse.Magnitude
end

return Courses
