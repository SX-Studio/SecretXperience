--!strict
-- RewardsPanel: 7-day streak (all seven days previewed; a missed day pauses the streak, it
-- never resets) and session playtime gifts. Never opens by itself.

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Format = require(ReplicatedStorage.Shared.Format)

local Api = require(script.Parent.Parent.Api)
local State = require(script.Parent.Parent.State)
local Hud = require(script.Parent.Hud)
local Kit = require(script.Parent.Kit)
local Panels = require(script.Parent.Panels)
local Theme = require(script.Parent.Theme)

local C = Theme.Colors

local RewardsPanel = {}

local dayTiles: { Frame } = {}
local claimButton: TextButton
local streakLabel: TextLabel
local playtimeButtons: { TextButton } = {}

local function rewardText(extra: any): string
	local parts = {}
	if type(extra) == "table" then
		if type(extra.coins) == "number" and extra.coins > 0 then
			table.insert(parts, "+" .. Format.short(extra.coins) .. " coins")
		end
		if type(extra.megaLaunches) == "number" and extra.megaLaunches > 0 then
			table.insert(parts, "+" .. tostring(extra.megaLaunches) .. " Mega Launch")
		end
	end
	return if #parts > 0 then table.concat(parts, "  ") else "Claimed!"
end

local function claim(action: string, argument: any)
	task.spawn(function()
		local ok, message, extra = Api.request(action, argument)
		if ok then
			Hud.toast(rewardText(extra), "good")
			if type(extra) == "table" and type(extra.coins) == "number" then
				Hud.coinBurst(extra.coins)
			end
		elseif message then
			Hud.toast(message, "bad")
		end
	end)
end

local function refresh()
	local data = State.data
	if not data then
		return
	end
	local nextDay = data.daily.nextDay
	for index, tile in dayTiles do
		local claimed = if data.daily.canClaim then index < nextDay else index <= data.daily.streak
		tile.BackgroundColor3 = if claimed
			then C.PrimaryDark
			elseif index == nextDay and data.daily.canClaim then C.Accent
			else C.Card
	end
	streakLabel.Text = if data.daily.canClaim
		then "Day " .. tostring(nextDay) .. " is ready"
		else "Next: day " .. tostring(nextDay) .. ". Your streak never resets."
	Kit.setEnabled(claimButton, data.daily.canClaim, C.Primary)

	local elapsed = workspace:GetServerTimeNow() - data.playtime.joinedAt
	for index, button in playtimeButtons do
		local milestone = Config.Playtime[index]
		local remaining = milestone.minutes * 60 - elapsed
		if data.playtime.claimed[tostring(index)] then
			button.Text = "DONE"
			Kit.setEnabled(button, false)
		elseif remaining <= 0 then
			button.Text = "CLAIM"
			Kit.setEnabled(button, true, C.Primary)
		else
			button.Text = Format.clock(remaining)
			Kit.setEnabled(button, false)
		end
	end
end

function RewardsPanel.build()
	local body = Panels.create("Rewards", "REWARDS")

	Kit.label({
		Size = UDim2.fromScale(1, 0.08),
		Text = "DAILY STREAK",
		TextColor3 = C.TextDim,
		_maxText = 18,
	}, body)
	local days = Kit.box({ Position = UDim2.fromScale(0, 0.09), Size = UDim2.fromScale(1, 0.27) }, body)
	Kit.list(days, Enum.FillDirection.Horizontal, UDim.new(0.012, 0))
	for index, reward in Config.Daily do
		local tile = Kit.frame({
			LayoutOrder = index,
			Size = UDim2.fromScale(0.13, 1),
			BackgroundColor3 = C.Card,
			_corner = 0.14,
		}, days)
		Kit.label({
			Position = UDim2.fromScale(0.05, 0.06),
			Size = UDim2.fromScale(0.9, 0.3),
			Font = Theme.Fonts.Title,
			Text = "DAY " .. tostring(index),
			_maxText = 18,
		}, tile)
		Kit.label({
			Position = UDim2.fromScale(0.05, 0.4),
			Size = UDim2.fromScale(0.9, 0.3),
			Text = "x" .. tostring(reward.factor),
			TextColor3 = C.Accent,
			_maxText = 22,
		}, tile)
		Kit.label({
			Position = UDim2.fromScale(0.05, 0.72),
			Size = UDim2.fromScale(0.9, 0.2),
			Font = Theme.Fonts.Light,
			Text = if reward.megaLaunches > 0 then "+" .. tostring(reward.megaLaunches) .. " Mega" else "coins",
			TextColor3 = C.TextDim,
			_maxText = 13,
		}, tile)
		dayTiles[index] = tile
	end
	streakLabel = Kit.label({
		Position = UDim2.fromScale(0.02, 0.39),
		Size = UDim2.fromScale(0.56, 0.13),
		TextXAlignment = Enum.TextXAlignment.Left,
		_maxText = 22,
	}, body)
	claimButton = Kit.button({
		Position = UDim2.fromScale(0.62, 0.385),
		Size = UDim2.fromScale(0.36, 0.14),
		BackgroundColor3 = C.Primary,
		Text = "CLAIM",
		_onClick = function()
			claim("ClaimDaily", nil)
		end,
	}, body)

	Kit.label({
		Position = UDim2.fromScale(0, 0.57),
		Size = UDim2.fromScale(1, 0.08),
		Text = "PLAYTIME GIFTS (this session)",
		TextColor3 = C.TextDim,
		_maxText = 18,
	}, body)
	local gifts = Kit.box({ Position = UDim2.fromScale(0, 0.66), Size = UDim2.fromScale(1, 0.32) }, body)
	Kit.list(gifts, Enum.FillDirection.Horizontal, UDim.new(0.015, 0))
	for index, milestone in Config.Playtime do
		local tile = Kit.frame({
			LayoutOrder = index,
			Size = UDim2.fromScale(0.185, 1),
			BackgroundColor3 = C.Card,
			_corner = 0.12,
		}, gifts)
		Kit.label({
			Position = UDim2.fromScale(0.05, 0.08),
			Size = UDim2.fromScale(0.9, 0.3),
			Font = Theme.Fonts.Title,
			Text = tostring(milestone.minutes) .. " MIN",
			_maxText = 20,
		}, tile)
		playtimeButtons[index] = Kit.button({
			Position = UDim2.fromScale(0.08, 0.48),
			Size = UDim2.fromScale(0.84, 0.42),
			BackgroundColor3 = C.Primary,
			_maxText = 18,
			_onClick = function()
				claim("ClaimPlaytime", index)
			end,
		}, tile)
	end

	Panels.onOpen("Rewards", refresh)
	State.changed:connect(function()
		if Panels.current() == "Rewards" then
			refresh()
		end
	end)
	-- Countdown labels tick while the panel is open.
	task.spawn(function()
		while true do
			task.wait(1)
			if Panels.current() == "Rewards" then
				refresh()
			end
		end
	end)
end

return RewardsPanel
