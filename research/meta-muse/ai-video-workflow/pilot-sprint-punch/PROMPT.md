# Pilot shot: sprint and punch (5 s, vertical, one take)

**Status: drafted and reviewed once. Not run. Nothing has been spent.** It runs only after a yes to the cost (see `../WORKFLOW.md`).

| File | What it is |
|---|---|
| `shot.json` | The shot spec: hero path and poses, the stand-in's flight, six camera keys |
| `blockout.mp4` | The blockout, 720×1280, 24 fps, 120 frames, no text. This is `@Video 1` |
| `sheet.jpg` | One frame every half second |
| `impact.jpg` | Every second frame around the hit (2.9 s to 3.95 s) |

Rebuild: `python ../tools/blockout.py shot.json out --scale 1.3334`, then encode `out/f_%04d.png` at 24 fps.

## What the blockout locks

| Seconds | Camera | Action |
|---|---|---|
| 0.0–2.7 | Low and in front, backing away as fast as he runs, drifting out to his right until it is side-on | The hero sprints straight down the corridor, about 6.8 m/s, slowing from 1.7 s |
| 2.7–3.3 | Side-on, wide enough to hold both figures. He faces frame-right | He plants and winds up at 3.0 s. His right fist lands at 3.22 s |
| 3.3–3.85 | Whips from his right side round behind his right shoulder | The stand-in is thrown back down the corridor |
| 3.85–5.0 | Over his right shoulder, slow push-in | It lands flat at 4.45 s and slides to a stop. He holds the follow-through |

Colours: the box figure is the hero (red front, black back, green sides, yellow fists). The purple block is the creature, and its yellow panel is its face. Windows are on the left wall, doors on the right.

## References to attach

- `@Video 1` = `blockout.mp4`.
- `@Image 1` = the hero's reference sheet: front, three-quarter, back and face on flat mid-grey, no labels. **Still to make.** Our rig has no back view yet, so until one is drawn the back is described in words below.
- `@Image 2` = one style frame from our engine (ink outline, flat colour, paper grain), with no text in it. **Still to make.**

Settings: 9:16, 5 seconds, sound off, one clip. Draft at 480p first.

## The prompt

```
# SPRINT AND PUNCH — SCHOOL CORRIDOR AT NIGHT, ONE TAKE (5s, 9:16, video-to-video)

A 5-second ONE-TAKE action beat: the Hero sprints down a dark school corridor straight at the camera, plants his feet, and drives ONE right-hand punch into a tall shadow creature, which is thrown back down the corridor and lands flat. Video-to-video pass driven by @Video 1 · 5s. Hand-drawn 2D anime look taken from @Image 2. No on-screen text.

ACTIVE REFERENCES

@Video 1 · 5s = the previz (5s, 120 frames, 24 fps, frame-aligned) — the motion and layout input: defines the ENTIRE camera path (trajectory, height, framing, lens feel, the whip at 3.3–3.85s, timing), the corridor proportions, and both figures' blocking beat for beat. The box figure = the Hero in every frame: RED = the way he faces, BLACK = his back, GREEN = his sides, YELLOW cubes = his fists. The PURPLE block = the Creature; its YELLOW panel is its face. The bright panels on the LEFT wall are windows; the dark panels on the RIGHT wall are classroom doors. Nothing else is inherited: no boxes, no checker floor, no flat colours, no stiff dummy motion.

@Image 1 = the Hero — defines his face, hair and full outfit. Identity 100% consistent at every distance and through motion blur. From behind: the same hair, the same dark jacket, the hood lying flat between his shoulders. Background, lighting and pose not inherited.

@Image 2 = STYLE MASTER — defines the drawing style only: confident black ink outlines, flat cel colour with one shadow tone, light paper grain. Everything else in that image belongs to the image alone.

STYLE — hand-drawn 2D anime action, drawn on twos, with smear frames on the punch and thick speed lines during the whip. Line and colour exactly as @Image 2.

LIGHTING — night. Cold moonlight through the left-hand windows lays bright bars across the floor; the right-hand wall is in shadow. A hard white flash for two frames on the hit.

CAMERA — strictly follow the motion and camera work of @Video 1 · 5s, one-to-one and frame-aligned for all 5 seconds. One continuous take, no cuts. If text and video seem to conflict about motion, the video wins.

RULES

1. TWO figures and ONLY two: the Hero and the Creature. No students, no bystanders, no silhouettes in doorways, no reflections of anyone else.
2. ONE punch, ONE hit, at 3.22s: his RIGHT fist. Nothing touches the Creature before 3.22s and nothing hits it after.
3. The Creature stands still, facing him, until 3.22s. It leaves the floor only because of that hit, lands flat on its back at 4.45s, slides, and is still by 5.0s. It does not get up.
4. The Hero's feet stay on the floor for all 5 seconds. He never jumps and never flies.
5. He runs toward the camera until 2.7s. From 2.7s he faces frame-RIGHT. From 3.85s we see his back.
6. TEXT-FREE WORLD: no on-screen text, no subtitles, no signs with lettering, no logos, no watermarks. Door plates and notice boards are blank shapes.

ACTION TIMING

0–2.7s — THE SPRINT (camera per @Video 1 · 5s: low, in front of him, retreating at his speed, drifting out to his right side):
The Hero sprints straight at the lens, arms pumping, jacket snapping behind him, eyes locked ahead. Moonlight bars strobe across him as he passes each window. From 1.7s he starts to brake. END 2.7s: he is side-on, facing frame-right; the Creature's edge enters frame right.

2.7–3.3s — THE HIT (per @Video 1 · 5s: side-on, both figures in frame):
He plants his left foot and winds his right arm back at 3.0s. At 3.22s the right fist lands square on the Creature's face. Two-frame white flash, a ring of dust off the floor. END 3.3s: fist extended, the Creature tipping back off its feet.

3.3–3.85s — THE WHIP (per @Video 1 · 5s: the camera whips from his right side round behind his right shoulder):
Speed lines streak the frame as the camera swings. The Creature is thrown back down the corridor, tumbling. END 3.85s: over his right shoulder; his back fills the left of frame, the Creature is in the air, mid-corridor.

3.85–5.0s — AFTERMATH (per @Video 1 · 5s: over-shoulder, slow push-in):
The Creature hits the floor flat at 4.45s and slides to a stop far down the corridor. The Hero holds the follow-through, shoulders rising and falling once. END 5.0s: he stands still at frame-left with his back to us; the Creature lies still in the distance. HOLD the final frame.

AUDIO

None. Sound is added in the edit.

HOLD FOR THE FULL TIMELINE

@Video 1 · 5s camera path one-to-one, one take, no cuts.
Two figures only. One right-hand punch at 3.22s. The Creature falls once and stays down.
@Image 1 identity constant, front and back. @Image 2 drawing style in every frame.
No text of any kind.

[NEGATIVE] grey blockout look, boxes, flat colours, checker floor, stiff dummy, robotic motion, extra people, a second punch, cuts, zoom, subtitles, lettering, logos, watermark, photoreal skin, 3D render look.
```

## What to look at when it comes back

1. Is the hero on-model in the first frame, at the hit, and from behind?
2. Lay it over `blockout.mp4`: does the camera match at 1.5 s, 2.7 s, 3.3 s and 3.85 s?
3. Does the fist land at 3.22 s (frame 78), within a frame or two?
4. Does a still from it sit next to a still from our engine without looking like another show?
5. Any text, extra figures or a second hit means the rules need tightening, not another roll.
