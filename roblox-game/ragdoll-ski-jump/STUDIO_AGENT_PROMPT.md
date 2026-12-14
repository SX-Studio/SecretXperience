# Prompt for an AI agent connected to Roblox Studio (Studio MCP server)

Paste everything below the line into the agent. It assumes the agent can reach an open
Roblox Studio session through the Studio MCP server (run Luau in the edit DataModel, start
and stop playtests, read the Output console) and can read / edit this folder on disk.

---

You are finishing the first playtest of **Ragdoll Ski Jump**, a Roblox game whose code lives
in this folder (`src/`, `default.project.json`, `README.md`). The code was written and
statically checked. Its first version was played once by the owner; the current version
(after "Playtest pass 1" in the README) has **not been run**. Your job is to make one full loop work in
Studio and report honestly what you changed and what is still broken.

## Hard rules

- Do **not** publish the place, change Game Settings that need publishing, create game
  passes or developer products, spend Robux, or change `Config.Monetization` ids without the
  human explicitly approving that step in chat. Ask and wait.
- Do not add third-party assets, `loadstring`, HttpService calls or `require` by asset id.
- Keep the architecture: numbers in `src/shared/Config.luau`, remotes created only in
  `src/server/Remotes.luau`, server authoritative for distance and coins, Luau `--!strict`,
  `task.*` scheduling, Parent set last, no deprecated body movers.
- The files on disk are the source of truth. Whatever you change in Studio, write the same
  change to the matching file in `src/` (or edit the file and re-sync). Never leave a fix
  only inside the Studio session.
- Never claim something works unless you saw it work in a playtest during this session.
  Quote the console line or describe the observation.

## 1. Load the project into the open place

Pick whichever works in this environment and say which you used:

1. If the human has `RagdollSkiJump.rbxlx` open already, use it as is.
2. If Rojo is available: ask the human to run `rojo serve` in this folder and connect the
   Rojo plugin; confirm `ReplicatedStorage.Shared`, `ServerScriptService.Server` and
   `StarterPlayer.StarterPlayerScripts.Client` exist.
3. Otherwise create the instances yourself through the MCP "run code" tool: for every file
   in `src/shared` a ModuleScript in `ReplicatedStorage.Shared`; `src/server` into
   `ServerScriptService.Server` (`Main.server.luau` is a Script named `Main`, the rest
   ModuleScripts); `src/client` into `StarterPlayer.StarterPlayerScripts.Client`
   (`Main.client.luau` is a LocalScript named `Main`, `UI/` is a Folder). Set each
   `.Source` from the file. Then set `Workspace.Gravity = 100` and
   `Workspace.StreamingEnabled = false` (see `default.project.json` for the other
   properties).

Before playing, check and report (do not change without approval if it needs publishing):
Avatar Type is R15; whether "Studio Access to API Services" is on (if it is off the game
prints an in-memory warning and nothing saves, which is fine for the physics work but
blocks step 6).

## 2. First run: read the console

Start a playtest. Read the Output from both server and client. Expected lines:
`[WorldBuilder] built N parts`, possibly the `[DataService] ... in-memory` warning.
Fix every error and every warning that comes from this project's scripts before going on.
After each fix: stop, apply the fix to the file on disk and to Studio, play again.

## 3. Work through the README "First playtest checklist" in order

For each item, observe, adjust the named constant or function, and re-test. Useful probes
you can run from the server command context during a playtest:

- Player state: `require(game.ServerScriptService.Server.DataService).get(game.Players:GetPlayers()[1]).data`
- Start a jump without UI: `require(game.ServerScriptService.Server.JumpService).startJump(player)`
- Give coins for testing: `require(game.ServerScriptService.Server.PlayerState).addCoins(player, 100000, Enum.AnalyticsEconomyTransactionType.Gameplay, "Test")` then `.push(player)`
- Character position / velocity each second while a jump runs, to compare with
  `Formulas.launch(...)` (expected launch speed) and `Formulas.flightDistance(...)`.

Record for three jumps at upgrade level 0 (after the hidden rookie boost has worn off, i.e.
jump 6 onwards, or temporarily set `Config.Onboarding.RookiePower = {}`): launch speed,
flight distance to first contact, final distance, time from JUMP to results. Compute
`final / flight`. The economy assumes 2.0; if it differs, scale `Config.Coins.PerStud` by
`2 / ratio` and note it in the Config tuning comment.

## 4. Goals that must all pass (in one fresh-profile session)

1. **Full jump cycle:** JUMP -> seated on sled -> in-run -> launch -> ragdoll flight ->
   comes to rest -> results popup with a plausible distance and coins -> JUMP AGAIN starts
   the next cycle, and LOBBY / auto-return stands the character up in the lobby.
   The run must stop ON the slope in early jumps (if it reaches the end wall, raise
   `Config.Physics.SnowDrag`; if it stops dead, lower it) and the distance paid must match
   the distance shown while flying. No run may ever be refused.
2. **First minute:** on a fresh profile only the coin counter and JUMP are visible; results
   show NEW BEST, then the goal row, then the gift row; the shop button appears with its
   arrow. No pop-up opens by itself.
3. **Upgrade purchase:** open Shop, buy an upgrade with earned coins, coins drop, level
   rises, the next jump starts higher / launches faster.
4. **Rebirth:** temporarily lower `Config.Rebirth.BaseCost` (or add coins with the probe),
   rebirth, confirm coins and upgrades reset, multiplier increased, the next jump is on
   mountain 2. Restore the original cost afterwards.
5. **Death / reset:** use Reset Character in the lobby, during the in-run, in flight and on
   the results screen. The HUD and JUMP button must come back every time and the camera
   must return to normal.
6. **Data save** (needs API access; ask the human to enable it if it is off): play, stop,
   play again, confirm coins / best / upgrades / onboarding stage persisted. Check the
   console for `[DataService]` warnings.

7. **Later-game systems** (use the probe to set `stats.jumps` / coins instead of grinding):
   daily objectives progress and can be claimed once; the weekly chest fills; a jump
   milestone shows its bonus row; at 70 jumps the BOOST button appears mid-air, works once
   per flight and the run is still paid in full; the Index panel scrolls and a tapped
   paint / trail shows on the next sled; a second test player sees the first player's
   name flag on the slope and the title above the head.

8. **Playtest pass 1 items:**
   - Mountain cleared: with the probe give max upgrades and a Mega Launch, reach the bottom
     of the slope; expect "MOUNTAIN CLEARED!", full slope distance, the x1.5 bonus, and the
     body caught by the end wall. Reset Character while the results card is up: the card
     must stay and JUMP AGAIN must work.
   - Courses: reach a best of 500 m, expect the "NEW COURSE" row and the course pill above
     JUMP; select Pinewood Dash, jump, fly through a ring and feel the push. With the probe
     set `rebirths` 1 to 5 and try each course: ice sheets (no drag), wind gates, geysers,
     cloud cushions, low gravity. Each course should change sky and light when selected.
   - Hints: fresh profile, keyboard then gamepad then touch emulation: chips show the right
     keys; on touch the three lean buttons appear only while flying and steer correctly
     (left button moves the rider to screen-left).
   - Settings > HOW TO PLAY opens.
   - Report the "[WorldBuilder] built N parts" number and the frame rate on a phone profile.

Also run the device emulator once on a small phone and report anything that overlaps or is
too small to tap.

## 5. Out of scope unless the human approves

Publishing, creating passes / products and pasting ids, real purchase tests, cross-server
event tests, changing the economy beyond the PerStud correction above, adding art or audio.

## 6. Final report

- How the project was loaded.
- Each checklist item: worked first time / fixed (what and where) / still broken.
- The measured numbers from step 3.
- Files changed on disk, with one line per change.
- Anything you could not test and why.
