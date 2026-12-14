--!strict
--[[
	JumpService: the whole jump cycle, server-authoritative.

	Phases per player:
	  InRun   - character lies on a sled at the start point. The OWNING CLIENT drives the sled
	            down a mathematical rail (smooth for the player), the server only watches.
	  Flight  - the server detaches the sled, ragdolls the character and samples its position
	            ten times a second until it rests, times out, or reaches the bottom.
	  Results - coins are already paid; the ragdoll lies there until "jump again" or lobby.

	Trust model: the client has network ownership (smooth physics), so the server NEVER takes a
	distance or coin value from a remote. It measures distance itself from the replicated
	position.

	A run is NEVER thrown away. (The first version zeroed a whole run when its speed check
	tripped, which punished honest fast runs; see DEVELOPMENT_REPORT "wall bug".) Instead the
	distance that can be CREDITED grows by at most the physically plausible speed per sample:
	    zCap += maxPlausibleSpeed(launch speed, height lost, gimmick allowances) * dt
	    credited distance = clamp(measured z, 0, zCap)
	An honest player is always below that cap, so they are credited exactly what they did.
	A teleport or speed hack is simply credited no faster than an honest run could go.

	Every way a run can end pays for the distance reached:
	  bottom of the slope  -> full slope length + "mountain cleared" bonus (the best outcome)
	  came to rest         -> where it rests
	  timeout              -> where it is
	  left the mountain, fell out of the world, died, respawned mid-flight -> last in-bounds spot
	A sled that never reaches the lip is restarted once automatically; nothing is lost.

	Gimmicks (bounce pads, boost rings, geysers...) and the Air Boost are applied by the owning
	client. The server checks each report (real gimmick on this course, close by, not used
	yet this run) and only then adds that gimmick's known kick to the speed allowance.
]]

local Debris = game:GetService("Debris")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")

local Config = require(ReplicatedStorage.Shared.Config)
local Courses = require(ReplicatedStorage.Shared.Courses)
local Formulas = require(ReplicatedStorage.Shared.Formulas)
local RampPath = require(ReplicatedStorage.Shared.RampPath)
local Types = require(ReplicatedStorage.Shared.Types)

local Analytics = require(script.Parent.Analytics)
local DataService = require(script.Parent.DataService)
local Goals = require(script.Parent.Goals)
local PlayerState = require(script.Parent.PlayerState)
local Ragdoll = require(script.Parent.Ragdoll)
local RateLimiter = require(script.Parent.RateLimiter)
local Remotes = require(script.Parent.Remotes)
local Session = require(script.Parent.Session)
local Sled = require(script.Parent.Sled)

local P = Config.Physics
local W = Config.World
local SAMPLE_INTERVAL = 0.1

type JumpState = {
	phase: "InRun" | "Flight" | "Results",
	character: Model,
	root: BasePart,
	tier: number, -- COURSE index this jump runs on
	launch: Formulas.Launch,
	megaLaunch: boolean,
	startedAt: number,
	launchedAt: number,
	resultAt: number,
	sled: Model?,
	sledWeld: WeldConstraint?,
	lastPos: Vector3,
	lastSampleAt: number,
	zCap: number, -- furthest distance that can be credited so far (see header)
	lastZ: number, -- last credited, in-bounds distance
	restTimer: number,
	airBoost: boolean, -- the boost is unlocked for this flight
	boostUsed: boolean,
	extraSpeed: number, -- speed allowance from the Air Boost and accepted gimmicks
	usedGimmicks: { [number]: boolean },
	retried: boolean, -- this in-run is already an automatic restart
}

local JumpService = {}

-- Called with (player, distance, isNewBest) after every paid result.
JumpService.onResult = {} :: { (Player, number, boolean) -> () }

local states: { [Player]: JumpState } = {}
local dynamicFolder: Instance = workspace
local sessionJumped: { [Player]: boolean } = {}

local jumpStarted = Remotes.event("JumpStarted")
local jumpPhase = Remotes.event("JumpPhase")
local jumpResult = Remotes.event("JumpResult")

local rng = Random.new()

local function getRig(player: Player): (Model?, Humanoid?, BasePart?)
	local character = player.Character
	if not character then
		return nil, nil, nil
	end
	local humanoid = character:FindFirstChildOfClass("Humanoid")
	local root = character:FindFirstChild("HumanoidRootPart")
	if not humanoid or not root or not root:IsA("BasePart") or humanoid.Health <= 0 then
		return nil, nil, nil
	end
	return character, humanoid, root
end

local function destroySled(st: JumpState)
	if st.sled then
		st.sled:Destroy()
		st.sled = nil
		st.sledWeld = nil
	end
end

-- Puts a character back on its feet. Does not move it.
local function standUp(character: Model)
	if character.Parent == nil then
		return
	end
	Ragdoll.restore(character)
	local humanoid = character:FindFirstChildOfClass("Humanoid")
	if humanoid then
		humanoid.PlatformStand = false
		humanoid.AutoRotate = true
	end
end

local function teleportToLobby(character: Model)
	local offset = CFrame.new(rng:NextNumber(-6, 6), 0, rng:NextNumber(-10, 10))
	character:PivotTo(RampPath.lobbySpawn() * offset)
	local root = character:FindFirstChild("HumanoidRootPart")
	if root and root:IsA("BasePart") then
		root.AssemblyLinearVelocity = Vector3.zero
		root.AssemblyAngularVelocity = Vector3.zero
	end
end

function JumpService.isBusy(player: Player): boolean
	local st = states[player]
	return st ~= nil and st.phase ~= "Results"
end

function JumpService.isJumping(player: Player): boolean
	return states[player] ~= nil
end

-- Ends any jump state and puts the player back in the lobby.
function JumpService.returnToLobby(player: Player)
	local st = states[player]
	states[player] = nil
	if st then
		destroySled(st)
		if st.character.Parent then
			standUp(st.character)
			teleportToLobby(st.character)
		end
	end
	jumpPhase:FireClient(player, "Lobby")
end

---------------------------------------------------------------------------------------------
-- Start
---------------------------------------------------------------------------------------------
-- isRetry: an automatic restart after a stuck sled (skips the cooldown, restarts only once).
function JumpService.startJump(player: Player, isRetry: boolean?)
	if not isRetry and not RateLimiter.allow(player, "jump", P.JumpCooldown) then
		return
	end
	local profile = DataService.get(player)
	local character, humanoid, root = getRig(player)
	if not profile or not character or not humanoid or not root then
		return
	end
	local existing = states[player]
	if existing then
		if existing.phase ~= "Results" then
			return -- already jumping
		end
		states[player] = nil
		destroySled(existing)
	end
	Ragdoll.restore(character)

	local data = profile.data
	local jumpsDone = data.stats.jumps
	local tier = Formulas.activeCourse(data.course, data.best, data.rebirths)
	local megaLaunch = data.megaLaunches > 0
	if megaLaunch then
		data.megaLaunches -= 1
	end
	local bonus = Formulas.energyBonus(Session.hasPass(player, "DoubleLaunch"), megaLaunch, jumpsDone)
	local launch = Formulas.launch(data.upgrades, bonus)
	local xOffset = rng:NextNumber(-W.RampWidth / 2 + 6, W.RampWidth / 2 - 6)

	-- Seat the rider on a fresh sled at the start point.
	local startCFrame = RampPath.sledCFrame(tier, launch.runLength, xOffset)
	humanoid.PlatformStand = true
	humanoid.AutoRotate = false
	humanoid.RequiresNeck = false
	local sled, sledRoot = Sled.create(data.equippedSled, startCFrame, megaLaunch, data.style)
	sled.Name = "Sled_" .. tostring(player.UserId)
	character:PivotTo(startCFrame * Sled.RIDER_OFFSET)
	root.AssemblyLinearVelocity = Vector3.zero
	root.AssemblyAngularVelocity = Vector3.zero
	sled.Parent = dynamicFolder
	local weld = Instance.new("WeldConstraint")
	weld.Name = "RiderWeld"
	weld.Part0 = sledRoot
	weld.Part1 = root
	weld.Parent = sledRoot
	-- The player simulates their own sled: smooth on their screen, checked by the server.
	pcall(function()
		sledRoot:SetNetworkOwner(player)
	end)

	local now = os.clock()
	states[player] = {
		phase = "InRun",
		character = character,
		root = root,
		tier = tier,
		launch = launch,
		megaLaunch = megaLaunch,
		startedAt = now,
		launchedAt = 0,
		resultAt = 0,
		sled = sled,
		sledWeld = weld,
		lastPos = root.Position,
		lastSampleAt = now,
		zCap = 0,
		lastZ = 0,
		restTimer = 0,
		airBoost = Formulas.airBoostUnlocked(jumpsDone),
		boostUsed = false,
		extraSpeed = 0,
		usedGimmicks = {},
		retried = isRetry == true,
	}

	-- Onboarding funnel and optional events.
	-- (04 and 07 are normally reported by the client UI; marking them here as well means a
	-- lost UI event can never stall the ordered funnel.)
	Analytics.funnel(player, "04_FirstObjectiveVisible")
	Analytics.funnel(player, "05_FirstInteraction")
	if jumpsDone >= 1 then
		Analytics.funnel(player, "07_FirstReward")
		Analytics.funnel(player, "08_SecondInteraction")
	end
	if data.onboarding.upgradeBought and not data.onboarding.usedUpgrade then
		data.onboarding.usedUpgrade = true
		Analytics.funnel(player, "11_FirstUpgradeUsed")
	end
	if not sessionJumped[player] then
		sessionJumped[player] = true
		if data.stats.sessions >= 2 then
			-- Sent once per returning session, so it is a plain custom event, not once().
			Analytics.custom(player, Config.ProgressionEvents.ReturningPlayer, data.stats.sessions)
		end
	end

	local payload: Types.JumpStartPayload = {
		tier = tier,
		runLength = launch.runLength,
		accel = launch.accel,
		lipSpeed = launch.lipSpeed,
		launchSpeed = launch.launchSpeed,
		xOffset = xOffset,
		sledName = sled.Name,
		megaLaunch = megaLaunch,
		airBoost = Formulas.airBoostUnlocked(jumpsDone),
	}
	jumpStarted:FireClient(player, payload)
	if megaLaunch then
		PlayerState.push(player)
	end
end

-- The sled never reached the lip (lost ownership hand-over, a physics hiccup...). Nothing is
-- lost: a Mega Launch charge is returned and the jump restarts once on its own.
local function abortInRun(player: Player, st: JumpState)
	local profile = DataService.get(player)
	if profile and st.megaLaunch then
		profile.data.megaLaunches += 1
	end
	states[player] = nil
	destroySled(st)
	if st.character.Parent then
		standUp(st.character)
	end
	if not st.retried and st.character.Parent then
		JumpService.startJump(player, true)
		if states[player] then
			return
		end
	end
	if st.character.Parent then
		teleportToLobby(st.character)
	end
	jumpPhase:FireClient(player, "Lobby")
	PlayerState.push(player)
	Remotes.toast(player, "Sled reset. Tap JUMP to go again!", nil)
end

---------------------------------------------------------------------------------------------
-- Launch (in-run -> flight)
---------------------------------------------------------------------------------------------
local function launchNow(player: Player, st: JumpState)
	local profile = DataService.get(player)
	if not profile or st.phase ~= "InRun" then
		return
	end
	local root = st.root
	local lip = RampPath.lip(st.tier)

	-- Free the sled: it tumbles away on its own and is cleaned up shortly after.
	local sled = st.sled
	if sled then
		if st.sledWeld then
			st.sledWeld:Destroy()
		end
		local sledRoot = sled.PrimaryPart
		if sledRoot then
			for _, name in { "Rail", "RailAlign", "Spray" } do
				local child = sledRoot:FindFirstChild(name)
				if child then
					child:Destroy()
				end
			end
			sledRoot.CanCollide = true
		end
		Debris:AddItem(sled, 6)
		st.sled = nil
		st.sledWeld = nil
	end

	Ragdoll.apply(st.character, Formulas.elasticity(profile.data.upgrades.bounce), P.RagdollFriction)

	-- Snow puff emitter on the torso; clients call :Emit() on impacts. Removed by restore().
	local torso = st.character:FindFirstChild("UpperTorso") or root
	if torso:IsA("BasePart") then
		local puff = Instance.new("ParticleEmitter")
		puff.Name = "SnowPuff"
		puff.Rate = 0
		puff.Lifetime = NumberRange.new(0.5, 1)
		puff.Speed = NumberRange.new(10, 22)
		puff.SpreadAngle = Vector2.new(180, 180)
		puff.Size = NumberSequence.new(2.2, 0)
		puff.Transparency = NumberSequence.new(0.2, 1)
		puff.Color = ColorSequence.new(Color3.new(1, 1, 1))
		puff.Acceleration = Vector3.new(0, -30, 0)
		puff:SetAttribute("RagdollTemp", true)
		puff.Parent = torso
	end

	-- Keep the whole ragdoll under the player's ownership (each limb is now its own assembly).
	for _, child in st.character:GetChildren() do
		if child:IsA("BasePart") then
			pcall(function()
				child:SetNetworkOwner(player)
			end)
		end
	end

	local now = os.clock()
	st.phase = "Flight"
	st.launchedAt = now
	st.lastPos = root.Position
	st.lastSampleAt = now
	-- Credit starts at the lip (plus a little room for replication lag), wherever the
	-- client says it is; from here on it can only grow at a plausible speed.
	st.zCap = 20 + st.launch.launchSpeed * 0.3
	st.lastZ = 0
	st.restTimer = 0
	jumpPhase:FireClient(player, "Flight")
end

-- Client says its rail reached the lip. Only timing is taken from the client; everything
-- else is read from the server's own view of the character.
local function onClientLaunched(player: Player)
	local st = states[player]
	if not st or st.phase ~= "InRun" then
		return
	end
	-- The in-run cannot physically finish much faster than the computed run time. A message
	-- that is too early AND from far behind the lip is ignored: the monitor below launches the
	-- player as soon as the server itself sees them pass the lip.
	local early = os.clock() - st.startedAt < st.launch.runTime * 0.6
	local far = (st.root.Position - RampPath.lip(st.tier)).Magnitude > 60 + st.launch.launchSpeed * 0.4
	if early and far then
		return
	end
	launchNow(player, st)
end

---------------------------------------------------------------------------------------------
-- Finish (flight -> results)
---------------------------------------------------------------------------------------------
-- distance: credited studs from the lip. reachedFinish: got to the bottom of the slope.
local function finishJump(player: Player, st: JumpState, creditedDistance: number, reachedFinish: boolean)
	local profile = DataService.get(player)
	if not profile then
		states[player] = nil
		return
	end
	local data = profile.data
	local mountain = RampPath.mountain(st.tier)
	local slopeLength = mountain.slopeLength

	local distance = math.clamp(creditedDistance, 0, slopeLength)
	if reachedFinish then
		distance = slopeLength
	end
	distance = math.floor(distance * 10) / 10

	local multiplier = PlayerState.coinMultiplier(player) * (1 + mountain.coinBonus)
	local baseCoins = math.floor(distance * Config.Coins.PerStud * multiplier)
	local coins = baseCoins
	if reachedFinish then
		-- Clearing the mountain is the best possible result on this course.
		coins = math.floor(baseCoins * Config.Coins.FinishBonus)
		Analytics.custom(player, "MountainCleared", st.tier)
	end
	if coins > 0 then
		PlayerState.addCoins(player, coins, Enum.AnalyticsEconomyTransactionType.Gameplay, "Jump")
	end

	local newBest = distance > data.best
	local courseUnlocked: string? = nil
	if newBest then
		-- Did this landing open a distance-unlocked course?
		for index, course in Config.Mountains do
			if
				course.unlock.best
				and not Formulas.courseUnlocked(index, data.best, data.rebirths)
				and Formulas.courseUnlocked(index, distance, data.rebirths)
			then
				courseUnlocked = course.name
				Analytics.custom(player, "CourseUnlocked", index)
			end
		end
		data.best = distance
	end
	data.stats.jumps += 1

	-- One-time first landing gift: makes jump two clearly better and teaches upgrades.
	local gift = false
	if not data.onboarding.giftGiven then
		data.onboarding.giftGiven = true
		gift = true
		local cap = Formulas.levelCap("ramp", st.tier)
		data.upgrades.ramp = math.min(data.upgrades.ramp + Config.Onboarding.GiftRampLevels, cap)
		PlayerState.addCoins(
			player,
			Config.Onboarding.GiftCoins,
			Enum.AnalyticsEconomyTransactionType.Onboarding,
			"FirstLandingGift"
		)
	end
	Analytics.funnel(player, "06_FirstSuccess")

	-- Goals at longer timescales: daily objectives, weekly chest, lifetime milestones.
	local milestonePayload = nil
	local airBoostUnlocked = false
	do
		local jumpValue = PlayerState.jumpValue(player)
		Goals.recordJump(data, distance, coins, jumpValue)
		local milestone = Formulas.nextMilestone(data.milestones)
		if milestone and data.stats.jumps >= milestone.jumps then
			data.milestones += 1
			local reward = math.floor(milestone.factor * jumpValue)
			PlayerState.addCoins(
				player,
				reward,
				Enum.AnalyticsEconomyTransactionType.Gameplay,
				"Milestone_" .. tostring(milestone.jumps)
			)
			data.megaLaunches += milestone.megaLaunches
			milestonePayload = { jumps = milestone.jumps, coins = reward, megaLaunches = milestone.megaLaunches }
			Analytics.custom(player, "MilestoneReached", milestone.jumps)
		end
		airBoostUnlocked = data.stats.jumps == Config.AirBoost.UnlockJumps
		if airBoostUnlocked then
			Analytics.custom(player, "AirBoostUnlocked", data.stats.jumps)
		end
		if data.best >= Config.Badges[1] then
			Analytics.once(player, Config.ProgressionEvents.CollectionStarted, math.floor(data.best))
		end
	end

	st.phase = "Results"
	st.resultAt = os.clock()

	local payload: Types.JumpResultPayload = {
		distance = distance,
		coins = coins,
		newBest = newBest,
		best = data.best,
		multiplier = multiplier,
		finished = reachedFinish,
		finishBonus = coins - baseCoins,
		courseUnlocked = courseUnlocked,
		megaLaunch = st.megaLaunch,
		gift = gift,
		milestone = milestonePayload,
		airBoostUnlocked = airBoostUnlocked,
		nextGoal = Formulas.nextGoal(data.best, slopeLength),
		tier = st.tier,
	}
	PlayerState.push(player)
	jumpResult:FireClient(player, payload)

	for _, callback in JumpService.onResult do
		task.spawn(callback, player, distance, newBest)
	end
end

---------------------------------------------------------------------------------------------
-- Per-frame monitor
---------------------------------------------------------------------------------------------
local function monitorInRun(player: Player, st: JumpState, now: number)
	local root = st.root
	if root.Parent == nil then
		abortInRun(player, st)
		return
	end
	local lip = RampPath.lip(st.tier)
	local elapsed = now - st.startedAt
	if root.Position.Z > lip.Z + 4 then
		-- Passed the lip without telling us (lost packet or a modified client): launch anyway.
		launchNow(player, st)
	elseif elapsed > st.launch.runTime + P.InRunGraceTime then
		abortInRun(player, st)
	end
end

local function monitorFlight(player: Player, st: JumpState, now: number)
	local root = st.root
	local dt = now - st.lastSampleAt
	if dt < SAMPLE_INTERVAL then
		return
	end
	local lip = RampPath.lip(st.tier)
	local slopeLength = RampPath.slopeLength(st.tier)

	if root.Parent == nil or st.character.Parent == nil then
		finishJump(player, st, st.lastZ, false)
		return
	end

	local pos = root.Position
	local elapsed = now - st.launchedAt
	local speed = (pos - st.lastPos).Magnitude / dt
	st.lastPos = pos
	st.lastSampleAt = now

	-- Left the mountain (fell through, flew over a wall, teleported): pay for the last
	-- in-bounds spot. The Results monitor then brings the character back.
	local z = pos.Z - lip.Z
	local outOfBounds = math.abs(pos.X - lip.X) > W.SlopeWidth / 2 + 40
		or pos.Y < RampPath.slopeY(st.tier, z) - 80
		or z < -120
	if outOfBounds then
		finishJump(player, st, st.lastZ, false)
		return
	end

	-- The credit cap advances at the fastest speed this run could honestly have.
	local maxSpeed = Formulas.maxPlausibleSpeed(st.launch.launchSpeed, lip.Y - pos.Y, elapsed, st.extraSpeed)
	st.zCap += maxSpeed * dt
	local credited = math.clamp(z, 0, st.zCap)
	st.lastZ = credited

	if z >= slopeLength then
		-- Bottom of the slope: the best outcome. (Only a run that got here faster than is
		-- physically possible has a cap below the slope length, and is paid up to its cap.)
		local cleared = st.zCap >= slopeLength - 5
		finishJump(player, st, if cleared then slopeLength else credited, cleared)
		return
	end

	if speed < P.RestSpeed and elapsed > 1 then
		st.restTimer += dt
	else
		st.restTimer = 0
	end
	if st.restTimer >= P.RestTime or elapsed >= Formulas.maxFlightTime(st.tier) then
		finishJump(player, st, credited, false)
	end
end

-- Results: the ragdoll is still a live physics body. If it leaves the mountain (over a wall,
-- through the end, into the void) it is stood up in the lobby instead of dying; the results
-- screen stays up.
local function monitorResults(player: Player, st: JumpState, now: number)
	if now - st.resultAt > P.ResultsAutoReturn then
		JumpService.returnToLobby(player)
		return
	end
	local root = st.root
	if root.Parent == nil or st.character.Parent == nil or not Ragdoll.isRagdolled(st.character) then
		return
	end
	local lip = RampPath.lip(st.tier)
	local pos = root.Position
	local z = pos.Z - lip.Z
	local lost = pos.Y < W.BaseY - 60
		or math.abs(pos.X - lip.X) > W.SlopeWidth / 2 + 60
		or z > RampPath.slopeLength(st.tier) + W.OutrunLength + 40
		or z < -160
	if lost then
		standUp(st.character)
		teleportToLobby(st.character)
	end
end

local function step()
	local now = os.clock()
	for player, st in states do
		if st.phase == "InRun" then
			monitorInRun(player, st, now)
		elseif st.phase == "Flight" then
			monitorFlight(player, st, now)
		else
			monitorResults(player, st, now)
		end
	end
end

---------------------------------------------------------------------------------------------
-- Characters and wiring
---------------------------------------------------------------------------------------------
local function setGroup(instance: Instance)
	if instance:IsA("BasePart") and instance.Name ~= "RagdollCollider" and instance.CollisionGroup == "Default" then
		instance.CollisionGroup = "Players"
	end
end

local function onCharacterAdded(player: Player, character: Model)
	-- A new character starts in the lobby with controls visible. A results screen that is
	-- still open survives the respawn (the run was already paid).
	local st = states[player]
	local keepResults = st ~= nil and st.phase == "Results"
	if st and not keepResults then
		states[player] = nil
		destroySled(st)
		if st.phase == "InRun" and st.megaLaunch then
			local profile = DataService.get(player)
			if profile then
				profile.data.megaLaunches += 1
			end
		end
	end
	for _, descendant in character:GetDescendants() do
		setGroup(descendant)
	end
	character.DescendantAdded:Connect(setGroup)

	local humanoid = character:WaitForChild("Humanoid", 10)
	local root = character:WaitForChild("HumanoidRootPart", 10)
	if st and keepResults and states[player] == st and root and root:IsA("BasePart") then
		destroySled(st)
		st.character = character
		st.root = root
	end
	if humanoid and humanoid:IsA("Humanoid") then
		humanoid.RequiresNeck = false
		humanoid.BreakJointsOnDeath = false
		if humanoid.RigType ~= Enum.HumanoidRigType.R15 then
			warn("[JumpService] " .. player.Name .. " spawned with an R6 rig. Set Avatar Type to R15 in Game Settings.")
		end
		humanoid.Died:Connect(function()
			local current = states[player]
			if not current or current.character ~= character then
				return
			end
			if current.phase == "Flight" then
				-- Died mid-flight (reset, fell out of the world): the distance still counts and
				-- the results screen stays open through the respawn.
				finishJump(player, current, current.lastZ, false)
			elseif current.phase == "InRun" then
				local profile = DataService.get(player)
				if profile and current.megaLaunch then
					profile.data.megaLaunches += 1
				end
				states[player] = nil
				destroySled(current)
			end
		end)
	end
	-- Rojo-built places have no hand-placed spawn; make sure nobody starts in the void.
	if root and root:IsA("BasePart") then
		task.defer(function()
			if character.Parent and (root.Position - RampPath.lobbySpawn().Position).Magnitude > 150 then
				teleportToLobby(character)
			end
		end)
	end
	if not keepResults then
		jumpPhase:FireClient(player, "Lobby")
	end
end

function JumpService.start(dynamic: Instance, jumpPad: BasePart)
	dynamicFolder = dynamic

	Remotes.event("RequestJump").OnServerEvent:Connect(function(player: Player)
		JumpService.startJump(player)
	end)
	Remotes.event("JumpLaunched").OnServerEvent:Connect(function(player: Player)
		onClientLaunched(player)
	end)
	-- The boost itself is applied by the owning client. The server allows it once per flight
	-- and only then widens its plausibility limits; a second request is simply ignored.
	Remotes.event("UseAirBoost").OnServerEvent:Connect(function(player: Player)
		local st = states[player]
		if st and st.phase == "Flight" and st.airBoost and not st.boostUsed then
			st.boostUsed = true
			st.extraSpeed += Formulas.airBoostSpeed(st.launch.launchSpeed)
			st.restTimer = 0
		end
	end)
	-- Course gimmicks, same pattern: each one is accepted once per run and only when the
	-- server sees the player near it.
	Remotes.event("UseGimmick").OnServerEvent:Connect(function(player: Player, index: any)
		local st = states[player]
		if not st or st.phase ~= "Flight" or type(index) ~= "number" or index % 1 ~= 0 then
			return
		end
		local gimmick = Courses.gimmicks(st.tier)[index]
		if not gimmick or st.usedGimmicks[index] or st.root.Parent == nil then
			return
		end
		local z = st.root.Position.Z - RampPath.lip(st.tier).Z
		if math.abs(z - gimmick.z) > 220 + gimmick.length then
			return
		end
		st.usedGimmicks[index] = true
		st.extraSpeed += Courses.allowance(gimmick)
		st.restTimer = 0
	end)
	Remotes.event("ReturnToLobby").OnServerEvent:Connect(function(player: Player)
		local st = states[player]
		if not RateLimiter.allow(player, "lobby", 0.5) then
			return
		end
		if st and st.phase == "Results" then
			JumpService.returnToLobby(player)
		elseif not st then
			jumpPhase:FireClient(player, "Lobby") -- keeps a client that lost track in sync
		end
	end)

	-- Walking onto the glowing pad starts a jump too (same validation as the button).
	jumpPad.Touched:Connect(function(hit: BasePart)
		local character = hit.Parent
		local player = if character and character:IsA("Model") then Players:GetPlayerFromCharacter(character) else nil
		if player and not states[player] then
			JumpService.startJump(player)
		end
	end)

	local function hookPlayer(player: Player)
		player.CharacterAdded:Connect(function(character)
			onCharacterAdded(player, character)
		end)
		if player.Character then
			task.spawn(onCharacterAdded, player, player.Character)
		end
	end
	Players.PlayerAdded:Connect(hookPlayer)
	for _, player in Players:GetPlayers() do
		hookPlayer(player)
	end
	Players.PlayerRemoving:Connect(function(player)
		local st = states[player]
		if st then
			states[player] = nil
			destroySled(st)
		end
		sessionJumped[player] = nil
	end)

	RunService.Heartbeat:Connect(step)
end

return JumpService
