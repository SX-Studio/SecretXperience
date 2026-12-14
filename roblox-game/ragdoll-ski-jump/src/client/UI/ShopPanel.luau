--!strict
-- ShopPanel: tabs for Upgrades, Sleds, Passes and Coins. Passes / Coins tabs exist only
-- when at least one id is configured AND offers are allowed (after onboarding, between rounds).

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Format = require(ReplicatedStorage.Shared.Format)
local Formulas = require(ReplicatedStorage.Shared.Formulas)
local Types = require(ReplicatedStorage.Shared.Types)

local Api = require(script.Parent.Parent.Api)
local Prices = require(script.Parent.Parent.Prices)
local SoundController = require(script.Parent.Parent.SoundController)
local State = require(script.Parent.Parent.State)
local Store = require(script.Parent.Parent.Store)
local Hud = require(script.Parent.Hud)
local Kit = require(script.Parent.Kit)
local Panels = require(script.Parent.Panels)
local Theme = require(script.Parent.Theme)

local C = Theme.Colors

type Row = { frame: Frame, title: TextLabel, sub: TextLabel, button: TextButton }

local ShopPanel = {}

local TABS = { "Upgrades", "Sleds", "Passes", "Coins" }
local pages: { [string]: ScrollingFrame } = {}
local tabButtons: { [string]: TextButton } = {}
local currentTab = "Upgrades"
local upgradeRows: { [string]: Row } = {}
local sledRows: { [string]: Row } = {}
local passRows: { [string]: Row } = {}
local productRows: { [string]: Row } = {}
local priceText: { [string]: string } = {}

local function makeRow(page: Instance, order: number, glyph: string, color: Color3, onClick: () -> ()): Row
	local frame = Kit.frame({
		LayoutOrder = order,
		Size = UDim2.fromScale(0.97, 1),
		BackgroundColor3 = C.Card,
		_corner = 0.16,
		_aspectWidth = 5.4,
	}, page)
	Kit.icon("", glyph, color, {
		AnchorPoint = Vector2.new(0, 0.5),
		Position = UDim2.fromScale(0.02, 0.5),
		Size = UDim2.fromScale(0.13, 0.74),
	}, frame)
	local title = Kit.label({
		Position = UDim2.fromScale(0.17, 0.1),
		Size = UDim2.fromScale(0.5, 0.4),
		Font = Theme.Fonts.Title,
		TextXAlignment = Enum.TextXAlignment.Left,
		_maxText = 24,
	}, frame)
	local sub = Kit.label({
		Position = UDim2.fromScale(0.17, 0.52),
		Size = UDim2.fromScale(0.5, 0.36),
		Font = Theme.Fonts.Light,
		TextColor3 = C.TextDim,
		TextXAlignment = Enum.TextXAlignment.Left,
		_maxText = 16,
	}, frame)
	local button = Kit.button({
		AnchorPoint = Vector2.new(1, 0.5),
		Position = UDim2.fromScale(0.98, 0.5),
		Size = UDim2.fromScale(0.27, 0.66),
		BackgroundColor3 = C.Primary,
		_maxText = 22,
		_onClick = onClick,
	}, frame)
	return { frame = frame, title = title, sub = sub, button = button }
end

-- Runs a server action off the UI thread and reports failures as a toast.
local function act(action: string, argument: string, row: Row, sound: string?)
	task.spawn(function()
		local ok, message = Api.request(action, argument)
		if ok then
			SoundController.play(sound or "Sfx_Upgrade", 0.6)
			Theme.bump(row.frame)
		elseif message then
			Hud.toast(message, "bad")
		end
	end)
end

local function selectTab(name: string)
	currentTab = name
	for tabName, page in pages do
		page.Visible = tabName == name
	end
	for tabName, button in tabButtons do
		button.BackgroundColor3 = if tabName == name then C.Blue else C.CardDim
	end
end

local function anyConfigured(items: { [string]: { id: number } }): boolean
	for _, item in items do
		if item.id ~= 0 then
			return true
		end
	end
	return false
end

local function refresh()
	local data = State.data
	if not data then
		return
	end
	local offers = State.offersAllowed()
	tabButtons.Passes.Visible = offers and anyConfigured(Config.Monetization.Passes :: any)
	tabButtons.Coins.Visible = offers and anyConfigured(Config.Monetization.Products :: any)
	if not tabButtons[currentTab].Visible then
		selectTab("Upgrades")
	end

	for id, row in upgradeRows do
		local upgrade = Config.Upgrades[id]
		local level = (data.upgrades :: any)[id] :: number
		local cap = Formulas.levelCap(id, data.tier)
		local cost = Formulas.upgradeCost(id, level)
		row.title.Text = string.format("%s  Lv %d/%d", upgrade.name, level, cap)
		row.sub.Text = upgrade.desc
		if level >= cap then
			row.button.Text = "MAX"
			Kit.setEnabled(row.button, false)
		else
			row.button.Text = Format.short(cost)
			Kit.setEnabled(row.button, data.coins >= cost, C.Primary)
		end
	end

	for id, row in sledRows do
		local sled = Config.Sleds[id]
		local owned = if sled.vipOnly then data.passes.VIP else data.sleds[id] == true
		row.sub.Text = string.format("+%d%% coins", math.floor(sled.coinBonus * 100 + 0.5))
		row.frame.Visible = not sled.vipOnly or data.passes.VIP or Store.passAvailable("VIP")
		if data.equippedSled == id then
			row.button.Text = "EQUIPPED"
			Kit.setEnabled(row.button, false)
		elseif owned then
			row.button.Text = "EQUIP"
			Kit.setEnabled(row.button, true, C.Blue)
		elseif sled.vipOnly then
			row.button.Text = "VIP"
			Kit.setEnabled(row.button, offers, C.Accent)
		else
			row.button.Text = Format.short(sled.cost)
			Kit.setEnabled(row.button, data.coins >= sled.cost, C.Primary)
		end
	end

	for key, row in passRows do
		local owned = (data.passes :: any)[key] == true
		row.frame.Visible = Store.passAvailable(key)
		row.button.Text = if owned then "OWNED" else (priceText["pass" .. key] or "BUY")
		Kit.setEnabled(row.button, not owned, C.Accent)
	end

	local event = State.event
	local baseMultiplier = data.multiplier / (if event then event.multiplier else 1)
	for key, row in productRows do
		local product = Config.Monetization.Products[key]
		local visible = Store.productAvailable(key)
		if product.kind == "rebirthSkip" and not Formulas.canRebirth(data.rebirths) then
			visible = false
		end
		row.frame.Visible = visible
		if product.kind == "coins" then
			local coins = Formulas.coinPack(key, data.best, baseMultiplier, data.tunables.CoinPackScale or 1)
			row.sub.Text = "+" .. Format.short(coins) .. " coins"
		else
			row.sub.Text = product.desc
		end
		row.button.Text = priceText["product" .. key] or "BUY"
	end
end

local function loadPrices()
	for key, pass in Config.Monetization.Passes do
		Prices.get(pass.id, Enum.InfoType.GamePass, function(price: number?)
			if price then
				priceText["pass" .. key] = "R$ " .. tostring(price)
				refresh()
			end
		end)
	end
	for key, product in Config.Monetization.Products do
		Prices.get(product.id, Enum.InfoType.Product, function(price: number?)
			if price then
				priceText["product" .. key] = "R$ " .. tostring(price)
				refresh()
			end
		end)
	end
end

function ShopPanel.build()
	local body = Panels.create("Shop", "SHOP")

	local tabBar = Kit.box({ Size = UDim2.fromScale(1, 0.13) }, body)
	Kit.list(tabBar, Enum.FillDirection.Horizontal, UDim.new(0.015, 0))
	for order, name in TABS do
		tabButtons[name] = Kit.button({
			LayoutOrder = order,
			Size = UDim2.fromScale(0.235, 0.9),
			BackgroundColor3 = C.CardDim,
			Text = name:upper(),
			_maxText = 20,
			_onClick = function()
				selectTab(name)
			end,
		}, tabBar)
		local page = Kit.scroll({
			Position = UDim2.fromScale(0, 0.16),
			Size = UDim2.fromScale(1, 0.84),
			Visible = false,
		}, body)
		Kit.list(page, Enum.FillDirection.Vertical, UDim.new(0, 6), {
			VerticalAlignment = Enum.VerticalAlignment.Top,
		})
		pages[name] = page
	end

	for order, id in Config.UpgradeOrder do
		local upgrade = Config.Upgrades[id]
		local row: Row
		row = makeRow(pages.Upgrades, order, upgrade.glyph, C.Blue, function()
			act("BuyUpgrade", id, row)
		end)
		upgradeRows[id] = row
	end

	for order, id in Config.SledOrder do
		local sled = Config.Sleds[id]
		local row: Row
		row = makeRow(pages.Sleds, order, "", sled.color, function()
			local data = State.data
			if not data then
				return
			end
			if sled.vipOnly and not data.passes.VIP then
				Store.promptPass("VIP")
			elseif data.sleds[id] or sled.vipOnly then
				act("EquipSled", id, row, "Sfx_Click")
			else
				act("BuySled", id, row)
			end
		end)
		row.title.Text = sled.name
		sledRows[id] = row
	end

	for order, key in Config.Monetization.PassOrder do
		local pass = Config.Monetization.Passes[key]
		local row = makeRow(pages.Passes, order, "P", C.Accent, function()
			Store.promptPass(key)
		end)
		row.title.Text = pass.name
		row.sub.Text = pass.desc
		passRows[key] = row
	end

	for order, key in Config.Monetization.ProductOrder do
		local product = Config.Monetization.Products[key]
		local row = makeRow(pages.Coins, order, if product.kind == "coins" then "C" else "M", C.Accent, function()
			Store.promptProduct(key)
		end)
		row.title.Text = product.name
		Kit.setEnabled(row.button, true, C.Accent)
		productRows[key] = row
	end

	selectTab("Upgrades")
	local pricesLoaded = false
	Panels.onOpen("Shop", function()
		Api.fire("UiEvent", "ShopOpened")
		selectTab("Upgrades")
		refresh()
		if not pricesLoaded then
			pricesLoaded = true
			loadPrices()
		end
	end)
	State.changed:connect(function(_data: Types.PublicState)
		if Panels.current() == "Shop" then
			refresh()
		end
	end)
end

return ShopPanel
