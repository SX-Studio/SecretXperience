--!strict
--[[
	JumpController: everything the local player feels during a jump.

	* In-run rail: the server seats us on a sled whose LinearVelocity / AlignOrientation hold
	  it still. We own the sled's physics, so every physics step we point those constraints
	  along the mathematical ramp path (shared/RampPath) with speed = accel * t. At the lip we
	  switch them off, apply the launch velocity and tell the server.
	* Flight: lean control (thumbstick / WASD / gamepad stick / the on-screen lean buttons)
	  steers the ragdoll left and right, tucks forward for speed and leans back to brake.
	  Once unlocked (Config.AirBoost), one mid-air boost per flight: JumpController.useBoost().
	* Snow drag: body parts touching the snow are slowed (Config.Physics.SnowDrag) so a run
	  ends on the slope instead of rolling for ever. Ice sheets switch the drag off.
	* Course gimmicks (shared/Courses): bounce pads, boost rings, wind gates, geysers, cloud
	  cushions and low gravity are applied here and reported to the server, which checks
	  them and widens its limits (it never trusts our distance).
	* Camera: scripted chase camera, FOV grows with speed, FOV kick at launch, screen shake on
	  hard impacts (respects the settings toggle), speed lines, live distance readout.
	* Goal flags: local-only flags at the player's best and next goal distance.

	Nothing here is trusted by the server: it measures distance and pays coins on its own.
]]

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")

local Config = require(ReplicatedStorage.Shared.Config)
local Courses = require(ReplicatedStorage.Shared.Courses)
local Format = require(ReplicatedStorage.Shared.Format)
local Formulas = require(ReplicatedStorage.Shared.Formulas)
local RampPath = require(ReplicatedStorage.Shared.RampPath)
local Types = require(ReplicatedStorage.Shared.Types)

local Api = require(script.Parent.Api)
local SoundController = require(script.Parent.SoundController)
local State = require(script.Parent.State)
local Hud = require(script.Parent.UI.Hud)
local Kit = require(script.Parent.UI.Kit)

local P = Config.Physics
local W = Config.World
local BASE_FOV = 70
local SPEED_LINE_COUNT = 10

local JumpController = {}

-- Fired with the result payload when the server reports a landing.
JumpController.onResult = nil :: ((Types.JumpResultPayload) -> ())?

local player = Players.LocalPlayer
local rng = Random.new()

local payload: Types.JumpStartPayload? = nil
local railConnection: RBXScriptConnection? = nil
local controls: any = nil
local cameraScripted = false
local cameraPosition: Vector3? = nil
local shake = 0
local fovKick = 0
local orbit = 0
local lastVelocity: Vector3? = nil
local lastImpactAt = 0
local speedLines: { Frame } = {}
local speedLineTimer = 0
local flagFolder: Folder? = nil
local flagKey = ""
local usedGimmicks: { [number]: boolean } = {}
local touchLean = Vector3.zero

-- Fired with the gimmick kind when the local player triggers a course gimmick.
JumpController.onGimmick = nil :: ((string) -> ())?

-- On-screen lean buttons call this (x: -1 left .. 1 right, z: -1 forward .. 1 back).
function JumpController.setTouchLean(x: number, z: number)
	touchLean = Vector3.new(math.clamp(x, -1, 1), 0, math.clamp(z, -1, 1))
end

-- One part per physics assembly of the character (welded parts share their root's velocity).
local function assemblies(character: Model): { BasePart }
	local list = {}
	for _, part in character:GetDescendants() do
		if part:IsA("BasePart") and part.AssemblyRootPart == part and not part.Anchored then
			table.insert(list, part)
		end
	end
	return list
end

local function getRig(): (Model?, BasePart?, BasePart?)
	local character = player.Character
	if not character then
		return nil, nil, nil
	end
	local root = character:FindFirstChild("HumanoidRootPart")
	if not root or not root:IsA("BasePart") then
		return nil, nil, nil
	end
	local torso = character:FindFirstChild("UpperTorso")
	return character, root, if torso and torso:IsA("BasePart") then torso else root
end

local function stopRail()
	if railConnection then
		railConnection:Disconnect()
		railConnection = nil
	end
end

---------------------------------------------------------------------------------------------
-- In-run rail
---------------------------------------------------------------------------------------------
local function launch(p: Types.JumpStartPayload, sledRoot: BasePart, rail: LinearVelocity, align: AlignOrientation)
	stopRail()
	rail.Enabled = false
	align.Enabled = false
	sledRoot.AssemblyLinearVelocity = RampPath.LaunchDirection * p.launchSpeed
	-- A gentle forward tumble so every flight looks a little different.
	sledRoot.AssemblyAngularVelocity = Vector3.new(rng:NextNumber(1, 3), 0, rng:NextNumber(-0.6, 0.6))
	Api.fire("JumpLaunched")
	fovKick = if p.megaLaunch then 26 else 16
	SoundController.play("Sfx_Launch", 0.8)
	State.setPhase("Flight")
end

local function startRail(p: Types.JumpStartPayload)
	stopRail()
	task.spawn(function()
		local world = workspace:WaitForChild("World", 10)
		local dynamic = if world then world:WaitForChild("Dynamic", 10) else nil
		local sled = if dynamic then dynamic:WaitForChild(p.sledName, 6) else nil
		local sledRoot = if sled then sled:WaitForChild("Root", 4) else nil
		if payload ~= p or not sledRoot or not sledRoot:IsA("BasePart") then
			return
		end
		local rail = sledRoot:WaitForChild("Rail", 4)
		local align = sledRoot:WaitForChild("RailAlign", 4)
		if
			payload ~= p
			or not rail
			or not align
			or not rail:IsA("LinearVelocity")
			or not align:IsA("AlignOrientation")
		then
			return
		end

		-- Wait for the server's teleport to reach us before starting the clock.
		local startCFrame = RampPath.sledCFrame(p.tier, p.runLength, p.xOffset)
		local deadline = os.clock() + 2
		while (sledRoot.Position - startCFrame.Position).Magnitude > 25 and os.clock() < deadline do
			task.wait()
		end
		if payload ~= p then
			return
		end

		local startTime = os.clock() + 0.3 -- a short beat on the start line
		railConnection = RunService.PreSimulation:Connect(function()
			if payload ~= p or State.phase ~= "InRun" or sledRoot.Parent == nil or rail.Parent == nil then
				stopRail()
				return
			end
			local t = math.max(os.clock() - startTime, 0)
			local s = p.runLength - 0.5 * p.accel * t * t
			if s <= 0 then
				launch(p, sledRoot, rail, align)
				return
			end
			local target = RampPath.sledCFrame(p.tier, s, p.xOffset)
			-- Follow the path tangent and gently pull back onto the path if we drift.
			local correction = (target.Position - sledRoot.Position) * 10
			if correction.Magnitude > 120 then
				correction = correction.Unit * 120
			end
			rail.VectorVelocity = target.LookVector * (p.accel * t) + correction
			align.CFrame = target.Rotation
		end)
	end)
end

---------------------------------------------------------------------------------------------
-- Flight: lean and impacts
---------------------------------------------------------------------------------------------
local function onImpact(torso: BasePart, strength: number)
	lastImpactAt = os.clock()
	if State.setting("shake") then
		shake = math.max(shake, math.clamp(strength / 120, 0.15, 1.2))
	end
	SoundController.play("Sfx_Land", math.clamp(strength / 150, 0.25, 0.9), rng:NextNumber(0.9, 1.1))
	local puff = torso:FindFirstChild("SnowPuff")
	if puff and puff:IsA("ParticleEmitter") then
		puff:Emit(math.clamp(math.floor(strength / 6), 6, 24))
	end
end

-- The one mid-air boost of this flight. We own the ragdoll's physics, so the push is applied
-- here; the server is told (it allows one per flight and widens its sanity limits).
function JumpController.useBoost()
	local p = payload
	local character = player.Character
	if not p or not State.boostReady or State.phase ~= "Flight" or not character then
		return
	end
	if character:GetAttribute("Ragdolled") ~= true then
		return -- the server has not switched us to flight yet
	end
	State.setBoost(false)
	Api.fire("UseAirBoost")
	local angle = math.rad(Config.AirBoost.AngleDeg)
	local push = Vector3.new(0, math.sin(angle), math.cos(angle)) * Formulas.airBoostSpeed(p.launchSpeed)
	for _, part in assemblies(character) do
		part.AssemblyLinearVelocity += push
	end
	fovKick = math.max(fovKick, 14)
	if State.setting("shake") then
		shake = math.max(shake, 0.5)
	end
	SoundController.play("Sfx_Launch", 0.8, 1.25)
end

-- Snow drag, low gravity and ice. Runs while ragdolled, in Flight and in Results, so the
-- body also settles after the run has been measured.
local function environmentStep(character: Model, course: number, dt: number)
	local mountain = RampPath.mountain(course)
	local length = mountain.slopeLength
	local drag = P.SnowDrag * dt
	local lift = if mountain.gimmick == "lowgrav" then P.Gravity * Config.Gimmicks.LowGravity * dt else 0
	local iceSheets = if mountain.gimmick == "ice" then Courses.gimmicks(course) else nil
	for _, part in assemblies(character) do
		local position = part.Position
		local velocity = part.AssemblyLinearVelocity
		if lift > 0 then
			velocity += Vector3.new(0, lift, 0)
		end
		if drag > 0 and position.Z > -W.SlopeBack then
			local ground = if position.Z >= length then W.BaseY else RampPath.slopeY(course, position.Z)
			if position.Y - ground < P.SnowDragHeight then
				local onIce = false
				if iceSheets then
					for _, sheet in iceSheets do
						if Courses.inside(course, sheet, position) then
							onIce = true
							break
						end
					end
				end
				local speed = velocity.Magnitude
				if not onIce and speed > 0.5 then
					velocity *= math.max(0, 1 - drag / speed)
				end
			end
		end
		part.AssemblyLinearVelocity = velocity
	end
end

-- Course gimmicks: each one triggers once per run when the torso enters its volume.
local function gimmickStep(character: Model, torso: BasePart, course: number)
	local position = torso.Position
	for _, gimmick in Courses.gimmicks(course) do
		if not usedGimmicks[gimmick.index] and math.abs(position.Z - gimmick.z) < 200 then
			if Courses.inside(course, gimmick, position) then
				usedGimmicks[gimmick.index] = true
				Api.fire("UseGimmick", gimmick.index)
				if gimmick.kind ~= "ice" then
					for _, part in assemblies(character) do
						part.AssemblyLinearVelocity += gimmick.impulse
					end
					fovKick = math.max(fovKick, 12)
					if State.setting("shake") then
						shake = math.max(shake, 0.35)
					end
					SoundController.play("Sfx_Launch", 0.6, 1.4)
				end
				local callback = JumpController.onGimmick
				if callback then
					callback(gimmick.kind)
				end
			end
		end
	end
end

local function flightStep(dt: number)
	local character, _, torso = getRig()
	local p = payload
	if not character or not torso or not p or character:GetAttribute("Ragdolled") ~= true then
		lastVelocity = nil
		return
	end
	environmentStep(character, p.tier, dt)
	if State.phase ~= "Flight" then
		return
	end
	gimmickStep(character, torso, p.tier)
	local velocity = torso.AssemblyLinearVelocity

	-- Lean: steer left / right, tuck forward for speed, lean back to brake. The camera looks
	-- down +Z, so screen-right is world -X.
	if velocity.Magnitude > P.LeanMinSpeed then
		local move = touchLean
		if move.Magnitude < 0.1 and controls then
			local ok, result = pcall(function()
				return controls:GetMoveVector()
			end)
			if ok and typeof(result) == "Vector3" then
				move = result
			end
		end
		if move.Magnitude > 0.1 then
			local along = if move.Z < 0 then -move.Z * P.LeanForwardAccel else -move.Z * P.LeanBrakeAccel
			local push = Vector3.new(-move.X * P.LeanSteerAccel, 0, along) * dt
			for _, part in assemblies(character) do
				part.AssemblyLinearVelocity += push
			end
		end
	end

	local previous = lastVelocity
	if previous then
		local change = (velocity - previous).Magnitude
		if change > 30 and os.clock() - lastImpactAt > 0.2 then
			onImpact(torso, change)
		end
	end
	lastVelocity = velocity
end

---------------------------------------------------------------------------------------------
-- Camera and screen effects
---------------------------------------------------------------------------------------------
local function setSpeedLines(speed: number, dt: number)
	local strength = math.clamp((speed - 110) / 300, 0, 1)
	speedLineTimer += dt
	if strength <= 0 then
		for _, line in speedLines do
			line.Visible = false
		end
		return
	end
	if speedLineTimer < 0.06 then
		return
	end
	speedLineTimer = 0
	for _, line in speedLines do
		local angle = rng:NextNumber(0, math.pi * 2)
		local radius = rng:NextNumber(0.36, 0.52)
		line.Visible = true
		line.Position = UDim2.fromScale(0.5 + math.cos(angle) * radius, 0.5 + math.sin(angle) * radius)
		line.Rotation = math.deg(angle)
		line.Size = UDim2.new(rng:NextNumber(0.06, 0.16) * (0.5 + strength), 0, 0, 2)
		line.BackgroundTransparency = 1 - 0.55 * strength
	end
end

local function restoreCamera()
	local camera = workspace.CurrentCamera
	cameraScripted = false
	cameraPosition = nil
	shake = 0
	fovKick = 0
	lastVelocity = nil
	Hud.setLiveDistance(nil)
	for _, line in speedLines do
		line.Visible = false
	end
	if camera then
		camera.CameraType = Enum.CameraType.Custom
		camera.FieldOfView = BASE_FOV
		local character = player.Character
		local humanoid = if character then character:FindFirstChildOfClass("Humanoid") else nil
		if humanoid then
			camera.CameraSubject = humanoid
		end
	end
end

local function cameraStep(dt: number)
	local phase = State.phase
	if phase == "Lobby" then
		if cameraScripted then
			restoreCamera()
		end
		return
	end
	local camera = workspace.CurrentCamera
	local character, root, torso = getRig()
	if not camera or not character or not root or not torso then
		return
	end
	cameraScripted = true
	camera.CameraType = Enum.CameraType.Scriptable

	local focusPart = if character:GetAttribute("Ragdolled") == true then torso else root
	local focus = focusPart.Position
	local speed = focusPart.AssemblyLinearVelocity.Magnitude
	local tier = if payload then payload.tier else 1

	local offset: Vector3
	local lookAhead = 0
	if phase == "InRun" then
		offset = Vector3.new(0, 11, -24)
		lookAhead = 6
	elseif phase == "Flight" then
		local back = 26 + math.min(speed * 0.04, 26)
		offset = Vector3.new(0, 8 + back * 0.3, -back)
		lookAhead = 10
	else
		orbit += dt * 0.45
		offset = Vector3.new(math.sin(orbit) * 24, 11, -math.cos(orbit) * 24)
	end

	local desired = focus + offset
	-- Never let the camera sink into the snow.
	if desired.Z > -W.SlopeBack then
		desired = Vector3.new(desired.X, math.max(desired.Y, RampPath.slopeY(tier, desired.Z) + 4), desired.Z)
	end
	local current = cameraPosition
	local position = if current then current:Lerp(desired, 1 - math.exp(-14 * dt)) else desired
	cameraPosition = position

	local jitter = Vector3.zero
	if shake > 0 then
		jitter = Vector3.new(rng:NextNumber(-1, 1), rng:NextNumber(-1, 1), 0) * shake * 1.6
		shake = math.max(0, shake - dt * 2.8)
	end
	camera.CFrame = CFrame.lookAt(position + jitter, focus + Vector3.new(0, 1.5, lookAhead))

	fovKick *= math.exp(-2.5 * dt)
	local targetFov = BASE_FOV + math.min(speed / 14, 28) + fovKick
	camera.FieldOfView += (targetFov - camera.FieldOfView) * math.min(1, dt * 8)

	if phase == "Flight" then
		Hud.setLiveDistance(math.max(0, focus.Z - RampPath.lip(tier).Z))
		setSpeedLines(speed, dt)
	else
		Hud.setLiveDistance(nil)
		setSpeedLines(if phase == "InRun" then speed else 0, dt)
	end
end

---------------------------------------------------------------------------------------------
-- Goal flags (local only)
---------------------------------------------------------------------------------------------
local function makeFlag(parent: Instance, tier: number, distance: number, text: string, color: Color3, side: number)
	local base = RampPath.slopePoint(tier, distance, side * (W.SlopeWidth / 2 - 30))
	local pole = Instance.new("Part")
	pole.Name = "FlagPole"
	pole.Anchored = true
	pole.CanCollide = false
	pole.CanQuery = false
	pole.CanTouch = false
	pole.CastShadow = false
	pole.Size = Vector3.new(0.8, 22, 0.8)
	pole.CFrame = CFrame.new(base + Vector3.new(0, 11, 0))
	pole.Material = Enum.Material.Neon
	pole.Color = color

	local billboard = Instance.new("BillboardGui")
	billboard.Size = UDim2.fromScale(16, 5)
	billboard.StudsOffset = Vector3.new(0, 14, 0)
	billboard.MaxDistance = 2500
	billboard.LightInfluence = 0
	local label = Instance.new("TextLabel")
	label.Size = UDim2.fromScale(1, 1)
	label.BackgroundColor3 = color
	label.BackgroundTransparency = 0.15
	label.Font = Enum.Font.FredokaOne
	label.TextScaled = true
	label.TextColor3 = Color3.new(1, 1, 1)
	label.Text = text .. "  " .. Format.distance(distance)
	local corner = Instance.new("UICorner")
	corner.CornerRadius = UDim.new(0.3, 0)
	corner.Parent = label
	label.Parent = billboard
	billboard.Parent = pole
	pole.Parent = parent
end

local function refreshFlags(data: Types.PublicState)
	local course = data.course
	local key = string.format("%d:%.1f", course, data.best)
	if key == flagKey then
		return
	end
	flagKey = key
	local folder: Folder
	if flagFolder then
		folder = flagFolder
	else
		folder = Instance.new("Folder")
		folder.Name = "LocalGoalFlags"
		folder.Parent = workspace
		flagFolder = folder
	end
	folder:ClearAllChildren()
	if data.jumps < 1 or data.best <= 0 then
		return
	end
	local length = RampPath.slopeLength(course)
	if data.best < length then
		makeFlag(folder, course, data.best, "BEST", Color3.fromRGB(70, 150, 255), -1)
	end
	local goal = Formulas.nextGoal(data.best, length)
	if goal > data.best and goal <= length then
		makeFlag(folder, course, goal, "GOAL", Color3.fromRGB(60, 210, 120), 1)
	end
end

-- The glowing start pad pulses, and shows a bouncing arrow until the first jump.
local function decoratePad()
	task.spawn(function()
		local world = workspace:WaitForChild("World", 30)
		local lobby = if world then world:WaitForChild("Lobby", 10) else nil
		local pad = if lobby then lobby:WaitForChild("JumpPad", 10) else nil
		if not pad or not pad:IsA("BasePart") then
			return
		end
		local info = TweenInfo.new(0.7, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut, -1, true)
		TweenService:Create(pad, info, { Transparency = 0.55 }):Play()

		local billboard = Instance.new("BillboardGui")
		billboard.Name = "PadArrow"
		billboard.Size = UDim2.fromScale(8, 8)
		billboard.StudsOffset = Vector3.new(0, 9, 0)
		billboard.AlwaysOnTop = true
		billboard.MaxDistance = 300
		local arrow = Kit.label({
			Size = UDim2.fromScale(1, 1),
			Font = Enum.Font.FredokaOne,
			TextColor3 = Color3.fromRGB(80, 255, 140),
			Text = utf8.char(0x25BC),
			_maxText = 100,
		}, billboard)
		Kit.new("UIStroke", { Thickness = 3, Color = Color3.fromRGB(10, 60, 30) }, nil, arrow)
		billboard.Parent = pad
		TweenService:Create(billboard, info, { StudsOffset = Vector3.new(0, 12, 0) }):Play()

		local function update()
			local data = State.data
			billboard.Enabled = data ~= nil and data.jumps == 0 and State.phase == "Lobby"
		end
		State.changed:connect(update)
		State.phaseChanged:connect(update)
		update()
	end)
end

---------------------------------------------------------------------------------------------
-- Wiring
---------------------------------------------------------------------------------------------
function JumpController.start(overlay: ScreenGui)
	for _ = 1, SPEED_LINE_COUNT do
		table.insert(
			speedLines,
			Kit.frame({
				AnchorPoint = Vector2.new(0.5, 0.5),
				BackgroundColor3 = Color3.new(1, 1, 1),
				Visible = false,
			}, overlay)
		)
	end

	-- Roblox's own control module gives one move vector for touch, keyboard and gamepad.
	task.spawn(function()
		local scripts = player:WaitForChild("PlayerScripts", 15)
		local module = if scripts then scripts:WaitForChild("PlayerModule", 15) else nil
		if module then
			local ok, playerModule = pcall(require :: any, module)
			if ok and playerModule then
				local okControls, result = pcall(function()
					return playerModule:GetControls()
				end)
				if okControls then
					controls = result
				end
			end
		end
	end)

	Api.on("JumpStarted", function(p: Types.JumpStartPayload)
		if type(p) ~= "table" then
			return
		end
		payload = p
		usedGimmicks = {}
		touchLean = Vector3.zero
		State.setBoost(p.airBoost == true)
		orbit = 0
		cameraPosition = nil
		lastVelocity = nil
		State.setPhase("InRun")
		startRail(p)
	end)

	Api.on("JumpPhase", function(phase: string)
		if phase == "Flight" then
			-- Normally we are already in Flight (we launched); this covers a server-forced launch.
			stopRail()
			if State.phase == "InRun" then
				State.setPhase("Flight")
			end
		elseif phase == "Lobby" then
			stopRail()
			payload = nil
			State.setBoost(false)
			State.setPhase("Lobby")
		end
	end)

	Api.on("JumpResult", function(result: Types.JumpResultPayload)
		if type(result) ~= "table" then
			return
		end
		stopRail()
		State.setBoost(false)
		State.setPhase("Results")
		local callback = JumpController.onResult
		if callback then
			callback(result)
		end
	end)

	-- Respawn / reset / death: fall back to the lobby with controls visible. A results screen
	-- that is already showing stays up (the server keeps the finished run through a respawn).
	player.CharacterAdded:Connect(function()
		stopRail()
		payload = nil
		State.setBoost(false)
		restoreCamera()
		if State.phase ~= "Results" then
			State.setPhase("Lobby")
		end
	end)

	State.changed:connect(refreshFlags)
	RunService.PreSimulation:Connect(function(dt: number)
		if State.phase == "Flight" or State.phase == "Results" then
			flightStep(dt)
		end
	end)
	RunService:BindToRenderStep("RSJ_Camera", Enum.RenderPriority.Camera.Value + 1, cameraStep)
	decoratePad()
end

return JumpController
