--!strict
--[[
	WorldBuilder: builds the entire map from primitives at server start. No models, no asset
	ids, no Terrain.

	Layout decision (documented in README): ONE shared mountain per rebirth tier, side by side.
	  * Ramp Height does not change geometry; it moves the START POINT further up one long
	    in-run (painted stripes mark every 5 levels).
	  * Many players can use the same mountain at once because characters, ragdolls and sleds
	    are in collision groups that do not collide with each other.

	Part budget (all anchored, CastShadow off): roughly 1,450 parts for all six mountains
	(slopes and walls ~170, ramps ~160, distance lines and signs ~550, obstacles ~530,
	lobby ~25). The exact number is printed once at startup. For very low-end devices raise
	OBSTACLE_SPACING or thin out the signs in buildMarkers.
]]

local Lighting = game:GetService("Lighting")
local PhysicsService = game:GetService("PhysicsService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local RampPath = require(ReplicatedStorage.Shared.RampPath)

local P = Config.Physics
local W = Config.World

local SEGMENT_LENGTH = 1800 -- max horizontal length of one slope part (Part size limit is 2048)
local OBSTACLE_SPACING = 110 -- one obstacle per this many studs of slope
local ARC_SEGMENTS = 12
local SNOW = Color3.fromRGB(238, 244, 255)
local ICE = Color3.fromRGB(170, 215, 245)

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

local function setupLighting()
	Lighting.ClockTime = 14.2
	Lighting.Brightness = 2.4
	Lighting.Ambient = Color3.fromRGB(140, 153, 178)
	Lighting.OutdoorAmbient = Color3.fromRGB(153, 168, 199)
	Lighting.FogColor = Color3.fromRGB(205, 225, 245)
	Lighting.FogEnd = 100000

	local atmosphere = Instance.new("Atmosphere")
	atmosphere.Density = 0.28
	atmosphere.Offset = 0.1
	atmosphere.Color = Color3.fromRGB(205, 225, 245)
	atmosphere.Decay = Color3.fromRGB(170, 200, 235)
	atmosphere.Glare = 0.1
	atmosphere.Haze = 1.4
	atmosphere.Parent = Lighting

	local bloom = Instance.new("BloomEffect")
	bloom.Intensity = 0.25
	bloom.Size = 20
	bloom.Threshold = 1.1
	bloom.Parent = Lighting

	local grade = Instance.new("ColorCorrectionEffect")
	grade.Saturation = 0.12
	grade.Contrast = 0.06
	grade.TintColor = Color3.fromRGB(240, 248, 255)
	grade.Parent = Lighting
end

-- CFrame on the landing slope surface at z: LookVector points downhill, UpVector is the normal.
local function slopeCFrame(tier: number, z: number, xOffset: number): CFrame
	local point = RampPath.slopePoint(tier, z, xOffset)
	return CFrame.lookAt(point, point + RampPath.SlopeDirection)
end

local function buildSlope(tier: number, folder: Instance)
	local mountain = RampPath.mountain(tier)
	local length = mountain.slopeLength
	local slippery = PhysicalProperties.new(0.9, P.SlopeFriction, 0.35, 1, 1)
	local halfWidth = W.SlopeWidth / 2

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
			Material = Enum.Material.Snow,
			Color = SNOW,
			CustomPhysicalProperties = slippery,
		}, folder)
		for _, side in { -1, 1 } do
			-- Low visible snow berm...
			part({
				Name = "Berm",
				Size = Vector3.new(6, 14, segLength),
				CFrame = surface * CFrame.new(side * (halfWidth + 3), 5, 0),
				Material = Enum.Material.Snow,
				Color = Color3.fromRGB(215, 228, 245),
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

	-- Flat outrun and the finish wall.
	local outCentre = Vector3.new(RampPath.laneX(tier), W.BaseY - W.SlopeThickness / 2, length + W.OutrunLength / 2)
	part({
		Name = "Outrun",
		Size = Vector3.new(W.SlopeWidth + 24, W.SlopeThickness, W.OutrunLength + 2),
		CFrame = CFrame.new(outCentre),
		Material = Enum.Material.Snow,
		Color = SNOW,
		CustomPhysicalProperties = PhysicalProperties.new(0.9, 1, 0.1, 1, 1),
	}, folder)
	for _, side in { -1, 1 } do
		part({
			Name = "OutrunWall",
			Size = Vector3.new(4, 300, W.OutrunLength),
			CFrame = CFrame.new(
				RampPath.laneX(tier) + side * (halfWidth + 10),
				W.BaseY + 150,
				length + W.OutrunLength / 2
			),
			Transparency = 1,
			CanQuery = false,
		}, folder)
	end
	local finish = part({
		Name = "FinishWall",
		Size = Vector3.new(W.SlopeWidth + 24, 120, 6),
		CFrame = CFrame.new(RampPath.laneX(tier), W.BaseY + 60, length + W.OutrunLength),
		Material = Enum.Material.Ice,
		Color = mountain.accent,
		Transparency = 0.25,
	}, folder)
	textSurface(
		finish,
		Enum.NormalId.Front,
		"FINISH  " .. tostring(length) .. " " .. Config.DISTANCE_UNIT,
		Color3.new(1, 1, 1),
		1500
	)
	-- Checkered finish line across the bottom of the slope.
	decor({
		Name = "FinishLine",
		Size = Vector3.new(W.SlopeWidth, 0.3, 6),
		CFrame = CFrame.new(RampPath.laneX(tier), W.BaseY + 0.1, length + 3),
		Material = Enum.Material.Neon,
		Color = mountain.accent,
	}, folder)
end

local function buildRamp(tier: number, folder: Instance)
	local mountain = RampPath.mountain(tier)
	local maxRun = RampPath.maxRunLength(tier)
	local topS = maxRun + 26 -- a little deck behind the highest start point
	local ice = PhysicalProperties.new(0.9, 0.02, 0.05, 100, 1)
	local thickness = 3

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

	-- Straight in-run with low side rails.
	local straight, straightLength = surfacePart(topS, RampPath.ArcLength, "InRun", ICE)
	for _, side in { -1, 1 } do
		part({
			Name = "Rail",
			Size = Vector3.new(1.5, 4, straightLength),
			CFrame = straight * CFrame.new(side * (W.RampWidth / 2 + 0.75), 0.5, 0),
			Material = Enum.Material.Metal,
			Color = mountain.accent,
		}, folder)
	end

	-- Curved kicker, approximated by short flat segments.
	for i = 1, ARC_SEGMENTS do
		local sHigh = RampPath.ArcLength * (1 - (i - 1) / ARC_SEGMENTS)
		local sLow = RampPath.ArcLength * (1 - i / ARC_SEGMENTS)
		local color = if i > ARC_SEGMENTS - 2 then mountain.accent else ICE
		surfacePart(sHigh, sLow, "Kicker", color)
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

	-- Support pillars (purely visual; capped in length so the part stays inside size limits).
	local pillarCount = math.max(2, math.floor(maxRun / 180))
	for i = 1, pillarCount do
		local s = RampPath.ArcLength + (topS - RampPath.ArcLength) * (i / pillarCount) - 10
		local point = RampPath.sample(tier, s)
		local height = math.min(point.Y - W.BaseY + 200, 700)
		decor({
			Name = "Pillar",
			Size = Vector3.new(8, height, 8),
			CFrame = CFrame.new(point.X, point.Y - height / 2 - 4, point.Z),
			Material = Enum.Material.Concrete,
			Color = Color3.fromRGB(120, 135, 160),
		}, folder)
	end

	-- Huge name banner over the lip: this is the long-term goal players see from the lobby.
	local lip = RampPath.lip(tier)
	local banner = decor({
		Name = "Banner",
		Size = Vector3.new(150, 46, 2),
		CFrame = CFrame.lookAt(lip + Vector3.new(0, 70, 30), lip + Vector3.new(-200, 20, -40)),
		Material = Enum.Material.SmoothPlastic,
		Color = mountain.accent,
	}, folder)
	local subtitle = if tier == 1 then "START HERE" else "REBIRTH " .. tostring(tier - 1)
	textSurface(banner, Enum.NormalId.Front, mountain.name:upper() .. "\n" .. subtitle, Color3.new(1, 1, 1), 6000)
	textSurface(banner, Enum.NormalId.Back, mountain.name:upper() .. "\n" .. subtitle, Color3.new(1, 1, 1), 6000)
end

local function buildMarkers(tier: number, folder: Instance)
	local mountain = RampPath.mountain(tier)
	local length = mountain.slopeLength
	local halfWidth = W.SlopeWidth / 2
	local z = 50
	while z < length do
		local surface = slopeCFrame(tier, z, 0)
		decor({
			Name = "Line",
			Size = Vector3.new(W.SlopeWidth, 0.2, 1.4),
			CFrame = surface * CFrame.new(0, 0.04, 0),
			Material = Enum.Material.SmoothPlastic,
			Color = if z % 500 == 0 then mountain.accent else Color3.fromRGB(150, 190, 230),
		}, folder)
		local board = decor({
			Name = "Sign",
			Size = Vector3.new(14, 7, 0.6),
			CFrame = CFrame.new(RampPath.slopePoint(tier, z, halfWidth - 9) + Vector3.new(0, 5.5, 0)),
			Material = Enum.Material.SmoothPlastic,
			Color = Color3.fromRGB(40, 60, 100),
		}, folder)
		textSurface(board, Enum.NormalId.Front, tostring(z) .. " " .. Config.DISTANCE_UNIT, Color3.new(1, 1, 1), 700)
		-- Signs every 50 studs near the top, sparser further down to keep the part count low.
		z += if z < 500 then 50 elseif z < 2000 then 100 else 250
	end
end

local function buildObstacles(tier: number, folder: Instance)
	local length = RampPath.slopeLength(tier)
	local rng = Random.new(7000 + tier)
	local count = math.floor(length / OBSTACLE_SPACING)
	local bouncy = PhysicalProperties.new(0.9, 0.4, 0.75, 1, 2)
	for _ = 1, count do
		local z = rng:NextNumber(140, length - 30)
		local x = rng:NextNumber(-W.SlopeWidth / 2 + 14, W.SlopeWidth / 2 - 26)
		local surface = slopeCFrame(tier, z, x)
		local roll = rng:NextNumber()
		if roll < 0.4 then
			-- Rock: a half-buried bouncy boulder.
			local size = rng:NextNumber(6, 13)
			part({
				Name = "Rock",
				Shape = Enum.PartType.Ball,
				Size = Vector3.new(size, size, size),
				CFrame = surface * CFrame.new(0, size * 0.15, 0),
				Material = Enum.Material.Slate,
				Color = Color3.fromRGB(110, 118, 135),
				CustomPhysicalProperties = bouncy,
			}, folder)
		elseif roll < 0.72 then
			-- Snowy pine: trunk + one puffy crown.
			local height = rng:NextNumber(10, 16)
			local base = surface.Position
			part({
				Name = "Trunk",
				Shape = Enum.PartType.Cylinder,
				Size = Vector3.new(height, 2.4, 2.4),
				CFrame = CFrame.new(base + Vector3.new(0, height / 2 - 1, 0)) * CFrame.Angles(0, 0, math.pi / 2),
				Material = Enum.Material.Wood,
				Color = Color3.fromRGB(105, 75, 50),
			}, folder)
			part({
				Name = "Crown",
				Shape = Enum.PartType.Ball,
				Size = Vector3.new(10, 10, 10),
				CFrame = CFrame.new(base + Vector3.new(0, height + 2, 0)),
				Material = Enum.Material.Grass,
				Color = Color3.fromRGB(70, 130, 95),
				CustomPhysicalProperties = bouncy,
			}, folder)
		else
			-- Kicker: an ice wedge that throws the ragdoll back into the air.
			local wedge = Instance.new("WedgePart")
			wedge.Name = "IceKicker"
			wedge.Anchored = true
			wedge.Size = Vector3.new(18, 5, 16)
			-- Rotated so the low edge faces uphill.
			wedge.CFrame = surface * CFrame.new(0, 2.4, 0) * CFrame.Angles(0, math.pi, 0)
			wedge.Material = Enum.Material.Ice
			wedge.Color = ICE
			wedge.CastShadow = false
			wedge.CustomPhysicalProperties = PhysicalProperties.new(0.9, 0.05, 0.3, 100, 1)
			wedge.Parent = folder
			partCount += 1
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
		Color = SNOW,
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
	textSurface(beam, Enum.NormalId.Left, "JUMP", Color3.new(1, 1, 1), 600)
	textSurface(beam, Enum.NormalId.Right, "JUMP", Color3.new(1, 1, 1), 600)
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
	local lines = { "THE SUMMITS" }
	for tier, mountain in Config.Mountains do
		local need = if tier == 1 then "open" else "rebirth " .. tostring(tier - 1)
		table.insert(lines, string.format("%d. %s  (%s)", tier, mountain.name, need))
	end
	textSurface(summit, Enum.NormalId.Front, table.concat(lines, "\n"), Color3.new(1, 1, 1), 400)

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

	for tier = 1, RampPath.tierCount() do
		local mountainFolder = Instance.new("Folder")
		mountainFolder.Name = "Mountain" .. tostring(tier)
		buildSlope(tier, mountainFolder)
		buildRamp(tier, mountainFolder)
		buildMarkers(tier, mountainFolder)
		buildObstacles(tier, mountainFolder)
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
