/**
 * Central release & store configuration for all apps/games on tchi91bis.github.io.
 *
 * HOW TO FLIP AN APP LIVE ON GOOGLE PLAY:
 * 1. Change `status` from "coming_soon" to "live".
 * 2. Verify `playStoreUrl` matches your live Google Play listing.
 * 3. Commit & push — every badge and store button on the homepage and app page updates automatically.
 */
window.PORTFOLIO_CONFIG = {
  developer: {
    name: "Fethi Dechaicha",
    studio: "CraftHigh Studio",
    handle: "TChi91Bis",
    email: "fethi.dechaicha@gmail.com",
    githubUrl: "https://github.com/TChi91Bis",
    websiteUrl: "https://tchi91bis.github.io"
  },
  apps: {
    veil: {
      name: "Veil",
      packageId: "com.veilprivacy.veil_app",
      category: "app",
      status: "coming_soon", // Change to "live" when published on Google Play
      statusLabel: "Coming Soon · Android",
      liveStatusLabel: "Available on Google Play",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.veilprivacy.veil_app",
      betaMailtoSubject: "Closed Testing Request — Veil for Android",
      betaMailtoBody: "Hi Fethi,\n\nI'd love to join Google Play Closed Testing for Veil (Android).\nMy Google Play account email is: "
    },
    "oh-my-blocks": {
      name: "Oh My Blocks!",
      packageId: "io.github.tchi91bis.block_out",
      category: "game",
      status: "coming_soon", // Change to "live" when published on Google Play
      statusLabel: "Coming Soon · Android",
      liveStatusLabel: "Available on Google Play",
      playStoreUrl: "https://play.google.com/store/apps/details?id=io.github.tchi91bis.block_out",
      betaMailtoSubject: "Closed Testing Request — Oh My Blocks!",
      betaMailtoBody: "Hi Fethi,\n\nI'd love to join Google Play Closed Testing for Oh My Blocks! (Android).\nMy Google Play account email is: "
    }
  }
};
