--!strict
--[[
	ResultsPopup: appears the instant the server reports a result.

	Reveal order (one thing at a time):
	  0.0 s  distance counts up, coins fly to the counter, NEW BEST confetti when earned
	  2.5 s  the next goal (the target flag just beyond the landing) and the next upgrade
	  5.0 s  the one-time first landing gift, or a jump milestone / newly unlocked mechanic
	"JUMP AGAIN" is the single primary button and is available immediately.
]]

local ReplicatedStorage = game:GetService("ReplicatedStorage")
local UserInputService = game:GetService("UserInputService")

local Config = require(ReplicatedStorage.Shared.Config)
local Format = require(ReplicatedStorage.Shared.Format)
local Formulas = require(ReplicatedStorage.Shared.Formulas)
local Types = require(ReplicatedStorage.Shared.Types)

local SoundController = require(script.Parent.Parent.SoundController)
local State = require(script.Parent.Parent.State)
local Hud = require(script.Parent.Hud)
local Kit = require(script.Parent.Kit)
local Theme = require(script.Parent.Theme)

local C = Theme.Colors

export type Handlers = { onJumpAgain: () -> (), onLobby: () -> (), onShop: () -> () }

local ResultsPopup = {}

local root: GuiObject
local title: TextLabel
local distanceLabel: TextLabel
local coinsLabel: TextLabel
local goalRow: Frame
local goalLabel: TextLabel
local giftRow: Frame
local giftLabel: TextLabel
local shopButton: TextButton
local jumpAgainButton: TextButton
local lobbyButton: TextButton
local showToken = 0

function ResultsPopup.build(screen: ScreenGui, handlers: Handlers)
	root = Kit.panel({
		Name = "Results",
		AnchorPoint = Vector2.new(0.5, 0.5),
		Position = UDim2.fromScale(0.5, 0.535), -- leaves the next-upgrade bar visible above
		Size = UDim2.fromScale(0.5, 0.7),
		Visible = false,
		ZIndex = 10,
		_max = Vector2.new(520, 430),
	}, screen)

	title = Kit.label({
		Position = UDim2.fromScale(0.05, 0.03),
		Size = UDim2.fromScale(0.9, 0.13),
		Font = Theme.Fonts.Title,
		TextColor3 = C.Accent,
		_maxText = 38,
	}, root)
	distanceLabel = Kit.label({
		Position = UDim2.fromScale(0.05, 0.16),
		Size = UDim2.fromScale(0.9, 0.2),
		Font = Theme.Fonts.Title,
		_maxText = 70,
	}, root)
	coinsLabel = Kit.label({
		Position = UDim2.fromScale(0.05, 0.37),
		Size = UDim2.fromScale(0.9, 0.1),
		TextColor3 = C.Accent,
		_maxText = 28,
	}, root)

	goalRow = Kit.frame({
		Position = UDim2.fromScale(0.06, 0.49),
		Size = UDim2.fromScale(0.88, 0.11),
		BackgroundColor3 = C.Card,
		Visible = false,
		_corner = Theme.Radius.Pill,
	}, root)
	goalLabel = Kit.label({
		Position = UDim2.fromScale(0.04, 0.12),
		Size = UDim2.fromScale(0.92, 0.76),
		_maxText = 20,
	}, goalRow)

	giftRow = Kit.frame({
		Position = UDim2.fromScale(0.06, 0.615),
		Size = UDim2.fromScale(0.88, 0.11),
		BackgroundColor3 = C.PrimaryDark,
		Visible = false,
		_corner = Theme.Radius.Pill,
		_stroke = Color3.new(1, 1, 1),
		_strokeWidth = 1.5,
	}, root)
	giftLabel = Kit.label({
		Position = UDim2.fromScale(0.04, 0.12),
		Size = UDim2.fromScale(0.92, 0.76),
		_maxText = 20,
	}, giftRow)

	jumpAgainButton = Kit.button({
		Name = "JumpAgain",
		AnchorPoint = Vector2.new(0.5, 1),
		Position = UDim2.fromScale(0.5, 0.965),
		Size = UDim2.fromScale(0.5, 0.2),
		BackgroundColor3 = C.Primary,
		Text = "JUMP AGAIN",
		_stroke = Color3.new(1, 1, 1),
		_strokeWidth = 2,
		_maxText = 36,
		_onClick = handlers.onJumpAgain,
	}, root)
	shopButton = Kit.button({
		AnchorPoint = Vector2.new(0, 1),
		Position = UDim2.fromScale(0.04, 0.95),
		Size = UDim2.fromScale(0.19, 0.14),
		BackgroundColor3 = C.Blue,
		Text = "UPGRADE",
		Visible = false,
		_maxText = 18,
		_onClick = handlers.onShop,
	}, root)
	lobbyButton = Kit.button({
		AnchorPoint = Vector2.new(1, 1),
		Position = UDim2.fromScale(0.96, 0.95),
		Size = UDim2.fromScale(0.19, 0.14),
		BackgroundColor3 = C.CardDim,
		Text = "LOBBY",
		Visible = false,
		_maxText = 18,
		_onClick = handlers.onLobby,
	}, root)

	State.changed:connect(function(data: Types.PublicState)
		shopButton.Visible = data.ui.shop
		lobbyButton.Visible = data.ui.extras
	end)
end

function ResultsPopup.hide()
	showToken += 1
	if root then
		root.Visible = false
	end
end

function ResultsPopup.isVisible(): boolean
	return root ~= nil and root.Visible
end

function ResultsPopup.show(result: Types.JumpResultPayload)
	showToken += 1
	local token = showToken
	local data = State.data

	goalRow.Visible = false
	giftRow.Visible = false
	-- Device-specific reminder of the one key that matters here.
	local input = UserInputService:GetLastInputType()
	jumpAgainButton.Text = if input.Name:find("Gamepad")
		then "JUMP AGAIN  (X)"
		elseif input == Enum.UserInputType.Keyboard or input.Name:find("Mouse") then "JUMP AGAIN  [E]"
		else "JUMP AGAIN"
	-- Reaching the end of the slope is the best possible outcome, so it gets the top billing.
	if result.finished then
		title.Text = if result.newBest then "MOUNTAIN CLEARED! NEW BEST!" else "MOUNTAIN CLEARED!"
		title.TextColor3 = C.Primary
	elseif result.newBest then
		title.Text = "NEW BEST!"
		title.TextColor3 = C.Accent
	else
		title.Text = "LANDED!"
		title.TextColor3 = C.Text
	end
	distanceLabel.Text = Format.distance(0)
	coinsLabel.Text = if result.finished and result.finishBonus > 0
		then string.format(
			"+%s coins   (summit bonus +%s)",
			Format.short(result.coins),
			Format.short(result.finishBonus)
		)
		else string.format("+%s coins   (%s)", Format.short(result.coins), Format.multiplier(result.multiplier))
	if data then
		shopButton.Visible = data.ui.shop
		lobbyButton.Visible = data.ui.extras
	end
	Theme.popIn(root)

	-- Distance count-up.
	task.spawn(function()
		local start = os.clock()
		local duration = 0.9
		while showToken == token do
			local alpha = math.min((os.clock() - start) / duration, 1)
			local eased = 1 - (1 - alpha) ^ 3
			distanceLabel.Text = Format.distance(result.distance * eased)
			if alpha >= 1 then
				break
			end
			task.wait()
		end
		if showToken == token then
			Theme.bump(distanceLabel)
		end
	end)

	Hud.coinBurst(result.coins)
	if result.newBest or result.finished then
		Hud.celebrate()
		Theme.bump(title)
	else
		SoundController.play("Sfx_Coin", 0.5)
	end

	-- Next goal + next upgrade.
	task.delay(2.5, function()
		if showToken ~= token then
			return
		end
		local text = "Next goal: " .. Format.distance(result.nextGoal)
		local latest = State.data
		if result.finished then
			-- The slope is used up: point at where longer runs happen.
			local mountain = Config.Mountains[result.tier]
			local final = mountain ~= nil and mountain.unlock.rebirths == Config.TierCount - 1
			text = if final
				then "You cleared the final mountain. Legend!"
				elseif latest and latest.ui.rebirth then "Longer runs: REBIRTH to the next mountain!"
				else "End of the mountain! Longer ones unlock with REBIRTH"
		elseif latest and latest.ui.shop then
			local id, cost = Formulas.cheapestUpgrade(latest.upgrades, latest.tier)
			if id and latest.coins >= cost then
				text ..= "   -   " .. Config.Upgrades[id].name .. " ready!"
				Theme.pulse(shopButton, 0.08)
			end
		end
		goalLabel.Text = text
		Theme.popIn(goalRow)
	end)

	-- Bonus row: the one-time gift, a jump milestone, or a newly unlocked mechanic.
	local bonuses: { { text: string, coins: number } } = {}
	if result.gift then
		table.insert(bonuses, {
			text = string.format(
				"FREE GIFT: Ramp Height +%d and %d coins",
				Config.Onboarding.GiftRampLevels,
				Config.Onboarding.GiftCoins
			),
			coins = Config.Onboarding.GiftCoins,
		})
	end
	if result.courseUnlocked then
		table.insert(bonuses, { text = "NEW COURSE: " .. result.courseUnlocked .. "! Pick it above JUMP", coins = 0 })
	end
	if result.airBoostUnlocked then
		table.insert(bonuses, { text = "NEW: AIR BOOST! Tap BOOST while flying", coins = 0 })
	end
	local milestone = result.milestone
	if milestone then
		local text = string.format("%d JUMPS! +%s coins", milestone.jumps, Format.short(milestone.coins))
		if milestone.megaLaunches > 0 then
			text ..= string.format(" +%d Mega Launch", milestone.megaLaunches)
		end
		table.insert(bonuses, { text = text, coins = milestone.coins })
	end
	for index, bonus in bonuses do
		task.delay(if result.gift then 5 else 3.5 + (index - 1) * 2.5, function()
			if showToken ~= token then
				return
			end
			giftLabel.Text = bonus.text
			Theme.popIn(giftRow)
			SoundController.play("Sfx_Upgrade", 0.7)
			Hud.coinBurst(bonus.coins)
		end)
	end
end

return ResultsPopup
