# Target Profile Overview

This repository can be used in repository mode or skill bundle mode. These are different deployment shapes.

## A. Codex Repository Mode

Use this profile when Codex works inside this repository.

- Uses `AGENTS.md` as repo-level guidance.
- Uses repository files directly.
- Best for editing, validating, and maintaining the interview-first Discovery-to-Harness skill source.

## B. Claude Code Repository Mode

Use this profile when Claude Code works inside this repository.

- Uses `CLAUDE.md` as project memory.
- Uses `AGENTS.md` as cross-agent reference.
- Uses repository files directly.
- Best for Claude Code maintaining the source library and validators.

## C. OpenAI / Agent Skills Bundle Mode

Use this profile when preparing a reusable skill bundle.

- Uses top-level `SKILL.md`.
- Must keep supporting folders available.
- Best for installing as a reusable skill bundle where `SKILL.md` is the skill entrypoint.

## D. Claude Agent Skills Bundle Mode

Use this profile when preparing a Claude Agent Skill-compatible bundle.

- Uses top-level `SKILL.md`.
- Must keep supporting folders available.
- Best for Claude skill installation or upload where `SKILL.md` is the skill entrypoint.

## Clarifications

- Repository mode and Skill bundle mode are different.
- `AGENTS.md` and `CLAUDE.md` are repo-level entrypoints.
- `SKILL.md` is the skill entrypoint.
- Do not duplicate runtime content into entrypoints.
- Keep the skill interview-first. Agent execution is downstream handoff readiness only.
- Run `npm test` before copying, installing, or modifying any target profile.
