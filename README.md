# Mind Atlas

A field guide to human intelligence. Mind Atlas maps how the mind is described — general factor, multiple intelligences, triarchic skill, and emotional ability — and gives you rooms to train each operation.

Live app: [kite-field-vivid-dove.grok.me](https://kite-field-vivid-dove.grok.me)

Built with Grok.

## Features

- Fifteen theory chapters (CHC, Gardner, Sternberg, emotional intelligence, and the evidence), with an in-chapter contents list.
- Thirteen practice tracks. Easy, Foundation, and Advanced: thirty fixed drills, then a shuffled test. Scores stay on the device.
- Interface in Croatian, English, German, and Spanish. Practice item banks are English, with a Croatian pack where shipped.
- Android app (`app.mindatlas.guide`) wrapping the same web UI in a WebView.
- Optional full-screen ads before and after a test, never during one. Google Mobile Ads Next-Gen SDK 1.7.0 and a consent form on first launch.

This repository is source only. It does not contain a keystore, signing passwords, `.env` files, or release binaries.

## Tech stack

- Web: React 19, TanStack Start, Vite, Tailwind CSS 4, Zustand
- Android: Capacitor 8, minSdk 24, compile/target SDK 36
- Ads: `com.google.android.libraries.ads.mobile.sdk:ads-mobile-sdk:1.7.0` and the User Messaging Platform

## Run the web app locally

```bash
npm install
npm run dev
```

The dev server listens on port 8080. `npm run build` produces the production bundle.

## Android

The built web assets are not committed under `android/`. After a web build, sync them into the Capacitor project:

```bash
npm run build
npx cap sync android
```

Open `android/` in Android Studio, or build from the command line. Release signing reads either environment variables or `android/keystore.properties` (see `android/keystore.properties.example`). That file and the keystore stay outside git.

| Variable | Meaning |
| --- | --- |
| `MIND_ATLAS_STORE_FILE` | Path to the upload keystore, relative to the `android/` directory |
| `MIND_ATLAS_STORE_PASSWORD` | Keystore password |
| `MIND_ATLAS_KEY_ALIAS` | Key alias (the Play upload key uses `upload`) |
| `MIND_ATLAS_KEY_PASSWORD` | Key password |

```bash
cd android
./gradlew assembleRelease
```

## License

MIT. See [LICENSE](LICENSE).
