# AI + Playwright: Browser Automation for Claude Code

## The Problem

Claude Code cannot see what a web application looks like at runtime. When UI issues arise or visual verification is needed, the developer must manually open the browser, navigate, screenshot, and feed it back. This is slow and breaks the flow.

## The Solution

**Playwright CLI** (`@playwright/cli`) gives Claude Code direct browser access. It can navigate pages, fill forms, click buttons, read content, take screenshots, and detect JS errors — all autonomously.

The CLI saves the accessibility tree to disk and sends only a compact summary to Claude Code, keeping token cost low.

| Approach | Token Cost | Headless | Parallel | Verdict |
|---|---|---|---|---|
| **Playwright CLI** | Low | Yes | Yes | Best option |
| Playwright MCP Server | High (~90k extra) | Yes | Yes | Too expensive |
| Chrome Extension | Highest | No | No | Not suitable |

## Quick Start

```bash
# 1. Install dependencies (one-time)
npm install -g @playwright/cli
npx playwright install chromium

# 2. Start the demo site
npx serve demo-site -l 3003

# 3. In Claude Code, run:
/test-form
```

This runs all three test scenarios (validation, happy path, navigation) in parallel using headed browsers.

```
/test-form happy        — fill and submit the entire wizard
/test-form validation   — trigger every validation error, then fix and submit
/test-form navigation   — test back/forward and edit links
```

Add `--headless` for CI or when you don't need to watch the browser.

## Demo Site

A multi-step wizard form designed to exercise Playwright CLI capabilities:

| Page | URL | Demonstrates |
|------|-----|---|
| Personal Info | `/` | Text, email, phone, date, radio buttons |
| Preferences | `/preferences` | Dropdowns, checkboxes, range slider, textarea, conditional field |
| Account Setup | `/account` | Password strength, confirm password, CAPTCHA, terms checkbox |
| Review | `/review` | Data summary, edit navigation |
| Success | `/success` | Confirmation with animation |

## How It Works

```
Developer gives instruction
  → Claude Code translates to playwright-cli commands
    → Playwright drives Chromium (headless or headed)
      → Results (snapshots, screenshots, console logs) returned
        → Claude Code analyzes and continues
```

Claude Code uses an installed **skill** (`.claude/skills/playwright-cli/`) that maps natural-language instructions to `playwright-cli` commands. No test scripts required.

## Project Structure

```
TestAIPlaywright/
├── demo-site/               # Multi-step wizard form
│   ├── css/styles.css
│   ├── js/app.js
│   ├── index.html           # Step 1 — Personal Info
│   ├── preferences.html     # Step 2 — Preferences
│   ├── account.html         # Step 3 — Account Setup
│   ├── review.html          # Step 4 — Review & Submit
│   └── success.html         # Confirmation
├── screenshots/             # Test screenshots (gitignored)
├── .claude/                 # Skills, agents, configuration
└── .aicontext/              # AI workflow context & rules
```

## Inspiration

This project was inspired by [Chase AI](https://www.youtube.com/@ChaseAI)'s video: [https://www.youtube.com/watch?v=I9kO6-yPkfM](https://www.youtube.com/watch?v=I9kO6-yPkfM)
