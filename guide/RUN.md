# Run procedure (scheduled task, once a day at 09:34 Baghdad)

Goal: keep the next 7 days filled, **one post every day** at **21:00 Asia/Baghdad** (Metricool paid plan, no monthly cap). Instagram + Facebook + **TikTok** (TikTok connected 5 Dec 2026; same plan, but ONLY REELS (videos) go to TikTok: owner 8 Dec 2026, no carousels and no single-image posts on TikTok; stories do not).
Each run creates **at most one slot post (with its two stories) plus at most one extra post** (see Extra posts). Do not edit or delete anything else in Metricool.

## 1. Setup
- Attach `hassaanalalosy-ctrl/creativia-content` with push access (add_repo) and `git clone --depth 1` it to `/home/claude/creativia-content`.
- Read `guide/CONTENT_GUIDE.md`, `guide/REELS.md`, `log/posted.md` and `log/schedule.json`.
- Load the Metricool tools with ToolSearch (query "metricool"). Brand/blog id: **7656023**, timezone Asia/Baghdad.

## 2. Pick the slot (or stop)
- Slot days: every day.
- Starting from tomorrow (Baghdad date), walk forward up to 7 days and take the first date that is not already a key in `log/schedule.json`.
- If there is no such slot, stop: reply in one Arabic line "الجدول مكتمل لحد <last filled date>، ما أكو شي جديد اليوم" and end the run without changes.
- **Reel days (owner, 25 Nov 2026: 22 reels + 8 posts a month):** the slot is a POST day only if its day-of-month is 4, 8, 12, 16, 20, 24, 28, 30 or 31; **every other day is a reel day**: follow section 3R instead of 3, and in section 4 use the reel settings.

### 2b. Missing stories of ready reels (do this FIRST in every run, before looking for an empty slot)
Some slots of the next 4 days already have a scheduled reel but no stories (`posts/<id>/stories-rendered.json` is missing). In each run take the TWO earliest such slots and make their stories: write `stories.json` (section 3S), push without `[skip ci]`, wait for `stories-rendered.json`, check both images, and schedule both (fact 13:00, alert 21:15 on the slot date, section 4). This counts as neither the slot post nor the extra post, so continue afterwards with the normal slot, or, if there is no empty slot in the next 7 days, end the run and say which stories were made.

## 3. Make the post
- Research and choose a topic exactly as the content guide says (web search + page fetches; verify facts in 2 sources).
- Write `posts/<id>/spec.json` (id = `<slot date>-<short-slug>`), following the guide's structure, voice and credit rules. Default 6 to 7 slides.
- Commit "Post spec: <slug>" and push to main. The GitHub Action "Render slides" renders it.
- Poll every 15 seconds (`git fetch origin main`) for up to 8 minutes until `posts/<id>/rendered.json` or `posts/<id>/render-error.json` exists on origin/main, then `git reset --hard origin/main`.
- If render-error.json appears (usually a bad image URL): replace the failing image URL in the spec with another credited image of the same work, delete render-error.json, push again and wait again. Give up after 2 attempts: delete the post folder, push, and reply with the error.
- Open every rendered slide image with the Read tool and check it: text not cut off, no overlapping elements, images loaded, numbers in English digits, credits present. If something is wrong, fix the spec and re-render (delete rendered.json, push).

## 3R. Make a reel (reel days only) — exactly like the GTA cover reel
Reference: `posts/2026-11-23-gta-cover-grid-story/` (reel.json + scenes.js). Follow `guide/REELS.md` "Engine 6 — DIRECTED", "How a reel is made" and both owner rules (final problem-only review, no underlines).
- Topic as REELS.md says (3 candidates scored; a real story with a twist). Fetch real images with `posts/<id>/images.json` + the "fetch-images" workflow; pictures keep their own ratio, never cropped.
- Write `posts/<id>/reel.json` with `"engine": 6`, an `images` map, `"scenesFile": "scenes.js"`, music from the library, `"voice": true` and a `say` line per scene; then write `posts/<id>/scenes.js` beat by beat from your storyboard (zooms into details, full-bleed environments, drawn marks, diagrams, transitions from the content). Also `posts/<id>/stories.json` (section 3S).
- Before the full render: stills of every beat (`FRAMES=…` locally with local images, or the `preview` workflow). Review them as art director + motion designer; fix empty space, cropped pictures, text collisions, text under the badge or the right buttons, weak transitions.
- Run the text lint locally (`LINT=1 node engine/reel6.js <id>`, see REELS.md) and fix until it reports 0 issues.
- Commit "Reel spec: <slug>" and push; the Action renders `reel.mp4`, `reel-cover.jpg` and the stories. Poll every 30 seconds for up to 45 minutes for `reel-rendered.json` / `render-error.json`, then `git reset --hard origin/main`.
- FINAL PROBLEM-ONLY REVIEW (mandatory): frame-diff check (no isolated jumps except counters, no frozen frames — replace hard cuts with quick cross-dissolves/whips), 10+ frames opened with Read, audio stream present, text order matches the voice. Fix → re-render (delete reel-rendered.json) → check again. Schedule only when clean.

## 3S. Stories (every slot day)
Write `posts/<id>/stories.json` together with the post spec:
```json
{"mode": "dark",
 "alert": {"title": "the post's hook in under 60 characters"},
 "fact": {"tag": "معلومة سريعة", "icon": "؟", "title": "a surprising creative fact, under 40 characters", "lines": 2, "body": "1 to 2 short sentences explaining it", "image": "optional credited image URL", "credit": "optional"}}
```
- The fact is a DIFFERENT short fact from our creative fields (not the day's post), verified in 2 sources, not already in `log/posted.md` (log it there too). `lines` = number of lines the title takes (1 or 2).
- `mode`: same as the post.
- The Action renders `story-alert.png` (with the post cover) and `story-fact.png`. Open both with Read and check them.

## Overlap rule (owner: very important)
Nothing may sit on top of anything else in any slide, reel frame or story: no text over text, no Kreti over text, cards or images, no element over the handle or the badge, nothing cut off. Check every image/frame you open for this. If anything overlaps, shorten the text or fix the spec and re-render BEFORE scheduling. Story alert titles must be under 60 characters; fact titles under 40.

## 4. Put it in Metricool
Call createScheduledPost with blogId 7656023, date `<slot>T21:00:00+03:00`, and info:
- `media`: raw URLs pinned to the commit that holds the rendered files (`sha=$(git log -1 --format=%H -- posts/<id>)`): `https://raw.githubusercontent.com/hassaanalalosy-ctrl/creativia-content/<sha>/posts/<id>/slides/NN.png` in order. Never use `main` in these URLs (it is cached and can serve an old version).
- `providers`: `[{"network":"instagram"},{"network":"facebook"}]` — the same post goes to both.
- `instagramData`: `{"type":"POST"}`; `facebookData`: `{"type":"POST"}`
- `text`: the caption; `publicationDate`: `{"dateTime":"<slot>T21:00:00","timezone":"Asia/Baghdad"}`
- **Reels:** `media` = the pinned URL of `posts/<id>/reel.mp4`, `videoThumbnailUrl` = the pinned URL of `posts/<id>/reel-cover.jpg`, `instagramData` = `{"type":"REEL","showReelOnFeed":true,"isAiGenerated":true}` (owner, 5 Dec 2026: AI label ON for every reel on every platform — the voice is AI-generated) (music is already inside the video; never send audioConfiguration), `facebookData` = `{"type":"REEL","title":"<reel title>"}`.
- **Stories (two more createScheduledPost calls, same slot date):**
  - Quick fact at `<slot>T13:00:00+03:00`: `media` = pinned URL of `story-fact.png`, `providers` = instagram + facebook, `instagramData` = `{"type":"STORY"}`, `facebookData` = `{"type":"STORY"}`, no `text`, `"draft": false, "autoPublish": true`.
  - New-post alert at `<slot>T21:15:00+03:00`: same, with `story-alert.png`.
  - If the slot date is today and 13:00 has passed, skip the fact story for that day.
- **Publish directly (owner approved, no review): `"draft": false, "autoPublish": true`.** The post goes live on its own at the scheduled time.
- **TikTok (owner, 5 Dec 2026; videos only since 8 Dec 2026): one MORE createScheduledPost for every REEL (never for carousel or single-image posts), same date and time, TikTok only** (a separate post, so the Instagram/Facebook post is never touched): `providers` = `[{"network":"tiktok"}]`, same `text` (caption) with ` #fyp` added at the end, `tiktokData` = `{"title":"<the hook line, max 90 chars>","privacyOption":"PUBLIC_TO_EVERYONE","disableComment":false,"disableDuet":false,"disableStitch":false,"commercialContentThirdParty":false,"commercialContentOwnBrand":false,"autoAddMusic":false,"isAigc":true}` (AI label ON for videos, owner 5 Dec 2026; the title is REQUIRED or Metricool refuses).
  - Reel: same pinned `reel.mp4` and `videoThumbnailUrl` (`reel-cover.jpg`).
  - Carousel/single: NOT on TikTok (owner, 8 Dec 2026). Skip the TikTok copy entirely.
  - No TikTok for stories. The extra-post weekly limit counts the pair (Instagram/Facebook + TikTok) as one post.

### Replacing images of an existing post
GitHub's raw links on `main` are cached for a few minutes, so after a re-render never reuse the `main` URL. Use the commit that holds the new image: `git log -1 --format=%H -- posts/<id>/slides/NN.png`, then `https://raw.githubusercontent.com/hassaanalalosy-ctrl/creativia-content/<that sha>/posts/<id>/slides/NN.png`. Download it once and compare it with the local file before sending it to Metricool.

## 5. Record and clean up
- Add `"<slot>": "<id>"` to `log/schedule.json` and a line to `log/posted.md`: `- <slot> · <category> · <Arabic one-line topic> · <id>`.
- Delete `posts/*/slides` folders of posts whose slot date is more than 30 days ago (Metricool keeps its own copy).
- Commit "Schedule <id>" and push.

## 6. Reply (this is what the owner sees in the notification)
Two or three lines in Arabic: the slot date, the topic, number of slides (or "ريل" and its length, music and whether it has voice), that the two stories are scheduled, and the Metricool planner link of the main post.

## Extra posts (breaking news, at most 3 per week)
After the slot is handled, if a truly major creative story broke in the last 48 hours (major award results, a huge launch, a landmark opening) and fewer than 3 extra posts exist in the last 7 days of `log/schedule.json` (keys ending in `-extra`), make ONE extra post: usually a `single` or short story carousel, scheduled today at 15:00 (or tomorrow 15:00 if that time has passed). Log it with key `<date>-extra`. Skip if nothing is clearly big.

Owner, 24 Dec 2026: the ten ready reels (formerly extra reels at 15:00) are the normal 21:00 slots of 28 Dec 2026 to 6 Jan 2027, already scheduled on Instagram, Facebook and TikTok. These days stay reels even if the day number is a POST day. Ready reels for 7, 9, 10 and 11 Jan 2027 are scheduled too (8 Jan stays an empty POST day for you to fill). Never make another slot post for them. The folder name of a post may carry another date: the key in `log/schedule.json` is the real slot date.

## Trend hunting (every run, before choosing the topic)
Spend a few searches on what is trending RIGHT NOW on social media in our fields (creative, marketing, design, art, tech, games): trending posts and hashtags, viral campaigns, big launches, Reddit popular, X trends, news sites' "most read". If something is clearly big and fresh (last 48 h), it beats the planned topic: make it the slot post (reel or carousel) or the extra post. Strong news and trends > evergreen topics.

## Weekly review
The weekly analytics task writes `log/insights.md`. Read it before choosing topics and formats, and follow its "Do more / Do less" lines.
