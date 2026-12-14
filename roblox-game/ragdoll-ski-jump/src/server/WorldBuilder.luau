--!strict
--[[
	WorldBuilder: builds the entire map from primitives at server start. No models, no asset
	ids, no Terrain.

	Layout (documented in README): ONE shared mountain per course, side by side on the X axis
	(six rebirth mountains plus the bonus course next to the lobby).
	  * Ramp Height does not change geometry; it moves the START POINT further up one long
	    in-run (painted stripes mark every 5 levels).
	  * Many players can use the same mountain at once because characters, ragdolls and sleds
	    are in collision groups that do not collide with each other.
	  * Every course has its own theme (Config.Mountains[i].theme): colours, materials,
	    decoration style and one gimmick whose positions come from shared/Courses.

	Part budget (all anchored, CastShadow off, decoration has no collision / touch / query):
	about 3,300 parts for the seven courses and the lobby (estimate from the builder's own
	counts; the exact number is printed once at start-up). Rough split: slopes, banks and
	walls 340; ramps 460; distance lines, flags and arches 700; slope obstacles 420; scenery
	clusters and fences 1,100; gimmicks 210; lobby 60. To go lower on weak devices lower
	DECOR_CLUSTERS (each step of 10 removes about 300 parts), raise OBSTACLE_SPACING, or
	thin buildMarkers.
]]

local Lighting = game:GetService("Lighting")
local PhysicsService = game:GetService("PhysicsService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Courses = require(ReplicatedStorage.Shared.Courses)
local RampPath = require(ReplicatedStorage.Shared.RampPath)

local P = Config.Physics
local W = Config.World

local SEGMENT_LENGTH = 1800 -- max horizontal length of one slope part (Part size limit is 2048)
local OBSTACLE_SPACING = 140 -- one obstacle per this many studs of slope
local DECOR_CLUSTERS = 36 -- max decoration clusters per course (each side alternates)
local ARC_SEGMENTS = 12
local ICE = Color3.fromRGB(170, 215, 245)
local WHITE = Color3.new(1, 1, 1)

export type World = {
	folder: Folder,
	dynamic: Folder, -- sleds and other runtime parts
	flags: Folder, -- record flags placed by LeaderboardService
	jumpPad: BasePart,
	leaderboardList: Frame, -- rows are added by LeaderboardService
	partCount: number,
}

local WorldBuilder = {}

local partCount = 0

local function part(props: { [string]: any }, parent: Instance): Part
	local p = Instance.new("Part")
	p.Anchored = true
	p.TopSurface = Enum.SurfaceType.Smooth
	p.BottomSurface = Enum.SurfaceType.Smooth
	p.CastShadow = false
	for key, value in props do
		(p :: any)[key] = value
	end
	p.Parent = parent
	partCount += 1
	return p
end

-- Decorative parts never need physics or raycasts.
local function decor(props: { [string]: any }, parent: Instance): Part
	props.CanCollide = false
	props.CanQuery = false
	props.CanTouch = false
	return part(props, parent)
end

local function textSurface(target: BasePart, face: Enum.NormalId, text: string, color: Color3, maxDistance: number?)
	local gui = Instance.new("SurfaceGui")
	gui.Face = face
	gui.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	gui.PixelsPerStud = 12
	gui.LightInfluence = 0
	gui.MaxDistance = maxDistance or 900
	local label = Instance.new("TextLabel")
	label.Size = UDim2.fromScale(1, 1)
	label.BackgroundTransparency = 1
	label.Font = Enum.Font.FredokaOne
	label.TextScaled = true
	label.TextColor3 = color
	label.TextStrokeTransparency = 0.6
	label.Text = text
	label.Parent = gui
	gui.Parent = target
end

local function setupCollisionGroups()
	for _, name in { "Players", "Ragdoll", "Sleds" } do
		PhysicsService:RegisterCollisionGroup(name)
	end
	local pairsOff = {
		{ "Players", "Players" },
		{ "Players", "Ragdoll" },
		{ "Players", "Sleds" },
		{ "Ragdoll", "Ragdoll" },
		{ "Ragdoll", "Sleds" },
		{ "Sleds", "Sleds" },
	}
	for _, pair in pairsOff do
		PhysicsService:CollisionGroupSetCollidable(pair[1], pair[2], false)
	end
end

-- Server defaults = the lobby / first course look. Each client then blends these same
-- objects (found by name) towards the theme of the course it is on (client/Ambience).
local function setupLighting()
	local theme = Config.Mountains[1].theme
	Lighting.ClockTime = theme.clockTime
	Lighting.Brightness = theme.brightness
	Lighting.Ambient = theme.ambient
	Lighting.OutdoorAmbient = theme.ambient:Lerp(WHITE, 0.15)
	Lighting.ColorShift_Top = Color3.fromRGB(255, 244, 225)
	Lighting.EnvironmentDiffuseScale = 0.6
	Lighting.EnvironmentSpecularScale = 0.4
	Lighting.FogEnd = 100000

	local atmosphere = Instance.new("Atmosphere")
	atmosphere.Name = "RSJ_Atmosphere"
	atmosphere.Density = theme.density
	atmosphere.Offset = 0.1
	atmosphere.Color = theme.fog
	atmosphere.Decay = theme.fog:Lerp(Color3.fromRGB(120, 150, 200), 0.4)
	atmosphere.Glare = 0.15
	atmosphere.Haze = theme.haze
	atmosphere.Parent = Lighting

	local bloom = Instance.new("BloomEffect")
	bloom.Name = "RSJ_Bloom"
	bloom.Intensity = 0.3
	bloom.Size = 22
	bloom.Threshold = 1.05
	bloom.Parent = Lighting

	local grade = Instance.new("ColorCorrectionEffect")
	grade.Name = "RSJ_Grade"
	grade.Saturation = 0.14
	grade.Contrast = 0.07
	grade.TintColor = theme.tint
	grade.Parent = Lighting

	local rays = Instance.new("SunRaysEffect")
	rays.Name = "RSJ_SunRays"
	rays.Intensity = 0.06
	rays.Spread = 0.7
	rays.Parent = Lighting
end

-- CFrame on the landing slope surface at z: LookVector points downhill, UpVector is the normal.
local function slopeCFrame(tier: number, z: number, xOffset: number): CFrame
	local point = RampPath.slopePoint(tier, z, xOffset)
	return CFrame.lookAt(point, point + RampPath.SlopeDirection)
end

local function buildSlope(tier: number, folder: Instance)
	local mountain = RampPath.mountain(tier)
	local theme = mountain.theme
	local length = mountain.slopeLength
	local slippery = PhysicalProperties.new(0.9, P.SlopeFriction, 0.35, 1, 1)
	local halfWidth = W.SlopeWidth / 2
	local laneX = RampPath.laneX(tier)

	local z0 = -W.SlopeBack
	while z0 < length do
		local z1 = math.min(z0 + SEGMENT_LENGTH, length)
		local a = RampPath.slopePoint(tier, z0, 0)
		local b = RampPath.slopePoint(tier, z1, 0)
		local segLength = (b - a).Magnitude
		local surface = CFrame.lookAt((a + b) / 2, b)
		part({
			Name = "Slope",
			Size = Vector3.new(W.SlopeWidth, W.SlopeThickness, segLength + 0.5),
			CFrame = surface * CFrame.new(0, -W.SlopeThickness / 2, 0),
			Material = theme.snowMaterial,
			Color = theme.snow,
			CustomPhysicalProperties = slippery,
		}, folder)
		for _, side in { -1, 1 } do
			-- Snow bank: a low berm the ragdoll can hit...
			part({
				Name = "Berm",
				Size = Vector3.new(6, 14, segLength),
				CFrame = surface * CFrame.new(side * (halfWidth + 3), 5, 0),
				Material = theme.snowMaterial,
				Color = theme.berm,
			}, folder)
			-- ...backed by a big rounded drift (visual only) so the slope sits in a valley...
			decor({
				Name = "Drift",
				Shape = Enum.PartType.Cylinder,
				Size = Vector3.new(segLength, 46, 46),
				CFrame = surface * CFrame.new(side * (halfWidth + 24), -6, 0) * CFrame.Angles(0, math.pi / 2, 0),
				Material = theme.snowMaterial,
				Color = theme.berm:Lerp(theme.snow, 0.5),
			}, folder)
			-- ...and a tall invisible wall so ragdolls always stay on their mountain.
			part({
				Name = "Wall",
				Size = Vector3.new(4, 500, segLength),
				CFrame = surface * CFrame.new(side * (halfWidth + 8), 250, 0),
				Transparency = 1,
				CanQuery = false,
			}, folder)
		end
		z0 = z1
	end

	-- Flat outrun: high friction, and closed on every side (tall walls plus a roof) so a fast
	-- ragdoll that clears the mountain is always caught instead of leaving the map.
	local outCentre = Vector3.new(laneX, W.BaseY - W.SlopeThickness / 2, length + W.OutrunLength / 2)
	part({
		Name = "Outrun",
		Size = Vector3.new(W.SlopeWidth + 24, W.SlopeThickness, W.OutrunLength + 2),
		CFrame = CFrame.new(outCentre),
		Material = theme.snowMaterial,
		Color = theme.snow,
		CustomPhysicalProperties = PhysicalProperties.new(0.9, 2, 0, 100, 100),
	}, folder)
	for _, side in { -1, 1 } do
		part({
			Name = "OutrunWall",
			Size = Vector3.new(8, 500, W.OutrunLength + 60),
			CFrame = CFrame.new(laneX + side * (halfWidth + 12), W.BaseY + 250, length + W.OutrunLength / 2 + 20),
			Transparency = 1,
			CanQuery = false,
		}, folder)
	end
	part({
		Name = "OutrunRoof",
		Size = Vector3.new(W.SlopeWidth + 40, 8, W.OutrunLength + 60),
		CFrame = CFrame.new(laneX, W.BaseY + 500, length + W.OutrunLength / 2 + 20),
		Transparency = 1,
		CanQuery = false,
	}, folder)
	-- The end wall is thick (fast limbs cannot tunnel through it) and soft (no bounce back).
	part({
		Name = "EndWall",
		Size = Vector3.new(W.SlopeWidth + 40, 500, 60),
		CFrame = CFrame.new(laneX, W.BaseY + 250, length + W.OutrunLength + 30),
		Transparency = 1,
		CanQuery = false,
		CustomPhysicalProperties = PhysicalProperties.new(0.9, 2, 0, 100, 100),
	}, folder)
	local finish = decor({
		Name = "FinishBanner",
		Size = Vector3.new(W.SlopeWidth + 24, 70, 3),
		CFrame = CFrame.new(laneX, W.BaseY + 35, length + W.OutrunLength - 2),
		Material = Enum.Material.SmoothPlastic,
		Color = mountain.accent,
	}, folder)
	textSurface(
		finish,
		Enum.NormalId.Front,
		"MOUNTAIN CLEARED!\n" .. tostring(length) .. " " .. Config.DISTANCE_UNIT,
		WHITE,
		1500
	)
	-- Finish arch and checkered line at the bottom of the slope.
	for _, side in { -1, 1 } do
		decor({
			Name = "FinishPost",
			Size = Vector3.new(5, 44, 5),
			CFrame = CFrame.new(laneX + side * (halfWidth - 2), W.BaseY + 22, length + 4),
			Material = Enum.Material.Metal,
			Color = Color3.fromRGB(245, 245, 250),
		}, folder)
	end
	local arch = decor({
		Name = "FinishArch",
		Size = Vector3.new(W.SlopeWidth, 12, 3),
		CFrame = CFrame.new(laneX, W.BaseY + 46, length + 4),
		Material = Enum.Material.SmoothPlastic,
		Color = Color3.fromRGB(30, 32, 44),
	}, folder)
	textSurface(arch, Enum.NormalId.Front, "FINISH", WHITE, 1500)
	for i = 0, 9 do
		decor({
			Name = "Checker",
			Size = Vector3.new(W.SlopeWidth / 10, 0.3, 7),
			CFrame = CFrame.new(laneX - halfWidth + (i + 0.5) * W.SlopeWidth / 10, W.BaseY + 0.1, length + 4),
			Material = Enum.Material.SmoothPlastic,
			Color = if i % 2 == 0 then Color3.fromRGB(25, 25, 32) else WHITE,
		}, folder)
	end
end

local function buildRamp(tier: number, folder: Instance)
	local mountain = RampPath.mountain(tier)
	local maxRun = RampPath.maxRunLength(tier)
	local topS = maxRun + 26 -- a little deck behind the highest start point
	local ice = PhysicalProperties.new(0.9, 0.02, 0.05, 100, 1)
	local thickness = 3
	local dark = mountain.accent:Lerp(Color3.new(0, 0, 0), 0.55)

	local function surfacePart(sHigh: number, sLow: number, name: string, color: Color3)
		local a = RampPath.sample(tier, sHigh)
		local b = RampPath.sample(tier, sLow)
		local surface = CFrame.lookAt((a + b) / 2, b)
		part({
			Name = name,
			Size = Vector3.new(W.RampWidth, thickness, (b - a).Magnitude + 0.6),
			CFrame = surface * CFrame.new(0, -thickness / 2, 0),
			Material = Enum.Material.Ice,
			Color = color,
			CustomPhysicalProperties = ice,
		}, folder)
		return surface, (b - a).Magnitude
	end

	-- Straight in-run: side walls in the course colour with a bright top rail.
	local straight, straightLength = surfacePart(topS, RampPath.ArcLength, "InRun", ICE)
	for _, side in { -1, 1 } do
		part({
			Name = "Rail",
			Size = Vector3.new(1.5, 4, straightLength),
			CFrame = straight * CFrame.new(side * (W.RampWidth / 2 + 0.75), 0.5, 0),
			Material = Enum.Material.Metal,
			Color = dark,
		}, folder)
		decor({
			Name = "RailTop",
			Size = Vector3.new(0.7, 0.7, straightLength),
			CFrame = straight * CFrame.new(side * (W.RampWidth / 2 + 0.75), 2.9, 0),
			Material = Enum.Material.Neon,
			Color = mountain.accent,
		}, folder)
	end
	-- Centre guide line down the in-run.
	decor({
		Name = "GuideLine",
		Size = Vector3.new(1, 0.1, straightLength),
		CFrame = straight * CFrame.new(0, 0.06, 0),
		Material = Enum.Material.SmoothPlastic,
		Color = mountain.accent,
		Transparency = 0.35,
	}, folder)

	-- Curved kicker, approximated by short flat segments; the last third is striped.
	for i = 1, ARC_SEGMENTS do
		local sHigh = RampPath.ArcLength * (1 - (i - 1) / ARC_SEGMENTS)
		local sLow = RampPath.ArcLength * (1 - i / ARC_SEGMENTS)
		local striped = i > ARC_SEGMENTS - 4
		local color = if striped then (if i % 2 == 0 then mountain.accent else WHITE) else ICE
		local surface, segLength = surfacePart(sHigh, sLow, "Kicker", color)
		for _, side in { -1, 1 } do
			part({
				Name = "KickerRail",
				Size = Vector3.new(1.5, 4, segLength + 0.6),
				CFrame = surface * CFrame.new(side * (W.RampWidth / 2 + 0.75), 0.5, 0),
				Material = Enum.Material.Metal,
				Color = dark,
			}, folder)
		end
	end
	-- Two beacon lights at the lip.
	local lipPoint, lipTangent = RampPath.sample(tier, 0)
	local lipFrame = CFrame.lookAt(lipPoint, lipPoint + lipTangent, RampPath.normal(lipTangent))
	for _, side in { -1, 1 } do
		decor({
			Name = "LipBeacon",
			Shape = Enum.PartType.Ball,
			Size = Vector3.new(3.4, 3.4, 3.4),
			CFrame = lipFrame * CFrame.new(side * (W.RampWidth / 2 + 0.75), 4.2, -1),
			Material = Enum.Material.Neon,
			Color = mountain.accent,
		}, folder)
	end

	-- Painted start stripes every 5 Ramp Height levels.
	for level = 0, mountain.levelCap, 5 do
		local s = P.BaseRunLength + P.RunPerLevel * level
		local point, tangent = RampPath.sample(tier, s)
		decor({
			Name = "StartStripe",
			Size = Vector3.new(W.RampWidth, 0.12, 1.2),
			CFrame = CFrame.lookAt(point, point + tangent, RampPath.normal(tangent)) * CFrame.new(0, 0.05, 0),
			Material = Enum.Material.Neon,
			Color = mountain.accent,
			Transparency = 0.2,
		}, folder)
	end

	-- Start gate on the deck at the very top.
	local topPoint, topTangent = RampPath.sample(tier, topS - 6)
	local topFrame = CFrame.lookAt(topPoint, topPoint + topTangent, RampPath.normal(topTangent))
	for _, side in { -1, 1 } do
		decor({
			Name = "StartPost",
			Size = Vector3.new(2.5, 20, 2.5),
			CFrame = topFrame * CFrame.new(side * (W.RampWidth / 2 + 1), 10, 0),
			Material = Enum.Material.Metal,
			Color = dark,
		}, folder)
	end
	local startBeam = decor({
		Name = "StartBeam",
		Size = Vector3.new(W.RampWidth + 6, 6, 2),
		CFrame = topFrame * CFrame.new(0, 20, 0),
		Material = Enum.Material.SmoothPlastic,
		Color = mountain.accent,
	}, folder)
	textSurface(startBeam, Enum.NormalId.Front, "START", WHITE, 800)
	textSurface(startBeam, Enum.NormalId.Back, "START", WHITE, 800)

	-- Support pillars with a cross brace (purely visual; capped so parts stay inside limits).
	local pillarCount = math.max(2, math.floor(maxRun / 180))
	for i = 1, pillarCount do
		local s = RampPath.ArcLength + (topS - RampPath.ArcLength) * (i / pillarCount) - 10
		local point = RampPath.sample(tier, s)
		local height = math.min(point.Y - W.BaseY + 200, 700)
		for _, side in { -1, 1 } do
			decor({
				Name = "Pillar",
				Size = Vector3.new(5, height, 5),
				CFrame = CFrame.new(point.X + side * (W.RampWidth / 2 - 3), point.Y - height / 2 - 4, point.Z),
				Material = Enum.Material.Metal,
				Color = Color3.fromRGB(92, 104, 130),
			}, folder)
		end
		decor({
			Name = "Brace",
			Size = Vector3.new(W.RampWidth - 6, 3, 3),
			CFrame = CFrame.new(point.X, point.Y - 22, point.Z),
			Material = Enum.Material.Metal,
			Color = mountain.accent,
		}, folder)
	end

	-- Huge name banner over the lip: this is the long-term goal players see from the lobby.
	local lip = RampPath.lip(tier)
	local banner = decor({
		Name = "Banner",
		Size = Vector3.new(150, 46, 2),
		CFrame = CFrame.lookAt(lip + Vector3.new(0, 70, 30), RampPath.lobbyCentre() + Vector3.new(0, 20, 0)),
		Material = Enum.Material.SmoothPlastic,
		Color = mountain.accent,
	}, folder)
	local need = if mountain.unlock.rebirths
		then "REBIRTH " .. tostring(mountain.unlock.rebirths)
		elseif mountain.unlock.best then "REACH "
			.. tostring(mountain.unlock.best)
			.. " "
			.. Config.DISTANCE_UNIT:upper()
		else "START HERE"
	local bannerText = mountain.name:upper() .. "\n" .. mountain.theme.label:upper() .. "  -  " .. need
	textSurface(banner, Enum.NormalId.Front, bannerText, WHITE, 6000)
	textSurface(banner, Enum.NormalId.Back, bannerText, WHITE, 6000)
	for _, side in { -1, 1 } do
		decor({
			Name = "BannerPost",
			Size = Vector3.new(4, 110, 4),
			CFrame = banner.CFrame * CFrame.new(side * 72, -50, 0),
			Material = Enum.Material.Metal,
			Color = Color3.fromRGB(92, 104, 130),
		}, folder)
	end
end

-- Distance markers: a painted line and a flag every 100 m (sparser far down long slopes) and
-- a full arch over the slope every 500 m.
local function buildMarkers(tier: number, folder: Instance)
	local mountain = RampPath.mountain(tier)
	local length = mountain.slopeLength
	local halfWidth = W.SlopeWidth / 2
	local z = 100
	while z < length do
		local surface = slopeCFrame(tier, z, 0)
		local big = z % 500 == 0
		decor({
			Name = "Line",
			Size = Vector3.new(W.SlopeWidth, 0.2, if big then 3 else 1.4),
			CFrame = surface * CFrame.new(0, 0.04, 0),
			Material = Enum.Material.SmoothPlastic,
			Color = if big then mountain.accent else mountain.accent:Lerp(mountain.theme.snow, 0.55),
		}, folder)
		if big then
			for _, side in { -1, 1 } do
				decor({
					Name = "ArchPost",
					Size = Vector3.new(4, 40, 4),
					CFrame = CFrame.new(RampPath.slopePoint(tier, z, side * (halfWidth - 2)) + Vector3.new(0, 18, 0)),
					Material = Enum.Material.Metal,
					Color = Color3.fromRGB(240, 242, 248),
				}, folder)
			end
			local beam = decor({
				Name = "ArchBeam",
				Size = Vector3.new(W.SlopeWidth, 9, 2),
				CFrame = CFrame.new(RampPath.slopePoint(tier, z, 0) + Vector3.new(0, 40, 0)),
				Material = Enum.Material.SmoothPlastic,
				Color = mountain.accent,
			}, folder)
			textSurface(beam, Enum.NormalId.Front, tostring(z) .. " " .. Config.DISTANCE_UNIT, WHITE, 1600)
		else
			local flag = decor({
				Name = "Flag",
				Size = Vector3.new(12, 6, 0.5),
				CFrame = CFrame.new(RampPath.slopePoint(tier, z, halfWidth - 8) + Vector3.new(0, 7, 0)),
				Material = Enum.Material.SmoothPlastic,
				Color = Color3.fromRGB(36, 52, 92),
			}, folder)
			textSurface(flag, Enum.NormalId.Front, tostring(z) .. " " .. Config.DISTANCE_UNIT, WHITE, 700)
		end
		z += if z < 2000 then 100 else 250
	end
end

-- One themed decoration "tree" at a world position. 1 to 3 parts depending on the style.
local function buildTree(
	theme: Config.Theme,
	base: Vector3,
	scale: number,
	rng: Random,
	folder: Instance,
	solid: boolean
)
	local make = if solid then part else decor
	local style = theme.treeStyle
	local crownMaterial = if theme.glow then Enum.Material.Neon else Enum.Material.Grass
	if style == "pine" then
		local height = 12 * scale
		make({
			Name = "Trunk",
			Shape = Enum.PartType.Cylinder,
			Size = Vector3.new(height, 2.2 * scale, 2.2 * scale),
			CFrame = CFrame.new(base + Vector3.new(0, height / 2 - 1, 0)) * CFrame.Angles(0, 0, math.pi / 2),
			Material = Enum.Material.Wood,
			Color = theme.trunk,
		}, folder)
		make({
			Name = "Crown",
			Shape = Enum.PartType.Ball,
			Size = Vector3.one * 11 * scale,
			CFrame = CFrame.new(base + Vector3.new(0, height + 1, 0)),
			Material = Enum.Material.Grass,
			Color = theme.tree,
			CustomPhysicalProperties = PhysicalProperties.new(0.9, 0.4, 0.75, 1, 2),
		}, folder)
		decor({
			Name = "SnowCap",
			Shape = Enum.PartType.Ball,
			Size = Vector3.one * 7.5 * scale,
			CFrame = CFrame.new(base + Vector3.new(0, height + 5.2 * scale, 0)),
			Material = Enum.Material.Snow,
			Color = theme.snow,
		}, folder)
	elseif style == "spike" or style == "crystal" then
		local height = rng:NextNumber(14, 26) * scale
		make({
			Name = "Spike",
			Size = Vector3.new(4.5 * scale, height, 4.5 * scale),
			CFrame = CFrame.new(base + Vector3.new(0, height / 2 - 2, 0))
				* CFrame.Angles(rng:NextNumber(-0.25, 0.25), rng:NextNumber(0, 3), rng:NextNumber(-0.25, 0.25)),
			Material = if style == "crystal" then Enum.Material.Neon else Enum.Material.Glass,
			Color = theme.tree,
			Transparency = if style == "crystal" then 0.1 else 0.25,
		}, folder)
	elseif style == "charred" then
		local height = rng:NextNumber(10, 18) * scale
		make({
			Name = "Stump",
			Shape = Enum.PartType.Cylinder,
			Size = Vector3.new(height, 3 * scale, 3 * scale),
			CFrame = CFrame.new(base + Vector3.new(0, height / 2 - 1, 0))
				* CFrame.Angles(0, 0, math.pi / 2 + rng:NextNumber(-0.2, 0.2)),
			Material = Enum.Material.Slate,
			Color = theme.trunk,
		}, folder)
		decor({
			Name = "Ember",
			Shape = Enum.PartType.Ball,
			Size = Vector3.one * 3.2 * scale,
			CFrame = CFrame.new(base + Vector3.new(0, height + 0.5, 0)),
			Material = crownMaterial,
			Color = theme.tree,
		}, folder)
	elseif style == "cloud" then
		for i = 1, 2 do
			local size = rng:NextNumber(12, 20) * scale
			decor({
				Name = "Puff",
				Shape = Enum.PartType.Ball,
				Size = Vector3.one * size,
				CFrame = CFrame.new(base + Vector3.new((i - 1.5) * 9 * scale, size * 0.3, rng:NextNumber(-4, 4))),
				Material = Enum.Material.SmoothPlastic,
				Color = theme.tree,
				Transparency = 0.1,
			}, folder)
		end
	else -- crater: a moon rock on a dark dish
		local size = rng:NextNumber(7, 13) * scale
		make({
			Name = "MoonRock",
			Shape = Enum.PartType.Ball,
			Size = Vector3.one * size,
			CFrame = CFrame.new(base + Vector3.new(0, size * 0.2, 0)),
			Material = Enum.Material.Slate,
			Color = theme.rock,
		}, folder)
		decor({
			Name = "Crater",
			Shape = Enum.PartType.Cylinder,
			Size = Vector3.new(0.6, size * 2.2, size * 2.2),
			CFrame = CFrame.new(base + Vector3.new(0, 0.2, 0)) * CFrame.Angles(0, 0, math.pi / 2),
			Material = Enum.Material.Slate,
			Color = theme.tree,
		}, folder)
	end
end

-- Things on the slope the ragdoll can hit: themed rocks, themed "trees" and ice kickers.
local function buildObstacles(tier: number, folder: Instance)
	local mountain = RampPath.mountain(tier)
	local theme = mountain.theme
	local length = mountain.slopeLength
	local rng = Random.new(7000 + tier)
	local count = math.floor(length / OBSTACLE_SPACING)
	local bouncy = PhysicalProperties.new(0.9, 0.4, 0.75, 1, 2)
	for _ = 1, count do
		local z = rng:NextNumber(140, length - 30)
		local x = rng:NextNumber(-W.SlopeWidth / 2 + 14, W.SlopeWidth / 2 - 26)
		local surface = slopeCFrame(tier, z, x)
		local roll = rng:NextNumber()
		if roll < 0.4 then
			local size = rng:NextNumber(6, 13)
			part({
				Name = "Rock",
				Shape = Enum.PartType.Ball,
				Size = Vector3.new(size, size, size),
				CFrame = surface * CFrame.new(0, size * 0.15, 0),
				Material = Enum.Material.Slate,
				Color = theme.rock,
				CustomPhysicalProperties = bouncy,
			}, folder)
		elseif roll < 0.72 then
			buildTree(theme, surface.Position, rng:NextNumber(0.9, 1.25), rng, folder, true)
		else
			-- Kicker: an ice wedge that throws the ragdoll back into the air.
			local wedge = Instance.new("WedgePart")
			wedge.Name = "IceKicker"
			wedge.Anchored = true
			wedge.Size = Vector3.new(18, 5, 16)
			-- Rotated so the low edge faces uphill.
			wedge.CFrame = surface * CFrame.new(0, 2.4, 0) * CFrame.Angles(0, math.pi, 0)
			wedge.Material = Enum.Material.Ice
			wedge.Color = mountain.accent:Lerp(WHITE, 0.5)
			wedge.CastShadow = false
			wedge.CustomPhysicalProperties = PhysicalProperties.new(0.9, 0.05, 0.3, 100, 1)
			wedge.Parent = folder
			partCount += 1
		end
	end
end

-- Scenery outside the snow banks: clusters of themed trees and rocks in varied sizes, plus
-- a wooden fence along the first stretch. No collision, so it costs almost nothing.
local function buildScenery(tier: number, folder: Instance)
	local mountain = RampPath.mountain(tier)
	local theme = mountain.theme
	local length = mountain.slopeLength
	local rng = Random.new(8200 + tier)
	local clusters = math.min(DECOR_CLUSTERS, math.floor(length / 150))
	local outside = W.SlopeWidth / 2 + 30
	for i = 1, clusters do
		local z = (i - 0.5) / clusters * length + rng:NextNumber(-30, 30)
		local side = if i % 2 == 0 then 1 else -1
		local trees = rng:NextInteger(2, 3)
		for t = 1, trees do
			local x = side * (outside + rng:NextNumber(0, 34))
			local base = RampPath.slopePoint(tier, z + (t - 2) * rng:NextNumber(9, 16), x) + Vector3.new(0, 12, 0)
			buildTree(theme, base, rng:NextNumber(1.1, 2.1), rng, folder, false)
		end
		if i % 3 == 0 then
			local size = rng:NextNumber(12, 24)
			decor({
				Name = "Boulder",
				Shape = Enum.PartType.Ball,
				Size = Vector3.one * size,
				CFrame = CFrame.new(RampPath.slopePoint(tier, z + 24, -side * (outside + 8)) + Vector3.new(0, 12, 0)),
				Material = Enum.Material.Slate,
				Color = theme.rock,
			}, folder)
		end
	end
	-- Fence along the top of both banks for the first 300 studs (the part seen from the lobby).
	for _, side in { -1, 1 } do
		local a = RampPath.slopePoint(tier, 0, side * (W.SlopeWidth / 2 + 3)) + Vector3.new(0, 15, 0)
		local b = RampPath.slopePoint(tier, 300, side * (W.SlopeWidth / 2 + 3)) + Vector3.new(0, 15, 0)
		decor({
			Name = "FenceRail",
			Size = Vector3.new(0.8, 1.2, (b - a).Magnitude),
			CFrame = CFrame.lookAt((a + b) / 2, b),
			Material = Enum.Material.Wood,
			Color = theme.trunk,
		}, folder)
		for i = 0, 6 do
			local post = a:Lerp(b, i / 6)
			decor({
				Name = "FencePost",
				Size = Vector3.new(1.4, 5, 1.4),
				CFrame = CFrame.new(post - Vector3.new(0, 1.6, 0)),
				Material = Enum.Material.Wood,
				Color = theme.trunk,
			}, folder)
		end
	end
end

-- Visuals for the course gimmick. Triggers are pure maths (shared/Courses), so none of
-- these parts needs collision except the ice sheets, which lie flush with the snow.
local function buildGimmicks(tier: number, folder: Instance)
	local mountain = RampPath.mountain(tier)
	local radius = Config.Gimmicks.Radius
	for _, gimmick in Courses.gimmicks(tier) do
		local surface = slopeCFrame(tier, gimmick.z, gimmick.x)
		local kind = gimmick.kind
		if kind == "pads" then
			decor({
				Name = "BouncePad",
				Shape = Enum.PartType.Cylinder,
				Size = Vector3.new(1.2, radius * 2, radius * 2),
				CFrame = surface * CFrame.new(0, 0.5, 0) * CFrame.Angles(0, 0, math.pi / 2),
				Material = Enum.Material.Neon,
				Color = Color3.fromRGB(255, 110, 190),
			}, folder)
			decor({
				Name = "BouncePadCore",
				Shape = Enum.PartType.Cylinder,
				Size = Vector3.new(1.6, radius, radius),
				CFrame = surface * CFrame.new(0, 0.6, 0) * CFrame.Angles(0, 0, math.pi / 2),
				Material = Enum.Material.Neon,
				Color = WHITE,
			}, folder)
		elseif kind == "rings" or kind == "wind" then
			local color = if kind == "rings" then Color3.fromRGB(255, 210, 70) else Color3.fromRGB(110, 255, 200)
			local height = 34
			for _, side in { -1, 1 } do
				decor({
					Name = "GatePost",
					Size = Vector3.new(2, height, 2),
					CFrame = CFrame.new(surface.Position + Vector3.new(side * radius, height / 2 - 2, 0)),
					Material = Enum.Material.Neon,
					Color = color,
				}, folder)
			end
			decor({
				Name = "GateTop",
				Size = Vector3.new(radius * 2 + 2, 2, 2),
				CFrame = CFrame.new(surface.Position + Vector3.new(0, height - 2, 0)),
				Material = Enum.Material.Neon,
				Color = color,
			}, folder)
			decor({
				Name = "GateField",
				Size = Vector3.new(radius * 2 - 2, height - 4, 0.4),
				CFrame = CFrame.new(surface.Position + Vector3.new(0, height / 2 - 2, 0)),
				Material = Enum.Material.ForceField,
				Color = color,
				Transparency = 0.5,
			}, folder)
		elseif kind == "geyser" then
			local vent = decor({
				Name = "Geyser",
				Shape = Enum.PartType.Cylinder,
				Size = Vector3.new(1.4, radius * 2, radius * 2),
				CFrame = surface * CFrame.new(0, 0.5, 0) * CFrame.Angles(0, 0, math.pi / 2),
				Material = Enum.Material.Neon,
				Color = Color3.fromRGB(255, 96, 30),
			}, folder)
			local fire = Instance.new("ParticleEmitter")
			fire.Rate = 6
			fire.Lifetime = NumberRange.new(0.8, 1.4)
			fire.Speed = NumberRange.new(30, 50)
			fire.SpreadAngle = Vector2.new(12, 12)
			fire.EmissionDirection = Enum.NormalId.Right
			fire.Size = NumberSequence.new(4, 0)
			fire.LightEmission = 1
			fire.Color = ColorSequence.new(Color3.fromRGB(255, 220, 90), Color3.fromRGB(255, 70, 20))
			fire.Transparency = NumberSequence.new(0.2, 1)
			fire.Parent = vent
		elseif kind == "cloud" then
			for i = 1, 2 do
				decor({
					Name = "Cushion",
					Shape = Enum.PartType.Ball,
					Size = Vector3.one * (radius * (2.4 - i * 0.5)),
					CFrame = CFrame.new(surface.Position + Vector3.new((i - 1.5) * radius * 0.9, 9 + i * 4, 0)),
					Material = Enum.Material.SmoothPlastic,
					Color = Color3.fromRGB(255, 240, 250),
					Transparency = 0.25,
				}, folder)
			end
		elseif kind == "ice" then
			local a = RampPath.slopePoint(tier, gimmick.z, gimmick.x)
			local b = RampPath.slopePoint(tier, gimmick.z + gimmick.length, gimmick.x)
			decor({
				Name = "IceSheet",
				Size = Vector3.new(gimmick.width, 0.3, (b - a).Magnitude),
				CFrame = CFrame.lookAt((a + b) / 2, b) * CFrame.new(0, 0.1, 0),
				Material = Enum.Material.Ice,
				Color = Color3.fromRGB(120, 215, 255),
				Reflectance = 0.25,
			}, folder)
		end
	end
	if mountain.gimmick == "lowgrav" then
		-- Low gravity has no objects; a ring of floating rocks over the lip sells the idea.
		local lip = RampPath.lip(tier)
		local rng = Random.new(42)
		for i = 1, 10 do
			local size = rng:NextNumber(6, 16)
			decor({
				Name = "FloatingRock",
				Shape = Enum.PartType.Ball,
				Size = Vector3.one * size,
				CFrame = CFrame.new(
					lip + Vector3.new(rng:NextNumber(-110, 110), rng:NextNumber(40, 160), 150 + i * 120)
				),
				Material = Enum.Material.Slate,
				Color = mountain.theme.rock,
			}, folder)
		end
	end
end

local function buildLobby(folder: Instance): (BasePart, Frame)
	local centre = RampPath.lobbyCentre()
	local size = W.LobbySize
	local top = centre.Y + 2 -- floor is 4 thick

	part({
		Name = "Floor",
		Size = Vector3.new(size, 4, size),
		CFrame = CFrame.new(centre),
		Material = Enum.Material.Snow,
		Color = Config.Mountains[1].theme.snow,
	}, folder)
	-- A round plaza inlay and a warm wooden deck under the spawn make the lobby read as a place.
	decor({
		Name = "Plaza",
		Shape = Enum.PartType.Cylinder,
		Size = Vector3.new(0.3, size * 0.8, size * 0.8),
		CFrame = CFrame.new(centre.X, top + 0.05, centre.Z) * CFrame.Angles(0, 0, math.pi / 2),
		Material = Enum.Material.Ice,
		Color = Color3.fromRGB(205, 228, 250),
	}, folder)
	-- Glass fences on three sides; the +X side (towards the mountain) holds the jump gate.
	local fences = {
		{ Vector3.new(0, 0, -size / 2), Vector3.new(size, 7, 1) },
		{ Vector3.new(0, 0, size / 2), Vector3.new(size, 7, 1) },
		{ Vector3.new(-size / 2, 0, 0), Vector3.new(1, 7, size) },
		{ Vector3.new(size / 2, 0, 0), Vector3.new(1, 7, size) },
	}
	for _, fence in fences do
		part({
			Name = "Fence",
			Size = fence[2],
			CFrame = CFrame.new(Vector3.new(centre.X, top + 3.5, centre.Z) + fence[1]),
			Material = Enum.Material.Glass,
			Color = ICE,
			Transparency = 0.6,
		}, folder)
	end

	local spawnCFrame = RampPath.lobbySpawn()
	local spawn = Instance.new("SpawnLocation")
	spawn.Name = "LobbySpawn"
	spawn.Anchored = true
	spawn.Neutral = true
	spawn.Duration = 0
	spawn.Size = Vector3.new(16, 1, 16)
	-- A SpawnLocation spawns characters facing its front, so it is rotated to face the gate.
	spawn.CFrame = CFrame.lookAt(
		Vector3.new(spawnCFrame.X, top + 0.5, spawnCFrame.Z),
		Vector3.new(spawnCFrame.X + 10, top + 0.5, spawnCFrame.Z)
	)
	spawn.Material = Enum.Material.SmoothPlastic
	spawn.Color = Color3.fromRGB(200, 220, 245)
	spawn.TopSurface = Enum.SurfaceType.Smooth
	spawn.Parent = folder
	partCount += 1

	-- Jump gate: glowing pad under an arch, straight ahead of the spawn.
	local gateX = centre.X + size / 2 - 16
	local pad = part({
		Name = "JumpPad",
		Size = Vector3.new(20, 0.6, 24),
		CFrame = CFrame.new(gateX, top + 0.3, centre.Z),
		Material = Enum.Material.Neon,
		Color = Color3.fromRGB(80, 255, 140),
	}, folder)
	for _, side in { -1, 1 } do
		decor({
			Name = "GatePost",
			Size = Vector3.new(3, 26, 3),
			CFrame = CFrame.new(gateX, top + 13, centre.Z + side * 14),
			Material = Enum.Material.Metal,
			Color = Color3.fromRGB(255, 190, 60),
		}, folder)
	end
	local beam = decor({
		Name = "GateBeam",
		Size = Vector3.new(3, 9, 34),
		CFrame = CFrame.new(gateX, top + 26, centre.Z),
		Material = Enum.Material.SmoothPlastic,
		Color = Color3.fromRGB(255, 120, 60),
	}, folder)
	textSurface(beam, Enum.NormalId.Left, "JUMP", WHITE, 600)
	textSurface(beam, Enum.NormalId.Right, "JUMP", WHITE, 600)
	-- Three chevrons on the floor pointing from the spawn to the pad (teaching without text).
	for i = 1, 3 do
		decor({
			Name = "Chevron",
			Size = Vector3.new(3, 0.2, 10 - i * 2),
			CFrame = CFrame.new(spawnCFrame.X + 12 + i * 8, top + 0.1, centre.Z),
			Material = Enum.Material.Neon,
			Color = Color3.fromRGB(80, 255, 140),
			Transparency = 0.25,
		}, folder)
	end

	-- Leaderboard board, left of the gate and angled towards the spawn.
	local boardPos = Vector3.new(centre.X + size / 2 - 8, top + 13, centre.Z - 38)
	local board = decor({
		Name = "LeaderboardBoard",
		Size = Vector3.new(30, 24, 1),
		CFrame = CFrame.lookAt(boardPos, Vector3.new(spawnCFrame.X, top + 13, spawnCFrame.Z)),
		Material = Enum.Material.SmoothPlastic,
		Color = Color3.fromRGB(28, 40, 72),
	}, folder)
	local gui = Instance.new("SurfaceGui")
	gui.Name = "Board"
	gui.Face = Enum.NormalId.Front
	gui.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	gui.PixelsPerStud = 20
	gui.LightInfluence = 0
	local title = Instance.new("TextLabel")
	title.Size = UDim2.fromScale(1, 0.12)
	title.BackgroundTransparency = 1
	title.Font = Enum.Font.FredokaOne
	title.TextScaled = true
	title.TextColor3 = Color3.fromRGB(255, 210, 80)
	title.Text = "LONGEST JUMPS - ALL TIME"
	title.Parent = gui
	local list = Instance.new("Frame")
	list.Name = "List"
	list.Position = UDim2.fromScale(0.04, 0.13)
	list.Size = UDim2.fromScale(0.92, 0.85)
	list.BackgroundTransparency = 1
	local layout = Instance.new("UIListLayout")
	layout.SortOrder = Enum.SortOrder.LayoutOrder
	layout.Parent = list
	list.Parent = gui
	gui.Parent = board

	-- Summit board, right of the gate: the ladder of mountains and what unlocks them.
	local summitPos = Vector3.new(centre.X + size / 2 - 8, top + 13, centre.Z + 38)
	local summit = decor({
		Name = "SummitBoard",
		Size = Vector3.new(30, 24, 1),
		CFrame = CFrame.lookAt(summitPos, Vector3.new(spawnCFrame.X, top + 13, spawnCFrame.Z)),
		Material = Enum.Material.SmoothPlastic,
		Color = Color3.fromRGB(28, 40, 72),
	}, folder)
	local lines = { "COURSES" }
	for _, mountain in Config.Mountains do
		local need = if mountain.unlock.rebirths
			then "rebirth " .. tostring(mountain.unlock.rebirths)
			elseif mountain.unlock.best then "reach " .. tostring(mountain.unlock.best) .. " " .. Config.DISTANCE_UNIT
			else "open"
		table.insert(lines, string.format("%s - %s  (%s)", mountain.name, mountain.theme.label, need))
	end
	textSurface(summit, Enum.NormalId.Front, table.concat(lines, "\n"), WHITE, 400)

	-- Two log cabins behind the spawn and a small spectator stand beside the gate.
	local theme = Config.Mountains[1].theme
	for _, side in { -1, 1 } do
		local cabinPos = Vector3.new(centre.X - size / 2 + 20, top, centre.Z + side * 36)
		decor({
			Name = "Cabin",
			Size = Vector3.new(22, 12, 18),
			CFrame = CFrame.new(cabinPos + Vector3.new(0, 6, 0)),
			Material = Enum.Material.WoodPlanks,
			Color = Color3.fromRGB(140, 92, 60),
		}, folder)
		for _, half in { -1, 1 } do
			decor({
				Name = "CabinRoof",
				Size = Vector3.new(24, 1.5, 13),
				CFrame = CFrame.new(cabinPos + Vector3.new(0, 15, half * 4.6))
					* CFrame.Angles(half * math.rad(35), 0, 0),
				Material = Enum.Material.Snow,
				Color = theme.snow,
			}, folder)
		end
		decor({
			Name = "CabinWindow",
			Size = Vector3.new(0.4, 4, 5),
			CFrame = CFrame.new(cabinPos + Vector3.new(11.1, 6.5, 0)),
			Material = Enum.Material.Neon,
			Color = Color3.fromRGB(255, 214, 120),
		}, folder)
		decor({
			Name = "CabinDoor",
			Size = Vector3.new(0.4, 8, 4),
			CFrame = CFrame.new(cabinPos + Vector3.new(11.1, 4, side * -5.5)),
			Material = Enum.Material.Wood,
			Color = Color3.fromRGB(92, 58, 38),
		}, folder)
		-- Spectator stand: three steps facing the gate.
		for step = 1, 3 do
			decor({
				Name = "Stand",
				Size = Vector3.new(26, step * 2, 4),
				CFrame = CFrame.new(centre.X + 6, top + step, centre.Z + side * (size / 2 - 6 - (3 - step) * 4)),
				Material = Enum.Material.WoodPlanks,
				Color = if step % 2 == 0 then Color3.fromRGB(230, 90, 80) else Color3.fromRGB(245, 245, 250),
			}, folder)
		end
		-- Lamp posts at the lobby corners.
		for _, end_ in { -1, 1 } do
			local lampPos = Vector3.new(centre.X + end_ * (size / 2 - 4), top, centre.Z + side * (size / 2 - 4))
			decor({
				Name = "LampPost",
				Size = Vector3.new(1, 16, 1),
				CFrame = CFrame.new(lampPos + Vector3.new(0, 8, 0)),
				Material = Enum.Material.Metal,
				Color = Color3.fromRGB(60, 66, 84),
			}, folder)
			decor({
				Name = "Lamp",
				Shape = Enum.PartType.Ball,
				Size = Vector3.one * 3,
				CFrame = CFrame.new(lampPos + Vector3.new(0, 17, 0)),
				Material = Enum.Material.Neon,
				Color = Color3.fromRGB(255, 226, 150),
			}, folder)
		end
	end
	-- A few pines around the plaza edge.
	local rng = Random.new(77)
	for i = 1, 6 do
		local angle = (i / 6) * math.pi + math.pi / 2 + 0.26
		local base =
			Vector3.new(centre.X + math.cos(angle) * (size / 2 - 9), top, centre.Z + math.sin(angle) * (size / 2 - 9))
		buildTree(theme, base, rng:NextNumber(0.8, 1.2), rng, folder, false)
	end

	return pad, list
end

function WorldBuilder.build(): World
	setupCollisionGroups()
	setupLighting()

	local folder = Instance.new("Folder")
	folder.Name = "World"
	local dynamic = Instance.new("Folder")
	dynamic.Name = "Dynamic"
	dynamic.Parent = folder
	local flags = Instance.new("Folder")
	flags.Name = "Flags"
	flags.Parent = folder

	workspace.Gravity = P.Gravity

	for tier = 1, RampPath.courseCount() do
		local mountainFolder = Instance.new("Folder")
		mountainFolder.Name = "Mountain" .. tostring(tier)
		buildSlope(tier, mountainFolder)
		buildRamp(tier, mountainFolder)
		buildMarkers(tier, mountainFolder)
		buildObstacles(tier, mountainFolder)
		buildScenery(tier, mountainFolder)
		buildGimmicks(tier, mountainFolder)
		mountainFolder.Parent = folder
	end

	local lobby = Instance.new("Folder")
	lobby.Name = "Lobby"
	local pad, list = buildLobby(lobby)
	lobby.Parent = folder

	folder.Parent = workspace
	print(string.format("[WorldBuilder] built %d parts", partCount))

	return {
		folder = folder,
		dynamic = dynamic,
		flags = flags,
		jumpPad = pad,
		leaderboardList = list,
		partCount = partCount,
	}
end

return WorldBuilder
