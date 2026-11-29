# xhariharan.com

A lightweight, read-only personal publication for writing, projects, research experiences, and programs. It has no reader accounts, comments, likes, or feedback features.

## Run locally

The site uses browser JavaScript modules, so serve this folder over HTTP instead of opening `index.html` directly. With Node installed:

```sh
npx serve .
```

Then open the local URL printed by the server.

## Add content

Edit `content.js`:

- Add articles to `articles` with a title, slug, category (`ideas`, `inventions`, `research`, or `programs`), summary, publication date, and body blocks.
- Set `featured: true` on one article to select it for the homepage.
- Add projects to `projects`.
- Replace the introduction and About placeholder only with approved personal details.

Articles can include a subtitle, author, reading time, cover image (`src`, `alt`, optional `caption`), and body blocks. Supported body block types are paragraph, heading, quote, image (with optional caption), list, orderedList, and separator. Text is escaped before display.

## Hosting

This is a static site and can be deployed to Vercel, Cloudflare Pages, or GitHub Pages. Configure the host to serve `index.html` as the fallback for paths such as `/ideas` and `/research/example-article`.

Google Fonts are used for Inter and Source Serif 4; the system serif and sans-serif stacks are fallbacks. No account credentials or external services are needed to run the site locally. Domain and DNS setup can happen separately.
