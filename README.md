# Seven Seconds: Laws of Cricket

This is the Laws of Cricket edition of Seven Seconds. A player sees an original prompt about cricket laws, decisions, scoring, dismissals, officials or fair play and has seven seconds to name three answers.

The edition contains 150 unique prompts for players, officials and cricket fans. Research sources and the applicable law-edition note are documented in [`docs/CONTENT_SOURCES.md`](docs/CONTENT_SOURCES.md).

This game is a conversation and learning aid, not an official ruling. The MCC Laws and the playing conditions governing the particular competition take priority.

## Create a themed edition

Each edition changes only:

1. `theme.json` — title, audience, sharing text, accent colour and asset paths.
2. `prompts.csv` — exactly 150 reviewed, unique prompts.
3. `assets/background.png` — an original portrait background designed around the interface safe area.

The game engine, interface and audio assets remain unchanged unless an improvement is intended for every edition.

See [`docs/EDITION_WORKFLOW.md`](docs/EDITION_WORKFLOW.md) for production and [`docs/PROMPT_QUALITY.md`](docs/PROMPT_QUALITY.md) for editorial acceptance.

## Validate an edition

Run `node scripts/validate-edition.mjs`. It checks configuration, asset paths, prompt count, duplicates and basic prompt form before publication.
