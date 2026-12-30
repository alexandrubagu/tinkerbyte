# tinkerbyte.top

Company website of TINKERBYTE TECHNOLOGIES S.R.L. Static HTML and CSS, hosted on GitHub Pages. There is no build step: the files in this repository are served as they are.

## Pages

| Path | Content |
| --- | --- |
| `index.html` | Homepage, English (default) |
| `en/`, `ro/`, `de/`, `es/`, `it/` | `index.html` (homepage) and `privacy.html` (privacy policy) in each language |
| `<language>/ropi-privacy.html` | Privacy policy of the Android game Ropi, in the five languages above and in `fr/` and `pl/`, which have no other pages. Google Play links here, so the addresses must not change |
| `<language>/topikub-privacy.html` | Privacy policy of the Android game Topikub, in the same seven languages. Google Play and the game link here, so the addresses must not change |
| `<language>/otterlake-privacy.html` | Privacy policy of the Android game Otter Lake, in the same seven languages. Google Play and the game link here, so the addresses must not change |
| `<language>/castleroad-privacy.html` | Privacy policy of the Android game Castle Road, in the same seven languages. Google Play and the game link here, so the addresses must not change |
| `404.html` | Not-found page |
| `assets/` | Stylesheet, language-menu script, flags, icons, social preview image |
| `CNAME` | Custom domain used by GitHub Pages |
| `robots.txt`, `sitemap.xml` | Search engine hints |

The language menu in the header is a list of plain links to `/<language>/index.html`.

## Editing

Every page is a standalone HTML file. A change to shared parts (header, footer, company details) has to be made in each language's file. `index.html` and `en/index.html` have the same content and differ only in their relative paths.

## Preview locally

```sh
python3 -m http.server 8080
# open http://localhost:8080
```

## Hosting

GitHub Pages serves the `main` branch from the repository root. Every push to `main` publishes the site.

DNS records for the custom domain:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `alexandrubagu.github.io` |
