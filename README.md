# DMV Cleaning Service — Website

A modern, animated marketing site for DMV Cleaning Service. Pure static HTML, CSS, and vanilla JavaScript — zero build step, deploys instantly to any static host.

## Pages

- `index.html` — Home
- `services.html` — Services
- `about.html` — About
- `contact.html` — Contact

## Stack

- Hand-written HTML / CSS / vanilla JavaScript
- Editorial typography: Fraunces (serif) × Inter (sans) via Google Fonts
- Custom interactions: scroll reveals, parallax hero, magnetic buttons, custom cursor, animated counters, marquee, mobile drawer
- No bundlers, no dependencies, no build step

## Local preview

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel, **Add New Project** → import the repo.
3. Framework preset: **Other** (or "Static").
4. Build command: *(leave blank)*
5. Output directory: `.` (or leave blank)
6. Click **Deploy**.

That's it — Vercel serves the files directly.
