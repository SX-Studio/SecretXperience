--!strict
--[[
	MonetizationService: ALL Robux handling in one module.

	* Game passes: ownership is read with UserOwnsGamePassAsync on join and cached in Session.
	  PromptGamePassPurchaseFinished applies a pass immediately (good UX) and then VERIFIES it
	  with UserOwnsGamePassAsync; if verification keeps saying "not owned" the pass is revoked.
	* Developer products: exactly one MarketplaceService.ProcessReceipt handler. It is
	  idempotent: every handled PurchaseId is stored in the profile. PurchaseGranted is
	  returned only after the reward is in the profile AND the profile has been saved;
	  otherwise NotProcessedYet is returned and Roblox calls again later.
	* Every id lives in Config.Monetization and defaults to 0. Items with id 0 are skipped
	  here and hidden by the UI. Prices are never stored; the client reads them at run time.
	* No random paid items of any kind.
]]

local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Formulas = require(ReplicatedStorage.Shared.Formulas)

local Analytics = require(script.Parent.Analytics)
local DataService = require(script.Parent.DataService)
local EconomyService = require(script.Parent.EconomyService)
local LiveConfig = require(script.Parent.LiveConfig)
local PlayerState = require(script.Parent.PlayerState)
local Remotes = require(script.Parent.Remotes)
local Session = require(script.Parent.Session)

local MonetizationService = {}

local M = Config.Monetization
local productKeyById: { [number]: string } = {}
local passKeyById: { [number]: string } = {}

local function ownsPass(userId: number, passId: number): (boolean, boolean)
	local ok, owned = pcall(function()
		return MarketplaceService:UserOwnsGamePassAsync(userId, passId)
	end)
	return ok, ok and owned == true
end

-- Reads pass ownership for a joining player (yields).
function MonetizationService.loadPasses(player: Player)
	for key, pass in M.Passes do
		if pass.id ~= 0 then
			local ok, owned = ownsPass(player.UserId, pass.id)
			if ok and player.Parent == Players then
				Session.setPass(player, key, owned)
			end
		end
	end
	if player.Parent == Players then
		PlayerState.push(player)
	end
end

local function onPassPromptFinished(player: Player, passId: number, wasPurchased: boolean)
	local key = passKeyById[passId]
	if not key or not wasPurchased then
		return
	end
	-- Apply right away so the buyer sees the effect...
	Session.setPass(player, key, true)
	PlayerState.push(player)
	Remotes.toast(player, M.Passes[key].name .. " unlocked!", "good")
	Analytics.commerce(player, Config.CommerceEvents.PurchaseCompleted, 1, "pass=" .. key)
	-- ...then verify. Ownership can take a moment to show up, so retry before revoking.
	task.spawn(function()
		for _ = 1, 4 do
			task.wait(5)
			if player.Parent ~= Players then
				return
			end
			local ok, owned = ownsPass(player.UserId, passId)
			if ok and owned then
				return
			end
		end
		local ok, owned = ownsPass(player.UserId, passId)
		if ok and not owned and player.Parent == Players then
			Session.setPass(player, key, false)
			PlayerState.push(player)
		end
	end)
end

-- Applies a product to the profile. Returns false when it could not be applied.
local function grant(player: Player, productKey: string): boolean
	local profile = DataService.get(player)
	local product = M.Products[productKey]
	if not profile or not product then
		return false
	end
	local data = profile.data
	local baseMultiplier = PlayerState.coinMultiplier(player) / LiveConfig.eventMultiplier()
	local scale = LiveConfig.get("CoinPackScale")

	if product.kind == "coins" then
		local coins = Formulas.coinPack(productKey, data.best, baseMultiplier, scale)
		PlayerState.addCoins(player, coins, Enum.AnalyticsEconomyTransactionType.IAP, productKey)
		Remotes.toast(player, "+" .. tostring(coins) .. " coins", "good")
	elseif product.kind == "mega" then
		data.megaLaunches += product.amount or 1
		Remotes.toast(player, product.name .. " added", "good")
	elseif product.kind == "rebirthSkip" then
		local ok = EconomyService.rebirth(player, true)
		if ok then
			Remotes.toast(player, "Instant Rebirth!", "good")
		else
			-- Already at the final rebirth: never take Robux for nothing, pay out coins instead.
			local coins = Formulas.coinPack("CoinsLarge", data.best, baseMultiplier, scale)
			PlayerState.addCoins(player, coins, Enum.AnalyticsEconomyTransactionType.IAP, productKey)
			Remotes.toast(player, "+" .. tostring(coins) .. " coins", "good")
		end
	else
		return false
	end
	return true
end

local function processReceipt(receipt: any): Enum.ProductPurchaseDecision
	local NotYet = Enum.ProductPurchaseDecision.NotProcessedYet
	local player = Players:GetPlayerByUserId(receipt.PlayerId)
	if not player then
		return NotYet -- buyer left; Roblox retries when they next join
	end
	local productKey = productKeyById[receipt.ProductId]
	if not productKey then
		warn("[Monetization] receipt for unknown product " .. tostring(receipt.ProductId))
		return NotYet
	end
	local profile = DataService.waitFor(player, 20)
	if not profile then
		return NotYet
	end

	local data = profile.data
	local purchaseId = tostring(receipt.PurchaseId)
	if not table.find(data.purchases, purchaseId) then
		if not grant(player, productKey) then
			return NotYet
		end
		table.insert(data.purchases, purchaseId)
		while #data.purchases > M.MaxStoredPurchaseIds do
			table.remove(data.purchases, 1)
		end
		data.stats.robuxPurchases += 1
		Analytics.commerce(player, Config.CommerceEvents.PurchaseCompleted, 1, "product=" .. productKey)
		PlayerState.push(player)
	end

	-- The reward and the PurchaseId are in the profile. Only confirm once that is stored;
	-- if the save fails we answer NotProcessedYet and the retry lands in the branch above
	-- as "already granted", so the reward can never be given twice.
	if DataService.save(player, false) then
		return Enum.ProductPurchaseDecision.PurchaseGranted
	end
	return NotYet
end

function MonetizationService.start()
	for key, product in M.Products do
		if product.id ~= 0 then
			productKeyById[product.id] = key
		end
	end
	for key, pass in M.Passes do
		if pass.id ~= 0 then
			passKeyById[pass.id] = key
		end
	end

	MarketplaceService.ProcessReceipt = function(receipt: any): Enum.ProductPurchaseDecision
		local ok, result = pcall(processReceipt, receipt)
		if ok then
			return result
		end
		warn("[Monetization] ProcessReceipt error: " .. tostring(result))
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end

	MarketplaceService.PromptGamePassPurchaseFinished:Connect(onPassPromptFinished)
end

return MonetizationService
