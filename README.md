# Yalla 30 — Mobile (iOS & Android)

<p align="center">
  <img src="./assets/logo.png" alt="Yalla 30 Logo" width="180" />
</p>

<p align="center">
  <strong>The official mobile companion for the Morocco 2030 FIFA World Cup — for iPhone, iPad and Android.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/iOS-Capacitor%209-black?logo=apple&style=for-the-badge" alt="iOS" />
  <img src="https://img.shields.io/badge/Android-Capacitor%209-3DDC84?logo=android&logoColor=white&style=for-the-badge" alt="Android" />
  <img src="https://img.shields.io/badge/React-19-blue?logo=react&style=for-the-badge" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white&style=for-the-badge" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white&style=for-the-badge" alt="TailwindCSS" />
</p>

---

## Overview

**Yalla 30 Mobile** converts the Yalla 30 web platform into a real native app for **iOS** and **Android** using [Capacitor 9](https://capacitorjs.com/), keeping the exact same dark Moroccan theme, pages, animations and functionality.

Everything from the web platform is included:

- **Matches & Tickets** — 2030 World Cup schedule, live/upcoming games, groups and stadiums.
- **Tourism Discovery** — 250+ hotels, restaurants, attractions, transport, hospitals, banks and more across Morocco.
- **Nearest Amenities (on-device)** — finds the closest restaurants, hospital and transport around any stadium. Uses the PyTorch backend when available and falls back to a built-in on-device geodesic engine (Haversine) when offline.
- **Official Store & E-commerce** — product catalogue, wishlist, cart drawer, promo codes, 3-step checkout, order tracking and history.
- **User Accounts & Admin Dashboard** — login/signup/reset, profile, orders and hidden `/admin` dashboard.
- **AI Assistant** — connects to the local Python LLM backend when configured, and automatically switches to an **offline Smart Guide** powered by the app's local datasets on a phone with no server.
- **12 Languages & Currency Exchange** — full i18n + live currency converter with touch-friendly menus.
- **Same custom dark theme** — Moroccan red `#C1272D`, gold `#D4AF37`, deep background `#080A0F`, glassmorphism cards and Space Grotesk / Inter typography.

### Native mobile experience

| Feature | Implementation |
|---|---|
| Native shells | `android/` (Gradle project) and `ios/` (Xcode project + Swift Package Manager) |
| Launcher icons & splash screens | Generated for every Android density/adaptive icon and every iOS AppIcon/Splash set from `assets/logo.png` |
| Safe areas & notches | `viewport-fit=cover` + `env(safe-area-inset-*)` for navbar, hero, footer, cart drawer, chat panel, currency popover |
| Status bar | Dark native status bar matching `#080A0F` |
| Android back button | Smart history handling — goes back inside the app, exits from the home screen |
| Haptics | Subtle native tap feedback on key controls |
| Touch controls | Tap-to-open language/currency menus, compact mobile navbar, no iOS input zoom, native-like scrolling and overscroll behaviour |
| Offline resilience | Local datasets, offline AI guide and local proximity engine work without any server |
| Geolocation permissions | Configured for both Android (`ACCESS_FINE/COARSE_LOCATION`) and iOS (`NSLocationWhenInUseUsageDescription`) |
| Deep links / routing | React Router `BrowserRouter` served by Capacitor's local `https://localhost` origin |

---

## Tech Stack

- **React 19** + **TypeScript** + **Vite 8**
- **Tailwind CSS v4** (custom Yalla 30 theme)
- **Capacitor 9** (`@capacitor/core`, `@capacitor/android`, `@capacitor/ios`)
- **Native plugins**: App, Status Bar, Splash Screen, Keyboard, Haptics, SystemBars
- **State & data**: Context API + `localStorage`, local datasets, optional Firebase + Firestore, optional Python AI backend

---

## Project Structure

```text
yalla-30-mobile/
├── android/                    # Native Android Studio project (Gradle, Kotlin/Java)
├── ios/                        # Native Xcode project (Swift, SPM)
├── assets/
│   └── logo.png                # Source logo used to regenerate native icons & splash
├── backend/                    # Optional Python AI backend (FastAPI + PyTorch + SmolLM2)
├── public/                     # Static assets bundled into the app (video, food images, logo)
├── src/
│   ├── components/             # UI, layout, assistant, admin, recommendations...
│   ├── context/                # Cart, Wishlist, Orders, Reviews
│   ├── data/                   # Local datasets (cities, matches, stadiums, POIs, products...)
│   ├── i18n/                   # 12 languages
│   ├── lib/
│   │   ├── api.ts              # API base URL resolution (web vs native)
│   │   ├── localAssistant.ts   # Offline Smart Guide replies
│   │   ├── haptics.ts          # Native haptic helper
│   │   └── firebase.ts         # Optional Firebase bootstrap
│   ├── pages/                  # Pages (public + admin)
│   ├── utils/proximity.ts      # Backend call + on-device Haversine fallback
│   ├── App.tsx                 # Routes + native shell effects (status bar, back button...)
│   └── index.css               # Theme + mobile safe-area / touch styles
├── capacitor.config.ts         # Capacitor app config (appId: ma.yalla30.app)
├── .env.example                # Firebase + optional API base URL template
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js 20+** and npm
- **Android**: Android Studio (latest) with Android SDK 37 (Gradle will download what it needs)
- **iOS**: macOS with **Xcode 16+** (Capacitor 9 uses Swift Package Manager — no CocoaPods required)
- Optional: Python 3.8+ for the local AI backend

### 1. Install dependencies

```bash
npm install
```

### 2. (Optional) Configure environment

```bash
cp .env.example .env
```

- Add Firebase keys to enable cloud auth/Firestore. **The app works without them** thanks to local fallback data.
- Set `VITE_API_BASE_URL` if you want the app to call the Python AI backend (see below). Leave it empty to use the on-device guide and proximity engine.

### 3. Build and sync the web app into the native projects

```bash
npm run mobile:build      # runs tsc + vite build, then `cap sync`
```

Or simply run the platform scripts below — they build and sync automatically.

---

## Run on Android

**From Android Studio (recommended):**

```bash
npm run mobile:android
```

**From the command line:**

```bash
npm run mobile:build
cd android
./gradlew assembleDebug          # Windows: .\gradlew.bat assembleDebug
```

The debug APK is written to:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

Install it on a device/emulator with `adb install -r android/app/build/outputs/apk/debug/app-debug.apk`.

For a release build, open `android/` in Android Studio, configure signing (`Build → Generate Signed App Bundle / APK`) and build the AAB/APK.

---

## Run on iOS

> Building iOS apps requires macOS with Xcode. The Xcode project and Swift Package configuration are already included and committed.

```bash
npm run mobile:ios        # builds web, syncs, opens ios/App/App.xcodeproj in Xcode
```

Then in Xcode:

1. Select the **App** target → **Signing & Capabilities** → choose your Apple Developer team and update the bundle identifier if needed (`ma.yalla30.app`).
2. Choose an iPhone simulator or a connected device.
3. Press **Run (⌘R)**.

The Capacitor plugins are resolved through Swift Package Manager (`ios/App/CapApp-SPM/Package.swift`). If Xcode asks to resolve packages, allow it to do so.

---

## Optional AI Backend

The native app works fully standalone, but you can connect the original Python AI backend (SmolLM2 chat + PyTorch proximity) for live LLM answers.

```bash
cd backend
pip install -r requirements.txt
cd ..
python backend/main.py        # serves http://0.0.0.0:8000
```

Then build the app with `VITE_API_BASE_URL`:

| Target | Value |
|---|---|
| Web dev | empty (defaults to `http://localhost:8000`) |
| Android emulator | `http://10.0.2.2:8000` |
| iOS simulator | `http://localhost:8000` |
| Physical device (same Wi-Fi) | `http://<your-computer-LAN-IP>:8000` |
| Production | `https://your-secure-api.example.com` |

Example:

```bash
# Windows PowerShell
$env:VITE_API_BASE_URL="http://10.0.2.2:8000"; npm run mobile:build; npx cap sync
```

When the backend is unreachable or not configured, the app automatically uses:

- **Offline Smart Guide** — answers about matches, host cities, stadiums, tickets, store, currency and more, built from local data.
- **On-device proximity engine** — the same Haversine ranking as the PyTorch endpoint, computed locally in JavaScript.

---

## Web Development (same codebase)

```bash
npm run dev          # Vite + Python backend concurrently (original workflow)
npm run dev:web      # Vite only (uses offline AI guide if backend is down)
npm run build        # type-check + production web build
npm run preview      # preview the production web build
```

---

## Regenerate Icons & Splash Screens

The source logo lives at `assets/logo.png` (1024×1024). After changing it, regenerate all native assets:

```bash
npm run mobile:assets
npx cap sync
```

This updates Android launcher icons (including adaptive icons), splash screens for all densities/orientations, and the iOS AppIcon + Splash assets using the dark Yalla 30 background.

---

## Useful Scripts

| Script | Description |
|---|---|
| `npm run build` | Type-check and build the web bundle into `dist/` |
| `npm run mobile:build` | Build web + `cap sync` into Android and iOS |
| `npm run mobile:sync` | `cap sync` only |
| `npm run mobile:android` | Build, sync and open Android Studio |
| `npm run mobile:ios` | Build, sync and open Xcode |
| `npm run mobile:assets` | Regenerate icons and splash screens from `assets/logo.png` |

---

## Notes

- **App ID**: `ma.yalla30.app` · **App name**: `Yalla 30`
- **Admin dashboard**: `/admin/login` (default demo credentials `admin` / `admin` from the original project).
- iOS builds must be compiled and signed on macOS with Xcode; the committed Xcode project is ready to run there.
- Android debug build is verified to compile with Gradle 9.8.2 / JDK 21 / Capacitor 9.2.0.
