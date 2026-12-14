--!strict
--[[
	Assets: the ONLY place image and sound asset ids are written.

	Every id defaults to 0. While an id is 0 the UI draws a styled Frame/TextLabel fallback and
	the sound simply does not play, so the game is fully usable before any art exists.
	Drop real ids in here later (numbers only, without the rbxassetid:// prefix).
]]

local Assets = {
	-- Icons
	Icon_Coin = 85371221098468,
	Icon_Best = 0,
	Icon_Multiplier = 0,
	Icon_Shop = 136715862444798,
	Icon_Rebirth = 105682063316452,
	Icon_Daily = 103132703939780,
	Icon_Codes = 129754158256130,
	Icon_Settings = 0,
	Icon_Leaderboard = 0,
	Icon_Invite = 0,
	Icon_Admin = 0,
	Icon_Goals = 0,
	Icon_Index = 0,
	Icon_MegaLaunch = 0,
	Icon_Close = 0,

	-- Buttons and panels (9-slice friendly images)
	Button_Jump = 0,
	Panel_Frame = 0,

	-- Music and sound effects
	Music_Lobby = 0,
	Sfx_Launch = 0,
	Sfx_Land = 0,
	Sfx_Coin = 0,
	Sfx_Click = 0,
	Sfx_Upgrade = 0,
	Sfx_NewBest = 0,
	Sfx_Error = 0,
}

local Module = {}

-- Returns the raw id (0 when the asset has not been provided yet).
function Module.id(name: string): number
	return (Assets :: { [string]: number })[name] or 0
end

function Module.has(name: string): boolean
	return Module.id(name) ~= 0
end

-- Returns a content string, or "" when the asset is missing.
function Module.url(name: string): string
	local id = Module.id(name)
	if id == 0 then
		return ""
	end
	return "rbxassetid://" .. tostring(id)
end

return Module
