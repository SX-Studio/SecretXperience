# Study 2: Higgsfield AI, "How To Save AI Credits With Higgsfield + Blender (No One Talks About This Workflow)"

Video: https://youtu.be/OiULPvTJ-0E (about 19:47), on Higgsfield's own channel, published 2026-08-28. Studied 2026-12-02. This follows the Dan Kieft study in `STUDY.md`: same vendor, same video model (Seedance 2.5), one step further. Our workflow built on it is in `WORKFLOW.md`.

## How this was studied (read this first)

**The video itself has not been watched end to end.**
- YouTube refused the download from the cloud machine (its "confirm you're not a bot" check). We don't work around that.
- Three short Gemini link-reads gave the length and a rough chapter list. A full Gemini pass was then declined by this session's permission check, so it waits for the user's go-ahead. The Dan Kieft study was watched that way, with `../watch/watch_all.py`.

What the study rests on instead:

| Source | What it gave | How far to trust it |
|---|---|---|
| The presenter's own companion article ([Adil, @adilinthewild, on higgsfield.ai](https://higgsfield.ai/@adilinthewild/blogs/this-blender-higgsfield-ai-workflow-changes-how-you-make-ai-video)) | Every blocking brief and every generation prompt for the five use cases, in full (about 1,000 lines) | First-hand: written by the person who made the video |
| Higgsfield's [plugin page](https://higgsfield.ai/plugins/blender), [launch blog](https://higgsfield.ai/blog/higgsfield-blender-plugin), help centre ([agents](https://higgsfield.ai/creator-hub/help-center/integrations/how-do-i-connect-higgsfield-to-ai-agent), [MCP](https://higgsfield.ai/creator-hub/help-center/integrations/what-is-higgsfield-mcp)), [pricing](https://higgsfield.ai/pricing), [Seedance 2.5 page](https://higgsfield.ai/seedance/2.5), ["why generations fail" blog](https://higgsfield.ai/blog/why-ai-video-generations-fail) | Setup, requirements, credit rules, prices | Official, but a vendor describing its own product |
| A second Higgsfield guide ([sega_cut, 2026-11-16](https://higgsfield.ai/@sega_cut/blogs/build-a-3d-scene-in-claude-make-it-real-in-higgsfield-the-full-guide)) | A shorter version of the same method, with reference-sheet prompts | First-hand |
| fal.ai's [Seedance 2.5 page](https://fal.ai/seedance-2.5) and [reference-to-video endpoint](https://fal.ai/models/bytedance/seedance-2.5/us/reference-to-video) | The same method documented by a second seller of the model, plus pay-per-second prices | Official, another vendor |
| Write-ups: [erikataranto.com](https://erikataranto.com/en/blog/higgsfield-blender), [rar.design](https://rar.design/posts/higgsfield-blender-plugin-guide), [aliteq.com](https://aliteq.com/how-to-save-higgsfield-credits) | Plain-language summaries and a credit-saving guide | Second-hand. Two of them state they earn commission on Higgsfield sign-ups. None ran its own test |
| The thumbnail and three preview stills | A grey Blender render split against the finished photoreal frame, "AI+BLENDER"; the host at a desk; an on-screen list reading "CAMERA PATH / ACTORS" | Seen directly |
| Our own test in the cloud container | Headless Blender blockouts work here (see "What we tested") | Measured |

**Not seen:** the screen recordings, the spoken commentary, the settings panels, the side-by-side "with and without blocking" comparison, and any failures. The chapter times below come from the Gemini reads and are approximate.

**To finish the job:** either the user says to watch it through Gemini, or they put the file (a download or a screen recording) in `video-inbox/` for a full local dissection. Whatever that adds goes into this file.

Approximate chapters: 00:00 intro · 00:50 plugin and Bridge setup · 01:28 one-take action shot · 05:55 dialogue scene · 10:08 camera moves · 13:29 product ad and client revisions · 17:02 car chase and style changes · 19:24 outro.

## The idea in one line

> "The core idea: block the scene in 3D first, then generate."

You decide the camera, the cuts and the timing with grey boxes in Blender, which costs nothing. Then the video model re-renders that exact clip with real characters and places. The article's closing line: "block it in 3D, lock the camera, and make the AI execute your shot instead of rolling the dice."

**Why that saves credits.** A finished clip is charged even when it is wrong. Higgsfield's own blog says so: errors and blocked generations are refunded, but "a clip with drift or broken physics is a finished generation". The wrong results that cost the most re-rolls are camera and layout mistakes: the camera wanders, people swap seats between cuts, a move never happens. The blockout takes those out of the dice roll, so the credits go on one or two generations instead of ten. That last number is the vendor's claim (the erikataranto write-up repeats it as "first or second generation"); nobody we found has measured it.

## The loop, the same in all five use cases

1. **Blocking brief.** A plain-language brief goes to Claude, which builds the scene in Blender through the Higgsfield Bridge connector: proxies, a real animated camera, cuts. The first two briefs end: "Save a backup copy of the file after every stage."
2. **Blocking render.** A viewport render of the camera view: "1920x1080, 24fps, MPEG-4".
3. **Assets.** The blocking video plus character and location reference sheets, sometimes a style frame.
4. **Generation prompt.** Long, structured and time-coded (anatomy below).
5. **Seedance 2.5**, as a "video-to-video pass over the blocking render".

**Setup as described.** Download the plugin and the Bridge connector, add the Bridge to Claude as a custom connector (`https://bridge.higgsfield.ai/mcp`), drag the plugin zip into Blender and sign in. Official requirements: Blender 5.1 or later, Windows or macOS. The plugin is a floating bar with seven tabs (Scene Builder, 3D Model, Character Animation, Image, Video, Camera, Asset) and uses the account's normal credits. The Bridge works inside the Blender that is open on your own computer; the ordinary connector (`https://mcp.higgsfield.ai/mcp`) only generates assets.

## The five use cases (all 30 seconds)

| # | Use case | How the blockout is built | What it teaches |
|---|---|---|---|
| 1 | **One-take fight.** A hooded hero walks a tunnel of gates and beats six attackers | A textured corridor, one proxy for the hero, one continuously moving camera, no cuts, "the hero always in frame". The hero proxy is colour-coded: "RED face = the direction he faces, BLACK = his back, GREEN = his sides and top" | The blockout holds only the hero and the camera. The six attackers exist only in the prompt, kept in line by counting rules: "At every second: standing + fallen + on the lintel = 6" |
| 2 | **Six-person diner dialogue**, 21:9, four cuts | Six seated proxies in six colours: "the color is the identity". Camera on rails aimed at a target, slow handheld sway, and "camera, target and zoom change strictly on the cut, not a single transition frame" | Colour maps each proxy to a character sheet. Dialogue is written to land on whoever is in frame. Each character gets an acting task (motive, goal, obstacle, tactic) and small continuous business so nobody freezes |
| 3 | **Seven camera moves** across seven locations: three orbits that dive through a surface, three vertical rises through floors, a "robo-arm" rooftop finale | Pure camera work around a red block; a separate invisible target keeps the head in frame | One clip can carry several locations. Each location reference is switched on for its own seconds only ("Active for 00:00–00:03.3 only") and told not to lend its camera angle |
| 4 | **Hypermotion soda ad**, 13 scenes | "The can is a cylinder, the ice is cubes, the fruit is spheres." Speed-ramped camera per scene, and black gaps a couple of seconds long where the liquid shots go | Maps turn stand-ins into things (which sphere is a lime, which can colour is which label, which black background becomes which place). "STRICT MOTION LOCK" and "OBJECT LOCK" hold camera and trajectories |
| 5 | **Car commercial**, 19 shots, then the same edit in four looks | One "blocking master file", reused | "The structural lock (cuts, camera, timing) never changes, and the style layer defines what the world looks like." The four looks: realism, a painted 2.5D look driven by a style-master image, a black-and-white ink look ("a moving manga page"), and a toy stop-motion look with lip-synced dialogue |

## Anatomy of their generation prompt

This is the part most worth keeping. Every prompt has the same skeleton:

1. **Title and logline:** what happens, the length, "video-to-video pass driven by @Video 1 · 30s".
2. **Active references.** One line per attachment saying what it defines and what it does not. The video "defines the ENTIRE camera path (trajectory, framing, lens feel, rotations, timing)" and "Nothing else is inherited". A character sheet defines face, hair and outfit, with "background, lighting and poses not inherited".
3. **Look, style, lighting, colour, camera, physics:** a short block each.
4. **Numbered rules,** written so they can be counted and checked.
5. **Action timing:** beats by the second. Each beat names the camera move "per @Video 1" and closes with an END state (who is standing, who is down, where everyone is).
6. **Audio:** sound design, timed accents ("one body-fall impact each at 12 / 13 / 14 / 16 / 20 / 26s"), dialogue with exact times, music or none.
7. **Hold for the full timeline:** the five or six rules that matter most, repeated at the bottom.

The techniques inside it, each one a guard against a known failure:

| Technique | What it prevents |
|---|---|
| One authority for motion: "If text and video seem to conflict about motion, the video wins" | The model inventing its own camera |
| Every reference "defines X only" | A character sheet's pose or background leaking into the scene |
| Facing colours and "the color is the identity" | Characters swapping places or facing the wrong way |
| Countable rules and END states per beat | Extra people, duplicates, things happening twice |
| "DIALOGUE NEVER CREATES SHOTS" | The model cutting to whoever speaks |
| A "TEXT-FREE WORLD": blank signs, blank plates, "no subtitles, no watermarks" | Garbled generated lettering |
| Time windows on references | A location showing up in the wrong shot |
| Black gaps in the blockout | Blocking what boxes can't show. Liquid can't be built from cubes, so those seconds are left black and the prompt describes the shot in words ("CUT 7 (14.5-17.0, black gap in @Video 6 · 30s)") |
| An ending lock: "the film ends on the source's final frame" | Extra seconds invented after the last shot |
| A "generic design" and "Original, no IP" line in the prompts | Rejections: all their examples are original characters, cars and brands |

The sega_cut guide gives the same thing in five blocks: ABSOLUTE RULE, MATERIALS, CONCEPT LINE, TIMELINE, GLOBAL LOCK, plus a negative list. Three things from it worth keeping:
- "Keep the blockout dumb: boxes, flat colours, no rig. It only has to lock where things stand, the lens and the camera path."
- The two layers in two sentences: "The clip gives the camera, the timing and the positions. The sheets give the look."
- Its negative list names the blockout itself ("grey blockout look, boxes, flat colours, stiff dummy, robotic motion, frozen body"), so the stand-ins' stiffness doesn't carry into the result.

Its reference sheets sit on a "plain flat mid-grey background #808080", the same reasoning as Dan Kieft's 18% grey.

## It is a feature of the model, not of Higgsfield

fal.ai sells the same model and documents the same method under "3D layout references": "Block the shot in 3D, get a finished AI video render." Its description is the clearest we found:

> "A coarse blockout of simple geometry locks the action paths, blocking, entrances and exits, camera path, cut points, lighting changes and sound rhythm. Map each geometric object in the prompt to the subject or prop it stands for."

A "fine blockout" with real structure is "re-rendered with new materials, characters, scenes and style". fal also states a limit the Higgsfield article leaves out: in a prompt, "a timestamp gives an event its share of the running time rather than marking a frame-accurate cut." So exact timing has to come from the reference video, not from the numbers in the text.

So the method needs three things: any 3D tool that can render a clip, Seedance 2.5 from any seller, and a disciplined prompt. Blender plus Higgsfield is one way to get them.

## What it costs (read 2026-12-02)

**Higgsfield, subscription.**

| Plan | Price | Credits a month | Seedance |
|---|---|---|---|
| Starter | $19/month billed yearly | 270 | Seedance 2.0 Fast and Mini only |
| Plus | $59/month, or $45 billed yearly | 1,200 | All Seedance models |
| Ultra | $129/month, or $90 billed yearly | 3,000 | All Seedance models |

- Seedance 2.5 costs **35 credits per 5 s at 720p** and **80 per 5 s at 1080p**. A 480p draft is about 3 credits a second: "A 10-second draft costs 30 credits on Higgsfield, against 160 credits for the same 10 seconds generated in 1080p."
- Higgsfield prices per 5 seconds and does not say whether longer clips scale exactly. The Generate button shows the real number. In October we read 360 credits on screen for a 30 s 1080p clip, cheaper than six times 80.
- Through a connected agent (MCP, CLI) every generation deducts credits. "Unlimited" models and free generations work only when a person generates on higgsfield.ai. A paid subscription is needed to connect an agent at all.
- The pricing page advertises "Seedance 2.5 Unlimited 30 days". We could not read its terms (which plan, which resolutions).
- Offers we saw but did not check the terms of: the sega_cut guide links "the MCP with 3 free days" for new accounts, and two affiliate sites report up to 50% off a new account's first payment through a partner link.

**fal.ai, pay per second, no subscription.** With a video reference, the standard Seedance 2.5 endpoint bills $0.0128 per 1,000 tokens at 480p and 720p and $0.0140 at 1080p, and charges for the input video's length as well as the output's. Worked out from fal's formula for a vertical clip with a blockout of the same length (our arithmetic, so treat as estimates):

| Clip | 480p | 720p | 1080p |
|---|---|---|---|
| 5 s | about $1.25 | about $2.75 | about $6.80 |
| 25 s | about $6.15 | about $13.80 | about $34.00 |

The Flash tier (480p and 720p only, fewer references) is cheaper: about $0.85 for 5 s at 480p and $1.85 at 720p. Drafts work on reference-to-video too: `draft: true` gives a 480p preview and a `draft_id` to finish at 1080p or 4K within 14 days. Sound can be switched off (`generate_audio: false`) at the same price. Both sellers list 9:16 output.

## What we tested ourselves

- **Blender runs headless in our cloud container.** `bpy` 5.3.0 installs from PyPI into a Python 3.13 venv (about 1 GB). The viewport engines (Workbench, EEVEE) need a display and fail here; Cycles on CPU works.
- **A blockout does not need lighting.** With flat materials (colour times a fixed fake light) one frame at 720×1280 takes about 0.6 s on 4 CPU cores, with no noise. A 5 s pilot shot (120 frames) rendered in 73 s. A full 25 s Short would take about 6 minutes.
- **`tools/blockout.py`** builds a blockout from a small JSON shot spec: a hall set, a box-person hero in the article's facing colours with yellow fists, flat-colour stand-ins, run and walk cycles, named poses, and a camera baked per frame so cuts are exact.
- **`pilot-sprint-punch/`** holds the first one: a 5-second vertical one-take (low frontal sprint, swing out to profile, punch, whip behind, aftermath), with `shot.json`, `blockout.mp4`, two contact sheets and a drafted generation prompt.
- **Both generation services answer from this container** (`queue.fal.run` and `mcp.higgsfield.ai` respond; both need the user's account).

Not tested: any generation. No account is connected and nothing was spent.

## Open questions only a paid generation can answer

1. **Will the model render our drawn anime characters from our sheets?** Every example in the article is an original character, and the prompts say so. Higgsfield lists "rejected for copyright or IP" as a refunded outcome, so a refusal costs nothing, but until one test runs we don't know whether a character scene comes back at all, or on-model.
2. **How closely does it follow a vertical blockout?** Both sellers list 9:16 output, but every published example of this method is 16:9 or 21:9.
3. **Can it match our ink look** from one style frame, well enough to cut against shots from our own engine? The article's ink and painted versions suggest yes.
4. **Do cuts land on the frame?** Their clips are 24 fps and "frame-aligned"; ours are 30 fps, so a generated shot is conformed in the edit.
5. **Is it better than our hero rig** for the same shot, by enough to be worth the money?

## Weak points and caveats

- It is the vendor's own tutorial. Everything shown is a best case; we have no failures and no count of how many generations each example took.
- The saving is plausible but unmeasured. The write-ups that repeat it earn commission on sign-ups.
- The prompts are long (the dialogue one runs to about 170 lines). That is the real cost of the method: the blockout is quick, and the prompt is where the work goes.
- Thirty seconds in one generation is the showcase. Higgsfield's own advice elsewhere is the opposite: "Favor shorter, simpler shots when background or secondary-character consistency matters most."
- Version details disagree between sources (rar.design says Blender 4.2 to 5.1; Higgsfield says 5.1 or later). We follow the official page.
- Prices and plan contents change often. Everything in the cost section was read on 2026-12-02.
