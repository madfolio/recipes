# Cookbook contributor instructions

These instructions apply to all recipe additions, edits, feedback, corrections, renames and deletions in `public/recipes/` and corresponding index changes.

1. Read the current schema and relevant recipe files from the latest `main`. Check for duplicate IDs and recipes when adding a new recipe.
2. Present the proposed recipe or changes to the user in chat. Flag unknown or ambiguous details; do not invent them. Preserve source credit, ingredient facts and existing recipe content unless explicitly asked to change it. Do not store or publish photographed cookbook pages.
3. Wait for the user's approval of the draft before creating a branch or committing recipe changes.
4. Create a separate branch from the latest `main`. Commit only the approved recipe changes and any corresponding `public/recipes/index.json` updates together.
5. Open a pull request targeting `main`. Return the pull request link and status. Never commit recipe changes directly to `main` and never merge recipe pull requests on behalf of the user. The user reviews and merges them personally.
6. Do not claim deployment until it has been verified. A pending recipe pull request has not been published by the main-branch deployment workflow.

Use `public/recipes/.template.json` for the data format. Keep non-recipe application changes separate from recipe pull requests.
