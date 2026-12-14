# Ragdoll Ski Jump

An original Roblox game. Slide down a ski ramp head-first on a sled, launch off the lip and
tumble down a snowy mountainside as a ragdoll. Distance pays coins, coins buy upgrades, and a
rebirth unlocks a taller mountain plus a permanent coin multiplier.

Everything (map, UI, lighting) is built from code. There are no models, images or sounds in
the place file; art and audio are optional and plug into one module later.

> Status: written and statically checked only. **It has never been run in Roblox Studio.**
> See "Untested features" and "First playtest checklist" before trusting any behaviour.

## Open it

- **Simplest:** open `RagdollSkiJump.rbxlx` in Roblox Studio and press Play.
- **Live sync:** `rojo serve` in this folder, then connect with the Rojo Studio plugin
  (Rojo 7.x). File names also follow Studio Script Sync conventions
  (`*.server.luau`, `*.client.luau`, `*.luau`).
- Rebuild the place file after editing: `rojo build -o RagdollSkiJump.rbxlx`.

## Studio / Game Settings checklist

These cannot be set from code or from `default.project.json`:

1. **Publish** the place (File > Publish to Roblox). DataStores, passes and products need a
   published experience.
2. **Game Settings > Avatar > Avatar Type: R15.** The ragdoll needs R15. An R6 character
   still plays but tumbles as one rigid body and a warning is printed.
3. **Game Settings > Security > Enable Studio Access to API Services** (DataStores,
   OrderedDataStore, MessagingService in Studio). With it off the game runs on in-memory
   profiles and prints one warning: nothing is saved.
4. **Create game passes and developer products**, then paste their ids into
   `src/shared/Config.luau` under `Config.Monetization`. Every id defaults to `0`; an item
   with id `0` is hidden and disabled. Prices are read at run time, never typed in.
5. **Add your UserId** to `Config.AdminUserIds` (in Studio every tester is an admin).
6. Optional: paste image / sound ids into `src/shared/Assets.luau`.

Set by `default.project.json` (already inside the .rbxlx): `Workspace.Gravity = 100`,
`Workspace.StreamingEnabled = false`, `FallenPartsDestroyHeight`, `Players.RespawnTime`,
`StarterPlayer` camera zoom / walk speed, Lighting basics, `TextChatService.ChatVersion`,
`SoundService.RespectFilteringEnabled`. If you paste the scripts into another place by hand,
set **Workspace.Gravity to 100** yourself: `Config.Physics.Gravity` must match it.

## File map

```
default.project.json        Rojo project (service properties + folder mapping)
RagdollSkiJump.rbxlx        built place file
src/shared/                 -> ReplicatedStorage.Shared
  Config.luau               ALL numbers: physics, mountains, upgrades, sleds, rebirth, rewards,
                            codes, monetization ids, onboarding, tunables, admin list
  Assets.luau               named image / sound ids (all 0 = fallback visuals)
  Formulas.luau             shared maths: costs, launch speed, plausibility limits, rewards
  RampPath.luau             mountain geometry as pure maths (builder, client rail, server checks)
  Net.luau                  list of every remote + accessors
  Types.luau, Format.luau   data shapes, number formatting
src/server/                 -> ServerScriptService.Server
  Main.server.luau          bootstrap and player lifecycle
  Remotes.luau              creates every RemoteEvent / RemoteFunction (one place)
  Actions.luau              dispatcher for the single Request RemoteFunction (rate limits)
  DataService.luau          profiles: UpdateAsync, retries, session lock, autosave, BindToClose
  PlayerState.luau          wallet, coin multiplier, leaderstats, public snapshot, UI reveal
  WorldBuilder.luau         procedural map, collision groups, lighting
  JumpService.luau          jump cycle, distance measurement, anti-cheat checks
  Ragdoll.luau, Sled.luau   R15 ragdoll on/off, sled model + rail constraints
  EconomyService.luau       upgrades, sleds, rebirth, settings
  RewardsService.luau       daily streak, daily objectives, weekly chest, codes, playtime
                            gifts, friend boost
  Goals.luau                pure profile logic for daily objectives + weekly chest rollover
  ShowcaseService.luau      what other players see: named record flag on the slope, title
                            above the head (sled paint / trail are applied in Sled.luau)
  MonetizationService.luau  passes + the single ProcessReceipt handler
  LeaderboardService.luau   OrderedDataStore board, record flags
  LiveConfig.luau           remotely tunable table + live coin event (DataStore + Messaging)
  AdminService.luau, Analytics.luau, RateLimiter.luau, Session.luau
src/client/                 -> StarterPlayer.StarterPlayerScripts.Client
  Main.client.luau          builds UI, wires remotes, fallback message if start-up fails
  JumpController.luau       in-run rail, lean, chase camera, shake, speed lines, goal flags
  State.luau, Api.luau, Store.luau, Prices.luau, SoundController.luau, ChatTags.luau
  UI/Theme.luau, UI/Kit.luau          shared theme and builders
  UI/Hud.luau, UI/ResultsPopup.luau   HUD, JUMP button, results
  UI/Panels.luau + ShopPanel, RebirthPanel, RewardsPanel, GoalsPanel (daily objectives,
  weekly chest, milestones), IndexPanel (collection silhouettes, sled paint / trail),
  MiscPanels (codes, settings, leaders), AdminPanel
```

**Reusable core vs game content.** A later game can copy these unchanged or nearly so:
`Remotes`, `Actions`, `RateLimiter`, `Session`, `DataService`, `Analytics`, `LiveConfig`,
`AdminService`, `MonetizationService`, `LeaderboardService`, `Goals`, `Net`, `Format` on the
server / shared side and `Signal`, `State`, `Api`, `Store`, `Prices`, `SoundController`,
`ChatTags`, `UI/Theme`, `UI/Kit`, `UI/Panels` on the client. Game-specific content lives in
`Config`, `Assets`, `Formulas`, `RampPath`, `WorldBuilder`, `JumpService`, `Ragdoll`, `Sled`,
`ShowcaseService`, `JumpController` and the individual panels.

## How it works (decisions worth knowing)

- **One mountain per rebirth tier**, six in total, side by side. Ramp Height does not change
  geometry: it moves the start point further up one long in-run (stripes every 5 levels).
  Players share mountains; characters, ragdolls and sleds are in collision groups that do
  not collide with each other.
- **In-run is a rail, not free physics.** The server seats the player on a sled held by a
  `LinearVelocity` + `AlignOrientation`. The owning client steers those constraints along
  the mathematical ramp path with `speed = accel * t`, then applies the launch velocity at
  the lip. Launch speed is therefore exactly `Formulas.launch()`, which keeps the economy
  predictable and gives the server a precise number to check against.
- **The server never accepts a distance or coin value.** It ragdolls the character, samples
  the replicated position 10 times a second and measures horizontal distance from the lip to
  the resting point (or timeout / finish wall). It rejects jumps that launch too early, too
  fast or away from the lip, or that break an energy bound
  (`speed^2 <= launch^2 + 2 g * height lost`, with margins), and clamps the final distance
  to `Formulas.maxPlausibleDistance`.
- **Gravity is 100** (not 196.2) for longer, floatier flights.
- **Mega Launch** charges are used automatically on the next jump.
- **Part budget:** about 1,450 anchored primitives for the whole map (printed at start-up),
  shadows off, no textures, three small particle emitters per active jumper.

## Tuning guide

All in `src/shared/Config.luau`. The comment at the top holds the tuning table.

| Want | Change |
| --- | --- |
| Faster / slower early game | `Upgrades.*.baseCost`, `Coins.PerStud` |
| First rebirth sooner / later (target 30-45 min; model says 27-38 min with ~4 s between jumps) | `Rebirth.BaseCost` (80,000), `Upgrades.*.growth` (1.30), reward factors in `Milestones` / `Playtime` / `QuestRewardFactor` / `Weekly` |
| When the Air Boost mechanic unlocks | `AirBoost.UnlockJumps` (70 jumps, about minute 20-25) |
| Daily objectives, weekly chest, milestones, titles, paints, trails, badges | the matching tables in `Config` |
| Later rebirths | `Rebirth.CostGrowth`, `Rebirth.MultiplierBase` |
| Longer flights | `Physics.BaseAccel`, `BaseRunLength`, `PowerPerLevel`, or lower `Gravity` (also in project file) |
| More / less tumbling after landing | `Physics.SlopeFriction`, `RagdollFriction`, `BaseElasticity`, `ElasticityPerLevel` |
| First-jump wow factor | `Onboarding.RookiePower` |
| Mountain size / caps | `Config.Mountains` |
| Anti-cheat strictness | `Formulas.maxPlausibleDistance`, `Formulas.maxPlausibleSpeed` |
| Live, without publishing | admin panel > tunables (`CoinMultiplier`, `DailyRewardScale`, ...) |

The economy table assumes total distance is about 2x the ballistic flight distance. That
ratio is a guess until someone measures it in Studio; if the real ratio is `r`, multiply
`Coins.PerStud` by `2 / r` to keep the pacing.

## First minute (as implemented)

| Time | What happens | Where |
| --- | --- | --- |
| 0-5 s | Character spawns on the lobby platform facing the glowing, pulsing JUMP pad, the gate and the first ramp. Floor chevrons point at the pad. HUD shows only the coin counter and one big JUMP button with a bouncing arrow. No pop-ups. | `WorldBuilder.buildLobby`, `Hud`, `JumpController.decoratePad` |
| 5-10 s | Tapping JUMP (or E / gamepad X, or walking onto the pad) seats the player on a sled at the top of the ramp automatically. | `JumpService.startJump` |
| 10-30 s | ~4 s in-run, launch with FOV kick and speed lines, ragdoll flight and tumble. The first jumps get a hidden launch boost so jump one goes far. Results pop up instantly: distance count-up, coin burst, NEW BEST confetti. | `Config.Onboarding.RookiePower`, `ResultsPopup`, `Hud.coinBurst/celebrate` |
| 30-45 s | 2.5 s after landing the results show the next goal; a green GOAL flag stands just beyond the landing and a blue BEST flag at it. The shop button appears with a pointing arrow as soon as the first upgrade is affordable (normally right now). | `Formulas.nextGoal`, `JumpController.refreshFlags`, `PlayerState.refreshOnboarding` |
| 45-60 s | 5 s after the first landing the free gift appears: Ramp Height +2 and 60 coins (granted server-side with the landing). JUMP AGAIN is one tap. | `JumpService.finishJump`, `ResultsPopup` |
| < 5 min | First paid upgrade: the cheapest costs 40 coins and the first jump pays roughly 300. | `Config.Upgrades` |

Progressive reveal (saved in `profile.onboarding`, sent as `state.ui`):

| UI | Appears when |
| --- | --- |
| Coin counter, JUMP | always |
| Best pill | after the first landing |
| Shop button (+ arrow until first purchase) | first upgrade is affordable |
| Rebirth button | coins reach 50% of the rebirth cost (or after a rebirth) |
| "Next upgrade" progress bar under the coin counter | after the first landing |
| Rewards, Goals, Index, Leaders, Settings (holds Codes and Invite), Admin, multiplier pill, event banner | onboarding complete: 3 jumps and a jump using a bought upgrade (or 8 jumps) |
| BOOST button (mid-air only) | Air Boost unlocked at 70 lifetime jumps |
| Passes / Coins shop tabs, Instant Rebirth, VIP sled prompt | onboarding complete AND (second session OR 5 minutes into the first), only between rounds, only if ids are set |

Nothing opens by itself, ever. Daily rewards and claimable goals only add a small dot on
their HUD button. Purchase prompts open only when the player taps a buy button, so a
dismissed prompt is never shown again unless the player asks for it.
Teaching is done without tutorial text: pad glow, arrows that disappear after first use,
spawn orientation, automatic seating, one primary button.

Analytics (all server-side through `server/Analytics.luau`, every call in `pcall`, no
personal data). Every event carries the game version (`Config.GAME_VERSION`) and a
"time since join | time since controls" bucket in its custom fields.

Onboarding funnel (`LogOnboardingFunnelStepEvent`, always sent in this order, once per player):

| Step | Sent when |
| --- | --- |
| 01_PlayerJoined | profile loaded |
| 02_CharacterReady | first character spawned |
| 03_ControlsAvailable | client UI built and first state received |
| 04_FirstObjectiveVisible | JUMP button on screen |
| 05_FirstInteraction | first jump started |
| 06_FirstSuccess | first landing measured by the server |
| 07_FirstReward | first results screen shown |
| 08_SecondInteraction | second jump started |
| 09_FirstUpgradeAffordable | coins reach the cheapest upgrade (shop button appears) |
| 10_FirstUpgradePurchased | first upgrade bought with earned coins |
| 11_FirstUpgradeUsed | first jump after that purchase |
| 12_FirstMajorMilestone | onboarding complete |

Progression custom events (not in the funnel): `13_NextAreaUnlocked` (first rebirth),
`14_CollectionStarted` (first distance badge), `17_ReturningPlayer` (first jump of a later
session). Commerce custom events, kept apart from onboarding: `15_ShopOpened`,
`16_PurchaseCompleted` (detail `pass=...` / `product=...`), `PassPromptShown`,
`ProductPromptShown`. Other custom events: InvitePromptShown, IndexOpened, GoalsOpened,
DailyClaimed, CodeRedeemed, PlaytimeClaimed, QuestClaimed, WeeklyClaimed, MilestoneReached,
AirBoostUnlocked, Rebirth, AdminEventStarted. Coins are logged as economy source / sink
events.

## Goals at every timescale

| Timescale | Goal | Where it is shown |
| --- | --- | --- |
| Seconds | next distance target | green GOAL flag on the slope, goal row on the results |
| Minutes | next upgrade (or the rebirth once upgrades are capped) | progress bar under the coin counter |
| Session | jump milestones at 5 / 15 / 30 / 60 / 100 ... jumps, playtime gifts at 2 / 5 / 10 / 20 / 30 min | results bonus row, Goals panel, Rewards panel |
| 20-30 min | new mechanic: Air Boost (one mid-air boost per flight) at 70 jumps | results bonus row, BOOST button |
| Day | 3 rotating daily objectives, daily reward (7 days previewed, streak never resets) | Goals panel, Rewards panel |
| Week | distance chest with three tiers | Goals panel |
| Long term | collection index (sleds, mountains, badges, titles, paints, trails as silhouettes), 6 mountains visible from spawn, global leaderboard | Index panel, world |

What other players see of you: a flag with your name at your best distance on your current
mountain, your title above your head, your sled, its paint and its trail.

## First playtest checklist (most likely to need adjusting)

1. **Sled start and rail.** Does the rider sit on the sled at the top and accelerate
   smoothly to the lip? If the sled jitters, lower the `* 10` correction gain in
   `JumpController.startRail`; if it clips the ramp, raise `Physics.SledClearance`.
2. **Rider pose.** `Sled.RIDER_OFFSET` (prone, head first). Adjust height / rotation.
3. **Launch.** Character should leave the lip at 20 degrees with the sled falling away. If
   the server log says "rejected an implausible jump" on honest jumps, loosen the checks in
   `JumpService.launchNow` / `Formulas.maxPlausibleSpeed`.
4. **Ragdoll stability.** Limbs flailing or exploding: lower joint cone angles in
   `Ragdoll.LIMITS`, raise `MaxFrictionTorque`. Limbs sinking into snow: collider size.
5. **Coming to rest.** The ragdoll must stop on the 14 degree slope. If it slides forever,
   raise `SlopeFriction` / `RagdollFriction`; if it stops dead, lower them. Check
   `RestSpeed` / `RestTime` and that results appear within 15-40 s.
6. **Flight / tumble ratio** (see tuning guide) and whether the first jump feels great.
7. **Stand-up after results** (`JumpService.standUp`): character should stand in the lobby
   or go straight back onto a sled on JUMP AGAIN.
8. **Camera.** Offsets and smoothing in `JumpController.cameraStep`; camera returns to the
   normal follow camera in the lobby.
9. **Mobile UI scale.** Device emulator (small phone, tablet): JUMP button size, side
   columns not overlapping the thumbstick area, panels readable, shop rows height.
10. **Lean.** Thumbstick left / right should steer; check the direction is not mirrored.
11. **Obstacles.** Trees / rocks / ice kickers should add bounce, not hard stops.
12. **Distance signs and banners** face uphill / towards the lobby and are readable.
13. **Data save.** With API access on: play, leave, rejoin, values persist; BindToClose
    saves on Stop.

## Release checklist

- [ ] Fresh profile test (new account or delete the `Player_<UserId>` key in
      `RSJ_PlayerData_v1`): timeline above holds, no pop-ups, only JUMP + coins at start.
- [ ] Studio Play test: one full cycle, upgrade purchase, rebirth (lower `Rebirth.BaseCost`
      temporarily), data save and reload.
- [ ] Mobile emulator with **sound off**: the game is understandable without audio.
- [ ] Tutorial hints hidden (set `jumpArrow` / `shopArrow` / pad arrow invisible): still
      understandable.
- [ ] Death, Reset Character, respawn and rejoin during lobby, in-run, flight and results:
      HUD and JUMP always come back, no stuck camera, no lost data.
- [ ] Empty server: everything works alone (leaderboard shows local or stored records,
      no friend boost, no errors).
- [ ] Multi-client test (2+ players): no collisions between players, sleds, ragdolls.
- [ ] Screenshots of the spawn view and of the first reward screen.
- [ ] Passes / products created, ids pasted, test purchases in Studio: reward applied once,
      survives rejoin; ids left at 0 hide the item.
- [ ] Admin event: server-only and all-servers, banner countdown, stop.
- [ ] Analytics: funnel steps arrive in order in the Creator Dashboard.
- [ ] Part count printed by `[WorldBuilder]` is acceptable on a low-end Android device.

### Every "what now?" moment to watch for

- Spawned, did not notice the JUMP button (arrow, pad, chevrons should cover it).
- In the in-run: nothing to press (intended, ~4 s; check it does not feel dead).
- In flight: lean is undiscovered (no prompt on purpose; consider a subtle stick hint).
- Landed but still sliding slowly: waiting for the results (rest detection too slow?).
- Results shown: JUMP AGAIN vs UPGRADE vs LOBBY (LOBBY is hidden during onboarding).
- Shop opened with not enough coins for anything (the HUD bar shows how far the next one is).
- Air Boost just unlocked: is the BOOST button noticed mid-air?
- Codes and Invite live inside Settings: are they found?
- All upgrades at the tier cap but far from the rebirth cost (rows say "MAX", the Rebirth
  button shows progress).
- After a rebirth: coins and upgrades are zero on a new, taller mountain.
- Reached the finish wall: nothing further to gain on this tier.
- Results auto-return to the lobby after 25 s of doing nothing.
- "Jump not counted" (server rejected the jump): the player is not told why.
- Data failed to load: the player is kicked with a message.

### Untested features (all of them: nothing here has been run)

Static checks passed, but none of this has executed in Roblox:

- Procedural world placement, orientations of signs / wedges / banners, part count.
- Sled rail, launch hand-over, network ownership behaviour, sled detaching.
- R15 ragdoll build / restore, colliders, joint limits, resting on the slope.
- Server distance measurement, rest detection, anti-cheat thresholds (false positives).
- Camera, FOV, shake, speed lines, lean direction, goal flags.
- All UI layout on real devices, gamepad navigation, fallback visuals.
- DataStore load / save / session lock / BindToClose, in-memory fallback.
- ProcessReceipt, pass verification, price lookup (no pass or product exists yet).
- OrderedDataStore leaderboard, record flags, MessagingService events, tunables.
- Daily streak, codes, playtime gifts, friend boost, invite prompt.
- Daily objectives (rollover, progress, claims), weekly chest, jump milestones.
- Air Boost: the push itself, the server's widened limits, the BOOST button.
- Named record flags, titles above heads (may overlap the name tag), sled paint / trail.
- Index panel layout inside a scrolling frame, Goals panel layout.
- Lighting technology "Future" set through the project file.
- TextChatService VIP tag and system messages.
- AnalyticsService events.
- Economy pacing (from an offline model with an assumed tumble ratio).

## Tooling used for the static checks

- `luau-compile` on every file (syntax).
- `luau-lsp analyze` with Roblox type definitions and a Rojo sourcemap (strict mode).
- `selene` (Roblox std), `stylua` (formatting), `rojo build`.

To repeat: `rojo sourcemap default.project.json -o sourcemap.json`, then
`luau-lsp analyze --definitions=globalTypes.d.luau --sourcemap=sourcemap.json src`,
`selene src`, `stylua --check src`.
