# Saturday kitchen

A static personal recipe book for a single weekly planning session. Choose Saturday–Friday suppers, copy the menu into a physical planning book, then generate a shopping list and go shopping. No account, backend or database is required.

## Hosting

GitHub Pages is intended to host the frontend. In Settings → Pages, select **GitHub Actions** as the source, then merge the deployment workflow into main or run it manually. The expected project URL is https://madfolio.github.io/recipes/ once deployed. The legacy server directory is retained for reference but is not used by this app.

## Local development

Use Node 22.12+.

```sh
npm ci
npm run dev
npx tsc --noEmit
node --experimental-strip-types --test scripts/shopping.test.mjs
npm run build
```

## Weekly planning

Pick seven suppers, optionally adjust portions, and copy the menu. The list updates automatically, combines exact ingredient names with compatible units, groups items approximately by supermarket section, and supports extras. Tick off ingredients you already have; copy/download only the unticked items or print the menu and list. Unknown quantities are flagged rather than assumed zero. Unknown serving counts use original quantities. Recipe names and units that differ may need manual reconciliation. The draft uses sessionStorage (with an in-memory fallback); it survives a refresh in the same tab but has no permanent history or synchronization. Start a new week clears the draft.

## Recipe review policy

All recipe additions and edits (including cooking notes, ingredient changes, source corrections and deletions) must be made on a separate branch and submitted as a pull request targeting `main`. Show the proposed recipe or changes before writing them. Only after approval, commit the approved changes and open the pull request. Never commit recipe changes directly to `main`, and never merge a recipe pull request on the user's behalf; the user reviews and merges it. Update the recipe index in the same commit when adding, removing or renaming files.

## Add recipes

Create a uniquely named JSON file from `public/recipes/.template.json` and add the filename to `public/recipes/index.json` in the same commit. Use the Add recipe page to copy the import instructions, then attach a photograph of a cookbook page in ChatGPT (or supply recipe text). ChatGPT can transcribe ingredient facts, write the method in your own wording, flag unclear details, and create the JSON/index update after review. The website itself does not store or process photos. Use null for unknown amounts, times or servings; preserve source information when available and only publish content you have rights to share. The repository and Pages site are public.

## Cooking and feedback

Open any recipe for a mobile-friendly ingredient list, serving adjustment, method and cooking checklists. The recipe intro displays the existing description and context, plus optional personal notes. After cooking, enter feedback in the recipe page and copy the update request into ChatGPT. Review the proposed wording before opening a pull request for the revised JSON. Feedback becomes part of the published collection only after the user merges it and the site redeploys; no server or browser GitHub token is required.

## Long-term cookbook

See [ROADMAP.md](ROADMAP.md) for the full user stories and a future print-ready cookbook export. The JSON collection is the source of truth; the physical planning book remains the source of meal history.

Existing recipes and images remain unchanged. The meal planner has no dependency on the old server.
