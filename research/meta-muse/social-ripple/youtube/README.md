# Social Ripple → YouTube

Our own link to the channel, built on Google's official YouTube APIs. No third-party service sits in between.

## What it does
| Job | How |
|---|---|
| Upload a batch | Each Short goes up as a **private** video with its title, description, tags, category (Education), "not made for kids" and a **scheduled publish time**. YouTube makes it public at that time. |
| Cover | The thumb file is set as the cover once YouTube has processed the video. If YouTube refuses, pick the frame at 0:00 in the app. |
| The question | Within about 15 minutes of a Short going public, the question from the upload kit is posted as a comment from the channel. |
| Numbers (optional) | Once a day: views, average viewed, shares, engaged views and the share still watching at 0:03, 0:06, 0:12 and the end, written to `stats/latest.md`. |

## What it cannot do
- **Pin the comment.** YouTube's API has no pin. Open the Short and pin the question the tool posted: one tap.
- **Reply to viewers.** That stays yours.
- **Studio's "stayed to watch" figure.** The API gives "engaged views" and "views"; their ratio is our stand-in and may not match Studio exactly. Analytics figures also arrive about two days late.
- Edit or delete anything already on the channel. The tool has no such command.

## How a batch goes out
1. Claude writes a queue file in `queue/` (titles, descriptions, times) and pushes it to the working branch.
2. You look at the times in the pull request and **merge it. The merge is the approval**: nothing is uploaded from any branch except `main`.
3. The "YouTube publish" workflow uploads the new items as private, scheduled videos. They appear in YouTube Studio straight away, where you can still change or cancel them before their time.
4. `published.json` records what was uploaded, so nothing goes up twice. A video whose exact title is already on the channel is skipped too.

An item whose publish time has already passed when the merge happens is not uploaded; it needs a new time.

## One-time setup (about 15 minutes, all in a browser)
Google and GitHub rename these screens from time to time; the names below may differ slightly.

**1. A Google Cloud project.** At https://console.cloud.google.com, signed in with the Google account that owns the channel: create a project (any name), then under *APIs & Services → Library* enable **YouTube Data API v3** and **YouTube Analytics API**.

**2. The consent screen.** Under *APIs & Services → OAuth consent screen* (also called *Google Auth Platform*): user type **External**, an app name, your email. Then under *Audience* press **Publish app** so its status is "In production". Left in "Testing", Google ends the sign-in after 7 days.

**3. A client.** Under *Credentials* (or *Clients*): *Create OAuth client ID*, type **Web application**, and add this *Authorized redirect URI*: `https://developers.google.com/oauthplayground`. Keep the **Client ID** and **Client secret** it shows.

**4. The sign-in (refresh token).** At https://developers.google.com/oauthplayground:
- Press the gear, tick **Use your own OAuth credentials**, paste the Client ID and Client secret.
- In "Input your own scopes" paste this line, then press **Authorize APIs**:
  `https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.force-ssl https://www.googleapis.com/auth/yt-analytics.readonly`
- Choose the Social Ripple channel. Google warns that the app is unverified (it is yours): *Advanced → Go to …*, then allow.
- Press **Exchange authorization code for tokens** and keep the **Refresh token**.

**5. Save the three values in GitHub.** In the repository: *Settings → Secrets and variables → Actions → New repository secret*, three times:
`YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_REFRESH_TOKEN`.
Never paste these into a chat, a file or a commit. GitHub hides them from everyone, including Claude.

**6. Merge the pull request** that holds this folder, so the workflows exist on `main`.

**7. Test.** In the repository's *Actions* tab, run **YouTube tick** once by hand. With an empty queue it should finish green and say "no question is due".

### Numbers are off until you choose
This repository is **public**, so anything committed here can be read by anyone, including the channel's retention figures. The daily numbers run only if you add a repository *variable* `YT_PUBLIC_STATS` with the value `true` (*Settings → Secrets and variables → Actions → Variables*). Leave it unset to keep sending screenshots instead, or make the repository private first.

### What the sign-in allows
`youtube.upload` uploads videos; `youtube.force-ssl` is the scope YouTube requires for posting a comment and lets its holder manage the channel's videos and comments; `yt-analytics.readonly` reads the numbers. To drop the broad one, leave `youtube.force-ssl` out in step 4 and replace it with `https://www.googleapis.com/auth/youtube.readonly`: uploads and numbers still work, and you post the question yourself.
To cut the link at any time: https://myaccount.google.com/permissions → remove the app.

## Files
- `yt.py`: the tool (`plan`, `upload`, `comments`, `stats`, `whoami`). Python standard library only.
- `queue/`: batches waiting to go out. `examples/` holds a sample that is never uploaded.
- `published.json`: what the tool uploaded (written by the workflow).
- `../../../../.github/workflows/youtube-publish.yml`, `youtube-tick.yml`: when it runs.

Check a queue file without touching YouTube: `python3 yt.py plan queue/<file>.json`.

## Tested so far
The tool was run end to end against a local stand-in for YouTube (upload with an interrupted transfer that resumed, cover, duplicate guards, the question, the numbers report). It has **not yet run against the real YouTube API**; the first real batch is the live test, and it goes up private.
