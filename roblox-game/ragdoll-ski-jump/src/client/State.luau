--!strict
-- State: client-side copy of everything the server tells this player, plus change signals.

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Types = require(ReplicatedStorage.Shared.Types)
local Signal = require(script.Parent.Signal)

export type Phase = "Lobby" | "InRun" | "Flight" | "Results"

local State = {
	data = nil :: Types.PublicState?,
	event = nil :: Types.LiveEvent?,
	leaderboard = {} :: { Types.LeaderboardEntry },
	phase = "Lobby" :: Phase,

	changed = Signal.new() :: Signal.Signal<Types.PublicState>,
	phaseChanged = Signal.new() :: Signal.Signal<Phase>,
	eventChanged = Signal.new() :: Signal.Signal<Types.LiveEvent?>,
	leaderboardChanged = Signal.new() :: Signal.Signal<{ Types.LeaderboardEntry }>,
}

-- True while the one mid-air boost of the current flight is still available.
State.boostReady = false
State.boostChanged = Signal.new() :: Signal.Signal<boolean>

function State.setBoost(ready: boolean)
	if State.boostReady ~= ready then
		State.boostReady = ready
		State.boostChanged:fire(ready)
	end
end

function State.set(data: Types.PublicState)
	State.data = data
	State.changed:fire(data)
end

function State.setPhase(phase: Phase)
	if State.phase ~= phase then
		State.phase = phase
		State.phaseChanged:fire(phase)
	end
end

function State.setEvent(event: Types.LiveEvent?)
	State.event = event
	State.eventChanged:fire(event)
end

function State.setLeaderboard(entries: { Types.LeaderboardEntry })
	State.leaderboard = entries
	State.leaderboardChanged:fire(entries)
end

function State.setting(key: string): boolean
	local data = State.data
	if data and data.settings[key] ~= nil then
		return data.settings[key]
	end
	return true
end

-- Pass / product offers are allowed only between rounds and never during onboarding.
function State.offersAllowed(): boolean
	local data = State.data
	if not data or data.ui.offersAt < 0 then
		return false
	end
	if State.phase == "InRun" or State.phase == "Flight" then
		return false
	end
	return workspace:GetServerTimeNow() >= data.ui.offersAt
end

return State
