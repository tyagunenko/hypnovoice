# ADR-001: Local-First Personal MVP

## Status

Accepted

## Context

The first release is a private iPhone MVP for personal script creation and playback. User scripts are sensitive and should not leave the device without explicit action.

## Decision

The app will store scripts, settings, session metadata, and playback progress locally. Phase 0 includes no backend and no embedded service credentials.

## Consequences

- The app can work without an account.
- Later neural text-to-speech work must keep provider credentials server-side.
- Repository and migration boundaries are required before persistence features are added.
