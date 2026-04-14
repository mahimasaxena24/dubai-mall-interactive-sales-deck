# The Dubai Mall Cinematic Sales Deck

A browser-based cinematic sales experience for prospective tenants, sponsors, and event partners of **The Dubai Mall**. This project is built as an immersive deck rather than a traditional website, using fullscreen storytelling panels, premium motion, video-first composition, and a working expandable module for events.

## Stack

- React + Vite
- Tailwind CSS
- Framer Motion
- GSAP + ScrollTrigger
- Lazy-loaded cinematic video layers

## Included in this build

- Fullscreen cinematic sections with snap-scrolling behavior
- Minimal luxury UI in black, gold, and white
- Dot-based non-linear section navigation
- Animated stat counters
- Horizontal luxury storytelling motion
- Interactive business opportunities section
- Working expandable **Events Module**
- Responsive desktop-first layout with tablet/mobile fallback

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

## Content notes

- Section copy and media configuration live in `src/content/deckContent.js`.
- The current build uses streamable YouTube-backed footage and poster imagery for fast visual fill and easy swapping.
- If you have licensed Dubai Mall MP4 assets, replace the `youtubeId` entries with `videoSrc` values in the same content file.

## Suggested production upgrades

- Replace streamed footage with licensed local MP4 files for tighter brand control and stronger performance
- Connect CTA buttons to lead forms, CRM flows, or booking endpoints
- Add analytics for section views, CTA clicks, and module opens
- Replace posters with licensed or custom-generated Dubai Mall stills for stricter art direction
