# Our kitchen

A personal recipe book and Saturday–Friday supper planner built with React, TypeScript and Vite. The original recipes are in `public/recipes/`.

## Run locally

Use Node.js 22.12+ (or a compatible newer LTS).

```sh
npm ci
npm run dev
```

The existing development planner uses the Express server in a second terminal:

```sh
cd server
npm ci
npm run dev
```

Check `server/package.json` for other server commands. The server defaults to port 4000; do not expose the unauthenticated planner API to the public internet.

## Build and preview

```sh
npx tsc --noEmit
npm run build
npm run preview
```

The `dist/` directory can be hosted on a static site, including GitHub Pages. Hash routing and base-relative recipe assets support project subpaths. No Pages deployment has been configured in this change.

Production builds use browser-local meal plans by default; these are not synced between devices and do not migrate existing server plans. To retain server-backed plans, set `VITE_API_BASE_URL` at build time to a reachable, appropriately protected API origin (HTTPS when the site is HTTPS). Local development retains the existing port-4000 API.

## Add a recipe

Copy `public/recipes/.template.json` into a new uniquely named JSON file. Set its unique id and title, ingredients, method, tags and source if known, then add its filename to `public/recipes/index.json`. Store photos in `public/uploads/` and use an image path such as `/uploads/photo.jpg`. Use null for unknown amounts or times; do not invent them.

## Features and limits

- Browse, filter by tag, search ingredients and titles, or rank recipes by matching pantry terms. Pantry matching is a simple token-based heuristic, not a complete ingredient availability check.
- Scale numeric quantities on recipes with a known serving count. Cooking steps and times are not adjusted.
- Check off ingredients and steps while cooking, and print recipes.
- Select or drag meals into the weekly plan; previous weeks remain read-only.
- Generate a shopping checklist, copy it or download as text. Quantities use each recipe's original serving count; equivalent units and differently worded ingredients are not converted or merged. Checklist ticks are session-only.
- No account, authentication, household synchronization or nutrition calculation is included.
