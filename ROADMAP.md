# Our kitchen — product direction

## Principles

- A household cookbook and Saturday planning tool, not a household management service.
- Static GitHub Pages hosting; no backend, accounts, paid API or permanent meal-plan database.
- Recipes are durable, version-controlled JSON; the paper planning book is the meal history.
- All additions and changes to recipes require a pull request for the owner's review and manual merge. No direct commits to main or automatic merges.
- A photo is an input for recipe transcription, not a requirement for recipe illustrations or a photo library.
- Personal notes, source attribution and the method should be useful both on screen and in a future printed cookbook.

## User stories and acceptance criteria

| Story | Acceptance criteria | Scope |
| --- | --- | --- |
| Saturday meal planning | Choose Saturday–Friday meals, adjust portions, copy a compact menu to the physical book, reset the temporary draft. | Core |
| Shopping | Automatically aggregate ingredients across selected meals; scale compatible quantities; flag unknowns; group by supermarket category; cross off cupboard items; copy, download or print remaining items. | Core |
| Cooking | Open a recipe quickly on a phone/tablet; prominent quantities and method; optional serving adjustment and checkboxes; no planner distractions. | Core |
| Cooking feedback | Capture tips, comments and what to change; review a suggested revised intro or notes; submit approved feedback as a pull request to the recipe JSON. Existing quantities/method stay unchanged unless explicitly requested. | Core; ChatGPT/GitHub handoff |
| Recipe upload | Photograph a recipe or supply text; convert to schema, preserve source and flag uncertainty; review; commit the new recipe and index together on a separate branch and open a pull request; refresh after deployment. No photo is retained by the site. | Core; ChatGPT/GitHub handoff |
| Printed cookbook | Select recipes by tag, chapter or custom order; generate a consistent title page, table of contents, ingredients, methods, personal introductions, source credits and print-friendly pagination. Export a PDF or printable layout. | Long-term, not an MVP requirement |

## Data model

Existing fields stay supported. Optional additions: `notes` (array of personal cooking notes) and `sourceReference` (book, author, page or other human-readable credit). The existing `context` field can hold an edited introductory paragraph informed by cooking feedback. Keep the original recipe description separate from personal experience where possible. Unknown numeric metadata stays null rather than invented. Recipe photos are optional legacy assets, not a new workflow.

## Implementation boundaries

The static site can calculate quantities, hold an ephemeral plan and render the recipes. It cannot securely commit to GitHub or perform AI photo transcription without an external service. For the MVP, ChatGPT with connected GitHub access is the editing tool; the site provides copyable instructions and a feedback handoff. There is no GitHub token in the client bundle. Permanent recipe updates must be approved before a branch commit, submitted as a pull request, and manually merged by the owner before triggering a Pages rebuild. Public hosting means only content appropriate and licensed for publication belongs in the repository.

## Future print export

Use the same JSON files rather than maintain a separate manuscript. Add a curated recipe selection and chapter ordering, then a reproducible PDF/print pipeline when enough personal notes and recipes have accumulated. Test long methods, split pages, missing metadata, source credits and page numbering. Existing single-recipe print remains available in the meantime.
