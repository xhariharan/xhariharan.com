# xhariharan.com

A lightweight, read-only personal website for writing, projects, research experiences, and programs. It is intentionally dependency-free and has no reader accounts, comments, likes, or feedback features.

## Run locally

Because the site uses browser JavaScript modules, serve this folder over HTTP rather than opening `index.html` as a file. With Node installed:

```sh
npx serve .
```

Then open the local URL printed by the server.

## Add content

Edit `content.js`:

- Add articles to `articles` with a title, URL slug, category (`ideas`, `inventions`, `research`, or `programs`), summary, date, and body blocks.
- Set `featured: true` on one article to feature it on the home page.
- Add projects to `projects`.
- Replace the introduction and About placeholder only with approved personal details.

Article body blocks use `{ type: "paragraph", text: "..." }`, `{ type: "heading", text: "..." }`, or `{ type: "quote", text: "..." }`.

## Hosting

This is a static site and can be deployed to Vercel, Cloudflare Pages, or GitHub Pages. The client-side routes are handled by the site script; configure the host to serve `index.html` as the fallback for paths such as `/ideas` and `/research/example-article`.

No account credentials or external services are required to run it locally. Domain and DNS setup can happen separately when you're ready.
