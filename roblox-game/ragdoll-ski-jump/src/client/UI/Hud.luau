--!strict
--[[
	Hud: the always-on layer. Built from code, Scale-sized, mobile first.

	Layout (nothing custom in the bottom corners, where the thumbstick and jump button live):
	  top centre     coins / best / multiplier / mega pills, the "next upgrade" progress bar,
	                 event banner, live distance
	  left middle    Shop, Rebirth, Rewards, Goals
	  right middle   Index, Leaders, Settings (also holds Codes and Invite), Admin
	  bottom centre  the one big JUMP button with the course pill above it (opens the course
	                 selector); mid-air JUMP is replaced by BOOST once unlocked

	Progressive reveal: which of these exist on screen is decided by state.ui, which the
	server derives from the saved onboarding stage. A brand new player sees ONLY the coin
	counter and the JUMP button (plus a bouncing arrow until the first jump).
]]

local ReplicatedStorage = game:GetService("ReplicatedStorage")
local UserInputService = game:GetService("UserInputService")

local Assets = require(ReplicatedStorage.Shared.Assets)
local Config = require(ReplicatedStorage.Shared.Config)
local Format = require(ReplicatedStorage.Shared.Format)
local Formulas = require(ReplicatedStorage.Shared.Formulas)
local Types = require(ReplicatedStorage.Shared.Types)

local Api = require(script.Parent.Parent.Api)
local SoundController = require(script.Parent.Parent.SoundController)
local State = require(script.Parent.Parent.State)
local Kit = require(script.Parent.Kit)
local Theme = require(script.Parent.Theme)

export type Handlers = {
	onJump: () -> (),
	onOpen: (panel: string) -> (),
	onInvite: () -> (),
	onBoost: () -> (),
}

local Hud = {}

local C = Theme.Colors

local screen: ScreenGui
local overlay: ScreenGui
local handlers: Handlers

local topBar: Frame
local coinPill: Frame
local coinLabel: TextLabel
local bestPill: Frame
local bestLabel: TextLabel
local multPill: Frame
local multLabel: TextLabel
local megaPill: Frame
local megaLabel: TextLabel
local banner: Frame
local bannerLabel: TextLabel
local liveLabel: TextLabel
local loadingLabel: TextLabel
local jumpButton: TextButton
local jumpHint: TextLabel
local jumpArrow: TextLabel
local shopArrow: TextLabel
local leftColumn: Frame
local rightColumn: Frame
local toastHolder: Frame
local sideButtons: { [string]: TextButton } = {}
local rewardBadge: Frame
local goalsBadge: Frame
local progressBar: Frame
local progressFill: Frame
local progressLabel: TextLabel
local boostButton: TextButton
local courseButton: TextButton
local objectiveReported = false

local shownCoins = 0
local jumpWasVisible = false
local coinAnimId = 0

local function pill(order: number, assetName: string, glyph: string, color: Color3): (Frame, TextLabel)
	local frame = Kit.frame({
		LayoutOrder = order,
		Size = UDim2.fromScale(0.3, 1),
		BackgroundColor3 = C.Panel,
		BackgroundTransparency = 0.15,
		Visible = false,
		_corner = Theme.Radius.Pill,
		_stroke = C.PanelStroke,
		_strokeWidth = 1.5,
	}, topBar)
	Kit.icon(assetName, glyph, color, {
		AnchorPoint = Vector2.new(0, 0.5),
		Position = UDim2.fromScale(0.04, 0.5),
		Size = UDim2.fromScale(0.3, 0.78),
	}, frame)
	local label = Kit.label({
		Position = UDim2.fromScale(0.3, 0.12),
		Size = UDim2.fromScale(0.66, 0.76),
		Font = Theme.Fonts.Title,
		Text = "0",
		_maxText = 30,
	}, frame)
	return frame, label
end

local function sideButton(
	parent: Frame,
	order: number,
	panel: string,
	assetName: string,
	glyph: string,
	text: string,
	color: Color3,
	onClick: () -> ()
): TextButton
	local button = Kit.button({
		Name = panel,
		LayoutOrder = order,
		Size = UDim2.fromScale(1, 0.23),
		BackgroundColor3 = color,
		Visible = false,
		_aspect = 1,
		_corner = Theme.Radius.Large,
		_onClick = onClick,
	}, parent)
	Kit.icon(assetName, glyph, color:Lerp(Color3.new(0, 0, 0), 0.35), {
		AnchorPoint = Vector2.new(0.5, 0.5),
		Position = UDim2.fromScale(0.5, 0.38),
		Size = UDim2.fromScale(0.52, 0.52),
	}, button)
	Kit.label({
		Position = UDim2.fromScale(0.04, 0.67),
		Size = UDim2.fromScale(0.92, 0.27),
		Font = Theme.Fonts.Title,
		Text = text,
		_maxText = 15,
	}, button)
	sideButtons[panel] = button
	return button
end

local function column(anchorX: number): Frame
	local frame = Kit.box({
		AnchorPoint = Vector2.new(anchorX, 0.5),
		Position = UDim2.fromScale(if anchorX == 0 then 0.012 else 0.988, 0.42),
		Size = UDim2.fromScale(0.08, 0.56),
		_max = Vector2.new(86, 390),
	}, screen)
	Kit.list(frame, Enum.FillDirection.Vertical, UDim.new(0.025, 0))
	return frame
end

function Hud.init(gui: ScreenGui, overlayGui: ScreenGui, callbacks: Handlers)
	screen = gui
	overlay = overlayGui
	handlers = callbacks

	-- Top bar ------------------------------------------------------------------------------
	topBar = Kit.box({
		Name = "TopBar",
		AnchorPoint = Vector2.new(0.5, 0),
		Position = UDim2.fromScale(0.5, 0.012),
		Size = UDim2.fromScale(0.6, 0.1),
		_max = Vector2.new(620, 52),
		_min = Vector2.new(0, 30),
	}, screen)
	Kit.list(topBar, Enum.FillDirection.Horizontal, UDim.new(0.015, 0))
	coinPill, coinLabel = pill(1, "Icon_Coin", "C", C.Accent)
	bestPill, bestLabel = pill(2, "Icon_Best", "B", C.Blue)
	multPill, multLabel = pill(3, "Icon_Multiplier", "x", C.Purple)
	megaPill, megaLabel = pill(4, "Icon_MegaLaunch", "M", C.Danger)
	multPill.Size = UDim2.fromScale(0.2, 1)
	megaPill.Size = UDim2.fromScale(0.16, 1)

	-- Next-upgrade progress bar (the "minutes" goal: always shows what is being saved for) ----
	progressBar = Kit.frame({
		Name = "NextUpgrade",
		AnchorPoint = Vector2.new(0.5, 0),
		Position = UDim2.fromScale(0.5, 0.122),
		Size = UDim2.fromScale(0.34, 0.05),
		BackgroundColor3 = C.Panel,
		BackgroundTransparency = 0.15,
		Visible = false,
		ClipsDescendants = true,
		_corner = Theme.Radius.Pill,
		_stroke = C.PanelStroke,
		_strokeWidth = 1.5,
		_max = Vector2.new(360, 26),
		_min = Vector2.new(0, 16),
	}, screen)
	progressFill = Kit.frame({
		Size = UDim2.fromScale(0, 1),
		BackgroundColor3 = C.PrimaryDark,
		_corner = Theme.Radius.Pill,
	}, progressBar)
	progressLabel = Kit.label({
		Position = UDim2.fromScale(0.04, 0.08),
		Size = UDim2.fromScale(0.92, 0.84),
		ZIndex = 2,
		_maxText = 16,
	}, progressBar)

	-- Event banner -------------------------------------------------------------------------
	banner = Kit.frame({
		Name = "EventBanner",
		AnchorPoint = Vector2.new(0.5, 0),
		Position = UDim2.fromScale(0.5, 0.185),
		Size = UDim2.fromScale(0.36, 0.065),
		BackgroundColor3 = C.Accent,
		Visible = false,
		_corner = Theme.Radius.Pill,
		_max = Vector2.new(380, 36),
		_min = Vector2.new(0, 22),
	}, screen)
	bannerLabel = Kit.label({
		Size = UDim2.fromScale(0.92, 0.8),
		Position = UDim2.fromScale(0.04, 0.1),
		Font = Theme.Fonts.Title,
		TextColor3 = Color3.fromRGB(60, 40, 0),
		_maxText = 22,
	}, banner)

	-- Live distance during a jump ------------------------------------------------------------
	liveLabel = Kit.label({
		Name = "LiveDistance",
		AnchorPoint = Vector2.new(0.5, 0),
		Position = UDim2.fromScale(0.5, 0.14),
		Size = UDim2.fromScale(0.4, 0.11),
		Font = Theme.Fonts.Title,
		Visible = false,
		_maxText = 64,
	}, screen)
	Kit.new("UIStroke", { Thickness = 3, Color = Color3.fromRGB(20, 40, 90) }, nil, liveLabel)

	loadingLabel = Kit.label({
		Name = "Loading",
		AnchorPoint = Vector2.new(0.5, 0.5),
		Position = UDim2.fromScale(0.5, 0.8),
		Size = UDim2.fromScale(0.5, 0.06),
		TextColor3 = C.TextDim,
		Text = "Loading...",
		_maxText = 24,
	}, screen)

	-- Side columns ---------------------------------------------------------------------------
	leftColumn = column(0)
	rightColumn = column(1)
	local function opener(name: string): () -> ()
		return function()
			handlers.onOpen(name)
		end
	end
	sideButton(leftColumn, 1, "Shop", "Icon_Shop", "S", "SHOP", C.Blue, opener("Shop"))
	sideButton(leftColumn, 2, "Rebirth", "Icon_Rebirth", "R", "REBIRTH", C.Purple, opener("Rebirth"))
	local rewards = sideButton(leftColumn, 3, "Rewards", "Icon_Daily", "D", "REWARDS", C.Accent, opener("Rewards"))
	local goals = sideButton(leftColumn, 4, "Goals", "Icon_Goals", "G", "GOALS", C.Primary, opener("Goals"))
	sideButton(rightColumn, 1, "Index", "Icon_Index", "?", "INDEX", C.Card, opener("Index"))
	sideButton(rightColumn, 2, "Leaders", "Icon_Leaderboard", "1", "TOP", C.Card, opener("Leaders"))
	sideButton(rightColumn, 3, "Settings", "Icon_Settings", "*", "SETTINGS", C.Card, opener("Settings"))
	sideButton(rightColumn, 4, "Admin", "Icon_Admin", "A", "ADMIN", C.Danger, opener("Admin"))

	rewardBadge = Kit.frame({
		AnchorPoint = Vector2.new(1, 0),
		Position = UDim2.fromScale(1.02, -0.02),
		Size = UDim2.fromScale(0.3, 0.3),
		BackgroundColor3 = C.Danger,
		Visible = false,
		_corner = Theme.Radius.Pill,
		_stroke = Color3.new(1, 1, 1),
		_aspect = 1,
	}, rewards)

	goalsBadge = Kit.frame({
		AnchorPoint = Vector2.new(1, 0),
		Position = UDim2.fromScale(1.02, -0.02),
		Size = UDim2.fromScale(0.3, 0.3),
		BackgroundColor3 = C.Danger,
		Visible = false,
		_corner = Theme.Radius.Pill,
		_stroke = Color3.new(1, 1, 1),
		_aspect = 1,
	}, goals)

	-- BOOST (mid-air, once the mechanic is unlocked) -------------------------------------------
	boostButton = Kit.button({
		Name = "Boost",
		AnchorPoint = Vector2.new(0.5, 1),
		Position = UDim2.fromScale(0.5, 0.955),
		Size = UDim2.fromScale(0.24, 0.16),
		BackgroundColor3 = C.Accent,
		Text = "BOOST",
		TextColor3 = Color3.fromRGB(60, 40, 0),
		Visible = false,
		_aspect = 2.7,
		_corner = Theme.Radius.Large,
		_stroke = Color3.new(1, 1, 1),
		_strokeWidth = 3,
		_max = Vector2.new(300, 110),
		_maxText = 50,
		_onClick = function()
			handlers.onBoost()
		end,
	}, screen)

	-- Course pill: which course JUMP will use; opens the course selector ----------------------
	courseButton = Kit.button({
		Name = "Course",
		AnchorPoint = Vector2.new(0.5, 1),
		Position = UDim2.fromScale(0.5, 0.75),
		Size = UDim2.fromScale(0.3, 0.06),
		BackgroundColor3 = C.Panel,
		Visible = false,
		_corner = Theme.Radius.Pill,
		_stroke = C.PanelStroke,
		_strokeWidth = 2,
		_max = Vector2.new(360, 38),
		_min = Vector2.new(0, 24),
		_maxText = 20,
		_onClick = function()
			handlers.onOpen("Courses")
		end,
	}, screen)

	-- JUMP -----------------------------------------------------------------------------------
	jumpButton = Kit.button({
		Name = "Jump",
		AnchorPoint = Vector2.new(0.5, 1),
		Position = UDim2.fromScale(0.5, 0.955),
		Size = UDim2.fromScale(0.3, 0.19),
		BackgroundColor3 = C.Primary,
		Text = "JUMP",
		Visible = false,
		_aspect = 2.7,
		_corner = Theme.Radius.Large,
		_stroke = Color3.new(1, 1, 1),
		_strokeWidth = 3,
		_max = Vector2.new(380, 140),
		_maxText = 64,
		_onClick = function()
			handlers.onJump()
		end,
	}, screen)
	local jumpStroke = jumpButton:FindFirstChildOfClass("UIStroke")
	if jumpStroke then
		jumpStroke.Transparency = 0
	end
	if Assets.has("Button_Jump") then
		jumpButton.BackgroundTransparency = 1
		jumpButton.Text = ""
		Kit.new("ImageLabel", {
			Size = UDim2.fromScale(1, 1),
			BackgroundTransparency = 1,
			Image = Assets.url("Button_Jump"),
			ScaleType = Enum.ScaleType.Fit,
		}, nil, jumpButton)
	end
	Theme.pulse(jumpButton, 0.05)
	jumpHint = Kit.label({
		AnchorPoint = Vector2.new(0.5, 0),
		Position = UDim2.fromScale(0.5, 0.96),
		Size = UDim2.fromScale(0.2, 0.035),
		TextColor3 = C.TextDim,
		Visible = false,
		_maxText = 16,
	}, screen)
	-- Bouncing arrow above JUMP for a player's very first jump (no words needed).
	jumpArrow = Kit.label({
		AnchorPoint = Vector2.new(0.5, 1),
		Position = UDim2.fromScale(0.5, 0.66),
		Size = UDim2.fromScale(0.1, 0.12),
		Font = Theme.Fonts.Title,
		TextColor3 = C.Accent,
		Text = utf8.char(0x25BC),
		Visible = false,
		_maxText = 70,
	}, screen)
	Kit.new("UIStroke", { Thickness = 3, Color = Color3.fromRGB(60, 40, 0) }, nil, jumpArrow)
	Theme.tween(
		jumpArrow,
		TweenInfo.new(0.45, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut, -1, true),
		{ Position = UDim2.fromScale(0.5, 0.69) }
	)
	-- Arrow pointing at the shop button the first time an upgrade is affordable.
	shopArrow = Kit.label({
		AnchorPoint = Vector2.new(0, 0.5),
		Position = UDim2.fromScale(0.1, 0.2),
		Size = UDim2.fromScale(0.07, 0.1),
		Font = Theme.Fonts.Title,
		TextColor3 = C.Accent,
		Text = utf8.char(0x25C0),
		Visible = false,
		_maxText = 60,
	}, screen)
	Kit.new("UIStroke", { Thickness = 3, Color = Color3.fromRGB(60, 40, 0) }, nil, shopArrow)

	-- Toasts ---------------------------------------------------------------------------------
	toastHolder = Kit.box({
		Name = "Toasts",
		AnchorPoint = Vector2.new(0.5, 0),
		Position = UDim2.fromScale(0.5, 0.27),
		Size = UDim2.fromScale(0.5, 0.3),
	}, overlay)
	Kit.list(toastHolder, Enum.FillDirection.Vertical, UDim.new(0.03, 0), {
		VerticalAlignment = Enum.VerticalAlignment.Top,
	})

	State.changed:connect(function()
		Hud.refresh()
	end)
	State.phaseChanged:connect(function()
		Hud.refresh()
	end)
	State.eventChanged:connect(function()
		Hud.refresh()
	end)
	State.boostChanged:connect(function()
		Hud.refresh()
	end)
	UserInputService.LastInputTypeChanged:Connect(function()
		Hud.refresh()
	end)

	-- Once a second: event countdown, reward badge, keep the shop arrow glued to its button.
	task.spawn(function()
		while true do
			task.wait(1)
			Hud.refresh()
		end
	end)
end

local function setCoins(target: number)
	coinAnimId += 1
	local id = coinAnimId
	local from = shownCoins
	if math.abs(target - from) < 1 then
		shownCoins = target
		coinLabel.Text = Format.short(target)
		return
	end
	task.spawn(function()
		local start = os.clock()
		while coinAnimId == id do
			local alpha = math.min((os.clock() - start) / 0.6, 1)
			shownCoins = from + (target - from) * alpha
			coinLabel.Text = Format.short(shownCoins)
			if alpha >= 1 then
				break
			end
			task.wait()
		end
	end)
end

local function rewardsReady(data: Types.PublicState): boolean
	if data.daily.canClaim then
		return true
	end
	local elapsed = workspace:GetServerTimeNow() - data.playtime.joinedAt
	for index, milestone in Config.Playtime do
		if elapsed >= milestone.minutes * 60 and not data.playtime.claimed[tostring(index)] then
			return true
		end
	end
	return false
end

local function goalsReady(data: Types.PublicState): boolean
	for _, quest in data.quests do
		if quest.progress >= quest.target and not quest.claimed then
			return true
		end
	end
	for index, tier in Config.Weekly do
		local target = tier.distance * math.max(1, data.weekly.scale)
		if data.weekly.distance >= target and not data.weekly.claimed[tostring(index)] then
			return true
		end
	end
	return false
end

-- What the player is currently saving for: the cheapest upgrade, or the rebirth once every
-- upgrade is at its cap. There is always one of the two, so there is never an empty wall.
local function refreshProgress(data: Types.PublicState, visible: boolean)
	local id, cost = Formulas.cheapestUpgrade(data.upgrades, data.tier)
	local title: string
	if id then
		title = Config.Upgrades[id].name
	elseif Formulas.canRebirth(data.rebirths) then
		title = "REBIRTH"
		cost = Formulas.rebirthCost(data.rebirths)
	else
		progressBar.Visible = false
		return
	end
	progressBar.Visible = visible
	local alpha = math.clamp(data.coins / math.max(cost, 1), 0, 1)
	progressFill.Size = UDim2.fromScale(alpha, 1)
	progressFill.BackgroundColor3 = if alpha >= 1 then C.Primary else C.PrimaryDark
	progressLabel.Text = if alpha >= 1
		then title .. " READY!"
		else string.format("%s  %s / %s", title, Format.short(data.coins), Format.short(cost))
end

function Hud.refresh()
	local data = State.data
	if not data then
		return
	end
	local phase = State.phase
	local inLobby = phase == "Lobby"
	local betweenRounds = phase == "Lobby" or phase == "Results"
	local ui = data.ui

	loadingLabel.Visible = false
	coinPill.Visible = true
	setCoins(data.coins)
	bestPill.Visible = data.jumps >= 1
	bestLabel.Text = Format.distance(data.best)
	multPill.Visible = ui.extras or data.rebirths > 0
	multLabel.Text = Format.multiplier(data.multiplier)
	megaPill.Visible = data.megaLaunches > 0
	megaLabel.Text = tostring(data.megaLaunches)

	-- Side buttons: only between rounds, and only the ones this player has unlocked.
	leftColumn.Visible = betweenRounds
	rightColumn.Visible = betweenRounds
	sideButtons.Shop.Visible = ui.shop
	sideButtons.Rebirth.Visible = ui.rebirth
	sideButtons.Rewards.Visible = ui.extras
	sideButtons.Goals.Visible = ui.extras
	sideButtons.Index.Visible = ui.extras
	sideButtons.Leaders.Visible = ui.extras
	sideButtons.Settings.Visible = ui.extras
	sideButtons.Admin.Visible = ui.extras and data.isAdmin
	rewardBadge.Visible = ui.extras and rewardsReady(data)
	goalsBadge.Visible = ui.extras and goalsReady(data)
	-- The bar appears with the first landing (the "next goal" reveal), never before it.
	refreshProgress(data, betweenRounds and data.jumps >= 1)
	boostButton.Visible = phase == "Flight" and State.boostReady

	jumpButton.Visible = inLobby
	-- The course pill appears once there is a choice to make (or the full HUD is unlocked).
	local hasChoice = false
	for index in Config.Mountains do
		if index ~= 1 and Formulas.courseUnlocked(index, data.best, data.rebirths) then
			hasChoice = true
			break
		end
	end
	local mountain = Config.Mountains[data.course]
	courseButton.Visible = inLobby and (hasChoice or ui.extras) and mountain ~= nil
	if mountain then
		courseButton.Text = mountain.name .. "  -  change course"
		courseButton.BackgroundColor3 = mountain.accent:Lerp(C.Panel, 0.45)
	end
	if inLobby and not jumpWasVisible then
		Theme.pulse(jumpButton, 0.05) -- a press animation cancels the pulse; restart it
	end
	jumpWasVisible = inLobby
	if inLobby and not objectiveReported then
		objectiveReported = true
		Api.fire("UiEvent", "ObjectiveVisible") -- funnel step 04
	end
	jumpArrow.Visible = inLobby and data.jumps == 0
	local inputType = UserInputService:GetLastInputType()
	local hint = ""
	if inputType == Enum.UserInputType.Gamepad1 then
		hint = "(X)"
	elseif inputType == Enum.UserInputType.Keyboard or inputType.Name:find("Mouse") then
		hint = "[E]"
	end
	jumpHint.Text = hint
	jumpHint.Visible = inLobby and hint ~= "" and not UserInputService.TouchEnabled

	local shop = sideButtons.Shop
	shopArrow.Visible = betweenRounds and ui.shopArrow and shop.Visible
	if shopArrow.Visible then
		local x = shop.AbsolutePosition.X + shop.AbsoluteSize.X + 6
		local y = shop.AbsolutePosition.Y + shop.AbsoluteSize.Y / 2
		shopArrow.Position = UDim2.fromOffset(x, y)
	end

	-- Event banner (never during onboarding).
	local event = State.event
	local remaining = if event then event.endsAt - workspace:GetServerTimeNow() else 0
	banner.Visible = event ~= nil and remaining > 0 and ui.extras
	if event and remaining > 0 then
		bannerLabel.Text =
			string.format("%s COINS EVENT  %s", Format.multiplier(event.multiplier), Format.clock(remaining))
	end
end

-- Big distance readout while flying. Pass nil to hide it.
function Hud.setLiveDistance(distance: number?)
	if distance then
		liveLabel.Visible = true
		liveLabel.Text = Format.distance(distance)
	else
		liveLabel.Visible = false
	end
end

function Hud.toast(text: string, kind: string?)
	local color = if kind == "good" then C.PrimaryDark elseif kind == "bad" then C.Danger else C.PanelLight
	local toast = Kit.frame({
		Size = UDim2.fromScale(0.9, 0.2),
		BackgroundColor3 = color,
		_corner = Theme.Radius.Pill,
		_stroke = Color3.new(1, 1, 1),
		_strokeWidth = 1.5,
		_max = Vector2.new(460, 44),
	}, toastHolder)
	local label = Kit.label({
		Size = UDim2.fromScale(0.92, 0.7),
		Position = UDim2.fromScale(0.04, 0.15),
		Text = text,
		_maxText = 22,
	}, toast)
	Theme.popIn(toast)
	if kind == "bad" then
		SoundController.play("Sfx_Error", 0.5)
	end
	task.delay(2.6, function()
		Theme.tween(toast, Theme.Tweens.Normal, { BackgroundTransparency = 1 })
		Theme.tween(label, Theme.Tweens.Normal, { TextTransparency = 1 })
		task.wait(0.3)
		toast:Destroy()
	end)
end

-- Coins fly from the middle of the screen into the coin counter.
function Hud.coinBurst(amount: number)
	if amount <= 0 then
		return
	end
	local target = coinPill.AbsolutePosition + coinPill.AbsoluteSize / 2
	local origin = overlay.AbsoluteSize / 2
	local count = math.clamp(math.floor(math.log10(amount + 1) * 4), 5, 14)
	for i = 1, count do
		local coin = Kit.icon("Icon_Coin", "C", C.Accent, {
			AnchorPoint = Vector2.new(0.5, 0.5),
			Position = UDim2.fromOffset(origin.X + math.random(-90, 90), origin.Y + math.random(-60, 60)),
			Size = UDim2.fromOffset(26, 26),
		}, overlay)
		task.delay(0.05 * i, function()
			Theme.tween(
				coin,
				TweenInfo.new(0.5, Enum.EasingStyle.Quad, Enum.EasingDirection.In),
				{ Position = UDim2.fromOffset(target.X, target.Y), Size = UDim2.fromOffset(14, 14) }
			)
			task.wait(0.52)
			coin:Destroy()
			if i % 3 == 1 then
				SoundController.play("Sfx_Coin", 0.4, 1 + i * 0.03)
				Theme.bump(coinPill)
			end
		end)
	end
	-- Floating "+123" number.
	local popup = Kit.label({
		AnchorPoint = Vector2.new(0.5, 0.5),
		Position = UDim2.fromOffset(origin.X, origin.Y - 40),
		Size = UDim2.fromOffset(260, 46),
		Font = Theme.Fonts.Title,
		TextColor3 = C.Accent,
		Text = "+" .. Format.short(amount),
		_maxText = 44,
	}, overlay)
	Kit.new("UIStroke", { Thickness = 3, Color = Color3.fromRGB(70, 45, 0) }, nil, popup)
	Theme.tween(popup, Theme.Tweens.Slow, { Position = UDim2.fromOffset(origin.X, origin.Y - 130) })
	task.delay(0.9, function()
		Theme.tween(popup, Theme.Tweens.Normal, { TextTransparency = 1 })
		task.wait(0.3)
		popup:Destroy()
	end)
end

-- Confetti for a new best. A few dozen tiny frames, gone in under two seconds.
function Hud.celebrate()
	local size = overlay.AbsoluteSize
	local palette = { C.Accent, C.Primary, C.Blue, C.Purple, C.Danger, Color3.new(1, 1, 1) }
	for _ = 1, 36 do
		local piece = Kit.frame({
			AnchorPoint = Vector2.new(0.5, 0.5),
			Position = UDim2.fromOffset(math.random(0, math.floor(size.X)), -20),
			Size = UDim2.fromOffset(math.random(8, 14), math.random(10, 18)),
			BackgroundColor3 = palette[math.random(1, #palette)],
			Rotation = math.random(0, 360),
			_corner = 0.2,
		}, overlay)
		local duration = 1.1 + math.random() * 0.7
		Theme.tween(piece, TweenInfo.new(duration, Enum.EasingStyle.Quad, Enum.EasingDirection.In), {
			Position = UDim2.fromOffset(piece.Position.X.Offset + math.random(-120, 120), size.Y + 40),
			Rotation = piece.Rotation + math.random(-360, 360),
		})
		task.delay(duration + 0.1, function()
			piece:Destroy()
		end)
	end
	SoundController.play("Sfx_NewBest", 0.7)
end

return Hud
