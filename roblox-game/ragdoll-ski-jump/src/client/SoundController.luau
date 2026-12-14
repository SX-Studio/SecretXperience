--!strict
-- SoundController: plays named sounds from shared/Assets. Missing ids (0) are silently
-- skipped, and the music / sfx settings toggles are respected.

local ReplicatedStorage = game:GetService("ReplicatedStorage")
local SoundService = game:GetService("SoundService")

local Assets = require(ReplicatedStorage.Shared.Assets)
local State = require(script.Parent.State)

local SoundController = {}

local sounds: { [string]: Sound } = {}
local music: Sound? = nil

local function getSound(name: string): Sound?
	if not Assets.has(name) then
		return nil
	end
	local sound = sounds[name]
	if not sound then
		sound = Instance.new("Sound")
		sound.Name = name
		sound.SoundId = Assets.url(name)
		sound.Volume = 0.6
		sound.Parent = SoundService
		sounds[name] = sound
	end
	return sound
end

function SoundController.play(name: string, volume: number?, pitch: number?)
	if not State.setting("sfx") then
		return
	end
	local sound = getSound(name)
	if sound then
		sound.Volume = volume or 0.6
		sound.PlaybackSpeed = pitch or 1
		sound:Play()
	end
end

local function refreshMusic()
	local wanted = State.setting("music") and Assets.has("Music_Lobby")
	if wanted and not music then
		local sound = Instance.new("Sound")
		sound.Name = "Music_Lobby"
		sound.SoundId = Assets.url("Music_Lobby")
		sound.Looped = true
		sound.Volume = 0.25
		sound.Parent = SoundService
		music = sound
	end
	if music then
		if wanted and not music.IsPlaying then
			music:Play()
		elseif not wanted and music.IsPlaying then
			music:Stop()
		end
	end
end

function SoundController.start()
	State.changed:connect(function()
		refreshMusic()
	end)
end

return SoundController
