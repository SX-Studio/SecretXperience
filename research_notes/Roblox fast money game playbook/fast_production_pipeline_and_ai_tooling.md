# Fast Production Pipeline and AI Tooling for Shipping Roblox Games (state as of 2026-12-13)

Reading notes for the report writer:
- Research date: 2026-12-13. Most Roblox Creator Hub doc pages fetched report `last_updated: 2026-12-11`, which looks like a site-wide build stamp, so treat it as "current as of Dec 2026", not as the date a feature shipped.
- Items marked **(snippet only)** came from a search-result summary; the page itself was not opened (or returned HTTP 403). Treat them as lower confidence.
- Items marked **anecdotal** are individual developer claims, not measured results.
- GitHub release dates were read from each repo's `releases.atom` feed (full timestamps).

---

## 1. What AI capabilities are built into Roblox Studio in late 2026, what can they reliably do, and where do they fail?

### Takeaway
Studio now ships a full plan-build-test agent stack: Assistant with Planning Mode (`/plan`), a beta playtest agent, mesh / procedural-model / material / animation / avatar generation, Skills (Markdown instruction packs), bring-your-own-key for Anthropic/OpenAI/Google models, and a built-in MCP server. It is good at script scaffolding, asset search/insert and prop-level generation; it is weak at whole-game one-shots, visual polish and honest self-reporting ("finished" when it is not), and it has usage caps that heavy users hit.

### Cited Findings

**Assistant (in-Studio agent)**
- Roblox's April 2026 "Studio going agentic" release added an improved Planning Mode (analyzes code + data model, asks clarifying questions, produces an editable plan / "mini game design document"), Mesh Generation, Procedural Models ("soon" at the time) and a Playtesting Agent (beta) that reads logs and drives the player character as an automated QA tester. — [Roblox Newsroom, 2026-04-15](https://about.roblox.com/newsroom/2026/04/roblox-studio-going-agentic)
- Roblox claims 44% of the top 1,000 creators (ranked by Robux spent in experience) used Assistant or third-party AI tools via MCP between 2026-03-06 and 2026-04-07. — [Roblox Newsroom](https://about.roblox.com/newsroom/2026/04/roblox-studio-going-agentic)
- Planning Mode is activated from the Assistant input dropdown ("plan") or by typing `/plan`; plans are editable Markdown documents that only run when you click **Build**; plans persist across chat sessions and are private to you; sessions create checkpoints so changes can be reverted. — [Assistant for Studio docs](https://create.roblox.com/docs/assistant/guide); [DevForum: Announcing Planning Mode, 2026-04-16](https://devforum.roblox.com/t/announcing-planning-mode-for-roblox-assistant/4580715)
- Documented Assistant slash commands: `/plan`, `/generate_mesh` (textured mesh from text or image), `/generate_procedural_model`, `/insert_asset` (Creator Store asset by ID), `/segment_mesh` (split a MeshPart into up to five named parts). — [Assistant for Studio docs](https://create.roblox.com/docs/assistant/guide)
- Assistant can create/edit scripts and instances across multiple objects, search and insert free and paid Creator Store assets and inventory items, restyle parts with generated materials, and capture the 3D viewport in Edit and Play modes through a screen-capture subagent. — [Assistant for Studio docs](https://create.roblox.com/docs/assistant/guide)
- Mesh generation accepts an optional selected Part as a bounding box and a triangle limit (default 10,000). Text and image prompts cannot be combined in one mesh or procedural request. — [Assistant for Studio docs](https://create.roblox.com/docs/assistant/guide)
- Procedural model generation is capped at 50 per rolling 24-hour window; mesh segmentation is "early preview" and depends on input topology. — [Assistant for Studio docs](https://create.roblox.com/docs/assistant/guide)
- Chat history is stored in the cloud per place, multiple chats are supported each with its own context window; deleted chats cannot be recovered; using multiple devices at once can cause conflicts. — [Assistant for Studio docs](https://create.roblox.com/docs/assistant/guide)
- Reference images in a plan and screenshot-based playtesting require Bring Your Own Key (BYOK). — [DevForum: Announcing Planning Mode](https://devforum.roblox.com/t/announcing-planning-mode-for-roblox-assistant/4580715)
- BYOK: Assistant supports your own API key for Anthropic, OpenAI and Google Gemini. Setup: Assistant → **⋯** → **Manage API Keys** → pick provider → paste key (stored on device) → pick model in the **Model** dropdown. — [Assistant MCP/BYOK docs](https://create.roblox.com/docs/assistant/mcp); [DevForum, 2026-02-21](https://devforum.roblox.com/t/studio-mcp-server-updates-and-external-llm-support-for-assistant/4415631)
- Roadmap items stated but not yet confirmed shipped: cross-session context storage, parallel/multi-agent execution, long-running cloud agent workflows, node-graph view of AI workflows. — [Roblox Newsroom](https://about.roblox.com/newsroom/2026/04/roblox-studio-going-agentic); [DevForum: Planning Mode](https://devforum.roblox.com/t/announcing-planning-mode-for-roblox-assistant/4580715)

**Assistant Skills (reusable instruction packs)**
- Skills are Markdown documents with frontmatter (`name`, `description`, `enabled`) that Assistant auto-loads when a request matches the description, or that you attach by typing `/` in the composer. They are tied to your Roblox account (available in every place). Manage under **⋯ → Assistant Settings → Skills**. — [Assistant Skills docs](https://create.roblox.com/docs/assistant/skills)
- Built-in Roblox-authored skills (read-only, `rbx-` prefix): `rbx-configs-experimentation` (Experience Configs + A/B tests with ConfigService), `rbx-create-skill`, `rbx-debug` (breakpoints, call stacks), `rbx-device-simulator-lua` (switch device presets, capture UI per form factor), `rbx-docs-search`, `rbx-instrument-analytics` (audits and adds AnalyticsService tracking), `rbx-perf-profiling` (MicroProfiler), `rbx-scene-analysis` (rendering cost, memory, leaks), `rbx-unit-test` (Jest-Lua / TestEZ detection). — [Assistant Skills docs](https://create.roblox.com/docs/assistant/skills)
- Additional skills exposed with the MCP + Open Cloud feature: `rbx-open-cloud-usage`, `rbx-permissions`, `rbx-import-asset` (imports 3D models from external tools, checks and fixes them in Studio), `rbx-ugc-validation`. — [Open Cloud with the Studio MCP server docs](https://create.roblox.com/docs/studio/mcp-open-cloud)

**Generation features (3D, material, texture, animation, avatar)**
- Roblox's "AI on Roblox" page lists: procedural models (attribute-driven), interactive 3D models (players generate vehicles/planes/weapons from text and preset schemas), Avatar Auto-Setup (rig/cage/segment), mesh generation (textured MeshPart via Assistant or MCP command), Material Generator (seamless tiling MaterialVariants), Texture Generator (geometry-aware textures), plus Code Assist inline completions. — [AI on Roblox docs](https://create.roblox.com/docs/ai/accelerated-workflows)
- MCP-exposed generation tools: `generate_mesh`, `generate_material`, `generate_procedural_model`, `generate_animation` (R15 animation from text, up to 10 seconds, or R6→R15 conversion by asset ID), `generate_avatar` (rigged, animatable R15 avatar from a prompt). — [Studio MCP docs](https://create.roblox.com/docs/studio/mcp)
- 4D generation (Cube foundation model) went to beta on 2026-02-04. It is aimed at in-experience creation by players: schemas split an object into parts and attach behaviors. Launch schemas: **Car-5** (body + four wheels) and **Body-1** (any single-mesh object). — [Roblox Newsroom, 2026-02-04](https://about.roblox.com/newsroom/2026/02/accelerating-creation-powered-roblox-cube-foundation-model)
- The runtime API is `GenerationService:GenerateModelAsync()`; "currently supports two fixed schemas" (`Car5`, `Body1`); takes a `TextPrompt`, optional bounding box and max triangle count; behaviors come from retargetable scripts (`CarBehavior`, `AirplaneBehavior` in `Behaviors.rbxm`). — [Model generation docs](https://create.roblox.com/docs/parts/model-generation)
- Early-access result quoted by Roblox: in the game Wish Master, players generated 160,000+ objects with 4D generation and users of it averaged a 64% increase in play time (vendor-reported). — [Roblox Newsroom](https://about.roblox.com/newsroom/2026/02/accelerating-creation-powered-roblox-cube-foundation-model)
- RDC 2026 (September 2026) roadmap items: **Scene Generation** ("generate a scene layout to speed up prototyping", Late 2026), **NPC Dynamic Behavior** (create NPC behaviors from Studio prompts, Late 2026), **Asset Moderation** instant feedback during development (Late 2026), **Branch and Merge** for places (Early 2027), **Test Teleports** in Studio (Early 2027), 2D engine capabilities such as orthographic camera and sprite-sheet import (Late 2026). — [DevForum: RDC26 What We Announced](https://devforum.roblox.com/t/rdc26-what-we-announced/4865880/1)

**Natural-language / speech / translation APIs**
- Text-to-speech: `AudioTextToSpeech` (properties `Text`, `VoiceID`, `Pitch`, `Speed`, `Volume`), routed via `Wire` to an `AudioEmitter`. — [Add text-to-speech tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/audio/add-text-to-speech)
- Speech-to-text (`AudioSpeechToText`) and LLM text generation (`TextGenerator`) exist as engine classes; all generated text "must be processed through the TextService:FilterStringAsync() method". — [AI on Roblox docs](https://create.roblox.com/docs/ai/accelerated-workflows); [docs index](https://create.roblox.com/docs/llms.txt)
- Automatic translation: 18 languages; enable on the game's localization page (**Settings → Use Translated Content**, then enable languages); translates captured in-game strings plus experience name/description and products; a per-character, per-language quota (initial + monthly) applies; Automatic Text Capture can take days and misses images with embedded text, default leaderboards/chat, and TextBox user text. — [Automatic translation docs](https://create.roblox.com/docs/production/localization/automatic-translations)
- A `Translator` engine class and an "Automatically translate dynamic content" page exist for runtime strings. — [docs index](https://create.roblox.com/docs/llms.txt)

**"Build" (prompt-to-game in the mobile app)**
- Build is an AI game-creation tab in the Roblox mobile app that turns text into playable, publishable games; users must be 9+ with an age check; rolling out gradually starting with New Zealand; focused on 2D/2.5D clicker, arcade, collect-and-score, side-scroller and puzzle games (3D "coming"); daily free prompts, more purchasable with Robux; one creator per game; games default to a 16+ audience; editing the game in Studio permanently removes its Build status. — [Create games with Build docs](https://create.roblox.com/docs/ai/build)

**Policy constraints on AI features**
- All AI-generated content must follow Community Standards; with third-party AI tools you are responsible for outputs and text must go through `TextChatService`; "extended" chatbot-style interactions (no time limit or cross-session memory) force a **Restricted** (18+) rating; AI conversations must carry an in-experience disclosure. — [Games with Generative AI docs](https://create.roblox.com/docs/generative-AI)

**Where it fails (developer reports — anecdotal)**
- DevForum replies to the Planning Mode launch: a looping bug (fixed 2026-04-17), "pretty bad and is unable to generate even simple features (or 3D models)" (user Dog), no transparency about which model runs, and "right now I only find using the MCP server reliable" (user Caxseii). — [DevForum: Planning Mode](https://devforum.roblox.com/t/announcing-planning-mode-for-roblox-assistant/4580715)
- A July 2026 thread says heavy users regularly hit Assistant usage limits, that it sometimes gets stuck, claims a task is finished when it is not, produces incomplete prototypes, and that failed generations still consume usage; no numeric caps are published. — [DevForum: Studio Assistant Limits and Reliability, 2026-07-18](https://devforum.roblox.com/t/studio-assistant-limits-and-reliability/4743968)
- An October 2026 thread reported "odd outputs" from Assistant for days; staff attributed it to a regression from a new experimental model and later deployed a fix. **(snippet only)** — [DevForum](https://devforum.roblox.com/t/roblox-ai-assistant-is-giving-odd-outputs-yet-not-fixed-102626/4954717)
- Official caveat: "The generated script might not function flawlessly." — [Assistant for Studio docs](https://create.roblox.com/docs/assistant/guide)

### Inferences
- Use Studio's generation tools for props, materials, placeholder animations and quick scene dressing; do not plan on them for hero assets or a coherent art style without manual curation (inferred from the 10k-triangle default, the 50/day procedural cap, the "early preview" segmentation label and developer complaints).
- 4D generation is a player-facing feature (a mechanic you can build a game around, like Wish Master), not a creator production shortcut; only two schemas exist.
- Scene Generation and NPC Dynamic Behavior were announced for "Late 2026"; whether they are live in a given Studio build must be checked under **File → Beta Features** before relying on them.
- Build is too constrained (mobile-only, regional rollout, 2D/2.5D, 16+ default, loses status if opened in Studio) to be the main pipeline for a monetizable game, but may be worth watching as the lowest-effort path.
- The most valuable built-in pieces for a repeatable pipeline are Skills (`rbx-instrument-analytics`, `rbx-configs-experimentation`, `rbx-device-simulator-lua`, `rbx-unit-test`) because they encode Roblox-specific procedure that external agents otherwise get wrong.

### Gaps
- No published numbers for Assistant usage caps/quotas, pricing for extra usage, or whether BYOK removes the caps.
- Which underlying models Assistant uses by default is not disclosed in the sources read.
- TTS voice count, language coverage, character limits and quotas were not on the tutorial page; `AudioSpeechToText` and `TextGenerator` limits/quotas were not checked.
- Could not confirm whether Scene Generation / NPC Dynamic Behavior actually shipped by 2026-12-13 (only the RDC "Late 2026" roadmap label).
- Ownership/IP terms for assets generated with Roblox's own AI tools were not found in the pages read.
- No independent benchmark of Assistant code quality vs. external agents was found; all quality evidence is anecdotal.

---

## 2. How do external AI coding agents connect to Roblox Studio, what can they do, and which setups are most productive?

### Takeaway
The standard route in late 2026 is Studio's **built-in MCP server** (one toggle + "Quick connect" for Claude Code, Cursor, Codex CLI, Gemini CLI, VS Code, Claude Desktop, Antigravity), which lets an agent read/edit scripts, run Luau, generate/insert assets, start playtests, read output, take screenshots, simulate input and — with per-game permissions — call Open Cloud to publish, create game passes/products and read analytics without an API key. The older Roblox Rust MCP server and the popular boshyxd community server are both archived; maintained community options are the Chrrxs fork and the freemium WEPPY toolkit.

### Cited Findings

**Official built-in Studio MCP server**
- Enable: **Assistant → … → Manage MCP Servers → Enable Studio as MCP server**. Connect: **Assistant Settings → MCP Servers → Quick connect** and toggle your client (Antigravity, Codex CLI, Claude Code, Claude Desktop, Cursor, Gemini CLI, Visual Studio Code). Restart the client afterwards. A green indicator shows connected clients. — [Studio MCP docs](https://create.roblox.com/docs/studio/mcp)
- Manual config (stdio transport). Windows: `{"mcpServers":{"Roblox_Studio":{"command":"cmd.exe","args":["/c","%LOCALAPPDATA%\\Roblox\\mcp.bat"]}}}`. macOS: `{"mcpServers":{"Roblox_Studio":{"command":"/Applications/RobloxStudio.app/Contents/MacOS/StudioMCP"}}}`. — [Studio MCP docs](https://create.roblox.com/docs/studio/mcp)
- Tool list (as documented Dec 2026):
  - Scripts: `script_read`, `multi_edit` (creates the script if missing), `script_search`, `script_grep`
  - Generation/assets: `generate_animation`, `generate_mesh`, `generate_material`, `generate_procedural_model`, `wait_job_finished`, `generate_avatar`, `search_asset` (Creator Store + inventory), `insert_asset`, `upload_image`, `store_image`
  - Data model: `subagent` (`explore` or `playtest`), `search_game_tree`, `inspect_instance`
  - Execution: `execute_luau` (in `Edit`, `Client` or `Server` data model)
  - Playtest: `get_studio_state`, `start_stop_play`, `get_console_output`, `screen_capture` (screenshots by default, optional video)
  - Input simulation: `character_navigation`, `user_keyboard_input`, `user_mouse_input`
  - Docs/skills: `http_get` (allow-listed Roblox docs), `skill`
  - Places/sessions: `list_place`, `open_place`, `save_place`, `close_place`, `list_roblox_studios`
  - `submit_feedback` — [Studio MCP docs](https://create.roblox.com/docs/studio/mcp)
- One client can drive several Studio instances; every tool call takes a `studio_id` from `list_roblox_studios`. — [Studio MCP docs](https://create.roblox.com/docs/studio/mcp)
- Limits: one place open per Studio instance; `list_place` only works from the start page; a never-saved place must be saved once manually before `save_place` works; **"Saving never publishes."** — [Studio MCP docs](https://create.roblox.com/docs/studio/mcp)
- Security warning: MCP clients can read and change content in **any place you can open in Studio**, not only the open one; connect only trusted clients. — [Studio MCP docs](https://create.roblox.com/docs/studio/mcp)

**Open Cloud through the MCP server (publishing, monetization, analytics without API keys)**
- The MCP server adds `open_cloud_invoke` (method, endpoint under `https://apis.roblox.com`, body, scopes, files). Studio handles credentials; the client never sees a key. Requires a place belonging to a **published** game. — [Open Cloud with the Studio MCP server docs](https://create.roblox.com/docs/studio/mcp-open-cloud)
- Capabilities by permission group: read settings/version history/analytics; change settings, **publish**, restart servers; data stores and memory stores via `execute_luau`; upload assets and manage thumbnails; **create and edit developer products, game passes and ad campaigns**; read/create/remove bans; create secrets and run Luau in the cloud. — [Open Cloud with the Studio MCP server docs](https://create.roblox.com/docs/studio/mcp-open-cloud)
- Permissions are set per game under **MCP → MCP Permissions** (or Assistant → … → Settings → MCP Permissions) with presets **Safe / Balanced (default) / Full access / Custom**; only the human can change them; upload folders must be approved; HTTP domains must be allow-listed. For data stores also enable **Game Settings → Security → Enable Studio Access to API Services**. — [Open Cloud with the Studio MCP server docs](https://create.roblox.com/docs/studio/mcp-open-cloud)
- Cannot be granted to MCP clients: `universe-datastores.control:*`, `universe-datastores.objects:create`, analytics alerts. Data store calls hit **live data**. Uploads become permanent assets that Open Cloud cannot delete. Some endpoints reject the MCP token even with the scope enabled. — [Open Cloud with the Studio MCP server docs](https://create.roblox.com/docs/studio/mcp-open-cloud)
- These MCP permissions apply only to external MCP clients, not to Assistant inside Studio. — [Open Cloud with the Studio MCP server docs](https://create.roblox.com/docs/studio/mcp-open-cloud)

**Roblox's official "coding harness" recipe**
- Roblox documents an end-to-end setup: AI editor (VS Code + Claude Code extension, or Cursor) + Studio **Script Sync** (beta, File → Beta Features) + Studio MCP + Git. It ships a starter repo `WaveSurvival.zip` containing `ServerScriptService/`, `ReplicatedStorage/`, `StarterPlayerScripts/`, a `.gitignore` excluding `.rbxlx`, and an agent context file `WAVE_SURVIVAL.md`; you save a blank place as `WaveSurvival.rbxlx` inside the folder, right-click each service → **Script Sync → Sync to**, then verify with a test script `ServerScriptService/Test.server.luau` and `game:GetService("InstanceFileSyncService"):GetStatus(instance)`. — [Build with a coding harness docs](https://create.roblox.com/docs/ai/coding-harness)
- Division of labor per Roblox: Script Sync carries code for the linked services; MCP covers what Script Sync cannot (e.g. `StarterGui`, `StarterPack`, instances). You may need to approve MCP commands or allow-list MCP tools in your client. — [Build with a coding harness docs](https://create.roblox.com/docs/ai/coding-harness)
- Roblox publishes an agent-readable docs index at `https://create.roblox.com/docs/llms.txt` and Markdown versions of pages (append `.md`). — [Build with a coding harness docs](https://create.roblox.com/docs/ai/coding-harness)

**Deprecated / archived servers**
- `Roblox/studio-rust-mcp-server` (the original open-source reference server; 6 tools: `run_code`, `insert_model`, `get_console_output`, `start_stop_play`, `run_script_in_play_mode`, `get_studio_mode`) was **archived 2026-04-03**; Roblox says it "is no longer being actively developed" and recommends the built-in Studio MCP server. — [GitHub: Roblox/studio-rust-mcp-server](https://github.com/Roblox/studio-rust-mcp-server)
- `boshyxd/robloxstudio-mcp` (507 stars, MIT) was **archived 2026-06-06**; the owner points to the maintained fork `Chrrxs/robloxstudio-mcp`. — [GitHub: boshyxd/robloxstudio-mcp](https://github.com/boshyxd/robloxstudio-mcp)

**Community servers still in play**
- `Chrrxs/robloxstudio-mcp` (426 stars, MIT). Install for Claude Code: `claude mcp add robloxstudio -- npx -y @chrrxs/robloxstudio-mcp@latest --auto-install-plugin`; Codex: `codex mcp add robloxstudio -- npx -y @chrrxs/robloxstudio-mcp@latest --auto-install-plugin`; then fully restart Studio until the plugin shows **Connected**. Differentiators stated: per-peer server/client eval (`eval_server_runtime`, `eval_client_runtime`), `solo_playtest` / `multiplayer_playtest`, breakpoints, `capture_script_profiler`, `capture_micro_profiler`, `get_memory_breakdown`, `manage_monetization`, `manage_experience`, Creator Store search/insert. — [GitHub: Chrrxs/robloxstudio-mcp](https://github.com/Chrrxs/robloxstudio-mcp)
- WEPPY Roblox AI Toolkit (`hope1026/weppy-roblox-mcp`): freemium. Free tier = MCP tool execution, one-way sync (Studio → local), Luau validation; Pro = multi-place (up to five Studio windows), bidirectional sync, bulk ops, terrain generation, "UI Studio", automated test results. Manual server command `npx -y @weppy/roblox-mcp@latest`; Claude Code plugin via `claude plugin marketplace add hope1026/weppy-roblox-mcp --scope user`. Requires Node.js 22+. Proprietary "WEPPY Software License". — [WEPPY README](https://raw.githubusercontent.com/hope1026/weppy-roblox-mcp/main/README.md)

**Productivity reports (all anecdotal)**
- A Japanese beginner devlog (published 2026-07-08): shipped a farming simulator ("Brainrot Bloom Garden", 20 crops, pets, weather, game passes and coin packs) in 12 days using Grok (market research/review), ChatGPT/Codex (design docs, code review, 2D assets), Google Antigravity (main implementation), Claude Code (polish, troubleshooting, Studio connection), **Studio's built-in MCP**, and Blender + MCP add-on for pets; spent about 20,000 yen/month on AI subscriptions. Result two weeks after launch: **3 visits, zero likes**; the author blames cold start and no launch promotion. — [note.com (e_ai)](https://note.com/e_ai/n/n3744e297a153?hl=en)
- Same devlog's failure list: AI declared "finished" while the game had 59 warnings, a placeholder product ID and an incomplete shop GUI; game passes with blank/zero price caused save failures or free purchases; keeping code in two places without sync was error-prone (the author recommends Rojo in hindsight); publishing verification requirements were discovered only at release. — [note.com (e_ai)](https://note.com/e_ai/n/n3744e297a153?hl=en)
- Another Japanese beginner guide (2026-11-18; Studio + Antigravity + Claude Code + Rojo): day one lost to environment setup, three prototypes in the first week, about two more days of fixes after that; requires Claude Pro or higher. No traffic or revenue reported. — [note.com (shinya_blogger)](https://note.com/shinya_blogger/n/ne52f30aed14b?hl=en)
- A Medium author built a mining tycoon with Claude connected to Studio over MCP: server logic took about two hours, visual polish took the most human effort, and they estimated an experienced developer could match it in 15–20 hours. **(snippet only; page returned 403)** — [Medium](https://medium.com/@andy.a.g/i-built-a-roblox-game-using-only-ai-agents-heres-what-happened-ed57b553facc)
- A LinkedIn post claims a Roblox developer shipped a complete game in about four days with Claude Opus as the only programmer. **(snippet only)** — [LinkedIn](https://www.linkedin.com/posts/anjosaaa_as-someone-who-would-know-this-is-just-the-activity-7431391914014244864-X3lc)
- Streamer xQc (streams from 2026-12-08) is building "Rot Run" by describing features in plain language to Claude Code and running separate Claude sessions in parallel for cars, island, graphics and gameplay plus "swarms" of extra agents; he scoped down after a GTA-style city proved too big and posted "I'm overspending on useless prompts but I CANT STOP." No release yet. — [Dexerto, 2026-12-11](https://www.dexerto.com/twitch/xqc-is-building-a-roblox-game-with-claude-and-his-ai-workers-already-took-a-break-to-play-it-3436077/)
- A Claude Code + Rojo guide (posted Feb 27, year not shown) recommends a `CLAUDE.md` that pins: Luau only; `src/server/` → ServerScriptService, `src/client/` → StarterPlayerScripts, `src/shared/` → ReplicatedStorage; file suffixes `.server.luau` / `.client.luau` / `.luau` / `init.luau`; `task.wait()` over `wait()`; set `Parent` last; validate everything on the server; keep sensitive data out of ReplicatedStorage. It notes Claude without context may write JavaScript or vanilla Lua, and that its example output needed a missing RemoteEvent fixed and `SetAsync` changed to `UpdateAsync`. — [DEV Community](https://dev.to/juanzab/how-to-use-claude-code-with-roblox-studio-complete-guide-3n0a)
- A 2025 Hugging Face post found the then-official Roblox MCP infeasible for vibe coding and that one-shot "make me a game" prompts do not work (predates the 2026 built-in server). **(snippet only)** — [Hugging Face blog](https://huggingface.co/blog/vibegame)

### Inferences
- Recommended setup order for one person directing agents (synthesized from the sources above):
  1. Install Studio, Git, and an agent client (Claude Code / Cursor / Codex CLI).
  2. In Studio: enable Script Sync beta (or run Rojo — see section 3), then Assistant → … → Manage MCP Servers → enable + Quick connect your client; restart both.
  3. Create the place, save it once manually (required for `save_place`), publish it once privately (required for Open Cloud MCP permissions and for creating products).
  4. Put a context file in the repo root (`CLAUDE.md` / `AGENTS.md`-style, modeled on `WAVE_SURVIVAL.md` and the DEV guide rules) and point the agent at `https://create.roblox.com/docs/llms.txt`.
  5. Work in phases: agent writes code → `start_stop_play` → `get_console_output` + `screen_capture` → fix → `git commit` per verified phase.
  6. Set MCP Permissions to **Balanced**; temporarily enable monetization/publish scopes only when creating passes/products or publishing, then turn them off.
- "Publish" nuance: the agent cannot publish through `save_place`, but can publish a place version through `open_cloud_invoke` if you enable the publish-related scopes (`universe-places:write` / `universe:write`). Treat that as a deliberate, human-enabled step.
- The built-in server now covers what community servers were created for (script editing, playtest, output, screenshots, input simulation). The remaining reasons to add the Chrrxs fork are multiplayer playtests, profiler/memory capture and server/client runtime eval.
- The consistent failure pattern across anecdotes is not code generation but (a) agents over-reporting completion, (b) visuals/UI polish, and (c) distribution (cold start). A pipeline should include an automated verification pass (playtest + console + screenshots + a second-model review) and a launch plan before building features.
- Because MCP clients can touch any place the account can open, agent work is safest on a dedicated development account/group role that does not own live, earning games (inference from the security warning plus the Open Cloud "live data" note).

### Gaps
- No measured, independent productivity data (time saved, defect rates) for MCP-driven Roblox development; all evidence is self-reported.
- Did not find a shipped, commercially successful game with a documented AI-agent-first workflow and revenue figures.
- The full 43-tool list of the archived boshyxd server and the exact tool count of the Chrrxs fork were not retrieved; the fork's latest release date was not shown (activity not confirmed).
- WEPPY Pro pricing not retrieved.
- Whether Assistant itself can load third-party MCP servers (Blender, Figma) was listed as "next up" in Feb 2026; current status not confirmed in the docs page read.

---

## 3. What is the standard external-editor toolchain, and which parts are essential vs. overkill for tiny games?

### Takeaway
Two sync paths exist: Studio's native **Script Sync** (scripts only, works with Team Create, Roblox's default for agent workflows) and **Rojo 7.7.x** (file system as source of truth for the whole project, still actively released). Around them the maintained stack is Rokit (tool pinning), luau-lsp, Selene, StyLua, Wally or pesde for packages, Lune for scripts, and Open Cloud for publish/test automation. For a tiny game the essentials are sync + Git + luau-lsp + one package source; CI, Luau Execution tests and custom build scripts are optional.

### Cited Findings

**Script Sync (native)**
- Script Sync syncs `Script`, `LocalScript`, `ModuleScript` and `Folder` instances to local files both ways; other instance types in a synced folder are ignored. Setup: select folder(s) in Explorer → right-click → **Script Sync → Sync with Directory…**. — [Script Sync docs](https://create.roblox.com/docs/scripting/sync)
- File naming: `name.luau` = ModuleScript, `name.server.luau` = server Script, `name.client.luau` = client Script, `name.local.luau` = LocalScript, `name.legacy.luau`, `name.plugin.luau`, `name/init.*.luau` = script with children. — [Script Sync docs](https://create.roblox.com/docs/scripting/sync)
- Limits: 10,000 scripts per top-level synced instance, 128 top-level synced instances; attributes and tags on scripts are ignored (possible data loss); models/parts are not in Git with this workflow; conflict dialog offers **Keep Studio** or **Keep Disk**. — [Script Sync docs](https://create.roblox.com/docs/scripting/sync)
- Roblox's own positioning: Rojo "is a better choice" if you want the entire project (not just code) in version control or the file system as source of truth; Script Sync is an add-on to a Studio workflow and works with Roblox's collaboration tools. With Team Create, multiple people syncing the same script can overwrite each other, and merging a Git branch does not update the place for others. — [Script Sync docs](https://create.roblox.com/docs/scripting/sync)
- The coding-harness tutorial still describes Script Sync as a beta feature to enable under File → Beta Features. — [Build with a coding harness docs](https://create.roblox.com/docs/ai/coding-harness)

**Rojo**
- Latest releases: **v7.7.1 (2026-10-02)**, v7.7.0 (2026-07-02), v7.7.0-rc.1 (2025-11-30), v7.6.1 (2025-11-07), v7.6.0 (2025-10-11). — [Rojo releases](https://github.com/rojo-rbx/rojo/releases)
- v7.7.0 introduced `rojo syncback` (convert an existing place file into a Rojo project, configured by `syncbackRules`; docs "forthcoming") and moved networking from long-polling to websockets + MessagePack. v7.7.1 fixes Windows `\\?\` path issues and notes another patch is likely. — [Rojo releases](https://github.com/rojo-rbx/rojo/releases)
- Roblox's official docs cover Rojo and recommend installing it through the **Rokit** toolchain manager with a `rokit.toml`, then `rokit install`; the docs' example pins (`rojo-rbx/rojo@7.6.1`, `upliftgames/wally@0.3.2`, `lune-org/lune@0.10.4`) lag the latest releases. **(pins from search snippet)** — [Roblox Rojo docs](https://create.roblox.com/docs/projects/rojo); [Third-party tools docs](https://create.roblox.com/docs/projects/external-tools)
- Basic Rojo commands as used in a 2026 guide: `rojo init`, `rojo plugin install`, `rojo serve`, then Studio → Plugins → Rojo → Connect. (That guide installs via the older `aftman add rojo-rbx/rojo`.) — [DEV Community](https://dev.to/juanzab/how-to-use-claude-code-with-roblox-studio-complete-guide-3n0a)

**Language server, lint, format**
- luau-lsp latest: **1.70.1 (2026-09-27)**, 1.70.0 (2026-09-20), 1.69.0 (2026-07-18); synced to Luau 0.740; has a companion Studio plugin (settings under `luau-lsp.studioPlugin.*`). — [luau-lsp releases](https://github.com/JohnnyMorganz/luau-lsp/releases)
- Roblox's third-party tools page lists selene (linter), StyLua (formatter), Luau Language Server, Lune (standalone Luau runtime for build/deploy/automation scripts), Tarmac (image upload + asset-ID map) and rbx-merge (readable diffs/merges of place files), with the warning that none are maintained by Roblox. — [Third-party tools docs](https://create.roblox.com/docs/projects/external-tools)

**Package managers**
- Wally: last stable **v0.3.2 is from 2023-06-05**; v0.4.0-alpha.0 (2026-09-26) and v0.4.0-alpha.1 (2026-10-12) show development resumed in late 2026. Commands in Roblox's docs: `wally init`, add packages to `wally.toml`, `wally install`, then map the `Packages` directory into `default.project.json` (example maps it under `ReplicatedStorage`). — [Wally releases](https://github.com/UpliftGames/wally/releases); [Third-party tools docs](https://create.roblox.com/docs/projects/external-tools)
- pesde: actively released — **v0.7.6 (2026-11-28)**, v0.7.5 (2026-11-22), v0.7.4 (2026-09-09). — [pesde releases](https://github.com/pesde-pkg/pesde/releases)

**Open Cloud automation**
- Publish a place: `PATCH https://apis.roblox.com/assets/v1/assets/{placeId}` with header `x-api-key`, multipart fields `request={"assetId": {placeId}, "assetType": "Place", "published": true}` and `fileContent=@place.rbxl;type=application/octet-stream` (or `application/xml` for `.rbxlx`). Returns an operation to poll at `GET https://apis.roblox.com/assets/v1/operations/{operationId}`. `published` must be explicitly `true` or the upload is only saved. — [Open Cloud place publishing guide](https://create.roblox.com/docs/cloud/guides/usage-place-publishing)
- Key permissions: `universe:publish` (publish) or `universe-places:write` (save only); the key must be created under a **user** account — group-owned keys cannot be granted publish. — [Open Cloud place publishing guide](https://create.roblox.com/docs/cloud/guides/usage-place-publishing)
- Limitation: the API does not update places containing `EditableImage`, `EditableMesh`, `PartOperation` (unions), `SurfaceAppearance` or `BaseWrap` instances — publish those from Studio. — [Open Cloud place publishing guide](https://create.roblox.com/docs/cloud/guides/usage-place-publishing)
- Luau Execution: `POST /cloud/v2/universes/{universe_id}/places/{place_id}/luau-execution-session-tasks` (or `/versions/{version_id}/…`), scope `universe.place.luau-execution-session:write`; max 5 minutes per task, 10 incomplete tasks per place, create-task rate limit 5/minute per key owner; physics does not run and Scripts/LocalScripts do not auto-run; intended for automated tests in CI and config updates; reference implementation `Roblox/place-ci-cd-demo` (Rojo build → upload → run tests). — [Luau execution docs](https://create.roblox.com/docs/cloud/reference/features/luau-execution)
- Other Open Cloud surfaces with guides: data stores, ordered data stores, memory stores, MessagingService publish, assets upload, engine instances, webhooks, experience configs and experiments. — [docs index](https://create.roblox.com/docs/llms.txt)
- Operational scripts via Open Cloud share the experience-level data store request budget with live servers; rate-limit them. — [Data store best practices](https://create.roblox.com/docs/cloud-services/data-stores/best-practices)
- A community GitHub Action wrapping Luau Execution exists ("Roblox Luau Execution via Open Cloud", listed 2026-03-13). **(snippet only)** — [GitHub Actions marketplace news](https://devops-actions.github.io/github-actions-marketplace-news/blog/2026/03/13/roblox-luau-execution-via-open-cloud)

### Inferences
- Minimal fast stack for a tiny game: Studio + Script Sync (or Rojo) + Git + luau-lsp + StyLua, packages vendored or pulled with Wally/pesde. This is enough for an agent to edit files and for you to roll back.
- Choose Script Sync when most of the game lives in Studio (kits, hand-placed maps, Team Create, Assistant use). Choose Rojo when the agent should own everything as files, when you want to generate a place file in CI (`rojo build`) and publish with Open Cloud, or when stamping many games from one repo template. `rojo syncback` (7.7.0+) reduces the cost of adopting Rojo on a kit-based place.
- Rokit is the tool manager Roblox documents; the aftman command in the DEV guide reflects an older setup. Prefer Rokit for new projects (inference from the official docs; aftman's own status was not checked).
- Wally's three-year gap between stable releases (2023 → alpha in late 2026) is a maintenance warning; pesde is the actively released alternative. Registry breadth (how many libraries publish to each) was not measured, so do not assume either is complete.
- Overkill for games built in days: GitHub Actions deploy pipelines, Luau Execution test suites, Tarmac, custom Lune build scripts. They become worthwhile once a shared core framework is reused across many games (one test suite protects all of them) or when a game earns enough that a bad publish is costly.
- The Open Cloud publish limitation (no unions, `SurfaceAppearance`, `EditableMesh`) is a practical blocker for CI publishing of visually rich places; publish from Studio (or via MCP) in those cases.

### Gaps
- Latest versions/dates for Rokit, Lune, Selene, StyLua, Tarmac, rbx-merge, run-in-roblox and aftman were not verified (GitHub API was not reachable from this environment; only selected release feeds were read).
- No current primary source was read on `run-in-roblox` maintenance status; a community gist describes a Windows Rojo + run-in-roblox test flow **(snippet only)**.
- Whether Jest-Lua runs cleanly under Luau Execution in late 2026 is unconfirmed (a forum post said it was pending a fork change) **(snippet only)** — [DevForum beta thread](https://devforum.roblox.com/t/beta-open-cloud-engine-api-for-executing-luau/3172185).
- Unverified background knowledge (needs confirmation before use): typical Rokit commands (`rokit init`, `rokit add rojo-rbx/rojo`), `rojo build -o game.rbxl`, and generating a `sourcemap.json` for luau-lsp were not checked against current docs in this session.

---

## 4. Which open-source libraries are the de facto standard for a small commercial game in 2026?

### Takeaway
Player data has a clear default (**ProfileStore**, successor to ProfileService; DataStore2 is officially legacy; Knit is archived). Networking and UI have no single standard — Zap and Blink are the maintained buffer-networking options, and UI is split between react-lua (Roblox-backed), Vide (most recently released) and Fusion (no release since Aug 2024). For analytics, A/B configs and anti-cheat basics, Roblox's built-in services now cover what a small game needs.

### Cited Findings

**Player data**
- ProfileStore (MAD STUDIO / loleris): "Periodic DataStore saving solution with session locking"; single ModuleScript; `:StartSessionAsync()`, `Profile.Data`; Apache-2.0; 380 stars; Creator Store asset `https://create.roblox.com/store/asset/109379033046155/ProfileStore`; docs at `https://madstudioroblox.github.io/ProfileStore/`. Not designed for global leaderboards/state. — [GitHub: MadStudioRoblox/ProfileStore](https://github.com/MadStudioRoblox/ProfileStore)
- The author describes ProfileStore as "a successor to ProfileService" with a more responsive session-lock mechanism using MessagingService; profiles are backwards-compatible with ProfileService data; the ProfileService thread is labeled stable but no longer supported and points new projects to ProfileStore. **(snippet only)** — [DevForum: ProfileStore](https://devforum.roblox.com/t/profilestore-save-your-player-data-easy-datastore-module/3190543); [DevForum: ProfileService](https://devforum.roblox.com/t/save-your-player-data-with-profileservice-datastore-module/667805)
- Roblox's own guidance: "DataStore2 is legacy. Don't use it in new experiences" (a beta migration tool exists); before adopting any third-party data module, check ownership, maintenance status and that you can access/migrate data without it. — [Data store best practices](https://create.roblox.com/docs/cloud-services/data-stores/best-practices)

**Frameworks**
- Knit is archived: "Knit has been archived and will no longer receive updates" (archived 2024-07-31). — [GitHub: Sleitnick/Knit](https://github.com/Sleitnick/Knit)

**Networking**
- Zap (buffer-based, validates all received data): latest **v0.6.29 (2026-06-23)**, prior v0.6.28 (2025-12-13). — [Zap releases](https://github.com/red-blox/zap/releases)
- Blink (IDL compiler for buffer networking) appears at version 0.18.9 in a recent third-party benchmark; ByteNet's last push was reported as August 2025; newer entrants include BlinkBlox, Packet, Warp, QuickNet, NetRay (benchmarks are self-published by library authors). **(snippet only)** — [DevForum: BlinkBlox](https://devforum.roblox.com/t/blinkblox-buffer-networking-that-checks-everything-a-client-sends/4898948); [DevForum: Blink](https://devforum.roblox.com/t/blink-an-idl-compiler-written-in-luau-for-roblox-buffer-networking-0111/2959671); [GitHub: ByteNet](https://github.com/ffrostfall/ByteNet)

**UI**
- react-lua (`jsdotlua/react-lua`): latest release v17.2.1 (2024-12-04). Roblox's docs show Wally pins `jsdotlua/react@17.2.1` and `jsdotlua/react-roblox@17.2.1`. A DevForum guide states react-lua is maintained by Roblox and that most Studio plugins and the Roblox app are written in it **(snippet only)**. Roact is deprecated in favor of react-lua **(snippet only)**. — [react-lua releases](https://github.com/jsdotlua/react-lua/releases); [Third-party tools docs](https://create.roblox.com/docs/projects/external-tools); [DevForum: How To React + Roblox](https://devforum.roblox.com/t/how-to-react-roblox/2964543)
- Fusion: latest release is still v0.3-beta from 2024-08-30. — [Fusion releases](https://github.com/dphfox/Fusion/releases)
- Vide: v0.4.1 (2026-07-11), v0.4.0 (2026-01-17) — the most recently released of the three. — [Vide releases](https://github.com/centau/vide/releases)

**Built-in services that replace libraries**
- Analytics: `AnalyticsService` with Economy, Funnel, Journey and Custom event dashboards in Creator Dashboard; limits include 10 funnels, 100 steps per funnel, 100 custom event names, 3 custom fields per event, 10 economy resource types, global rate limit 120 + (20 × CCU) requests/minute; charts take about 24 hours to appear. — [Analytics event types docs](https://create.roblox.com/docs/production/analytics/event-types)
- Remote config and A/B testing: Experience Configs / ConfigService and Experiments, with the built-in skill `rbx-configs-experimentation`. — [Assistant Skills docs](https://create.roblox.com/docs/assistant/skills); [docs index](https://create.roblox.com/docs/llms.txt)
- Anti-exploit basics: Roblox documents a **server authority model** (server simulates state, clients send inputs only; prevents fly/speed hacks; recommended for competitive games) and an optional **Device Trust API** that returns a trust level on join for you to act on. — [Security and cheat mitigation tactics](https://create.roblox.com/docs/scripting/security/security-tactics)
- Testing: the `rbx-unit-test` skill detects Jest-Lua or TestEZ and has a fallback harness. — [Assistant Skills docs](https://create.roblox.com/docs/assistant/skills)
- Monetization helpers in the engine: `MarketplaceService.ProcessReceipt`, price optimization, `RankProductsAsync` (call once at join; strict rate limit), `RecommendTopProductsAsync`, subscriptions APIs (`PromptSubscriptionPurchase`, `GetUserSubscriptionStatusAsync`). — [Developer Products docs](https://create.roblox.com/docs/production/monetization/developer-products); [Subscriptions docs](https://create.roblox.com/docs/production/monetization/subscriptions)

### Inferences
- Default stack for a small monetized game built by agents: ProfileStore (data) + plain `RemoteEvent`s with server-side validation or Zap (networking) + plain Instances/ScreenGuis or react-lua/Vide (UI) + built-in AnalyticsService + ConfigService. Avoid Knit and DataStore2 in new work.
- For AI-agent productivity, library choice should favor what the model has seen most and what is easiest to verify: plain RemoteEvents and ProfileStore are heavily documented; IDL-compiled networking (Zap/Blink) adds a build step that tiny games do not need until bandwidth or exploit hardening matters.
- Fusion's lack of a release since August 2024 and react-lua's last tag in December 2024 mean "maintained" is uncertain for both from release data alone; Vide is the only one of the three with 2026 releases. Commit activity was not checked, so this is a signal, not proof of abandonment.
- Because ProfileStore is not meant for global state, leaderboards need `OrderedDataStore` or MemoryStore separately.

### Gaps
- No authoritative popularity data (download counts, usage in top games) was found for any library; "de facto standard" claims rest on forum consensus and maintenance status.
- State-management libraries (e.g. Charm, Reflex, Rodux), ECS libraries (jecs, Matter), replication helpers (Replica/ReplicaService), admin/command tools (Cmdr, HD Admin) and promise/signal/janitor utilities were not researched in this session.
- No open-source, well-maintained pet / inventory / trading system was identified; what surfaced were paid kits on third-party marketplaces (section 5).
- No open-source monetization wrapper was verified.
- Roblox's own open-source packages beyond react-lua (and Jest-Lua/TestEZ mentions) were not catalogued.
- ProfileStore's Wally/pesde package name and last commit date were not shown on the page read.
- Blink's and ByteNet's current release dates were not read from their release feeds.

---

## 5. What templates, starter kits and game kits exist for hit formats, what do they cost, how good are they, and what are the backdoor risks?

### Takeaway
Roblox's official templates do not cover the money-making formats (no official tycoon, simulator, RNG, tower defense or "steal a" kit was listed); those come from third-party marketplaces at roughly $5–$30, with mixed reviews and no security guarantee. Free models and plugins remain a live backdoor vector in 2026, and the more damaging attacks on developers are session-stealing malware delivered through fake job offers.

### Cited Findings

**Official templates**
- Roblox lists 23 uncopylocked templates: Platformer, UGC Homestore, Laser Tag, FPS System, Racing, Baseplate, Modern City, Village, Castle, Suburban, Pirate Island, Classic Obby (checkpoints, fast pads, jump pads, hazards), Starting Place, Line Runner, Capture the Flag, Team/FFA Arena, Combat, Concert, Move It Simulator, Mansion of Wonder, Flat Terrain, Classic Racing, Classic Baseplate. Most are opened from Studio's landing page. — [Templates docs](https://create.roblox.com/docs/resources/templates)
- The official AI coding-harness tutorial ships a **WaveSurvival** starter repo (server logic, enemy AI, wave management, shared modules, `WAVE_SURVIVAL.md` agent context). — [Build with a coding harness docs](https://create.roblox.com/docs/ai/coding-harness)
- A "Plant reference project" and a code samples page also exist in the docs index. — [docs index](https://create.roblox.com/docs/llms.txt)

**Paid third-party kits (prices as listed; quality unverified)**
- BuiltByBit "Steal A Brainrot KIT v1.0": $20.99; reviews mixed — "a few bugs that caused issues during runtime", "not ready to play", one reviewer suggests using the free Roblox template instead. **(snippet only; page returned 403)** — [BuiltByBit](https://builtbybit.com/resources/steal-a-brainrot-kit.79703/reviews)
- BuiltByBit "Steal from brainrots template v1.0": $30.00, described by the seller as "highly configurable — change prices, drop rates, maps, everything in one place". **(snippet only)** — [BuiltByBit](https://builtbybit.com/resources/steal-from-brainrots-template.103921/)
- BuiltByBit "Full Tycoon Build Roblox v1.0": $5.99 (seller says equivalent commissions run $50–$200+); "Brainrot Asset Pack | Bases | Shops" $22.19 (list $29.99); "Advanced Brainrot RNG Kit", "Advanced Simulator UI Kit", "Simulator UI Pack", "Slime Tower Tycoon Template", "Easy Tycoon Engine", "Advanced Roblox Shop System" also listed. **(snippet only)** — [BuiltByBit tycoon build](https://builtbybit.com/resources/full-tycoon-build-roblox.116617/); [Brainrot asset pack](https://builtbybit.com/resources/brainrot-asset-pack-bases-shops.103828/); [Advanced Brainrot RNG Kit](https://builtbybit.com/resources/advanced-brainrot-rng-kit.109768/)
- A BuiltByBit "Tycoon Kit v1.0" review says the kit "contains significant structural, scripting, and compatibility problems". **(snippet only)** — [BuiltByBit reviews](https://builtbybit.com/resources/tycoon-kit.77254/reviews)
- itch.io: "Tycoon kit" (bloxcode) $6.00+ (conveyors, droppers/upgraders); "Roblox Building/Tycoon kit" (polysw) $10.00+ (character customization, build plots, currency). **(snippet only)** — [itch.io bloxcode](https://bloxcode.itch.io/tycoon-kit); [itch.io polysw](https://polysw.itch.io/roblox-tycoon-game-kit)

**Creator Store as a kit source**
- Only models and plugins can be sold for USD. Docs page read: plugins $4.99–$249.99, models $2.99–$49.99; sellers keep 100% of net proceeds minus taxes/processing; 30-day escrow. A search snippet of another doc version gave the model maximum as $249.99 — conflicting figures. — [Creator Store docs](https://create.roblox.com/docs/production/creator-store); contradicted by snippet of [Sell on the Creator Store](https://create.roblox.com/docs/production/sell-on-creator-store)
- Only individual accounts can buy USD assets (groups cannot); a group game can dynamically load a paid model only if it was inserted before publish; forks of uncopylocked games cannot load restricted child assets unless the forker also bought the model. — [Creator Store docs](https://create.roblox.com/docs/production/creator-store)
- Creator Store rules prohibit obfuscated code, requiring remote assets, and unnecessarily large scripts in distributed assets. — [Creator Store docs](https://create.roblox.com/docs/production/creator-store)

**Backdoor and malware risk**
- Roblox's own security page: Creator Store assets can contain backdoors (server-side scripts giving their author control); moderation "does not guarantee" removal; concealment includes obfuscation and whitespace pushing code off-screen; Toolbox flags models containing scripts. — [Vulnerabilities from third-party assets](https://create.roblox.com/docs/scripting/security/third-party-vulnerabilities)
- Mitigation offered: set `SandboxedInstance` to Experimental on Workspace, set the model's `Sandboxed` property true, grant only needed `Capabilities`; be especially careful with `Network`, `DataStore`, `AssetRequire`, `CapabilityControl`, `LoadString`. Sandboxing is still described as beta with possible "lacking Capability" errors. — [Vulnerabilities from third-party assets](https://create.roblox.com/docs/scripting/security/third-party-vulnerabilities)
- 2026 DevForum thread titles indicate the problem is ongoing: "Creator store flooded with ID-verified viruses" (last active 2026-04-29) and "New Creator Store viruses completely bypass sandboxing, running obfuscated code" (last active 2026-11-17). Titles only; contents not read. — [DevForum tag: virus](https://devforum.roblox.com/tag/virus)
- Malwarebytes (2026-06-17, citing 404 Media): developers lost entire games after fake Discord "project-manager" job offers persuaded them to run a file (e.g. a Python package "robase" posing as a database tool); an infostealer took browser session tokens, bypassing 2FA, giving attackers the game, the group and its Robux. One 15-year-old's game earning about 10,000 Robux/day took 30+ days to recover. — [Malwarebytes](https://www.malwarebytes.com/blog/scams/2026/06/roblox-developers-are-losing-entire-games-to-malware-attacks)
- A "MODDED Edition" Roblox game page carries the line "Original Game Credit: Steal a Brainrot by BRAZILIAN SPYDER", i.e. clones of the format exist on-platform with attribution to the original. **(snippet only)** — [Roblox game page](https://www.roblox.com/games/89234308807385)

### Inferences
- With agents able to write a tycoon/simulator core in hours (section 2 anecdotes), a $5–$30 kit's main value is map/UI art and a reference structure, not code. Buying a kit and having an agent audit and rewrite its server code into your own framework is likely safer than shipping kit code as-is.
- Kit intake checklist (derived from the Roblox security page and Creator Store rules): open in an empty, unpublished place; search all scripts for `require(` with numeric IDs, `loadstring`, `getfenv`, `HttpService`, `MarketplaceService:Prompt*`, `TeleportService`; reject anything obfuscated; delete unknown plugins; enable sandboxing on untrusted models; never install executables or packages sent by a "client" or "recruiter".
- Format kits that copy a named hit raise IP questions (the original creator can be identified and credited, as the "MODDED Edition" example shows); none of the sources read stated what rights kit sellers actually hold.
- "Leaked" kits (stolen copies of live games) carry both the highest backdoor risk and IP/DMCA exposure; no source read here quantified that, so treat as a reasoned caution, not a measured fact.
- The absence of official templates for tycoon/simulator/RNG/TD means a self-built reusable core (section 8) is the cleaner route for repeat shipping.

### Gaps
- No systematic quality review of any paid kit; prices and review quotes came from search snippets (BuiltByBit pages returned HTTP 403).
- Did not find specific kits for "Grow a Garden"-style farming, tower defense, or wave survival with prices, nor whether any kit is sold uncopylocked on Roblox itself.
- License terms of third-party kits (single-game use, resale, attribution) were not retrieved.
- No data on how often purchased kits contain backdoors.
- Contents of the two 2026 Creator Store virus threads were not read, so the sandbox-bypass claim is unverified beyond the thread title.
- Whether Studio's landing page in Dec 2026 offers newer genre templates than the docs list was not checked in Studio itself.

---

## 6. Where do assets come from fast, and what are the licensing and moderation constraints on AI-generated assets?

### Takeaway
Fastest sources are (1) Creator Store search/insert driven by the agent, (2) Studio's built-in mesh/material/texture/animation/avatar generators, (3) external generators such as Meshy or Tripo imported as FBX/OBJ/glTF, and (4) licensed music now including Epidemic Sound (from Dec 2026). Every upload is moderated and permanently attributed to your account; commercial rights for external generators depend on paid plans; Roblox's policy text on IP ownership of AI output was not found.

### Cited Findings

**Creator Store**
- Categories: 3D Assets, Visual Effects, 2D Assets (decals, videos, fonts), Gameplay (scripts, packages, tooling), Plugins, Audio. Acquired assets go to your inventory for reuse in any of your projects. — [Creator Store docs](https://create.roblox.com/docs/production/creator-store)
- Agents can search it and insert directly: MCP `search_asset` (filters for type, price, tags, scope) and `insert_asset` (models, meshes, images, audio, video, animations, packages); Assistant can search free and paid assets. — [Studio MCP docs](https://create.roblox.com/docs/studio/mcp); [Assistant for Studio docs](https://create.roblox.com/docs/assistant/guide)
- Asset Privacy: enable before import so images/meshes/decals default to Restricted; restricted assets will not load without permission; "asset privacy is not DRM". — [Creator Store docs](https://create.roblox.com/docs/production/creator-store)
- Distribution limits per 30 days (verified vs unverified): mesh 200/10, image 200/10, model 200/10, audio 100/10, plugins 10/2. — [Creator Store docs](https://create.roblox.com/docs/production/creator-store)

**Audio and music**
- Epidemic Sound tracks began rolling out on Roblox on 2026-12-02; creators can take royalty-free music from the Creator Store for experiences; the license covers Roblox only (off-platform video needs separate licensing). **(snippet only)** — [GamesBeat](https://gamesbeat.com/roblox-teams-up-with-epidemic-sound-to-bring-licensed-music-to-games-and-gameplay-clips/); [Music Business Worldwide](https://www.musicbusinessworldwide.com/roblox-partners-with-epidemic-sound-to-bring-royalty-free-music-to-games-and-on-platform-creator-content/)
- Community posts quote the Terms of Use for Licensed Music: up to 250 distinct licensed tracks at one time in a single experience; no building a streaming service/music library; no charging users to hear a specific track. **(snippet only; forum quote, not the ToS itself)** — [DevForum](https://devforum.roblox.com/t/music-on-roblox-tos-rule/3305661)
- Secondary blogs state own-audio uploads must be rights-cleared, under 20 MB and 7 minutes, with 2,000 free audio imports per 30 days for ID-verified accounts vs 100 unverified. **(snippet only; not confirmed on official docs)** — [Mubert blog](https://mubert.com/blog/roblox-epidemic-sound-music-creator-store-moments)
- ID/age verification unlocks distributing audio under 10 seconds and more of each asset type. — [Account verification docs](https://create.roblox.com/docs/production/publishing/account-verification)

**In-Studio AI generation**
- Mesh generation from text or image with bounding box and triangle limit (default 10,000); material generation for tileable MaterialVariants; texture generator; `generate_animation` (R15, up to 10 s); `generate_avatar`; procedural models (50 per 24 h). — [Assistant for Studio docs](https://create.roblox.com/docs/assistant/guide); [Studio MCP docs](https://create.roblox.com/docs/studio/mcp); [AI on Roblox docs](https://create.roblox.com/docs/ai/accelerated-workflows)
- "All generations go through the same moderation and Community Standards as the rest of the platform"; you are responsible for content generated in your games. — [AI on Roblox docs](https://create.roblox.com/docs/ai/accelerated-workflows)

**External AI mesh generators**
- Meshy's Roblox page says its paid plans include commercial rights covering game passes and UGC items that include generated assets, and cites Roblox mesh limits of about 10K triangles for batch import and 21K for single import. **(vendor marketing; snippet only)** — [Meshy](https://www.meshy.ai/use-cases/free-game-assets/roblox-developers)
- A November 2026 comparison says free tiers of Meshy and Tripo require attribution or restrict commercial use, that Tripo's free plan states output IP belongs to Tripo, refers to a 20,000-triangle ceiling, and notes Tripo output up to 50,000 triangles usually needs remeshing. **(competitor-authored; snippet only)** — [Nilo](https://www.nilo.io/articles/meshy-vs-tripo-roblox-models)
- A Tripo guide says Studio's 3D Importer accepts FBX, OBJ and glTF. **(snippet only)** — [Tripo blog](https://www.tripo3d.ai/ko/blog/how-to-use-ai-3d-models-in-roblox-studio)
- The `rbx-import-asset` skill "imports 3D models from external tools, then checks and fixes them in Studio"; import workflows check mesh triangle limits and wait for moderation. — [Open Cloud with the Studio MCP server docs](https://create.roblox.com/docs/studio/mcp-open-cloud)
- A beginner devlog used Blender with an MCP add-on to make pet models and ChatGPT/Codex for 2D assets, importing 18 assets and mapping asset IDs on day 5. — [note.com (e_ai)](https://note.com/e_ai/n/n3744e297a153?hl=en)

**Uploads, icons, thumbnails**
- MCP `upload_image` uploads images from HTTP URLs and returns asset IDs; with Open Cloud permissions the client can upload assets and manage thumbnails (`universe.thumbnail:*`). Uploads "become permanent assets owned by the game owner (or group)" that Open Cloud cannot archive or delete; "You are responsible for everything uploaded to your account, including uploads made by your client." — [Studio MCP docs](https://create.roblox.com/docs/studio/mcp); [Open Cloud with the Studio MCP server docs](https://create.roblox.com/docs/studio/mcp-open-cloud)
- A DevForum report says one image with a flagged name caused an entire batch import to be rejected by moderation. **(snippet only)** — [DevForum: 3D Importer](https://devforum.roblox.com/t/3d-importer-full-release/2057539?page=3)
- RDC 2026 roadmap: "Asset Moderation (Late 2026): instant, detailed moderation feedback during development" and content-violation changes expected to reduce bans by nearly 40% for well-intentioned creators. — [DevForum: RDC26](https://devforum.roblox.com/t/rdc26-what-we-announced/4865880/1)
- Tarmac uploads images and generates a module mapping file paths to asset IDs. — [Third-party tools docs](https://create.roblox.com/docs/projects/external-tools)

### Inferences
- Fast asset order of preference: Creator Store search/insert → in-Studio generation for props/materials → external generator (paid plan) + Blender cleanup for hero assets → commission (section 10) only for icon/thumbnail and key UI.
- Because uploads are permanent, attributed and moderated, let the agent upload only from an approved folder you have reviewed, and use neutral file names; moderation strikes accrue to the account that owns live games.
- Triangle-limit figures conflict (10K default in Assistant generation; 10K/21K per Meshy; 20K per Nilo). Budget external meshes at ≤10K triangles to be safe and verify against Roblox's current mesh spec before batch work.
- Thumbnails/icons from image models are subject to the same moderation as any image; none of the sources read set a special rule for AI-made thumbnails.
- Use paid tiers of external generators for anything shipped commercially; free-tier terms (attribution, vendor-owned IP) are incompatible with a monetized game.

### Gaps
- Roblox's Terms of Use text on ownership/licensing of AI-generated assets (both from Roblox tools and third-party tools) was not found in the pages read.
- Official current numbers for mesh triangle limits, audio file size/length limits and free upload quotas were not read from primary docs.
- Rodin (Hyper3D) was not researched; no Roblox-specific findings.
- UI kit sources (beyond BuiltByBit UI packs in section 5), icon-pack sources and animation marketplaces were not researched in depth.
- No official statement found on whether AI-generated thumbnails/icons get different moderation or discovery treatment.
- Status of older licensed libraries (APM, Monstercat) in 2026 not confirmed.

---

## 7. What must be done to publish and monetize a new experience?

### Takeaway
Since 2026-05-19, reach is tiered by creator verification: anyone can publish privately; an age-checked account (2+ days old) can release to Trusted Friends and 16+ users; reaching all ages needs ID/age verification, 2FA, a Plus/Premium subscription or a refundable 1,000-Robux per-game fee, the full content questionnaire and passing an evaluation with 16+ players first. Monetization (passes, developer products, subscriptions) only needs a published game plus correct server-side receipt handling; group ownership costs 100 Robux and adds payout splits but the **group owner** must meet the publishing requirements.

### Cited Findings

**Publishing mechanics and limits**
- First publish: Studio **File → Publish**, add icon and thumbnail, name, genre, description. New games are visible only to the creator, editors and permitted group members. Places must stay under 100 MB. You can release up to **5 never-before-released games per day**. — [Create and publish games and places](https://create.roblox.com/docs/production/publishing/publish-games-and-places)
- Audience controls live in Creator Dashboard → **Publish settings → Manage Audience → Manage access**: Early testers (always on; up to 10 similar-aged or trusted friends), Playtesters, Friends, or public. Public games can be excluded from recommendations under Audience → Advanced Settings. — [Create and publish games and places](https://create.roblox.com/docs/production/publishing/publish-games-and-places)

**Verification tiers (effective 2026-05-19)**
- Tier 1 personal use: anyone. Tier 2 Trusted Friends + 16+: age check, account in good standing, account at least 2 days old. Tier 3 all ages (incl. Roblox Kids and Select): Tier 2 plus ID verification, 2FA, active Roblox Plus or Premium, and passing a new evaluation process. — [DevForum: New Publishing Requirements & Evaluation Process, 2026-04-13](https://devforum.roblox.com/t/new-publishing-requirements-evaluation-process-for-games/4573166)
- May 11, 2026 update: a one-time, refundable **1,000 Robux per-game publishing fee** can replace the Plus/Premium subscription. — [DevForum: New Publishing Requirements](https://devforum.roblox.com/t/new-publishing-requirements-evaluation-process-for-games/4573166)
- Current docs wording for all-ages release: facial age estimation if under 18 or government ID if 18+; 2FA; Plus/Premium for 2 consecutive months **or** the 1,000 Robux fee (refundable if the game keeps 25 highly engaged players for 60 days without moderation); optional expedited review fee of 50,000 Robux (refund requestable after 90 days under similar conditions); pass the Kids and Select evaluation; complete the full Content Ratings Questionnaire with a Minimal, Mild or Moderate (9+) rating. — [Create and publish games and places](https://create.roblox.com/docs/production/publishing/publish-games-and-places)
- Evaluation: the game is first trialed with age-checked users over 16; signals such as account age, play history and platform spend are used to confirm engagement is genuine; no fixed duration — depends on how fast older users engage; progress shown in Creator Hub. — [DevForum: New Publishing Requirements](https://devforum.roblox.com/t/new-publishing-requirements-evaluation-process-for-games/4573166)
- Eligibility is checked each time a game is published; for group games the **group owner** must meet the requirements (only the owner needs Plus; authorized members need 2FA to publish). — [DevForum: New Publishing Requirements](https://devforum.roblox.com/t/new-publishing-requirements-evaluation-process-for-games/4573166)
- Questionnaire shortcut: answering "No" to the age-restricted content question gives a "Content May Vary" rating and releases only to age-checked users 16+; you can complete the full questionnaire later to expand reach. RDC26 confirms most regions need only one age question to reach players 16+. — [Create and publish games and places](https://create.roblox.com/docs/production/publishing/publish-games-and-places); [DevForum: RDC26](https://devforum.roblox.com/t/rdc26-what-we-announced/4865880/1)
- RDC26: the Highly Engaged Player threshold was lowered from 250 to 100 in November (2026); "Early Testing" with up to 10 age-checked friends before publishing is a Late 2026 item. — [DevForum: RDC26](https://devforum.roblox.com/t/rdc26-what-we-announced/4865880/1)
- Roblox plans to move to the IARC rating framework (details to follow). — [DevForum: New Publishing Requirements](https://devforum.roblox.com/t/new-publishing-requirements-evaluation-process-for-games/4573166)
- Earlier rule (2025-12-17): creators needed to meet verification criteria to publish or update a public experience; an experience that becomes unrated stays public but not playable. **(snippet only)** — [DevForum: New Requirements to Publish and Update Public Experiences](https://devforum.roblox.com/t/new-requirements-to-publish-and-update-public-experiences/4143953)
- Minimum age for government ID verification is 13. — [Account verification docs](https://create.roblox.com/docs/production/publishing/account-verification)
- Beginner experience (anecdotal): a first-time creator learned about ID + face verification and 2FA only right before release, paid a publication fee that turned out unnecessary, and still saw a post-publish notice that only 16+ users could play. — [note.com (e_ai)](https://note.com/e_ai/n/n3744e297a153?hl=en)

**Monetization setup**
- Developer products: Creations → game → **Monetization → Developer Products → Create developer product**; the game must be published and accessible first; price 1 to 1 billion Robux; icon max 512×512. Process purchases only in `MarketplaceService.ProcessReceipt` (one server-side callback), return `Enum.ProductPurchaseDecision.PurchaseGranted` only after the user received the item, otherwise `NotProcessedYet` (Roblox retries on next join). Do not grant from `PromptProductPurchaseFinished`. — [Developer Products docs](https://create.roblox.com/docs/production/monetization/developer-products)
- Cross-game developer product sales end 2026-05-30 (docs recommend Robux transfers instead). Roblox does not keep user-level purchase history for you; store your own in data stores. — [Developer Products docs](https://create.roblox.com/docs/production/monetization/developer-products)
- Subscriptions: Robux-priced subscriptions are open to all creators on all platforms (minimum 49 Robux, creator earns 70% monthly, about 5-day hold). Local-currency subscriptions need an ID- or phone-verified account, are limited to Web/App Store/Google Play, use fixed tiers ($2.99, $4.99, $7.99, $9.99, $14.99), pay 70% in month one and 100% from month two (converted at US$0.01 per Robux), with a 30-day hold. Up to 50 subscriptions per game. — [Subscriptions docs](https://create.roblox.com/docs/production/monetization/subscriptions)
- Agents can create and edit developer products, game passes and ad campaigns through the Studio MCP server's Open Cloud permissions ("Money & monetization" group). — [Open Cloud with the Studio MCP server docs](https://create.roblox.com/docs/studio/mcp-open-cloud)
- RDC26 monetization roadmap: pre-roll video ads during game load with shared revenue and no integration ("coming soon"); **Roblox Wallet** with automatic USD payouts every business day (Late 2026; US payments by Airwallex US, LLC); Roblox Card (2027). GamesBeat reports Wallet is for eligible US-based independent creators 18+ **(snippet only)**. — [DevForum: RDC26](https://devforum.roblox.com/t/rdc26-what-we-announced/4865880/1); [GamesBeat](https://gamesbeat.com/roblox-dives-into-the-details-on-its-rdc-engine-updates-roblox-wallet-and-offline-play-press-briefing/)

**Group vs. personal ownership**
- Creating a group costs 100 Robux. Roles carry permissions including **View group revenue** and **Manage group revenue**; granting some sensitive permissions requires 2-step verification. — [Groups docs](https://create.roblox.com/docs/projects/groups)
- Payouts (Creator Dashboard → Finances → Payouts): one-time batch payouts (pick recipients or upload a `.csv` with `userId`, `payoutInRobux`) and recurring percentage splits defined per game and per group, with remainders flowing to the next level. Some groups do not see the Payouts page at first "due to group age or insufficient funds". Roblox does not arbitrate disputes inside a group. — [Groups docs](https://create.roblox.com/docs/projects/groups)
- Constraints that favor a personal account for some tasks: Open Cloud API keys with place-publish permission must be created under a user account; USD Creator Store purchases and sales are individual-account only. — [Open Cloud place publishing guide](https://create.roblox.com/docs/cloud/guides/usage-place-publishing); [Creator Store docs](https://create.roblox.com/docs/production/creator-store)
- For local-currency subscription refunds after the hold, group-owned games may have the remainder taken from the Group Owner's balance. — [Subscriptions docs](https://create.roblox.com/docs/production/monetization/subscriptions)

**Data stores, collaboration, mobile testing**
- Data stores: use few data stores with many keys; one key per player when it fits the 4 MB object limit; buffer in memory and save periodically (sample interval 180 s), on leave, on shutdown and at checkpoints such as purchases; `pcall` + exponential backoff; prefer `UpdateAsync` over `SetAsync` for concurrent writes; deleted data stores are restorable for 30 days. — [Data store best practices](https://create.roblox.com/docs/cloud-services/data-stores/best-practices)
- To let Studio/MCP touch data stores, turn on **Game Settings → Security → Enable Studio Access to API Services** (calls use live data). — [Open Cloud with the Studio MCP server docs](https://create.roblox.com/docs/studio/mcp-open-cloud)
- Collaboration: Team Create for the shared place plus Script Sync with Git for code is Roblox's suggested combination; "Branch and Merge" for places is an Early 2027 roadmap item. — [Script Sync docs](https://create.roblox.com/docs/scripting/sync); [DevForum: RDC26](https://devforum.roblox.com/t/rdc26-what-we-announced/4865880/1)
- Mobile testing in Studio: Device Simulator, Network Simulator and Controller Emulator pages exist; the `rbx-device-simulator-lua` skill switches presets/orientation and captures the UI per form factor so an agent can check layouts. — [docs index](https://create.roblox.com/docs/llms.txt); [Assistant Skills docs](https://create.roblox.com/docs/assistant/skills)

### Inferences
- Fastest legal path to first players for a new solo creator: age check → publish → answer "No" on restricted content → live to 16+ ("Content May Vary") the same day. Reaching under-16s (the bulk of the audience for simulator/tycoon/brainrot formats) additionally needs ID/2FA + fee/subscription + full questionnaire + passing evaluation, which has no guaranteed duration. Budget for this before launch, per game.
- At 1,000 Robux per game (refundable only if the game holds 25 highly engaged players for 60 days), the per-game fee is a real cost for a "ship many small games" strategy; a Plus subscription held 2+ months covers all games from one owner and is likely cheaper past a handful of releases. Plus pricing was not retrieved, so this is directional.
- The 5-new-releases-per-day cap is not a practical constraint for a days-per-game cadence.
- A group gives revenue splits and continuity, but puts the verification burden on the group owner and complicates Open Cloud publish keys and USD asset purchases. A common pattern would be: personal ID-verified owner account owns the group; agents work through a restricted role or through MCP on the owner's machine.
- Because the evaluation uses engagement from 16+ users, initial promotion aimed at older players (friends, Discord, short-form video) is part of the publishing pipeline, not an optional extra.

### Gaps
- Roblox Plus price and exact benefits not retrieved.
- Game pass creation steps and any prerequisites were not read from the passes doc (only developer products and subscriptions were).
- New-member payout eligibility waiting periods, pending-fund holds, and DevEx requirements/rates were not on the pages read; a community reply claims Roblox will move away from DevEx in the US in mid-2027 — unverified. — [DevForum: RDC26 thread reply](https://devforum.roblox.com/t/rdc26-what-we-announced/4865880/1)
- How to transfer an existing personal experience to a group was not covered in the pages read.
- Precise definition of "highly engaged player" not retrieved.
- Whether the Dec 2025 rule's alternatives (other than ID verification) still apply after the May 2026 tiering was not reconciled.
- Unverified background knowledge (needs confirmation): idempotent `ProcessReceipt` handling keyed on `receiptInfo.PurchaseId` and saving before returning `PurchaseGranted`; `game:BindToClose` for shutdown saves — standard practice but not stated on the doc pages read in this session.

---

## 8. What is a realistic time budget per hit format with AI assistance, and what reusable core framework should be built once?

### Takeaway
Hard data is thin and anecdotal: AI-assisted beginners report about a day of setup, playable prototypes within days, and roughly 12 days to a published farming simulator; experienced developers report 4 days to ~20 hours for comparable scope. The only per-format comparison found is a studio price list (obby/tycoon/simulator 1–2 weeks; tower defense and "steal a" 2–3 weeks; pet simulator with trading 4–6 weeks). No source documents a reusable cross-game framework, so that part is inference.

### Cited Findings
- Beginner + multi-AI stack: farming/harvest simulator with 20 crops, pets, weather, game passes and coin packs published on day 12; days 6–11 were bug fixes, rating, content expansion and pet models. Outcome: 3 visits after two weeks. **Anecdotal.** — [note.com (e_ai)](https://note.com/e_ai/n/n3744e297a153?hl=en)
- Beginner with Claude Code + Rojo + Antigravity: day one lost to setup, three prototypes in week one, two more days to add weapons and backgrounds. **Anecdotal.** — [note.com (shinya_blogger)](https://note.com/shinya_blogger/n/ne52f30aed14b?hl=en)
- Mining tycoon via Claude + MCP: server logic about 2 hours; visual polish dominated human effort; author's estimate of 15–20 hours for an experienced developer. **Anecdotal; snippet only.** — [Medium](https://medium.com/@andy.a.g/i-built-a-roblox-game-using-only-ai-agents-heres-what-happened-ed57b553facc)
- "Complete game in about four days" with Claude Opus as sole programmer, by an existing Roblox developer. **Anecdotal; snippet only.** — [LinkedIn](https://www.linkedin.com/posts/anjosaaa_as-someone-who-would-know-this-is-just-the-activity-7431391914014244864-X3lc)
- MCP connection itself took about 15 minutes for one author; another needed 10+ minutes just to find the MCP button. **Anecdotal.** — [note.com (switchmedia) (snippet only)](https://note.com/switchmedia_note/n/n3ffc666aa29b?hl=en); [note.com (e_ai)](https://note.com/e_ai/n/n3744e297a153?hl=en)
- Studio build times by format from a commissioned-studio price list (BLOXG, promotional): obby, tycoon, simulator 1–2 weeks (from $299); horror, tower defense, "steal a"/brainrot 2–3 weeks (from $499); pet simulator with trading, RPG/anime fighter 4–6 weeks (from $999). — [Geek Vibes Nation, 2026-10-19](https://geekvibesnation.com/cost-to-make-a-roblox-game/)
- Agency estimate for commissioned simple obby/casual/single-mode games: 3–8 weeks, €500–€5,000. — [Game-Ace, updated 2026-06-05](https://game-ace.com/blog/how-much-does-it-cost-to-make-a-roblox-game/)
- Non-AI hobbyist prototype estimates from a generic blog: basic obby 2–4 hours, simple tycoon 4–8 hours using templates, basic simulator 6–10 hours. **(snippet only; low reliability)** — [Playgama](https://playgama.com/blog/game-faqs/how-much-time-is-needed-to-create-a-roblox-game/)
- One DevForum developer reported building a basic but functional game in about 1.5 weeks including trailer and thumbnail. **(snippet only; exact thread not confirmed)** — [DevForum](https://devforum.roblox.com/t/is-making-game-over-2-weeks-is-too-long/3574559)
- Market context from Roblox: in August 2026, 28% of the top 100 games by hours and 33% of the top 1,000 had launched in the prior 90 days. — [DevForum: RDC26](https://devforum.roblox.com/t/rdc26-what-we-announced/4865880/1)
- Roblox's official AI tutorial builds a wave-survival game "one tested phase at a time" from a starter repo with an agent context file. — [Build with a coding harness docs](https://create.roblox.com/docs/ai/coding-harness)

### Inferences
- Indicative time budget for a beginner directing agents, to a monetizable v1 (my estimate, scaled from the anecdotes and the BLOXG relative ordering — not sourced measurements). Add 1 day one-time setup for the first game, and note the all-ages evaluation runs on its own clock after publish:

  | Format | First game (no core framework) | With reusable core | Main time sinks |
  |---|---|---|---|
  | Obby | 2–4 days | 1–2 days | Level design, checkpoints, skip-stage products |
  | Clicker / simulator | 5–10 days | 3–5 days | Balance curve, pets/eggs, UI, zones |
  | Tycoon (dropper/upgrader) | 5–10 days | 3–5 days | Plot ownership, save/restore of built state, map art |
  | RNG (roll for rarity) | 4–8 days | 2–4 days | Roll UI/animation juice, index/collection, luck products |
  | Idle farm ("grow a …") | 8–14 days | 5–8 days | Offline growth timers, many content items, stock/shop rotation |
  | Base-raid collector ("steal a …") | 10–18 days | 6–10 days | PvP stealing rules, base locks, exploit resistance, server authority |
  | Wave survival | 6–12 days | 4–7 days | Enemy AI/pathfinding, weapons, difficulty scaling (official starter repo helps) |
  | Tower defense | 10–20 days | 7–12 days | Pathing, unit variety/balance, placement UX, performance with many units |

- Across reports, code is the cheap part; the elapsed time goes to visuals/UI polish, content volume, verification/publishing admin, and getting first players. A plan that optimizes only code speed will not shorten the calendar much.
- Reusable core to build once and copy into every game (inference; each item maps to a cited building block):
  1. **Data layer**: ProfileStore wrapper with schema versioning/migrations, default template, session lock handling, and a purchase-history table (ProfileStore; data store best practices).
  2. **Monetization module**: single `ProcessReceipt` router with a product table (ID → grant function), game pass ownership cache, subscription status check, and price/ID config that fails loudly on placeholder or zero prices (developer products docs; e_ai devlog bug).
  3. **Networking + validation**: one remotes module with server-side type/range/rate checks for every remote (security tactics doc).
  4. **Economy/analytics events**: thin wrapper that logs onboarding funnel steps, economy sources/sinks and shop funnel via AnalyticsService within the 10-funnel/100-event limits (analytics event types doc).
  5. **Live config**: ConfigService/Experience Configs for prices, multipliers, drop rates and event flags so tuning does not need a publish (`rbx-configs-experimentation`).
  6. **UI shell**: HUD, shop, inventory/index, settings, notification toasts, daily rewards and codes screens, built mobile-first and checked with the device simulator skill.
  7. **Retention systems**: daily rewards/streaks, redeemable codes, playtime rewards, group-join reward.
  8. **Admin/live-ops**: admin command set, global announcement and event toggles via MessagingService/Open Cloud, soft-shutdown/server-restart flow.
  9. **Agent scaffolding**: repo template with `CLAUDE.md`/context file, folder map, test checklist, per-phase playtest script, and a release checklist (questionnaire, thumbnails, products created, analytics verified).
- With that core in place, a new game is mostly a content/config pack plus one format-specific gameplay module, which is what makes "days, repeated" plausible.

### Gaps
- No rigorous or multi-developer dataset on AI-assisted Roblox build times by format; no per-format AI-assisted devlogs were found for RNG, tower defense, "steal a", obby or wave survival.
- No evidence on how build speed relates to revenue; the only outcome reported for an AI-built beginner game was near-zero traffic.
- No public example of a reusable multi-game "core framework" repo for Roblox was located in this session.
- The YouTube video "I Made 4 Roblox Games with AI… Did I Get Rich?" surfaced in search but could not be read; its results are unknown. — [YouTube](https://www.youtube.com/watch?v=TwCt67pQTe8)

---

## 9. What common technical mistakes kill new games?

### Takeaway
The documented killers are data handling errors (blind `SetAsync`, no retries/session locking, no shutdown saves), trusting the client, broken or non-idempotent purchase handling, shipping without analytics or mobile checks, and believing an AI agent's "done". In 2026 the non-technical killers — reach limits from publishing verification and the cold-start problem — sink more AI-built games than code bugs.

### Cited Findings

**Data loss**
- Use `UpdateAsync()` when a write depends on the current value or several servers may write the same key; `SetAsync()` overwrites without reading and can cause inconsistency. — [Data store best practices](https://create.roblox.com/docs/cloud-services/data-stores/best-practices)
- Wrap requests in `pcall()` and retry transient failures with exponential backoff and jitter; process retries in order per key because a stale retry can overwrite newer data; a failed call does not guarantee the write did not happen. — [Data store best practices](https://create.roblox.com/docs/cloud-services/data-stores/best-practices)
- Buffer in memory and save periodically, on leave, on server shutdown and at checkpoints such as purchases; keep the save interval shorter than any session-lock expiration. — [Data store best practices](https://create.roblox.com/docs/cloud-services/data-stores/best-practices)
- Keep one player's data in one key under the 4 MB limit, with keys built from stable IDs (not display names). — [Data store best practices](https://create.roblox.com/docs/cloud-services/data-stores/best-practices)
- Session locking matters for trading/duping: ProfileStore exists to stop other servers accessing a profile too soon and is "aimed at preventing item duping in trading games". — [GitHub: ProfileStore](https://github.com/MadStudioRoblox/ProfileStore)
- Studio/MCP data store calls hit live data once Studio API access is enabled. — [Open Cloud with the Studio MCP server docs](https://create.roblox.com/docs/studio/mcp-open-cloud)

**Exploits from trusting the client**
- "Never trust the client": exploiters can decompile any replicated LocalScript/ModuleScript, take network ownership of their character and unanchored parts, fire `Touched`/`ProximityPrompt` at any range or rate, and fire RemoteEvents/RemoteFunctions at any frequency with arbitrary arguments. — [Security and cheat mitigation tactics](https://create.roblox.com/docs/scripting/security/security-tactics)
- Design questions Roblox recommends per feature: worst outcome if the client sends any value; behavior at 1,000+ calls per second; can it ruin another player's experience; minimum state that must be exposed. Keep logic and data in ServerScriptService, not ReplicatedStorage or Workspace. — [Security and cheat mitigation tactics](https://create.roblox.com/docs/scripting/security/security-tactics)
- Backdoors from free models/plugins are a separate exploit path (see section 5). — [Vulnerabilities from third-party assets](https://create.roblox.com/docs/scripting/security/third-party-vulnerabilities)

**Purchase handling**
- Only one server script may set `ProcessReceipt`; grant in `ProcessReceipt`, never on `PromptProductPurchaseFinished` (that event firing does not mean the purchase succeeded); return `NotProcessedYet` when the grant could not be delivered so Roblox retries. — [Developer Products docs](https://create.roblox.com/docs/production/monetization/developer-products)
- Real-world AI-built failure: game passes with blank or zero price caused save failures or free purchases, and a placeholder billing ID was left in "finished" code. **Anecdotal.** — [note.com (e_ai)](https://note.com/e_ai/n/n3744e297a153?hl=en)

**Analytics and tuning blind spots**
- Funnel, economy, journey and custom events must be instrumented by you (AnalyticsService); charts take about 24 hours to appear, so instrument before launch. — [Analytics event types docs](https://create.roblox.com/docs/production/analytics/event-types)
- A built-in skill (`rbx-instrument-analytics`) audits a game for events to track and adds tracking after approval. — [Assistant Skills docs](https://create.roblox.com/docs/assistant/skills)

**Mobile performance and memory**
- Roblox ships skills and tools specifically for this: `rbx-device-simulator-lua` (UI at each form factor), `rbx-perf-profiling` (MicroProfiler CPU/GPU/frame-time/memory), `rbx-scene-analysis` (rendering cost, memory, leaks, asset inventory); the Chrrxs MCP fork exposes `get_memory_breakdown` and profiler capture. — [Assistant Skills docs](https://create.roblox.com/docs/assistant/skills); [GitHub: Chrrxs/robloxstudio-mcp](https://github.com/Chrrxs/robloxstudio-mcp)
- RDC26 describes the upcoming pre-roll video ads as "mobile-first" and lists a Late 2026 change raising minimum draw distance on low-end devices at quality level 1 from 200 to 500 studs. — [DevForum: RDC26](https://devforum.roblox.com/t/rdc26-what-we-announced/4865880/1)
- Place files must stay under 100 MB. — [Create and publish games and places](https://create.roblox.com/docs/production/publishing/publish-games-and-places)

**AI-agent-specific mistakes**
- Agents declare completion while warnings, placeholder IDs and incomplete UI remain; test on the real client rather than trusting the report; use a second model for cross-review; have the AI ask about unclear points instead of guessing; plan before executing; overwrite files rather than creating copies. **Anecdotal.** — [note.com (e_ai)](https://note.com/e_ai/n/n3744e297a153?hl=en)
- Without project context an agent may write JavaScript or vanilla Lua, or use `SetAsync` where `UpdateAsync` is needed. **Anecdotal.** — [DEV Community](https://dev.to/juanzab/how-to-use-claude-code-with-roblox-studio-complete-guide-3n0a)
- Assistant failures still consume usage, and it can produce incomplete prototypes. **Anecdotal.** — [DevForum: Studio Assistant Limits and Reliability](https://devforum.roblox.com/t/studio-assistant-limits-and-reliability/4743968)

**Launch and distribution mistakes**
- No launch plan: 3 visits in two weeks for a complete farming simulator; author's lesson is to decide how to get the first players before building features. **Anecdotal.** — [note.com (e_ai)](https://note.com/e_ai/n/n3744e297a153?hl=en)
- Discovering verification requirements at release: without the all-ages path a game reaches only age-checked 16+ users. — [Create and publish games and places](https://create.roblox.com/docs/production/publishing/publish-games-and-places)
- Shipping no sound: the same developer discovered late that the game had no audio after comparing with the genre leader. **Anecdotal.** — [note.com (e_ai)](https://note.com/e_ai/n/n3744e297a153?hl=en)
- Account security as a business risk: session-stealing malware has cost developers entire games and groups. — [Malwarebytes](https://www.malwarebytes.com/blog/scams/2026/06/roblox-developers-are-losing-entire-games-to-malware-attacks)

### Inferences
- Pre-launch gate an agent can run for every game: (1) grep for `SetAsync`, client-granted currency, remotes without validation, placeholder IDs and zero prices; (2) two-server join test for session locking; (3) test purchase of every product in Studio and confirm data saved before `PurchaseGranted`; (4) device-simulator screenshots for phone portrait/landscape; (5) MicroProfiler/memory check on a low-end preset; (6) onboarding funnel events firing in View Events; (7) first-60-seconds playthrough recorded via `screen_capture`.
- Roblox's own roadmap language (mobile-first ads, low-end draw-distance changes) suggests low-end phones are the primary runtime target; test there first.
- First-time user experience is not covered by any Roblox doc read here, but the funnel tooling (onboarding funnel, journeys) exists precisely to measure it; treating "time to first reward" as an instrumented funnel step is the practical answer.
- For formats with player-to-player transfer of value (trading, stealing), session locking and server authority are mandatory rather than optional; a duplication exploit destroys the economy.

### Gaps
- No quantitative post-mortem data on why new Roblox games fail (share due to data loss vs. exploits vs. discovery).
- Roblox's memory/performance optimization pages and mobile-specific budgets (instance counts, texture memory) were not read; no numeric targets are provided here.
- No official doc text on first-time user experience or tutorial best practices was retrieved.
- Unverified background knowledge (needs confirmation): `BindToClose` save handling, `PurchaseId` idempotency, and typical data store request budgets (per-minute formulas) were not confirmed from docs in this session.

---

## 10. What does hiring help cost when needed?

### Takeaway
Published 2026 figures (from a marketplace-promoting article) put small single jobs at roughly $10–$250 and large jobs at $200–$10,000 depending on role, with thumbnails/icons the cheapest and senior scripters the most expensive. Forum-quoted Robux rates are far lower and older. Roblox's own Talent Hub appears to have been sunset around December 2026 (inferred from forum thread titles), so hiring now runs through Discord markets, the DevForum and third-party marketplaces.

### Cited Findings
- 2026 role price table (USD; small / mid / large job), described as "typical prices on Roblox-specialist marketplaces in 2026" in an article that promotes the BLOXG marketplace:
  - Scripter (Luau): $50–$250 / $250–$1,000 / $1,000–$10,000
  - Builder: $25–$150 / $150–$500 / $500–$2,000
  - 3D modeller: $15–$75 / $75–$400 / $400–$2,000
  - UI designer: $20–$100 / $100–$500 / $500–$2,000
  - Animator: $15–$75 / $75–$400 / $400–$1,500
  - VFX artist: $10–$75 / $75–$400 / $400–$2,000
  - Icon and thumbnail artist: $10–$50 / $50–$200 / $200–$500
  - Sound designer: $15–$100 / $100–$500 / $500–$3,000
  - QA tester: $20–$75 / $75–$300 / $300–$1,000
  — [Geek Vibes Nation, 2026-10-19](https://geekvibesnation.com/cost-to-make-a-roblox-game/)
- Same article: senior scripters with hit-game track records from about $10,000 per job; senior builders/UI/modellers/VFX from about $2,000; a large original game with hired developers about $10,000–$100,000+; studio-built complete games from $299 (obby/tycoon/simulator), $499 (tower defense, "steal a"/brainrot, horror), $999 (pet simulator with trading, RPG/anime fighter). — [Geek Vibes Nation](https://geekvibesnation.com/cost-to-make-a-roblox-game/)
- Freelance Roblox developer hourly rates about €20–€130+ (Upwork-derived, per an agency blog); commissioned simple obby/casual game €500–€5,000; mid-scale multiplayer/simulation €20,000–€55,000. — [Game-Ace, updated 2026-06-05](https://game-ace.com/blog/how-much-does-it-cost-to-make-a-roblox-game/)
- DevForum portfolio/price posts (older, individual sellers): UI work 100–400 Robux per task; full-game UI 10–20k Robux or $30–60; another designer 15k–20k+ Robux or $55–75+ for a full game UI with paid revisions; an experienced scripter "might charge 10–100 dollars a commission". **(snippet only; posts date from roughly 2020–2024; the links are the candidate threads returned by the search and the exact quote-to-thread mapping was not confirmed)** — [DevForum: UI services](https://devforum.roblox.com/t/katatos-ui-designing-services/569977); [DevForum: fair price thread](https://devforum.roblox.com/t/what-is-a-fair-price-to-pay-game-builders-and-scripters-in-robux-or-usd/3027798); [DevForum: commission price guide](https://devforum.roblox.com/t/commission-price-guide-for-new-developers/1356888?page=2)
- A BuiltByBit seller states commissioned tycoon builds "run $50–$200+" (while selling a prebuilt one for $5.99). **(snippet only)** — [BuiltByBit](https://builtbybit.com/resources/full-tycoon-build-roblox.116617/)
- Talent Hub status: recent DevForum thread titles include "[URGENT DEC 7 DEADLINE] Add a way to export / retain talent hub portfolios post-sunset" (2026-12-03) and "New Talent Hub is coming in what year's May?" (2026-07-11). Titles only; no official announcement was read. — [DevForum tag: talent-hub](https://devforum.roblox.com/tag/talent-hub)
- Paying collaborators in Robux: group one-time payouts (batch, CSV upload) and recurring percentage splits are available to owners/members with Manage group revenue. — [Groups docs](https://create.roblox.com/docs/projects/groups)
- Hiring-related security risk: 2026 account-takeover campaigns used fake job offers on Discord asking developers to install software. — [Malwarebytes](https://www.malwarebytes.com/blog/scams/2026/06/roblox-developers-are-losing-entire-games-to-malware-attacks)

### Inferences
- For an AI-first solo pipeline the commissions worth paying for are the ones AI does worst and that drive click-through: game icon + thumbnails ($10–$200), a custom UI skin ($100–$500 mid job) and possibly a hero map/build ($150–$500). Scripting, the most expensive role, is what agents replace.
- Robux-denominated forum rates are much lower than the USD marketplace table; they come from younger hobbyist sellers and older posts. Expect quality and reliability to vary accordingly; use small paid test tasks.
- Pay through group payouts or a marketplace with escrow rather than off-platform transfers, never run files a contractor sends, and give contractors a limited group role rather than edit access to live games.
- The BLOXG "from $299" complete-game prices are an upper bound on what a kit-plus-agent workflow needs to beat, and a hint at how commoditized these formats are.

### Gaps
- No neutral, primary-source 2026 rate survey exists in what was found; the main table comes from marketplace-promotional content.
- Talent Hub sunset is unconfirmed (thread titles only); no official announcement, date or replacement was read.
- Typical revenue-share percentages offered to scripters/builders, and current Robux-per-USD commission conventions in Discord markets (e.g. HiddenDevs, RoDevs) were not researched.
- Composer/music commission rates and trailer/video editor rates were not found beyond "sound designer" in the table.
