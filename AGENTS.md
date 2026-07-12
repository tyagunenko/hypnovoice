# AGENTS.md

## Project

Hypnosis Voice Studio is an iPhone-first Expo application that converts relaxation scripts into editable, spoken sessions.

## Priorities

1. Data integrity.
2. Reliable playback.
3. Clear architecture.
4. Small, testable changes.
5. iPhone usability.
6. Privacy and safety.

## Commands

- Install: `npm install`
- Start: `npx expo start`
- Lint: `npm run lint`
- Type check: `npm run typecheck`
- Test: `npm test`

## Architecture boundaries

- Screens coordinate use cases.
- Components render UI.
- Domain modules contain types and pure logic.
- Services wrap platform functions.
- Repositories own persistence.
- Stores hold transient UI state.

## Forbidden

- API keys in the app.
- SQL inside components.
- TTS calls inside components.
- `any` used to bypass typing.
- Silent data loss.
- Medical claims.
- Unrelated refactors.

## Definition of done

A change is complete only when:

- It builds.
- Lint passes.
- Type checking passes.
- Relevant tests pass.
- Error states are handled.
- Documentation is updated when needed.
- `PROGRESS.md` is updated.
