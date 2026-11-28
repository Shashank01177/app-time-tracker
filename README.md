# ⏱ AppTimer — All-Time App Usage Tracker

Track the **total cumulative time** you spend on any app or task — across all devices, forever. No sign-in required.

🌐 **[Live Demo →](https://YOUR_GITHUB_USERNAME.github.io/app-time-tracker)**

---

## Features

- ⏱ **Start / Stop** timers per app — time accumulates forever (not just today)
- 📊 **Dashboard** — bar chart breakdown of all-time usage, plus quick-start buttons
- 📋 **Session history** — every session logged with start/end times
- 💾 **Local storage** — all data stays on your device, no server needed
- 📤 **Export / Import** — backup your data as JSON, restore on any device
- 📱 **Mobile + desktop** — responsive design, works in any browser

## Tech Stack

- **React 19 + TypeScript**
- **Vite 8**
- **LocalStorage** (zero backend)
- **GitHub Pages** for hosting

---

## Development

```bash
cd app-time-tracker
npm install
npm run dev        # start dev server at http://localhost:5173
npm run build      # production build
```

## Deploy to GitHub Pages

1. Create a GitHub repo named `app-time-tracker`
2. Update `homepage` in `package.json` with your GitHub username
3. Push to GitHub:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/app-time-tracker.git
   git push -u origin main
   ```
4. Deploy:
   ```bash
   npm run deploy
   ```
5. In your repo Settings → Pages → set source to `gh-pages` branch

Your app will be live at `https://YOUR_USERNAME.github.io/app-time-tracker`

---

## Data Storage

All data is stored in `localStorage` under keys:
- `att_apps` — all apps + cumulative seconds + sessions
- `att_active` — currently running timer (survives page refresh)

Use **Export** to download a JSON backup and **Import** to restore on another device.
