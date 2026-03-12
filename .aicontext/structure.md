# TestAIPlaywright Structure

## Folder Structure

```
TestAIPlaywright/
├── .aicontext/          # AI context files
│   ├── project.md       # Project overview
│   ├── structure.md     # This file
│   ├── changelog.md     # Change history
│   ├── rules/           # Process and standards rules
│   ├── tasks/           # Task tracking files
│   ├── templates/       # File templates
│   └── prompts/         # AI prompts
├── .claude/             # Claude Code configuration
│   ├── agents/          # Subagent definitions
│   │   └── form-tester.md  # Executes a single test scenario via playwright-cli
│   ├── scripts/         # PR review scripts
│   └── skills/          # Claude Code skills
├── demo-site/           # Demo website for Playwright testing
│   ├── css/
│   │   └── styles.css   # Design system (layout, forms, validation, animations)
│   ├── js/
│   │   └── app.js       # Shared logic (storage, validation, navigation, progress bar)
│   ├── index.html       # Step 1 — Personal Info
│   ├── preferences.html # Step 2 — Preferences
│   ├── account.html     # Step 3 — Account Setup
│   ├── review.html      # Step 4 — Review & Submit
│   └── success.html     # Confirmation page
├── screenshots/         # Test screenshots (gitignored)
└── README.md            # Project documentation and setup guide
```

## Commands

### Setup

```bash
npm install -g @playwright/cli                  # Install Playwright CLI globally
npx playwright install chromium                 # Install Chromium browser engine
playwright-cli install --skills                 # Install Claude Code skill
```

### Development

```bash
npx serve demo-site -l 3003   # Serve demo website on http://localhost:3003
```

### Testing

```bash
/test-form                    # Run full test suite (all 3 scenarios in parallel)
/test-form happy              # Run happy path only
/test-form validation         # Run validation errors only
/test-form navigation         # Run navigation/data persistence only
/test-form full --headless    # Run all scenarios headless (for CI)
```

## Key Directories

| Directory | Purpose |
|-----------|---------|
| `.aicontext/` | AI context, rules, tasks, templates |
| `.claude/` | Claude Code config, agents, skills |
| `demo-site/` | Multi-step wizard demo site for Playwright automation testing |
| `screenshots/` | Test screenshots from Playwright runs (gitignored) |

---

Last Updated: 2026-03-12
