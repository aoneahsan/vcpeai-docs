# Search-console fix log — vcpeai-docs (vcpeai-docs.aoneahsan.com)

Newest entry first, one section per filed issue. This folder is excluded from the published site
(`docusaurus.config.ts` docs `exclude: 'search-consoles/**'`), and the build contract fails if it is ever published.
`live-verified` is ours; `indexed` belongs to Google. The website half is in `aoneahsan/video-controls-plus-extension`
→ `docs/search-consoles/fix-log.md`.

## vcpeai-docs#1 — three open boxes: compare pages, 19 other pages, docs home · 2026-12-20

Status: live since 2026-12-20, commit `8c23bca`, gh-pages `52c7a148`. Seen at 1440 and 390, light and dark; live pages match the build; IndexNow 200.
Live proof for every row: live 2026-12-20. No page was set to `noindex` or removed. The pages were read as built HTML, not in a browser.

| Box | What was wrong | Fix (file:line) | Check |
|---|---|---|---|
| Docs home distinct from the product home | The home opened with the product site's tagline, and its section cards stayed in English in nine languages | `src/pages/index.tsx`, `src/data/home.ts`, `src/data/home.json` and `i18n/*/code.json`: own 187-word introduction, four first steps, ten guides by job, five questions with FAQPage, a visible date, links to the product home, plans and install page, in ten languages | `plugins/seo-contract.ts:62` (500 words, FAQPage, links, every question readable) |
| 3 compare pages | Already carry price, sources, "Which one fits you", the checked date and a nofollow link to the rival's own page; long titles were cut in results | `src/theme/ThemeProvider/TitleFormatter/index.tsx` keeps every title at 70 characters or fewer. No rival fact was changed here | titles at most 70 and unique per language |
| Rival facts copied by hand | Each compare guide kept its own copy of the prices, the feature rows and the check date, in ten languages, so a refresh of the comparison data reached none of them | `yarn compare:data` (`src/data/comparison-data.ts`) copies the printable facts into `src/data/competitors.json` and stamps each guide's front matter date before every build; `src/components/compare/index.tsx` draws the check date, the price table and the rows from that file; the 180 guides are now `.mdx` and call it. Words for the tables are in `i18n/*/code.json` (`compare.*`). Facts refreshed to 2026-12-20; one row moved (Magic Actions for YouTube, Chrome: partly → yes) and its sentence is corrected in the nine languages that had it | `yarn compare:data --check` (copy and dates match the source) and `--built` (every built guide shows each price, its terms, the rows, nofollow sources and the date, in ten languages) |
| 19 other pages | Four release notes linked no guide; the website-tours guide linked no other guide | One closing line with translated guide links in `blog/*15-2-0.md`, `*15-3-0.md`, `*16-0-0.md`, `*16-3-0.md` and `docs/getting-started/website-tours.md`, in ten languages. The other pages already had a subject of their own and at least two guide links, so their words and dates stay | sitemap and link checks |

Also in this pass:

- The "More from Zaions" band shows the 19 main products in the roster's order and `/ecosystem` shows all 24; every product has a line written for these docs. `src/data/ecosystem.json`, `src/components/ecosystem/Showcase.tsx`, `src/data/ecosystem.ts:31`.
- The footer links the product's project page (`docusaurus.config.ts:528`). One `@id` per person and organization on every page; Team and yearly offers added (`plugins/site-json-ld.ts`).
- Product and home dates in the sitemap come from the date their words changed (`src/data/ecosystem.json` `updated`, `src/data/home-updated.json`).

The contract was seen failing on 10 planted defects, one for each new check, and passing once each was restored.

The comparison check was seen failing on a planted price ($19 for a $9 plan: `--check` named the stale copy, `--built` named the page in all ten languages) and on a source price with no source, and passing once each was restored.

Found while looking at the pages: the header's language menu sat under the Get button in eight of ten languages. `src/css/custom.css` now drops links by measured width; no two header items touch at twelve widths from 1000 to 1920.

### Pending

| Item | Why | Next |
|---|---|---|
| Live proof, "Validate fix" | needs the deploy | curl the pages above, then the console |
| Hand-written lines in `docs/compare/` | the paragraph above each rows table still names, by hand, the rows a rival's pages are silent on, and "Which one fits you" is hand-written | reread those two places when a refresh moves a row |
| Ecosystem detail paragraphs | all 24 products still use the same longer paragraphs as the product website; only the card lines differ | rewrite for this site |

## 2026-11-28 link-law build gate — published HTML verified

The fresh 134-page docs output has zero followed third-party links and zero nofollow links to our own products, stores or packages. Source `801669c` makes `plugins/seo-contract.ts` check rendered anchors on every page, using the product roster and five canonical platform URLs while excluding Docusaurus's diagnostic script string. It caught the install guide's old Chrome listing URL; the guide now points at the canonical listing. A planted missing `nofollow` in the built API page made the gate fail; restoring the file made it pass. GitHub Pages `e853065` serves the install guide, API guide and home at HTTP 200, each byte-identical to the fresh local build; their SHA-256 values are `036069b8a2006aea2a548cb08be1f3a3da0677f21d579f9ff17e1e114a3aa46e`, `e44184aa2fe6525ec567ec1d9bd59f7849c952d5435fe4fe609963015a24d10c` and `10044efb8db957f1a9b546a0239a51fb0da4d3d465c8849992f7ddc5775a1985`. IndexNow accepted the changed install URL with HTTP 200. Browser rendering and search-console indexing remain desktop task `VCP-DESKTOP-001`.

## 2026-11-28 API spec links and localized preview — live HTML verified

The built API guide followed two external Supabase OpenAPI links. Source `0056045` gives both links `nofollow noopener noreferrer` and opens them in a new tab. A fresh English build and typecheck passed. GitHub Pages `81efaf5` serves `/docs/developers/api/` with both relation sets; its SHA-256 `05326b4e58b1ec708850d0a5578bf366a0467833d7bafbf4160b3956c77423a4` matches the local build. The home and `/ecosystem/achat/` also answered 200 and matched byte for byte. The public IndexNow key file matched the local key; one changed API URL was submitted and accepted with HTTP 200. This is publication and transport evidence; the desktop session still owns browser rendering and search-console outcomes.

The `zh-Hans` preview also builds: its sitemap date mapper recognizes locale-prefixed code pages, and the output gate recognizes the locale's 404 and search pages. Its 268 HTML files pass the build contract. `zh-Hans` remains unpublished and its draft messages are still English; no translated or indexed result is claimed.

## 2026-11-27 Standard Webhooks link — published, browser proof delegated

The emitted Developers webhooks page followed a third-party Standard Webhooks link. Docs source `2a3c479` now emits `rel="noopener noreferrer nofollow"` for the external link opened in a new tab. `yarn typecheck && yarn build` passed. GitHub Pages branch commit `6aaf776` serves `/docs/developers/webhooks/` at HTTP 200 with SHA-256 `b58b7dc5f4f9d2352081e6b93b99aa1dd5e12d137b27191d4a2c48fe949364f9`, byte-identical to the local output; the live HTML carries all three relation tokens. This proves transport and emitted HTML; desktop task `VCP-DESKTOP-001` owns browser and search-engine outcome. Own store, package and product links remain followed.

## 2026-11-27 later source checkpoint — comparison facts refreshed; console outcome unknown

The product comparison roster was rechecked across all 21 rivals at `video-controls-plus-extension` commit `630362e`. Eighteen compare pages in this docs source now carry the 27 November source date and the corrected Video Download Helper **$9/year and $17 for life** observation; the earlier same-day $19/$39 observation remains recorded below because the vendor page may vary by context. Magic Actions' "Speed Booster" is preloading, not playback-rate control, so its page now describes video filters instead. The docs build passes its 110-page search contract. This change still needs the browser-render gate, publication and live proof. No GSC, Bing or Yandex indexing verdict is inferred.

## 2026-11-27 earlier recheck — source live; console outcome still unknown

The earlier entry below is a pre-deploy snapshot. The docs home and `/docs/compare/video-downloadhelper/` answered 200 on 27 November, each with one raw `<title>`, `<h1>` and canonical. An earlier official premium-page observation showed $19/year and $39 for life; the later source checkpoint above records the fresh $9/$17 observation and asks for visual price context. The root `SEARCH-ENGINE-DESKTOP-HANDOFF.md` asks a logged-in desktop session for GSC, Bing, Yandex and analytics evidence. No indexed result is claimed from the source or HTTP checks.

## vcpeai-docs#1 — [SEO][URGENT][PENDING] URL-level indexing + AEO fix list (audit 2026-11-27) · 2026-11-27 · commit `d1e0b94` (gh-pages `cf7db96`)

Live-verified 2026-11-27, google-pending (IndexNow 200 for every sitemap URL): `/docs/white-label` → 301 to the slashed
form; WebSite, Person, Organization and SoftwareApplication in the home page's raw HTML; 0 unslashed URLs in
`sitemap.xml`.

Status: **built and contract-verified locally; deploy and live retest pending** (GitHub Pages publish is the main
session's). Google outcome: google-pending. Also answers video-controls-plus-extension#3 body 5 and its AEO comment.

| Box | SA | What was wrong (evidence) | Root fix (file:line) | Contract test | Live proof (after deploy) |
|---|---|---|---|---|---|
| 1 · trailing-slash 404 | SA-P26 | `curl /docs/white-label/` → 404, `/docs/white-label` → 200 (probed 2026-11-27); `trailingSlash: false` wrote `page.html` | `docusaurus.config.ts:264` `trailingSlash: true`; sitemap ignore patterns in the slashed form `:391`; `static/llms.txt` links slashed; the website's links into these docs slashed (website fix-log) | `plugins/seo-contract.ts:87` (`checkBuild`: config is `true`, every page is `<route>/index.html`, canonicals and sitemap slashed) | R1 |
| 2 · home not indexed | SA-P32, P20 | the landing page's description was the shared tagline and the page held only section cards | `src/pages/index.tsx:10` (own description in this product's numbers), `:15` (four facts with their pages: 0.1x–16x, Ctrl + Alt keys, 62 · 52 · 48 extras, what needs an account), `:59` (credit naming Zaions and Ahsan Mahmood, do-follow, plus a link to the website's guides); the website guides and docs platform pages now link both ways | `seo-contract.ts:46` (one title, description, `<h1>`, self-canonical) | R2 |
| 3 · 3 compare pages | SA-P32 | pages had dated prices and sources but no "who should pick which" | each of the 17 `docs/compare/<rival>.md` pages gains "## Which one fits you" from the hub's verified `strongerThere` / `strongerHere` (checked 2026-11-07), `last_update` 2026-11-27 | `seo-contract.ts:46` | R3 |
| 4 · 7 white-label pages | SA-P32 | the pages read like the fleet template | `docs/white-label/what-you-get.md:22` ("What the Video Controls Plus build is made of": WXT MV3/MV2 build, the 62/52/48 registries, the connect-by-code sign-in, the companion website, the backend), `docs/white-label/faq.md:33`, `:37` (product-specific questions); dates 2026-11-27 | `seo-contract.ts:46` (no `noindex`) | R3 |
| 5 · 8 tag pages | SA-P32, P31 | `/docs/tags/*` lists generated from front-matter tags, noindexed by two theme wrappers | tags removed from all 13 pages; `onInlineTags: 'throw'` `docusaurus.config.ts:345`; the noindex wrappers `src/theme/DocTagsListPage`, `src/theme/DocTagDocListPage` deleted; every old tag URL redirects to the page that covers it: `plugins/seo-redirects.ts` (`@docusaurus/plugin-client-redirects`, `docusaurus.config.ts:289`) | `seo-contract.ts:87` (no tag page in the output or sitemap, every redirect written and its target exists) | R4 |
| 6 · feeds / llms.txt / .md mirrors | SA-P33 | the docs publish no `.md` mirror (`/docs/intro.md` → 404); the four URLs are feeds, `llms.txt` and the sitemap | none needed: feeds and `llms.txt` "crawled, not indexed" is expected; GitHub Pages cannot send headers | — | R5 |
| 7 · `/feed.xml` duplicate without canonical | SA-P33 | `/feed.xml` was a byte copy of `/changelog/rss.xml` with no self reference | `docusaurus.config.ts:248` writes `/feed.xml` with `<atom:link href=".../feed.xml" rel="self">` | `seo-contract.ts:87` (feed self link) | R5 |
| 8 · 19 other pages | SA-P32 | — | every page is in the sidebar and `/sitemap`; the platform pages now link the website's per-feature guides (`docs/platforms/youtube.md`, `netflix.md`, `linkedin.md`) and the website guides link back; `lastmod` stays the page's git or `last_update` date | `seo-contract.ts:87` (sitemap URLs exist) | R2 |
| 9 · AEO: no JSON-LD | SA-P30 | no `application/ld+json` in the raw HTML | `plugins/site-json-ld.ts` (WebSite, Zaions Organization, Ahsan Mahmood Person with `sameAs`, SoftwareApplication with Free/Pro offers), emitted on every page by `docusaurus.config.ts:331`; `static/llms.txt:68` "Who builds this" | `seo-contract.ts:46` (all four types in every page's initial HTML, every block parses) | R6 |

Overruled by owner law (2026-11-27):
- Box 4 "add `noindex,follow` to white-label pages and drop them from sitemap.xml" → they stay indexable and in the
  sitemap, made specific to this product (link law).
- Box 5 "add `noindex,follow` to tag pages" → tag pages are switched off and their addresses redirect.
- Box 6 "send `X-Robots-Tag: noindex`" → nothing to send: no `.md` mirror exists, and GitHub Pages has no headers.
- Box 1 option (a), a script in `404.html` → never; `trailingSlash: true` gives real 301s.

### Pending at original issue filing (superseded where the later checkpoints say so)

| Box | Why not done | Who | Next action |
|---|---|---|---|
| Deploy | publishing is the main session's | main session | `yarn build` (ends with the contract), then publish `build/` to `gh-pages` by fast-forward push (never `docusaurus deploy`) |
| Box 3 data age | competitor facts were checked 2026-11-07; the refresh is due | comparison-hub run | refresh `docs/comparison-hub/competitors.json` in the product repo, then the "Which one fits you" sentences here |
| Box 2 inbound link from aoneahsan.com | the portfolio project page is another repo | owner / portfolio session | link `https://vcpeai-docs.aoneahsan.com/` from the Video Controls Plus project page with descriptive text |

### Retest

```bash
D=https://vcpeai-docs.aoneahsan.com
# R1: both forms of sitemap URLs answer 200 or 301 → 200
for u in $(curl -s $D/sitemap.xml | grep -o '<loc>[^<]*' | sed 's/<loc>//' | head -20); do printf '%s %s %s\n' "$u" "$(curl -s -o /dev/null -w '%{http_code}' "$u")" "$(curl -s -o /dev/null -w '%{http_code}' "${u%/}")"; sleep 0.3; done
curl -s -o /dev/null -w '%{http_code}\n' $D/docs/white-label/    # 200
# R2: home has its own description and one canonical
curl -s $D/ | grep -o '<meta[^>]*name=description[^>]*>' ; curl -s $D/ | grep -c 'rel=canonical'
# R3: compare and white-label pages are indexable and carry their new sections
curl -s $D/docs/compare/video-player-extension/ | grep -c 'Which one fits you'; curl -s $D/docs/white-label/what-you-get/ | grep -c 'build is made of'; curl -s $D/docs/white-label/ | grep -c noindex   # 1, 1, 0
# R4: old tag URLs redirect (meta refresh on GitHub Pages) and are out of the sitemap
for t in buyout faq license licensing renewal updates verify white-label; do curl -s $D/docs/tags/$t/ | grep -o 'url=[^"]*' ; done; curl -s $D/sitemap.xml | grep -c '/docs/tags'   # 0
# R5: feed.xml names itself
curl -s $D/feed.xml | grep -o '<atom:link[^>]*>'
# R6: JSON-LD in the initial HTML
curl -s $D/ | grep -o '"@type":"\(WebSite\|Organization\|Person\|SoftwareApplication\)"' | sort -u
```

### 2026-11-27 ecosystem publication checkpoint

Docs source `a8ebb96` was published as `9db4072` on `gh-pages`. `/ecosystem/`, `/ecosystem/achat/`, `/about-developer/` returned HTTP 200 and each live HTML response was byte-identical to the corresponding local production output. This establishes publication and asset identity only. The logged-in desktop session owns 1440/390 visual behavior and GSC, Bing, Yandex and analytics results in the root `SEARCH-ENGINE-DESKTOP-HANDOFF.md`; no indexing or visual pass is inferred.

### 2026-12-21 · seo-submit · docs

- IndexNow: 1080 addresses, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-21 · seo-submit · docs

- IndexNow: 1080 addresses, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: 1080 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)
