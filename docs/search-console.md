# Search Console workflow (dayz-hacks.net)

1. Add the **domain** property for `dayz-hacks.net` in [Google Search Console](https://search.google.com/search-console).
2. Under **Sitemaps**, submit: `https://dayz-hacks.net/sitemap-index.xml`
3. After deploy, use **URL inspection** on:

| Intent | URL |
|--------|-----|
| Home / buy | `/` |
| Products hub | `/products/DayZ-cheats/` |
| Loader status | `/status/` |
| Safety guide | `/blog/are-DayZ-cheats-safe/` |
| ESP guide | `/blog/esp/` |
| HWID spoofer | `/products/DayZ-cheats/hwid-spoofer/` |

Legacy host and path redirects are defined in `public/_redirects`.