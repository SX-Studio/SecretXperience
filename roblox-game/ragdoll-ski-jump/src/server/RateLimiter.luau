--!strict
-- RateLimiter: per-player, per-key cooldowns for remote requests.

local Players = game:GetService("Players")

local RateLimiter = {}

local lastCall: { [Player]: { [string]: number } } = {}

-- Returns true (and records the call) when at least `minInterval` seconds have passed since
-- the last allowed call with the same key.
function RateLimiter.allow(player: Player, key: string, minInterval: number): boolean
	local perPlayer = lastCall[player]
	if not perPlayer then
		perPlayer = {}
		lastCall[player] = perPlayer
	end
	local now = os.clock()
	local previous = perPlayer[key]
	if previous and now - previous < minInterval then
		return false
	end
	perPlayer[key] = now
	return true
end

Players.PlayerRemoving:Connect(function(player)
	lastCall[player] = nil
end)

return RateLimiter
