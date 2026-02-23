# nap

Open-source autonomous software coworker UI with optional self-hosted local cloud-IDE stack.

## What This Actually Is

Nap is a computer-using agent interface, not just a chatbot.
It can observe tool output, plan next steps, and execute work across browser-like workflows, terminal commands, files, and APIs in multi-step loops.

Core execution loop:
- Observe current state and outputs
- Decide the next best action for the goal
- Act using available tools
- Verify results and adapt when needed
- Repeat until completion or handoff

What it is good at:
- Multi-step software and operations workflows
- Research and synthesis with tool-assisted execution
- Data and file operations across connected systems
- Iterative build, run, debug, and fix cycles

Operational limits (important):
- Permissions and sandbox boundaries apply
- External systems can block via auth, MFA, CAPTCHAs, and rate limits
- Sensitive or destructive actions should require explicit approval
- Human review is still required for high-impact decisions

Responsible usage:
- Keep scope and permissions narrow
- Require approval checkpoints for risky actions
- Keep logs for traceability and auditability
- Validate outputs before production use

## Easy Local Setup (No Docker)

1. Install dependencies:

```bash
npm run setup:local
```

2. Start UI + runtime API:

```bash
npm run dev:local
```

3. Optional: start browser IDE (VS Code extensions + terminal):

```bash
npm install -g code-server
npm run ide:local
```

Or run all together (if `code-server` is installed):

```bash
npm run dev:local -- --with-ide
```

URLs:
- Builder UI: `http://localhost:5173`
- Runtime API: `http://localhost:3002/health`
- IDE: `http://localhost:8080`

## Local Frontend Development

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`.

## Self-Hosted Full Local Stack (Docker)

Use the stack in `selfhost/` to run:

- Builder UI (`http://localhost:5173`)
- Runtime API (`http://localhost:3002`)
- Browser IDE with terminal + extensions (`http://localhost:8080`)

```bash
cd selfhost
cp .env.example .env
docker compose up --build
```

See `selfhost/README.md` for details.
