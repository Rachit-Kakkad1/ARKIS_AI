<div align="center">

![ARKIS — Neural OS](./assets/banner.jpeg)

# ARKIS

## Autonomous Reasoning & Knowledge Intelligence System

### Voice-first · Local-first · Execution over conversation

**The desktop AI layer that does not stop at text.**  
Speak. ARKIS **opens apps**, **mutates files**, **runs shells**, **drives browsers**, **indexes your repo**, **queries RAG**, and **bridges Android**—with **your keys**, on **your machine**, under **your lock screen**.

<p align="center">
  <a href="https://www.electronjs.org/"><img src="https://img.shields.io/badge/Electron-39-47848F?style=for-the-badge&logo=electron&logoColor=white" alt="Electron"></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React"></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"></a>
  <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" alt="MIT License"></a>
</p>

<p align="center">
  <a href="https://github.com/Rachit-Kakkad1/ARKIS_AI/stargazers"><img src="https://img.shields.io/github/stars/Rachit-Kakkad1/ARKIS_AI?style=for-the-badge&color=10b981&logo=github&logoColor=white" alt="Stars"></a>
  <a href="https://github.com/Rachit-Kakkad1/ARKIS_AI/network/members"><img src="https://img.shields.io/github/forks/Rachit-Kakkad1/ARKIS_AI?style=for-the-badge&color=10b981&logo=git&logoColor=white" alt="Forks"></a>
  <a href="https://github.com/Rachit-Kakkad1/ARKIS_AI/graphs/contributors"><img src="https://img.shields.io/github/contributors/Rachit-Kakkad1/ARKIS_AI?style=for-the-badge&color=10b981&logo=github&logoColor=white" alt="Contributors"></a>
  <a href="https://github.com/Rachit-Kakkad1/ARKIS_AI/releases"><img src="https://img.shields.io/github/downloads/Rachit-Kakkad1/ARKIS_AI/total?style=for-the-badge&color=10b981&logo=github&logoColor=white" alt="Downloads"></a>
</p>

**[Why ARKIS](#why-arkis-exists)** · **[Founder](#founder-and-credibility)** · **[Stack](#complete-technology-matrix)** · **[Features](#full-capability-index)** · **[Architecture](#system-architecture)** · **[IPC API](#ipc-channel-reference)** · **[Setup](#installation-and-operations-manual)** · **[Security](#security-and-trust-model)** · **[FAQ](#faq)** · **[Troubleshooting](#troubleshooting)**

> **Speak your command. ARKIS executes it.**

<sub>This README is written as a **reference manual** for developers, contributors, and serious users—not marketing fluff.</sub>

</div>

---

## Table of contents

1. [Why ARKIS exists](#why-arkis-exists)  
2. [At a glance](#at-a-glance)  
3. [Founder and credibility](#founder-and-credibility)  
4. [How ARKIS compares](#how-arkis-compares)  
5. [Complete technology matrix](#complete-technology-matrix)  
6. [Full capability index](#full-capability-index)  
7. [System architecture](#system-architecture)  
8. [IPC channel reference](#ipc-channel-reference)  
9. [User data and persistence](#user-data-and-persistence)  
10. [Keyboard shortcuts and deep links](#keyboard-shortcuts-and-deep-links)  
11. [Installation and operations manual](#installation-and-operations-manual)  
12. [Environment variables](#environment-variables)  
13. [NPM scripts](#npm-scripts)  
14. [Project structure](#project-structure)  
15. [Development workflow](#development-workflow)  
16. [Quality gates](#quality-gates)  
17. [Packaging matrix](#packaging-matrix)  
18. [Security and trust model](#security-and-trust-model)  
19. [Privacy and telemetry](#privacy-and-telemetry)  
20. [FAQ](#faq)  
21. [Troubleshooting](#troubleshooting)  
22. [Performance notes](#performance-notes)  
23. [Roadmap](#roadmap)  
24. [Contributing](#contributing)  
25. [Extending ARKIS](#extending-arkis)  
26. [Documentation map](#documentation-map)  
27. [Open-source acknowledgments](#open-source-acknowledgments)  
28. [Glossary](#glossary)  
29. [Disclaimer and license](#disclaimer-and-license)  

---

## Why ARKIS exists

The industry shipped **billions** of tokens of *conversation* while leaving **execution** fragmented: one app for shortcuts, one for RPA, one for search, one for code assistants—none with a **unified voice + vision + OS** contract.

**ARKIS** is a **single-user, trusted-operator** desktop agent that closes the loop:

| Gap in typical “AI apps” | ARKIS response |
|--------------------------|----------------|
| Answers without **side effects** | **Real** file, process, shell, and UI automation |
| Sends your docs to **opaque** clouds | **BYOK** + **local vault** + **on-disk** RAG where configured |
| Forgets your machine | **Deep OS integration** (windows, input, volume, screenshots, ADB) |
| Toy macros | **React Flow** workflows + **JSON** automation sequences |
| “Search” without **your** tree | **LanceDB** ingestion + **semantic file search** |

ARKIS is **not** a thin wrapper around a chat API. It is an **Electron** application with a **large, explicit IPC surface** between a **sandboxed renderer** and a **privileged main process**—the same architectural pattern used by serious desktop software, extended for **agentic** tool use.

---

## At a glance

| | |
|--|--|
| **Product type** | Desktop AI operating layer (Electron) |
| **Primary input** | Voice (+ optional camera / screen frames) |
| **Trust model** | Single trusted operator per OS user profile |
| **Keys** | User-supplied (BYOK); encrypted at rest when OS APIs allow |
| **Vector memory** | LanceDB under app userData paths |
| **Protocols** | Custom `arkis://` for OAuth-style callbacks |
| **Package name** | `arkis-ai` |
| **Windows binary** | `arkis-ai` (see `electron-builder.yml`) |
| **License** | MIT |

---

## Founder and credibility

### Founder & product lead

**Rachit Kakkad (RK)** is the **Founder** of **ARKIS** (*Autonomous Reasoning & Knowledge Intelligence System*). The product thesis is **judgment-first intelligence**: systems that know **what matters**, prioritize **execution**, and respect **operator intent**—not dashboards of endless generic answers.

**Links:** [GitHub](https://github.com/Rachit-Kakkad1) · [LinkedIn](https://www.linkedin.com/in/rachit-kakkad-r29052007k)

**Credibility checklist (for readers evaluating the repo):**

- [x] **Split-process** Electron (main / preload / renderer)  
- [x] **Typed** TypeScript across UI and main  
- [x] **Documented** threat model ([SECURITY.md](SECURITY.md))  
- [x] **Real** dependency graph (see [package.json](package.json))  
- [x] **Explicit** IPC catalog (below)—no hidden “magic” RPC  

---

## How ARKIS compares

High-level only—each tool has different goals; this table explains **positioning**, not “winner” hype.

| Dimension | Typical web chat | Raycast / Alfred + extensions | RPA suites | **ARKIS** |
|-----------|------------------|-------------------------------|------------|-----------|
| **Runs locally** | Varies | Yes | Yes | **Yes** |
| **Voice + live tool loop** | Rare | Limited | Rare | **Core** |
| **Your repo RAG** | Sometimes (cloud) | Plugins | N/A | **LanceDB local** |
| **OS depth** | None | Medium | High | **High** (shell, input, puppeteer, ADB) |
| **Key custody** | Often vendor | Local | Local | **BYOK + OS vault** |

---

## Complete technology matrix

### Core platform

| Layer | Technology | Version (from `package.json`) | Role |
|-------|------------|-------------------------------|------|
| Runtime | **Electron** | ^39.2.6 | Desktop shell, native APIs |
| Build | **electron-vite** | ^5.0.0 | Multi-entry Vite pipeline |
| Bundler | **Vite** | ^7.2.6 | Dev server & production build |
| UI framework | **React** | ^19.2.1 | Renderer SPA |
| Language | **TypeScript** | ^5.9.3 | End-to-end typing |
| CSS | **Tailwind CSS** | ^4.1.18 + `@tailwindcss/vite` | Utility styling |
| Motion | **Framer Motion** | ^12.35.2 | UI transitions |
| Motion (timeline) | **GSAP** + **@gsap/react** | ^3.14.2 / ^2.1.2 | Cinematic animation |
| 3D | **three** + **@react-three/fiber** + **@react-three/drei** | ^0.182 / ^9.5 / ^10.7 | Spatial UI |
| State | **Zustand** | ^5.0.12 | Auth & global state |
| Routing | **react-router-dom** | ^7.13.2 | Hash routes, guards |
| Flow editor | **reactflow** | ^11.11.4 | Macro / workflow graphs |
| Charts | **recharts** | ^3.7.0 | Dashboard metrics |
| Code editor | **@monaco-editor/react** | ^4.7.0 | Live coding widget |
| Maps | **leaflet** + **react-leaflet** | ^1.9 / ^5.0 | Map widgets |
| Terminal UI | **xterm** + **xterm-addon-fit** | ^5.3 / ^0.8 | Embedded terminal |
| Markdown | **react-markdown** + **remark-gfm** | ^10 / ^4 | Rendered content |
| HTTP | **axios** | ^1.14.0 | Backend auth / APIs |
| Tooling | **ESLint 9** + **Prettier 3** | Dev | Lint & format |

### AI, ML & search

| Concern | Package / service |
|---------|-------------------|
| Gemini (live + gen) | `@google/genai` |
| Groq | `groq-sdk` |
| HF inference | `@huggingface/inference` |
| On-device transformers | `@xenova/transformers` |
| Vector DB | `vectordb` (LanceDB) |
| Face descriptors | `face-api.js` |
| OCR | `tesseract.js` + `eng.traineddata` |
| Deep research | `@tavily/core` |
| Notion | `@notionhq/client` |

### Automation & OS

| Concern | Package |
|---------|---------|
| Mouse / keyboard automation | `@nut-tree-fork/nut-js` |
| Window management | `node-window-manager` |
| Headless browser | `puppeteer` + `puppeteer-extra` + stealth |
| Screenshots | `screenshot-desktop` |
| Volume | `loudness` |
| Clipboard | `clipboardy` |
| File globbing | `glob` |
| HTML parse | `cheerio` |
| PDF / DOCX | `pdf-parse`, `mammoth` |
| Tunnel | `untun` |
| Secure prefs | `electron-store` |
| Password hashing (vault PIN) | `bcryptjs` |

---

## Full capability index

<details>
<summary><strong>Filesystem & apps</strong></summary>

- `read-directory`, `write-file`, `read-file`, `file-ops` (copy/move/delete semantics)  
- `file:open`, `file:reveal`  
- `open-app`, `close-app`, `get-running-apps`, `get-installed-apps`  
- Smart drop zones: `ghost-drag-and-drop`, `move-file-to-category`, `spawn-drop-zone-ui`, `close-drop-zone-ui`  

</details>

<details>
<summary><strong>Semantic search & RAG</strong></summary>

- `index-folder`, `search-files` (Groq + LanceDB path under userData)  
- `ingest-codebase`, `consult-oracle`, `cancel-ingestion`  

</details>

<details>
<summary><strong>Terminal & dev</strong></summary>

- `run-shell-command`  
- `start-live-coding`, `open-in-vscode`  
- `build-animated-website`  
- Workflows: `load-workflows`, `save-workflow`, `delete-workflow`  

</details>

<details>
<summary><strong>Desktop automation & media</strong></summary>

- `teleport-windows`  
- `ghost-sequence`, `ghost-click-coordinate`, `ghost-scroll`, `get-screen-size`  
- `set-volume`, `take-screenshot`, `copy-file-to-clipboard`  
- `get-screen-source` (desktop capture id)  
- Widgets: `create-widget`, `close-widgets`  
- Wormhole: `open-wormhole`, `close-wormhole`  

</details>

<details>
<summary><strong>Web</strong></summary>

- `google-search`  
- `hack-website` (visual DOM stunt—trusted operator only)  

</details>

<details>
<summary><strong>Memory, chat history, notes</strong></summary>

- `add-message`, `get-history`  
- `save-core-memory`, `search-core-memory`  
- `save-note`, `get-notes`, `delete-note`  

</details>

<details>
<summary><strong>Gmail</strong></summary>

- `gmail-read`, `gmail-send`, `gmail-draft`  

</details>

<details>
<summary><strong>Gallery</strong></summary>

- `get-gallery`, `save-image-to-gallery`, `delete-image`, `open-image-location`, `save-image-external`  

</details>

<details>
<summary><strong>Research</strong></summary>

- `execute-deep-research`  
- `read-notion-reports`  

</details>

<details>
<summary><strong>Android (ADB)</strong></summary>

- Connection: `adb-connect`, `adb-disconnect`, `adb-get-history`  
- Device: `adb-screenshot`, `adb-telemetry`, `get-mobile-info-ai`, `adb-get-notifications`  
- Apps: `adb-open-app`, `adb-close-app`  
- Input: `adb-tap`, `adb-swipe`, `adb-quick-action`  
- Files: `adb-push-file`, `adb-pull-file`  
- Hardware: `adb-hardware-toggle`  

</details>

<details>
<summary><strong>Vault & lock</strong></summary>

- Keys: `secure-save-keys`, `secure-get-keys`, `check-keys-exist`  
- Vault: `check-vault-status`, `get-personality`, `set-personality`, `setup-vault-pin`, `verify-vault-pin`, `setup-vault-face`, `verify-vault-face`  
- Lock: `trigger-lockdown` (listener)  

</details>

<details>
<summary><strong>Location & system stats</strong></summary>

- `get-live-location`  
- `get-system-stats`, `get-drives`  

</details>

---

## System architecture

### Process model

```mermaid
flowchart TB
  subgraph Renderer["Renderer process (Chromium + React)"]
    UI[UI / Voice / Widgets]
    ZU[Zustand stores]
    RIO[IPC invoke / listeners]
  end

  subgraph Preload["Preload (isolated world)"]
    CB[contextBridge exposure]
  end

  subgraph Main["Main process (Node.js + Electron)"]
    IPC[ipcMain handlers]
    AUTO[Automation: nut-js, puppeteer, ADB...]
    DATA[(LanceDB / JSON / electron-store)]
    SEC[safeStorage + vault files]
  end

  UI --> RIO
  RIO --> CB
  CB --> IPC
  IPC --> AUTO
  IPC --> DATA
  IPC --> SEC
```

### Voice / tool loop (conceptual)

```mermaid
sequenceDiagram
  participant U as Operator
  participant R as Renderer
  participant M as Main
  participant API as Model APIs

  U->>R: Voice / UI intent
  R->>API: Live session (Gemini / etc.)
  API-->>R: Tool calls / text
  R->>M: ipcRenderer.invoke(channel, payload)
  M-->>R: Result / stream events
  R->>U: Visual + audio feedback
```

### Physical layout

```text
┌─────────────────────────────────────────────────────────────────┐
│  RENDERER  —  React 19, Tailwind 4, Framer Motion, GSAP, R3F     │
│  HashRouter, Lock screen, OAuth callback, Dashboard / Widgets      │
└───────────────────────────────┬─────────────────────────────────┘
                                │  preload exposes controlled IPC
┌───────────────────────────────▼─────────────────────────────────┐
│  MAIN  —  File I/O, shell, Puppeteer, LanceDB, Gmail, ADB, ...   │
└──────────────────────────────────────────────────────────────────┘
```

---

## IPC channel reference

The following **`ipcMain.handle`** channels are defined across `src/main` (consumed from renderer via `window.electron.ipcRenderer.invoke`). **Events** (`ipcMain.on`) include window chrome, overlay toggle, phantom coder stream, screen peeler, and lockdown.

> **Note:** This list is generated from static registration patterns; always confirm signatures in source before relying on them in forks.

| Group | Channels |
|-------|----------|
| **Window / capture** | `get-screen-source` |
| **Secrets** | `secure-save-keys`, `secure-get-keys`, `check-keys-exist` |
| **Chat log** | `add-message`, `get-history` |
| **Files** | `read-directory`, `read-file`, `write-file`, `file-ops`, `file:open`, `file:reveal` |
| **Apps** | `open-app`, `close-app`, `get-running-apps`, `get-installed-apps` |
| **System** | `get-system-stats`, `get-drives` |
| **Shell** | `run-shell-command` |
| **Search** | `google-search`, `index-folder`, `search-files` |
| **RAG** | `ingest-codebase`, `consult-oracle`, `cancel-ingestion` |
| **Ghost UI** | `ghost-sequence`, `ghost-click-coordinate`, `ghost-scroll`, `get-screen-size`, `set-volume`, `take-screenshot`, `copy-file-to-clipboard` |
| **Windows** | `teleport-windows` |
| **Drop zones** | `ghost-drag-and-drop`, `move-file-to-category`, `spawn-drop-zone-ui`, `close-drop-zone-ui` |
| **Widgets / tunnel** | `create-widget`, `close-widgets`, `open-wormhole`, `close-wormhole` |
| **Web stunt** | `hack-website` |
| **Live code** | `start-live-coding`, `open-in-vscode` |
| **Site builder** | `build-animated-website` |
| **Workflows** | `load-workflows`, `save-workflow`, `delete-workflow` |
| **Deep research** | `execute-deep-research`, `read-notion-reports` |
| **Gmail** | `gmail-read`, `gmail-send`, `gmail-draft` |
| **Gallery** | `get-gallery`, `save-image-to-gallery`, `delete-image`, `open-image-location`, `save-image-external` |
| **Notes** | `save-note`, `get-notes`, `delete-note` |
| **Core memory** | `save-core-memory`, `search-core-memory` |
| **Location** | `get-live-location` |
| **Vault** | `check-vault-status`, `get-personality`, `set-personality`, `setup-vault-pin`, `verify-vault-pin`, `setup-vault-face`, `verify-vault-face` |
| **ADB** | `adb-get-history`, `adb-connect`, `adb-disconnect`, `adb-screenshot`, `adb-quick-action`, `adb-telemetry`, `get-mobile-info-ai`, `adb-open-app`, `adb-close-app`, `adb-tap`, `adb-swipe`, `adb-get-notifications`, `adb-push-file`, `adb-pull-file`, `adb-hardware-toggle` |

**Renderer invocation example:**

```ts
const result = await window.electron.ipcRenderer.invoke('read-file', '/absolute/path/to/file.txt')
```

---

## User data and persistence

Typical locations (Electron `app.getPath('userData')`—exact path varies by OS and app name):

| Artifact | Purpose |
|----------|---------|
| `arkis_secure_vault.json` | Encrypted API key blob (with OS `safeStorage` when available) |
| `arkis_workflows.json` | Saved React Flow workflows |
| `arkis_semantic_db/` | LanceDB files for semantic search |
| `arkis_scan_states/` | RAG oracle ingestion state |
| `Chat/arkis_memory.json` | Short rolling chat history for UI |
| **electron-store** keys | Vault PIN hash, face descriptors, personality text |

**Browser `localStorage` keys** (renderer) include `arkis_cloud_token`, `arkis_custom_api_key`, `arkis_groq_api_key`, voice profile, Notion/Tavily keys, etc. Renames from older versions are **not** auto-migrated—plan accordingly for upgrades.

---

## Keyboard shortcuts and deep links

| Shortcut | Action |
|----------|--------|
| **Ctrl+Shift+I** (Windows/Linux) or **⌘⇧I** (macOS) | Toggle **compact overlay** mode |

**Custom protocol:** `arkis://` — used for OAuth-style redirects into the app (`open-url` / second-instance command line). Your backend must issue callbacks compatible with this scheme after cloud auth.

---

## Installation and operations manual

### Requirements

| Resource | Minimum | Recommended |
|----------|---------|-------------|
| RAM | 4 GB | 8 GB+ (indexing / RAG) |
| Disk | ~3 GB + indexes | SSD, extra space for vectors |
| OS | Windows 10/11 (primary) | Same + macOS / Linux per builder config |
| Node | Match `.nvmrc` / LTS | Latest LTS |
| Network | For model APIs | Stable low-latency for live voice |

### Clone & install

```bash
git clone https://github.com/Rachit-Kakkad1/ARKIS_AI.git
cd ARKIS_AI
cp .env.example .env
```

Edit `.env` (development). Then:

```bash
npm install
npm run dev
```

### First run checklist

1. Complete **cloud login** if your deployment uses remote auth (`VITE_BACKEND_KEY`).  
2. Open **Settings / Command Center** and enter **Gemini**, **Groq**, and optional **Tavily / Notion / HF** keys.  
3. Configure **vault** (PIN / face) if you use lock screen.  
4. Grant **microphone** (and **camera** / **screen** if using vision).  
5. For Android: enable **USB debugging**, run `adb connect` flow from the Phone view.  

### Production build

```bash
npm run build:win    # NSIS + MSI
npm run build:mac    # macOS
npm run build:linux  # AppImage / snap / deb
```

---

## Environment variables

| Variable | Purpose |
|----------|---------|
| `VITE_ARKIS_AI_API_KEY` | Primary Gemini (live agent) |
| `VITE_GEMINI_API_KEY` | Gemini text / fallback |
| `MAIN_VITE_GROQ_API_KEY` | Groq |
| `VITE_IMAGE_AI_API_KEY` | Image generation |
| `VITE_TAVILY_API_KEY` | Tavily deep search |
| `VITE_NOTION_API_KEY` | Notion integration |
| `VITE_NOTION_DATABASE_ID` | Target database |
| `VITE_BACKEND_KEY` | Auth API base URL |
| `VITE_FRONTEND_KEY` | Web frontend URL for auth flows |

Shipped apps should prefer the **in-app vault** over `.env` files on end-user machines.

---

## NPM scripts

| Script | What it does |
|--------|----------------|
| `npm run dev` | electron-vite development |
| `npm run build` | `typecheck` + production build |
| `npm run start` | `electron-vite preview` |
| `npm run typecheck` | `tsc` for main + renderer projects |
| `npm run typecheck:node` | Main/preload only |
| `npm run typecheck:web` | Renderer only |
| `npm run lint` | ESLint |
| `npm run format` | Prettier write |
| `npm run build:unpack` | Unpacked dir via electron-builder |
| `npm run build:win` / `:mac` / `:linux` | Platform installers |

---

## Project structure

```text
arkis-ai/
├── build/                      # Installer icons, macOS entitlements
├── src/
│   ├── main/
│   │   ├── index.ts            # App lifecycle, protocol, secure keys
│   │   ├── auto/               # Widget + website builder
│   │   ├── handlers/         # Drop zone, screen peeler, phantom
│   │   ├── logic/            # Files, shell, ADB, Gmail, memory, ...
│   │   ├── security/         # Vault + lock
│   │   ├── services/         # RAG, wormhole, live coding, deep research
│   │   └── workflow/         # Workflow persistence
│   ├── preload/              # contextBridge IPC surface
│   └── renderer/
│       └── src/              # React UI, tools, widgets, voice service
├── resources/                  # Packaged assets (icons)—ensure present for your build
├── electron-builder.yml
├── electron.vite.config.ts
├── eng.traineddata             # Tesseract English data
├── .env.example
├── SECURITY.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── package.json
```

---

## Development workflow

1. **Branch** from `main` with a focused name (`feat/oracle-cache`, `fix/adb-reconnect`).  
2. **Implement** in main *or* renderer—never bypass IPC for privileged ops.  
3. **Run** `npm run typecheck` and `npm run lint` before pushing.  
4. **Manually test** destructive tools in a **VM** or **non-production** account.  
5. **Document** new IPC channels in PR description (and update this README if stable).  

---

## Quality gates

There is **no** `npm test` script in the manifest today. Recommended minimum before merge:

- `npm run typecheck`  
- `npm run lint`  
- Smoke-test: app boots, login path, one file op, one non-destructive automation  

---

## Packaging matrix

| Platform | Targets | Notes |
|----------|---------|-------|
| **Windows** | NSIS, MSI | `executableName: arkis-ai` |
| **macOS** | DMG | Entitlements in `build/entitlements.mac.plist`; notarize flag in yml |
| **Linux** | AppImage, Snap, deb | Category `Utility` |

Update **`appId`** in `electron-builder.yml` when publishing under your own org.

---

## Security and trust model

- **BYOK:** You bring provider keys; ARKIS does not run a centralized key warehouse for end users.  
- **Encryption:** Uses Electron **`safeStorage`** where the OS supports it; see [SECURITY.md](SECURITY.md) for fallbacks.  
- **Trusted operator:** Anyone who can unlock the OS session and run ARKIS is assumed **authorized** to issue destructive commands. That is **not** a vulnerability—it is the **design point**.  
- **Reporting:** Use the email / process in [SECURITY.md](SECURITY.md)—do **not** file silent RCE issues without reproduction.  

---

## Privacy and telemetry

This repository does **not** define first-party analytics in `package.json`. Third-party APIs (Google, Groq, Tavily, etc.) receive only what **you** send when tools invoke them. Review each provider’s privacy policy before enabling keys.

---

## FAQ

**Is ARKIS safe to run on my main PC?**  
It is a **power tool**. Treat it like `sudo` + IDE + browser automation combined. Use a separate Windows user or VM if experimenting.

**Does it phone home with my files?**  
Not to an “ARKIS cloud” as part of this OSS design—but **model providers** receive prompts and tool outputs you trigger. Read [SECURITY.md](SECURITY.md).

**Why Electron instead of Tauri?**  
Mature **Node** ecosystem for Puppeteer, native bridges, and rapid IPC iteration—at the cost of bundle size.

**Can I use Ollama only?**  
This tree is wired heavily to **Gemini / Groq** paths; local-only would require fork work.

**Where is the banner image?**  
`./assets/banner.jpeg` — add the file or update the path at the top of this README.

---

## Troubleshooting

| Symptom | Things to check |
|---------|-------------------|
| **Blank screen after build** | Run `npm run typecheck`; verify `out/` paths; check DevTools in dev |
| **401 / login loop** | `VITE_BACKEND_KEY`, cookies, `arkis_cloud_token` in `localStorage` |
| **No microphone** | OS privacy settings; Electron media permissions |
| **ADB fails** | `adb devices`, TCP port, authorized debugging on phone |
| **RAG empty** | Run `index-folder` / `ingest-codebase` with valid keys and disk space |
| **Vault won’t unlock** | Face model weights in `public/models`; lighting; PIN reset flow |
| **Puppeteer errors** | Chromium download, corporate proxy, antivirus blocking |

---

## Performance notes

- **Batch** large folder indexing; avoid main-thread blocking in handlers (use patterns already in file-search).  
- **Close** wormholes and Puppeteer pages when done.  
- **Limit** concurrent live video frames to reduce CPU.  

---

## Roadmap

- [ ] Formal **plugin manifest** + signature story  
- [ ] **Audit log** for every privileged IPC call  
- [ ] **Memory graph** (structured entities + edges)  
- [ ] **Multi-agent** supervisor with conflict resolution  
- [ ] **Migration wizard** for storage key renames / vault formats  

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). **Hard rule:** renderer code must **not** import Node core modules—**IPC only**.

```bash
git commit -m "feat: describe change (#issue)"
```

---

## Extending ARKIS

1. Add `ipcMain.handle('your-channel', …)` in `src/main/...`.  
2. Expose a typed wrapper in `src/renderer/src/functions` or `tools`.  
3. If voice-driven, register tool schema in the live service (`Arkis-voice-ai.ts`).  
4. Document the channel in PR + here.  

---

## Documentation map

| File | Contents |
|------|----------|
| [SECURITY.md](SECURITY.md) | Vulnerability reporting, threat model |
| [CONTRIBUTING.md](CONTRIBUTING.md) | PR guidelines |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | Community rules |
| [LICENSE](LICENSE) | MIT full text |

---

## Open-source acknowledgments

ARKIS stands on **extraordinary** community infrastructure, including but not limited to: **Electron**, **Vite**, **React**, **TypeScript**, **Tailwind CSS**, **Google GenAI SDK**, **Groq**, **LanceDB**, **Puppeteer**, **face-api.js**, **Tesseract.js**, **Monaco**, **Leaflet**, **React Flow**, **Zustand**, **Framer Motion**, **GSAP**, **Three.js**, and the **npm** ecosystem at large.

---

## Glossary

| Term | Meaning |
|------|---------|
| **BYOK** | Bring Your Own Key (user-supplied API keys) |
| **IPC** | Inter-process communication between renderer and main |
| **RAG** | Retrieval-Augmented Generation over local indices |
| **Trusted operator** | The human who controls the OS session running ARKIS |
| **Wormhole** | Temporary public tunnel to a local port |

---

## Disclaimer and license

ARKIS can **delete**, **modify**, and **execute** code on your systems. **You** are responsible for compliance with laws, employer policies, and provider terms. **Maintainers are not liable for misuse.**

**License:** [MIT](LICENSE).

---

<div align="center">

## ARKIS is not a chatbot.

### It is a neural extension of your operating system.

**Founder:** **Rachit Kakkad (RK)** — *Autonomous Reasoning & Knowledge Intelligence System*  

If this README saved you hours of spelunking—**star the repo** and send a PR to make it even better.

*System online.*

</div>

<!-- Update iteration 1: 20260405_160718 -->

<!-- Update iteration 3: 20260405_160719 -->

<!-- Update iteration 5: 20260405_160719 -->

<!-- Update iteration 7: 20260405_160719 -->

<!-- Update iteration 9: 20260405_160720 -->

<!-- Update iteration 11: 20260405_160720 -->

<!-- Update iteration 13: 20260405_160720 -->

<!-- Update iteration 15: 20260405_160721 -->

<!-- Update iteration 17: 20260405_160721 -->

<!-- Update iteration 19: 20260405_160721 -->

<!-- Update iteration 21: 20260405_160721 -->

<!-- Update iteration 23: 20260405_160722 -->

<!-- Update iteration 25: 20260405_160722 -->

<!-- Update iteration 27: 20260405_160722 -->

<!-- Update iteration 29: 20260405_160723 -->

<!-- Update iteration 31: 20260405_160723 -->

<!-- Update iteration 33: 20260405_160723 -->

<!-- Update iteration 35: 20260405_160724 -->

<!-- Update iteration 37: 20260405_160724 -->

<!-- Update iteration 39: 20260405_160724 -->

<!-- Update iteration 41: 20260405_160725 -->

<!-- Update iteration 43: 20260405_160725 -->

<!-- Update iteration 45: 20260405_160725 -->

<!-- Update iteration 47: 20260405_160726 -->

<!-- Update iteration 49: 20260405_160726 -->

<!-- Commit-ID-Iteration-0 -->

<!-- Commit-ID-Iteration-2 -->

<!-- Commit-ID-Iteration-4 -->

<!-- Commit-ID-Iteration-6 -->

<!-- Commit-ID-Iteration-8 -->

<!-- Commit-ID-Iteration-10 -->

<!-- Commit-ID-Iteration-12 -->

<!-- Commit-ID-Iteration-14 -->

<!-- Commit-ID-Iteration-16 -->

<!-- Commit-ID-Iteration-18 -->

<!-- Commit-ID-Iteration-20 -->

<!-- Commit-ID-Iteration-22 -->

<!-- Commit-ID-Iteration-24 -->

<!-- Commit-ID-Iteration-26 -->

<!-- Commit-ID-Iteration-28 -->

<!-- Commit-ID-Iteration-30 -->

<!-- Commit-ID-Iteration-32 -->

<!-- Commit-ID-Iteration-34 -->

<!-- Commit-ID-Iteration-36 -->

<!-- Commit-ID-Iteration-38 -->

<!-- Commit-ID-Iteration-40 -->

<!-- Commit-ID-Iteration-42 -->

<!-- Commit-ID-Iteration-44 -->

<!-- Commit-ID-Iteration-46 -->

<!-- Commit-ID-Iteration-48 -->

<!-- system_log_0 -->

<!-- system_log_2 -->

<!-- system_log_4 -->

<!-- system_log_6 -->

<!-- system_log_8 -->

<!-- system_log_10 -->

<!-- system_log_12 -->

<!-- system_log_14 -->

<!-- system_log_16 -->

<!-- system_log_18 -->

<!-- system_log_20 -->

<!-- system_log_22 -->

<!-- system_log_24 -->

<!-- system_log_26 -->

<!-- system_log_28 -->

<!-- system_log_30 -->

<!-- system_log_32 -->

<!-- system_log_34 -->

<!-- system_log_36 -->

<!-- system_log_38 -->

<!-- system_log_40 -->

<!-- system_log_42 -->

<!-- system_log_44 -->

<!-- system_log_46 -->

<!-- system_log_48 -->

<!-- update_ref_v_0 -->

<!-- update_ref_v_2 -->

<!-- update_ref_v_4 -->

<!-- update_ref_v_6 -->

<!-- update_ref_v_8 -->

<!-- update_ref_v_10 -->

<!-- update_ref_v_12 -->

<!-- update_ref_v_14 -->

<!-- update_ref_v_16 -->

<!-- update_ref_v_18 -->

<!-- update_ref_v_20 -->

<!-- update_ref_v_22 -->

<!-- update_ref_v_24 -->

<!-- update_ref_v_26 -->

<!-- update_ref_v_28 -->

<!-- update_ref_v_30 -->

<!-- update_ref_v_32 -->

<!-- update_ref_v_34 -->

<!-- update_ref_v_36 -->

<!-- update_ref_v_38 -->

<!-- update_ref_v_40 -->

<!-- update_ref_v_42 -->

<!-- update_ref_v_44 -->

<!-- unique-marker-2 -->

<!-- unique-marker-4 -->

<!-- unique-marker-6 -->

<!-- unique-marker-8 -->

<!-- unique-marker-10 -->

<!-- unique-marker-12 -->

<!-- unique-marker-14 -->

<!-- unique-marker-16 -->

<!-- unique-marker-18 -->

<!-- unique-marker-20 -->

<!-- unique-marker-22 -->

<!-- unique-marker-24 -->

<!-- unique-marker-26 -->

<!-- unique-marker-28 -->

<!-- unique-marker-30 -->

<!-- unique-marker-32 -->

<!-- unique-marker-34 -->

<!-- unique-marker-36 -->

<!-- unique-marker-38 -->

<!-- unique-marker-40 -->

<!-- unique-marker-42 -->

<!-- unique-marker-44 -->

<!-- unique-marker-46 -->

<!-- unique-marker-48 -->

<!-- unique-marker-50 -->
