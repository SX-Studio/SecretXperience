--!strict
--[[
	Analytics: thin, pcall-wrapped wrapper around AnalyticsService.

	* funnel(): onboarding funnel. Steps are defined in Config.FunnelOrder and are always sent
	  in that order, once per player: a step reached early is remembered in the profile and
	  sent as soon as every earlier step has been sent.
	* source()/sink(): economy events for coins.
	* custom(): everything optional (shop opened, prompts shown, daily claimed, code redeemed).
]]

local AnalyticsService = game:GetService("AnalyticsService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local DataService = require(script.Parent.DataService)

local Analytics = {}

local CURRENCY = "Coins"

local function safe(label: string, fn: () -> ())
	local ok, err = pcall(fn)
	if not ok then
		warn("[Analytics] " .. label .. " failed: " .. tostring(err))
	end
end

-- Marks a funnel step as reached and sends every step that is now in order.
function Analytics.funnel(player: Player, stepName: string)
	local profile = DataService.get(player)
	if not profile or table.find(Config.FunnelOrder, stepName) == nil then
		return
	end
	local data = profile.data
	data.funnel[stepName] = true
	while data.funnelLogged < #Config.FunnelOrder do
		local nextIndex = data.funnelLogged + 1
		local nextName = Config.FunnelOrder[nextIndex]
		if not data.funnel[nextName] then
			break
		end
		data.funnelLogged = nextIndex
		safe("funnel " .. nextName, function()
			AnalyticsService:LogOnboardingFunnelStepEvent(player, nextIndex, nextName)
		end)
	end
end

function Analytics.reached(player: Player, stepName: string): boolean
	local profile = DataService.get(player)
	return profile ~= nil and profile.data.funnel[stepName] == true
end

-- transactionType: an Enum.AnalyticsEconomyTransactionType item.
function Analytics.source(
	player: Player,
	amount: number,
	balance: number,
	transactionType: Enum.AnalyticsEconomyTransactionType,
	sku: string?
)
	if amount <= 0 then
		return
	end
	safe("economy source", function()
		AnalyticsService:LogEconomyEvent(
			player,
			Enum.AnalyticsEconomyFlowType.Source,
			CURRENCY,
			amount,
			balance,
			transactionType.Name,
			sku
		)
	end)
end

function Analytics.sink(
	player: Player,
	amount: number,
	balance: number,
	transactionType: Enum.AnalyticsEconomyTransactionType,
	sku: string?
)
	if amount <= 0 then
		return
	end
	safe("economy sink", function()
		AnalyticsService:LogEconomyEvent(
			player,
			Enum.AnalyticsEconomyFlowType.Sink,
			CURRENCY,
			amount,
			balance,
			transactionType.Name,
			sku
		)
	end)
end

function Analytics.custom(player: Player, eventName: string, value: number?, fields: { [string]: any }?)
	safe("custom " .. eventName, function()
		AnalyticsService:LogCustomEvent(player, eventName, value or 1, fields)
	end)
end

return Analytics
