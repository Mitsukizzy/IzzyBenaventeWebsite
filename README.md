# izzybenavente.com

Personal site of Izzy Benavente. Hosted on Cloudflare Pages, which publishes the `v5/` folder as the site root.

## Layout

```
v5/                      the live site (published as the site root)
  index.html, works.html   About and Works pages
  css/, js/, assets/       styles, scripts, images
  _headers, _redirects     Cloudflare Pages settings (noindex for the tunnel, /v4/ redirect)
  secret-tunnel/           easter egg: every past version of the site, by the year it was made
    2013/ summer-2014/ 2014/ 2015/ 2016/ 2017/
```

The Secret Tunnel entrance is a tunnel icon at the far right of the footer's bottom bar. It's invisible until hovered, then only faintly visible. On touch screens it never shows, but tapping that spot still works.

## Notes

- **Cache busting:** when `css/styles.css`, `js/projects.js` or `js/main.js` change, bump the `?v=` tag on their links in both `index.html` and `works.html`. Cloudflare caches CSS and JS for hours, but not HTML.
- **Archived versions** are kept as they were, except: assets load over https, old Google Analytics is removed, visible email addresses are redacted, images are compressed, every page has `noindex` and a "Back to the Tunnel" button.
- **2013/ and summer-2014/** came from the Wayback Machine (isabellabenavente.com snapshots from August and December 2014), not from git. Anything it didn't archive (the early resume, the Facebook like button, the Steam/PSN badges) was removed, and the old name and email were updated.
- **Old Unity Web Player games** (Arcis, Ultimate Space Combat, Toppletarian) no longer run in browsers. Their links in the old sites point to `secret-tunnel/lost-to-time.html`. A fourth Unity game, Pinball, was never linked from any archived page. The original builds of all four are still in git history (for example `git show 9a88047 --stat`).
