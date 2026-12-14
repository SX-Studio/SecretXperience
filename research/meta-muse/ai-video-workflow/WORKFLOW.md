# Lock, then spend: our production workflow (v1, 2026-12-02)

Built from `STUDY-2-BLENDER-PREVIZ.md` (block the scene in 3D, then generate) and `STUDY.md` (stills before video, draft before final), on top of what we already do for Social Ripple. Content rules stay in `../social-ripple/CONTENT-STANDARDS.md`; this file is about the order of work.

## The rule

**Nothing expensive gets made until its cheap version has been watched and approved.** Expensive means a paid generation, a long render, or hours of detailed drawing. Each stage below produces something small that can be judged in a minute, and a stage that fails is fixed there, not three stages later.

## Two layers

- **Structure:** the shot list and the blockout. Camera, cuts, timing, who stands where. Grey boxes.
- **Style:** the reference sheets and one style frame. Who it is, where it is, what it looks like.

"The clip gives the camera, the timing and the positions. The sheets give the look." They are made separately and can be swapped separately: the same blockout works for another character, and the same character sheet works in every shot. A blockout of a signature move (a sprint, a transformation, a punch) is a reusable master.

## The pipeline

| # | Stage | What gets made | Made with | Gate before moving on | Cost |
|---|---|---|---|---|---|
| 0 | Research | Facts pack with sources | `RESEARCH.md` per batch | Every claim checked against its source | $0 |
| 1 | Script and voice | Lines, narration, character voices, word timings | `vo.sh`, Kokoro | Length; the hook; the loop; the study in one short line inside the story | $0 |
| 2 | Shot list | Each shot's seconds, size, camera move, who is in frame, and its END state | A `shot.json` per shot or take | Reads as a story on paper; cuts sit between words | $0 |
| 3 | **Blockout** | A grey clip with the real camera and cuts | `tools/blockout.py` for 3D camera shots; the Shorts kit with text off for 2D acting beats | Watched against the voice: first frame, every cut, the loop join | $0, minutes |
| 4 | Style layer | Reference sheet per character, location sheet, one style frame | Our rig and engine | The name-covered test (standards 6d) | $0 |
| 5 | Picture | The finished shots | **Route A:** our engine. **Route B:** generated from blockout + sheets + prompt | Route B only: a yes to the stated cost before every paid generation | A: $0. B: see below |
| 6 | Finish | Hook band, captions, plates, study labels, charts, sound, mix, loop | Our engine and `mix.py` | Voice-first balance; −14 LUFS | $0 |
| 7 | Check | Our own render, watched frame by frame | `watch-video`, `dissect-video` | The pre-publish checklist | $0 |
| 8 | Publish and learn | Upload kit in chat; stats after a day into the results log | | | |

Commit after every stage. The article's version of this is "Save a backup copy of the file after every stage."

**Always ours, never generated:** every word on screen, every chart, the narration, the character voices, the sound effects and the mix. Generated shots are made as a text-free world with their sound off.

## Route A or Route B, shot by shot

Route A is the default and costs nothing. A shot goes to Route B only when it needs something our engine can't draw well:
- the camera travels through 3D space: an orbit, a chase, a whip, a rise;
- the effect is the point: water, fire, energy, dust, crowds, destruction.

A shot stays on Route A when it carries words or numbers, when it is a study beat, or when our rig already does it well. Whether anime character shots can go to Route B at all depends on the first answer from the pilot below.

A generated shot comes back at 24 fps. In the edit it is scaled to 1080×1920 and conformed to our 30 fps.

## Blockout conventions

- Vertical 9:16, 720×1280, 24 fps for anything going to a generator.
- **Hero:** red front, black back, green sides, yellow fists. **Everyone else:** one flat colour each, written in the shot spec; a bright panel marks a stand-in's face.
- **The set gives direction:** windows on the left wall, doors on the right, a checker floor with 1 m squares so speed reads.
- Keep it dumb: no costume, no face, no text, no timecode on the reference clip. A review copy can carry timecode and the voice.
- One spec (`shot.json`) per shot or take, committed next to its clip.

Build one: `python tools/blockout.py SHOT.json OUTDIR` (add `--still 0,1.5,3.2` to check frames first). It needs a Python 3.13 venv with `pip install bpy`.

## The generation prompt

`PROMPTER.md` stays the base for prompts without a video reference. With a blockout, the prompt takes the shape from Study 2:

1. Title and logline: what happens, the seconds, 9:16, "video-to-video pass driven by @Video 1".
2. Active references. One line each: what it defines, what it does not. The video owns the whole camera path and all timing. Say what each colour stands for. Say that nothing of the blockout's look carries over.
3. Style, taken from the style frame. Camera: "follow @Video 1 one-to-one; if text and video seem to conflict about motion, the video wins."
4. Rules that can be counted: how many figures, how many hits, who never leaves the floor.
5. Action timing by the second, each beat ending with an END state.
6. Audio: none. We add sound in the edit.
7. Hold for the full timeline: the few rules that matter most, repeated.
8. Negative: boxes, flat colours, stiff dummy motion, extra figures, any text.

Every prompt is written out in full and reviewed before anything is generated (a standing rule). `pilot-sprint-punch/PROMPT.md` is the worked example.

## Money rules for Route B

1. Nothing is generated without a yes to a stated cost.
2. Draft at 480p first. Final once. One clip per request.
3. Short shots, 5 to 10 seconds, not a whole Short in one go.
4. Three misses on the same shot means the blockout or the prompt is wrong. Fix that; don't keep rolling.
5. Paid shots go only into formats that already hold viewers.

## Two ways to buy generations

| | fal.ai | Higgsfield |
|---|---|---|
| How you pay | Per second, no subscription | Monthly plan: Plus $59 (1,200 credits) is the lowest with Seedance 2.5 |
| A 5 s shot with a blockout | About $1.25 as a 480p draft, $2.75 at 720p, $6.80 at 1080p | 35 credits at 720p, 80 at 1080p; a draft is about 15 |
| Who presses the button | Claude, from the session, after your yes | You on higgsfield.ai, or Claude through their connector (credits always deducted) |
| What it needs from you | An account with a few dollars on it and an API key, entered in a secure form that Claude never sees | A paid plan; for the connector, adding it in Claude's connector settings |
| Extra | | The Blender plugin and Bridge, for working in Blender on your own computer |

For a first test fal is the cheaper way in. A subscription only makes sense once we know the shots are worth making every week.

## The pilot (about $5 to $7 on fal, or about 80 Higgsfield credits)

One 5-second shot, already blocked: `pilot-sprint-punch/`. Three 480p drafts at most, then one 720p final.

It answers five questions:
1. Does the model render our drawn anime character from our sheet, on-model? (A refused generation is refunded.)
2. Does it follow a vertical blockout beat for beat?
3. Does it match our ink look from one style frame?
4. Does the punch land on the frame we blocked?
5. Next to the same shot from our hero rig, is it better by enough to pay for?

What follows from the answers:
- **Yes to 1, 2 and 5:** one generated hero shot per Short, on the signature move, and we compare "stayed to watch" with the batch before.
- **No to 1:** anime character shots stay on our rig. Route B is kept for shots without them: places, effects, and our own crew.
- **No to 2 or 5:** Route B is shelved and nothing more is spent.

Still to make before the pilot can run: the character's sheet in reference form (front, three-quarter, back and face on flat mid-grey, no labels) and one style frame from our engine. Our rig has no back view yet, and the last second of the pilot shows the hero's back.

## What changes today, at no cost

- A shot list with END states before any scene is built.
- A blockout for any shot that has a 3D camera idea, checked against the voice before detailed work starts.
- Briefs and prompts use the lock wording: what each reference defines, rules that can be counted, a text-free world.
- A commit after every stage.

Without a generator this gives tidier planning, not better pictures. The step up in picture quality is Route B, and that is what the pilot is for.

## Who does what

- **You:** pick the topics, say yes or no to any spend, upload, send the stats.
- **Claude:** everything else, and shows its work at each gate.
