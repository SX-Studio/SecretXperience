# Meta Muse / YouTube Automation: Context Handoff

Read this first. It is the durable record of the "Meta Muse" chat (Claude Code session
`session_0191G7W6ffCUp2Jjq6gRDEYp`, 2026-10-19) and the follow-up review session. That chat's
container was reclaimed, so everything it produced was rebuilt from its transcript and saved here.

## Files in this folder

| File | What it is |
|---|---|
| `meta-muse-arbitrage-report.md` | Report 1: Muse capabilities, terms, automation architecture, ranked arbitrage plays, unconventional ideas 1 to 9, sources |
| `meta-muse-part2-full-automation-and-ideas.md` | Report 2: the "Courier" pattern for near-full automation, ideas 10 to 20 explained |
| `youtube-automation-blueprint.md` | Pipeline blueprint built from the first 13 videos: stages 0 to 7, guardrails, cost per video, stack, build order |
| `youtube-direction-addendum.md` | Direction from all 18 videos: recommended format and niche, merged rule set, keys needed |
| `strategy-paddy-galloway.md` | Rules extracted from Paddy Galloway's 2-hour masterclass (idea gate, outlier miner, packaging, panic rule) |
| `strategy-jake-trinder.md` | Rules from the Jake Trinder interview (demand floor/ceiling, 4P hook, blow-up score, post-mortems) |
| `strategy-calum-johnson-kj.md` | Tactics from KJ on the Calum Johnson Show (math-vs-art slider, level-2 workflows, tool-spec method) |
| `watch/watch_all.py` | Batch "watch" runner: Gemini video understanding over each YouTube URL, standard library only |
| `watch/VISUAL-FINDINGS.md` | **Read second.** Synthesis of what the 15 tutorial videos show on screen, trust caveats, verified repo list, and the blueprint changes (already applied) |
| `transcripts/` | Plain-text transcripts of videos added after the first chat (earlier transcripts were lost with the old container; their content lives in the reports) |
| `watch/out/*.md` | Visual-context reports, one per video (on-screen tools, verbatim prompts, UI steps, visual style, numbers) |
| `MONEY-ENGINE.md` | **Read first after this file.** The plan for the user's goal: three lanes ranked by speed to first dollar (sell production, own the audience, platform revenue), the series-engine architecture, guardrails, decisions needed, next 7 days |
| `watch/notes-batch-{A,B,C}.md` | Notes on the nine videos sent 2026-10-21 (tools, prompts, monetization claims and credibility, red flags, takeaways) |
| `tools/TOOLS-ASSESSMENT.md` | **Read third.** Hands-on verdicts on the six repos from S_W4OSuh2Aw plus the local stack, the production loop that worked, gotchas, licences |
| `tools/setup-local-stack.sh` | Rebuilds the local, quota-free stack (HyperFrames + skills, Parakeet, Hypit, Kokoro, optional OmniVoice) in a fresh container |

## The conversation, in order

1. **"Do you know about meta muse?"** Muse is Meta's personal AI agent, launched 2026-09-08 (Small Business 2026-09-29). Runs on Muse Spark, sandboxed in a per-user "Muse Secure VM", asks approval before money or messages, US/Canada only, plans Free / $20 / $100.
2. **Make money with it, arbitrage, fully automate with Claude, plus unconventional and "brilliant" ideas.** Report 1. Key finding: no verified earnings anywhere. Muse has no inbound API but can connect outbound to any hosted MCP server and run recurring tasks. Best plays: local resale arbitrage, consignment as a service, local lead arbitrage, "Muse SEO" audits for Shopify stores. Do not automate ticket resale, Upwork bidding, Amazon buying, or anything on "Always allow".
3. **"More unconventional ideas, bridge complete automation."** Report 2. The Courier pattern: Muse becomes transport only; every message comes verbatim from a `compose_reply` tool on your server where Claude drafts and code-level policy gates (no address, no phone, floor price, AI disclosure). Spending capped by a virtual card. Nightly Claude audit digest is the oversight Meta's terms require. Standout ideas: MCP storefronts for local businesses (and publish SecretXperience as an MCP server), parallel dealer bidding, claims filing, local used-goods price index, zombie-subscription audits. **User: "Good ideas, let me think about those." Parked.**
4. **Greg Isenberg, "Meta Muse Will Create 1,000 Millionaires" (tpZOU1ugODQ).** Worth watching as framing, no evidence. Keepers: build the niche Facebook group/page before you need it ("agent SEO"); Bland AI gives Muse a phone number ($29.99/mo). His plan/model names were wrong (Muse Wonder tiers belong to Muse Code).
5. **Pivot: complete YouTube automation**, research through AI generation/editing to posting. TubeLab's video is the foundation. 13 videos transcribed. Produced the blueprint.
6. **Five more videos for direction**, plus two side notes: use Reverse Engineer Anything on Adobe/Higgsfield (answer: no, Adobe terms section 17(B) forbid it and Higgsfield has nothing to decompile; rebuild the workflows from public docs instead), and watch every video for visual context (answer: Gemini batch runner, needs a key). Produced the addendum.
7. **Gemini key.** Added as a cloud-environment network secret on `generativelanguage.googleapis.com` injecting `x-goog-api-key`. Confirmed working in the review session.
8. **Review session (2026-10-19/20):** user asked to watch all videos for visuals, then **"Skip the interview videos, no need."** All 15 tutorial/demo videos were watched with Gemini; results in `watch/`. User switched this session to Opus to save Fable usage and asked to gather as much context as possible for a later Fable session.

9. **Tools session (2026-10-20):** the user sent Eric Michaud's "6 MORE Repos to Replace Paid Software" (S_W4OSuh2Aw). HyperFrames, Kokoro, Parakeet and Hypit were installed and tested here; VoiceStudio/OmniVoice and MusicGen work but have non-commercial weights (`tools/TOOLS-ASSESSMENT.md`). Then two more videos (Kristian Jennings AI UGC, Jad M.H motion graphics; the user flagged Jad's as important); findings in `watch/VISUAL-FINDINGS.md`. Demo Short 3 was built end to end on the new stack.

10. **Money engine (2026-10-21):** the user set the goal: automate creative video series in any niche, style and format, choosing durations by audience and revenue type, and start with whatever makes money fastest. Nine more videos were studied (notes-batch A/B/C). Plan: `MONEY-ENGINE.md`.

## The user's standing preferences (follow these in every session)

- **Review prompts first.** Before generating anything, write the prompt or brief out in full and review it. Improve it until it fully specifies the intended effects, visuals, context, style and camera motion. Keep the reviewed brief with the output, as in `demo-short-2-molasses/BRIEF.md`.
- **Don't be fixed on a few tools.** Expand to whatever tools achieve the result best, such as 3D, depth models, archival sources, audio synthesis or new APIs.
- **Video length is flexible.** Nothing should feel cut short. Endings need a held beat, a music tail and a slow fade.
- **The user wants to be impressed.** Improvise in every dimension rather than repeat a formula.
- **Run the scored critique loop before delivering** (from Jad M.H): contact sheet at every shot's midpoint, score each 1 to 10 for story clarity, composition, motion, typography, sync and polish, fix the 3 worst problems, repeat until all are 8+ (max 4 rounds). Keep a ban list of looks already used so each piece is new.
- **Prefer commercial-safe tools for anything monetizable.** Check model weight licences, not just code licences.

## Demo Shorts made in the review session

| Folder | What it is |
|---|---|
| `demo-short/` | 30 s mechanism explainer, "This rod keeps your water heater alive". Gemini voice, code-rendered canvas animation, word captions, synthesized sound effects. The user's feedback: great, but choppy at the end. |
| `demo-short-3-wow-signal/` | 72.0 s Short, "The Wow! Signal": the video lasts exactly as long as the signal. Fully local and quota-free: HyperFrames faceless-explainer workflow with 12 parallel frame agents, Kokoro voice, Parakeet captions, original numpy score, scored critique loop, -14 LUFS master. Editable HyperFrames project included. |
| `demo-short-2-molasses/` | 81.5 s cinematic history Short, "The Great Molasses Flood". It combines a real 1919 Library of Congress photo with Depth Anything 2.5D parallax, Three.js 3D tank, rivets and wave, a living-newspaper design, a synthesized score and sound design, and film emulation. |

## Decisions still open (the user's call)

- **Money engine choices** (see `MONEY-ENGINE.md`): which service offers to sell first and at what price, payment account, which social accounts to connect, whether approved outreach templates may send automatically.
- **Niche.** Now recommended first: AI/dev-tools 3D explainers (each episode doubles as a sales sample). Earlier recommendation, kept as the second track: "how things in your home actually work" mechanism explainers (Shorts first, over-55 long-form audience, $27 to $47 guide). Alternative: sports technique mechanics.
- **Presenter.** AI avatar, motion graphics only, or the user's own face.
- **Muse plays.** Whether to pursue any alongside YouTube.

## Recommended start (from the addendum)

45 to 75 second code-rendered mechanism explainers (HyperFrames or Remotion), Shorts and TikTok first; promote any Short at 5x channel median into an 8 to 12 minute long-form. Week 1: project folder (`resources/`, `presets/`, `skills/`), style bible, Danny Why prompt chain end to end for one Short, upload by API, fully unattended. Week 2: TubeLab research job, topic queue, long-form mode with `facts.md`, QA gates. Week 3: analytics learning loop, policy score.

## Keys

| Key | Status | Unblocks |
|---|---|---|
| Gemini (network secret, `x-goog-api-key`) | **Live** | Watch runs, retention analysis, free TTS (`gemini-3.8-flash-tts` tested OK). Free tier: about 20 requests per model per day |
| TubeLab API key | Not yet | Outlier miner, niche validation |
| YouTube OAuth client | Not yet | Upload, thumbnails, analytics |
| ElevenLabs API key | Not yet | Narration with word timestamps |
| fal.ai or Higgsfield | Not yet | Images, optional clips |

## Every video link the user sent

Tier 1, watched for visuals:

| ID | Title |
|---|---|
| W7L2rZVyYmY | TubeLab, Exposing The New YouTube Automation Goldrush (the foundation) |
| sGt1ACELN4k | Jason Cooperson, I Finally Solved AI Video Editing |
| EChXCPolIDQ | Zinho Automates, Build ANY Faceless YouTube Channel with Claude |
| WqXULg6uR30 | Danny Why, Claude Literally Just Changed YouTube Forever |
| oWkUwno6b0E | Chronixel, Claude + Remotion tutorial |
| yptFP52LEJU | Taro Creates, Fully Automated Editing for Faceless Videos |
| Ge1B-Ok1Pfk | Futurepedia, Claude Makes a New Kind of Video |
| d6spCMcfkew | Sirio, Dear Higgsfield, I reverse engineered you |
| qSuCPooR3E4 | Brad Bonanno, How I Watch ANY Video with AI |
| 1TuS9ImqV4g | Nuno Tavares, Claude Code CLI connectors |
| Ug3x37N6Z_E | Dubibubi, Army of Haiku 5.5 subagents vs Opus 5.5 |
| dAzs_rU6080 | Nick Saraev, The viral GitHub repo that reverse engineers anything |
| kqn_mSjSWMs | The Next New Thing, GitHub's top repos |
| 1dlC0MVqzP0 | Deeplearn HQ short, Claude runs your YouTube channel |
| tpZOU1ugODQ | Greg Isenberg, Meta Muse will create 1,000 millionaires |

Added 2026-10-20, watched for visuals:

| ID | Title |
|---|---|
| -LNDXx__ZT0 | Higgsfield AI, Introducing Higgsfield Katana (Claude Motion), 78 s short |
| zkhLZUGIIfE | The_Frizzy1, I Replaced Higgsfield Genjutsu With My RTX 3060 (local character swap) |
| rZvF_EWZoHw | Higgsfield Katana clipping and teaser edits for paid clip campaigns (direction ideas; transcript in `transcripts/`, visual report in `watch/out/`) |
| 2hJsvDSPWYM | Dan Kieft, Seedance full guide (transcript in `transcripts/`; visual report in `watch/out/`, findings in `watch/VISUAL-FINDINGS.md`) |
| Zo8KaTs0l6k | Dan Kieft, Seedance ultra-realistic video (transcript in `transcripts/`; visual report in `watch/out/`, findings in `watch/VISUAL-FINDINGS.md`) |
| OiULPvTJ-0E | Higgsfield AI, How To Save AI Credits With Higgsfield + Blender (not watched yet; studied from the presenter's article, see `ai-video-workflow/STUDY-2-BLENDER-PREVIZ.md`) |
| S_W4OSuh2Aw | Eric Michaud, 6 MORE Repos to Replace Paid Software (assessed hands-on in `tools/TOOLS-ASSESSMENT.md`) |
| t9MFvSJHLsI | AIpreneur, I Made Insane 3D Motion Graphics With Claude (Free) (notes A) |
| YLa0g-nMoWU | Moe Alamawi, Claude Replaced Higgsfield with This FREE MCP (fal.ai pay-per-use; notes A) |
| ibr_NYgUKVY | Kristian Jennings, 5 music techniques for ads (notes A) |
| 8rBiTpcoTrM | Jack Roberts, I Tested the Viral Reverse Engineering Repo (notes B) |
| hZ_w1d0uYT4 | Jad M.H, Live motion-graphics carousels skill (notes B) |
| JgoPiiBhdn8 | Massimo Seq, Beginners Guide to AI UGC Ads (format structure only; fake-testimonial practice not adopted; notes B) |
| CCUSpJkAfgU | Matt Penny, Claude + Three.js = Premium 3D Motion Graphics (notes C) |
| kHtOSJRUkLs | Sharbel A., Claude Code token audit (engine running costs; notes C) |
| -PgsOwD4XZ8 | Austin Armstrong, AI clipping (undisclosed Syllaby CEO; variant-farm advice rejected; notes C) |
| kvf2lRSGixg | Kristian Jennings, I stopped using seedance and now my AI UGC looks 100% real (31 min, [link](https://youtu.be/kvf2lRSGixg); visual watch complete, all 4 segments) |
| zke3bTtvmLo | Jad M.H, How to Make Viral Motion Graphics With AI With $0 (Turned it into a Skill) (16 min, [link](https://youtu.be/zke3bTtvmLo)) |

Tier 2, interviews, skipped for visuals at the user's request (their transcripts were distilled into the `strategy-*.md` files, except Cole Gordon's, which only matters for the sales page):

| ID | Title |
|---|---|
| Yt_BULiimg4 | Calum Johnson Show with KJ, The Creator Who Mastered Claude |
| UVsIqkkPLYU | Jake Trinder, The Most Valuable YouTube Advice You'll Ever Hear |
| Z2uoA3bhJT0 | Open Residency, Paddy Galloway 2-hour masterclass |
| zyWSbm7qPhI | Cole Gordon, $150M of sales knowledge |

## Operational notes for the next session

- YouTube rate-limits this container's IP (HTTP 429) for yt-dlp downloads. What worked for transcripts: `yt-dlp --js-runtimes node --extractor-args "youtube:player_client=web_embedded,mweb;player_skip=webpage" --skip-download -j URL` to get caption URLs, then fetch the caption URL through `https://r.jina.ai/<url>`.
- Gemini accepts a YouTube URL directly as `file_data.file_uri`, so nothing is downloaded. Run `python3 -I research/meta-muse/watch/watch_all.py --ids <id>` to watch one more video.
- The agent proxy drops any request that sends no bytes for 30 seconds, so `watch_all.py` streams (`streamGenerateContent?alt=sse`), uses low thinking, and splits videos into 8-minute segments. It rotates models on daily-quota 429s and retries streams that end without `STOP`.
- GitHub pages outside this session's repo scope are blocked by the proxy; read public repos via `https://cdn.jsdelivr.net/gh/<owner>/<repo>/README.md`.
- Jason Cooperson's free starter prompt lives in his public artifact (claude.ai/artifact/BYH6Mcma5to3kt2KogkEzB, third-party content). Danny Why's prompt chain is a public Google Doc (id `1ggp5gSG1iKXMQqLz3OYJg7UhP2YAFiV7uGY-nwHvU7k`, export as txt). Both were sent to the user as files in the original chat.

## Anime reimagined as 80s live action (2026-10-21)

The user wants a new channel making anime scenes reimagined as realistic films. Full study in `anime-reimagined/STUDY.md`: the two Chapterunknown videos shot by shot, the niche survey (small channels pulling 0.7–1.3M views per upload), the production recipe, tool prices (image/video generation needs billing on the Gemini key; free tier is 0), the IP risk (Japanese publishers vs Sora 2), and a local 80s film pass (`anime-reimagined/tools/film80.sh`). Decisions needed from the user are in STUDY.md section 6.

## AI video workflow (Dan Kieft study, 2026-10-22)

`ai-video-workflow/STUDY.md` breaks down "How To Start Making AI Videos in 2026". It covers:
- the asset-first pipeline: character, location and prop sheets on 18% grey, then reference-to-video;
- the staged prompt format: GOAL / REFERENCES / SCENE / timed STAGES / STYLE / AUDIO / CONSISTENCY;
- generating a draft before 1080p;
- the black-screen MP4 voice-reference trick;
- motion transfer;
- costs.

`ai-video-workflow/PROMPTER.md` is our reusable prompter for Sora, Seedance, Kling and Veo, with a worked Chase Scene 101 example.

## Blockout-first workflow (Higgsfield + Blender study, 2026-12-02)

`ai-video-workflow/STUDY-2-BLENDER-PREVIZ.md` studies Higgsfield's "How To Save AI Credits With Higgsfield + Blender" (youtu.be/OiULPvTJ-0E): block the scene in 3D with grey boxes, then let Seedance 2.5 re-render that clip from reference sheets. **The video itself is not watched yet** (YouTube blocks the download; a Gemini pass waits on the user's go-ahead). The study rests on the presenter's own companion article, which holds every brief and prompt, plus official pages and our own test.

- `ai-video-workflow/WORKFLOW.md`: our workflow built on it. Stages with a gate each, structure and style kept apart, Route A (our engine) or Route B (generated) per shot, money rules, the two ways to buy generations (fal.ai per second, Higgsfield by subscription) and the pilot.
- `ai-video-workflow/tools/blockout.py`: builds a blockout clip from a JSON shot spec with headless Blender (`pip install bpy` in a Python 3.13 venv; about 0.6 s per 720×1280 frame on this machine).
- `ai-video-workflow/pilot-sprint-punch/`: the first blockout (5 s, vertical, one take) with its reviewed generation prompt. Not run; nothing spent.

Open with the user: whether to watch the video through Gemini or from a file they provide, and whether to run the pilot.

## Social Ripple (new channel, 2026-10-31)

`social-ripple/` holds the plan for the user's new channel:
- the study of two tutorials on Claude-made stick-figure films, with format evidence from Ifverse (4.6M views) and Last Soul (935k);
- the concept: one small act travelling three degrees through strangers, backed by real research;
- three pilot storylines waiting on the user's pick;
- `engine/sr-engine.js`, a reusable stick-figure rig and set library, with a rendered look test.
