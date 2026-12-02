# ⏱ AppTimer — All-Time App Usage Tracker

Track the **total cumulative time** you spend on any app or task — across all devices, forever. No sign-in required.

- 🌐 **[Open Web App →](https://Shashank01177.github.io/app-time-tracker)**
- 📱 **[Download Android APK (AppTimer.apk) →](https://github.com/Shashank01177/app-time-tracker/releases/latest/download/AppTimer.apk)** ([All Releases](https://github.com/Shashank01177/app-time-tracker/releases))

---

## Install on Android

1. Tap **[Download Android APK (AppTimer.apk)](https://github.com/Shashank01177/app-time-tracker/releases/latest/download/AppTimer.apk)** on your phone.
2. Open the downloaded `AppTimer.apk` file (if prompted, allow **Install from unknown sources** for your browser/file manager).
3. Tap **Install** and launch **AppTimer**.

---

## Features

- ⏱ **Start / Stop** timers per app — time accumulates forever (not just today)
- 📊 **Dashboard** — bar chart breakdown of all-time usage, plus quick-start buttons
- 📋 **Session history** — every session logged with start/end times
- 💾 **Local storage** — all data stays on your device, no server needed
- 📤 **Export / Import** — backup your data as JSON, restore on any device
- 📱 **Mobile + desktop** — native Android APK + responsive web app

## Tech Stack

- **React 19 + TypeScript**
- **Vite 8**
- **Capacitor Android** (for native `.apk` packaging)
- **LocalStorage** (zero backend)
- **GitHub Pages & Releases** for hosting

---

## Development

```bash
cd app-time-tracker
npm install
npm run dev        # start dev server at http://localhost:5173
npm run build      # production build
```

## Build Android APK Locally

Requires **JDK 21** and **Android SDK** (`ANDROID_HOME`):

```bash
npm run build
npx cap sync android
cd android
./gradlew assembleDebug
# Output: android/app/build/outputs/apk/debug/app-debug.apk
```

## Deploy Web App to GitHub Pages

```bash
npm run deploy
```

Your web app is live at `https://Shashank01177.github.io/app-time-tracker`

---

## Data Storage

All data is stored in `localStorage` under keys:
- `att_apps` — all apps + cumulative seconds + sessions
- `att_active` — currently running timer (survives page refresh)

Use **Export** to download a JSON backup and **Import** to restore on another device.
