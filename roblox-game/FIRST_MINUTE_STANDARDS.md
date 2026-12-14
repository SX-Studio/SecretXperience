# First-minute standards for every Roblox game in this project

Source: Astra's analysis of the transcript of Masty's video "First Minute Maxxing: Why Players Leave Your Roblox Game in 60 Seconds" (https://youtu.be/w7mWQootV8k), cross-checked by Astra against Roblox's discovery documentation. The video's numbers are one creator's reports, not algorithm thresholds.

## First-minute timeline

| Time | What must happen |
|---|---|
| 0-5 s | Spawn directly into gameplay, facing the first objective, controls ready. |
| 5-10 s | The player performs the main action the title advertises. |
| 10-30 s | First exciting reward, with clear visual feedback and a meaningful result. |
| 30-45 s | The next achievable objective is revealed. |
| 45-60 s | A useful free gift, ability or boost. |
| 1-2 min | The player understands what they are doing, why, and what they are working towards. |
| 2-5 min | The loop repeats and the first upgrade is affordable through normal play. |
| 5-10 min | Further mechanics appear as they become relevant. |

## Rules

**Game design**
- Start with the most entertaining mechanic; make the first success impressive; keep early difficulty forgiving.
- One mechanic, one primary button, one objective at a time.
- Teach through play and visual cues (glow, arrows, paths, auto-equip), not text. Remove guidance once used.
- Show desirable long-term progression from the start (locked areas, big rewards, other players' collections).
- Every game completes the sentence: "The player wants to do ___ because ___."
- Enjoyable in an empty server.

**Interface**
- Zero unsolicited pop-ups on join. No mandatory intro, no long instructions.
- Reveal UI progressively: main action first, shop when the first upgrade is affordable, rebirth when relevant, daily rewards and optional offers after onboarding.
- Works on phone, desktop and controller; understandable with sound off; controls always reappear after respawn.

**Monetization**
- Nothing paid in the opening minutes. Give value first; offer products when their benefit is understandable; prompt only between rounds.
- Free progression stays enjoyable. Server-side fulfilment through one ProcessReceipt handler; prices read at run time.

**Performance**
- Target low-end Android. Fast first load, few assets, limited particles, bounded memory.
- If initialization fails, show a clear fallback, never an empty or dead screen.

**Analytics**
- Server-side AnalyticsService onboarding funnel: joined, controls ready, first interaction, first success, first reward, voluntary replay, upgrade affordable, upgrade bought, upgrade used, onboarding complete.
- Optional actions tracked separately. Review by device and acquisition source.

| Symptom | Look first at |
|---|---|
| Low click-through | Thumbnail, title, concept |
| Leaves within 60 s | Loading, performance, broken controls, first impression |
| Leaves at 1-3 min | Objective clarity, tutorial |
| Leaves after first reward | Progression, replayability |
| Good session, poor day-1 | Reasons to return |
| Good retention, low revenue | Product value, pricing, purchase flow |

Change one significant variable at a time, measure, roll back what fails.

## The twelve reasons players leave (audit list)

1. Gameplay does not deliver what the thumbnail promised.
2. Slow loading or poor performance.
3. Too many pop-ups on join.
4. Too much tutorial text.
5. Too many mechanics at once.
6. Players do not understand why they are playing.
7. Players cannot see what they are working towards.
8. Small interface problems make the game feel broken.
9. Tutorial objectives are impossible or unaffordable.
10. Too far to walk before anything fun happens.
11. Unexpected deaths, loud sounds or scares right after joining.
12. Experienced players overwhelm beginners.

## Release checklist

1. Fresh player profile.
2. Roblox Studio Play mode.
3. Mobile controls with sound off.
4. Tutorial hints hidden (the no-text test).
5. Failed actions, death, respawn, rejoin.
6. Empty and populated servers.
7. A stranger can start without help (the "Jimmy test": impatient first-timer, tablet, no sound). Note the second they get confused.
8. Screenshots of spawn and of the first reward.
9. List every possible "now what?" moment.
10. Report every untested feature and known issue.

Never state that a game passed Studio testing unless it was actually run there.
