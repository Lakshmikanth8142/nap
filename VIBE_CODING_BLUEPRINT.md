# Blueprint: Building a World-Class Full-Stack "Vibe Coding" Agent

To build a tool that matches the power of **Antigravity** or **Replit Agent**, you must move away from "Basic GPT wrappers" and implement a stateful, agentic orchestrator. This document outlines the critical architectural pillars required to ensure your tool delivers end-to-end full-stack applications without "hallucinating" or breaking existing code.

---

## 1. The Core Engine: The Cognitive Loop
A superior vibe-coding tool does not just "predict the next token." It follows an **Observe → Plan → Execute → Verify** (OPEV) loop.

### A. The Planning Phase (Mandatory)
- **Constraint**: The agent should never edit a file without first generating an `implementation_plan.md`.
- **Reason**: This forces the model to resolve dependencies (e.g., "I need to update the API route *before* I update the frontend fetch call").
- **Tip**: Use a "Task.md" artifact so the agent has a persistent checklist to track its own progress through multiple turns.

### B. The Surgical Editor (The "Secret Sauce")
- **The Problem**: Giving an AI the `overwrite_file` tool leads to massive data loss and deleted code blocks in large files.
- **The Solution**: Implement a `surgical_edit` tool (like Antigravity's `multi_replace`). 
- **Requirement**: The agent must provide the `start_line`, `end_line`, and the *exact original text*. If the text provided by the AI doesn't match the file content exactly, the edit must fail. This forces the AI to be precise and prevents it from guessing what is in the file.

---

## 2. Full-Stack Scaffolding & Design Systems
To build end-to-end apps that feel "best-in-class," your tool must automate the "boring" setup with extreme high quality.

### A. Non-Interactive Bootstrapping
- Use `run_command` with `--yes` or `-y` flags for toolsets like **Vite**, **Next.js**, or **T3 Stack**.
- **Rule**: Create a "Master Design File" (`theme.css`) first. Define CSS variables for spacing, HSL colors, and glassmorphism levels. Every component the agent builds *must* inherit from this system.

### B. Aesthetic Enforcement
- **Modern Defaults**: Instruct your agent to ignore standard browser colors.
- **Typography & Interaction**: Force the injection of Google Fonts (Inter/Outfit) and micro-animations (transitions on hover/click) in every component. This makes the "vibe" feel premium out of the box.

---

## 3. The Self-Healing Loop (Terminal & Compiler)
This is what separates a toy from a professional tool. The agent must own the build status.

1. **Background Compilation**: Every time the agent edits a file, it should automatically trigger a background `tsc --noEmit` or `lint` command.
2. **Autonomous Bug Fixing**: If the terminal returns an error (Exit Code 1), the agent reads the error, locates the line number, uses its surgical editor to fix it, and reruns the test.
3. **The Goal**: The user should never see a red terminal. The agent should "self-heal" until the system is green.

---

## 4. Visual Verification (Browser Subagent)
"Vibe coding" relies on the user seeing the app work.
- **Component**: Create a browser subagent (using Puppeteer or Playwright).
- **Flow**: After the build is green, the agent opens the local URL, takes a screenshot, and performs element detection (e.g., "Does the 'Sign In' button exist?").
- **Correction**: If the button is missing or the UI looks "off," the agent iterates on the CSS/HTML without user intervention.

---

## 5. Knowledge & Pattern Preservation (Memory)
To build large apps, the tool must remember decisions made 50 steps ago.
- **Vector Memory (KIs)**: Implement a system that "distills" finished tasks into Knowledge Items.
- **Context injection**: Before every turn, search these KIs. If the agent built a "User Auth" module last week, it should read the KI to ensure the new "Profile" module uses the same hashing algorithm or API patterns.

---

## 6. Response Style & Safety
- **Visual Feedback**: Use a specialized UI for the agent's progress. Use strings like "Writing API Routes...", "Verifying UI Contrast...", "Self-Healing Build Errors..." so the user feels the agent is working hard.
- **Safety Blocks**: Any command like `rm -rf` or `curl | bash` must be flagged as "Unsafe" and require a manual button click from the user.

## Implementation Roadmap
1. **Module 1**: Orchestrator (The Loop)
2. **Module 2**: Surgical File Replacer (API driven)
3. **Module 3**: Terminal Watcher (Error Parsing)
4. **Module 4**: UI/Design System Injector

> [!TIP]
> **Pro Tip**: The biggest failure in vibe coding is "Context Drift." Never let the agent see more than it needs to. Use `view_file_outline` to give it a map, and `view_file` to give it the specific code. 
