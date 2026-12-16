# Tinty Beauty Trends

A mobile-first, static Astro beauty blog starter for Tinty Beauty Trends.

## Important status

This is a starter project, not a launched website. It contains draft legal pages, placeholder sections, and 15 unpublished article drafts. Review and complete all legal, contact, affiliate, analytics, newsletter, comments, and Pinterest settings before launch.

## Stack

- Astro static site generator
- GitHub repository for source and Markdown content
- Pages CMS for visual content editing (`.pages.yml`)
- Cloudflare Workers static assets deployment (free plan subject to current limits)

## Local development

Requires Node.js 22.12 or later for current Astro releases.

```sh
npm install
npm run dev
```

Build:

```sh
npm run build
```

Deploy after connecting Cloudflare Workers Builds to the GitHub repository:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

The project uses a static Astro build and does not need a paid server or database.

## Pages CMS

1. Sign in to Pages CMS with GitHub.
2. Select this repository and the `main` branch.
3. Pages CMS reads `.pages.yml` from the repository root.
4. Edit the `Beauty articles` collection.
5. Set an article's `status` to `published` only when its content is complete and approved.

Article files live in `src/content/posts/`. Uploaded images are stored in `public/uploads/`.

## Before launch checklist

- Replace the example canonical site URL in `astro.config.mjs` with the actual Cloudflare `workers.dev` URL.
- Add real contact email and Pinterest profile URL in `data/site.json`.
- Review legal pages for the services and jurisdictions actually used; current text is only a starting draft.
- Confirm Amazon Associates account status, tracking ID, current required statement and link policies.
- Add and test a real newsletter provider, contact form, analytics and cookie/consent solution if needed.
- Add original or properly licensed article images and alt text.
- Configure and test an XML sitemap, then update `robots.txt` with its final URL.
- Finish, fact-check and publish the 15 article drafts.
- Test all links, mobile layouts, SEO metadata, sitemap and structured data before launch.

No paid service is required by the source code itself. Third-party providers may change their free-plan limits or terms; verify before connecting them.
