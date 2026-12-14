--!strict
--[[
	RampPath: the geometry of every mountain, as pure math.

	The same functions are used by
	  * the server world builder (to place the ramp and slope parts),
	  * the client rail that drives the sled down the in-run,
	  * the server sanity checks (lip position, slope height under a ragdoll).

	"tier" in this module means a COURSE index into Config.Mountains (the six rebirth
	mountains plus bonus courses).

	Coordinates: each course has its own mountain at X = laneX(tier). +Z is downhill and the lip
	of every ramp is at Z = 0. "s" is the distance along the ramp surface measured BACK from
	the lip, so s = 0 is the lip and larger s is higher up the in-run.
]]

local Config = require(script.Parent.Config)

local P = Config.Physics
local W = Config.World

local THETA = math.rad(P.LaunchAngleDeg)
local BETA = math.rad(P.RampAngleDeg)
local ALPHA = math.rad(P.SlopeAngleDeg)
local R = P.KickerRadius

local RampPath = {}

RampPath.ArcLength = R * (THETA + BETA)
RampPath.SlopeTan = math.tan(ALPHA)
-- Unit vector pointing straight down the landing slope.
RampPath.SlopeDirection = Vector3.new(0, -math.sin(ALPHA), math.cos(ALPHA))
RampPath.LaunchDirection = Vector3.new(0, math.sin(THETA), math.cos(THETA))

-- Number of courses that exist in the world (rebirth mountains + bonus courses).
function RampPath.courseCount(): number
	return #Config.Mountains
end

function RampPath.mountain(tier: number): Config.Mountain
	return Config.Mountains[math.clamp(tier, 1, #Config.Mountains)]
end

function RampPath.laneX(tier: number): number
	return RampPath.mountain(tier).lane * W.LaneSpacing
end

function RampPath.slopeLength(tier: number): number
	return RampPath.mountain(tier).slopeLength
end

function RampPath.lipY(tier: number): number
	return W.BaseY + P.LipDrop + RampPath.SlopeTan * RampPath.slopeLength(tier)
end

function RampPath.lip(tier: number): Vector3
	return Vector3.new(RampPath.laneX(tier), RampPath.lipY(tier), 0)
end

-- Longest in-run this tier ever needs (Ramp Height at the tier's level cap).
function RampPath.maxRunLength(tier: number): number
	return P.BaseRunLength + P.RunPerLevel * RampPath.mountain(tier).levelCap
end

-- Point on the centre line of the ramp surface and the unit travel direction there.
function RampPath.sample(tier: number, s: number): (Vector3, Vector3)
	local lip = RampPath.lip(tier)
	-- Centre of the kicker circle relative to the lip (the kicker is a valley, centre above).
	local cz = -R * math.sin(THETA)
	local cy = R * math.cos(THETA)
	if s <= RampPath.ArcLength then
		local phi = THETA - math.max(s, 0) / R -- tangent angle above horizontal
		local z = cz + R * math.sin(phi)
		local y = cy - R * math.cos(phi)
		return lip + Vector3.new(0, y, z), Vector3.new(0, math.sin(phi), math.cos(phi))
	end
	local z0 = cz - R * math.sin(BETA)
	local y0 = cy - R * math.cos(BETA)
	local extra = s - RampPath.ArcLength
	local z = z0 - extra * math.cos(BETA)
	local y = y0 + extra * math.sin(BETA)
	return lip + Vector3.new(0, y, z), Vector3.new(0, -math.sin(BETA), math.cos(BETA))
end

-- Surface normal (pointing up and away from the ramp) for a travel tangent in the YZ plane.
function RampPath.normal(tangent: Vector3): Vector3
	return Vector3.new(0, tangent.Z, -tangent.Y)
end

-- CFrame of the sled root at path distance s. LookVector = travel direction.
function RampPath.sledCFrame(tier: number, s: number, xOffset: number): CFrame
	local point, tangent = RampPath.sample(tier, s)
	local normal = RampPath.normal(tangent)
	local centre = point + normal * P.SledClearance + Vector3.new(xOffset, 0, 0)
	return CFrame.lookAt(centre, centre + tangent, normal)
end

-- Height of the landing surface under a given Z (slope, then the flat outrun).
function RampPath.slopeY(tier: number, z: number): number
	local length = RampPath.slopeLength(tier)
	if z >= length then
		return W.BaseY
	end
	return RampPath.lipY(tier) - P.LipDrop - RampPath.SlopeTan * z
end

-- Point on the slope surface at a given Z and sideways offset from the lane centre.
function RampPath.slopePoint(tier: number, z: number, xOffset: number): Vector3
	return Vector3.new(RampPath.laneX(tier) + xOffset, RampPath.slopeY(tier, z), z)
end

-- The lobby sits beside the lip of the first mountain so new players watch others launch.
function RampPath.lobbyCentre(): Vector3
	return Vector3.new(RampPath.laneX(1) - W.SlopeWidth / 2 - W.LobbySize / 2 - 40, RampPath.lipY(1) + 6, -20)
end

-- Where characters stand after spawning / returning; faces +X (towards the jump gate).
function RampPath.lobbySpawn(): CFrame
	local centre = RampPath.lobbyCentre() + Vector3.new(-10, 5, 0)
	return CFrame.lookAt(centre, centre + Vector3.xAxis)
end

return RampPath
