---
name: test-form
description: Test the demo wizard form using Playwright CLI. Usage: /test-form [scenario] [--headless]. Scenarios: happy, validation, navigation, full (default). Headed mode by default.
---

# Test Demo Form — Orchestrator

This skill delegates scenario execution to the `form-tester` agent.

## Arguments

Parse the ARGUMENTS string for:
- **scenario**: `happy`, `validation`, `navigation`, or `full` (default if not specified)
- **mode**: `--headless` flag means omit `--headed`; otherwise pass `--headed`

## Steps

### 1. Pre-check: verify demo site is running

```bash
curl -s -o /dev/null -w "%{http_code}" http://localhost:3003
```

If not `200`, tell the user to run `npx serve demo-site -l 3003` first and STOP.

### 2. Ensure screenshots directory exists

```bash
mkdir -p screenshots
```

### 3. Launch agent(s)

Use the `Agent` tool with `subagent_type: "general-purpose"` to launch the `form-tester` agent.

**For single scenario** (`happy`, `validation`, or `navigation`):

Launch ONE agent:

```
Agent(description: "form-tester: {scenario}")
Prompt: "You are the form-tester agent. Read `.claude/agents/form-tester.md` for your full instructions.

Execute scenario: {scenario}
Session name: -s={scenario}
Mode: {--headed or empty}

Begin by opening the browser and executing the scenario steps."
```

**For `full` scenario**:

Launch THREE agents **in parallel** (all in a single message with three Agent tool calls):

```
Agent(description: "form-tester: validation")
Prompt: "You are the form-tester agent. Read `.claude/agents/form-tester.md` for your full instructions.

Execute scenario: validation
Session name: -s=validation
Mode: {--headed or empty}

Begin by opening the browser and executing the scenario steps."
```

```
Agent(description: "form-tester: happy")
Prompt: "You are the form-tester agent. Read `.claude/agents/form-tester.md` for your full instructions.

Execute scenario: happy
Session name: -s=happy
Mode: {--headed or empty}

Begin by opening the browser and executing the scenario steps."
```

```
Agent(description: "form-tester: navigation")
Prompt: "You are the form-tester agent. Read `.claude/agents/form-tester.md` for your full instructions.

Execute scenario: navigation
Session name: -s=navigation
Mode: {--headed or empty}

Begin by opening the browser and executing the scenario steps."
```

### 4. Collect results

After all agents complete, summarize:

```
## Test Results

### Validation: PASS/FAIL
[agent summary]

### Happy Path: PASS/FAIL
[agent summary]

### Navigation: PASS/FAIL
[agent summary]

## Screenshots
[list all screenshots taken]

## Bugs Found
[any issues discovered across scenarios]
```

### 5. Cleanup

```bash
source ~/.nvm/nvm.sh && npx playwright-cli close-all
```

## Important

- Always tell the user which agents you are launching before launching them
- For `full` mode: launch all 3 agents in parallel — this is the main performance benefit
- Each agent uses its own named session (`-s=happy`, `-s=validation`, `-s=navigation`) for isolation
- Do NOT execute playwright-cli commands yourself — delegate everything to the agents
