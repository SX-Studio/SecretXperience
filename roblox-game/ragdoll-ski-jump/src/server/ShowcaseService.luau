--!strict
--[[
	ShowcaseService: the things a player owns that everyone else in the server can see.

	  * A personal record flag on the slope of the player's current mountain, at their best
	    distance, with their name on it. Built by the server, so it replicates to everyone.
	    It stays for as long as the player is in the server and moves when they beat it.
	  * A title above the head (highest entry of Config.Titles the player has earned).

	The sled paint and trail (also visible to others) are applied in Sled.create.
	Everything here is cosmetic and optional: if it fails the jump loop is unaffected.
]]

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Format = require(ReplicatedStorage.Shared.Format)
local Formulas = require(ReplicatedStorage.Shared.Formulas)
local RampPath = require(ReplicatedStorage.Shared.RampPath)
local Types = require(ReplicatedStorage.Shared.Types)

local DataService = require(script.Parent.DataService)
local PlayerState = require(script.Parent.PlayerState)

local ShowcaseService = {}

local FLAG_COLORS = {
	Color3.fromRGB(255, 95, 95),
	Color3.fromRGB(80, 170, 255),
	Color3.fromRGB(120, 220, 110),
	Color3.fromRGB(255, 170, 60),
	Color3.fromRGB(200, 120, 255),
	Color3.fromRGB(70, 220, 210),
}

local flagFolder: Instance = workspace
-- Last values shown per player, so nothing is rebuilt unless it changed.
local shown: { [Player]: { best: number, tier: number, title: number } } = {}

local function flagLabel(parent: Instance, face: Enum.NormalId, text: string)
	local gui = Instance.new("SurfaceGui")
	gui.Face = face
	gui.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	gui.PixelsPerStud = 14
	gui.LightInfluence = 0
	gui.MaxDistance = 600
	local label = Instance.new("TextLabel")
	label.Size = UDim2.fromScale(1, 1)
	label.BackgroundTransparency = 1
	label.Font = Enum.Font.FredokaOne
	label.TextScaled = true
	label.TextColor3 = Color3.new(1, 1, 1)
	label.TextStrokeTransparency = 0.4
	label.Text = text
	label.Parent = gui
	gui.Parent = parent
end

local function flagName(player: Player): string
	return "PlayerFlag_" .. tostring(player.UserId)
end

local function removeFlag(player: Player)
	local existing = flagFolder:FindFirstChild(flagName(player))
	if existing then
		existing:Destroy()
	end
end

local function buildFlag(player: Player, best: number, tier: number)
	removeFlag(player)
	if best < 5 then
		return
	end
	local distance = math.min(best, RampPath.slopeLength(tier) - 5)
	-- Flags stand in a few rows along the right-hand edge so several players do not overlap.
	local x = Config.World.SlopeWidth / 2 - 10 - (player.UserId % 5) * 7
	local base = RampPath.slopePoint(tier, distance, x)
	local color = FLAG_COLORS[player.UserId % #FLAG_COLORS + 1]

	local model = Instance.new("Model")
	model.Name = flagName(player)

	local pole = Instance.new("Part")
	pole.Name = "Pole"
	pole.Anchored = true
	pole.CanCollide = false
	pole.CanQuery = false
	pole.CanTouch = false
	pole.CastShadow = false
	pole.Size = Vector3.new(0.5, 13, 0.5)
	pole.Material = Enum.Material.Metal
	pole.Color = Color3.fromRGB(230, 230, 235)
	pole.CFrame = CFrame.new(base + Vector3.new(0, 6.5, 0))
	pole.Parent = model

	local banner = Instance.new("Part")
	banner.Name = "Banner"
	banner.Anchored = true
	banner.CanCollide = false
	banner.CanQuery = false
	banner.CanTouch = false
	banner.CastShadow = false
	banner.Size = Vector3.new(9, 4.5, 0.3)
	banner.Material = Enum.Material.SmoothPlastic
	banner.Color = color
	banner.CFrame = CFrame.new(base + Vector3.new(4.7, 10.5, 0))
	local text = player.DisplayName .. "\n" .. Format.distance(best)
	flagLabel(banner, Enum.NormalId.Front, text)
	flagLabel(banner, Enum.NormalId.Back, text)
	banner.Parent = model

	model.Parent = flagFolder
end

local function applyTitle(player: Player, titleIndex: number)
	local character = player.Character
	local head = character and character:FindFirstChild("Head")
	if not head or not head:IsA("BasePart") then
		return
	end
	local existing = head:FindFirstChild("TitleTag")
	if existing then
		existing:Destroy()
	end
	local title = Config.Titles[titleIndex]
	if not title then
		return
	end
	local gui = Instance.new("BillboardGui")
	gui.Name = "TitleTag"
	gui.Size = UDim2.fromScale(7, 1)
	gui.StudsOffsetWorldSpace = Vector3.new(0, 3.1, 0)
	gui.MaxDistance = 120
	gui.LightInfluence = 0
	local label = Instance.new("TextLabel")
	label.Size = UDim2.fromScale(1, 1)
	label.BackgroundTransparency = 1
	label.Font = Enum.Font.FredokaOne
	label.TextScaled = true
	label.TextColor3 = Color3.fromRGB(255, 215, 90)
	label.TextStrokeTransparency = 0.3
	label.Text = title.name
	label.Parent = gui
	gui.Parent = head
end

local function update(player: Player, data: Types.ProfileData, force: boolean)
	-- The flag stands on the course the player is currently playing.
	local tier = Formulas.activeCourse(data.course, data.best, data.rebirths)
	local title = Formulas.titleIndex(data.best, data.rebirths)
	local last = shown[player]
	if force or not last or last.title ~= title then
		applyTitle(player, title)
	end
	if not last or last.best ~= data.best or last.tier ~= tier then
		buildFlag(player, data.best, tier)
	end
	shown[player] = { best = data.best, tier = tier, title = title }
end

function ShowcaseService.start(folder: Instance)
	flagFolder = folder

	-- Every profile change ends in PlayerState.push, so this keeps flag and title current.
	table.insert(PlayerState.onPush, function(player: Player, data: Types.ProfileData)
		local ok, err = pcall(update, player, data, false)
		if not ok then
			warn("[Showcase] update failed: " .. tostring(err))
		end
	end)

	local function hook(player: Player)
		player.CharacterAdded:Connect(function(character)
			character:WaitForChild("Head", 10)
			local profile = DataService.get(player)
			if profile then
				pcall(update, player, profile.data, true)
			end
		end)
	end
	Players.PlayerAdded:Connect(hook)
	for _, player in Players:GetPlayers() do
		hook(player)
	end
	Players.PlayerRemoving:Connect(function(player)
		shown[player] = nil
		removeFlag(player)
	end)
end

return ShowcaseService
