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

## Add recipes

Create a uniquely named JSON file from `public/recipes/.template.json` and add the filename to `public/recipes/index.json` in the same commit. ChatGPT with GitHub access can prepare and commit a recipe from text supplied by the user. No photo upload or OCR service is needed. Use null for unknown amounts, times or servings; preserve source information when available and only publish content you have rights to share. The repository and Pages site are public.

Existing recipes and images remain unchanged. The meal planner has no dependency on the old server.
