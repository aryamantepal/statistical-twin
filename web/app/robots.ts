import type { MetadataRoute } from "next";

// Any two seasons make a valid /vs URL (tens of millions of them), so crawlers are kept out of there.
// Link-preview bots only fetch URLs someone shared, and need the page's tags to unfurl it.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/vs/" },
      {
        userAgent: ["facebookexternalhit", "Twitterbot", "LinkedInBot", "Slackbot", "Discordbot", "WhatsApp", "TelegramBot"],
        allow: "/",
      },
    ],
  };
}
