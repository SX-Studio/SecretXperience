--!strict
-- Format: number and time formatting shared by all UI.

local Config = require(script.Parent.Config)

local Format = {}

local SUFFIXES = { "", "K", "M", "B", "T", "Qa", "Qi" }

-- 1234 -> "1,234", 12345 -> "12.3K", 1234567 -> "1.23M"
function Format.short(value: number): string
	local n = math.floor(value)
	if n < 10000 then
		local text = tostring(n)
		local formatted = text:reverse():gsub("(%d%d%d)", "%1,"):reverse()
		if formatted:sub(1, 1) == "," then
			formatted = formatted:sub(2)
		end
		return formatted
	end
	local index = math.min(math.floor(math.log10(n) / 3), #SUFFIXES - 1)
	local scaled = n / 10 ^ (index * 3)
	local pattern = if scaled >= 100 then "%.0f" elseif scaled >= 10 then "%.1f" else "%.2f"
	return string.format(pattern, scaled) .. SUFFIXES[index + 1]
end

function Format.distance(studs: number): string
	if studs >= 10000 then
		return Format.short(studs) .. " " .. Config.DISTANCE_UNIT
	end
	return string.format("%.1f %s", studs, Config.DISTANCE_UNIT)
end

function Format.multiplier(value: number): string
	if value >= 100 then
		return "x" .. Format.short(value)
	end
	local text = string.format("x%.2f", value):gsub("%.?0+$", "")
	return text
end

-- 75 -> "1:15", 3700 -> "1:01:40"
function Format.clock(seconds: number): string
	local s = math.max(0, math.floor(seconds))
	local h = s // 3600
	local m = (s % 3600) // 60
	local sec = s % 60
	if h > 0 then
		return string.format("%d:%02d:%02d", h, m, sec)
	end
	return string.format("%d:%02d", m, sec)
end

return Format
