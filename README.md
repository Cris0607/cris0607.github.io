# Cristhian Guamán Portfolio

A single-page portfolio built with HTML, CSS, and vanilla JavaScript. The public site is served by GitHub Pages at [cris0607.github.io](https://cris0607.github.io/).

## Local preview

Run a static HTTP server from the repository root. With Python 3 available:

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Open [http://127.0.0.1:4173/](http://127.0.0.1:4173/). Serving over HTTP lets the browser load the shared SVG sprite from the same origin. The site has no build step or runtime package dependencies.

## Files

- [index.html](index.html) contains the public copy, section structure, and anchor navigation.
- [css/styles.css](css/styles.css) contains design tokens, section styles, responsive layout, focus styles, and motion preferences.
- [js/app.js](js/app.js) initializes mobile navigation, section state, and optional entry motion independently.
- [robots.txt](robots.txt) points crawlers to [sitemap.xml](sitemap.xml), which lists the canonical home page.
- [assets/](assets/) contains local fonts, icons, and license notices.
- [AGENTS.md](AGENTS.md) describes the accessibility, content, privacy, and Git workflow conventions.

## Verification

- Check the page at 320, 390, 768, 820, 1024, and 1440 CSS px, including a short mobile viewport and a resize across the menu breakpoint.
- Check the skip link, Tab and Shift+Tab order, Escape, focus restoration, and navigation to each section. Repeat with the browser zoomed in.
- Disable JavaScript to verify that sections and links are still available. Enable reduced motion to verify that animation and smooth scrolling are disabled.
- Run `node --check js/app.js`, validate the HTML and its internal links, and check the browser console and network requests.
- Check that the canonical URL, sitemap, Open Graph, X Cards, and JSON-LD all use the public HTTPS origin. The JSON-LD links the portfolio profile to the site and its owner.

## Asset credits

- Inter Latin is a variable WOFF2 from the [Google Fonts distribution of Inter](https://fonts.google.com/specimen/Inter), under the [SIL Open Font License](assets/Inter-OFL.txt). The stylesheet declares weights 400 through 800.
- The technology sprite uses selected SVGs from [Devicon v2.18.0](https://github.com/devicons/devicon/tree/v2.18.0), recolored for the site palette. See the [MIT notice](assets/Devicon-LICENSE.txt). Technology marks identify the respective tools.
- The CG favicon is part of the portfolio design.
- The [social image](assets/social/cristhian-guaman-social.jpg) is an original 1200 × 630 JPEG using the CG identity. Sharing platforms request it separately from the page.
- [Project evidence](assets/projects/) was captured from local builds. The album uses [CC0 demo photographs with documented credits](assets/projects/PHOTO-CREDITS.md) and a disposable PostgreSQL database. The task and contact interfaces use fictitious API fixtures. The microservices response comes from an isolated Compose environment. Public repository links point to specific published revisions.
- [Training assets](assets/certifications/) contain the original AWS Academy badge images and certificate copies supplied by the portfolio owner. Each course completion can be verified through Credly. Browsers load the certificate PDFs only when a visitor follows a certificate link.

## Deployment

GitHub Pages serves the repository root entry point. Review and authorize the merge to main before publication. Local feature-branch commits do not change the live site.

After publication, check the public sitemap, inspect the canonical page in Search Console, and verify that sharing platforms can fetch the social image and display the preview.
