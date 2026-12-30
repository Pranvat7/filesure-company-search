# FileSure company search

[Open the live company search](https://sonic-zinc-eqdvz8v.tmp.now/)

A browser-based directory for the 600 fictional Indian companies in [the supplied CSV](public/companies.csv). Search by a current or former name, or a Corporate Identity Number (CIN). Use state and status together to narrow results. Each company has its own record, even when the registered name, state and status coincide.

## Run locally

Use Node.js 22.12 or later and npm. From the project root, run

```sh
npm ci
npm run dev
```

Open the local address Vite prints. The hosted build fetches the CSV over HTTP. Opening the source `index.html` directly will not load the directory.

### Open a copy without a server

After `npm ci`, run `npm run build:offline`. Double-click the resulting `FileSure.html` in the project root. It includes all 600 records, the application, fonts and graphics. No login or internet connection is required. Browser storage and clipboard permissions for local files vary by browser. Rebuild the file after changing the code or data.

## Try the search

| Input | Expected behaviour |
| --- | --- |
| `Manthan Logistics Private Limited` | Five exact registered names come first under Relevance. |
| `ManthanLogistcs` | Seven companies match despite a missing space and letter. Filter by Telangana and Active to compare the two companies incorporated in 1997 and 2000. |
| `Everline Foods` | Quillon Agro India Private Limited appears with its former name highlighted. |
| `Lotusfield Healthcare Pvt Ltd` | Two former names and one equivalent current name appear. |
| `U91543WB1991PTC100411` | One exact CIN identifies the West Bengal company. |
| `U91543WB1991PTC100412` | A warning prompts the user to check the one-digit difference. |
| `xyzabcdef123456` | A recovery message offers a fresh search. |

Press `/` to jump to search and Escape to clear the field. Results update while you type. Select a company name to open its details. The copy button copies the CIN. Bookmarks are stored by CIN in this browser's local storage. When that storage is blocked, bookmarks last for the current page session.

## How it works

- [companies.ts](src/lib/companies.ts) loads and validates the CSV using Papa Parse. A missing required column, unreadable value or duplicate CIN produces a retry screen. The source has 600 unique CINs, 424 distinct current names and 90 nonempty former names.
- [search.ts](src/lib/search.ts) prepares normalised current and former names once. Each row keeps the best match and its source. The original spelling and punctuation stay visible. Literal matches outrank equivalent spellings, prefixes, substrings and approximate matches. Within a tie, current names come first, then CSV order.
- A name search expands common legal abbreviations, folds case and handles punctuation. It allows word reordering and at most two edits across terms. Insertion, deletion, substitution and an adjacent swap count as one edit each. Terms shorter than three characters have no fuzzy expansion. For joined words, the matcher also checks prefixes ending on word boundaries.
- Every number in the fixture has 21 characters. The app treats queries containing digits as number lookups, accepts partial numbers and flags one-edit differences near full length. This assumption would need revisiting for company names containing digits or a different identifier format.
- [App.tsx](src/App.tsx) combines the ranked results with state, status, sort order and pagination. Changing the query or filters resets the page. Empty input lists the directory. A query over 120 characters prompts the user to shorten it.
- [Company.tsx](src/components/Company.tsx) displays each record as a table row on wide screens and a card on small screens. Dates use UTC to avoid shifting a day between time zones. Capital uses Indian digit grouping in rupees.

The CSV is about 61 kB. Searching it locally keeps queries in the browser and requires no API or database. A small distance function gives explicit control over legal suffixes, number suggestions and the match explanation. For a national registry, move data storage and indexed search to a server and return only a page of results.

## Verification

```sh
npm test
npm run test:dataset
npm run build
npx playwright install chromium
npm run test:browser
```

- Vitest covers ranking, duplicates, spelling changes, exact and approximate CINs, filters, sorting, invalid data and unrelated inputs.
- The dataset check runs 3,960 lookups and verifies that the expected company appears. It checks retrieval across the fixture. It does not measure how many additional results are relevant.
- Playwright exercises the production build, including the clipboard, dialogs, saved records, search, filters, error recovery and layouts from 320 to 1440 pixels. Axe checks for common accessibility failures on the initial list at desktop and phone widths. For an existing Chromium installation, set `CHROMIUM_PATH` to its executable path.

A regression test captures a real failure. Removing the space from `Manthan Logistcs` used to produce zero matches because the spelling check compared a joined query with individual words. Comparing the joined query with complete word prefixes fixed that case and the corresponding former-name case `EverlineFods`.

## Static build

Run `npm run build` to type-check and create `dist/`. Run `npm run preview` to check the build locally. A static host can serve the contents of `dist/` with no environment variables or server-side functions. The CSV, font, icons and AI-generated Mumbai waterfront illustration are served locally. Only the sample records in the supplied CSV are included.
