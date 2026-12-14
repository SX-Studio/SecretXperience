--!strict
-- ChatTags: VIP prefix and system messages, both through TextChatService.

local Players = game:GetService("Players")
local TextChatService = game:GetService("TextChatService")

local ChatTags = {}

function ChatTags.start()
	-- OnIncomingMessage is a client callback; the VIP flag is a replicated Player attribute
	-- that only the server sets (after checking pass ownership).
	TextChatService.OnIncomingMessage = function(message: TextChatMessage): TextChatMessageProperties?
		local source = message.TextSource
		if not source then
			return nil
		end
		local sender = Players:GetPlayerByUserId(source.UserId)
		if sender and sender:GetAttribute("Pass_VIP") == true then
			local properties = Instance.new("TextChatMessageProperties")
			properties.PrefixText = "<font color='#FFD24A'>[VIP]</font> " .. message.PrefixText
			return properties
		end
		return nil
	end
end

-- Shows a system line in the default channel (used for "new personal best" announcements).
function ChatTags.systemMessage(text: string)
	task.spawn(function()
		local channels = TextChatService:WaitForChild("TextChannels", 10)
		local general = if channels then channels:WaitForChild("RBXGeneral", 10) else nil
		if general and general:IsA("TextChannel") then
			general:DisplaySystemMessage("<font color='#7FD8FF'>" .. text .. "</font>")
		end
	end)
end

return ChatTags
