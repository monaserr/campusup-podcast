# CampusUp — University Podcast (React)

CampusUp is a complete front-end website for a university podcast and student media hub: browse episodes by section, play them in a built-in audio player, search the library, manage a member dashboard, submit your own story, and review submissions in an admin control room.

Built from Mohamed Nasser's **CampusUp Concept UI** Figma design (the "16 Home Revised Light" direction: white background, Urbanist type, dark navy `#000A24`, blue gradient cards). *CampusUp* is a placeholder brand name from the design.

This is the **React rebuild** of the original vanilla HTML/CSS/JS version — same design, content, photos and features, reimplemented with a modern framework stack. It is front-end only: episode data lives in `src/data/data.js`, playback progress is simulated in the browser, and forms validate and update the UI locally without a server.

## Tech stack

- **React 18** + **Vite 5** (`@vitejs/plugin-react`) — component-based UI and build tooling
- **React Router 6** — client-side routing for Home / Explore / Podcast / Episode / Player / Member / Submit / Contact / Admin
- **Tailwind CSS 3** (+ PostCSS / Autoprefixer) — utility layout, with the CampusUp design system (CSS variables, light/dark themes) in `src/index.css`
- **Framer Motion 11** — staggered hero entrance, floating phone/episode cards, scroll reveals, page transitions, animated search overlay, player bar and admin queue; respects `prefers-reduced-motion`
- **HashRouter** is used instead of BrowserRouter on purpose: routes live after the `#` (e.g. `#/explore`, `#/episode/3`), so the static `dist/` build works from any static file host or folder **without server rewrites**. Vite `base` is also set to `'./'` for the same reason.
- Urbanist from Google Fonts, with a system-font fallback if it can't load.

## Features

- **Home** — hero ("Don't Just Scroll. Stay In The Loop.") with floating phone/episode cards and a rotating badge, circular section shortcuts, "Pick Your Section" gradient cards, latest episodes ("Pick a Story. Start Watching."), blue "Want to Share a Story? Join Our Media Team" CTA band, "From Upload to Published" steps, and an FAQ accordion.
- **Explore** — full episode library (14 episodes across Engineering, Medicine, Arts, Sports, Tech and Alumni) with section filter chips and sorting (newest, oldest, most played, shortest, A–Z).
- **Podcast** — featured episode of the week plus an up-next queue.
- **Episode pages** — cover art, description, host/plays metadata, clickable chapters that jump the player to that timestamp, and related episodes.
- **Player** — sticky player bar on every view plus a full player page: play/pause, seekable progress bar, elapsed/total time, animated waveform that fills as the episode plays, playback-speed control (0.75×–2×), and next/previous episode. Progress is simulated (no real audio files).
- **Search** — overlay (search icon or Ctrl/⌘+K) with live results filtering by title, section, host and description.
- **Member dashboard** — My Feed, stat chips (14 listened / 6 saved / 2 submitted / 1 featured), "Recommended for you" picks, and a My submissions list with live statuses.
- **Submit a Story** — validated form (title, section, description, styled file upload with drag-and-drop) with a success state; new stories appear instantly in My submissions and the admin review queue.
- **Contact** — validated contact form with office-hours and studio details.
- **Admin** — editorial stats, a review queue with working approve/reject that updates the counts, and a members table.
- **Dark mode** — toggle in the header restyles the whole site via CSS variables and remembers your choice (`localStorage`).
- **Motion** — Framer Motion hero choreography, scroll-reveal sections, floating cards, animated waveforms, hover lifts/photo zoom and a rotating circular badge; all of it respects `prefers-reduced-motion`.
- **Responsive** — layouts adapt from wide desktop down to small phones (verified at 1440 / 768 / 390 px with zero horizontal overflow), with a collapsible mobile menu.

## How to run

```bash
npm install
npm run dev      # local development server (Vite)
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

The production `dist/` folder is fully static — serve it with any static file server or host. Thanks to HashRouter and the relative base path, no rewrite rules are needed.

## Project structure

```
campusup-podcast-react/
├── index.html              # Vite entry page (fonts, title, favicon)
├── package.json            # react, react-dom, react-router-dom, framer-motion
│                           # dev: vite, @vitejs/plugin-react, tailwindcss, postcss, autoprefixer
├── vite.config.js          # React plugin, base './'
├── tailwind.config.js      # Urbanist, navy/brand colours, content globs
├── postcss.config.js       # tailwindcss + autoprefixer
├── public/
│   └── images/             # 23 local photos (hero, avatar, CTA, 6 sections, 14 episodes)
├── src/
│   ├── main.jsx            # React root + HashRouter
│   ├── App.jsx             # routes + page transition + layout shell
│   ├── index.css           # Tailwind directives + CampusUp design system (light/dark)
│   ├── data/data.js        # sections, 14 episodes + chapters, FAQs, submissions, members
│   ├── context/AppContext.jsx  # theme, search, submissions/admin queue, simulated player state
│   ├── components/         # Header, Footer, EpisodeCard, SearchOverlay, PlayerBar, Reveal
│   └── pages/              # Home, Explore, Podcast, EpisodeDetail, PlayerPage,
│                           # Member, Submit, Contact, Admin
├── mockup.png              # Screenshot mockup of the built app in browser + phone frames
└── README.md
```

## Photo credits

All photographs are from [Unsplash](https://unsplash.com) and are used under the
[Unsplash Licence](https://unsplash.com/license), which permits free use,
including commercially, without attribution. They are bundled locally in
`public/images/` (resized and compressed for the web) rather than hotlinked, so the
site renders identically online and offline. Swap any file in `public/images/` for
your own campus photography — keep the same filename and everything updates.
Every photo sits over a CSS gradient fallback, so the layout never breaks if an image is missing.

## Credit

Design: Mohamed Nasser's **CampusUp Concept UI** (Figma).

Powered by [MNX](https://www.linkedin.com/in/mohamed-nasser-9588a533b) — the footer of the site carries the same credit, linking to Mohamed Nasser's LinkedIn.
