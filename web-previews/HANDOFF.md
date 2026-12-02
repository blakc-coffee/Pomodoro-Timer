# Web previews: handoff for the next agent

Read this before doing anything. It explains what this folder is, the rules the user expects, and where each project stands.

## What this is

The user builds speculative website previews for local cafes and restaurants in Madurai, then pitches them to the owners. Each preview is a standalone static site (one `index.html` plus an `img/` folder, no build step) made from the business's own Google Maps photos and menu.

Earlier previews (Asian Diner, Blind Chemistry, House of Paneer, Mufa Resto Cafe, Noshta Cafe) live in the user's private GitHub repo `blakc-coffee/website-previews`, one folder per client at `<client>/site/index.html`. Use the same layout here.

```
web-previews/
  HANDOFF.md          this file
  _tools/             scripts used to crop photos and record the videos
  irish-cafe/         finished, waiting on the owner's details
    site/             index.html + img/
    deliverables/     screenshot, phone video, desktop video, pitch email
    reference/        the user's Google Maps screenshots (photos + menu)
  lara-coffee/        not started, waiting on menu photos
    reference/        14 Google Maps screenshots of Lara Coffee and Creamery
```

## How the user works

- They send screenshots and say "wait". **Do not start building until they say "start".** Acknowledge, summarise what you can see in the photos, then wait.
- Load the `frontend-design` skill before designing. The user has also asked about the **Impeccable** design CLI/skill. If it is installed on this machine, use it too, and tell the user whether it was used.
- They write quickly with typos. Read for intent.

## Design rules (from the user's feedback across sessions)

1. **Built mainly for phones.** Design and check at 390 px wide first, desktop second.
2. **Unique to the business.** Take the palette, type and signature moment from the real place: its walls, signage, furniture, crockery and menu. No generic template look: no cream-and-terracotta default, no all-caps eyebrow labels, no 01/02/03 markers unless it really is a sequence, and no identical card grids.
3. **Eye-catching and scrollable.** The user wants movement that holds attention: photo animations, hover/tap effects, sideways-swipe sections, scroll-linked effects.
4. **Must not be slow or laggy.** The user rejected one build for lag and disliked a 3D "cube" effect. Animate only `transform`, `opacity` and `clip-path`. Use one `requestAnimationFrame` scroll handler and `IntersectionObserver`, no animation libraries, lazy-load images, and no `backdrop-filter` on mobile.
5. **Use the real menu with real prices.** If two menu photos disagree, use the newest. Mark veg/non-veg with the Indian green/red square markers where the menu does.
6. **Mobile essentials:** a fixed bottom bar with Call / Directions / Menu, sticky menu category tabs, and a Veg-only filter where it applies.
7. Respect `prefers-reduced-motion`, keep keyboard focus visible, and make sure nothing scrolls sideways at 390 px.
8. Copy is plain and specific. No marketing filler.

## Deliverables for each preview (send all five)

1. `<Name>-website-preview.jpg`: desktop and phone hero composite, 2880×1800
2. `<Name>-preview-mobile.mp4`: about 35 s scripted scroll at 390×844, upscaled to 780×1688
3. `<Name>-preview-desktop.mp4`: the same at 1440×900
4. `<Name>_Preview.zip`: the `site/` folder
5. `<Name>-pitch-email.txt`: a short email to the owner listing what the site does. No pricing, and leave `[Your name]` / `[Your phone number]` placeholders.

The scripts in `_tools/` produce these. They contain absolute paths from the old cloud session (`/home/user/...`, `/tmp/claude-0/...`), so update those paths before running. They need Node with Playwright and Chromium, Python with Pillow, and ffmpeg.

- `crop_photos.py`: crops real photos out of Google Maps screenshots. Coordinates are in 923-px display units and scaled by 1179/923, because the screenshots are 1179×2556. Crop off the heart/reaction badges.
- `mobile_checkpoints.js`: screenshots at several scroll positions, for checking.
- `record_video.js <outdir> mobile|desktop`: records the scroll video as `.webm`. Playwright records at CSS-pixel size, so keep `size` equal to the viewport and upscale with ffmpeg:
  `ffmpeg -i in.webm -ss 0.4 -vf "scale=780:1688:flags=lanczos,fps=30" -c:v libx264 -pix_fmt yuv420p -crf 21 -movflags +faststart out.mp4`
- `screenshot.js`: hero screenshots for the composite JPG.

Do not publish previews to a public URL without asking: they carry real business names and photos.

## Status: The Irish Cafe (done)

- Site: `irish-cafe/site/index.html`. Irish / American / Italian cafe near Yadava College, Madurai.
- Design: limewash brick wall hero with the "THE [crest] CAFE" sign. The track lights flicker on and the letters drop in. Then the dining-room photo opens out on scroll, two dish rows slide past, the wall quote lights up word by word, three room photos fan out, a favourites carousel swipes sideways, a pizza spins as you scroll, the menu sits on a paper sheet over a walnut table with sticky tabs and a Veg-only toggle, a tile band slides, and the visit section follows. Fonts: Ultra, Barlow and Barlow Condensed.
- **Placeholders the user must confirm:** hours ("12 pm to 11 pm daily" was made up); the phone `080151 86757`, read off the table paper in a photo; the address, which only says "Near Yadava College, Madurai".
- Deliverables are in `irish-cafe/deliverables/`.

## Status: Lara Coffee and Creamery (not started)

- The user sent 14 screenshots (`lara-coffee/reference/`) and said **"wait for the menu pics"**. Do not build until they send the menus and say "start".
- What's in the photos: white rough plaster with mustard-ochre arches, perforated breeze-block walls, rattan chairs and tan leather armchairs, woven pendant lamps, and an outdoor courtyard with umbrellas and grass between pavers. Rounded arched niches hold a copper "lara" logo. There are carved wooden table-number blocks, brown "lara" ice cream cups, and a wall that reads "Hello, Madurai. You're looking gorgeous today". It has a gelato toppings bar and a wood-fired pizza oven.
- Food and drinks seen: latte art, cold coffee, hot chocolate, hazelnut chocolate coffee, filter coffee, double chocolate cake, Basque cheesecake, tres leches, pistachio cheesecake, tiramisu, hazelnut eclair, burgers, Nashville chicken and pulled chicken sandwiches, mac and cheese, cheesy fries, nachos and gelato.
- Menu so far: one Small Plates / Nachos / Prawns card (`06.jpg`) and part of the beverage board (`08.jpg`). Wait for the rest.

## Other notes

- The user also has a pitch and pricing guide from an earlier session (one-time tiers around ₹15k / ₹22k / ₹38k plus a monthly retainer). Pricing does not go in the pitch emails.
- A copy of the Irish Cafe site is also on branch `claude/zen-cerf-xj4s6q` of `blakc-coffee/Pomodoro-Timer` under `previews/irish-cafe/`. It belongs in `website-previews` instead, as `irish-cafe/site/`.
