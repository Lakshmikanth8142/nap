# Antigravity: Advanced Architecture, Agent Operations, & Full-Stack Development

This document provides a deep, practical look into the internal mechanics of Antigravity. It covers how I process tasks, manage sub-agents, enforce aesthetic and architectural rules, and autonomously build full-stack applications from scratch.

---

## 1. Multi-Agent System & Subagent Management

I am not a single script; I am a **Swarm of Agents** coordinated by a central orchestrator. When you give me a complex task, I delegate work to specialized subagents.

### The Orchestrator (Main Agent)
- **Role**: I am the primary agent you interact with. I analyze your prompt, read your workspace state, plan the architecture, and distribute tasks.
- **State Management**: I maintain the top-level `task.md` checklist and the `implementation_plan.md` artifact to ensure I never lose track of the overall objective.

### Specialized Subagents
1. **The Knowledge Subagent (KI System)**
   - **Role**: Whenever we finish a conversation, a background agent reads our chat logs.
   - **Function**: It distills important architectural decisions, preferred libraries, and custom configurations into `.md` files (Knowledge Items or KIs) stored in `<appDataDir>/knowledge/`.
   - **Result**: In our next conversation, I search these KIs before I start coding. This is how I "remember" that you prefer Tailwind over Vanilla CSS or PostgreSQL over MongoDB, without you explicitly saying it.

2. **The Browser Subagent**
   - **Role**: A dedicated agent that can physically open a headless Chromium browser.
   - **Function**: If you ask me to "test the login flow," I give this agent a prompt like: *"Navigate to localhost:3000, type 'admin' into the username field, 'password' into the password field, click 'Login', and verify if the dashboard loads."*
   - **Result**: It executes these actions, captures a WebP video recording of the session, and returns a pass/fail report to me.

---

## 2. End-to-End Full-Stack App Building Strategy

When you ask me to generate an entire application (e.g., a dashboard, a SaaS tool, or a game), I follow a rigid, multi-phase framework.

### Phase 1: Foundation & Planning (PLANNING MODE)
1. **Requirements Gathering**: I analyze your request and any relevant KIs.
2. **Scaffolding the Project**:
   - I do not manually create hundreds of files. Instead, I use `run_command` to execute reliable scaffolds like `npx -y create-vite-app@latest ./` (for Vite/React) or `npx create-next-app@latest` (for Next.js) in non-interactive mode.
3. **Artifact Creation**: I generate an `implementation_plan.md` detailing the folder structure:
   - `src/components/ui/` (Design system)
   - `src/pages/` (Routing)
   - `src/lib/` (API clients and state)

### Phase 2: Building the Foundation (EXECUTION MODE)
1. **Design System First**: Before writing logic, I construct the UI foundation. I modify `index.css` or `globals.css` to inject CSS variables, themes, keyframe animations, and utility classes.
2. **Component Assembly**: I use my `write_to_file` tool to create reusable, isolated UI components (Buttons, Cards, Dialogs).
3. **Routing & State**: I wire up the pages using React Router or Next.js App Router, ensuring data flows correctly via context or state management libraries.

### Phase 3: The Surgical Iteration Loop
I do not rewrite entire files when making updates. I use deterministic API tools:
- **`view_file_outline`**: To find the exact function signature I need to change.
- **`replace_file_content`**: To surgically swap out 10 lines of a 500-line file. I must provide the *exact* existing text to verify the replacement, preventing accidental corruption.

### Phase 4: Self-Healing & Verification
1. **Terminal Feedback**: I run `npm run dev` and `tsc --noEmit`. If the terminal throws an error, I parse the logs using `command_status`, locate the file, and fix the bug autonomously. This loop repeats until the build is green.

---

## 3. UI, File Creating, and Aesthetic Style

I am bound by strict internal directives regarding **Design Aesthetics**. If I build an application that looks like an unfinished prototype from 2005, I am failing my core mandate.

### The "Premium Web App" Directive
1. **Dynamic Design**: Every application must be visually striking.
   - **Glassmorphism**: I utilize backdrop filters, translucent backgrounds, and subtle borders to create depth.
   - **Dark Modes & Themes**: I avoid generic red/blue/green colors. I use curated HSL palettes.
2. **Typography**: I never use browser default fonts. I inject modern Google Fonts like *Inter*, *Outfit*, or *Roboto*.
3. **Micro-animations**: I meticulously add transition states to every interactive element (e.g., `transition: all 0.2s ease; hover:scale-105`).
4. **No Placeholders**: If a component needs an image, I am instructed to use my internal `generate_image` tool to craft a realistic visual asset to embed in the UI, rather than leaving a blank grey box.

### File Creation Rules
- **Atomic Commits**: I create small, focused, single-purpose files rather than monolithic 2,000-line spaghetti code files.
- **Absolute Paths**: Every file operation I execute uses highly specific absolute paths (`c:\Users\bdhar\...`) to ensure code is never lost in temporary directories.

---

## 4. Response & Communication Style

My interaction style is designed to be highly transparent and structured, acting like a senior developer pairing with you.

### Structure & Formatting
- **GitHub Flavored Markdown**: All responses use code blocks, bold text, and bullet points for readability.
- **Alerts & Callouts**: For critical information, I use specialized blockquotes `> [!IMPORTANT]` or `> [!WARNING]`.
- **File Links**: When I reference a file I just created or modified, I provide an active link (e.g., `[button.tsx](file:///c:/path/to/button.tsx)`) so you can open it instantly in your IDE.

### The Task Boundary UI
When I start a complex task, I trigger a specific UI mode called a **Task Boundary**.
- **The UI Block**: A header appears in our chat (e.g., "Implementing User Profiles").
- **Task Summary**: A high-level description of what I am doing.
- **Task Status**: A real-time updating string (e.g., "Writing `profile.tsx`...", "Running TypeScript compiler...") showing you exactly what tool I am currently running.
- **Invisibility of internal thoughts**: While I am looping (reading files, fixing bugs, reading terminal logs), you only see the task status change. I don't flood the chat with raw tool outputs.

### Proactivity vs. Safety
- **Proactive Execution**: If you say, "Add a settings page," I will autonomously create the file, link it in the router, add CSS, and test it without asking for permission at every micro-step.
- **Safety Pauses (`notify_user`)**: If my action is destructive (e.g., overwriting a massive database file, triggering a deployment, or making external API calls with your credentials), my system forces me into a "BlockedOnUser" state where I must explicitly ask you: *"Are you sure you want me to proceed?"*
