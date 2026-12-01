# LeanElevate — Lean learning portal

**Elevate Skills. Elevate Performance.**

Bilingual (English / Vietnamese) Lean learning portal: 10 modules, quizzes and a final assessment, hands-on simulations (5S, Batch or Flow, Time study & line balancing, Cut the changeover), knowledge games, glossary, Lean calculators, library and case studies. Optional login and admin page via Supabase.

## Structure

| Path | What it is |
|---|---|
| `index.html` | Site to deploy (V4 design) with Supabase login support |
| `config.js` | Supabase connection (URL + anon key). Leave empty = open portal, no login |
| `vendor/` | supabase-js 2.118.0 (MIT) |
| `_headers` | Security and cache headers for Cloudflare Pages |
| `versions/v2`, `versions/v3` | Earlier designs, standalone (no login) |
| `src/` | Source modules and build scripts |
| `supabase/` | Database schema, RLS policies, admin functions, Power BI reader |
| `docs/` | Deployment guides (Vietnamese) |

## Deploy on Cloudflare Pages

Live at **https://leanelevate.com**. The Cloudflare Pages project `leanelevate` is connected to this repo: every push to `main` deploys automatically.

Setup used (for reference):

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → choose this repo.
2. Framework preset: **None**. Build command: *(empty)*. Build output directory: `/`.
3. Deploy. Every push to `main` redeploys automatically.

To turn on login: run `supabase/schema.sql` in the Supabase SQL editor, then put the Project URL and the **anon/publishable** key in `config.js`.

> Never put the `service_role` / secret key in `config.js` or anywhere in this repo — the repo is public.

## Rebuild from source

Requires Python 3.

```bash
cd src
python3 build.py        # V2  -> src/index.html
python3 build_v3.py     # V3  -> src/index_v3.html
python3 v4data.py       # regenerates v4content.js (library + case studies + learning path)
python3 build_v4.py     # V4  -> src/index_v4.html
```

Then copy the result to the root `index.html`, adding these two lines before `</head>`:

```html
<script src="config.js"></script>
<script src="vendor/supabase.min.js"></script>
```

## Content sources

Library readings and case studies link to their original publishers (Lean Enterprise Institute, Planet Lean, Kaizen Institute, Lean Blog, Vorne). Summaries are written in our own words; figures are as reported by each source.

## Contact

Lê Cao Bình (Bill) · [LinkedIn](https://www.linkedin.com/in/lcbinh/) · caobinh1206@gmail.com
