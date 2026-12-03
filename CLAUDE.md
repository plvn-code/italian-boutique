# ITALIAN BOUTIQUE — premium women's clothing from Italian factories, Ukraine (client project)

Client: Instagram @italian_boutique2 («Italian boutique», 190K). Bio: «Магазин жіночого одягу · Одяг преміум класу ·
Кращі фабрики Італії · Доставка по всьому світу · Передоплата 200 гривень · Повернення немає». No phone/address → Direct.
Their reels have **no captions** → no prices/sizes on the site («Ціну уточнюйте»). Brief 2026-12-02: white onebyone.ua
style, recent photos (fitting-room reels 13 Nov – 2 Dec). Site: **Ukrainian only**, ₴. Port **3072**, Chrome.
Folder `~/Desktop/italian`. GitHub **plvn-code/italian-boutique** (public, `~/.local/bin/gh`). Vercel: vladgogal account, project **italian-boutique-ua** → https://italian-boutique-ua.vercel.app (framework nextjs, SSO off, env NEXT_PUBLIC_SITE_URL). Deploy: `vercel --global-config ~/.vercel-crm deploy --prod --yes` (or `~/Desktop/_ig/ship.sh <folder> italian-boutique italian-boutique-ua`); if the domain doesn't move, `vercel --global-config ~/.vercel-crm alias set <deployment url> italian-boutique-ua.vercel.app`. CLI deploys only; noindex until launch. Commit + push + deploy after each finished task.


**Talk to the user in Russian.** The client section at the top of this file says who the client is, the languages and
the port. Read `docs/STATUS.md` first.

## How the site is put together
- Template source: `~/Desktop/_shoptpl` (white onebyone.ua style, from LAIMA/Brooklyn). Shared code is copied into a site
  with `~/Desktop/_ig/sync.sh <folder>` — it never touches the site's own files:
  `src/lib/site.ts` (facts, languages, currency, chat), `src/content.ts` (all brand copy), `scripts/catalog.py`,
  `src/data/`, `public/`, `src/app/site.css`, icons/OG image, `CLAUDE.md`, `docs/`. Fix shared bugs in the template, then sync.
- Languages: `site.langs` — first is the default (no URL prefix), the second (kz) lives under `/kz/…`.
  Texts are `{ ru, kz }`; `ru` is the **primary slot** (it holds Ukrainian on a Ukrainian site). Interface strings
  are Russian in code and go through `src/lib/ua.ts` on Ukrainian sites (`tr(lang, ru, kz, ua?)`).
- Orders: `/checkout` → `api/orders` → Telegram if `TELEGRAM_BOT_TOKEN`+`TELEGRAM_CHAT_ID`, otherwise the order text is
  sent to the brand's chat (`site.chat`: WhatsApp prefilled; Direct/Telegram/Viber — text copied, chat opened).
- Wordmark = text (`site.logoText`), or a traced PNG via `site.logo` (CSS mask).

## Commands
```bash
./scripts/restart.sh                          # build + restart preview on the port in .port
npm run lint && npx tsc --noEmit              # must stay clean
PY=~/Desktop/nudes/research/.venv/bin/python
$PY -I scripts/prep.py <name>                 # ~/Desktop/_ig/<name>.json → research/ (posts since 2026-09-01)
$PY -I scripts/fetch.py covers|<code>…        # photos → research/raw/<code>_<i>.jpg (CDN links expire in days → re-scrape)
$PY -I scripts/frames.py <code>…              # 10 frames per reel → research/raw/<code>_f0…f9.jpg
$PY -I scripts/covers.py <sheet> · rows.py <sheet> <code>…   # contact sheets → research/sheets
$PY -I scripts/build.py                       # catalog.py + raw → src/data/catalog.json + public/images/{p,ed}
$PY -I scripts/reels.py <code>[:start]…       # muted loops → public/video
$PY -I scripts/brand.py "WORD" "SUBLINE" ed1 ed2 ed3   # icon, apple-icon, OG image
```
`node_modules` → symlink to `~/Desktop/nudes/node_modules`. Raw frames are deleted after a build (low disk).

## Rules
- Only facts from the brand's Instagram (bio, captions, highlights). No invented prices, sizes, addresses, history.
- Cards are 2:3 (`RATIO` in catalog.py); avoid frames with two people or items on hangers when a worn shot exists.
- Never put state-driven classes on a `[data-reveal]` element. Check 390 px and 1440 px (and the second language).
