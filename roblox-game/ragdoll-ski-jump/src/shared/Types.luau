--!strict
-- Types: data shapes that cross the client/server boundary or are saved to DataStores.

local Formulas = require(script.Parent.Formulas)

export type Upgrades = Formulas.Upgrades

-- Saved profile (one DataStore key per player). Add new fields to the template in
-- server/DataService.luau; reconcile fills them in for existing players.
export type ProfileData = {
	version: number,
	coins: number,
	totalCoins: number,
	best: number,
	rebirths: number,
	upgrades: Upgrades,
	sleds: { [string]: boolean },
	equippedSled: string,
	megaLaunches: number,
	daily: { lastDay: number, streak: number },
	codes: { [string]: boolean },
	purchases: { string }, -- handled receipt PurchaseIds (idempotency)
	settings: { [string]: boolean },
	stats: { jumps: number, sessions: number, playtime: number, robuxPurchases: number },
	funnel: { [string]: boolean }, -- funnel steps reached
	funnelLogged: number, -- how many steps of Config.FunnelOrder have been sent to analytics
	onboarding: {
		complete: boolean,
		shopRevealed: boolean,
		rebirthRevealed: boolean,
		giftGiven: boolean,
		upgradeBought: boolean,
		usedUpgrade: boolean,
	},
	course: number, -- selected course (index into Config.Mountains)
	style: { paint: string, trail: string },
	quests: { day: number, list: { Quest } },
	weekly: { week: number, distance: number, scale: number, claimed: { [string]: boolean } },
	milestones: number, -- how many entries of Config.Milestones have been granted
	sessionLock: { jobId: string, time: number }?,
}

export type Quest = { id: string, target: number, param: number, progress: number, claimed: boolean }

export type PassFlags = { DoubleCoins: boolean, DoubleLaunch: boolean, VIP: boolean }

-- What the client is told about its own player (never the raw profile).
export type PublicState = {
	coins: number,
	best: number,
	rebirths: number,
	tier: number, -- rebirth tier: decides the upgrade caps
	course: number, -- course the next jump will use (index into Config.Mountains)
	upgrades: Upgrades,
	sleds: { [string]: boolean },
	equippedSled: string,
	megaLaunches: number,
	settings: { [string]: boolean },
	passes: PassFlags,
	multiplier: number,
	daily: { canClaim: boolean, streak: number, nextDay: number },
	playtime: { joinedAt: number, claimed: { [string]: boolean } },
	friendBoost: boolean,
	isAdmin: boolean,
	jumps: number,
	tunables: { [string]: number },
	style: { paint: string, trail: string },
	quests: { Quest },
	weekly: { distance: number, scale: number, claimed: { [string]: boolean } },
	milestones: number,
	airBoost: boolean, -- the mid-air boost mechanic is unlocked
	-- Progressive UI reveal (see README "First minute"). offersAt is the server time from
	-- which pass / product offers may be shown (-1 = not yet, onboarding incomplete).
	ui: { shop: boolean, rebirth: boolean, extras: boolean, offersAt: number, shopArrow: boolean },
}

export type LiveEvent = { multiplier: number, endsAt: number, global: boolean }

export type JumpStartPayload = {
	tier: number, -- COURSE index this jump runs on (name kept from the first version)
	runLength: number,
	accel: number,
	lipSpeed: number,
	launchSpeed: number,
	xOffset: number,
	sledName: string,
	megaLaunch: boolean,
	airBoost: boolean, -- one mid-air boost may be used this flight
}

export type JumpResultPayload = {
	distance: number,
	coins: number,
	newBest: boolean,
	best: number,
	multiplier: number,
	finished: boolean, -- reached the bottom of the slope: "mountain cleared"
	finishBonus: number, -- extra coins included in `coins` for clearing the mountain
	courseUnlocked: string?, -- name of a course this landing unlocked
	megaLaunch: boolean,
	gift: boolean, -- the one-time first landing gift was just granted
	milestone: { jumps: number, coins: number, megaLaunches: number }?, -- milestone just reached
	airBoostUnlocked: boolean, -- this landing unlocked the Air Boost mechanic
	nextGoal: number, -- distance of the next target flag
	tier: number,
}

export type LeaderboardEntry = { rank: number, name: string, distance: number }

return {}
