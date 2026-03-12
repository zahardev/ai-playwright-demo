# TestAIPlaywright

## Overview

Research and proof-of-concept project for integrating Playwright CLI as a browser automation tool for Claude Code. Enables Claude Code to interact with web applications directly — navigate pages, click elements, capture JS errors, and take screenshots — without relying on user-provided screenshots.

Primary integration target: **TransLitera** project (Ukrainian-English dictionary app).

## Technology Stack

| Category | Technology |
|----------|------------|
| Language | TypeScript / JavaScript |
| Runtime | Node.js |
| Tool | Playwright CLI (`@playwright/cli`) |
| Browser Engine | Chromium (headless) |
| Package Manager | npm |

## Project Type

### CLI Tool / Integration
- Entry point: Playwright CLI (globally installed)
- Purpose: Browser automation for Claude Code subagents
- Mode: Headless by default, headed when visual observation needed

## Key Features

- Navigate to URLs and interact with web pages
- Click elements, fill forms, interact with UI
- Capture JavaScript console errors and network failures
- Take screenshots and return visual results
- Run in headless or headed mode
- Execute across multiple parallel subagents
- Accessibility tree saved to disk (low token cost)

## Architecture

```
Playwright CLI (global)
  ├── Claude Code skill (translates natural language → Playwright commands)
  ├── Chromium browser engine (headless)
  └── Accessibility tree output (on disk, compact summary to Claude)
```

## Project-Specific Safety Rules

**NEVER run without explicit permission:**
- `npm uninstall -g` — global package removal
- Any command that opens a headed browser on a remote/shared machine
- Commands that modify TransLitera production data during testing

**ALWAYS verify before:**
- Running Playwright against external/production URLs
- Installing global npm packages
- Modifying Claude Code skill configurations

## Task Naming Convention

Task files in `.aicontext/tasks/` should follow this pattern:

`{version}-{task-name}.md` (e.g., `1.0.0-setup-playwright.md`)

**How to determine the prefix:**
- Source: Manual — user provides the version
- Starting version: `1.0.0`
- Increment rules:
  - Feature: second number (1.0.0 → 1.1.0)
  - Bug/minor improvement: third number (1.0.0 → 1.0.1)
- If unclear: Ask user

---

For commands and folder structure, see `structure.md`.
