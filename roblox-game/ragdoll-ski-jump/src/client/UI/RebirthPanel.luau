--!strict
-- RebirthPanel: what a rebirth costs, what it resets and what it unlocks.

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Format = require(ReplicatedStorage.Shared.Format)
local Formulas = require(ReplicatedStorage.Shared.Formulas)

local Api = require(script.Parent.Parent.Api)
local SoundController = require(script.Parent.Parent.SoundController)
local State = require(script.Parent.Parent.State)
local Store = require(script.Parent.Parent.Store)
local Hud = require(script.Parent.Hud)
local Kit = require(script.Parent.Kit)
local Panels = require(script.Parent.Panels)
local Theme = require(script.Parent.Theme)

local C = Theme.Colors

local RebirthPanel = {}

local headline: TextLabel
local unlock: TextLabel
local progressFill: Frame
local progressText: TextLabel
local rebirthButton: TextButton
local skipButton: TextButton

local function refresh()
	local data = State.data
	if not data then
		return
	end
	local rebirths = data.rebirths
	if not Formulas.canRebirth(rebirths) then
		headline.Text = "Final rebirth reached!"
		unlock.Text = "You stand on top of every summit."
		progressFill.Size = UDim2.fromScale(1, 1)
		progressText.Text = "MAX"
		Kit.setEnabled(rebirthButton, false)
		skipButton.Visible = false
		return
	end
	local cost = Formulas.rebirthCost(rebirths)
	local nextTier = Formulas.mountainTier(rebirths + 1)
	local mountain = Config.Mountains[nextTier]
	headline.Text = string.format(
		"Coins %s  >  %s",
		Format.multiplier(Formulas.rebirthMultiplier(rebirths)),
		Format.multiplier(Formulas.rebirthMultiplier(rebirths + 1))
	)
	if nextTier > data.tier then
		unlock.Text = string.format("Unlocks %s - upgrade cap %d", mountain.name, mountain.levelCap)
	else
		unlock.Text = "Permanent coin multiplier"
	end
	local fraction = math.clamp(data.coins / cost, 0, 1)
	progressFill.Size = UDim2.fromScale(fraction, 1)
	progressText.Text = Format.short(data.coins) .. " / " .. Format.short(cost)
	rebirthButton.Text = "REBIRTH"
	Kit.setEnabled(rebirthButton, data.coins >= cost, C.Purple)
	skipButton.Visible = Store.productAvailable("RebirthSkip") and State.offersAllowed()
end

function RebirthPanel.build()
	local body = Panels.create("Rebirth", "REBIRTH", UDim2.fromScale(0.58, 0.74), Vector2.new(600, 460))

	headline = Kit.label({
		Position = UDim2.fromScale(0.05, 0.02),
		Size = UDim2.fromScale(0.9, 0.16),
		Font = Theme.Fonts.Title,
		TextColor3 = C.Accent,
		_maxText = 34,
	}, body)
	unlock = Kit.label({
		Position = UDim2.fromScale(0.05, 0.2),
		Size = UDim2.fromScale(0.9, 0.11),
		_maxText = 22,
	}, body)
	Kit.label({
		Position = UDim2.fromScale(0.05, 0.33),
		Size = UDim2.fromScale(0.9, 0.09),
		Font = Theme.Fonts.Light,
		TextColor3 = C.TextDim,
		Text = "Resets coins and upgrades. Sleds, boosters and your best distance stay.",
		_maxText = 16,
	}, body)

	local bar = Kit.frame({
		Position = UDim2.fromScale(0.08, 0.47),
		Size = UDim2.fromScale(0.84, 0.13),
		BackgroundColor3 = C.CardDim,
		ClipsDescendants = true,
		_corner = Theme.Radius.Pill,
	}, body)
	progressFill = Kit.frame({
		Size = UDim2.fromScale(0, 1),
		BackgroundColor3 = C.Purple,
		_corner = Theme.Radius.Pill,
	}, bar)
	progressText = Kit.label({ Size = UDim2.fromScale(1, 0.8), Position = UDim2.fromScale(0, 0.1), _maxText = 20 }, bar)

	rebirthButton = Kit.button({
		AnchorPoint = Vector2.new(0.5, 0),
		Position = UDim2.fromScale(0.5, 0.66),
		Size = UDim2.fromScale(0.5, 0.2),
		BackgroundColor3 = C.Purple,
		Text = "REBIRTH",
		_maxText = 34,
		_onClick = function()
			task.spawn(function()
				local ok, message = Api.request("Rebirth")
				if ok then
					SoundController.play("Sfx_NewBest", 0.7)
					Hud.celebrate()
					Hud.toast("Rebirth! A taller mountain awaits.", "good")
					Panels.close()
				elseif message then
					Hud.toast(message, "bad")
				end
			end)
		end,
	}, body)
	skipButton = Kit.button({
		AnchorPoint = Vector2.new(0.5, 0),
		Position = UDim2.fromScale(0.5, 0.88),
		Size = UDim2.fromScale(0.36, 0.1),
		BackgroundColor3 = C.Accent,
		Text = "INSTANT REBIRTH",
		Visible = false,
		_maxText = 16,
		_onClick = function()
			Store.promptProduct("RebirthSkip")
		end,
	}, body)

	Panels.onOpen("Rebirth", refresh)
	State.changed:connect(function()
		if Panels.current() == "Rebirth" then
			refresh()
		end
	end)
end

return RebirthPanel
