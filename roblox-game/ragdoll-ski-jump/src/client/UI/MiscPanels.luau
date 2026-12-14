--!strict
-- MiscPanels: the three small panels (Codes, Settings, Leaders). How to play, Codes and
-- Invite are reached from the Settings panel so the HUD keeps only four buttons per side.

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Format = require(ReplicatedStorage.Shared.Format)

local Api = require(script.Parent.Parent.Api)
local State = require(script.Parent.Parent.State)
local Hud = require(script.Parent.Hud)
local Kit = require(script.Parent.Kit)
local Panels = require(script.Parent.Panels)
local Theme = require(script.Parent.Theme)

local C = Theme.Colors

export type Handlers = { onInvite: () -> (), onOpen: (panel: string) -> () }

local MiscPanels = {}

local function buildCodes()
	local body = Panels.create("Codes", "CODES", UDim2.fromScale(0.52, 0.6), Vector2.new(520, 360))
	Kit.label({
		Position = UDim2.fromScale(0.05, 0.04),
		Size = UDim2.fromScale(0.9, 0.14),
		Font = Theme.Fonts.Light,
		TextColor3 = C.TextDim,
		Text = "Enter a code for free rewards",
		_maxText = 20,
	}, body)
	local box = Kit.textBox({
		Position = UDim2.fromScale(0.08, 0.24),
		Size = UDim2.fromScale(0.84, 0.24),
		PlaceholderText = "CODE",
		_maxText = 30,
	}, body)
	local result = Kit.label({
		Position = UDim2.fromScale(0.05, 0.84),
		Size = UDim2.fromScale(0.9, 0.13),
		_maxText = 20,
	}, body)
	local busy = false
	local function redeem()
		if busy or box.Text == "" then
			return
		end
		busy = true
		task.spawn(function()
			local ok, message, extra = Api.request("RedeemCode", string.sub(box.Text, 1, 32))
			if ok then
				local parts = {}
				if type(extra) == "table" then
					if type(extra.coins) == "number" and extra.coins > 0 then
						table.insert(parts, "+" .. Format.short(extra.coins) .. " coins")
						Hud.coinBurst(extra.coins)
					end
					if type(extra.megaLaunches) == "number" and extra.megaLaunches > 0 then
						table.insert(parts, "+" .. tostring(extra.megaLaunches) .. " Mega Launch")
					end
				end
				result.TextColor3 = C.Primary
				result.Text = if #parts > 0 then table.concat(parts, "  ") else "Redeemed!"
				box.Text = ""
			else
				result.TextColor3 = C.Danger
				result.Text = message or "Invalid code"
			end
			busy = false
		end)
	end
	Kit.button({
		AnchorPoint = Vector2.new(0.5, 0),
		Position = UDim2.fromScale(0.5, 0.56),
		Size = UDim2.fromScale(0.5, 0.24),
		BackgroundColor3 = C.Primary,
		Text = "REDEEM",
		_onClick = redeem,
	}, body)
	box.FocusLost:Connect(function(enterPressed: boolean)
		if enterPressed then
			redeem()
		end
	end)
	Panels.onOpen("Codes", function()
		result.Text = ""
	end)
end

local function buildSettings(handlers: Handlers)
	local body = Panels.create("Settings", "SETTINGS", UDim2.fromScale(0.5, 0.7), Vector2.new(480, 430))
	local toggles: { [string]: TextButton } = {}
	local rows = { { "music", "Music" }, { "sfx", "Sound effects" }, { "shake", "Screen shake" } }
	for index, row in rows do
		local key, title = row[1], row[2]
		local y = 0.02 + (index - 1) * 0.235
		local frame = Kit.frame({
			Position = UDim2.fromScale(0.04, y),
			Size = UDim2.fromScale(0.92, 0.2),
			BackgroundColor3 = C.Card,
			_corner = 0.2,
		}, body)
		Kit.label({
			Position = UDim2.fromScale(0.05, 0.2),
			Size = UDim2.fromScale(0.55, 0.6),
			Text = title,
			TextXAlignment = Enum.TextXAlignment.Left,
			_maxText = 24,
		}, frame)
		toggles[key] = Kit.button({
			AnchorPoint = Vector2.new(1, 0.5),
			Position = UDim2.fromScale(0.96, 0.5),
			Size = UDim2.fromScale(0.3, 0.7),
			_onClick = function()
				task.spawn(function()
					Api.request("SetSetting", key, not State.setting(key))
				end)
			end,
		}, frame)
	end
	Kit.button({
		Position = UDim2.fromScale(0.04, 0.75),
		Size = UDim2.fromScale(0.29, 0.22),
		BackgroundColor3 = C.Purple,
		Text = "HOW TO PLAY",
		_maxText = 20,
		_onClick = function()
			handlers.onOpen("HowToPlay")
		end,
	}, body)
	Kit.button({
		Position = UDim2.fromScale(0.355, 0.75),
		Size = UDim2.fromScale(0.29, 0.22),
		BackgroundColor3 = C.Blue,
		Text = "ENTER CODE",
		_maxText = 20,
		_onClick = function()
			handlers.onOpen("Codes")
		end,
	}, body)
	Kit.button({
		Position = UDim2.fromScale(0.67, 0.75),
		Size = UDim2.fromScale(0.29, 0.22),
		BackgroundColor3 = C.Primary,
		Text = "INVITE",
		_maxText = 20,
		_onClick = function()
			Panels.close()
			handlers.onInvite()
		end,
	}, body)
	local function refresh()
		for key, button in toggles do
			local on = State.setting(key)
			button.Text = if on then "ON" else "OFF"
			button.BackgroundColor3 = if on then C.Primary else C.Disabled
		end
	end
	Panels.onOpen("Settings", refresh)
	State.changed:connect(refresh)
end

local function buildLeaders()
	local body = Panels.create("Leaders", "LONGEST JUMPS", UDim2.fromScale(0.56, 0.8), Vector2.new(560, 540))
	local list = Kit.scroll({ Size = UDim2.fromScale(1, 1) }, body)
	Kit.list(list, Enum.FillDirection.Vertical, UDim.new(0, 5), {
		VerticalAlignment = Enum.VerticalAlignment.Top,
	})
	local function refresh()
		for _, child in list:GetChildren() do
			if child:IsA("Frame") or child:IsA("TextLabel") then
				child:Destroy()
			end
		end
		if #State.leaderboard == 0 then
			Kit.label({
				Size = UDim2.fromScale(0.97, 1),
				Text = "No records yet. Be the first!",
				TextColor3 = C.TextDim,
				_aspectWidth = 9,
				_maxText = 22,
			}, list)
			return
		end
		for index, entry in State.leaderboard do
			local row = Kit.frame({
				LayoutOrder = index,
				Size = UDim2.fromScale(0.97, 1),
				BackgroundColor3 = if index == 1 then C.Accent:Lerp(C.Card, 0.55) else C.Card,
				_corner = 0.25,
				_aspectWidth = 9,
			}, list)
			Kit.label({
				Position = UDim2.fromScale(0.02, 0.15),
				Size = UDim2.fromScale(0.1, 0.7),
				Font = Theme.Fonts.Title,
				Text = tostring(entry.rank),
				_maxText = 24,
			}, row)
			Kit.label({
				Position = UDim2.fromScale(0.14, 0.15),
				Size = UDim2.fromScale(0.5, 0.7),
				Text = entry.name,
				TextXAlignment = Enum.TextXAlignment.Left,
				_maxText = 22,
			}, row)
			Kit.label({
				Position = UDim2.fromScale(0.64, 0.15),
				Size = UDim2.fromScale(0.34, 0.7),
				Font = Theme.Fonts.Title,
				Text = Format.distance(entry.distance),
				TextColor3 = C.Accent,
				TextXAlignment = Enum.TextXAlignment.Right,
				_maxText = 22,
			}, row)
		end
	end
	Panels.onOpen("Leaders", refresh)
	State.leaderboardChanged:connect(function()
		if Panels.current() == "Leaders" then
			refresh()
		end
	end)
end

function MiscPanels.build(handlers: Handlers)
	buildCodes()
	buildSettings(handlers)
	buildLeaders()
end

return MiscPanels
