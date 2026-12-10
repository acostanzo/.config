const meetAppId = "kjgfgldnnfoeklkmfkjfagphfepbbdan";
const meetChromeProfile = "Default";

export default {
  defaultBrowser: "app.zen-browser.zen",
  handlers: [
    {
      match: (url) => url.protocol === "https:" && url.hostname === "meet.google.com",
      browser: (url) => ({
        name: "Google Chrome",
        profile: meetChromeProfile,
        args: [
          `--app-id=${meetAppId}`,
          `--app-launch-url-for-shortcuts-menu-item=${url.href}`,
        ],
      }),
    },
  ],
};
