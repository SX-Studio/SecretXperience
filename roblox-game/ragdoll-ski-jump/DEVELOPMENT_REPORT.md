# Ragdoll Ski Jump: development report

Status: **code complete and statically checked. The author has never run it.** The owner
played the first version once ("runs and is okay") and reported the issues handled in
section 2b; nothing written after that session has been run. Everything below that
describes behaviour describes what the code is written to do, not what has been observed.

Installation and the Studio settings checklist are in `README.md`. A ready-made brief for
an AI agent with Studio access is in `STUDIO_AGENT_PROMPT.md`.

## 1. The game on one page

You lie on a sled at the top of a ski-jump ramp, shoot down it, fly off the lip and turn
into a ragdoll that tumbles down a long snowy slope. The further you get, the more coins
you earn. One cycle takes 15 to 40 seconds.

- **Core action:** one button (JUMP). The in-run is automatic; in the air you can lean with
  the stick, and later fire one Air Boost per flight.
- **Why it is satisfying:** speed build-up, a launch with a camera kick, a floppy tumble
  that is different every time, a distance counter that keeps climbing, coins flying into
  the counter, a flag planted where you landed.
- **Why repeat:** every jump pays for an upgrade (Ramp Height, Wax, Launch Power, Bounce)
  that makes the next jump visibly longer. A green flag always stands just beyond your best.
- **Medium term:** six sleds, jump milestones, daily objectives, a weekly distance chest,
  the Air Boost mechanic at about minute 20-25.
- **Long term:** rebirth (needs the upgrades of the current mountain) moves you to a taller
  mountain with a permanent coin multiplier. Six mountains stand side by side and are
  visible from spawn. A global leaderboard board stands in the lobby and the world record
  is flagged on the slope.
- **What others see:** your name on a flag at your best distance, your title above your
  head, your sled with your paint and trail, your leaderstats (Best, Coins, Rebirths).
- **What can be bought (when ids are set):** 2x Coins, 2x Launch Power, VIP, three coin
  packs, Mega Launch boosters, Instant Rebirth. Nothing random, nothing time-limited.

## 2. Intended first-minute timeline

| Time | Player experience | Implemented by |
| --- | --- | --- |
| 0-5 s | Spawns facing the glowing JUMP pad, gate and ramp. HUD = coin counter + one JUMP button with a bouncing arrow. No pop-ups. | `WorldBuilder`, `Hud`, `JumpController.decoratePad` |
| 5-10 s | Taps JUMP (or E / gamepad X / walks onto the pad): seated on the sled automatically. | `JumpService.startJump` |
| 10-30 s | In-run about 4 s, launch, ragdoll flight. Hidden rookie boost makes jump one go about 300 m. Results: distance count-up, coin burst, NEW BEST confetti. | `Onboarding.RookiePower`, `ResultsPopup` |
| 30-45 s | Goal row on the results, GOAL flag just beyond the landing, "next upgrade" bar, shop button with arrow (first upgrade is already affordable). | `Formulas.nextGoal`, `PlayerState.refreshOnboarding`, `Hud` |
| 45-60 s | Free gift: Ramp Height +2 and 60 coins, so jump two starts higher. | `JumpService.finishJump` |
| under 5 min | First coin-paid upgrade (cheapest costs 40; the first jump pays about 300). | `Config.Upgrades` |

UI is revealed by the saved onboarding stage: shop when an upgrade is affordable, rebirth
at 50% of its cost, everything else after onboarding (3 jumps including one with a bought
upgrade, or 8 jumps), store tabs only after onboarding and five minutes (or a later
session), and only between rounds.

## 2b. Playtest pass 1

The owner played the first version once: it ran and was "okay". Four requests followed
(end-wall bug, control guidance, visual upgrade, more courses). What was done, and the
root cause of the bug, is in the README section "Playtest pass 1". In short: ragdolls roll
and never stopped, so every run reached the bottom; the server's speed model flagged those
runs and reported them as rejected. Rejection no longer exists, the bottom of the slope
pays a summit bonus, and a snow drag makes runs end on the slope. The cause was found by
reading the code; it has not been reproduced or the fix verified in Studio.

## 3. Progression curve

All numbers come from an offline Python model, not from play. The model assumes the tumble
roughly doubles the ballistic flight distance, that the player always buys the cheapest
upgrade, and only about 4 seconds between jumps. Real sessions will be slower.

Upgrades: cost = floor(base x growth^level).

| Upgrade | Base | Growth | Effect per level | Cap on mountain 1 to 6 |
| --- | --- | --- | --- | --- |
| Ramp Height | 40 | 1.30 | +12 studs of in-run | 20 / 25 / 30 / 35 / 40 / 45 |
| Wax | 50 | 1.30 | +7.5% acceleration | same |
| Launch Power | 65 | 1.30 | +7.5% launch energy | same |
| Bounce | 150 | 1.50 | more elastic tumble | 10 / 12 / 14 / 16 / 18 / 20 |

First rebirth, minute by minute (model; ranges = jump income only to claiming every reward):

| Minute | Jumps so far | Typical distance | Coins per jump | Next upgrade costs |
| --- | --- | --- | --- | --- |
| 0.25 | 1 | about 320 m (boosted) | about 320 | 40 |
| 5 | 19 | 900-1,100 m | 900-1,100 | 900-1,500 |
| 10 | 34-36 | 1,400-1,700 m | 1,400-1,700 | 2,600-4,300 |
| 15 | 49-51 | 1,700-2,100 m | 1,700-2,100 | 4,300-5,800 |
| 20 | 63-66 | 2,000-2,300 m | 2,000-2,300 | 5,800-7,600 |
| 27-38 | 81-115 | about 2,300 m | about 2,300 | rebirth: 80,000 |

The next upgrade is never more than about three jumps away. Upgrades hit the cap around
minute 20-30; after that the HUD bar tracks the rebirth cost.

| Rebirth | Cost | Coin multiplier after | Model jumps | Model minutes | Slope length |
| --- | --- | --- | --- | --- | --- |
| 0 to 1 | 80,000 | x2.5 | 81-115 | 27-38 | 2,600 |
| 1 to 2 | 400,000 | x6.25 | 84-119 | 32-44 | 3,900 |
| 2 to 3 | 2,000,000 | x15.6 | 118-128 | 50-55 | 5,600 |
| 3 to 4 | 10,000,000 | x39 | 140-152 | 68-74 | 7,800 |
| 4 to 5 | 50,000,000 | x97.6 | 191 | 105 | 10,500 |
| 5 to 6 | 250,000,000 | x244 | 242-256 | 147-155 | 13,800 |

Rebirths 7 to 10 only raise the multiplier; there is no seventh rebirth mountain.

After playtest pass 1: with `SnowDrag` the estimated tumble ratio is 2.2-2.3 instead of the
model's 2.0, so income is roughly 10-15% above the tables and times correspondingly shorter
(first rebirth estimate 24-34 minutes instead of 27-38). Clearing a mountain pays x1.5 on
that run. The bonus course Pinewood Dash (2,000 m, +10% coins, boost rings) unlocks at a
best of 500 m, which the model reaches in 3-5 jumps. Course gimmicks add an estimated
5-15% distance when hit. These are estimates on top of the old model, not a new simulation.

Other timed content: sleds at 750 / 12,000 / 250,000 / 6,000,000 / 150,000,000 coins
(+5% to +50% coins); jump milestones at 5 / 15 / 30 / 60 / 100 / 200 / 400 / 800 jumps;
playtime gifts at 2 / 5 / 10 / 20 / 30 minutes; Air Boost at 70 jumps; titles at 100 m,
500 m, 1,500 m, rebirth 1, 5,000 m, rebirth 3, rebirth 5; paints and trails by best
distance or rebirth; three daily objectives; weekly chest at 25,000 / 100,000 / 300,000 m
(times the mountain number); daily reward over seven days, streak never resets.

## 4. Monetisation configuration

Everything is in `Config.Monetization`. Every id is 0, which hides the item and disables
its code path. Prices are never hard-coded: buttons show the price returned by
`MarketplaceService:GetProductInfoAsync` at run time.

| Item | Type | Benefit | Suggested tier (a hypothesis to test) |
| --- | --- | --- | --- |
| 2x Coins | pass | doubles jump coins permanently | premium 249-499 R$ |
| 2x Launch Power | pass | doubles launch energy (about 2x flight) | standard 79-149 R$ |
| VIP | pass | chat tag, Royal Comet sled, +50% daily reward | premium 249-499 R$ |
| Snack Sack / Sled Load / Avalanche Vault | product | about 15 / 60 / 250 jumps of coins, scaled to the buyer | entry / standard / premium |
| Mega Launch x3 | product | three single-use +50% energy boosters | entry 19-49 R$ |
| Instant Rebirth | product | rebirth without the coin cost | standard 79-149 R$ |

Rules enforced in code: no prompt at spawn; store tabs do not exist during onboarding or
the first five minutes of a first session; prompts open only from a button the player taps,
between rounds; nothing re-prompts after a dismissal; no countdowns, discounts or scarcity;
nothing random is sold. One idempotent `ProcessReceipt` (purchase ids stored in the profile,
grant confirmed only after a successful save). Passes are verified with
`UserOwnsGamePassAsync` after `PromptGamePassPurchaseFinished`.

Design caveat: the 2x Launch Power pass makes paying players jump further, which also
places them higher on the leaderboard. That is a deliberate but debatable choice.

## 5. Analytics events

Server-side only, wrapped in `pcall`, no personal data. Custom fields on every event:
`CustomField01` = game version, `CustomField02` = "time since join | time since controls"
bucket, `CustomField03` = optional detail.

- **Onboarding funnel** (ordered, once per player): 01_PlayerJoined, 02_CharacterReady,
  03_ControlsAvailable, 04_FirstObjectiveVisible, 05_FirstInteraction, 06_FirstSuccess,
  07_FirstReward, 08_SecondInteraction, 09_FirstUpgradeAffordable,
  10_FirstUpgradePurchased, 11_FirstUpgradeUsed, 12_FirstMajorMilestone.
- **Progression** (custom): 13_NextAreaUnlocked, 14_CollectionStarted, 17_ReturningPlayer,
  Rebirth, MilestoneReached, AirBoostUnlocked.
- **Commerce** (custom, separate from the funnel): 15_ShopOpened, 16_PurchaseCompleted,
  PassPromptShown, ProductPromptShown.
- **Retention** (custom): DailyClaimed, QuestClaimed, WeeklyClaimed, PlaytimeClaimed,
  CodeRedeemed, InvitePromptShown, IndexOpened, GoalsOpened.
- **Economy:** every coin source and sink with transaction type and item sku.

Known quirk: the funnel is strictly ordered, so a player who is force-completed after 8
jumps without buying anything shows step 12 only after steps 09-11 happen.

## 6. Testing

Performed (static only, final run after playtest pass 1 on all 52 `.luau` files, about
11,300 lines; one unused-variable finding from `luau-lsp` and two `selene` findings were
fixed during the pass):

| Check | Result |
| --- | --- |
| `luau-compile` (syntax) | 0 failures |
| `luau-lsp analyze`, strict mode, Roblox type definitions, Rojo sourcemap | 10 findings fixed during development, 0 remaining |
| `selene` | 0 errors, 0 warnings. The official Roblox standard library could not be downloaded here, so a locally generated approximation from the API dump was used; treat this as weaker than a normal selene run |
| `stylua --check` | clean |
| `rojo build` (7.6.1) | `RagdollSkiJump.rbxlx` built |
| Deprecated / banned API scan (`wait`, `spawn`, `delay`, BodyMovers, loadstring) | none |
| API existence check of uncertain members against the current API dump | done for about 20 members |
| Offline economy simulation | results in section 3 |

Not performed by the author: opening the place in Studio, any play session, any device or emulator test,
any multiplayer test, any DataStore or MessagingService call, any purchase, any analytics
delivery, any performance measurement, any playtest with a human.

## 7. Known limitations

- The whole physics feel (rail, launch hand-over, ragdoll, rest detection, tumble length)
  is untuned. The economy assumes a tumble ratio nobody has measured.
- The credit cap may pay an honest run slightly short, or a dishonest one too much.
- `SnowDrag` (60) is a calculated guess. Too low and runs still reach the wall early; too
  high and the tumble is cut short.
- Snow drag, gimmick pushes and low gravity are applied by the owning client. A modified
  client can skip the drag; the server's credit cap still bounds what it can earn.
- About 3,300 parts (was 1,450). Not measured on a low-end phone.
- Falling snow uses the default particle texture (no asset ids), so it reads as sparkles.
- Panels have no drop shadow (a child cannot render behind its parent); borders are glossy
  instead.
- No "hold to tuck" on the ramp: the in-run is a fixed-speed rail.
- The server measures distance from client-owned physics; a determined exploiter can still
  gain within the plausibility bounds.
- UI was laid out by reasoning about scale values, never seen on a screen.
- No art, no sound, no music: every asset id is 0 and coloured fallbacks are used.
- No Roblox badges, no trading, no pets, no private-server features, no localisation.
- Personal record flags exist only while their owner is in the server.
- Titles sit close to the default name tag and may overlap it.
- The weekly "collection" is a distance chest plus a permanent index; there is no rotating
  weekly content.
- Seven-day content depth is thin after the sixth mountain.

## 8. Recommended next experiments

1. Measure the real tumble ratio and time-to-first-landing with `SnowDrag` 45 / 60 / 80,
   then rescale `Coins.PerStud` if needed.
2. Rookie boost on versus off: effect on 05 to 08 funnel conversion.
3. Gift size (ramp +2 and 60 coins) versus none: effect on step 10 within five minutes.
4. Air Boost unlock at 40 versus 70 jumps: effect on 20-minute retention.
5. Rebirth cost 60,000 versus 80,000: share of first sessions that reach 13_NextAreaUnlocked.
6. Offer delay of 5 versus 10 minutes: purchase rate against day-one retention.
7. Price points inside the suggested tiers, one item at a time.

## 9. Assets needing replacement

All 25 entries in `src/shared/Assets.luau` are 0: HUD icons (coin, best, multiplier, shop,
rebirth, daily, goals, index, leaderboard, settings, admin, mega launch, close, plus codes
and invite, which are currently unused), the JUMP
button image, the panel frame, lobby music and seven sound effects (launch, land, coin,
click, upgrade, new best, error). The world is built from plain primitives and the default
particle texture. Nothing third-party is included, so nothing needs licensing yet; whatever
is added must be owned or licensed by the publishing account. Game icon and thumbnails do
not exist.

## 10. Steps that need manual Studio access

1. Open `RagdollSkiJump.rbxlx` (or `rojo serve`), set Avatar Type to R15, enable API
   services, publish to a private place.
2. Play through the README "First playtest checklist" and fix what breaks.
3. Create the three passes and five products, paste their ids into `Config.Monetization`.
4. Put real user ids into `Config.AdminUserIds`.
5. Upload or pick assets and paste their ids into `Assets.luau`.
6. Check the code `LAUNCHPARTY` (it is an example that expired on 1 January 2026) and set
   real codes.
7. Fill in the experience questionnaire, icon, thumbnails and description.
8. Run the release checklist in the README, including two-player and mobile tests.

## 11. Self-assessed scorecard

Scored as the build stands today, unplayed. Where a category depends on feel, the score is
held down because there is no evidence, not because the design is believed to be bad.

| Category | Max | Score | Reasoning |
| --- | ---: | ---: | --- |
| Original and marketable concept | 10 | 6 | Clear, instantly readable fantasy and a title that explains itself, but launch-and-tumble distance games are a crowded genre and nothing here is new to it. |
| First 10 seconds | 10 | 6 | Spawn orientation, one button, arrow and auto-seat are all coded, and the world is built before the player loads. Unverified: load time and whether the pad and button read at a glance. |
| First-minute experience | 15 | 9 | Every step of the required timeline exists, including the hidden boost, the staged reveal and the gift. None of it has been seen running. |
| Core gameplay satisfaction | 15 | 6 | This is the least certain part. Ragdoll tumbling is fun only when the physics are tuned, and they are untuned. No sound at all. |
| Progression and pacing | 10 | 7 | Modelled cost curve with no gap larger than about three jumps, goals at every timescale, a new mechanic at minute 20-25. The model rests on an unmeasured assumption. |
| Long-term retention | 10 | 5 | Daily objectives, weekly chest, forgiving streak, index and ten rebirths exist, but content beyond the sixth mountain is only a bigger number. |
| Social features | 5 | 3 | Named flags, titles, visible sled styles, leaderboard, friend boost, invites. No co-operative or competitive play together. |
| Monetisation potential | 10 | 5 | Complete, honest, configurable store with a safe receipt handler. No products exist and nothing has been purchased in a test. |
| Mobile usability | 5 | 3 | Scale-based layout, large primary button, bottom corners left free, touch / mouse / gamepad paths. Never viewed on a phone. |
| Visual and audio quality | 5 | 1 | Primitives, fallback icons, silence. |
| Performance and reliability | 5 | 3 | About 1,450 anchored parts, few particles, optional systems isolated with `pcall`, session-locked saves. Not measured. |
| **Total** | **100** | **54** | |

By the directive's own bands, 54 is "reconsider". The honest reading is narrower: this is
an unverified build. The score is dominated by three things that static work cannot fix:
the current build has not been run, the physics feel is unknown, and there is no art or audio. A first
Studio session that gets the jump loop feeling good, plus a basic sound and icon pass,
would be the cheapest way to move the largest categories.
