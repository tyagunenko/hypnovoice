# Architecture

HypnoVoice is an Expo Router application built for an iPhone-first personal MVP.

## Boundaries

- `app/` contains route screens that coordinate user flows.
- `src/components/` contains reusable rendering components.
- `src/domain/` contains typed business entities.
- `src/services/` wraps platform capabilities and side effects.
- `src/repositories/` owns persistence contracts and later SQLite access.
- `src/state/` contains transient UI state.
- `src/validation/` will contain runtime validation schemas.
- `src/utils/` contains pure helpers.
- `src/constants/` contains product defaults and safety copy.

## Phase 0 decisions

- Expo Router is configured as the app entrypoint.
- Placeholder screens are intentionally thin and contain no business logic.
- SQLite, text-to-speech, audio, and ambience are deferred to later phases.
- Safety copy is present from the first navigable build.

## Verification

Every phase should run linting, type checking, tests, and the app before the next phase begins.
