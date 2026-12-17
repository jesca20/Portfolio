# Jessica Tiwari

Personal site for [jessicatiwari.com.np](https://www.jessicatiwari.com.np). It is a static site: the pages are built ahead of time, and the writing lives in files she can edit from a browser.

## Edit the site

The editor is at `/admin`. It is not linked from the public pages. Sign-in uses a GitHub token with write access, and the editing form is not published with the site. The steps are in [ADMIN_GUIDE.md](ADMIN_GUIDE.md).

Saving there commits to `main`. GitHub Actions then builds the site and publishes it to the `gh-pages` branch, which is what GitHub Pages serves. The custom domain stays `www.jessicatiwari.com.np`.

## Local development

```bash
npm install
npm run dev
```

`npm run verify` checks the content, typechecks, builds, and checks the built files.

## Stack

- [Astro](https://astro.build/) for the static pages
- Tailwind CSS
- [Sveltia CMS](https://sveltiacms.app/) at `/admin`, signed in with a GitHub personal access token
- GitHub Actions for the build and the deploy to `gh-pages`
