--!strict
-- Store: purchase prompts. A prompt is only ever opened by the player tapping a buy button;
-- nothing in the game opens one on its own, so a dismissed prompt is never shown again unless
-- the player asks for it. Buy buttons exist only between rounds and after onboarding
-- (State.offersAllowed); items whose id is 0 can never be prompted.

local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Api = require(script.Parent.Api)
local State = require(script.Parent.State)

local Store = {}

local player = Players.LocalPlayer

function Store.passAvailable(key: string): boolean
	local pass = Config.Monetization.Passes[key]
	return pass ~= nil and pass.id ~= 0
end

function Store.productAvailable(key: string): boolean
	local product = Config.Monetization.Products[key]
	return product ~= nil and product.id ~= 0
end

function Store.promptPass(key: string)
	if not Store.passAvailable(key) or not State.offersAllowed() then
		return
	end
	Api.fire("UiEvent", "PassPromptShown")
	pcall(function()
		MarketplaceService:PromptGamePassPurchase(player, Config.Monetization.Passes[key].id)
	end)
end

function Store.promptProduct(key: string)
	if not Store.productAvailable(key) or not State.offersAllowed() then
		return
	end
	Api.fire("UiEvent", "ProductPromptShown")
	pcall(function()
		MarketplaceService:PromptProductPurchase(player, Config.Monetization.Products[key].id)
	end)
end

return Store
