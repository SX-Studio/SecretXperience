--!strict
--[[
	Config: every gameplay, economy, retention and monetization number lives here.

	TUNING TABLE (output of the offline simulation used to pick the numbers below)
	----------------------------------------------------------------------------
	Model: launch energy v^2 = 2 * accel(wax) * runLength(ramp) * power(launch).
	       flight = ballistic range onto the 14 degree landing slope (Formulas.flightDistance).
	       total distance ~= flight * (2.0 + 0.03 * bounceLevel)   <-- ASSUMPTION: tumbling and
	       sliding roughly doubles the flight distance. Measure this in the first playtest
	       and, if the real ratio is different, scale Coins.PerStud by (2.0 / measuredRatio).
	       Player always buys the cheapest available upgrade; ~4 s of menu time per jump.

	First jump: base launch is 74 studs/s (~85 studs of flight), but the hidden rookie boost
	(Onboarding.RookiePower) lifts it to ~110 studs/s, ~160 studs of flight, ~300 total => ~300
	coins. First upgrades cost 40 / 50 / 65 coins, so the first upgrade is affordable after ONE
	jump (well inside the 5 minute target). The table below ignores the rookie boost.

	Columns "Jumps / Minutes": first number = jump income only, second = also claiming the
	jump milestones, playtime gifts, daily objectives and weekly chest as they come up.
	The model has only ~4 s between jumps, so real sessions run somewhat longer.

	Rebirth  Cost         Coin mult  Jumps      Minutes    Top speed  Level cap  Top distance
	0 -> 1        80,000    x1.0     115 / 81    38 / 27   300 st/s      20        ~2,300
	1 -> 2       400,000    x2.5     119 / 84    44 / 32   371 st/s      25        ~3,600
	2 -> 3     2,000,000    x6.25    128 / 118   55 / 50   446 st/s      30        ~5,300
	3 -> 4    10,000,000    x15.6    152 / 140   74 / 68   526 st/s      35        ~7,500
	4 -> 5    50,000,000    x39      191 / 191  105 / 105  611 st/s      40       ~10,300
	5 -> 6   250,000,000    x97.6    256 / 242  155 / 147  699 st/s      45       ~13,800

	Pacing inside the first rebirth (same model): at minute 5 / 10 / 15 / 20 the next upgrade
	costs about 1,000-1,500 / 2,600-4,300 / 4,300-5,800 / 5,800-7,600 coins while one jump pays
	about 900-1,100 / 1,400-1,700 / 1,700-2,100 / 2,000-2,300, i.e. the next upgrade is never
	more than ~3 jumps away. All upgrades reach the cap around minute 20-30; from then on the
	HUD bar shows progress to the rebirth itself.

	AFTER THE FIRST PLAYTEST (ragdolls rolled to the end wall on every run)
	----------------------------------------------------------------------------
	A rolling ragdoll is not slowed by friction, so the "total = 2 x flight" assumption above
	was wrong in practice: every run reached the end of the slope. Physics.SnowDrag (a constant
	60 studs/s^2 deceleration while touching snow, net 36 after gravity on the 14 degree slope)
	restores it. Estimate with drag: slide ~= (0.8 * landing speed)^2 / 72, which gives
	  first jump (rookie boost)   ~160 flight + ~210 slide  = ~370 m   (ratio 2.3)
	  mid first rebirth           ~600 flight + ~750 slide  = ~1,350 m (ratio 2.2)
	  all upgrades at cap         ~1,150 flight + ~1,350 slide = ~2,500 m: just short of the
	                              2,600 m mountain, so clearing it needs a good line, a gimmick
	                              or a Mega Launch. That is the intended "summit" moment.
	So income is ~10-15% above the table and the minutes are about that much shorter. If the
	measured ratio differs, change SnowDrag first (higher = shorter runs), not the prices.
	Additions on top of the table:
	  * Clearing a mountain pays Coins.FinishBonus (x1.5) on that run.
	  * Course gimmicks add roughly 5-15% distance on a run that hits two or three of them.
	  * Bonus course "Pinewood Dash" (2,000 m, boost rings, +10% coins) unlocks at a 500 m
	    best, which the model reaches in 3-5 jumps (2-3 minutes). It is shorter, so it is
	    cleared (and pays the summit bonus) earlier than mountain 1: a deliberate mid goal.

	Upgrade cost = floor(baseCost * growth ^ level). Growth 1.30 for the three launch
	upgrades and 1.50 for Bounce. Raising growth to 1.33 lengthens the first rebirth by about a
	third, lowering it to 1.27 shortens it by about a quarter.
]]

local Config = {}

Config.DATA_VERSION = 1
-- Sent with analytics events so results can be compared between releases. Bump per publish.
Config.GAME_VERSION = "0.1.0"
Config.GAME_NAME = "Ragdoll Ski Jump"
-- Distances are shown to players in "m"; 1 m is simply 1 stud.
Config.DISTANCE_UNIT = "m"

---------------------------------------------------------------------------------------------
-- Physics (shared by the ramp builder, the client rail and the server sanity checks)
---------------------------------------------------------------------------------------------
Config.Physics = {
	Gravity = 100, -- MUST match Workspace.Gravity in default.project.json
	LaunchAngleDeg = 20, -- angle of the lip above horizontal
	RampAngleDeg = 35, -- steepness of the in-run
	SlopeAngleDeg = 14, -- landing slope; keep tan(angle) well below the friction values
	KickerRadius = 80, -- radius of the curved transition before the lip
	LipDrop = 20, -- height of the lip above the top of the landing slope

	BaseRunLength = 150, -- studs of in-run at Ramp Height level 0
	RunPerLevel = 12, -- extra studs of in-run per Ramp Height level
	BaseAccel = 18.5, -- studs/s^2 on the in-run at Wax level 0
	WaxPerLevel = 0.075, -- +7.5% acceleration per Wax level
	PowerPerLevel = 0.075, -- +7.5% launch energy per Launch Power level
	PassLaunchPower = 2, -- "2x Launch Power" pass multiplies launch ENERGY (about 2x flight)
	MegaLaunchPower = 1.5, -- single-use booster, also an energy multiplier

	BaseElasticity = 0.15,
	ElasticityPerLevel = 0.03,
	RagdollFriction = 0.7,
	SlopeFriction = 0.7,
	-- A tumbling ragdoll ROLLS, and rolling ignores friction, so on its own it never stops on
	-- a 14 degree slope (found in the first playtest: early runs reached the end wall).
	-- SnowDrag is a constant deceleration (studs/s^2) the owning client applies to every body
	-- part that is touching the snow. It must be larger than Gravity * sin(slope) = 24 for a
	-- run to end. Higher = shorter slides. 0 switches it off.
	SnowDrag = 60,
	SnowDragHeight = 3.5, -- a part closer than this to the slope surface counts as touching

	LeanSteerAccel = 45, -- studs/s^2 sideways while leaning
	LeanForwardAccel = 16, -- studs/s^2 forward tuck
	LeanBrakeAccel = 14, -- studs/s^2 backwards (air brake) when leaning back
	LeanMinSpeed = 15, -- lean is ignored below this speed so a ragdoll can come to rest

	RestSpeed = 4, -- below this speed (studs/s) the ragdoll counts as resting
	RestTime = 1.2, -- seconds it must stay below RestSpeed
	MaxFlightTime = 45, -- flight + tumble timeout = this + slopeLength / 120 (the run still counts)
	InRunGraceTime = 8, -- extra seconds the server waits for a client to finish the in-run
	ResultsAutoReturn = 25, -- seconds before an idle results screen returns to the lobby
	JumpCooldown = 1.0,

	SledClearance = 0.75, -- how far the sled centre rides above the ramp surface
}

---------------------------------------------------------------------------------------------
-- World layout. One mountain per rebirth tier, side by side on the X axis. +Z is downhill.
---------------------------------------------------------------------------------------------
Config.World = {
	LaneSpacing = 320,
	SlopeWidth = 170,
	SlopeThickness = 24,
	SlopeBack = 20, -- how far the landing slope extends behind the lip
	OutrunLength = 260,
	BaseY = 40, -- height of the flat outrun at the bottom of every mountain
	RampWidth = 38,
	LobbySize = 120,
}

-- How a course is unlocked: by rebirths (the six main mountains) or by best distance.
export type CourseUnlock = { rebirths: number?, best: number? }

-- Visual theme of a course. Lighting values are applied on the CLIENT of the player who is
-- on that course (see client/Ambience), so every player sees the right sky for their run.
export type Theme = {
	label: string, -- short theme name for the course selector
	snow: Color3, -- slope surface
	snowMaterial: Enum.Material,
	berm: Color3, -- snow banks and decoration base
	tree: Color3, -- crown colour of the decoration "trees"
	trunk: Color3,
	rock: Color3,
	treeStyle: "pine" | "spike" | "crystal" | "charred" | "cloud" | "crater",
	glow: boolean, -- decoration crowns are Neon (night / lava / crystal themes)
	clockTime: number,
	brightness: number,
	ambient: Color3,
	fog: Color3, -- Atmosphere colour
	haze: number,
	density: number,
	tint: Color3, -- ColorCorrection tint
	snowfall: number, -- falling particle rate (0 = none)
	snowfallColor: Color3,
}

-- One unique, server-bounded gimmick per course (layout generated in shared/Courses).
--   pads    bounce pads: an upward kick on touch
--   rings   boost rings: a forward kick when flown / slid through
--   ice     slick ice sheets: no snow drag while on them
--   wind    tailwind gates: a forward push for a moment
--   geyser  lava geysers: a big upward launch
--   cloud   cloud cushions: a soft lift that keeps you airborne
--   lowgrav low gravity for the whole run
export type GimmickKind = "pads" | "rings" | "ice" | "wind" | "geyser" | "cloud" | "lowgrav"

export type Mountain = {
	name: string,
	slopeLength: number, -- horizontal studs of landing slope (also the maximum distance)
	levelCap: number, -- cap for Ramp Height / Wax / Launch Power on this tier
	bounceCap: number,
	accent: Color3,
	lane: number, -- position on the X axis in units of World.LaneSpacing
	unlock: CourseUnlock,
	gimmick: GimmickKind,
	gimmickHint: string, -- 2-4 words for the course selector
	coinBonus: number, -- additive coin bonus for playing this course
	theme: Theme,
}

-- The first TierCount entries are the six rebirth mountains (tier = min(rebirths + 1,
-- TierCount)); upgrade caps come from the player's TIER. Entries after that are bonus courses
-- unlocked by distance. Players may replay any course they have unlocked (course selector).
Config.TierCount = 6

Config.Mountains = {
	{
		name = "Bunny Bump",
		slopeLength = 2600,
		levelCap = 20,
		bounceCap = 10,
		accent = Color3.fromRGB(86, 204, 242),
		lane = 0,
		unlock = {},
		gimmick = "pads",
		gimmickHint = "Bounce pads",
		coinBonus = 0,
		theme = {
			label = "Pine forest",
			snow = Color3.fromRGB(240, 246, 255),
			snowMaterial = Enum.Material.Snow,
			berm = Color3.fromRGB(214, 228, 246),
			tree = Color3.fromRGB(58, 128, 92),
			trunk = Color3.fromRGB(104, 74, 50),
			rock = Color3.fromRGB(112, 120, 138),
			treeStyle = "pine",
			glow = false,
			clockTime = 13.5,
			brightness = 2.6,
			ambient = Color3.fromRGB(150, 164, 190),
			fog = Color3.fromRGB(208, 228, 248),
			haze = 1.3,
			density = 0.26,
			tint = Color3.fromRGB(244, 250, 255),
			snowfall = 14,
			snowfallColor = Color3.new(1, 1, 1),
		},
	},
	{
		name = "Frostbite Ridge",
		slopeLength = 3900,
		levelCap = 25,
		bounceCap = 12,
		accent = Color3.fromRGB(111, 207, 151),
		lane = 1,
		unlock = { rebirths = 1 },
		gimmick = "ice",
		gimmickHint = "Slick ice sheets",
		coinBonus = 0,
		theme = {
			label = "Ice canyon",
			snow = Color3.fromRGB(214, 236, 250),
			snowMaterial = Enum.Material.Snow,
			berm = Color3.fromRGB(150, 205, 238),
			tree = Color3.fromRGB(165, 225, 250),
			trunk = Color3.fromRGB(120, 180, 220),
			rock = Color3.fromRGB(120, 160, 200),
			treeStyle = "spike",
			glow = false,
			clockTime = 9.2,
			brightness = 2.2,
			ambient = Color3.fromRGB(130, 165, 205),
			fog = Color3.fromRGB(180, 220, 250),
			haze = 1.8,
			density = 0.32,
			tint = Color3.fromRGB(225, 242, 255),
			snowfall = 22,
			snowfallColor = Color3.fromRGB(215, 240, 255),
		},
	},
	{
		name = "Mount Wobble",
		slopeLength = 5600,
		levelCap = 30,
		bounceCap = 14,
		accent = Color3.fromRGB(242, 201, 76),
		lane = 2,
		unlock = { rebirths = 2 },
		gimmick = "wind",
		gimmickHint = "Aurora tailwinds",
		coinBonus = 0,
		theme = {
			label = "Night aurora",
			snow = Color3.fromRGB(150, 170, 220),
			snowMaterial = Enum.Material.Snow,
			berm = Color3.fromRGB(110, 128, 190),
			tree = Color3.fromRGB(90, 255, 190),
			trunk = Color3.fromRGB(60, 70, 110),
			rock = Color3.fromRGB(70, 80, 120),
			treeStyle = "crystal",
			glow = true,
			clockTime = 0.4,
			brightness = 1.4,
			ambient = Color3.fromRGB(95, 110, 170),
			fog = Color3.fromRGB(40, 60, 110),
			haze = 1.0,
			density = 0.3,
			tint = Color3.fromRGB(205, 220, 255),
			snowfall = 10,
			snowfallColor = Color3.fromRGB(150, 255, 210),
		},
	},
	{
		name = "Avalanche Alley",
		slopeLength = 7800,
		levelCap = 35,
		bounceCap = 16,
		accent = Color3.fromRGB(242, 153, 74),
		lane = 3,
		unlock = { rebirths = 3 },
		gimmick = "geyser",
		gimmickHint = "Lava geysers",
		coinBonus = 0,
		theme = {
			label = "Volcano",
			snow = Color3.fromRGB(96, 88, 92),
			snowMaterial = Enum.Material.Slate,
			berm = Color3.fromRGB(60, 52, 56),
			tree = Color3.fromRGB(255, 120, 40),
			trunk = Color3.fromRGB(40, 34, 36),
			rock = Color3.fromRGB(50, 44, 48),
			treeStyle = "charred",
			glow = true,
			clockTime = 18.1,
			brightness = 1.9,
			ambient = Color3.fromRGB(150, 110, 100),
			fog = Color3.fromRGB(190, 110, 80),
			haze = 2.2,
			density = 0.36,
			tint = Color3.fromRGB(255, 232, 215),
			snowfall = 16,
			snowfallColor = Color3.fromRGB(255, 150, 70), -- embers
		},
	},
	{
		name = "Skyshatter Peak",
		slopeLength = 10500,
		levelCap = 40,
		bounceCap = 18,
		accent = Color3.fromRGB(235, 87, 87),
		lane = 4,
		unlock = { rebirths = 4 },
		gimmick = "cloud",
		gimmickHint = "Cloud cushions",
		coinBonus = 0,
		theme = {
			label = "Cloud peaks",
			snow = Color3.fromRGB(255, 244, 248),
			snowMaterial = Enum.Material.Snow,
			berm = Color3.fromRGB(255, 220, 232),
			tree = Color3.fromRGB(255, 255, 255),
			trunk = Color3.fromRGB(240, 220, 235),
			rock = Color3.fromRGB(215, 195, 225),
			treeStyle = "cloud",
			glow = false,
			clockTime = 6.4,
			brightness = 2.3,
			ambient = Color3.fromRGB(190, 160, 190),
			fog = Color3.fromRGB(255, 205, 215),
			haze = 2.4,
			density = 0.4,
			tint = Color3.fromRGB(255, 240, 245),
			snowfall = 6,
			snowfallColor = Color3.new(1, 1, 1),
		},
	},
	{
		name = "The Moonshot",
		slopeLength = 13800,
		levelCap = 45,
		bounceCap = 20,
		accent = Color3.fromRGB(187, 107, 217),
		lane = 5,
		unlock = { rebirths = 5 },
		gimmick = "lowgrav",
		gimmickHint = "Low gravity",
		coinBonus = 0,
		theme = {
			label = "Moon",
			snow = Color3.fromRGB(170, 172, 186),
			snowMaterial = Enum.Material.Concrete,
			berm = Color3.fromRGB(130, 132, 150),
			tree = Color3.fromRGB(120, 122, 140),
			trunk = Color3.fromRGB(100, 102, 120),
			rock = Color3.fromRGB(95, 97, 115),
			treeStyle = "crater",
			glow = false,
			clockTime = 23.2,
			brightness = 1.6,
			ambient = Color3.fromRGB(110, 110, 150),
			fog = Color3.fromRGB(20, 20, 40),
			haze = 0.3,
			density = 0.12,
			tint = Color3.fromRGB(225, 225, 255),
			snowfall = 4,
			snowfallColor = Color3.fromRGB(190, 170, 255), -- drifting star dust
		},
	},
	-- Bonus course: the early unlock. A short sunset run next to the lobby, opened by distance
	-- (normally inside the first ten minutes), so new players see a second course quickly.
	{
		name = "Pinewood Dash",
		slopeLength = 2000,
		levelCap = 20,
		bounceCap = 10,
		accent = Color3.fromRGB(255, 140, 90),
		lane = -1.75,
		unlock = { best = 500 },
		gimmick = "rings",
		gimmickHint = "Boost rings",
		coinBonus = 0.1,
		theme = {
			label = "Sunset woods",
			snow = Color3.fromRGB(255, 232, 220),
			snowMaterial = Enum.Material.Snow,
			berm = Color3.fromRGB(245, 200, 190),
			tree = Color3.fromRGB(70, 110, 90),
			trunk = Color3.fromRGB(96, 62, 46),
			rock = Color3.fromRGB(130, 104, 110),
			treeStyle = "pine",
			glow = false,
			clockTime = 17.6,
			brightness = 2.1,
			ambient = Color3.fromRGB(180, 140, 140),
			fog = Color3.fromRGB(255, 190, 150),
			haze = 2.0,
			density = 0.34,
			tint = Color3.fromRGB(255, 236, 222),
			snowfall = 10,
			snowfallColor = Color3.fromRGB(255, 235, 215),
		},
	},
} :: { Mountain }

-- Gimmick strengths. Every effect is applied by the owning client and separately allowed
-- for by the server (JumpService adds the matching speed allowance, once per gimmick per run).
Config.Gimmicks = {
	Spacing = 260, -- about one gimmick per this many studs of slope
	FirstZ = 220,
	Radius = 13, -- trigger radius (studs) for pads, rings, geysers, wind gates and clouds
	PadUp = 85, -- studs/s upward
	PadForward = 25,
	RingForward = 70,
	RingUp = 18,
	WindForward = 90,
	WindUp = 10,
	GeyserUp = 150,
	GeyserForward = 40,
	CloudUp = 60,
	CloudForward = 30,
	IceLength = 150, -- studs of slick ice per sheet
	LowGravity = 0.45, -- fraction of gravity cancelled on the low gravity course
}

---------------------------------------------------------------------------------------------
-- Upgrades
---------------------------------------------------------------------------------------------
export type UpgradeId = "ramp" | "wax" | "power" | "bounce"
export type Upgrade = { name: string, desc: string, baseCost: number, growth: number, glyph: string }

Config.UpgradeOrder = { "ramp", "wax", "power", "bounce" } :: { UpgradeId }
Config.Upgrades = {
	ramp = { name = "Ramp Height", desc = "Start higher up the ramp.", baseCost = 40, growth = 1.30, glyph = "RH" },
	wax = { name = "Wax", desc = "Faster acceleration down the ramp.", baseCost = 50, growth = 1.30, glyph = "WX" },
	power = { name = "Launch Power", desc = "A bigger kick off the lip.", baseCost = 65, growth = 1.30, glyph = "LP" },
	bounce = {
		name = "Bounce",
		desc = "A springier ragdoll keeps tumbling.",
		baseCost = 150,
		growth = 1.50,
		glyph = "BO",
	},
} :: { [string]: Upgrade }

---------------------------------------------------------------------------------------------
-- Sleds. Kept through rebirths. coinBonus is additive (0.10 = +10% coins).
---------------------------------------------------------------------------------------------
export type Sled = {
	name: string,
	cost: number,
	coinBonus: number,
	color: Color3,
	trail: Color3,
	material: Enum.Material,
	vipOnly: boolean?,
}

Config.SledOrder = { "plank", "pine", "frost", "ember", "aurora", "starfall", "royal" }
Config.Sleds = {
	plank = {
		name = "Barn Plank",
		cost = 0,
		coinBonus = 0,
		color = Color3.fromRGB(161, 116, 73),
		trail = Color3.fromRGB(255, 255, 255),
		material = Enum.Material.Wood,
	},
	pine = {
		name = "Pine Runner",
		cost = 750,
		coinBonus = 0.05,
		color = Color3.fromRGB(60, 140, 80),
		trail = Color3.fromRGB(170, 255, 190),
		material = Enum.Material.WoodPlanks,
	},
	frost = {
		name = "Frost Dart",
		cost = 12000,
		coinBonus = 0.10,
		color = Color3.fromRGB(120, 200, 255),
		trail = Color3.fromRGB(120, 220, 255),
		material = Enum.Material.Ice,
	},
	ember = {
		name = "Ember Glider",
		cost = 250000,
		coinBonus = 0.20,
		color = Color3.fromRGB(255, 110, 60),
		trail = Color3.fromRGB(255, 170, 60),
		material = Enum.Material.Metal,
	},
	aurora = {
		name = "Aurora Skimmer",
		cost = 6000000,
		coinBonus = 0.35,
		color = Color3.fromRGB(140, 255, 200),
		trail = Color3.fromRGB(190, 130, 255),
		material = Enum.Material.Neon,
	},
	starfall = {
		name = "Starfall",
		cost = 150000000,
		coinBonus = 0.50,
		color = Color3.fromRGB(255, 240, 150),
		trail = Color3.fromRGB(255, 255, 210),
		material = Enum.Material.Neon,
	},
	royal = {
		name = "Royal Comet (VIP)",
		cost = 0,
		coinBonus = 0.25,
		color = Color3.fromRGB(255, 205, 60),
		trail = Color3.fromRGB(255, 120, 220),
		material = Enum.Material.Foil,
		vipOnly = true,
	},
} :: { [string]: Sled }

---------------------------------------------------------------------------------------------
-- Rebirth and coins
---------------------------------------------------------------------------------------------
Config.Rebirth = {
	BaseCost = 80000,
	CostGrowth = 5,
	MultiplierBase = 2.5, -- permanent coin multiplier = MultiplierBase ^ rebirths
	MaxRebirths = 10, -- mountains stop getting taller after tier 6, the multiplier keeps growing
}

Config.Coins = {
	PerStud = 1,
	FinishBonus = 1.5, -- "mountain cleared": reaching the bottom of the slope
	FriendBoost = 0.10, -- additive bonus while a friend is in the same server
	PassMultiplier = 2, -- "2x Coins" pass
	AnnounceMinDistance = 1000, -- only global top-3 jumps of at least this distance are announced
}

---------------------------------------------------------------------------------------------
-- Retention
---------------------------------------------------------------------------------------------
-- Rewards scale with the player's own earning rate: coins = factor * Formulas.jumpValue().
export type DailyReward = { factor: number, megaLaunches: number }
Config.Daily = {
	{ factor = 1, megaLaunches = 0 },
	{ factor = 1.5, megaLaunches = 0 },
	{ factor = 2, megaLaunches = 0 },
	{ factor = 3, megaLaunches = 1 },
	{ factor = 4, megaLaunches = 0 },
	{ factor = 5, megaLaunches = 0 },
	{ factor = 10, megaLaunches = 2 },
} :: { DailyReward }
-- The streak never resets: a missed day simply pauses it (no punitive streak loss).
Config.DailyVipBonus = 1.5 -- VIP pass multiplies the daily coin reward
Config.MinJumpValue = 150 -- floor for scaled rewards so new players still get something

export type PlaytimeReward = { minutes: number, factor: number }
Config.Playtime = {
	{ minutes = 2, factor = 0.5 },
	{ minutes = 5, factor = 1 },
	{ minutes = 10, factor = 2 },
	{ minutes = 20, factor = 3 },
	{ minutes = 30, factor = 5 },
} :: { PlaytimeReward }

-- Codes are upper-case. expires is a Unix timestamp (os.time) or nil for "never".
export type Code = { coins: number?, megaLaunches: number?, expires: number? }
Config.Codes = {
	FIRSTFLAKE = { coins = 500 },
	SNOWDAY = { megaLaunches = 2 },
	WOBBLE = { coins = 1500, megaLaunches = 1 },
	LAUNCHPARTY = { coins = 250, expires = 1767225600 }, -- example of an expiring code (1 Jan 2026 UTC)
} :: { [string]: Code }

---------------------------------------------------------------------------------------------
-- Goals at several timescales (seconds: goal flag, minutes: next-upgrade bar on the HUD,
-- session: milestones, 20-30 min: Air Boost, daily: objectives, weekly: distance chest).
---------------------------------------------------------------------------------------------
-- Lifetime jump milestones, granted automatically with the landing that reaches them.
-- 30 jumps is roughly minute 10-12 of a first session.
export type Milestone = { jumps: number, factor: number, megaLaunches: number }
Config.Milestones = {
	{ jumps = 5, factor = 2, megaLaunches = 0 },
	{ jumps = 15, factor = 3, megaLaunches = 0 },
	{ jumps = 30, factor = 5, megaLaunches = 1 },
	{ jumps = 60, factor = 6, megaLaunches = 0 },
	{ jumps = 100, factor = 8, megaLaunches = 2 },
	{ jumps = 200, factor = 10, megaLaunches = 0 },
	{ jumps = 400, factor = 12, megaLaunches = 2 },
	{ jumps = 800, factor = 15, megaLaunches = 3 },
} :: { Milestone }

-- New mechanic unlocked mid-session: one mid-air boost per flight (BOOST button / E / X).
Config.AirBoost = {
	UnlockJumps = 70, -- about 20-25 minutes into a first session
	SpeedFraction = 0.35, -- adds this fraction of the launch speed...
	MinSpeed = 40, -- ...but at least this many studs/s
	AngleDeg = 25, -- direction of the boost above horizontal
	DistanceAllowance = 1.35, -- server plausibility limit is widened by this when used
}

-- Daily objectives: 3 are picked per day (same for everyone, seeded by the day number).
-- target = base, or scaled to the player's own best / earning rate at assignment time.
export type QuestDef = { id: string, text: string, base: number, bestScale: number?, valueScale: number? }
Config.QuestPool = {
	{ id = "jumps", text = "Complete %d jumps", base = 8 },
	{ id = "distance", text = "Travel %d m in total", base = 600, bestScale = 6 },
	{ id = "long", text = "Land %d jumps near your best", base = 3 },
	{ id = "upgrades", text = "Buy %d upgrades", base = 5 },
	{ id = "coins", text = "Earn %d coins from jumps", base = 500, valueScale = 6 },
} :: { QuestDef }
Config.QuestsPerDay = 3
Config.QuestRewardFactor = 2 -- coins = factor * jumpValue
Config.QuestLongFraction = 0.7 -- "near your best" = at least this fraction of it

-- Weekly distance chest: total distance travelled this week, three tiers.
-- Targets are multiplied by the player's mountain tier when the week starts.
export type WeeklyTier = { distance: number, factor: number, megaLaunches: number }
Config.Weekly = {
	{ distance = 25000, factor = 4, megaLaunches = 0 },
	{ distance = 100000, factor = 8, megaLaunches = 1 },
	{ distance = 300000, factor = 15, megaLaunches = 3 },
} :: { WeeklyTier }

---------------------------------------------------------------------------------------------
-- Things a player owns that other players can see: sled paint and trail, a title over the
-- head, and a personal record flag on the slope. All free, unlocked by playing.
---------------------------------------------------------------------------------------------
export type Unlock = { best: number?, rebirths: number? }
export type Paint = { name: string, color: Color3?, unlock: Unlock }
Config.PaintOrder = { "default", "cherry", "ocean", "lime", "midnight", "gold", "bubblegum" }
Config.Paints = {
	default = { name = "Factory", unlock = {} },
	cherry = { name = "Cherry", color = Color3.fromRGB(220, 60, 70), unlock = { best = 150 } },
	ocean = { name = "Ocean", color = Color3.fromRGB(50, 120, 230), unlock = { best = 400 } },
	lime = { name = "Lime", color = Color3.fromRGB(130, 220, 70), unlock = { best = 800 } },
	midnight = { name = "Midnight", color = Color3.fromRGB(30, 30, 50), unlock = { best = 2000 } },
	gold = { name = "Gold", color = Color3.fromRGB(255, 200, 60), unlock = { rebirths = 1 } },
	bubblegum = { name = "Bubblegum", color = Color3.fromRGB(255, 130, 200), unlock = { rebirths = 3 } },
} :: { [string]: Paint }

export type TrailStyle = { name: string, colors: { Color3 }?, unlock: Unlock }
Config.TrailOrder = { "default", "frost", "flame", "rainbow", "comet" }
Config.Trails = {
	default = { name = "Sled Trail", unlock = {} },
	frost = { name = "Frost", colors = { Color3.fromRGB(160, 230, 255), Color3.new(1, 1, 1) }, unlock = { best = 250 } },
	flame = {
		name = "Flame",
		colors = { Color3.fromRGB(255, 230, 90), Color3.fromRGB(255, 90, 30) },
		unlock = { best = 1000 },
	},
	rainbow = {
		name = "Rainbow",
		colors = { Color3.fromRGB(255, 70, 70), Color3.fromRGB(255, 230, 70), Color3.fromRGB(70, 200, 255) },
		unlock = { best = 3000 },
	},
	comet = {
		name = "Comet",
		colors = { Color3.new(1, 1, 1), Color3.fromRGB(170, 110, 255) },
		unlock = { rebirths = 2 },
	},
} :: { [string]: TrailStyle }

-- Titles, lowest to highest. The highest one earned is shown above the player's head.
export type Title = { name: string, unlock: Unlock }
Config.Titles = {
	{ name = "Snow Rookie", unlock = { best = 100 } },
	{ name = "Slope Tumbler", unlock = { best = 500 } },
	{ name = "Air Rider", unlock = { best = 1500 } },
	{ name = "Summit Flyer", unlock = { rebirths = 1 } },
	{ name = "Sky Breaker", unlock = { best = 5000 } },
	{ name = "Avalanche Ace", unlock = { rebirths = 3 } },
	{ name = "Moonshot Legend", unlock = { rebirths = 5 } },
} :: { Title }

-- Distance badges shown in the collection index.
Config.Badges = { 100, 250, 500, 1000, 2500, 5000, 10000 }

---------------------------------------------------------------------------------------------
-- Monetization. Every id defaults to 0. An item whose id is 0 is hidden and disabled, so the
-- game runs before any pass or product exists. Prices are never written here: the client
-- reads them at run time with MarketplaceService:GetProductInfo.
---------------------------------------------------------------------------------------------
--
-- Suggested Robux price tiers to set when creating the items (hypotheses to test, taken
-- from the project design directive; they are NOT read by the game):
--   entry    19-49 R$   : Snack Sack (coins small), Mega Launch x3
--   standard 79-149 R$  : Sled Load (coins medium), Instant Rebirth, 2x Launch Power
--   premium  249-499 R$ : Avalanche Vault (coins large), 2x Coins, VIP
-- Rules the code follows: no prompt at spawn or during onboarding, prompts only when the
-- player taps a buy button between rounds, no countdown / discount / scarcity UI, nothing
-- random is sold.
export type Pass = { id: number, name: string, desc: string }
export type Product = {
	id: number,
	name: string,
	desc: string,
	kind: "coins" | "mega" | "rebirthSkip",
	jumps: number?, -- coins packs: worth this many "typical jumps" for the buyer
	floor: number?, -- coins packs: minimum coins granted
	amount: number?, -- mega launch charges
}

Config.Monetization = {
	Passes = {
		DoubleCoins = { id = 0, name = "2x Coins", desc = "Double coins from every jump, forever." },
		DoubleLaunch = { id = 0, name = "2x Launch Power", desc = "Twice the kick off the lip, forever." },
		VIP = { id = 0, name = "VIP", desc = "[VIP] chat tag, the Royal Comet sled and +50% daily rewards." },
	} :: { [string]: Pass },
	PassOrder = { "DoubleCoins", "DoubleLaunch", "VIP" },
	Products = {
		CoinsSmall = {
			id = 0,
			name = "Snack Sack",
			desc = "About 15 jumps worth of coins.",
			kind = "coins",
			jumps = 15,
			floor = 2500,
		},
		CoinsMedium = {
			id = 0,
			name = "Sled Load",
			desc = "About 60 jumps worth of coins.",
			kind = "coins",
			jumps = 60,
			floor = 12000,
		},
		CoinsLarge = {
			id = 0,
			name = "Avalanche Vault",
			desc = "About 250 jumps worth of coins.",
			kind = "coins",
			jumps = 250,
			floor = 60000,
		},
		MegaLaunch = {
			id = 0,
			name = "Mega Launch x3",
			desc = "Three single-use boosters. Each one adds +50% launch energy to one jump.",
			kind = "mega",
			amount = 3,
		},
		RebirthSkip = {
			id = 0,
			name = "Instant Rebirth",
			desc = "Rebirth right now without paying the coin cost.",
			kind = "rebirthSkip",
		},
	} :: { [string]: Product },
	ProductOrder = { "CoinsSmall", "CoinsMedium", "CoinsLarge", "MegaLaunch", "RebirthSkip" },
	MaxStoredPurchaseIds = 120, -- handled receipt ids kept in the profile for idempotency
}

---------------------------------------------------------------------------------------------
-- Live ops
---------------------------------------------------------------------------------------------
-- Add your own UserId here. In Studio every tester is treated as an admin.
Config.AdminUserIds = {} :: { number }

-- Remotely tunable values. Defaults here; overrides are stored in a DataStore and can be
-- changed from the admin panel without shipping a new version (see server/LiveConfig).
export type TunableLimit = { min: number, max: number }
Config.Tunables = {
	CoinMultiplier = 1, -- global multiplier on jump coins
	DailyRewardScale = 1,
	PlaytimeRewardScale = 1,
	CoinPackScale = 1,
	EventMultiplier = 2, -- default multiplier for an admin-started coin event
} :: { [string]: number }
Config.TunableLimits = {
	CoinMultiplier = { min = 0.1, max = 10 },
	DailyRewardScale = { min = 0, max = 10 },
	PlaytimeRewardScale = { min = 0, max = 10 },
	CoinPackScale = { min = 0.1, max = 10 },
	EventMultiplier = { min = 1, max = 5 },
} :: { [string]: TunableLimit }
Config.Event = { MinMinutes = 1, MaxMinutes = 180, MaxMultiplier = 5 }

---------------------------------------------------------------------------------------------
-- First minute / onboarding
---------------------------------------------------------------------------------------------
-- Control hints: shown large for the first FullJumps jumps, then as small reminders until
-- ReminderJumps, then only for things that are new (Air Boost).
Config.Hints = { FullJumps = 5, ReminderJumps = 30 }

Config.Onboarding = {
	-- Hidden launch ENERGY boost for a player's first jumps (index = jump number). It makes the
	-- very first jump spectacular and tapers off while the first upgrades take over.
	RookiePower = { 2.2, 2.6, 2.0, 1.6, 1.3 },
	GiftRampLevels = 2, -- free Ramp Height levels granted with the first landing
	GiftCoins = 60, -- plus a few coins so the first paid upgrade is always affordable
	CompleteAfterJumps = 3, -- onboarding completes after this many jumps + first upgrade used...
	ForceCompleteJumps = 8, -- ...or after this many jumps regardless
	RebirthRevealFraction = 0.5, -- rebirth button appears at this fraction of the rebirth cost
	OfferDelaySeconds = 300, -- no pass / product offers in the first minutes of a first session
	GoalStep = 25, -- the "next goal" flag snaps to this many studs
	GoalFactor = 1.12, -- and sits this far beyond the player's best
}

-- Onboarding funnel (AnalyticsService:LogOnboardingFunnelStepEvent), logged server-side,
-- once per player, strictly in this order (server/Analytics keeps the order). Names follow
-- section 12 of ROBLOX_GAME_DESIGN.md. Milestones 13-17 are NOT part of the onboarding
-- funnel: 13, 14 and 17 are progression custom events, 15 and 16 are commerce custom events.
Config.FunnelOrder = {
	"01_PlayerJoined", -- profile loaded
	"02_CharacterReady", -- first character spawned
	"03_ControlsAvailable", -- client UI built and state received
	"04_FirstObjectiveVisible", -- JUMP button on screen
	"05_FirstInteraction", -- first jump started
	"06_FirstSuccess", -- first landing measured
	"07_FirstReward", -- first results screen shown
	"08_SecondInteraction", -- second, voluntary jump started
	"09_FirstUpgradeAffordable",
	"10_FirstUpgradePurchased", -- bought with earned coins
	"11_FirstUpgradeUsed", -- first jump after buying an upgrade
	"12_FirstMajorMilestone", -- onboarding complete
}
Config.ProgressionEvents = {
	NextAreaUnlocked = "13_NextAreaUnlocked", -- first rebirth (mountain 2)
	CollectionStarted = "14_CollectionStarted", -- first distance badge
	ReturningPlayer = "17_ReturningPlayer", -- first jump of a later session
}
Config.CommerceEvents = {
	ShopOpened = "15_ShopOpened",
	PurchaseCompleted = "16_PurchaseCompleted",
	PassPromptShown = "PassPromptShown",
	ProductPromptShown = "ProductPromptShown",
}

-- UI events a client may report for analytics (custom events, never trusted for gameplay).
Config.UiEvents = {
	"ObjectiveVisible",
	"RewardShown",
	"ShopOpened",
	"PassPromptShown",
	"ProductPromptShown",
	"InvitePromptShown",
	"IndexOpened",
	"GoalsOpened",
	"CoursesOpened",
	"HowToPlayOpened",
}

Config.SettingKeys = { "music", "sfx", "shake" }

return Config
