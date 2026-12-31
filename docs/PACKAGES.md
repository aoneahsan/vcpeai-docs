# Packages

Last checked: 2026-11-28 (added the latest stable self-hosted Noto variable fonts for Simplified Chinese, Japanese and Hindi). The Node 26.13.1 fleet pass was 2026-11-16. This site uses Yarn 4 and keeps one `yarn.lock`. Internal record: excluded from the site by `exclude` in `docusaurus.config.ts` since 2026-11-16 (before that it was published at `/docs/PACKAGES`).

| Group | Packages | Purpose |
|---|---|---|
| Site | `@docusaurus/core`, `@docusaurus/faster`, `@docusaurus/preset-classic`, `@docusaurus/theme-common`, `@docusaurus/plugin-content-docs` 3.10.2 | Static docs and search pages |
| Search and content | `@easyops-cn/docusaurus-search-local` 0.55.3, `@mdx-js/react` 3.1.1, `prism-react-renderer`, `clsx` | Local search, MDX, code blocks and class names |
| UI | `react`, `react-dom` 19.3.1 | Page rendering |
| Locale typography | `@fontsource-variable/noto-sans-sc` 5.3.1, `@fontsource-variable/noto-sans-jp` 5.3.1, `@fontsource-variable/noto-sans-devanagari` 5.3.0 | Self-hosted script fonts, selected by the HTML language; Unicode ranges load the needed glyph subsets |
| Build and types | TypeScript 7.0.2, Docusaurus aliases and React types | Source checks and static build |

TypeScript 7 uses this site's own `tsconfig.json`. The removed `baseUrl` setting from `@docusaurus/tsconfig` is no longer inherited. The build and typecheck both pass. Direct Docusaurus peers are declared for the search plugin.

## 2026-12-31: every package at its latest

- **`package.json`:** 5 updated; majors: `@fontsource-variable/noto-sans-devanagari` 5.3.2 → 6.0.1, `@fontsource-variable/noto-sans-jp` 5.3.2 → 6.0.2, `@fontsource-variable/noto-sans-sc` 5.3.2 → 6.0.2.
- Node 26.15.1; indirect packages refreshed inside their ranges.
- `rtlcss` stays at 4.5: 4.6 silently drops the right-to-left layout in Docusaurus 3.10.
- This section replaces older notes below that say otherwise.

## Resolutions (2026-12-22)

Docusaurus 3.10 still asks for releases with published vulnerabilities, so `package.json` lifts them: `tinypool` 2, `serialize-javascript` 7, `css-what` 8, `parse5` 8, and `uuid` 11 and `websocket-driver` 0.8 under `sockjs`. The full build (all ten languages, search index, contract checks) passes on them.

- **Re-check when:** Docusaurus or the search plugin is upgraded.
- **Remove:** delete an entry, install, and keep it out when `yarn npm audit --all --recursive` stays clean.

## Open advisories, no compatible fix (2026-12-23)

`yarn npm audit --all --recursive` reports `domutils` up to 4.0.2 (2.8.0 through `css-select` 4, 3.2.2 through `cheerio` 1.2.0) and the
deprecated `whatwg-encoding`. The advisories are about very large or deeply nested documents. These packages run only while the
site is built, on our own pages, and nothing of them reaches a visitor.

- **Re-check when:** `cheerio`, `css-select` or Docusaurus is upgraded.
- **Tried 2026-12-24:** forcing `domutils` 4.1.2 stops the build, `cheerio` 1.2.0 in the search plugin can't use it.
- **Remove:** take the version that asks for a fixed `domutils`, run the build and the audit, then delete this section.

## Workaround — `NODE_OPTIONS=--no-experimental-webstorage` in `build`

- **Why:** on Node 26, Docusaurus 3.10's SSG renderer loads through the `eval` package, which copies every global; reading
  Node's experimental `localStorage` getter prints an `ExperimentalWarning`. The build must print zero warnings. The flag
  removes that global; the docs never use it at build time.
- **Re-check when:** Docusaurus is upgraded, or Node's web storage leaves experimental status.
- **Remove:** drop the prefix from `build`, run `yarn build`, and confirm no `ExperimentalWarning` line.
