# Story files

One file per story: `src/content/stories/<slug>.md`. The slug is the address said at the end of the video
(`thesilonews.com/<slug>`), so keep it short: lowercase words joined by hyphens, 24 characters at most. The file name
must match the slug. The build checks every field below and stops with the file name and field if one is wrong.

```yaml
---
slug: lead-lines
title: Kimball's lead service lines          # no period at the end
place: kimball                               # kimball, cheyenne, panhandle or wyoming (the home page filter)
placeName: Kimball, Neb.                     # how the place is written on the page
date: 2026-11-20                             # the day the video was posted, YYYY-MM-DD
summary: >-
  One short paragraph: what the video is about and what the sources below show.
still: /stills/lead-lines.jpg                # put the image in static/stills/
stillAlt: What the still shows, for someone who can't see it
stillCredit: Where the image comes from      # optional
video:                                       # leave out until the video is posted
  youtube: abcdefghijk                       # the 11-character id from the YouTube link, never a guess
  instagram: https://www.instagram.com/reel/...
  tiktok: https://www.tiktok.com/@.../video/...
  facebook: https://www.facebook.com/reel/...
  aspect: "9:16"                             # or "16:9"
sources:                                     # in the order the video says things
  - claim: The words as said in the video
    at: "0:12"                               # time in the posted video; only once there is a video
    note: Optional, when the claim alone would mislead
    records:
      - title: Kimball City Council minutes, lead service line inventory
        url: https://...                     # straight to the record, never a search page or front page
        date: Nov. 3, 2026
      - title: A record with no stable link
        locator: Where to find it, step by step
oldPaths: []                                 # old addresses that should redirect here, like /stories/old-slug
corrections:                                 # shown at the foot of the page
  - date: 2026-11-22
    text: What changed and why
draft: true                                  # kept out of the live site until removed
---

Optional article text in Markdown, for a story told in writing.
```

Never invent a video id, a timestamp or a source. A story without a video shows as an article with its sources.

Check a change with `bun run verify` (types, tests, the AI-tells lint, the build, and the build check). See drafts in
the browser with `bun run dev`, or build them for review with `VITE_SILO_DRAFTS=1 bun run build`.
