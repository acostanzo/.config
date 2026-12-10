# Finicky

The Brewfile installs Finicky. Open it once and approve the macOS prompt to
make it the default browser. It reads `~/.config/finicky/finicky.js` directly.

Install Zen and install the Google Meet web app from Chrome before using this
config. If the web app is installed in a different Chrome profile, set
`meetChromeProfile` to that profile. Chrome's `chrome://version` page shows its
Profile Path.

Add routing rules to `handlers` in `finicky.js`. Use a Meet link from Mail or
Slack to test the app rule and an ordinary link to test the fallback to Zen.
Finicky handles links that macOS hands off from another app.
