--!strict
--[[
	Analytics: thin, pcall-wrapped wrapper around AnalyticsService. Nothing here can throw
	into gameplay code, and no personal data is ever sent (only the Player object the API
	requires, numbers, and fixed strings from Config).

	* funnel(): the ONBOARDING funnel only. Steps are defined in Config.FunnelOrder and are
	  always sent in that order, once per player: a step reached early is remembered in the
	  profile and sent as soon as every earlier step has been sent.
	* once(): progression milestones outside the funnel (13, 14, 17), sent once per player.
	* commerce(): shop / purchase events (15, 16, prompts). Kept apart from the funnel so
	  store behaviour never distorts onboarding numbers.
	* source()/sink(): economy events for coins.
	* custom(): everything else (daily claimed, code redeemed, quest claimed...).

	Every event carries three custom fields (the API allows exactly three string fields):
	  CustomField01 = game version          ("v0.1.0")
	  CustomField02 = time since join / time since controls became available, bucketed
	                  ("join 1-2m | ctrl 30-60s")
	  CustomField03 = optional detail       ("pass=VIP")
]]

local AnalyticsService = game:GetService("AnalyticsService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local DataService = require(script.Parent.DataService)
local Session = require(script.Parent.Session)

local Analytics = {}

local CURRENCY = "Coins"

local function safe(label: string, fn: () -> ())
	local ok, err = pcall(fn)
	if not ok then
		warn("[Analytics] " .. label .. " failed: " .. tostring(err))
	end
end

local BUCKETS = { 10, 30, 60, 120, 300, 600, 1200, 1800, 3600 }
local BUCKET_NAMES = { "0-10s", "10-30s", "30-60s", "1-2m", "2-5m", "5-10m", "10-20m", "20-30m", "30-60m" }

local function bucket(seconds: number): string
	for index, limit in BUCKETS do
		if seconds < limit then
			return BUCKET_NAMES[index]
		end
	end
	return "60m+"
end

local function fields(player: Player, detail: string?): { [string]: any }
	local session = Session.get(player)
	local now = workspace:GetServerTimeNow()
	local control = if session.controlAt > 0 then bucket(now - session.controlAt) else "none"
	local result: { [string]: any } = {
		[Enum.AnalyticsCustomFieldKeys.CustomField01.Name] = "v" .. Config.GAME_VERSION,
		[Enum.AnalyticsCustomFieldKeys.CustomField02.Name] = "join "
			.. bucket(now - session.joinedAt)
			.. " | ctrl "
			.. control,
	}
	if detail then
		result[Enum.AnalyticsCustomFieldKeys.CustomField03.Name] = detail
	end
	return result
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
			AnalyticsService:LogOnboardingFunnelStepEvent(player, nextIndex, nextName, fields(player, nil))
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

function Analytics.custom(player: Player, eventName: string, value: number?, detail: string?)
	safe("custom " .. eventName, function()
		AnalyticsService:LogCustomEvent(player, eventName, value or 1, fields(player, detail))
	end)
end

-- Store / purchase events. Same transport as custom(), separate name space (Config.CommerceEvents).
function Analytics.commerce(player: Player, eventName: string, value: number?, detail: string?)
	Analytics.custom(player, eventName, value, detail)
end

-- A progression milestone that is sent at most once per player (remembered in the profile).
function Analytics.once(player: Player, eventName: string, value: number?, detail: string?)
	local profile = DataService.get(player)
	if not profile or profile.data.funnel[eventName] then
		return
	end
	profile.data.funnel[eventName] = true
	Analytics.custom(player, eventName, value, detail)
end

return Analytics
