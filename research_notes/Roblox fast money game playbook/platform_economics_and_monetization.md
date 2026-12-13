# Roblox creator economics and monetization mechanics (state of the platform as of 13 December 2026)

Scope note for the report writer: every rate/rule below was read from an official Roblox page (Creator Hub docs, DevForum staff announcements, newsroom, SEC filing) unless it is explicitly labelled "third-party" or "developer-reported/anecdotal". Items I could only see through a search-engine snippet (page not opened) are labelled "via search snippet". All USD-per-$1 arithmetic is mine and sits under "Inferences". Rules that changed in 2025 or 2026 are tagged **[CHANGED 2025]** / **[CHANGED 2026]**.

---

## 1. DevEx rate, eligibility, cash-out mechanics, and realistic time from first Robux to cash in hand (incl. pending holds, the new Roblox Wallet, and the 2026 publishing gates)

### Takeaway
The standard DevEx rate is $0.0038 per Earned Robux (raised from $0.0035 on 5 Sept 2025), with a $0.0054 tier since 8 June 2026 for spend by age-verified U.S. 18+ players in R15-only games; you need 30,000 Earned Robux ($114) to cash out, once per calendar month, and a first-time request takes about 10 business days of review plus bank transfer time after you finish the Tipalti portal/tax setup. Realistically a brand-new developer cannot have cash in a bank inside ~3-4 weeks of *reaching* 30,000 Earned Robux via DevEx; the new Roblox Wallet (daily USD payouts; announced for late 2026 and documented as "rolling out in waves" to U.S. 18+ sole proprietors, live availability for any given creator unconfirmed) removes the monthly cadence but still holds each transaction up to 30 days. Separately, since mid-2026 a new game only reaches under-16 players after ID verification, a Plus subscription or 1,000-Robux fee, and an engagement evaluation.

### Cited Findings

**Rates and when they changed**
- Standard DevEx rate: "0.0038 per 1 Earned Robux", i.e. $114 for 30,000 Earned Robux. — [Creator Hub: Developer Exchange](https://create.roblox.com/docs/production/monetization/developer-exchange)
- **[CHANGED 2025]** "Before September 5, 2025 at 10am PT, the standard exchange rate was 0.0035" ($105 per 30,000). Old-rate balances must be cashed out first; spending Robux does not reduce the old-rate balance. — [Creator Hub: Developer Exchange](https://create.roblox.com/docs/production/monetization/developer-exchange)
- **[CHANGED 2026]** U.S. 18+ rate: "a higher exchange rate of 0.0054" for certain Earned Robux, effective June 8, 2026. Qualifying purchases: developer products, passes, subscriptions and private servers bought by a U.S. player who verified age 18+ by facial age estimation or government ID. — [Creator Hub: U.S. 18+ exchange rate](https://create.roblox.com/docs/production/monetization/18-plus-devex-rate)
- Game eligibility for the 18+ rate: player characters must be R15 (Avatar Settings "R15 Only"), or qualifying custom human-form/non-human characters, for 100% of active playtime; "If a player can spawn into or swap to a R6 avatar at any point during active playtime, your game is not eligible." Qualifying games get it automatically; Roblox reviews on an ongoing basis. — [Creator Hub: U.S. 18+ exchange rate](https://create.roblox.com/docs/production/monetization/18-plus-devex-rate)
- Roblox announced the 18+ rate on 30 April 2026 as "increasing the DevEx rate by 42% for spend from age-checked 18 and older U.S. players in eligible games," applying to "in-game spend like game passes, Robux subscriptions, select in-game items, and private servers." Same post: the 18-34 cohort is "growing over 50% year-over-year in the U.S.—and monetizes 50% higher than the under 18 cohort." — [Roblox newsroom, 30 Apr 2026](https://about.roblox.com/newsroom/2026/04/roblox-fuels-high-fidelity-games-over-18-players-increases-qualifying-devex-rate-42)
- Creator Hub's summary page still states the headline conversion as "10,000 Robux" = "$38 USD". — [Creator Hub: Turn your creativity into income](https://create.roblox.com/docs/en-us/monetize)

**DevEx eligibility (current)**
- Requirements "including but not limited to": at least 13 years old; minimum 30,000 Earned Robux in the account; Roblox-verified email; a valid DevEx portal account; IRS form W-9 (U.S.) or W-8 (non-U.S.) on file; "complete compliance at all times with Roblox's Terms of Use and Community Standards." — [Creator Hub: Developer Exchange](https://create.roblox.com/docs/production/monetization/developer-exchange)
- Government-ID verification is not listed as a general DevEx requirement on that page (it is required for the 18+ rate on the *player* side and may be needed to resolve name discrepancies). The DevEx Portal is hosted at suppliers.tipalti.com (Tipalti is the payment processor). — [Creator Hub: Developer Exchange](https://create.roblox.com/docs/production/monetization/developer-exchange)
- "Earned Robux" = Robux from in-game item sales, paid private servers, Creator Store sales, avatar item sales and Creator Rewards. Excluded: purchased Robux, subscription stipends, trading/resale of items, Robux received via transfers, gift cards, passes sold in template games with no legitimate visits, and moderated content. — [Creator Hub: Developer Exchange](https://create.roblox.com/docs/production/monetization/developer-exchange)

**Cash-out frequency and processing time**
- "You can have a completed DevEx request once per calendar month." No maximum per request is stated. — [Creator Hub: Developer Exchange](https://create.roblox.com/docs/production/monetization/developer-exchange)
- After a request you are invited to the DevEx Portal; registration must be completed within one week or the request is auto-declined and the Robux refunded. Review takes about 10 business days for first-time participants and about 5 for returning participants; no processing on weekends/holidays; bank transfer time is additional. Requested Robux is removed and held during review; requests cannot be cancelled. — [Creator Hub: Developer Exchange](https://create.roblox.com/docs/production/monetization/developer-exchange)
- "there is up to a 24 hour delay between Earned Robux transfers/sales and the Earned Robux balance reflecting the new values." — [Creator Hub: Developer Exchange](https://create.roblox.com/docs/production/monetization/developer-exchange)

**Pending / escrow holds before a sale becomes usable Earned Robux (by channel)**
- Passes and developer products: about 5 days ("Earnings [from Robux subscriptions] follow the same hold as passes and developer products, about 5 days"). — [Creator Hub: Subscriptions](https://create.roblox.com/docs/production/monetization/subscriptions)
- Historical baseline (2020): Roblox announced a pending-sales holding period of three to seven days depending on fraud risk (via search snippet; still consistent with the "about 5 days" in 2026 docs). — [DevForum: Incoming Adjustment to 'Pending Sales' Waiting Period](https://devforum.roblox.com/t/incoming-adjustment-to-pending-sales-waiting-period/832724)
- Subscriptions in local currency: 30-day hold; paid in Robux after the full subscription term is delivered. — [Creator Hub: Subscriptions](https://create.roblox.com/docs/production/monetization/subscriptions)
- Avatar/Marketplace items: "30-day escrow hold" on each purchase. — [Creator Hub: Marketplace fees and commissions](https://create.roblox.com/docs/en-us/marketplace/marketplace-fees-and-commissions)
- Creator Rewards: paid in Earned Robux "with a 60-day holding period." — [Creator Hub: Creator Rewards](https://create.roblox.com/docs/creator-rewards)
- Immersive Ads: paid "on the 25th of the following month" (ad units inserted in March pay out on April 25). — [Creator Hub: Immersive ads](https://create.roblox.com/docs/production/monetization/immersive-ads)
- Paid access in local currency: escrow "for a minimum of 60 days", then paid once a month through Tipalti (setup takes "5 to 8 business days"). — [Creator Hub: Paid access in local currency](https://create.roblox.com/docs/production/monetization/paid-access-local-currency)
- Creator Store (USD): 30-day escrow, then paid once a month on the first of the month via Stripe. — [Creator Hub: Sell on the Creator Store](https://create.roblox.com/docs/production/sell-on-creator-store)

**[CHANGED 2026] Roblox Wallet (USD payouts replacing DevEx for new earnings)**
- Announced at RDC 2026 (11 Sept 2026): "Roblox Wallet (Late 2026)... your earnings will be paid out automatically every business day in USD"; Roblox Card to spend the balance follows in 2027. U.S. payment services provided by Airwallex US, LLC. Same post: "creators have earned approximately $1.7 billion through DevEx, up about 50% since last year." — [DevForum: RDC26: What We Announced](https://devforum.roblox.com/t/rdc26-what-we-announced/4865880)
- Docs describe it as "rolling out in waves to independent creators (sole proprietors) in the U.S. who are 18 or older." Eligibility: 18+, U.S. resident, sole proprietor (groups, LLCs and corporations cannot currently open one), no active account ban or DevEx suspension, identity verification (reviewed by the financial partner), U.S. taxpayer ID (SSN) for a W-9, 2-step verification on. Most applications take minutes; manual review "typically takes 2 to 3 business days." — [Creator Hub: Roblox Wallet](https://create.roblox.com/docs/production/monetization/wallet)
- Payout mechanics: paid "every business day" for earnings that cleared their hold; holds last "up to 30 days, which varies by transaction, and some purchases can be held longer"; the hold starts when you earn. New earnings convert at "$0.0038 per Robux" (FAQ also references the "$0.0054 per Robux rate on eligible U.S. 18+ sales"). Only transactions created after the Wallet opens pay in USD; earnings already pending still pay out as Robux. — [Creator Hub: Roblox Wallet](https://create.roblox.com/docs/production/monetization/wallet)
- Bank transfers: up to five bank accounts; ACH or wire; timing, fees and minimums "depend on the method that you choose"; accounts added in the last 72 hours or never withdrawn to have a "$500 total daily withdrawal limit." With a valid W-9 no U.S. tax is withheld, otherwise "24% U.S. backup withholding applies"; missing tax info pauses payouts "for up to 180 days." — [Creator Hub: Roblox Wallet](https://create.roblox.com/docs/production/monetization/wallet)
- DevEx sunset: Wallet replaces DevEx for new earnings; Roblox plans to transition away from DevEx in the U.S. in "mid-2027"; other regions keep DevEx longer with per-region end dates published in advance. Pre-Wallet Earned Robux stays DevEx-eligible (30,000 minimum still applies). — [Creator Hub: Roblox Wallet](https://create.roblox.com/docs/production/monetization/wallet)
- "Holds can last up to 30 days, though earnings from a purchase might be held longer for review"; moderation can extend holds or forfeit pending earnings. — [Creator Hub: Wallet transactions and analytics](https://create.roblox.com/docs/production/monetization/wallet-transactions)
- Trade press: eligible U.S. creators get the first invitations in Creator Hub; groups, LLCs, under-18 creators and other countries (with local-currency payouts) are expected during 2027. — [GamesBeat, RDC 2026](https://gamesbeat.com/roblox-unveils-creator-wallets-and-physical-cards-rdc-2026/)

**[CHANGED 2025-2026] Publishing gates that determine whether a new game can reach paying players at all**
- From 17 Dec 2025 creators must meet one or more eligibility criteria (e.g. ID verification) to publish or update a public experience (via search snippet). — [DevForum: New Requirements to Publish and Update Public Experiences](https://devforum.roblox.com/t/new-requirements-to-publish-and-update-public-experiences/4143953)
- 13 Apr 2026 post (updated 17 Apr and 11 May 2026), rolling out from 19 May 2026: three tiers. (1) Personal use: anyone. (2) 16+ and Trusted Friends: age check, account in good standing, account at least 2 days old. (3) All ages: tier 2 plus ID verification, 2-factor authentication, "an active Roblox Plus or Roblox Premium subscription", and passing a new evaluation in which the game is first "trialed with age-checked users above the age of 16." The late-2025 "Robux Spent" requirement was removed. — [DevForum: New Publishing Requirements & Evaluation Process for Games](https://devforum.roblox.com/t/new-publishing-requirements-evaluation-process-for-games/4573166)
- Alternative to the subscription: a "one-time, refundable publishing fee of 1,000 Robux per game", "automatically refunded 90 days after your game becomes eligible" (forfeited only if the game is permanently removed for severe violations); or Plus/Premium for 2 consecutive months. Evaluation threshold: 500 "highly engaged players" (users who met a minimum purchase amount anywhere on Roblox in the last 60 days) in the last 60 days; availability updates "within 24 hours" after requirements are met; no fixed timeline ("Times vary depending on how quickly your game receives engagement from older users"). Games that do not qualify remain playable by age-checked 16+ users and trusted friends. — [DevForum: Alternate Publishing Requirements for Roblox Kids and Select](https://devforum.roblox.com/t/alternate-publishing-requirements-for-roblox-kids-and-select/4630944)
- Roblox Kids (under 9) and Select (9-15) accounts went live globally on 16 June 2026. Entry threshold 500 Highly Engaged Players; maintenance threshold lowered "from 100 to 25" (16 July update). Expedited review: refundable 100,000 Robux per game, review within 48 hours. The Plus subscription or 1,000-Robux fee is only required when pushing a new update. — [DevForum: Roblox Kids and Select Global Launch](https://devforum.roblox.com/t/roblox-kids-and-select-global-launch-upcoming-updates-to-eligibility-ads-manager-and-expedited-review/4685717)
- Roblox Plus costs "$4.99 USD per month" (launched 30 Apr 2026). — [DevForum: Introducing Roblox Plus](https://devforum.roblox.com/t/introducing-roblox-plus/4567894)

### Inferences
- Fastest plausible DevEx timeline for a first-timer, counted from the day the account's cleared balance reaches 30,000 Earned Robux: submit request (day 0) -> portal invite and Tipalti/tax registration (must finish within 7 days) -> ~10 business days review (~2 calendar weeks) -> bank transfer (days). That is roughly 3-4 weeks after hitting the threshold, on top of the ~5-day pending hold on each pass/developer-product sale. A developer who ships on day 1 would need to gross ~42,900 Robux of pass/dev-product sales (30,000 / 0.70) in roughly the first week to have any chance of bank money by day ~30. "Real money within the first month" via DevEx is therefore only feasible if the game monetizes almost immediately; a more realistic first-cash window is 5-8 weeks after launch.
- Only one completed DevEx request per calendar month means a mis-timed or rejected first request can cost an extra month.
- Channels that cannot produce cash inside 30 days by rule: Creator Rewards (60-day hold), paid access in local currency (60-day minimum escrow + monthly cycle), Creator Store USD (30-day escrow + first-of-month payout), avatar items (30-day escrow), local-currency subscriptions (30-day hold), Immersive Ads (25th of the following month, then still has to go through DevEx). Passes, developer products and Robux subscriptions (~5-day hold) are the only fast-clearing channels.
- For a U.S. adult sole proprietor who gets a Wallet, there is no 30,000-Robux gate mentioned in the Wallet docs, so small earnings could reach a bank account without waiting to accumulate $114 - but each transaction can be held up to 30 days, which is slower than the ~5-day Robux pending period for passes/dev products. Net effect for month-one cash is ambiguous and depends on the actual hold length applied to in-game purchases.
- The 2026 publishing rules add a pre-revenue cost and delay: reaching Roblox's under-16 audience requires ID verification + 2FA + ($4.99/month Plus for 2+ months or a refundable 1,000 Robux, roughly $10-12.50 of purchased Robux) + 500 highly engaged (recent-spender) 16+ players. Until then the game is only visible to age-checked 16+ users, who per Roblox monetize ~50% higher but are a smaller audience. For a new developer this evaluation, not DevEx, may be the binding constraint on first-month earnings.
- The $0.0054 tier is a free 42% uplift on U.S. adult spend for any new game that is built R15-only from day one.

### Gaps
- Whether a specific new U.S. 18+ creator can open a Wallet today (13 Dec 2026): the docs say "rolling out in waves" and the RDC post said "Late 2026"; I found no official post confirming general availability or the date the first wave opened. One third-party blog (via search snippet) said December 2026; unverified.
- Wallet minimum transfer amount, ACH/wire fees and transfer times are not published in the docs ("depend on the method that you choose").
- The exact hold length the Wallet applies to passes/developer products specifically (docs only say "up to 30 days, varies by transaction").
- DevEx/Tipalti payout fees and the typical bank-transfer time are not stated on the DevEx page.
- A fetch of the Roblox Plus DevForum post returned a statement that a publishing-fee waiver "was extended to December 19, 2026"; I could not confirm this date in the publishing-requirements posts or any second source. Treat as unverified and check Creator Hub before relying on it.
- The current definition/minimum purchase amount for a "Highly Engaged Player" (relaxed 6 July 2026) and whether thresholds changed again after August 2026 were not found.
- Median real-world evaluation time for a new game to reach Kids/Select is not published.

---

## 2. Roblox's cut by product type, marketplace fees, and effective USD kept per $1 a player spends

### Takeaway
For anything sold for Robux inside your game (passes, developer products, Robux subscriptions) the creator gets 70% of the Robux; avatar Marketplace items pay a base 30% (30% creator / 40% game owner when sold in-game), and real-currency channels pay far more (paid access 50/60/70% of the USD price; Creator Store "100% of net proceeds"). Because Robux are sold to players at roughly $0.0100-$0.0125 each but cashed out at $0.0038, the developer's effective take on in-game Robux sales is about 21-27 cents per player dollar (about 30-38 cents on qualifying U.S. 18+ spend).

### Cited Findings

**In-game Robux products**
- "Creators generally earn 70% of anything they sell in Robux in their game"; 30% of anything sold on the Marketplace; "up to 90%" on real-money sales such as plugins or paid access; Creator Store models/plugins "earn 100% of net proceeds on transactions." The remainder funds Creator Rewards, app-store and payment-processing fees, and platform hosting/moderation/support (no percentage breakdown is given on the current page). — [Creator Hub: Turn your creativity into income](https://create.roblox.com/docs/en-us/monetize)
- Selling another creator's pass inside your game: you earn a 10% affiliate fee and the original pass creator earns 60% (via search snippet of the docs page). — [Creator Hub: Monetization overview](https://create.roblox.com/docs/production/monetization)
- Roblox Plus subscribers get a 10% discount on in-game and avatar items, rising to 20% from month three; "Roblox funds the discount, and creators still receive their share." Use `GetProductInfoAsync` rather than hard-coded prices. — [DevForum: Introducing Roblox Plus](https://devforum.roblox.com/t/introducing-roblox-plus/4567894)

**Subscriptions**
- **[CHANGED 2026]** Robux-priced subscriptions launched 1 April 2026: minimum 49 Robux, all creators eligible, all platforms/countries, 70% to the developer in the first month and on all renewals; price changeable once every 60 days with 30 days' notice of increases. — [DevForum: Let Your Players Pay for Subscriptions within Experiences in Robux](https://devforum.roblox.com/t/let-your-players-pay-for-subscriptions-within-experiences-in-robux/4552995)
- Local-currency subscriptions: price points $2.99, $4.99, $7.99, $9.99 or $14.99; earnings credited in Robux at "$0.01 to 1 Robux"; "You earn 70% of the subscription value in the first month, and 100% from the second month onward" (a $5 subscription = 350 Robux in month one, 500 Robux each later month); requires ID- or phone-verified account; 30-day hold; up to 50 subscriptions per game; not available in Argentina, China, Colombia, India, Indonesia, Japan, Russia, Taiwan, Türkiye, UAE, Ukraine, Vietnam. — [Creator Hub: Subscriptions](https://create.roblox.com/docs/production/monetization/subscriptions)

**Paid access**
- Paid access in local currency (purchases on desktop/web only): developer share 50% at $9.99, 60% at $29.99, 70% at $49.99, "minus certain fees like taxes and VAT." Eligibility: verified email, 13+ with verified ID, a Tipalti account in a Tipalti-supported country. 48-hour refund window; 60-day minimum escrow; monthly payouts. Game must be public, give access to the entire game, and cannot have private servers. — [Creator Hub: Paid access in local currency](https://create.roblox.com/docs/production/monetization/paid-access-local-currency)
- Paid access in Robux also exists ("charge users a one-time Robux fee to access your game"); the overview page gives no separate percentage. — [Creator Hub: Monetization overview](https://create.roblox.com/docs/production/monetization)

**Private servers**
- Creators set a monthly Robux fee; cannot be combined with paid access. **[CHANGED 2026]** Roblox Plus subscribers get paid private servers free, and "You still earn up to 100 Robux per subscriber each month based on the time they spend in your paid private servers." — [Creator Hub: Private servers](https://create.roblox.com/docs/production/monetization/private-servers)
- Plus private-server payouts: paid on each successful Plus renewal for the previous 30 days; subscriber needs "60+ cumulative minutes" in a game's paid private servers; Roblox counts each subscriber's top 5 qualifying servers, up to 100 Robux per subscriber per server. — [DevForum: Introducing Roblox Plus](https://devforum.roblox.com/t/introducing-roblox-plus/4567894)

**Avatar items / UGC (Marketplace)**
- Upload fee 80 Robux per standard avatar asset (500 with emissive mask, 200 for backgrounds), generally not refunded if rejected; a refundable publishing advance per item; requires government-ID verification (or linked ID-verified parent). Commission: Marketplace sale creator 30%; in-game sale creator 30% and game owner 40%; 30-day escrow on each purchase. Progressive revenue share on Marketplace-only sales rises with price relative to the floor: 1x = 30%, 1.3x = 37%, 1.5x = 41%, 2x = 50%, 2.5x = 57%, 3x = 62%, 4x = 67%, 6x and above = 70%. Limited resale: 50% reseller / 10% creator / 10% seller-affiliate / 30% Roblox; resale requires Plus or Premium. — [Creator Hub: Marketplace fees and commissions](https://create.roblox.com/docs/en-us/marketplace/marketplace-fees-and-commissions)
- **[CHANGED 2026]** From 14 July 2026 2D classic clothing was unified with 3D items: Marketplace creator share cut from 70% to 30%; in-game split changed from 60% creator / 10% game owner to 30% creator / 40% game owner; upload 80 Robux per item; 2D publishing advance stays 10 Robux (13 July update, superseding an initially announced higher figure); requires ID verification or linked parent account, 2-step verification, and an active Plus or Premium subscription, otherwise items were taken off-sale from 1 August 2026. — [DevForum: Unifying 2D and 3D Avatar Item Publishing](https://devforum.roblox.com/t/building-stronger-protections-and-a-more-consistent-marketplace-unifying-2d-and-3d-avatar-item-publishing/4722717)

**Creator Store (assets and plugins for USD)**
- Only Models and Plugins can be sold, in USD ("the real-world pricing model does not support Robux"): plugins $4.99-$249.99, models $2.99-$49.99. Seller earns "100% of net proceeds"; only "taxes and payment processing fees are deducted." Seller account via Stripe (one per Roblox account; review up to 7 days); account verified by age check or government ID (not phone), at least 2 days old, 2-step verification, 18+ or 13-17 with parental consent, individual-owned assets only; not yet supported in Brazil, China, India, Russia. 30-day escrow; payouts once a month on the first; W-8/W-9 required. — [Creator Hub: Sell on the Creator Store](https://create.roblox.com/docs/production/sell-on-creator-store)

### Inferences
(Arithmetic assumes Robux retail prices from Question 6: about 80 Robux per $1 on mobile app stores, up to about 100 per $1 on web/desktop/gift cards.)

| Channel | Creator's share | Effective USD kept per $1 of player spend |
|---|---|---|
| Pass / developer product / Robux subscription, standard rate | 70% of Robux x $0.0038 | ~$0.21 (mobile, 80 R$/$) to ~$0.27 (web, 100 R$/$) |
| Same, qualifying U.S. 18+ spend in R15 game | 70% x $0.0054 | ~$0.30 (mobile) to ~$0.38 (web) |
| Avatar item, Marketplace base | 30% x $0.0038 | ~$0.09 to ~$0.11 |
| Local-currency subscription | 70% month 1, 100% from month 2, credited at 1 R$ per $0.01, cashed at $0.0038 | ~$0.27 in month 1, ~$0.38 from month 2 |
| Paid access (local currency) | 50% / 60% / 70% of USD price | ~$0.50 / $0.60 / $0.70 before taxes/VAT |
| Creator Store plugin/model | 100% of net proceeds | close to $1 minus taxes and card-processing fees |

- Worked example: a 100-Robux game pass yields 70 Robux = $0.266 at the standard rate ($0.378 at the 18+ rate). A 49-Robux/month subscription yields ~34 Robux = ~$0.13/month.
- To reach the 30,000 Earned Robux DevEx minimum from passes/dev products alone, players must spend ~42,860 Robux in the game, i.e. roughly $430-$540 of real player money.
- Paid access and Creator Store have the best unit economics by a wide margin, but both have long escrow (60 and 30 days) and paid access requires a premium-quality game priced at $9.99+; they do not fit a "cash in month one" goal.
- Because the Plus discount (10-20%) is funded by Roblox, a Plus buyer is revenue-neutral for the creator while seeing a lower price.

### Gaps
- The docs I opened do not state an explicit percentage for directly purchased (non-Plus) private servers or Robux paid access; the general "70% of anything they sell in Robux in their game" statement presumably applies but is not itemised.
- Roblox no longer publishes (on the pages I opened) the per-dollar breakdown of app-store fees vs platform costs vs creator share that older versions of the economics page carried.
- The "10% affiliate / 60% original creator" split for cross-sold passes was seen only via a search snippet of the docs, not in the fetched page text.
- Exact payment-processing fee percentage on Creator Store sales is not stated (a 2024 forum reply cited ~10%; unverified for 2026).

---

## 3. Engagement-based payouts: Creator Rewards (replacement for Premium Payouts / Engagement-Based Payouts)

### Takeaway
Premium/Engagement-Based Payouts ended on 24 July 2025 and were replaced by Creator Rewards: a flat 5 Robux per day for each "Active Spender" (spent $9.99+ in the last 60 days) who plays your game 10+ minutes as one of their first three games that day, plus an Audience Expansion reward of 35% of the first $100 a new or reactivated user you brought in spends in their first 60 days. I found no change to these amounts during 2026; both rewards carry a 60-day holding period, so they cannot contribute to first-month cash.

### Cited Findings
- **[CHANGED 2025]** Announced 24 June 2025; "Daily Engagement Rewards will replace Engagement Based Payouts beginning on July 24th"; 24 July 2025 update: "Creators Rewards is now live." The Creator Affiliate program "will evolve into the Audience Expansion Reward program." Roblox said "we expect creators to earn significantly more over time with Creator Rewards," "smaller experiences (outside the top 10,000) will see an even larger percentage increase in earnings," and "experiences that previously had unusually long session times may see reduced earnings." "This payout may change in the future." — [DevForum: Introducing Creator Rewards](https://devforum.roblox.com/t/introducing-creator-rewards-earn-more-by-growing-the-community/3777628)
- Daily Engagement Reward: "Creators earn 5 Robux each day if their experience is one of the first three an Active Spender plays for 10+ minutes." All creators earn automatically from 24 July 2025, no enrollment. — [Creator Hub: Creator Rewards](https://create.roblox.com/docs/creator-rewards)
- Active Spender: a user who has made Qualifying Purchases (Robux, Roblox Premium, or UGC subscriptions) totalling at least $9.99 anywhere on Roblox in the past 60 days and was not a New or Reactivated User in the past 60 days. — [Creator Hub: Creator Rewards](https://create.roblox.com/docs/creator-rewards)
- Audience Expansion Reward: "35% revenue share on the first $100 of Qualifying Purchases anywhere on the platform during the user's first 60 days." Qualifying paths: (1) user joins/rejoins via your Share Link and plays 10+ minutes the same day; (2) user arrives by the experience's direct link and it is their first session on the join/rejoin day with 10+ minutes; (3) user searches the exact experience name and it is their first session with 10+ minutes. In all cases the experience must average 100+ DAU for the 60 days after the join date. One reward per user. Reactivated = not logged in for 60 consecutive days. Users acquired through Roblox's own marketing campaigns are excluded. — [Creator Hub: Creator Rewards](https://create.roblox.com/docs/creator-rewards)
- Eligibility for Audience Expansion: ID-verified account in good standing (group: a member with revenue-configuration permission must be ID-verified); original post also lists Tipalti registration. Paid-access experiences are eligible. — [Creator Hub: Creator Rewards](https://create.roblox.com/docs/creator-rewards); [DevForum: Introducing Creator Rewards](https://devforum.roblox.com/t/introducing-creator-rewards-earn-more-by-growing-the-community/3777628)
- Rewards are paid in Earned Robux "with a 60-day holding period"; converting to fiat is subject to DevEx terms. Bots, alt-account farming and fraudulent transactions forfeit rewards; rewards may be withheld for accounts with disproportionately high chargeback rates. "Engagement Based Payouts and Creator Affiliate programs have been discontinued and replaced with Creator Rewards." — [Creator Hub: Creator Rewards](https://create.roblox.com/docs/creator-rewards)
- **[CHANGED 2026]** New referral-style bonus tied to Roblox Plus: when a player becomes a Plus subscriber inside your game via `PromptRobloxSubscriptionPurchase`, the creator gets 250 Robux per month for the subscriber's first three consecutive paid months (up to 750 Robux per new subscriber); the bonus starts once the user pays (after any trial). — [DevForum: Introducing Roblox Plus](https://devforum.roblox.com/t/introducing-roblox-plus/4567894)
- Premium was closed to new sign-ups and changes took effect 30 May 2026 (10% Robux purchase bonus ended); existing Premium members keep monthly Robux and trading/publishing privileges. — [DevForum: Introducing Roblox Plus](https://devforum.roblox.com/t/introducing-roblox-plus/4567894)

### Inferences
- 5 Robux = $0.019 at the standard rate. 1,000 qualifying Active-Spender-days per day earns 5,000 Robux/day = ~$19/day. Reaching the 30,000-Robux DevEx minimum on Daily Engagement alone takes 6,000 qualifying user-days - and those Robux are locked for 60 days.
- Audience Expansion is worth up to the Robux equivalent of $35 per referred user (35% x $100), but the 100-average-DAU-for-60-days condition and the 60-day hold make it a second-quarter income stream for a new game, not a month-one one. It rewards developers who bring their own off-platform audience (TikTok/YouTube/Discord share links).
- The Plus sign-up bonus (750 Robux = ~$2.85 per subscriber over three months) is small per unit but has no stated DAU threshold, so it is available to a brand-new game.
- The design caps reward per player-day and ignores session length, so many short-session games in a player's "first three" earn the same as one long session; this favours games with high daily return rates among spenders over long-session games.

### Gaps
- No official statement found on whether a Roblox Plus subscription counts as a "Qualifying Purchase" for Active Spender status (the docs still list "Roblox Premium").
- How the 35% Audience Expansion share is converted into Robux (which Robux/USD rate) is not stated on the pages I opened.
- The holding period (if any) on the Plus sign-up bonus is not stated.
- No official data on what share of DAU are Active Spenders; Roblox reported ~30 million average monthly unique payers vs 138 million DAU in Q3 2026 (see Question 8), which bounds it loosely.
- I found no DevForum announcement changing the 5-Robux amount in 2026, but absence of a search hit is not proof; check the Creator Rewards docs before publishing.

---

## 4. Ad monetization: Immersive Ads (image, video, portal), Rewarded Video, pre-roll, and brand integrations

### Takeaway
Ad publishing requires a 13+ creator with ID verification and 2FA and a public game averaging 2,000+ unique monthly visitors, so it is unavailable at launch; earnings are bid-based (per impression, per 15-second view, or per portal teleport) with no published rate card, and Roblox itself guided that Rewarded Video would be "up to 3%" of a game's earnings early on. Ads are served only to users 13+ in supported markets, rewarded formats are banned for under-13s, third-party rewarded-video SDKs were banned from 4 May 2026, and a no-code pre-roll format was announced at RDC 2026 as "coming soon."

### Cited Findings

**Immersive Ads**
- Formats: billboard image ads (static, non-clickable), billboard video ads up to 30 seconds (autoplay or click-to-play), and portal ads that teleport users into an advertiser's game. — [Creator Hub: Immersive ads](https://create.roblox.com/docs/production/monetization/immersive-ads)
- Publisher eligibility: public game; creator (or group owner) 13+; ID-verified account with 2FA ("This requirement is persistent"); approved Maturity and Compliance / Content Rating Questionnaire; "Your game must maintain 2,000 unique visitors per month" (recalculated monthly, bots excluded). Eligibility "does not guarantee Roblox will serve ads in your game." — [Creator Hub: Immersive ads](https://create.roblox.com/docs/production/monetization/immersive-ads)
- Earning events: image ads per impression (1+ second, 1.5% of viewport, up to 55 degree angle, 50% of pixels visible); autoplay video per impression (0.5+ second, same geometry); click-to-play video when "a user watches a video for at least 15 seconds"; portal ads "for each successful teleport." No Robux/USD rates are published. Payout "on the 25th of the following month." Ineligible users see a fallback Roblox logo. Fraudulent earnings can be deducted or reclaimed. — [Creator Hub: Immersive ads](https://create.roblox.com/docs/production/monetization/immersive-ads)

**Rewarded Video**
- Full-screen, about 6-30 seconds, user-initiated; reward granted after completion. Earnings = EPM (earnings per 1,000 impressions) x impressions; no revenue-share percentage or EPM is published. — [Creator Hub: Rewarded video ads](https://create.roblox.com/docs/production/promotion/rewarded-video-ads)
- Eligibility: creator 13+, account in good standing, 2FA and ID verified; game "public and unrestricted" with "an average of at least 2,000 unique visitors per month" and an approved questionnaire. Rules: clear opt-in button and disclosure; "Rewards must be developer products. You can't reward users with Robux"; not a randomized item; must "Not force the user to initiate the video ad as a progress gate in the game." "Join with Reward" is in closed beta, mobile only. — [Creator Hub: Rewarded video ads](https://create.roblox.com/docs/production/promotion/rewarded-video-ads)
- **[CHANGED 2025-2026]** Opened to all ads-eligible creators on 11 Nov 2025 (creator minimum age lowered to 13+ from 18+); 18 Feb 2026 update added an in-Creator-Hub earnings forecaster (Monetization > Ads) and made games with AI interaction eligible. Viewers: "ads are unavailable to users under 13, users in unsupported markets, and users where no ad is available." — [DevForum: Rewarded Video ads are now available to all ads eligible creators](https://devforum.roblox.com/t/rewarded-video-ads-are-now-available-to-all-ads-eligible-creators/4063278)
- Roblox guidance on scale (2025): "In the first few months we expect Rewarded Video to make up to 3% of your earnings as we scale" (via search snippet of the staff post). — [DevForum: More Creators Can Now Use Rewarded Video Ads](https://devforum.roblox.com/t/more-creators-can-now-use-rewarded-video-ads/3838678)
- Official health benchmarks: opt-in rate 10-20%+, frequency 2-4+ ads per viewer, impressions per DAU 0.5+; self-audit suggests a frequency cap of "at least 2-3 prompts per session." — [Creator Hub: Rewarded Video Optimization Playbook](https://create.roblox.com/docs/production/promotion/rewarded-video-optimization)
- Third-party estimate (not official, no stated methodology): average rewarded-video eCPM of $6-12 per thousand views (via search snippet). — [RoLearn trend report](https://rolearn.dev/trend-reports/roblox-monetization-trends-devex-creator-rewards)
- Developer-reported/anecdotal: a DevForum reply worked an example of about 122 Robux per 1,000 impressions (the user's own calculation, not a Roblox rate; via search snippet). — [DevForum: More Creators Can Now Use Rewarded Video Ads (replies)](https://devforum.roblox.com/t/more-creators-can-now-use-rewarded-video-ads/3838678/80?page=4)

**[CHANGED 2026] Advertising policy overhaul (posted March 2026)**
- From 4 May 2026: all brand "Advertising Integrations" must be registered in Ads Manager (ideally "no later than 5 business days prior to activation") and labelled; "By May 4, all independent rewarded video implementations must be migrated to Roblox's native Rewarded Video format"; third-party ad SDKs not permitted. Under-13: rewarded formats prohibited (including avatar items or developer products as completion rewards); all U13 ads contextual and sold directly by Roblox or creators, not programmatically; food, cosmetics, pharma and financial-services brands cannot be served to U13. — [DevForum: New Advertising Policies & Standards](https://devforum.roblox.com/t/new-advertising-policies-standards/4527365)
- Roblox will charge creators a fee on paid brand integrations per session with a qualified visit: per 1,000 visits in the first 28 days, US $1.50, Tier 1 (UK, CA, AU, NZ, Nordics) $0.75, Tier 2 (Western Europe, Japan, S. Korea) $0.20, Tier 3 $0.05; $0.10 thereafter for up to 12 months; quarterly invoices with 90-day terms. A 4 Dec 2026 update moved the start from 1 Jan 2027 to 1 March 2027. Brand-owned experiences are excluded. No small-creator exemption is stated. — [DevForum: New Advertising Policies & Standards](https://devforum.roblox.com/t/new-advertising-policies-standards/4527365); delay also reported by [GamesBeat](https://gamesbeat.com/roblox-delays-rollout-of-advertising-revenue-share-policy-to-march-2027/)

**Newer formats**
- **[CHANGED 2026]** Pre-roll (RDC 2026, "coming soon"): "short, skippable, mobile-first video ads that run while your game loads"; Roblox optimizes delivery and shares revenue; no code or integration required; "Roblox Plus subscribers won't see pre-roll ads." — [DevForum: RDC26: What We Announced](https://devforum.roblox.com/t/rdc26-what-we-announced/4865880)
- Trade press: a rewarded-video surface that runs before gameplay starts, with a Studio plug-in expected in Q4 2026 (via search snippet). — [eMarketer](https://www.emarketer.com/content/roblox-expands-rewarded-video-tools-creators-advertisers)
- Ads Manager (2 Oct 2026): ROAS reporting now includes earnings from Creator Rewards, Immersive Ads and Rewarded Video and is shown in USD; the "Earnings" campaign objective is open to games with ARPU of 6 Robux or higher in H1 2026, "nearly 30,000 games." Over 1,200 games ran Earnings campaigns; nearly two of three that reinvested up to 4% of earnings reached ROAS above 100%. Developer-reported in that post: Ink Game "were spending $250/day and getting that 277% return." — [DevForum: Ads Manager RDC Recap](https://devforum.roblox.com/t/ads-manager-rdc-recap-earnings-roas-reporting-incrementality/4909790)

### Inferences
- For a brand-new game, ads are effectively a month-two-plus channel: the 2,000-unique-monthly-visitor floor must be met first, eligibility is recalculated monthly, and Immersive Ad earnings land on the 25th of the following month before still passing through the DevEx threshold.
- Ad revenue is structurally small relative to in-game purchases: Roblox's own "up to 3% of your earnings" guidance for Rewarded Video, plus the fact that the under-13 audience (and Plus subscribers for pre-roll) is excluded from inventory, means a young-skewing game will monetize only a fraction of its DAU through ads.
- If the anecdotal 122 Robux per 1,000 impressions were representative it would equal ~$0.46 per 1,000 impressions at $0.0038 - an order of magnitude below the third-party $6-12 eCPM claim. The two unofficial figures are irreconcilable; neither should be used for forecasting. The Creator Hub forecaster is the only defensible estimate.
- Rewarded video is best designed in from day one (opt-in button, developer-product rewards, 2-3 prompts per session) so that it switches on as soon as the visitor threshold is crossed.
- Paid brand deals remain legal but from March 2027 carry a per-visit fee payable *by the creator*, with invoicing terms; a newcomer taking a small sponsorship should price that in.

### Gaps
- No official EPM/eCPM, fill-rate, or revenue-share percentage for any ad format; no official list of supported ad markets.
- Rewarded Video payout schedule and holding period are not stated on the docs page (Immersive Ads state the 25th of the following month; presumably the same but unconfirmed).
- No launch date or revenue terms for pre-roll ads; unclear whether pre-roll will require the 2,000-visitor eligibility.
- No verified, dated developer-reported earnings (USD per 1,000 DAU or per impression) for 2026 were found in the DevForum threads I opened.
- The advertising-policy post (as summarised) also mentioned global averages "around $4-$5 CPTV"; the meaning relative to the per-1,000-visit rate card is unclear and should be re-read at source before quoting.

---

## 5. Regional pricing, price optimization (managed pricing) and subscriptions: mechanics and reported uplift

### Takeaway
Regional pricing (launched for passes April 2025, developer products 1 Oct 2025) and price optimization are now bundled as "Managed pricing", on by default for new games and items; regional prices float between 30% and 100% of your default price. Roblox's reported results are +22.4% (Brazil), +44.8% (Philippines) and +13.8% (Mexico) paying users from regional pricing of passes and a median 4% earnings lift from price-optimization tests; no uplift figure is published for subscriptions.

### Cited Findings
- Managed pricing is "a unified system in Creator Hub that combines price optimization and regional pricing under a single opt-in" (Monetization > Managed Pricing). Existing regional-pricing items transition automatically; "New games and newly created items are enrolled by default"; item-level opt-out any time. Passes and developer products are covered by both; subscriptions, private servers and developer servers are regionalized automatically with no opt-in; subscriptions are not in price-optimization tests. Regional prices are bound between 30% and 100% of the default price. — [Creator Hub: Managed pricing](https://create.roblox.com/docs/en-us/production/monetization/managed-pricing)
- Price optimization mechanics: "subsets of your users see different prices for the same product"; tests run two weeks, then Creator Hub shows optimized prices, recommended percentage change and estimated long-term revenue impact; prices must be fetched dynamically (use the dynamic price check tool) (via search snippet of docs). — [Creator Hub: Price optimization](https://create.roblox.com/docs/production/monetization/price-optimization)
- **[CHANGED 2025]** April 2025 launch of regional pricing for in-experience items; Roblox reported a median earnings increase of 4% for eligible creators who ran a pricing test, with price-optimization tests then limited to experiences with 60,000 transactions in the past month (via search snippet). — [Roblox newsroom, April 2025](https://about.roblox.com/newsroom/2025/04/roblox-launches-regional-pricing-for-in-experience-items)
- **[CHANGED 2025]** Regional pricing extended to developer products on 1 Oct 2025. "Regional Pricing for Passes has led to an 22.4% increase in paying users in Brazil," 44.8% in the Philippines and 13.8% in Mexico. "regional prices will not be discounted by more than 70% of your default price" and "will never exceed the default price you set." VPN users may not receive regional prices; games with trading/gifting should use the User Price Level API. — [DevForum: Introducing Regional Pricing for Developer Products](https://devforum.roblox.com/t/introducing-regional-pricing-for-developer-products/3971235)
- Subscriptions: see Question 2 for prices and splits. "Regional Pricing is enabled by default for subscriptions sold in Robux and cannot be turned off"; it is unavailable for local-currency subscriptions. — [Creator Hub: Subscriptions](https://create.roblox.com/docs/production/monetization/subscriptions)

### Inferences
- A new game is enrolled in managed pricing by default, so the developer's listed price is the *ceiling*: players in lower-income regions may pay as little as 30% of it. Per-sale Robux will therefore be lower than the sticker price implies outside high-income markets; revenue models should use a blended realised price, not the default.
- Reported uplifts are in *paying users*, not revenue; with prices cut by up to 70%, revenue uplift is necessarily smaller than the payer uplift. The only revenue-type number Roblox gives is the median +4% from price tests.
- Price-optimization tests require volume (the 2025 threshold was 60,000 transactions/month), so they are not available to a first-month game; regional pricing is.
- Hard-coded prices in UI break both features and the Roblox Plus discount display; fetching prices via MarketplaceService is a day-one implementation requirement.

### Gaps
- Current (late-2026) transaction threshold for price-optimization eligibility is not stated on the managed-pricing page; the 60,000 figure is from April 2025.
- No published uplift data for regional pricing of developer products, for managed pricing as a bundle, or for subscriptions (Robux or local currency).
- No official data on subscription attach rates or churn in Roblox games.

---

## 6. Robux purchase prices for players, and typical price points for passes and developer products

### Takeaway
Players pay roughly $0.0125 per Robux at base app-store rates ($4.99 = 400, $9.99 = 800) and as little as about $0.010 with the "up to 25% more Robux" web/desktop/gift-card bonus, so a 100-Robux pass costs the player about $1.00-$1.25. There is no official benchmark of price points in successful games; community guidance (anecdotal) clusters around 10-20 Robux consumables, a ~250-500 Robux core pass and occasional 750-5,000 Robux premium passes.

### Cited Findings
- Third-party price table (published 20 Aug 2026, updated 17 Oct 2026): $0.99 = 80 Robux; $4.99 = 400; $9.99 = 800; $19.99 = 1,700; $49.99 = 4,500; $99.99 = 10,000; $199.99 = 22,500. The store advertises "Enjoy up to 25% more Robux" on select offers; the Premium 10% purchase bonus was removed from 30 May 2026; Roblox Plus is $4.99/month. — [timesaver.gg](https://timesaver.gg/blog/robux-to-usd)
- Since late November 2024 Roblox gives "up to +25% more Robux for any customer that purchases Robux through the web, computer, or with gift cards" versus app-store purchases, described on the DevForum as a "long-term change." — [TechCrunch, 26 Nov 2024](https://techcrunch.com/2024/11/26/roblox-starts-offering-25-more-game-currency-for-web-purchases)
- Roblox referred to this as "In December, we adjusted Robux pricing to increase your relative revenue share." — [DevForum: Introducing Creator Rewards](https://devforum.roblox.com/t/introducing-creator-rewards-earn-more-by-growing-the-community/3777628)
- Wallet holders can buy Robux at $0.0038 each plus tax (10,000 Robux = $38), limited to "30,000 Robux per month at launch"; these Robux are not DevEx-eligible. — [Creator Hub: Roblox Wallet](https://create.roblox.com/docs/production/monetization/wallet)
- Roblox Plus subscribers see in-game and avatar item prices discounted 10% (20% from month three), funded by Roblox. — [DevForum: Introducing Roblox Plus](https://devforum.roblox.com/t/introducing-roblox-plus/4567894)
- Official price floors/menus: Robux subscriptions minimum 49 Robux; local-currency subscriptions $2.99/$4.99/$7.99/$9.99/$14.99. — [Creator Hub: Subscriptions](https://create.roblox.com/docs/production/monetization/subscriptions)
- Developer-reported/anecdotal (DevForum replies surfaced via search snippets; exact thread attribution not verified): one creator's study found "the most profitable price points were approximately 250 Robux, 750 Robux, and 5000 Robux"; another advised developer products at "10 to 20" Robux with a single pass around 499 Robux. — [DevForum: What is a good price threshold for game passes?](https://devforum.roblox.com/t/what-is-a-good-price-threshold-for-game-passes/3598052); [DevForum: Need advice pricing gamepasses and developer products](https://devforum.roblox.com/t/need-advice-pricing-gamepasses-and-developer-products-for-my-merge-tycoon/4741116)

### Inferences
- Conversion table for design work (player cost at 80-100 Robux per $1; developer take at 70% x $0.0038):

| Item price (Robux) | Player pays (approx.) | Developer keeps |
|---|---|---|
| 25 | $0.25-$0.31 | $0.07 |
| 99 | $0.99-$1.24 | $0.26 |
| 249 | $2.49-$3.11 | $0.66 |
| 499 | $4.99-$6.24 | $1.33 |
| 999 | $9.99-$12.49 | $2.66 |

- At these economics the 30,000-Robux minimum equals about 430 sales of a 99-Robux item or about 86 sales of a 499-Robux pass.
- The smallest Robux pack ($0.99 = 80 Robux, $4.99 = 400) frames what impulse buyers have on hand; price points just under those balances (e.g. below 80 or below 400) avoid forcing a top-up. This is reasoning, not a sourced finding.

### Gaps
- Sources conflict on web pack sizes: the timesaver.gg table labels 400/800 as web/desktop prices, while other 2026 guides (seen only via search snippets; one returned HTTP 403) list 500/1,000 Robux for $4.99/$9.99 on web and 400/800 on mobile. I could not open Roblox's own purchase page (login-gated). The 80-100 Robux per $1 range covers both readings.
- No official or reputable trade-press dataset of actual pass/developer-product price distributions, payer conversion rates or ARPPU in top Roblox games was found; DevForum advice is anecdotal and some of it predates 2025.
- Roblox Plus optional monthly Robux add-on package prices were not found.

---

## 7. Other cash routes relevant to a newcomer (grants, affiliate, commerce, brand deals, Creator Store, UGC, selling a game)

### Takeaway
There is no cash grant for newcomers: Jumpstart (rolling applications) is in-kind support, the Incubator is a competitive six-month program, and the Creator Affiliate program was folded into Creator Rewards in July 2025. The only routes that pay in real currency without the DevEx threshold are the Creator Store (USD via Stripe, monthly, 30-day escrow), paid access in local currency, physical-goods commerce via Shopify, off-platform brand deals, and privately selling a game (transfer is supported only to a group); UGC item sales became markedly less attractive in 2026.

### Cited Findings
- Jumpstart: "Rolling applications... Apply anytime"; "Jumpstart support is primarily in-kind" (guidance, "Robux-based operational support, and visibility tools"), explicitly not cash funding or a salary; open to off-platform studios, new Roblox creators and small teams "as long as at least one team member is 18+"; prior Roblox experience not required; priority genres RPG, strategy, shooter. — [Creator Hub: Roblox Jumpstart](https://create.roblox.com/docs/creator-programs/jumpstart)
- Incubator: six-month, milestone-based program for experienced teams; first cohort 26 teams; next cohort targeted kickoff 11 Jan 2027; must be 18+ (via search snippet). — [Creator Hub: Roblox Incubator](https://create.roblox.com/docs/creator-programs/incubator); announcement: [Roblox newsroom, March 2026](https://about.roblox.com/newsroom/2026/03/roblox-announces-incubator-jumpstart-creator-programs)
- "so far over 8,000 creators have applied" to Incubator and Jumpstart (as of 30 Apr 2026). — [Roblox newsroom, 30 Apr 2026](https://about.roblox.com/newsroom/2026/04/roblox-fuels-high-fidelity-games-over-18-players-increases-qualifying-devex-rate-42)
- Creator Affiliate: discontinued and replaced by Audience Expansion Rewards (see Question 3). — [Creator Hub: Creator Rewards](https://create.roblox.com/docs/creator-rewards)
- Roblox Plus sign-up bonus: 250 Robux/month for up to three months per subscriber converted in your game. — [DevForum: Introducing Roblox Plus](https://devforum.roblox.com/t/introducing-roblox-plus/4567894)
- Creator Store: sell models ($2.99-$49.99) and plugins ($4.99-$249.99) for USD, "100% of net proceeds", Stripe payouts monthly on the first after a 30-day escrow; individual accounts only; account at least 2 days old with age check or government ID and 2-step verification. — [Creator Hub: Sell on the Creator Store](https://create.roblox.com/docs/production/sell-on-creator-store)
- UGC/avatar items: 30% base creator share, 80-Robux upload fee, publishing advance, 30-day escrow, ID verification, and (since 2026) an active Plus or Premium subscription to keep items on sale. — [Creator Hub: Marketplace fees and commissions](https://create.roblox.com/docs/en-us/marketplace/marketplace-fees-and-commissions); [DevForum: Unifying 2D and 3D Avatar Item Publishing](https://devforum.roblox.com/t/building-stronger-protections-and-a-more-consistent-marketplace-unifying-2d-and-3d-avatar-item-publishing/4722717)
- Commerce (physical goods): commerce APIs and Shopify integration announced May 2025, starting with U.S. users 13+ (via search snippet). Eligible creators must complete a Commerce Eligibility form and submit Business Information; checkout runs through Shopify; digital products and gift cards from a Shopify catalog cannot be sold on Roblox (via search snippet). — [Roblox newsroom, May 2025](https://about.roblox.com/newsroom/2025/05/roblox-launches-shopify-integration-amp-licensing-program); [Creator Hub: Commerce products](https://create.roblox.com/docs/production/monetization/commerce-products); [Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/social-commerce/roblox/requirements-considerations)
- Brand deals: permitted but must be registered and labelled since 4 May 2026, and Roblox will bill creators per qualified visit from 1 March 2027 (see Question 4). — [DevForum: New Advertising Policies & Standards](https://devforum.roblox.com/t/new-advertising-policies-standards/4527365)
- Roblox's 10-Q lists the ways creators earn Robux: "monetizing their developed games, IP licensing, creating and selling avatar items, or creating and selling Roblox Studio plugins." — [Roblox Form 10-Q, Q3 2026](https://www.sec.gov/Archives/edgar/data/0001315098/000162828026068253/rblx-20260930.htm)
- Selling a game outright: official game ownership transfer moves an experience only to a group you have publish access to; requests expire after 7 days; a transferred experience cannot be transferred again for 30 days; experience ID, place ID and URL are kept (via search snippet). — [Creator Hub: Game ownership transfer](https://create.roblox.com/docs/projects/game-ownership-transfer)
- Law-firm guide (third-party): user-to-group transfer launched December 2024 and group-to-group transfer December 2025; sales are done by private agreement, typically "sign agreement, fund escrow, initiate experience transfer, release funds on confirmation of transfer," or by selling the company that owns the game (via search snippet). — [HCR Law: Buying or selling a Roblox game](https://www.hcrlaw.com/news-and-insights/buying-or-selling-a-roblox-game/)

### Inferences
- For "money in month one", none of these beats passes/developer products on speed: Creator Store's 30-day escrow plus first-of-month payout means a sale on day 1 pays out no earlier than roughly day 31-61; paid access is 60+ days; Jumpstart/Incubator are not cash.
- Creator Store is nonetheless the only channel where a solo newcomer keeps close to 100% in real USD with no 30,000-Robux gate, so reusable systems/plugins built while making games are a sensible parallel income line.
- A private sale of a small game to a group/studio is the one route that can produce a lump sum of real money quickly, since payment happens off-platform; it depends entirely on finding a buyer and carries counterparty risk. Roblox's docs describe the transfer mechanics only and do not address the commercial terms.
- UGC is now a poor newcomer route: 30% share, upload fees, 30-day escrow and a mandatory $4.99/month subscription.

### Gaps
- I found no Roblox "Creator Fund" or cash grant program in 2026 sources; the specific Robux amounts in Jumpstart's "Robux-based operational support" are not published.
- Commerce revenue split / fees for physical-goods sales were not found in official results, nor whether eligibility has opened beyond the U.S.
- No official Roblox policy statement on selling experiences for cash was opened directly; whether Terms of Use restrict off-platform sale of an experience should be checked at source.
- Typical sale-price multiples for small Roblox games (private market) were not researched.

---

## 8. Official statistics on the creator earnings distribution

### Takeaway
Roblox paid creators over $1.5 billion through DevEx in calendar 2025 (2024: $923 million), about $1.7 billion in the twelve months to June 2026, and $1.189 billion in developer exchange fees in the first nine months of 2026; but the distribution is extremely top-heavy: of "millions" of monetizing creators only about 42,000 cashed out in the year to June 2026, the median of those received about $1,500, while the top 10 averaged $65.7 million. Roblox does not publish 2025-2026 counts of creators above $10K/$100K/$1M or the share earning nothing.

### Cited Findings
- "In 2025, Roblox creators earned over $1.5 billion, surpassing 2024's total of $923 million." "over 42,000 are part of our DevEx program" with "the median creator receiving approximately $1,500 USD" during the 12 months ended 30 June 2026. 83% of surveyed creators are individuals rather than established studios. U.S. creators generated $752 million GDP impact in 2025 (+69%). Published 3 Sept 2026. — [Roblox newsroom: Global impact of creation on Roblox](https://about.roblox.com/newsroom/2026/09/global-impact-of-creation-on-roblox)
- "In 2025, Roblox creators earned over $1.5 billion through DevEx." — [Roblox newsroom, 30 Apr 2026](https://about.roblox.com/newsroom/2026/04/roblox-fuels-high-fidelity-games-over-18-players-increases-qualifying-devex-rate-42)
- "creators have earned approximately $1.7 billion through DevEx, up about 50% since last year" (last twelve months ended June 2026). — [DevForum: RDC26: What We Announced](https://devforum.roblox.com/t/rdc26-what-we-announced/4865880)
- RDC 2026 figures as reported by trade press for the 12 months ending 30 June 2026: top 10 creators averaged $65.7 million; top 100 averaged $10.8 million; top 1,000 averaged $1.4 million; median about $1,500 across more than 42,000 DevEx participants; cumulative DevEx payouts since 2013 exceed $5 billion. — [Dexerto, 13 Sept 2026](https://www.dexerto.com/roblox/robloxs-top-creators-average-65-7-million-a-year-but-most-make-far-less-3408675/)
- Creator Hub (current page, footnoted with Q3 2026 DAU of 138 million): "In 2025, our top 1,000 creators earned an average of $1.3 million, and this is growing 50% YoY"; "Of the millions of creators monetizing on Roblox, over 35,000 are part of our DevEx program... with the median creator receiving $1,550 USD during the twelve months ended December 31, 2025." Case studies on the page: one creator "scaled to one million active users and generates around $45,000 per month." — [Creator Hub: Turn your creativity into income](https://create.roblox.com/docs/en-us/monetize)
- Prior-year comparison (Sept 2025 report): over $1 billion earned March 2024-March 2025 (+31%); 2024 averages: top 10 $33.9 million, top 100 $6 million, top 1,000 $820,000; median DevEx creator "$1,575 USD during the 12 months ended December 31, 2024"; "more than 24,500 are part of our DevEx Program." — [Roblox newsroom: Annual Economic Impact Report, Sept 2025](https://about.roblox.com/newsroom/2025/09/roblox-annual-economic-impact-report)
- SEC filing: developer exchange fees were $403 million in Q3 2026 (Q3 2025: $428 million) and $1,189 million for the nine months ended 30 Sept 2026 (2025: $1,026 million); developer exchange liability $444 million at 30 Sept 2026. — [Roblox Form 10-Q, Q3 2026](https://www.sec.gov/Archives/edgar/data/0001315098/000162828026068253/rblx-20260930.htm)
- Q3 2026 context (trade press summary of results): bookings $1.697 billion (-12% YoY), revenue $1.572 billion (+16%), DAU 138 million (-9% YoY), average monthly unique payers 30 million (-16%). — [gaming.net](https://gaming.net/roblox-q3-revenue-rises-16-as-bookings-fall-12-to-1-7-billion)

### Inferences
- Median outcomes are flat while the top grows: the median DevEx participant received $1,575 (2024), $1,550 (2025) and ~$1,500 (LTM June 2026) even as the participant count rose from 24,500 to 35,000+ to 42,000+ and top-10 averages roughly doubled. More creators are crossing the cash-out line, but the typical one still earns about $125/month.
- The median figure is conditional on having cashed out at least once. With "millions" of monetizing creators and ~42,000 DevEx participants, at most a low-single-digit percentage of monetizing creators (about 2% if "millions" means 2 million; less if more) reach a DevEx payout in a year. The large majority earn below the $114 threshold or nothing.
- Concentration: top 10 x $65.7M = ~$657M and top 100 x $10.8M = ~$1.08B, i.e. the top 100 accounts took roughly 64% and the top 1,000 (~$1.4B) roughly 82% of the ~$1.7B paid in the year to June 2026, leaving ~$0.3B for the other ~41,000 participants (mean on the order of $7,000, median $1,500).
- Developer exchange fees were roughly 24% of bookings in Q3 2026 ($403M / $1,697M), consistent with the ~21-27 cents-per-dollar effective take computed in Question 2 once Creator Rewards and the 18+ rate are included.
- Platform headwind for late 2026: bookings, DAU and payers were all down year-on-year in Q3 2026 and DevEx fees fell 6% YoY in the quarter; a newcomer is entering a pool that grew strongly in H1 2026 but contracted in Q3.

### Gaps
- Number of creators earning over $10K, $100K and $1M for 2025 or 2026: not found in any official source I opened. A secondary report (via search snippet) said "more than 100 developers" earned over $1 million; unverified and undated.
- Share of creators (or of published games) earning nothing: not published by Roblox.
- Full-year 2026 payouts are not yet available; the latest official cumulative figure is $1.189 billion in developer exchange fees for January-September 2026 (accounting basis, not identical to cash DevEx payouts).
- The RDC top-10/100/1,000 figures were read from trade press reporting Roblox's presentation, not from a Roblox-hosted page.
- The RDC DevForum footnote for the $1.7 billion figure rendered as "LTM ended June 20, 2026" in my fetch (probably June 30); confirm the exact period at source.
