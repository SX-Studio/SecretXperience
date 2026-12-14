--!strict
-- Prices: reads Robux prices at run time (never hard-coded), pcall-wrapped and cached.

local MarketplaceService = game:GetService("MarketplaceService")

local Prices = {}

local cache: { [string]: number } = {}
local waiting: { [string]: { (number?) -> () } } = {}

-- Calls back with the price in Robux, or nil when it could not be read.
function Prices.get(id: number, infoType: Enum.InfoType, callback: (number?) -> ())
	if id == 0 then
		callback(nil)
		return
	end
	local key = infoType.Name .. ":" .. tostring(id)
	if cache[key] then
		callback(cache[key])
		return
	end
	if waiting[key] then
		table.insert(waiting[key], callback)
		return
	end
	waiting[key] = { callback }
	task.spawn(function()
		local price: number? = nil
		for attempt = 1, 3 do
			local ok, info = pcall(function()
				return MarketplaceService:GetProductInfoAsync(id, infoType)
			end)
			if ok and type(info) == "table" and type(info.PriceInRobux) == "number" then
				price = info.PriceInRobux
				break
			end
			task.wait(attempt * 2)
		end
		if price then
			cache[key] = price
		end
		local callbacks = waiting[key]
		waiting[key] = nil
		for _, waitingCallback in callbacks do
			task.spawn(waitingCallback, price)
		end
	end)
end

return Prices
