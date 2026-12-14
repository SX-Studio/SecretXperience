--!strict
--[[
	Formulas: every calculation that both the server (authoritative) and the client (display)
	need. Pure functions only, no side effects.
]]

local Config = require(script.Parent.Config)

local P = Config.Physics

local Formulas = {}

export type Upgrades = { ramp: number, wax: number, power: number, bounce: number }

export type Launch = {
	runLength: number, -- studs of in-run
	accel: number, -- studs/s^2 on the in-run
	lipSpeed: number, -- speed reached at the lip
	launchSpeed: number, -- speed after the launch kick
	runTime: number, -- seconds the in-run takes
}

function Formulas.mountainTier(rebirths: number): number
	return math.clamp(rebirths + 1, 1, Config.TierCount)
end

-- Can this player use course `index` (an index into Config.Mountains)?
function Formulas.courseUnlocked(index: number, best: number, rebirths: number): boolean
	local course = Config.Mountains[index]
	if not course then
		return false
	end
	local unlock = course.unlock
	if unlock.rebirths and rebirths < unlock.rebirths then
		return false
	end
	if unlock.best and best < unlock.best then
		return false
	end
	return true
end

-- The course a player actually jumps on: their selected one if it is (still) unlocked,
-- otherwise the mountain of their rebirth tier.
function Formulas.activeCourse(selected: number, best: number, rebirths: number): number
	if selected % 1 == 0 and Formulas.courseUnlocked(selected, best, rebirths) then
		return selected
	end
	return Formulas.mountainTier(rebirths)
end

-- Timeout for flight + tumble on a course. Reaching it still counts the run.
function Formulas.maxFlightTime(course: number): number
	local mountain = Config.Mountains[math.clamp(course, 1, #Config.Mountains)]
	return P.MaxFlightTime + mountain.slopeLength / 120
end

function Formulas.levelCap(upgradeId: string, tier: number): number
	local mountain = Config.Mountains[math.clamp(tier, 1, Config.TierCount)]
	if upgradeId == "bounce" then
		return mountain.bounceCap
	end
	return mountain.levelCap
end

-- Cost of going from `level` to `level + 1`.
function Formulas.upgradeCost(upgradeId: string, level: number): number
	local upgrade = Config.Upgrades[upgradeId]
	if not upgrade then
		return math.huge
	end
	return math.floor(upgrade.baseCost * upgrade.growth ^ level)
end

function Formulas.runLength(rampLevel: number): number
	return P.BaseRunLength + P.RunPerLevel * rampLevel
end

function Formulas.accel(waxLevel: number): number
	return P.BaseAccel * (1 + P.WaxPerLevel * waxLevel)
end

-- Launch ENERGY multiplier from the Launch Power upgrade (speed scales with its square root).
function Formulas.powerFactor(powerLevel: number): number
	return 1 + P.PowerPerLevel * powerLevel
end

-- Extra launch ENERGY multiplier from the pass, a Mega Launch charge and the hidden rookie
-- boost. jumpsDone = how many jumps the player has completed before this one.
function Formulas.energyBonus(hasPass: boolean, megaLaunch: boolean, jumpsDone: number): number
	local bonus = Config.Onboarding.RookiePower[jumpsDone + 1] or 1
	if hasPass then
		bonus *= P.PassLaunchPower
	end
	if megaLaunch then
		bonus *= P.MegaLaunchPower
	end
	return bonus
end

function Formulas.launch(upgrades: Upgrades, energyBonus: number): Launch
	local runLength = Formulas.runLength(upgrades.ramp)
	local accel = Formulas.accel(upgrades.wax)
	local lipSpeed = math.sqrt(2 * accel * runLength)
	local launchSpeed = lipSpeed * math.sqrt(Formulas.powerFactor(upgrades.power) * energyBonus)
	return {
		runLength = runLength,
		accel = accel,
		lipSpeed = lipSpeed,
		launchSpeed = launchSpeed,
		runTime = math.sqrt(2 * runLength / accel),
	}
end

-- Ballistic horizontal range from the lip onto the landing slope, plus the air time.
function Formulas.flightDistance(launchSpeed: number): (number, number)
	local theta = math.rad(P.LaunchAngleDeg)
	local alpha = math.rad(P.SlopeAngleDeg)
	local b = launchSpeed * (math.sin(theta) + math.tan(alpha) * math.cos(theta))
	local t = (b + math.sqrt(b * b + 2 * P.Gravity * P.LipDrop)) / P.Gravity
	return launchSpeed * math.cos(theta) * t, t
end

-- Upper bound on speed at any moment of a flight (energy conservation plus allowances).
function Formulas.maxPlausibleSpeed(launchSpeed: number, dropBelowLip: number, elapsed: number, extra: number): number
	local energy = launchSpeed * launchSpeed * 1.2 + 2 * P.Gravity * math.max(dropBelowLip, 0)
	local lean = (P.LeanForwardAccel + P.LeanSteerAccel) * math.min(elapsed, 30)
	return math.sqrt(energy) * 1.25 + lean + 30 + extra * 1.25
end

function Formulas.elasticity(bounceLevel: number): number
	return math.clamp(P.BaseElasticity + P.ElasticityPerLevel * bounceLevel, 0, 0.9)
end

function Formulas.rebirthCost(rebirths: number): number
	return math.floor(Config.Rebirth.BaseCost * Config.Rebirth.CostGrowth ^ rebirths)
end

function Formulas.rebirthMultiplier(rebirths: number): number
	return Config.Rebirth.MultiplierBase ^ rebirths
end

function Formulas.canRebirth(rebirths: number): boolean
	return rebirths < Config.Rebirth.MaxRebirths
end

-- "What is one typical jump worth to this player right now?" Used to scale daily rewards,
-- playtime rewards and coin packs so they stay meaningful at every stage of the game.
function Formulas.jumpValue(bestDistance: number, coinMultiplier: number): number
	return math.max(Config.MinJumpValue, bestDistance * Config.Coins.PerStud * coinMultiplier * 0.8)
end

function Formulas.coinPack(productKey: string, bestDistance: number, coinMultiplier: number, scale: number): number
	local product = Config.Monetization.Products[productKey]
	if not product or product.kind ~= "coins" then
		return 0
	end
	local jumps = product.jumps or 0
	local floor = product.floor or 0
	return math.floor(math.max(floor, jumps * Formulas.jumpValue(bestDistance, coinMultiplier)) * scale)
end

-- Speed added by the mid-air boost for a jump with this launch speed.
function Formulas.airBoostSpeed(launchSpeed: number): number
	return math.max(Config.AirBoost.MinSpeed, launchSpeed * Config.AirBoost.SpeedFraction)
end

function Formulas.airBoostUnlocked(jumps: number): boolean
	return jumps >= Config.AirBoost.UnlockJumps
end

-- Is a cosmetic / title / badge requirement met?
function Formulas.unlocked(unlock: Config.Unlock, best: number, rebirths: number): boolean
	if unlock.best and best < unlock.best then
		return false
	end
	if unlock.rebirths and rebirths < unlock.rebirths then
		return false
	end
	return true
end

-- Index into Config.Titles of the highest title earned (0 = none).
function Formulas.titleIndex(best: number, rebirths: number): number
	local index = 0
	for i, title in Config.Titles do
		if Formulas.unlocked(title.unlock, best, rebirths) then
			index = i
		end
	end
	return index
end

-- Next lifetime jump milestone after `claimed` milestones have been granted (or nil).
function Formulas.nextMilestone(claimed: number): Config.Milestone?
	return Config.Milestones[claimed + 1]
end

-- Cheapest upgrade the player could still buy on this tier: (id, cost) or (nil, math.huge).
function Formulas.cheapestUpgrade(upgrades: Upgrades, tier: number): (string?, number)
	local bestId: string? = nil
	local bestCost = math.huge
	for _, id in Config.UpgradeOrder do
		local level = (upgrades :: any)[id] :: number
		if level < Formulas.levelCap(id, tier) then
			local cost = Formulas.upgradeCost(id, level)
			if cost < bestCost then
				bestId, bestCost = id, cost
			end
		end
	end
	return bestId, bestCost
end

-- Distance of the "next goal" flag shown just beyond a player's best landing.
function Formulas.nextGoal(best: number, slopeLength: number): number
	local step = Config.Onboarding.GoalStep
	local goal = math.ceil((best * Config.Onboarding.GoalFactor + 1) / step) * step
	return math.min(goal, slopeLength)
end

return Formulas
