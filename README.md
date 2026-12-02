# GasHisab Android

Standalone Android shell for **GasHisab** (https://gashisab.netlify.app).

A thin Capacitor wrapper around the live web app — login, data and every
feature are identical to the website. Built by GitHub Actions
(`.github/workflows/android-apk.yml`) into a debug APK for sideload
install; published under the **apk-v1** release. No Play Store.

This repo is separate from the web app repo on purpose: pushes here
never trigger a deploy of the live site.

- App id: `com.gashisab.app`
- Launcher icon: adaptive vector (red cylinder + flame on brand green
  `#0c3527`) plus legacy PNG mipmaps decoded from `android/icon-src/`
  during the build.

## Build location note

The GitHub App used by Muse cannot create new repositories (403), and
the GasHisab web repos must not get extra pushes (Netlify credits), so
this project lives on the `gashisab-android` branch of Sabbir's dormant
`github-practice` repo. The live web app is untouched.
