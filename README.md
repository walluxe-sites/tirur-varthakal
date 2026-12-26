# തിരൂർ വാർത്തകൾ — Tirur Varthakal

A bilingual (Malayalam + English) responsive local-news website starter.

## What's included

- Responsive public homepage
- Malayalam / English interface switch
- Category filters and search
- Article detail dialog and WhatsApp sharing
- Demo/sample news cards (clearly intended to be replaced)
- Configuration slot for a public read-only news API
- Starter Google Apps Script backend files

## Run locally

Open `index.html` in a browser, or run a local static server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish the frontend on GitHub Pages

1. Create a GitHub repository, for example `tirur-varthakal`.
2. Upload the contents of this folder (not the ZIP itself).
3. In repository Settings → Pages, choose deployment from the `main` branch and `/ (root)`.
4. Wait for the published URL shown by GitHub Pages.

The free address will usually look like:
`https://YOUR-USERNAME.github.io/tirur-varthakal/`

A custom domain is optional and costs extra.

## Connect real news

The homepage currently uses demo data in `js/main.js`. Do not present demo stories as real news.

A Google Apps Script backend starter is in `apps-script/Code.gs`. The safe architecture is:
- Public endpoint: read-only, returns only published rows.
- Admin interface: served by Apps Script itself, restricted to the owner's Google account.
- Do not put admin credentials, API keys, or write secrets in files served by GitHub Pages.

After deploying a public read-only endpoint, set `NEWS_API_URL` in `js/config.js`.

Expected JSON format:

```json
[
  {
    "id": "news-001",
    "title": "വാർത്തയുടെ തലക്കെട്ട്",
    "summary": "ചുരുക്കം",
    "content": "പൂർണ്ണ വാർത്ത",
    "language": "ml",
    "category": "local",
    "image": "https://example.com/image.jpg",
    "source": "വാർത്തയുടെ ഉറവിടം",
    "date": "2026-12-26T08:00:00+05:30",
    "published": true
  }
]
```

## Important before launch

- Replace the demo images and sample articles.
- Verify every report and credit original sources.
- Use images you own, have permission to use, or that are licensed for reuse.
- Add a real About / Contact page and editorial contact details.
- Test on multiple phones and slow connections.
- Add page-level article URLs and SEO metadata before treating this as a fully indexed news publication.
