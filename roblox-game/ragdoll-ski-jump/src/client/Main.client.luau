--!strict
--[[
	Main (client): builds every screen from code, wires remotes to the state store and starts
	the jump controller. If anything in start-up throws, a plain fallback message is shown
	instead of an empty screen.
]]

local ContextActionService = game:GetService("ContextActionService")
local Players = game:GetService("Players")
local SocialService = game:GetService("SocialService")

local player = Players.LocalPlayer

local function showFallback(message: string)
	local gui = Instance.new("ScreenGui")
	gui.Name = "RSJ_Fallback"
	gui.ResetOnSpawn = false
	gui.DisplayOrder = 100
	local label = Instance.new("TextLabel")
	label.AnchorPoint = Vector2.new(0.5, 0.5)
	label.Position = UDim2.fromScale(0.5, 0.5)
	label.Size = UDim2.fromScale(0.7, 0.2)
	label.BackgroundColor3 = Color3.fromRGB(24, 36, 68)
	label.BackgroundTransparency = 0.1
	label.TextColor3 = Color3.new(1, 1, 1)
	label.Font = Enum.Font.GothamBold
	label.TextScaled = true
	label.TextWrapped = true
	label.Text = message
	local limit = Instance.new("UITextSizeConstraint")
	limit.MaxTextSize = 28
	limit.Parent = label
	label.Parent = gui
	gui.Parent = player:WaitForChild("PlayerGui")
	return gui
end

local function init()
	local Ambience = require(script.Parent.Ambience)
	local Api = require(script.Parent.Api)
	local ChatTags = require(script.Parent.ChatTags)
	local JumpController = require(script.Parent.JumpController)
	local SoundController = require(script.Parent.SoundController)
	local State = require(script.Parent.State)
	local AdminPanel = require(script.Parent.UI.AdminPanel)
	local CoursesPanel = require(script.Parent.UI.CoursesPanel)
	local GoalsPanel = require(script.Parent.UI.GoalsPanel)
	local Hints = require(script.Parent.UI.Hints)
	local IndexPanel = require(script.Parent.UI.IndexPanel)
	local Hud = require(script.Parent.UI.Hud)
	local MiscPanels = require(script.Parent.UI.MiscPanels)
	local Panels = require(script.Parent.UI.Panels)
	local RebirthPanel = require(script.Parent.UI.RebirthPanel)
	local ResultsPopup = require(script.Parent.UI.ResultsPopup)
	local RewardsPanel = require(script.Parent.UI.RewardsPanel)
	local ShopPanel = require(script.Parent.UI.ShopPanel)

	local playerGui = player:WaitForChild("PlayerGui")

	-- ResetOnSpawn = false: the HUD survives death, reset and respawn.
	local screen = Instance.new("ScreenGui")
	screen.Name = "RSJ"
	screen.ResetOnSpawn = false
	screen.IgnoreGuiInset = false
	screen.ZIndexBehavior = Enum.ZIndexBehavior.Sibling
	screen.DisplayOrder = 5
	screen.Parent = playerGui

	local overlay = Instance.new("ScreenGui")
	overlay.Name = "RSJ_Overlay"
	overlay.ResetOnSpawn = false
	overlay.IgnoreGuiInset = false
	overlay.ZIndexBehavior = Enum.ZIndexBehavior.Sibling
	overlay.DisplayOrder = 6
	overlay.Parent = playerGui

	local lastJumpRequest = 0
	local function requestJump()
		local now = os.clock()
		if now - lastJumpRequest < 0.6 or not State.data then
			return
		end
		if State.phase ~= "Lobby" and State.phase ~= "Results" then
			return
		end
		lastJumpRequest = now
		Panels.close()
		Api.fire("RequestJump")
	end

	local function openPanel(name: string)
		-- Menus (and therefore purchase prompts) are only reachable between rounds.
		if State.phase == "Lobby" or State.phase == "Results" then
			Panels.toggle(name)
		end
	end

	local function invite()
		task.spawn(function()
			Api.fire("UiEvent", "InvitePromptShown")
			local ok, canSend = pcall(function()
				return SocialService:CanSendGameInviteAsync(player)
			end)
			if ok and canSend then
				pcall(function()
					SocialService:PromptGameInvite(player)
				end)
			else
				Hud.toast("Invites are not available right now", "bad")
			end
		end)
	end

	SoundController.start()
	ChatTags.start()
	Panels.init(screen)
	Hud.init(screen, overlay, {
		onJump = requestJump,
		onOpen = openPanel,
		onInvite = invite,
		onBoost = JumpController.useBoost,
	})
	ShopPanel.build()
	RebirthPanel.build()
	RewardsPanel.build()
	GoalsPanel.build()
	IndexPanel.build()
	CoursesPanel.build()
	Hints.build(screen, JumpController.setTouchLean)
	Ambience.start()
	MiscPanels.build({ onInvite = invite, onOpen = openPanel })
	AdminPanel.build()
	ResultsPopup.build(screen, {
		onJumpAgain = requestJump,
		onShop = function()
			openPanel("Shop")
		end,
		onLobby = function()
			ResultsPopup.hide()
			Api.fire("ReturnToLobby")
		end,
	})

	JumpController.onResult = function(result)
		Panels.close()
		ResultsPopup.show(result)
		Api.fire("UiEvent", "RewardShown")
	end
	JumpController.start(overlay)

	State.phaseChanged:connect(function(phase)
		if phase ~= "Results" then
			ResultsPopup.hide()
		end
		if phase == "InRun" or phase == "Flight" then
			Panels.close()
		end
	end)

	Api.on("StateUpdate", function(data)
		if type(data) == "table" then
			State.set(data)
		end
	end)
	Api.on("EventUpdate", function(event)
		State.setEvent(if type(event) == "table" then event else nil)
	end)
	Api.on("LeaderboardUpdate", function(entries)
		if type(entries) == "table" then
			State.setLeaderboard(entries)
		end
	end)
	Api.on("Toast", function(text, kind)
		if type(text) == "string" then
			Hud.toast(text, if type(kind) == "string" then kind else nil)
		end
	end)
	Api.on("SystemMessage", function(text)
		if type(text) == "string" then
			ChatTags.systemMessage(text)
		end
	end)

	-- Keyboard E and gamepad X trigger the one primary action (jump / jump again; mid-air
	-- they trigger the Air Boost once it is unlocked).
	ContextActionService:BindAction("RSJ_Jump", function(_name: string, inputState: Enum.UserInputState)
		if inputState == Enum.UserInputState.Begin then
			if State.phase == "Flight" then
				JumpController.useBoost()
			else
				requestJump()
			end
		end
		return Enum.ContextActionResult.Pass
	end, false, Enum.KeyCode.E, Enum.KeyCode.ButtonX)

	-- Ask for state, and keep asking if the first request was lost or data is slow.
	task.spawn(function()
		local waited = 0
		local warning: ScreenGui? = nil
		while not State.data do
			Api.fire("ClientReady")
			waited += task.wait(3)
			if waited > 20 and not warning then
				warning = showFallback("Still loading your save data...\nIf this stays here, please rejoin.")
			end
		end
		if warning then
			warning:Destroy()
		end
	end)
end

local ok = xpcall(init, function(err: any)
	warn("[RagdollSkiJump] client start-up failed:\n" .. debug.traceback(tostring(err)))
end)
if not ok then
	showFallback("Ragdoll Ski Jump could not start.\nPlease rejoin the game.")
end
