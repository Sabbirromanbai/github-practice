import type { CapacitorConfig } from "@capacitor/cli"

/**
 * GasHisab Android shell (sideload distribution — no Play Store).
 *
 * Opening flow: the native launch splash shows first, then the local
 * animated splash page in `public/` (GasHisab cylinder logo animates
 * in over ~1.9s) redirects to the live web app. `allowNavigation`
 * keeps the live site inside the app WebView after the hand-over, so
 * login, data and every feature stay identical to the website.
 */
const config: CapacitorConfig = {
  appId: "com.gashisab.app",
  appName: "GasHisab",
  webDir: "public",
  server: {
    androidScheme: "https",
    cleartext: false,
    allowNavigation: ["gashisab.netlify.app"],
  },
  android: {
    backgroundColor: "#0c3527",
  },
}

export default config
