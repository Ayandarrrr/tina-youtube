# FakeTube — YouTube Homepage Clone

A responsive YouTube homepage clone built for the Zaio assignment.

## Live Demo

Deploy to Netlify and paste your link here: `https://your-site.netlify.app`

## Features

### Base (Assignment Requirements)
- **Header** with logo, search bar, and action icons
- **Sidebar** with navigation links and subscriptions
- **Video grid** with thumbnails, titles, channel info, and view counts (all in HTML)
- **Category filter chips** (All, Music, Gaming, etc.)
- **Fully responsive** — works on desktop, tablet, and mobile
- **Skip to main content** link for accessibility

### JavaScript (dark mode only)
- **Dark / light mode toggle** — sun/moon icon in the header, saves preference in `localStorage`

Everything else is built with **HTML and CSS only** — including the mobile sidebar and search bar (CSS checkbox toggles).

### Manual Feature (You Build This!)
Pick ONE feature to build yourself without Cursor. Ideas:
- A login/sign-up page
- A "Watch Later" playlist section
- A video detail/watch page
- Make the category chips actually filter videos

## Project Structure

```
tina-youtube-clone/
├── index.html          # All video cards live here
├── css/
│   └── styles.css      # All styles + responsive breakpoints
├── js/
│   └── dark-mode.js    # Dark/light mode toggle only
├── netlify.toml        # Netlify deployment config
└── README.md
```

## Run Locally

No install needed! Just open `index.html` in your browser, or use a simple server:

```bash
python3 -m http.server 8080
# Then visit http://localhost:8080
```

## Deploy to Netlify

1. Push this folder to GitHub
2. Go to [netlify.com](https://netlify.com) → **Add new site → Import an existing project**
3. Publish directory: `.` (root — no build step needed)
4. Deploy and copy your live URL!

## Tech Stack

- HTML5 — all videos and layout
- CSS3 — Grid, Flexbox, CSS Variables, checkbox toggles for mobile nav
- Vanilla JavaScript — dark mode only
