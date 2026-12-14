# Handoff for Astra: Roblox games project

Date: 14 December 2026. Written by Claude (cloud session with no access to Roblox Studio).

## 1. What exists

| Item | Location | State |
|---|---|---|
| Game 1: Ragdoll Ski Jump | `roblox-game/ragdoll-ski-jump/` | Code complete, statically checked, **never run in Studio** |
| Place file | `roblox-game/ragdoll-ski-jump/RagdollSkiJump.rbxlx` | Built with Rojo 7.6.1 from the final code |
| Development report (section 18 deliverables, scorecard) | `roblox-game/ragdoll-ski-jump/DEVELOPMENT_REPORT.md` | Self-score 54/100, held down because nothing has run |
| Setup and tuning guide | `roblox-game/ragdoll-ski-jump/README.md` | Includes first-minute timeline, release checklist, untested list |
| Prompt for a Studio-connected agent | `roblox-game/ragdoll-ski-jump/STUDIO_AGENT_PROMPT.md` | Ready to paste |
| Project standards | `roblox-game/FIRST_MINUTE_STANDARDS.md`, `roblox-game/ROBLOX_GAME_DESIGN.md` | Astra's two documents, saved as supplied |
| Shared UI icons (coin, shop, rebirth, daily gift, codes) | `roblox-game/shared-ui-kit/` | PNG files, not yet uploaded to Roblox, not yet wired in |
| Market research report | `reports/Roblox fast money game playbook.md` | Twelve concepts, economics, discovery rules, policy |
| Research notes | `research_notes/Roblox fast money game playbook/` | Eight files with sources |

Everything is on branch `claude/focused-shannon-bnboij` of SX-Studio/SecretXperience (draft pull request 4).

## 2. What has and has not been verified

**Verified (static only):** all 48 Luau files compile; strict type analysis with Roblox definitions reports 0 findings; selene 0 warnings (with an approximate Roblox std, so weaker than normal); StyLua clean; Rojo build succeeds; no deprecated or unsafe APIs found by scan.

**Not verified (everything that needs Studio):** the game has never been opened or played. Physics feel, ragdoll stability, distance detection, camera, mobile layout, data saving, purchases, leaderboard, cross-server events, analytics and chat tags have never executed. The economy model assumes tumbling doubles flight distance; that is unmeasured.

Do not describe this game as tested or production-ready.

## 3. The game in one paragraph

Players tap JUMP, slide down a ski ramp on a sled, launch, and tumble down a mountain as a ragdoll. Distance pays coins; coins buy Ramp Height, Wax, Launch Power and Bounce upgrades and better sleds; rebirth unlocks a taller mountain (six tiers) with a permanent multiplier. The world and the whole interface are created by code at run time, so the place looks empty in the editor until Play is pressed. First jump is designed to start within 10 seconds, with a hidden first-jump boost, a free gift before the 60-second mark, progressive interface reveal, and no pop-ups or offers during onboarding.

## 4. Next steps, in order

1. **Open and play.** Open `RagdollSkiJump.rbxlx` in Roblox Studio, press Play, and capture the Output window. Fix start-up errors first.
2. **Enable data saving in Studio.** Game Settings → Security → Enable Studio Access to API Services. Set avatar type to R15 only.
3. **Work the first-playtest list** (most likely problems, in the order the builder expects them):
   1. Sled on the ramp: jitter, rider pose, hand-over at the lip.
   2. Server anti-cheat thresholds rejecting honest jumps, including after Air Boost.
   3. Ragdoll stability, colliders, standing back up.
   4. Rest detection timing (results too early or too late); measure the real tumble ratio and retune the economy from it.
   5. Camera, lean direction, speed lines.
   6. Phone layout: Index panel, Goals panel, shop rows, shop arrow, next-upgrade bar versus results popup.
   7. World orientations: signs, wedges, banners, flags.
   8. Player titles overlapping the name tag.
   9. Live services: DataStore session lock and save, ProcessReceipt and passes, leaderboard, MessagingService, analytics fields, chat tags.
   10. Funnel quirk: a player force-completed after 8 jumps without buying logs step 12 late.
   11. Example code `LAUNCHPARTY` has an expiry date in the past.
4. **Run the release checklist** in `FIRST_MINUTE_STANDARDS.md` with a fresh profile, phone emulation, sound off.
5. **Publish** (a human approves this). Then create the passes and developer products on the Roblox account and paste their IDs into `src/shared/Config.luau` under `Monetization`. Every ID is 0 now, which hides the item. Suggested price tiers are in the config comments. Prices are read at run time; never hard-code them.
6. **Add art.** Upload the five icons and put their asset IDs in `src/shared/Assets.luau`. Take the game icon and thumbnails as in-game screenshots so they match the gameplay.
7. **Measure.** Watch the onboarding funnel (`01_PlayerJoined` to `12_FirstMajorMilestone`), first-play bounce under 60 s and at 61-180 s, session length and day-1 retention. Change one variable at a time.

The fastest route for steps 1-4 is an AI agent connected to Studio through the built-in Studio MCP server on the owner's Windows PC, using `STUDIO_AGENT_PROMPT.md`. For OpenAI tooling that means Codex CLI via Studio's Quick connect. A browser chat cannot see or run the game.

## 5. Decisions waiting for a human

- **Economy:** first rebirth is modelled at roughly 27-38 minutes; `Rebirth.BaseCost` was raised from 60,000 to 80,000 to compensate for the added goal rewards. Confirm after measuring real jumps.
- **2x Launch Power pass** lets paying players jump further and so rank higher on the leaderboard. Keep, or change it to a non-competitive benefit.
- **HUD:** Codes and Invite were moved inside Settings to keep four tappable buttons per side.
- **Admin list:** add the owner's Roblox UserId in the config to get the live-event panel.

## 6. How to build games 2 to 10 on this core

Reuse (documented in the README as core): DataService, Session, PlayerState, Remotes, RateLimiter, Actions, Analytics, LiveConfig, MonetizationService, RewardsService, Goals, LeaderboardService, AdminService, and on the client Api, State, Store, Prices, Signal, SoundController, UI Theme/Kit/Panels/Hud shell.

Replace per game: Config content, Formulas, WorldBuilder, the main-action modules (here Sled, Ragdoll, JumpService, JumpController, RampPath), and content panels.

Rules: prove the core in Studio with game 1 before copying it; reuse code, never the map, names or art (near-identical re-uploads are suppressed and prohibited); write the first-minute timeline and the "player wants to do ___ because ___" sentence before coding; follow both standards documents.

Suggested order from the research report: Melt a Frozen City, Don't Look Away, then one Lunar New Year game by 30 January 2027. The owner also has a concept called Fish Up a Dinosaur and two earlier prototypes that are not in this repository and have not been reviewed here.

## 7. Constraints to keep in mind

- **Money timing:** cash-out needs 30,000 Earned Robux and is limited to one request a month; a first payout is realistically 5-8 weeks after a selling game launches.
- **Publishing gate:** a new game is shown only to age-checked 16+ players until it gets 100 plays from highly engaged players within 60 days; reaching under-16s also needs ID verification, 2-step verification and Roblox Plus/Premium or a refundable 1,000 Robux fee per game. Figures are from the research notes (docs dated 11 December 2026); confirm on the publishing screen.
- **Ads do not feed ranking;** only organic Home players count.
- **ForgeGUI credits are spent** (154 left, images cost about 1,600-2,200 each, refill shown as 14 January 2027). The games do not depend on it.
- **Paid random items** are not used; adding them requires published odds and PolicyService checks.

## 8. Reference

- Masty, First Minute Maxxing: https://youtu.be/w7mWQootV8k
- Masty, Average Playtime Maxxing: https://youtu.be/IwgTGFwk99M
- Masty, Retention Maxxing: https://youtu.be/t5Q3XT1xYAc
- Roblox discovery docs: https://create.roblox.com/docs/production/promotion/discovery
- Roblox Studio MCP docs: https://create.roblox.com/docs/studio/mcp

## Update 2026-12-14: playtest pass 1

The owner played the first build in Studio and reported four things: it needs to look better, the controls are unclear, hitting the end wall showed "run not counted" and forced a restart, and they wanted more courses. All four were addressed in code. **None of this pass has been run in Studio yet.**

- **End-wall bug.** Cause found by reading the code, not by reproducing it: ragdolls roll instead of slide, so every run reached the bottom; the server's speed check then flagged the run and paid nothing. Rejection is removed. The server now pays `min(distance, honest cap)`, and reaching the bottom pays the full slope with a x1.5 bonus. A new `Physics.SnowDrag` (60) is meant to stop early runs on the slope.
- **Controls.** Device-specific hint chips, touch hold-buttons in flight, a "How to play" page in Settings.
- **Courses.** Seven themed mountains, each with one gimmick, in `src/shared/Courses.luau`. Second course unlocks at a 500 m best; the rest unlock by rebirth.
- **Visuals.** Themed slopes, scenery, lobby, per-course lighting. About 3,300 parts (estimate), up from about 1,450.
- **Icons.** Five shared icons are uploaded, approved by Roblox moderation, and wired in. IDs are in `shared-ui-kit/ASSET_IDS.md`.

Static checks on 52 files (compile, strict type analysis, lint, format, build) all pass.

### Test first in Studio

1. Do early runs stop on the slope? If they still reach the wall, raise `Physics.SnowDrag` (try 80); if they stop dead, lower it (try 45).
2. Does the paid distance match the distance shown in flight?
3. Clearing a mountain: bonus and card appear, the body stays inside the end wall, the card survives a respawn.
4. Each course's gimmick, and whether the night, volcano and moon themes are too dark.
5. New UI on a small phone: course pill, hint chips, touch buttons, course grid.
6. Frame rate on a phone profile. `DECOR_CLUSTERS` in `WorldBuilder.luau` is the quick lever.

The economy numbers are estimates on the old model, not a new simulation. Full detail is in `ragdoll-ski-jump/README.md` under "Playtest pass 1".
