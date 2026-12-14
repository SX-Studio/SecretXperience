# "Forge UI" in Roblox development, and how it compares with the mainstream ways of building Roblox UI (state as of 2026-12-13)

Research notes. All dates are as retrieved on 2026-12-13. Vendor-written and competitor-written sources are flagged where used. Opinions from individuals are labelled "Opinion". The shared web-search budget for this research run ran out before the last two planned searches, so a few sub-questions are listed under Gaps instead of being answered.

## 1. What products, libraries, plugins or tools named "Forge", "Forge UI", "ForgeUI" or "UI Forge" exist for Roblox as of late 2026?

### Takeaway
There is no single definitive "Forge UI". At least five distinct Roblox-related things carry the name, and the two most visible are AI image tools (Forge UI at forgeui.net, and the larger ForgeGUI) that generate pictures of interfaces, not working Roblox UI. None is an official Roblox feature, and none is a mainstream UI library.

### Cited Findings

**Candidate A: Forge UI (forgeui.net), a browser AI generator for thumbnails and GUI concept images**
- A vendor-family blog post dated September 2, 2026 describes Forge UI (forgeui.net) as "the third sibling" of ForgeGUI (forgegui.net) and GFX Forge (gfxforge.io), with the same control bar, asset coverage and platform presets, and says it "keeps a single generation path rather than exposing engines". The post is hosted by GFX Forge, is labelled as AI-written ("Written by AI Tech Savior"), and compares its own sibling products, so it is not independent. — [GFX Forge blog, "ForgeGUI Alternatives for Roblox Creators"](https://gfxforge.io/blog/ForgeGUI-Alternatives-Roblox)
- As of 2026-12-13 the URL forgeui.net/roblox-gui-maker returns a 301 redirect to gfxforge.io/roblox-gui-maker, and a forgegui.net blog URL returns a 301 redirect to gfxforge.io. The destination page uses only the GFX Forge brand; the names "Forge UI" and "ForgeGUI" do not appear on it. — [forgeui.net/roblox-gui-maker](https://forgeui.net/roblox-gui-maker); [gfxforge.io/roblox-gui-maker](https://gfxforge.io/roblox-gui-maker)
- Output is images only. The destination page states "GFX Forge currently generates visual directions for Thumbnail and GUI work" and that it "does not export functioning Roblox code, so implementation and device testing remain required." Its FAQ says to "Review the output as an art-direction artifact rather than production code." — [gfxforge.io/roblox-gui-maker](https://gfxforge.io/roblox-gui-maker)
- Generator shown on the page: prompt field, optional reference upload, model "GPT Image 2" at "1K · Medium". — [gfxforge.io/roblox-gui-maker](https://gfxforge.io/roblox-gui-maker)
- Maker: no company name is given; footer reads "© 2026 GFX Forge. All rights reserved.", support address support@gfxforge.io. — [gfxforge.io](https://gfxforge.io/)
- Pricing on the GFX Forge home page (fetched 2026-12-13): free account with 30 welcome credits; Starter $7.99/month billed yearly (1,000 credits); Studio $19.99/month billed yearly (3,000 credits); Team $59.99/month billed yearly (10,000 credits, up to 10 creators); each thumbnail, GUI or avatar image costs 10 credits; credits expire 30 days after issue. — [gfxforge.io](https://gfxforge.io/)
- Conflicting pricing: the same vendor's September 2, 2026 article lists $9.90, $19.90 and $49.90 per month on annual billing for the family. — [GFX Forge blog](https://gfxforge.io/blog/ForgeGUI-Alternatives-Roblox); contradicted by [gfxforge.io home page](https://gfxforge.io/)
- The site claims "Trusted by 10,000+ game creators" (unverified vendor claim). — [gfxforge.io](https://gfxforge.io/)
- The site also lists a "ForgeConnect Roblox Plugin" (marked "New") and "ForgeMCP" / "GFX Forge MCP & CLI", without describing what they do. — [gfxforge.io](https://gfxforge.io/)
- A directory listing titled "Forge UI MCP Server" for forgeui.net exists on mcpservers.org (page returned HTTP 403, so its contents were not read). — [mcpservers.org listing](https://mcpservers.org/servers/forgeui-net)
- Promotion: a YouTube Short titled "Want to Make Roblox Games Faster? Try Forge UI! 🛠️" is published by the channel "Faza Roblox Official" (title and channel confirmed through YouTube's oEmbed endpoint; upload date and view count could not be retrieved). — [YouTube Short](https://www.youtube.com/shorts/Qv7r9dmou6k)
- A TikTok "discover" topic page named "Forge Ui" exists (contents could not be retrieved). — [TikTok discover page](https://www.tiktok.com/discover/forge-ui)
- Maintenance: the forgeui.net domain now redirects into GFX Forge, whose pages carry a 2026 copyright and blog posts dated September 2026. No changelog was found.

**Candidate B: ForgeGUI (forgegui.com), the larger AI design platform that is often miswritten as "ForgeUI"**
- ForgeGUI's own home page describes an AI tool for thumbnails, icons, 3D assets and "complete UI sets" (inventory panels, HUD elements, health bars, skill icons, buttons), exported as PNG, ZIP or GLB, plus "ForgeMCP" to bring assets into Roblox Studio. Footer: "© 2025 ForgeGUI". Headline claim: "Join 1M+ game developers". Investors named: "Z Fellows" and "Collective". — [forgegui.com/home](https://forgegui.com/home)
- A competitor's review says ForgeGUI "launched in April 2026" and is "operated by AIMarvex Labs LLC" (source is Nilo, a competing vendor; author is its CEO). — [Nilo, "ForgeGUI Review"](https://nilo.io/articles/forgegui-review-roblox)
- User-count claims conflict: "1M+" on the home page in December 2026; "195K+ devs" in a July 13, 2026 DevForum post while the site banner said "180K+"; "over 102K users as of June 2026" in a Nilo article with no source. None is independently verified. — [forgegui.com/home](https://forgegui.com/home); [DevForum, July 2026](https://devforum.roblox.com/t/forgegui-ai-roblox-scripting-tool-feature/4734535); [Nilo](https://nilo.io/articles/forgegui-vs-forgeui-roblox)
- DevForum launch post by IamRoBuilder, April 26, 2026: thumbnails at 1920x1080, icons at 1080x1080, GUI layouts (menus, HUDs, inventory and shop screens); 3 to 5 credits per generation; free tier plus paid plans. 9 likes; closed as a duplicate on April 28, 2026. — [DevForum, April 2026](https://devforum.roblox.com/t/forgegui-high-ctr-roblox-game-icon-gfxs-thumbnails-more-using-ai/4599957)
- Second DevForum post by IamRoBuilder, July 13, 2026: a Studio plugin "ForgeGUI Connect" that generates, debugs, explains and refactors Luau scripts from plain English. 18 likes, 9 replies, latest reply October 6, 2026. — [DevForum, July 2026](https://devforum.roblox.com/t/forgegui-ai-roblox-scripting-tool-feature/4734535)
- The GUI generator outputs pictures, not UI: "The GUI generator produces visual mockups only" and does not export a working ScreenGui, responsive constraints, controller focus or Luau behaviour (competitor source). — [Nilo, "ForgeGUI Review"](https://nilo.io/articles/forgegui-review-roblox)
- A tool-directory comparison dated November 10, 2026 says ForgeGUI output is "Images imported into Studio as ImageLabels", warns "imported art is images, not working buttons", and calls it "the most used option" for UI art (directory site with possible tracking links). — [Toolfolio](https://toolfolio.com/articles/best-ai-tools-for-roblox-studio-ui-generators-script-assistants-and-mcp-plugins-compared)
- Pricing reports conflict. Nilo (accessed September 2026): Starter $15.99/month for 160 credits, Pro $50/month for 500, Studio $200/month for 2,000. Toolfolio (November 2026): free plan with 10,000 credits/month, paid from $18/month billed yearly. — [Nilo](https://nilo.io/articles/forgegui-review-roblox); contradicted by [Toolfolio](https://toolfolio.com/articles/best-ai-tools-for-roblox-studio-ui-generators-script-assistants-and-mcp-plugins-compared)
- Opinion (DevForum user Chark_Proto, 21 likes, April 2026): alleged a showcased thumbnail was nearly identical to an existing game's thumbnail, called outputs "AI slop" and advised against paying. The original poster replied that the site owners confirmed the image was made with ForgeGUI. The dispute is unresolved publicly. — [DevForum, April 2026](https://devforum.roblox.com/t/forgegui-high-ctr-roblox-game-icon-gfxs-thumbnails-more-using-ai/4599957)
- Opinion (DevForum replies, July to October 2026): Spa_rkk (51 likes) called the post spam; arud2424 (9 likes) called ForgeGUI a scam; DomonicJ06 questioned the user-count claim. — [DevForum, July 2026](https://devforum.roblox.com/t/forgegui-ai-roblox-scripting-tool-feature/4734535)
- Name confusion is documented: a DevForum reply (JasonTyler116, 38 likes) writes the product's name as "ForgeUI". — [DevForum, July 2026](https://devforum.roblox.com/t/forgegui-ai-roblox-scripting-tool-feature/4734535)
- Billing and privacy points reported by the competitor review: payments "non-refundable after the relevant billing period has begun"; free or trial generations may be added to a public Asset Catalog. The second point also appears on ForgeGUI's own home page. — [Nilo](https://nilo.io/articles/forgegui-review-roblox); [forgegui.com/home](https://forgegui.com/home)

**Candidate C: "ForgeUI - GUI Editor & SmartScale", a Roblox Studio plugin on the Creator Store**
- A Creator Store listing named ForgeUI ("GUI Editor & SmartScale") by @Veylo_studios shows 80+ votes and an 89% rating. Its description: edit selected GuiObjects directly in the viewport with a floating shortcut bar, quick actions, SmartScale responsive tools, conversion of Position and Size between Scale and Offset, colour styling, UIListLayout layout tools and customizable pinned shortcuts (details taken from the search-engine excerpt of the listing; the listing page itself rendered empty when fetched). — [Creator Store listing](https://create.roblox.com/store/asset/138350375915177/ForgeUI-GUI-Editor-SmartScale)
- A competitor article (published July 17, 2026) describes "ForgeUI" as this kind of tool: "ForgeUI runs as a Roblox Studio plugin" with a shortcut bar and "SmartScale tools". It names no creator, gives no listing URL and no price, and cites no ForgeUI-specific source. — [Nilo, "ForgeGUI vs ForgeUI"](https://nilo.io/articles/forgegui-vs-forgeui-roblox)
- This is a helper for the built-in Studio UI workflow (scaling and layout shortcuts). It is not a UI library and not an AI generator.

**Candidate D: Forge (Loner1536/Forge, npm package @rbxts/forge), a window manager for the Vide library**
- README: Forge is a window manager for Vide that decides whether a window may open and provides a reactive `Vide.Source<boolean>` per window; it does no rendering, popups or notifications. MIT licence. Install: `npm install @rbxts/forge` (roblox-ts); no Wally or pesde instructions. — [GitHub: Loner1536/Forge](https://github.com/Loner1536/Forge)
- Adoption: 2 stars, 1 fork, 34 commits. — [GitHub: Loner1536/Forge](https://github.com/Loner1536/Forge)
- Activity: oldest commit in the feed February 23, 2026; "feat!: rewrite as a pure window manager (0.5.0)" on July 20, 2026; latest commit July 22, 2026. Version 0.5.1 README is on jsDelivr. — [commit feed](https://github.com/Loner1536/Forge/commits/main.atom); [jsDelivr README](https://cdn.jsdelivr.net/npm/@rbxts/forge@0.5.1/README.md)
- Before the 0.5 rewrite, search excerpts describe it as registering a class as a child UI app linked to a parent app (an "app management" layer). — [GitHub: Loner1536/Forge](https://github.com/Loner1536/Forge)

**Candidate E: GuiForge, a free browser UI editor with Figma import (a "UI Forge"-style name)**
- DevForum post by VenedishMac, August 27, 2026: a browser editor where you lay out Roblox UI and it exports Luau code that builds the UI tree; the author says it is "not a Studio plugin that spits out a ScreenGui". Export formats: LocalScript, Modules, React-Lua (beta), .rbxmx (beta). Companion Figma import plugin. Free; latest author update November 13, 2026 (registration requirement removed). 9 likes, no replies from other users. — [DevForum: GuiForge](https://devforum.roblox.com/t/guiforge-roblox-ui-editorfigma-export/4834077)

**Candidate F: the Roblox game "The Forge"**
- Searches for "The Forge UI" surfaced only third-party script pages titled "The Forge BETA Script GUI" on a script-sharing site. No UI kit, library or tutorial named "Forge UI" tied to the game's interface was found. — [bloxyscripts.com page](https://bloxyscripts.com/script/the-forge-ui-nice-gui-roblox-script-oiw70)

**Candidate G: an official Roblox Studio feature called Forge**
- None found. Roblox's Creator Roadmap 2026 Spring Update (May 8, 2026) lists UI and Assistant items (UI styling, StyleQueries, UI shadows and glows, built-in Studio MCP server, Assistant Planning Mode and others) and nothing named Forge. — [Creator Roadmap 2026: Spring Update](https://devforum.roblox.com/t/creator-roadmap-2026-spring-update/4625473)
- The GFX Forge vendor article itself says none of the Forge-named tools are Roblox products. — [GFX Forge blog](https://gfxforge.io/blog/ForgeGUI-Alternatives-Roblox)

**Other name matches seen but not inspected**
- "KeyForge UI Library" (GitHub, nonsenseontop/KeyForge-UI-Library) appeared in results; not examined. — [GitHub: KeyForge-UI-Library](https://github.com/nonsenseontop/KeyForge-UI-Library)

### Inferences
- Every Forge-named AI tool found (Forge UI, ForgeGUI, GFX Forge) produces flat images or mockups. A developer who expects working shop or inventory screens from them would still have to build every Frame, button, scale rule and script. This follows directly from the vendors' own statements.
- forgeui.net, forgegui.net and gfxforge.io behave as one product family (they call each other siblings and now redirect to one site). Whether that family has the same operator as forgegui.com is not established: product names overlap (ForgeMCP, a "Connect" plugin) but published prices and credit costs differ. Treat lookalike domains with care before paying.
- The Vide window manager named Forge is a niche helper with almost no adoption (2 stars). It is unlikely to be what a newcomer means, and it only makes sense for someone already using Vide with roblox-ts.

### Gaps
- Price, creation date and last-update date of the ForgeUI Creator Store plugin could not be read (page rendered empty). The vote count and rating come from a search excerpt only.
- Upload date, view count and sponsorship status of the "Try Forge UI!" YouTube Short, and the contents of the TikTok "Forge Ui" topic page, could not be retrieved. A search summary said some of these posts are marked as ads and claim the tool speeds up "interfaces and code"; that wording was not verified against the videos.
- Who legally operates forgeui.net / GFX Forge is not stated anywhere found. "AIMarvex Labs LLC" as operator of ForgeGUI comes only from a competitor's article.
- npm download counts for @rbxts/forge were not retrievable (npm returned HTTP 403).
- Whether a UI kit imitating The Forge game's interface exists on the Creator Store was not established; no evidence either way beyond the absence of search results.
- It is not possible to prove that no other small plugin or Discord-only resource uses the name.

## 2. Which candidate is a new developer most likely to have encountered as "Forge UI" in late 2026?

### Takeaway
No definitive match exists, but the weight of evidence points to the AI image-generation family: the forgeui.net "Forge UI" tool or its bigger look-alike ForgeGUI, both promoted to beginners through short videos and both producing pictures rather than working UI. Confidence is moderate, not high. The second most likely match is the ForgeUI SmartScale plugin for Studio.

### Cited Findings
- For the exact phrase "Forge UI" plus Roblox, the top web results were: a TikTok topic page "Forge Ui", the "Forge UI MCP Server" listing for forgeui.net, the YouTube Short "Want to Make Roblox Games Faster? Try Forge UI!", the forgeui.net "roblox gui maker" page, and "ForgeGUI Alternatives" articles. — [TikTok](https://www.tiktok.com/discover/forge-ui); [mcpservers.org](https://mcpservers.org/servers/forgeui-net); [YouTube Short](https://www.youtube.com/shorts/Qv7r9dmou6k); [forgeui.net](https://forgeui.net/roblox-gui-maker)
- ForgeGUI has the larger footprint: two DevForum Community Resources threads in 2026, multiple third-party review and comparison articles, a Creator Store plugin, and a self-reported "1M+" users. — [DevForum, April 2026](https://devforum.roblox.com/t/forgegui-high-ctr-roblox-game-icon-gfxs-thumbnails-more-using-ai/4599957); [DevForum, July 2026](https://devforum.roblox.com/t/forgegui-ai-roblox-scripting-tool-feature/4734535); [forgegui.com/home](https://forgegui.com/home)
- People do shorten ForgeGUI to "ForgeUI": a DevForum reply with 38 likes does exactly that. — [DevForum, July 2026](https://devforum.roblox.com/t/forgegui-ai-roblox-scripting-tool-feature/4734535)
- A separate product spelled "ForgeUI" exists as a Studio plugin with 80+ votes, and a competitor published a "ForgeGUI vs ForgeUI" article precisely because the names are confused. — [Creator Store listing](https://create.roblox.com/store/asset/138350375915177/ForgeUI-GUI-Editor-SmartScale); [Nilo](https://nilo.io/articles/forgegui-vs-forgeui-roblox)
- The Vide window manager Forge has 2 GitHub stars and no DevForum thread was found for it. — [GitHub: Loner1536/Forge](https://github.com/Loner1536/Forge)
- Non-Roblox products that share the name and can be ruled out: Atlassian's Forge UI Kit (for building Jira and Confluence apps) and Stable Diffusion WebUI Forge (an image-generation interface in the Automatic1111 family). Both surfaced in the same searches. — [Atlassian learning page](https://community.atlassian.com/learning/lesson/create-rich-user-experiences-in-forge); [Wikipedia: Automatic1111](https://en.wikipedia.org/wiki/Automatic1111)

### Inferences
- Likelihood ranking for a beginner who "heard about Forge UI" (judgement, not measurement): (1) the AI generator family, either Forge UI at forgeui.net or ForgeGUI said loosely, moderate confidence, roughly two in three; (2) the ForgeUI SmartScale Studio plugin, roughly one in five; (3) GuiForge, the Vide helper Forge, or a The Forge game reference, each unlikely.
- The practical answer is the same for the two leading candidates: neither is a way to build game UI. One draws concept images; the other adds scaling shortcuts to the normal Studio workflow. So "is Forge UI the best UI to use?" rests on a category mistake under either reading.
- Asking the developer where they saw the name (a video ad, the Creator Store, or a GitHub or Discord link) would settle which candidate is meant.

### Gaps
- No view counts or engagement figures for TikTok or YouTube content could be read, so the ranking relies on search-result prominence and DevForum activity.
- Discord mentions (Roblox OSS and others) are not indexed on the web and were not checked.
- Reddit threads (r/robloxgamedev, r/ROBLOXStudio) mentioning Forge UI did not surface in any search; absence is not proof.

## 3. What are the mainstream options for building Roblox game UI in late 2026, and how do they compare?

### Takeaway
The mainstream choices are (a) the built-in Studio UI editor with ScreenGui/Frame instances and plain Luau, now strengthened by native UI Styling, and (b) three code-first libraries: React-Lua (Roblox-maintained, steepest learning curve), Fusion (popular, last tagged release August 2024, few commits in 2026) and Vide (smallest, most actively developed in 2026). AI image generators, Figma importers and UI kits are accessories to these, not replacements.

### Cited Findings

**Built-in Studio UI editor, instances and plain Luau**
- Roblox's own UI design curriculum teaches building interfaces in Studio, from choosing an art style through implementation. — [Roblox Creator Hub: UI design curriculum](https://create.roblox.com/docs/en-us/tutorials/curriculums/user-interface-design)
- Opinion (DevForum, averlst, May 2025): frameworks are "a solution to a problem that I simply don't have"; "I feel like Roblox already provides everything I need to do my work." — [DevForum thread](https://devforum.roblox.com/t/use-case-for-fusion-react-etc/3663300); [page 2](https://devforum.roblox.com/t/use-case-for-fusion-react-etc/3663300?page=2)
- Opinion (DevForum, ParadoxSoftwork, May 2025): CollectionService and Attributes are enough for dynamic UI. — [DevForum thread](https://devforum.roblox.com/t/use-case-for-fusion-react-etc/3663300)
- AI agents can work with this approach directly: "Coding agents can build ScreenGuis from a description" (vendor guide, November 2026). — [Vi3W guide](https://vi3w.in/guides/best-ai-for-roblox-studio)
- Roblox Assistant is described as free, built into Studio, able to "write Luau and create instances", but "not a visual design tool" (vendor comparison, updated October 26, 2026). — [GenGUI blog](https://getgengui.com/blog/best-roblox-ui-generators)

**Roblox's newer built-in UI features**
- UI Styling left beta on January 20, 2026: "UI Styling is now officially out of beta!" It ships Styling APIs (StyleRules, StyleSheets, StyleLinks, StyleDerives) and a no-code Style Editor under the Studio UI tab. — [DevForum announcement](https://devforum.roblox.com/t/full-release-ui-styling-is-officially-released/4275082)
- Docs describe styling as "similar to CSS", letting you "declare and globally apply overrides to UI instance properties"; tokens "are comparable to CSS variables"; themes are swappable token sets; style queries let UI adapt to "screen size, input types, or user accessibility settings". Stated limit: "Only one StyleSheet can apply to a given tree." — [Roblox docs: UI styling](https://create.roblox.com/docs/ui/styling)
- Roadmap status on May 8, 2026: UI styling shipped; StyleQueries, UI shadows and glows, and individually rounded corners targeted for mid 2026; Input Action System shipped. — [Creator Roadmap 2026: Spring Update](https://devforum.roblox.com/t/creator-roadmap-2026-spring-update/4625473)
- A "Styling Transitions" announcement thread exists (tweens defined in StyleSheets rather than scripts). A search summary dated a post July 27, 2026 and described enabling it through Beta Features, while the thread title reads "[Full Release]"; current status was not confirmed by direct read. — [DevForum: Styling Transitions](https://devforum.roblox.com/t/full-release-styling-transitions/4646870)
- Opinion (DevForum replies to the styling release, January 2026): galmeowing called the Style Editor "very unintuitive" and asked for an official Figma importer; Clxzed was disappointed that blur and shadows were missing. — [DevForum announcement](https://devforum.roblox.com/t/full-release-ui-styling-is-officially-released/4275082)
- AI inside Studio, per the same roadmap: Assistant Planning Mode shipped; "Studio now has MCP support built-in and you can use your own key" (shipped); Assistant skills and docs support targeted for mid 2026. No dedicated "generate UI" Assistant feature is listed. — [Creator Roadmap 2026: Spring Update](https://devforum.roblox.com/t/creator-roadmap-2026-spring-update/4625473)

**Roact (deprecated)**
- "This repository was archived by the owner on Dec 13, 2023." "This repository is deprecated and no longer maintained." It points to react-lua. 625 stars. — [GitHub: Roblox/roact](https://github.com/Roblox/roact)

**React-Lua**
- "A comprehensive, but not exhaustive, translation of upstream ReactJS 17.x into Lua." The community fork jsdotlua/react-lua has 587 stars, MIT licence; Roblox's own repository is "a read-only mirror of their internal project". — [GitHub: jsdotlua/react-lua](https://github.com/jsdotlua/react-lua)
- Activity: Roblox/react-lua had commits on December 8 and 9, 2026 (including "Add LPM publishing (#522)"). The community fork's latest commit is December 4, 2024 (release 17.2.1). — [Roblox/react-lua commit feed](https://github.com/Roblox/react-lua/commits/main.atom); [jsdotlua/react-lua commit feed](https://github.com/jsdotlua/react-lua/commits/main.atom)
- Opinion (DevForum, 2024 reply): React-Lua is "very mature (lots of docs, tutorials, videos)" and easy to port to from web development. — [DevForum thread](https://devforum.roblox.com/t/fusion-vs-react-lua-which-one-to-use-for-long-term-development/2781328)
- Opinion (DevForum, jmesrje, January 2025): "react kinda sucks for roblox and its not as efficient as libraries like vide or lumin ui" (no benchmark given). — [DevForum: How To: React + Roblox, page 5](https://devforum.roblox.com/t/how-to-react-roblox/2964543?page=5)
- Opinion (DevForum, RobloxJrTrainer, August 2025): React's declarative model makes TweenService awkward because "TweenService requires a direct Instance". — [same thread](https://devforum.roblox.com/t/how-to-react-roblox/2964543?page=5)
- Opinion (DevForum, Frazer, January 2025): switching to React was the best decision for large projects, but "if your current workflow is working, don't use it!" — [same thread](https://devforum.roblox.com/t/how-to-react-roblox/2964543?page=5)

**Fusion**
- "Fusion is a portable Luau companion library for simpler, more descriptive code." 836 stars, 130 forks, MIT. — [GitHub: dphfox/Fusion](https://github.com/dphfox/Fusion)
- Latest tagged release: Fusion 0.3 (tag v0.3-beta), August 30, 2024. Latest commit on main: February 2, 2026; the four before it date from October to December 2025. 62 open issues. — [releases feed](https://github.com/dphfox/Fusion/releases.atom); [commit feed](https://github.com/dphfox/Fusion/commits/main.atom); [releases page](https://github.com/dphfox/Fusion/releases)
- The docs present it as approachable: "Starting from simple roots, concepts neatly combine and build up with very little learning curve." — [Fusion docs](https://elttob.uk/Fusion/0.3/)
- Opinion (DevForum, kaviconner, May 2025): "I recommend Fusion over React because it's easier to learn". — [DevForum thread, page 2](https://devforum.roblox.com/t/use-case-for-fusion-react-etc/3663300?page=2)
- Opinion (DevForum, Chomperling, November 2026): "I will say, fusion is DIFFICULT"; it "requires you to know advanced luau concepts." — [DevForum: Cobalt thread](https://devforum.roblox.com/t/cobalt-hand-built-intuitive-ui-framework-for-luau/4988813)
- Opinion (DevForum, averlst, May 2025): "Fusion is also pre-1.0 software". — [DevForum thread](https://devforum.roblox.com/t/use-case-for-fusion-react-etc/3663300)

**Vide**
- "A reactive Luau library for creating UI", inspired by Solid. 376 stars, 66 forks, MIT. — [GitHub: centau/vide](https://github.com/centau/vide)
- Activity: tags 0.4.0 (January 17, 2026) and 0.4.1 (July 11, 2026); commits through October 26, 2026, including "feat(create): Add styling types (#94)". — [tags feed](https://github.com/centau/vide/tags.atom); [commit feed](https://github.com/centau/vide/commits/main.atom)
- A roblox-ts version is published as @rbxts/vide. — [jsDelivr README](https://cdn.jsdelivr.net/npm/@rbxts/vide@0.6.1/README.md)

**Helper frameworks layered on these**
- Forge (window manager for Vide): see section 1, candidate D. — [GitHub: Loner1536/Forge](https://github.com/Loner1536/Forge)
- UI Labs: free storybook plugin for previewing UI code, with native support for Fusion, Roact, React, Vide and Iris. Original post August 8, 2024; V1.4.0 on January 28, 2025; 206 likes. — [DevForum: UI Labs](https://devforum.roblox.com/t/ui-labs-modern-storybook-plugin-for-roblox/3109174)
- Cobalt: a pre-1.0, MIT, few-hundred-line framework pitched as a "beginner-friendly alternative to Fusion", posted November 13, 2026 (2 likes). Replies doubted the beginner-friendly claim; the author conceded "it will still be difficult to learn any UI framework." — [DevForum: Cobalt](https://devforum.roblox.com/t/cobalt-hand-built-intuitive-ui-framework-for-luau/4988813)
- Other community layers seen by title only: Fusion Foundation (a Fusion port of Roblox's Foundation component library) and Vigets (converts existing Roblox GUIs into Vide components, free). — [DevForum: Fusion Foundation](https://devforum.roblox.com/t/fusion-foundation-a-fusion-port-of-robloxs-foundation-library-used-to-create-native-components/4706377); [DevForum: Vigets](https://devforum.roblox.com/t/vigets-convert-your-roblox-guis-into-vide-components-free/4760321)

**Immediate-mode debug UI (Iris)**
- Iris is still maintained: latest commits October 10 to 19, 2026. UI Labs lists it among supported libraries. — [Iris commit feed](https://github.com/SirMallard/Iris/commits/main.atom); [DevForum: UI Labs](https://devforum.roblox.com/t/ui-labs-modern-storybook-plugin-for-roblox/3109174)

**Figma-to-Roblox import**
- Options found on the DevForum: FigBloxUI (14-day trial, then $5/month or $30/year); Figma Importer Assistant (free, v2 released); roimport (free); UILint v2 (free Studio plugin, paid tiers for Smart Sync and similar); Bloxporter (paid, beta); Framewisp (one-click frame import). — [FigBloxUI](https://devforum.roblox.com/t/figbloxui-%E2%80%94-figma-to-roblox-ui-in-seconds/4446977); [Figma Importer Assistant](https://devforum.roblox.com/t/figma-importer-assistant-a-faster-way-to-create-your-ui/2961561); [roimport](https://devforum.roblox.com/t/free-figma-to-roblox-plugin-roimport/4731967); [UILint v2](https://devforum.roblox.com/t/plugin-uilint-v2-import-figma-ui-into-roblox-studio/4765869); [Bloxporter](https://devforum.roblox.com/t/bloxporter-beta-paid-fast-figma-roblox-with-custom-configurations/3501193); [Framewisp](https://devforum.roblox.com/t/framewisp-%E2%80%94-turn-a-figma-frame-into-native-roblox-ui-in-one-click/4759239)
- Limitation noted by Framewisp's author: Roblox UI has no blend modes and no backdrop blur, so effects like frosted glass are baked into a flat image. — [Framewisp](https://devforum.roblox.com/t/framewisp-%E2%80%94-turn-a-figma-frame-into-native-roblox-ui-in-one-click/4759239)
- There is no official Figma importer; developers were still requesting one in January 2026. — [DevForum announcement replies](https://devforum.roblox.com/t/full-release-ui-styling-is-officially-released/4275082)

**AI UI generators and agent tooling**
- Tools that output a real Roblox UI hierarchy (vendor claims): GenGUI (editable GuiObject hierarchy, .rbxmx and Luau export, MCP server; "a full generation currently costs 50 credits"); BloxSmith (publishes generated UI and Luau into a Studio session; $0.50 per frame in preset styles, or token-based pricing); VizzBees (mockup, then native Studio tree through a plugin). — [GenGUI blog](https://getgengui.com/blog/best-roblox-ui-generators); [GFX Forge blog](https://gfxforge.io/blog/ForgeGUI-Alternatives-Roblox)
- Tools that output images only: ForgeGUI, Forge UI, GFX Forge (see section 1).
- The recommended agent setup in a November 2026 vendor guide: "For long coding sessions, connect Claude Code, Codex or Cursor through Studio's MCP server", with "Git, with Rojo or script sync, so you can review and undo AI changes"; "For icons and art, use an image tool, then import the images." — [Vi3W guide](https://vi3w.in/guides/best-ai-for-roblox-studio)
- roblox-brain: a free, open-source library of Markdown skills for coding agents (v3, 23 skills, November 30, 2026). Its UI skill covers safe areas, scaling, clipping, gamepad focus, console and backpack limits. The author reports a 79% full-pass rate on 85 test cases overall (not broken out for UI). A user replied on October 8, 2026 that "the vfx and ui skills needs to be improved." — [DevForum: roblox-brain](https://devforum.roblox.com/t/roblox-brain-a-roblox-skill-library-for-ai-coding-agents/4894055)

**Purchasable or free UI kits**
- Opinion (vendor comparison): free Creator Store UI kits are useful for "one simple panel"; review any included scripts before use. — [GenGUI blog](https://getgengui.com/blog/best-roblox-ui-generators)

### Inferences
- Maintenance ranking at the end of 2026, from commit and release dates alone: Roblox's React-Lua mirror (commits this week) and Vide (release in July, commits in October) are active; Fusion is slow (no tagged release since August 2024, one commit in 2026); the community React-Lua fork is stale (last commit December 2024); Roact is dead.
- Learning curve, from the opinions collected: built-in editor plus plain Luau is lowest; Fusion is described both as easier than React and as hard, requiring advanced Luau; React-Lua is steepest unless the developer already knows web React; Vide's beginner-friendliness was not discussed in the sources read.
- For AI coding agents, the lowest-risk path is the one with official tooling and the most public examples: instances created and edited through Studio's built-in MCP server or Assistant, with scripts in plain Luau. React-Lua benefits from resembling web React, which models know well. This is reasoning from tooling and documentation volume; no source measured agent success by library.
- For simulator, tycoon and collector screens (shop grid, inventory grid, currency HUD, reward popups), the layouts are simple and repetitive. Pre-built ScreenGui templates that scripts clone and fill are sufficient, and a declarative library pays off mainly when many screens share live state or a team reviews UI in version control. This follows the "use frameworks only when they solve more problems than they create" position quoted above.
- An AI image generator can still be useful in this workflow as an art source (button textures, panel backgrounds, icons, thumbnails) feeding real Frames and ImageLabels.

### Gaps
- UIListLayout flex and UIDragDetector: no official source was read in this session, so their status is not documented here.
- Mobile performance: no benchmark comparing plain instances, React-Lua, Fusion and Vide on phones was found. The only data point is one forum opinion that React is less efficient than Vide.
- No source measured how reliably AI coding agents generate working code for each library. The comparison above is inference.
- UI animation helpers (spring and tween libraries) were not researched; a forum comment mentions Otter as Roblox-maintained, unverified.
- Star counts are from GitHub pages on 2026-12-13; Wally and pesde download figures were not retrieved.
- Which libraries top simulator studios actually use in 2026 was not found.

## 4. What do experienced Roblox developers recommend in 2026 for beginners, fast solo developers and larger teams? Is there a consensus "best"?

### Takeaway
There is no consensus best. The recurring position on the DevForum is conditional: beginners and solo developers with simple screens should use the built-in instances workflow, and declarative libraries (React-Lua, Fusion, Vide) earn their cost on complex, stateful interfaces and in teams using version control. All of this is opinion; Roblox publishes no official ranking.

### Cited Findings
- Opinion (averlst, May 2025): frameworks "only really benefit you if you use git/version control, work in a team"; "don't feel pressured to use the 'right thing' because the big guys are using it"; "You should only really use frameworks if it solves more problems that it creates." — [DevForum thread](https://devforum.roblox.com/t/use-case-for-fusion-react-etc/3663300)
- Opinion (kaviconner, May 2025): "Frameworks aren't for everybody." "Are you creating a game that doesn't need a complex UI? You might not want to use a framework." For first-timers: "maybe try out React Lua and/or Fusion", with Fusion preferred "because it's easier to learn". — [DevForum thread, page 2](https://devforum.roblox.com/t/use-case-for-fusion-react-etc/3663300?page=2)
- Opinion (lavasance, May 2025): for complex UIs with many data sources, "Declarative programming is not about being fancy, it's about reducing bugs." — [DevForum thread](https://devforum.roblox.com/t/use-case-for-fusion-react-etc/3663300)
- Opinion (MrMoled, May 2025 and January 2026): "I recommend that everyone at least be familiar with a declarative approach"; "Libraries like React exist to solve problems caused by imperative design." He notes he primarily uses React-Lua. — [DevForum thread, page 2](https://devforum.roblox.com/t/use-case-for-fusion-react-etc/3663300?page=2); [How To: React + Roblox, page 5](https://devforum.roblox.com/t/how-to-react-roblox/2964543?page=5)
- Opinion (Yarik_superpro, May 2025): "Never use them, just write code that you need"; frameworks acceptable only for prototyping. — [DevForum thread](https://devforum.roblox.com/t/use-case-for-fusion-react-etc/3663300)
- Opinion (1kaelen1, May 2025): Fusion is "unnecessarily complex but more importantly, impossible to get used to". — [DevForum thread](https://devforum.roblox.com/t/use-case-for-fusion-react-etc/3663300)
- Opinion (ianplus, November 2026): using a UI framework is "counterproductive and redundant". Opinion (Chomperling, November 2026): "Writing all of your interactivity and UI code in one place is incredibly useful", but start small. — [DevForum: Cobalt thread](https://devforum.roblox.com/t/cobalt-hand-built-intuitive-ui-framework-for-luau/4988813)
- Opinion (Voxicity, December 31, 2025): "React and Fusion (A beginner friendly alternative) both solve issues that come up when coding with ui". — [How To: React + Roblox, page 5](https://devforum.roblox.com/t/how-to-react-roblox/2964543?page=5)
- Roblox's own "How To: React + Roblox" guide is aimed at experienced off-platform React developers, per the search summary of the thread. — [DevForum: How To: React + Roblox](https://devforum.roblox.com/t/how-to-react-roblox/2964543)
- For AI-assisted beginners, vendor roundups converge on the free built-in route first: Roblox Assistant "is free and needs no install"; manual building suits "very simple screens and for learning". — [Toolfolio](https://toolfolio.com/articles/best-ai-tools-for-roblox-studio-ui-generators-script-assistants-and-mcp-plugins-compared); [GenGUI blog](https://getgengui.com/blog/best-roblox-ui-generators)

### Inferences
- (a) Complete beginners: built-in Studio UI editor, ScreenGui/Frame instances and small Luau scripts, following Roblox's UI curriculum. Every camp in the forum debates accepts this as a valid starting point, and it is what Roblox's own teaching material uses.
- (b) Solo developers shipping many small games fast with AI agents: keep the built-in instances approach, build one reusable set of screens (shop, inventory, HUD, daily reward, codes) as templates or a small Luau module, apply UI Styling tokens for quick reskins per game, and let agents edit through Studio's MCP server with scripts under Git. A library is optional; if one is wanted, React-Lua has the most documentation and active Roblox maintenance, and Vide is the most actively developed community option.
- (c) Larger teams: a declarative library plus UI Labs for previews and version control. React-Lua is the conservative pick given Roblox maintains it; Fusion carries maintenance risk given its 2026 commit history; Vide is active but smaller.
- "Forge UI" does not appear in any of these recommendation threads. No experienced developer in the material read proposes it as a UI approach.

### Gaps
- Most detailed opinion threads date from May 2025, with only scattered posts from 2026. A dedicated 2026 "which framework" thread was not found before the search budget ran out.
- No survey data on library usage shares exists in what was read.
- Reddit and Discord opinion was not captured.
- No Roblox staff statement recommending one approach was confirmed; posters in the threads read were not marked as staff.

## 5. What UI practices matter most for monetization and retention in small Roblox games, regardless of library?

### Takeaway
Roblox's own guidance centres on an easy-to-find shop that opens without disrupting play, item listings that explain value in gameplay terms, honest copy, and reliable purchase delivery through ProcessReceipt. For layout, the documented basics are Scale-based sizing with aspect-ratio and size constraints, and keeping custom buttons clear of the mobile control zones. Roblox now also provides a platform-level Shop surface with an optional global button.

### Cited Findings

**Shop and purchase presentation (official)**
- "The shop icon should be consistent with the rest of your UI design and overall environment." Opening the shop should be a "seamless transaction" from gameplay. — [Roblox docs: Monetization foundations](https://create.roblox.com/docs/production/game-design/monetization-foundations)
- Show context, not just name and price: "Describing item rewards in relation to gameplay" helps players judge value; buyers should "find value in it and be able to easily identify its relevancy to the experience." — [Roblox docs: Monetization foundations](https://create.roblox.com/docs/production/game-design/monetization-foundations)
- Honesty: "it's important to be accurate and truthful in your descriptions so players know exactly what they're buying." Search excerpts of the same guidance add: "Don't claim that a subscription or item is almost out of stock or only available for a short time if it isn't true." — [Roblox docs: Monetization foundations](https://create.roblox.com/docs/production/game-design/monetization-foundations)
- Freshness as a return driver: "Introducing new items or rotating stock keeps the shop feeling fresh." — [Roblox docs: Monetization foundations](https://create.roblox.com/docs/production/game-design/monetization-foundations)
- Season pass UI: state "exactly how much time remains in the season", preview rewards, and "clearly present what items are included in both the free and premium passes." — [Roblox docs: Monetization foundations](https://create.roblox.com/docs/production/game-design/monetization-foundations)
- Starter pack is defined as an offer "that a new user sees within the first few minutes after joining an experience" (definition only; no layout guidance). — [Roblox docs: Monetization foundations](https://create.roblox.com/docs/production/game-design/monetization-foundations)

**Roblox's built-in Shop surface**
- Shop "provides players with a personalized shopping experience" listing a game's passes and eligible developer products; Roblox "automatically handles ranking and optimization". It appears in the in-game menu by default. — [Roblox docs: Shop](https://create.roblox.com/docs/production/monetization/shop)
- An optional global Shop button appears "in the upper-left corner of the screen, next to the top bar"; it is disabled by default and toggled in Creator Hub under Monetization > Shop. Roblox recommends enabling it. — [Roblox docs: Shop](https://create.roblox.com/docs/production/monetization/shop)
- Roblox "strongly recommend[s]" implementing ProcessReceipt so players receive purchases immediately, including those made through Shop. — [Roblox docs: Shop](https://create.roblox.com/docs/production/monetization/shop)
- "Shop is a discovery surface and doesn't change the economics of any pass or developer product." Passes "can't be unlisted"; developer products can be. — [Roblox docs: Shop](https://create.roblox.com/docs/production/monetization/shop)
- Subscriptions purchasable in Robux are listed as shipped in the May 2026 roadmap. — [Creator Roadmap 2026: Spring Update](https://devforum.roblox.com/t/creator-roadmap-2026-spring-update/4625473)

**Mobile-first layout (official)**
- "Scale values represent a percentage of the container's size along the corresponding axis, additive of any Offset values." — [Roblox docs: Position and size](https://create.roblox.com/docs/ui/position-and-size)
- "On mobile devices, the default controls occupy a portion of the bottom-left and bottom-right corners of the screen." "A button placed 40% below the screen's top edge is reachable on a phone but almost unreachable on a tablet." "Screen space is limited on mobile devices, so you should show only the most vital information during active gameplay." — [Roblox docs: Position and size](https://create.roblox.com/docs/ui/position-and-size)
- UIAspectRatioConstraint "enforces a width-to-height aspect ratio on a GuiObject regardless of its core size." UISizeConstraint "specifies a minimum and maximum size for a GuiObject." UIScale "stores a numerical value that multiplies the AbsoluteSize property of the parent GuiObject." — [Roblox docs: Size modifiers](https://create.roblox.com/docs/ui/size-modifiers)
- Text legibility floor: "Do not use MinTextSize property values lower than 9 or the text will be difficult to read for many viewers." — [Roblox docs: Size modifiers](https://create.roblox.com/docs/ui/size-modifiers)
- ScreenGui exposes ScreenInsets and SafeAreaCompatibility properties; the ScreenInsets enum has None, DeviceSafeInsets, CoreUISafeInsets and TopbarSafeInsets (the reference pages list them without descriptions). — [Roblox reference: ScreenGui](https://create.roblox.com/docs/reference/engine/classes/ScreenGui); [Roblox reference: ScreenInsets](https://create.roblox.com/docs/reference/engine/enums/ScreenInsets)
- Style queries can adapt UI to "screen size, input types, or user accessibility settings", and the styling release post says styles can drive layout changes for screen orientation and input-device hints. — [Roblox docs: UI styling](https://create.roblox.com/docs/ui/styling); [DevForum announcement](https://devforum.roblox.com/t/full-release-ui-styling-is-officially-released/4275082)
- Community checklist of the UI pitfalls agents and beginners hit: safe areas, scaling, clipping, gamepad focus, console and backpack limits. — [DevForum: roblox-brain](https://devforum.roblox.com/t/roblox-brain-a-roblox-skill-library-for-ai-coding-agents/4894055)
- Community advice surfaced in search: prefer Scale over Offset for responsive layouts. — [DevForum tutorial](https://devforum.roblox.com/t/how-to-scale-and-position-ui-the-correct-way/2020120)

### Inferences
- A reusable component set matters more than the library choice for someone shipping many small games: one shop screen wired to passes and developer products with ProcessReceipt, one inventory grid, one currency HUD, one daily-reward popup and one codes box, each built Scale-first with aspect-ratio constraints and tested in Studio's phone emulation, can be copied between games and reskinned with styling tokens.
- Turning on Roblox's global Shop button is a near-zero-effort addition alongside a custom in-game shop, since Roblox handles its layout and ranking.
- Keep custom buttons out of the bottom-left and bottom-right corners on touch devices and away from the top bar; put the shop entry where it stays visible but does not cover gameplay.
- AI-generated concept art (from Forge UI, ForgeGUI or any image model) does not address any of these practices; scaling, safe areas, purchase wiring and state are exactly the parts those tools say they do not produce.

### Gaps
- No official or well-sourced guidance was found on notification badges ("red dots"), daily-reward screens or codes UI; these remain common practice without a citation here.
- No quantitative data linking specific UI layouts to conversion or retention in small Roblox games was found.
- Purchase-prompt layout specifics (button size, placement, confirmation flow) are not covered in the pages read.
- Descriptions and defaults of the ScreenInsets options were not available on the reference pages fetched.
