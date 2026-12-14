--!strict
-- AdminPanel: start / stop a timed coin event (this server or every server) and change the
-- remotely tunable values. The server re-checks admin rights for every request.

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)

local Api = require(script.Parent.Parent.Api)
local State = require(script.Parent.Parent.State)
local Hud = require(script.Parent.Hud)
local Kit = require(script.Parent.Kit)
local Panels = require(script.Parent.Panels)
local Theme = require(script.Parent.Theme)

local C = Theme.Colors

local AdminPanel = {}

local function report(ok: boolean, message: string?)
	Hud.toast(message or (if ok then "Done" else "Failed"), if ok then "good" else "bad")
end

function AdminPanel.build()
	local body = Panels.create("Admin", "ADMIN")

	Kit.label({
		Size = UDim2.fromScale(1, 0.08),
		Text = "COIN EVENT  (minutes / multiplier)",
		TextColor3 = C.TextDim,
		_maxText = 18,
	}, body)
	local minutesBox = Kit.textBox({
		Position = UDim2.fromScale(0.02, 0.1),
		Size = UDim2.fromScale(0.22, 0.14),
		Text = "15",
		PlaceholderText = "min",
	}, body)
	local multiplierBox = Kit.textBox({
		Position = UDim2.fromScale(0.27, 0.1),
		Size = UDim2.fromScale(0.22, 0.14),
		Text = tostring(Config.Tunables.EventMultiplier),
		PlaceholderText = "x",
	}, body)

	local function startEvent(global: boolean)
		local minutes = tonumber(minutesBox.Text)
		local multiplier = tonumber(multiplierBox.Text)
		if not minutes or not multiplier then
			report(false, "Enter numbers")
			return
		end
		task.spawn(function()
			report(Api.request("AdminStartEvent", minutes, multiplier, global))
		end)
	end
	Kit.button({
		Position = UDim2.fromScale(0.02, 0.27),
		Size = UDim2.fromScale(0.3, 0.14),
		BackgroundColor3 = C.Primary,
		Text = "START HERE",
		_maxText = 18,
		_onClick = function()
			startEvent(false)
		end,
	}, body)
	Kit.button({
		Position = UDim2.fromScale(0.35, 0.27),
		Size = UDim2.fromScale(0.3, 0.14),
		BackgroundColor3 = C.Accent,
		Text = "START ALL SERVERS",
		_maxText = 18,
		_onClick = function()
			startEvent(true)
		end,
	}, body)
	Kit.button({
		Position = UDim2.fromScale(0.68, 0.27),
		Size = UDim2.fromScale(0.3, 0.14),
		BackgroundColor3 = C.Danger,
		Text = "STOP",
		_maxText = 18,
		_onClick = function()
			task.spawn(function()
				local event = State.event
				report(Api.request("AdminStopEvent", event ~= nil and event.global))
			end)
		end,
	}, body)

	Kit.label({
		Position = UDim2.fromScale(0, 0.48),
		Size = UDim2.fromScale(1, 0.08),
		Text = "TUNABLES  (name / value)",
		TextColor3 = C.TextDim,
		_maxText = 18,
	}, body)
	local keyBox = Kit.textBox({
		Position = UDim2.fromScale(0.02, 0.58),
		Size = UDim2.fromScale(0.46, 0.14),
		Text = "CoinMultiplier",
		PlaceholderText = "name",
	}, body)
	local valueBox = Kit.textBox({
		Position = UDim2.fromScale(0.51, 0.58),
		Size = UDim2.fromScale(0.2, 0.14),
		Text = "1",
		PlaceholderText = "value",
	}, body)
	local current = Kit.label({
		Position = UDim2.fromScale(0.02, 0.76),
		Size = UDim2.fromScale(0.96, 0.2),
		Font = Theme.Fonts.Light,
		TextColor3 = C.TextDim,
		TextWrapped = true,
		_maxText = 15,
	}, body)
	Kit.button({
		Position = UDim2.fromScale(0.74, 0.58),
		Size = UDim2.fromScale(0.24, 0.14),
		BackgroundColor3 = C.Blue,
		Text = "SET (ALL)",
		_maxText = 18,
		_onClick = function()
			local value = tonumber(valueBox.Text)
			if not value then
				report(false, "Enter a number")
				return
			end
			task.spawn(function()
				report(Api.request("AdminSetTunable", keyBox.Text, value, true))
			end)
		end,
	}, body)

	local function refresh()
		local data = State.data
		if not data then
			return
		end
		local parts = {}
		for key, value in data.tunables do
			table.insert(parts, key .. " = " .. tostring(value))
		end
		table.sort(parts)
		current.Text = table.concat(parts, "   ")
	end
	Panels.onOpen("Admin", refresh)
	State.changed:connect(function()
		if Panels.current() == "Admin" then
			refresh()
		end
	end)
end

return AdminPanel
