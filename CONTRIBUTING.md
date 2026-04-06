<div align="center">

# 🧬 CONTRIBUTING TO ARKIS

### Autonomous Reasoning & Knowledge Intelligence System

<p align="center">
  <img src="https://img.shields.io/badge/Status-Active%20Development-10b981?style=for-the-badge&logo=github&logoColor=white" alt="Status">
  <img src="https://img.shields.io/badge/Electron-39-47848F?style=for-the-badge&logo=electron&logoColor=white" alt="Electron">
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React">
</p>

<p align="center">
  <a href="#-getting-started"><img src="https://img.shields.io/badge/Getting%20Started-0078D4?style=for-the-badge&logo=rocket&logoColor=white" alt="Getting Started"></a>
  <a href="#-architecture"><img src="https://img.shields.io/badge/Architecture-FF6B6B?style=for-the-badge&logo=diagrams.net&logoColor=white" alt="Architecture"></a>
  <a href="#-coding-standards"><img src="https://img.shields.io/badge/Standards-9B59B6?style=for-the-badge&logo=codefactor&logoColor=white" alt="Standards"></a>
  <a href="#-pull-request-protocol"><img src="https://img.shields.io/badge/PR%20Protocol-E67E22?style=for-the-badge&logo=pullrequest&logoColor=white" alt="PR Protocol"></a>
  <a href="#-security-mandate"><img src="https://img.shields.io/badge/Security%20Mandate-E74C3C?style=for-the-badge&logo=shield&logoColor=white" alt="Security"></a>
</p>

> **⚡ Speak your command. ARKIS executes it.**  
> *This document is the definitive reference for all contributors. Read it thoroughly before submitting any code, documentation, or design changes.*

</div>

---

## 📑 TABLE OF CONTENTS

<details>
<summary><strong>🚀 Phase I — Onboarding</strong></summary>

- [🌟 Welcome to the Neural Forge](#-welcome-to-the-neural-forge)
- [🧭 Contribution Pathways](#-contribution-pathways)
- [⚙️ Development Environment Setup](#️-development-environment-setup)
- [🏗️ Project Architecture](#️-project-architecture)

</details>

<details>
<summary><strong>📐 Phase II — Engineering Standards</strong></summary>

- [📏 Coding Standards](#-coding-standards)
- [🔀 Git Workflow & Branching Strategy](#-git-workflow--branching-strategy)
- [📝 Commit Message Protocol](#-commit-message-protocol)
- [🧪 Testing & Quality Assurance](#-testing--quality-assurance)

</details>

<details>
<summary><strong>🔒 Phase III — Security & Compliance</strong></summary>

- [🛡️ Security Mandate](#️-security-mandate)
- [🔐 IPC Bridge Protocol](#-ipc-bridge-protocol)
- [🔑 Key Management & Vault Operations](#-key-management--vault-operations)
- [⚖️ Terms & Conditions for Contributors](#️-terms--conditions-for-contributors)

</details>

<details>
<summary><strong>📤 Phase IV — Submission Protocol</strong></summary>

- [📋 Pull Request Protocol](#-pull-request-protocol)
- [🤖 AI-Assisted Development Disclosure](#-ai-assisted-development-disclosure)
- [📊 Code Review Checklist](#-code-review-checklist)
- [🏅 Becoming a Core Maintainer](#-becoming-a-core-maintainer)

</details>

---

<div align="center">

## 🌟 WELCOME TO THE NEURAL FORGE

</div>

> *"ARKIS is not a chatbot. It is a neural extension of your operating system."*

ARKIS is a **voice-first, local-first desktop AI operating layer** built on Electron with deep OS integration. Every line of code you write has the potential to:

| Capability | Impact |
|---|---|
| 🎤 **Voice Processing** | Real-time multimodal AI interaction |
| 💻 **OS Automation** | File mutations, shell execution, window management |
| 🌐 **Web Control** | Puppeteer-driven browser automation |
| 📱 **Android Bridge** | ADB-powered mobile telekinesis |
| 🔍 **RAG Engine** | Local LanceDB vector search & semantic indexing |
| 🏗️ **Workflow Orchestration** | React Flow macro graphs & JSON sequences |

**Your contributions directly shape how humans interact with their machines.** This is not hyperbole—it is the architectural reality of the codebase.

---

<div align="center">

## 🧭 CONTRIBUTION PATHWAYS

</div>

Choose your engagement level. Each tier has specific expectations and privileges.

### 🟢 Tier 1 — Bug Fix & Patch Contributor

**Scope:** Isolated fixes, typo corrections, dependency updates, minor UI adjustments.

| Requirement | Details |
|---|---|
| **Prerequisites** | Fork the repo, read this guide |
| **Review Process** | Standard PR review |
| **Expected SLA** | Maintainer review within 7-14 days |
| **Access Level** | Contributor (no merge rights) |

```bash
# Ideal for: fix/adb-reconnect, fix/typo-dashboard, deps/update-groq-sdk
```

### 🟡 Tier 2 — Feature Developer

**Scope:** New IPC channels, UI components, automation tools, workflow enhancements.

| Requirement | Details |
|---|---|
| **Prerequisites** | Must open a **GitHub Discussion** or **Issue** first |
| **Review Process** | Architecture review + code review |
| **Expected SLA** | Discussion response within 3-7 days |
| **Access Level** | Contributor (no merge rights) |

```bash
# Ideal for: feat/oracle-cache, feat/new-voice-command, feat/gallery-export
```

### 🔴 Tier 3 — Core Maintainer

**Scope:** Architecture decisions, release management, security triage, cross-platform builds.

| Requirement | Details |
|---|---|
| **Prerequisites** | 3+ merged PRs, demonstrated domain expertise |
| **Review Process** | Invited by Founder |
| **Expected SLA** | Active involvement in triage & reviews |
| **Access Level** | Write access, protected branch bypass |

**Skills we actively recruit for:**
- 🔌 Electron IPC security & process isolation
- 🖥️ Native OS integration (Windows/macOS/Linux)
- 🗃️ Vector databases (LanceDB) & RAG pipelines
- 🎨 UI animation (GSAP, WebGL, Framer Motion, R3F)
- 📱 ADB protocol & mobile automation

---

<div align="center">

## ⚙️ DEVELOPMENT ENVIRONMENT SETUP

</div>

### 📋 System Requirements

| Resource | Minimum | Recommended | Notes |
|---|---|---|---|
| **RAM** | 4 GB | 8 GB+ | RAG indexing is memory-intensive |
| **Disk** | ~3 GB | SSD + 5 GB free | Vector indexes grow over time |
| **OS** | Windows 10/11 | Same (primary dev target) | macOS/Linux builds in progress |
| **Node.js** | LTS (v20+) | Latest LTS | Match `.nvmrc` if present |
| **Network** | Required | Stable low-latency | Model API calls require connectivity |
| **Microphone** | Required | High-quality | Core voice input mechanism |

### 🚀 Quick Start Sequence

```bash
# 1️⃣ Clone the repository
git clone https://github.com/Rachit-Kakkad1/ARKIS_AI.git
cd ARKIS_AI

# 2️⃣ Install dependencies (postinstall hook runs electron-builder deps)
npm install

# 3️⃣ Configure environment variables
cp .env.example .env
# Edit .env with your development API keys

# 4️⃣ Launch development server (hot reload enabled)
npm run dev

# 5️⃣ Open DevTools in the renderer process
# Ctrl+Shift+I (Windows/Linux) or Cmd+Option+I (macOS)
```

### 🔧 Available NPM Scripts

| Command | Function | Use Case |
|---|---|---|
| `npm run dev` | Launch electron-vite dev server | Daily development |
| `npm run build` | Typecheck + production build | Pre-merge validation |
| `npm run typecheck` | TypeScript compilation check | Before every commit |
| `npm run typecheck:node` | Main/preload typecheck | Backend-only validation |
| `npm run typecheck:web` | Renderer typecheck | Frontend-only validation |
| `npm run lint` | ESLint analysis | Code quality gate |
| `npm run format` | Prettier auto-format | Style normalization |
| `npm run build:win` | Windows NSIS + MSI installer | Release packaging |
| `npm run build:mac` | macOS DMG | Release packaging |
| `npm run build:linux` | AppImage / Snap / deb | Release packaging |

### 🗂️ Project Structure Map

```
ARKIS_AI/
├── src/
│   ├── main/                    # 🔴 PRIVILEGED — Node.js + Electron APIs
│   │   ├── index.ts             # App lifecycle, protocols, secure storage
│   │   ├── auto/                # Widget & website builders
│   │   ├── handlers/            # Drop zone, screen peeler, phantom coder
│   │   ├── logic/               # Files, shell, ADB, Gmail, memory ops
│   │   ├── security/            # Vault + lock screen mechanisms
│   │   ├── services/            # RAG, wormhole, live coding, research
│   │   └── workflow/            # Workflow persistence layer
│   │
│   ├── preload/                 # 🟡 BRIDGE — contextBridge IPC surface
│   │   └── index.ts             # Exposes controlled IPC to renderer
│   │
│   └── renderer/                # 🟢 SANDBOXED — React UI only
│       └── src/                 #    NO Node.js modules allowed here
│           ├── components/      # React components & widgets
│           ├── functions/       # IPC wrapper functions
│           ├── tools/           # Tool invocation handlers
│           └── services/        # Voice service, state management
│
├── build/                       # Installer icons, macOS entitlements
├── resources/                   # Packaged assets
├── electron-builder.yml         # Build configuration
├── electron.vite.config.ts      # Vite/Electron pipeline config
├── eng.traineddata              # Tesseract OCR language data
└── package.json                 # Dependency manifest
```

---

<div align="center">

## 🏗️ PROJECT ARCHITECTURE

</div>

### Process Model

ARKIS follows a **strict split-process architecture** — understanding this is **non-negotiable** for contributors.

```mermaid
flowchart TB
  subgraph Renderer["🟢 Renderer (Chromium + React) — SANDBOXED"]
    UI[UI / Voice / Widgets]
    ZU[Zustand Stores]
    RIO[IPC Invoke / Listeners]
  end

  subgraph Preload["🟡 Preload (Isolated World) — BRIDGE"]
    CB[contextBridge Exposure]
  end

  subgraph Main["🔴 Main Process (Node.js + Electron) — PRIVILEGED"]
    IPC[ipcMain Handlers]
    AUTO[Automation: nut-js, Puppeteer, ADB]
    DATA[(LanceDB / JSON / electron-store)]
    SEC[safeStorage + Vault Files]
  end

  UI --> RIO
  RIO --> CB
  CB --> IPC
  IPC --> AUTO
  IPC --> DATA
  IPC --> SEC
```

### ⚠️ The Golden Rule of ARKIS Architecture

```
┌─────────────────────────────────────────────────────────────┐
│  🚨 RENDERER CODE MUST NEVER IMPORT NODE CORE MODULES 🚨    │
│                                                             │
│  ❌ import fs from 'fs'          ← FORBIDDEN in renderer    │
│  ❌ import { exec } from 'child_process'  ← FORBIDDEN       │
│  ❌ require('path')              ← FORBIDDEN in renderer    │
│                                                             │
│  ✅ window.electron.ipcRenderer.invoke('read-file', path)   │
│  ✅ window.electron.ipcRenderer.invoke('run-shell-command') │
│                                                             │
│  All privileged operations MUST flow through IPC bridge.    │
└─────────────────────────────────────────────────────────────┘
```

### IPC Channel Taxonomy

Every privileged operation is exposed through an `ipcMain.handle` channel. Here is the complete taxonomy:

| Domain | Channels | Risk Level |
|---|---|---|
| **🪟 Window / Capture** | `get-screen-source` | 🟡 Medium |
| **🔐 Secrets** | `secure-save-keys`, `secure-get-keys`, `check-keys-exist` | 🔴 Critical |
| **💬 Chat Log** | `add-message`, `get-history` | 🟢 Low |
| **📁 Files** | `read-directory`, `read-file`, `write-file`, `file-ops`, `file:open`, `file:reveal` | 🔴 Critical |
| **📱 Apps** | `open-app`, `close-app`, `get-running-apps`, `get-installed-apps` | 🟡 Medium |
| **⚙️ System** | `get-system-stats`, `get-drives` | 🟢 Low |
| **🖥️ Shell** | `run-shell-command` | 🔴 Critical |
| **🔍 Search** | `google-search`, `index-folder`, `search-files` | 🟡 Medium |
| **🧠 RAG** | `ingest-codebase`, `consult-oracle`, `cancel-ingestion` | 🟡 Medium |
| **👻 Ghost UI** | `ghost-sequence`, `ghost-click-coordinate`, `ghost-scroll`, `get-screen-size`, `set-volume`, `take-screenshot`, `copy-file-to-clipboard` | 🔴 Critical |
| **🪟 Windows** | `teleport-windows` | 🟡 Medium |
| **📦 Drop Zones** | `ghost-drag-and-drop`, `move-file-to-category`, `spawn-drop-zone-ui`, `close-drop-zone-ui` | 🟡 Medium |
| **🔮 Widgets / Tunnel** | `create-widget`, `close-widgets`, `open-wormhole`, `close-wormhole` | 🟡 Medium |
| **🌐 Web Stunt** | `hack-website` | 🔴 Critical |
| **💻 Live Code** | `start-live-coding`, `open-in-vscode` | 🔴 Critical |
| **🏗️ Site Builder** | `build-animated-website` | 🟡 Medium |
| **🔄 Workflows** | `load-workflows`, `save-workflow`, `delete-workflow` | 🟡 Medium |
| **🔬 Research** | `execute-deep-research`, `read-notion-reports` | 🟢 Low |
| **📧 Gmail** | `gmail-read`, `gmail-send`, `gmail-draft` | 🔴 Critical |
| **🖼️ Gallery** | `get-gallery`, `save-image-to-gallery`, `delete-image`, `open-image-location`, `save-image-external` | 🟡 Medium |
| **📝 Notes** | `save-note`, `get-notes`, `delete-note` | 🟢 Low |
| **🧠 Memory** | `save-core-memory`, `search-core-memory` | 🟢 Low |
| **📍 Location** | `get-live-location` | 🟡 Medium |
| **🔒 Vault** | `check-vault-status`, `get-personality`, `set-personality`, `setup-vault-pin`, `verify-vault-pin`, `setup-vault-face`, `verify-vault-face` | 🔴 Critical |
| **📱 ADB** | `adb-*` (17 channels) | 🔴 Critical |

### Adding a New IPC Channel

```typescript
// 1️⃣ Define handler in src/main/logic/your-module.ts
export async function yourOperation(payload: YourPayload): Promise<YourResult> {
  // Validate input
  if (!payload || typeof payload !== 'object') {
    throw new Error('Invalid payload: expected object');
  }
  
  // Sanitize paths / inputs
  const safePath = path.normalize(payload.path);
  if (!safePath.startsWith(allowedBase)) {
    throw new Error('Path traversal detected');
  }
  
  // Execute privileged operation
  return await performOperation(safePath);
}

// 2️⃣ Register in ipcMain (main process entry point or module init)
ipcMain.handle('your-channel', async (_event, payload) => {
  return await yourOperation(payload);
});

// 3️⃣ Expose in preload/index.ts
contextBridge.exposeInMainWorld('electron', {
  ipcRenderer: {
    // ... existing channels
    invokeYourChannel: (payload: YourPayload) => 
      ipcRenderer.invoke('your-channel', payload),
  },
});

// 4️⃣ Create typed wrapper in renderer/src/functions/
export async function callYourChannel(payload: YourPayload): Promise<YourResult> {
  return await window.electron.ipcRenderer.invokeYourChannel(payload);
}
```

---

<div align="center">

## 📏 CODING STANDARDS

</div>

### TypeScript — Strict Mode Mandate

| Rule | Requirement | Rationale |
|---|---|---|
| **`strict: true`** | ✅ Enforced in `tsconfig.json` | Zero `any` tolerance |
| **No implicit `any`** | ✅ Required | Explicit typing prevents runtime errors |
| **Null checks** | ✅ Required | Prevents undefined access crashes |
| **Unused variables** | ❌ Forbidden | ESLint catches dead code |

### Naming Conventions

| Entity | Convention | Example |
|---|---|---|
| **Files** | `kebab-case.ts` | `file-search.ts`, `voice-service.ts` |
| **IPC Channels** | `kebab-case` | `'read-file'`, `'run-shell-command'` |
| **Functions** | `camelCase` | `executeDeepResearch()`, `saveCoreMemory()` |
| **Interfaces / Types** | `PascalCase` | `UserPayload`, `AutomationResult` |
| **Constants** | `UPPER_SNAKE_CASE` | `MAX_RETRIES`, `DEFAULT_TIMEOUT` |
| **React Components** | `PascalCase` | `VoiceWidget`, `GalleryView` |
| **CSS Classes** | `kebab-case` (Tailwind) | `flex items-center gap-2` |

### Code Organization Principles

```
📐 The SOLID Principles Applied to ARKIS:

S — Single Responsibility: Each IPC handler does ONE thing
O — Open/Closed: Extend via new channels, don't mutate existing ones
L — Liskov Substitution: Interface contracts must be honored
I — Interface Segregation: Small, focused IPC payloads
D — Dependency Inversion: Depend on abstractions (interfaces), not concretions
```

### File Header Convention

```typescript
/**
 * @module module-name
 * @description Brief description of what this module does
 * @process main | preload | renderer
 * @security critical | medium | low
 * @since YYYY-MM-DD
 */
```

### Error Handling Protocol

```typescript
// ✅ CORRECT — Structured error handling
try {
  const result = await performOperation(payload);
  return { success: true, data: result };
} catch (error) {
  console.error('[module-name] Operation failed:', error);
  return { 
    success: false, 
    error: error instanceof Error ? error.message : 'Unknown error' 
  };
}

// ❌ WRONG — Silent failures
try {
  await performOperation(payload);
} catch (e) {
  // Empty catch — NEVER do this
}
```

### Import Organization

```typescript
// 1. External dependencies
import { ipcMain, shell } from 'electron';
import path from 'path';

// 2. Internal modules (grouped by domain)
import { validatePath } from '../security/path-validation';
import { logOperation } from '../services/audit-log';

// 3. Types / Interfaces
import type { FilePayload, FileResult } from '../../types';
```

---

<div align="center">

## 🔀 GIT WORKFLOW & BRANCHING STRATEGY

</div>

### Branch Naming Convention

```
<type>/<scope>-<description>

Examples:
  feat/oracle-cache          → New caching layer for RAG oracle
  fix/adb-reconnect          → Fix ADB reconnection logic
  docs/ipc-api-reference     → Update IPC documentation
  refactor/voice-service     → Restructure voice processing module
  security/vault-encryption  → Enhance vault encryption
  deps/update-groq-sdk       → Update Groq SDK dependency
  chore/ci-pipeline          → CI/CD configuration changes
```

### Branch Types

| Prefix | Purpose | Example |
|---|---|---|
| `feat/` | New features or capabilities | `feat/gallery-export` |
| `fix/` | Bug fixes | `fix/ipc-memory-leak` |
| `docs/` | Documentation changes | `docs/readme-update` |
| `refactor/` | Code restructuring (no behavior change) | `refactor/file-handlers` |
| `security/` | Security hardening | `security/input-sanitization` |
| `perf/` | Performance improvements | `perf/lancedb-batch-index` |
| `test/` | Test additions or modifications | `test/ipc-handlers` |
| `chore/` | Maintenance tasks | `chore/dependency-audit` |
| `deps/` | Dependency updates | `deps/update-electron` |
| `ci/` | CI/CD pipeline changes | `ci/build-optimization` |

### Git Workflow

```bash
# 1. Sync with latest main
git checkout main
git pull origin main

# 2. Create feature branch
git checkout -b feat/your-feature_name

# 3. Make changes, commit with conventional format
git add .
git commit -m "feat(module): describe change (#issue)"

# 4. Push branch
git push origin feat/your_feature_name

# 5. Create Pull Request via GitHub UI
#    → Use the PR template provided in .github/pull_request_template.md
```

---

<div align="center">

## 📝 COMMIT MESSAGE PROTOCOL

</div>

### Conventional Commits Specification

ARKIS follows the [Conventional Commits](https://www.conventionalcommits.org/) specification with issue tracking.

```
<type>(<scope>): <description> (#<issue_number>)

[optional body]

[optional footer(s)]
```

### Commit Types

| Type | When to Use | Emoji |
|---|---|---|
| `feat` | New feature or capability | ✨ |
| `fix` | Bug fix or regression repair | 🐛 |
| `docs` | Documentation changes | 📚 |
| `style` | Code style (formatting, no logic change) | 💎 |
| `refactor` | Code restructuring (no behavior change) | 🔧 |
| `perf` | Performance optimization | ⚡ |
| `test` | Test additions or modifications | 🧪 |
| `chore` | Maintenance, config, tooling | 🛠️ |
| `security` | Security hardening | 🔒 |
| `deps` | Dependency updates | 📦 |
| `ci` | CI/CD pipeline changes | 🔄 |

### ✅ Valid Examples

```bash
✨ feat(oracle): add LanceDB caching layer for semantic search (#42)
🐛 fix(adb): resolve reconnection timeout on Android 14 (#38)
📚 docs(readme): update IPC channel reference table (#15)
🔧 refactor(voice): extract transcription logic into service module (#51)
⚡ perf(lancedb): batch ingest folders instead of single-file loop (#67)
🔒 security(vault): add path traversal guard for file operations (#29)
📦 deps: update groq-sdk from 0.35 to 0.37 (#73)
```

### ❌ Invalid Examples

```bash
❌ "Integrated desktop widget"           ← No type, no scope, no issue
❌ "resolved IPC memory leak"            ← No type prefix, no issue ID
❌ "fix stuff"                           ← Vague description
❌ "Update file"                         ← Meaningless
❌ "WIP"                                 ← Incomplete message
```

### Multi-Commit PRs

When a PR requires multiple commits, use **squash merge** or keep commits logically separated:

```bash
# Good: Atomic commits within a single PR
feat(voice): add wake word detection (#10)
feat(voice): integrate silence filtering (#10)
fix(voice): handle edge case in audio buffer (#10)
```

---

<div align="center">

## 🧪 TESTING & QUALITY ASSURANCE

</div>

### Pre-Submission Checklist

Before opening any PR, verify **all** items below:

#### 🔴 Mandatory Gates

- [ ] **`npm run typecheck`** passes with zero errors
- [ ] **`npm run lint`** passes with zero warnings
- [ ] **`npm run format`** has been run (Prettier applied)
- [ ] **App boots** in development mode (`npm run dev`)
- [ ] **New IPC channels** are documented in PR description
- [ ] **Security-sensitive changes** include threat analysis

#### 🟡 Strongly Recommended

- [ ] **Manual smoke test** of affected functionality
- [ ] **UI changes** include before/after screenshots or video
- [ ] **Performance-sensitive changes** include benchmark comparison
- [ ] **Cross-platform** considerations addressed (if applicable)

### Testing Destructive Operations

> ⚠️ **CRITICAL:** ARKIS can delete files, execute shell commands, and control your system. **NEVER test destructive operations on your primary machine.**

| Operation | Safe Testing Method |
|---|---|
| File deletion (`file-ops`) | Use a **temporary directory** or **VM** |
| Shell execution (`run-shell-command`) | Use a **sandboxed user account** |
| ADB commands | Use an **emulator** or **test device** |
| Puppeteer automation | Use a **disposable browser profile** |
| Vault operations | Use a **test PIN**, not your production credentials |

### Manual Testing Protocol

```
📋 Manual Test Plan Template:

1. Setup:
   - OS: Windows 11 / macOS / Linux
   - Node: v20.x
   - API Keys: [Gemini / Groq configured]

2. Test Cases:
   - [ ] TC1: App launches without errors
   - [ ] TC2: New feature responds to valid input
   - [ ] TC3: New feature handles invalid input gracefully
   - [ ] TC4: No regression in existing functionality
   - [ ] TC5: IPC channel returns expected result type

3. Edge Cases:
   - [ ] Empty payload handling
   - [ ] Network timeout behavior
   - [ ] Concurrent operation handling
   - [ ] Permission denied scenarios

4. Cleanup:
   - [ ] No orphaned processes
   - [ ] No leaked file handles
   - [ ] No residual temp files
```

---

<div align="center">

## 🛡️ SECURITY MANDATE

</div>

### 🚨 Security-First Development Philosophy

ARKIS operates with **direct OS-level execution** and **local vault decryption**. This means:

> **Every IPC channel is a potential attack surface.**  
> **Every payload is untrusted until validated.**  
> **Every file operation is a potential path traversal.**

### Threat Model

| Threat Vector | Mitigation Strategy | Contributor Responsibility |
|---|---|---|
| **RCE via IPC** | Payload validation, input sanitization | Validate ALL inputs in handlers |
| **Path Traversal** | `path.normalize()` + prefix checks | Never use raw user paths |
| **Key Leakage** | `safeStorage` encryption, vault PIN | Never log or expose keys |
| **IPC Bridge Bypass** | `contextBridge` isolation | Never expose `require` or `process` |
| **XSS in Renderer** | Content Security Policy | Never use `dangerouslySetInnerHTML` |
| **Privilege Escalation** | Process separation | Renderer never imports Node modules |

### Security Code Review Checklist

```
🔒 Security Review Checklist — REQUIRED for all PRs:

[ ] All IPC payloads are validated (type + range + format)
[ ] File paths are normalized and restricted to allowed directories
[ ] No secrets, keys, or tokens in logs, errors, or responses
[ ] No eval(), Function(), or dynamic require() calls
[ ] No dangerouslySetInnerHTML without sanitization
[ ] Shell commands use parameterized arguments (no string concatenation)
[ ] Error messages do not leak internal paths or system details
[ ] New permissions are justified and documented
```

### Vulnerability Disclosure

```
┌─────────────────────────────────────────────────────────────────┐
│  🚨 SECURITY VULNERABILITY REPORTING PROTOCOL                   │
│                                                                 │
│  If you discover a vulnerability that enables:                  │
│    • Remote Code Execution (RCE)                                │
│    • API key / vault data exfiltration                          │
│    • IPC bridge bypass                                          │
│    • Privilege escalation                                       │
│                                                                 │
│  DO NOT open a public GitHub issue.                             │
│                                                                 │
│  Report directly to: kakkadrachit1@gmail.com                    │
│                                                                 │
│  Required in your report:                                       │
│    1. Severity Assessment (Low/Medium/High/Critical)           │
│    2. Affected Component (Main/Renderer/IPC/Vault/ADB)         │
│    3. Technical Reproduction Steps                              │
│    4. Demonstrated Impact                                       │
│    5. Remediation Advice (if available)                         │
│                                                                 │
│  You will receive an acknowledgment within 48 hours.            │
└─────────────────────────────────────────────────────────────────┘
```

---

<div align="center">

## 🔐 IPC BRIDGE PROTOCOL

</div>

### The IPC Contract

Every IPC channel follows a strict contract. Violating this contract is the **most common contributor mistake**.

```typescript
// ─────────────────────────────────────────────
// IPC CHANNEL LIFECYCLE
// ─────────────────────────────────────────────

// 1. MAIN PROCESS — Define handler with validation
ipcMain.handle('channel-name', async (_event, payload: PayloadType) => {
  // Step 1: Validate payload
  if (!isValidPayload(payload)) {
    throw new Error('Invalid payload structure');
  }
  
  // Step 2: Sanitize inputs
  const sanitized = sanitizePayload(payload);
  
  // Step 3: Execute operation
  const result = await executeOperation(sanitized);
  
  // Step 4: Return structured result
  return { success: true, data: result };
});

// 2. PRELOAD — Expose via contextBridge (NEVER expose raw ipcRenderer)
contextBridge.exposeInMainWorld('electron', {
  ipcRenderer: {
    invokeChannel: (payload: PayloadType) => 
      ipcRenderer.invoke('channel-name', payload),
  },
});

// 3. RENDERER — Invoke through exposed bridge
const result = await window.electron.ipcRenderer.invokeChannel(payload);
```

### Payload Validation Rules

| Rule | Implementation | Example |
|---|---|---|
| **Type check** | `typeof payload === 'object'` | Reject strings, numbers, null |
| **Required fields** | `if (!payload.path) throw ...` | Fail fast on missing data |
| **Path sanitization** | `path.normalize()` + prefix check | Prevent `../../../etc/passwd` |
| **Size limits** | `if (payload.data.length > MAX) throw ...` | Prevent memory exhaustion |
| **Allowlist** | Validate against known values | `if (!ALLOWED_APPS.includes(app)) throw ...` |

---

<div align="center">

## 🔑 KEY MANAGEMENT & VAULT OPERATIONS

</div>

### BYOK (Bring Your Own Key) Model

ARKIS uses a **user-controlled key model**. Contributors must understand:

| Principle | Implementation |
|---|---|
| **Keys never leave the machine** | Stored in `arkis_secure_vault.json` |
| **Encryption via OS APIs** | Electron `safeStorage` when available |
| **Vault PIN protection** | bcrypt-hashed PIN required for access |
| **Face biometric option** | face-api.js descriptor matching |
| **No hardcoded keys** | Zero keys in source code, ever |

### 🚫 Absolute Prohibitions

```
┌─────────────────────────────────────────────────────────────┐
│  🚫 NEVER DO THESE — IMMEDIATE PR REJECTION                 │
│                                                             │
│  ❌ Hardcode API keys in source files                       │
│  ❌ Log API keys or vault contents to console               │
│  ❌ Send keys over network (except to official model APIs)  │
│  ❌ Store keys in localStorage (use vault only)             │
│  ❌ Commit .env files with real keys                        │
│  ❌ Expose keys through IPC to renderer                     │
│  ❌ Use eval() with user-controlled strings                 │
│  ❌ Disable Content Security Policy                         │
│                                                             │
│  Violation = Immediate PR closure + potential ban.          │
└─────────────────────────────────────────────────────────────┘
```

---

<div align="center">

## ⚖️ TERMS & CONDITIONS FOR CONTRIBUTORS

</div>

### Legal Framework

By contributing to ARKIS, you agree to the following terms:

#### 1. **License Grant**

All contributions are licensed under the **MIT License** (see [LICENSE](LICENSE)). You retain copyright but grant perpetual, irrevocable rights to the ARKIS project and its users.

#### 2. **Original Work Warranty**

You certify that:
- Your contribution is **your original work** or you have the **legal right** to submit it
- The contribution does **not infringe** any third-party intellectual property rights
- If AI-assisted, you have **reviewed and understand** every line of generated code
- The contribution does **not contain** malicious code, backdoors, or hidden functionality

#### 3. **No Compensation**

ARKIS is an **open-source, volunteer-driven project**. Contributors receive **no financial compensation**. Recognition is provided through:
- GitHub contributor attribution
- Maintainer status (for qualifying contributions)
- Public acknowledgment in release notes

#### 4. **Code of Conduct Compliance**

All contributors must adhere to the [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Violations may result in:
- PR closure
- Temporary ban from the repository
- Permanent ban for severe or repeated violations

#### 5. **Security Responsibility**

Contributors are responsible for:
- Ensuring their code does not introduce security vulnerabilities
- Promptly addressing security issues identified during review
- Cooperating with responsible disclosure if vulnerabilities are found in their contributions

#### 6. **Maintainer Discretion**

The Founder and designated maintainers reserve the right to:
- **Accept, reject, or request modifications** to any contribution
- **Close PRs** that do not meet quality, security, or architectural standards
- **Revert merged code** that causes critical issues in production
- **Modify contribution guidelines** at any time

#### 7. **Intellectual Property**

- ARKIS name, logo, and branding are **not** covered by the MIT license
- Contributors may not use ARKIS branding for commercial purposes without explicit permission
- Forks must clearly differentiate from the official ARKIS project

#### 8. **Liability Disclaimer**

> **ARKIS can delete, modify, and execute code on your systems. Contributors are not liable for misuse of the software by end users. However, contributors ARE responsible for the security and correctness of their own contributions.**

---

<div align="center">

## 📋 PULL REQUEST PROTOCOL

</div>

### PR Submission Workflow

```
📤 PR Submission Checklist:

┌─ PRE-SUBMISSION ──────────────────────────────────────────┐
│ [ ] Branch is up-to-date with main                       │
│ [ ] npm run typecheck passes                              │
│ [ ] npm run lint passes                                   │
│ [ ] npm run format applied                                │
│ [ ] Manual testing completed                              │
│ [ ] Security review checklist completed                   │
│ [ ] Screenshots/video attached (for UI changes)           │
└───────────────────────────────────────────────────────────┘

┌─ PR CREATION ─────────────────────────────────────────────┐
│ [ ] Title follows conventional commit format              │
│ [ ] PR template is fully filled out                       │
│ [ ] Linked issue is referenced                            │
│ [ ] Change type checkboxes selected                       │
│ [ ] Scope checkboxes selected                             │
│ [ ] Security impact section completed                     │
│ [ ] AI-assisted disclosure (if applicable)                │
└───────────────────────────────────────────────────────────┘

┌─ POST-SUBMISSION ─────────────────────────────────────────┐
│ [ ] Respond to reviewer comments within 7 days            │
│ [ ] Address requested changes promptly                    │
│ [ ] Keep PR updated with main branch                      │
│ [ ] Do not force-push unless requested                    │
└───────────────────────────────────────────────────────────┘
```

### PR Title Format

```
<type>(<scope>): <concise description> (#<issue>)

Examples:
  feat(oracle): add LanceDB caching layer for faster semantic search (#42)
  fix(adb): resolve reconnection timeout on Android 14 devices (#38)
  security(vault): add path traversal guard for file operations (#29)
  perf(lancedb): batch ingest folders instead of single-file loop (#67)
```

### PR Description Template

The official PR template is located at [`.github/pull_request_template.md`](.github/pull_request_template.md). **You must complete all sections.** The template includes:

| Section | Purpose |
|---|---|
| **Summary** | 2-5 bullet points describing the problem and fix |
| **Change Type** | Categorize the PR (bug fix, feature, refactor, etc.) |
| **Scope** | Identify affected areas (Main, Renderer, IPC, etc.) |
| **Linked Issues** | Connect to GitHub issues |
| **Root Cause** | For bug fixes: explain WHY the bug occurred |
| **Security Impact** | 🚨 MANDATORY — assess security implications |
| **Diagram** | Visual representation of data flow (if applicable) |

### UI Change Requirements

If your PR modifies the user interface:

```
📸 UI Change Documentation:

Before:
[Screenshot or description of current behavior]

After:
[Screenshot or description of new behavior]

Animation/Transition Notes:
- Duration: XXms
- Easing: cubic-bezier(...)
- Trigger: [user action / system event]
```

---

<div align="center">

## 🤖 AI-ASSISTED DEVELOPMENT DISCLOSURE

</div>

### AI-Generated Code Policy

> 🤖 **Built with Gemini, Claude, Cursor, Copilot, or any AI tool? Awesome — just be transparent.**

Since ARKIS is an **AI-first operating system**, AI-assisted code is treated as a **first-class citizen**. Transparency enables better review.

### Disclosure Requirements

For any PR containing AI-generated or AI-assisted code:

- [ ] **Mark as AI-assisted** in the PR title or description (e.g., `[AI] feat(oracle): add caching`)
- [ ] **Specify the tool(s)** used (Gemini, Claude, Cursor, Copilot, etc.)
- [ ] **Note testing level**: `untested` / `lightly tested` / `fully tested locally`
- [ ] **Confirm understanding** of what the generated code does (especially IPC and memory management)
- [ ] **Resolve automated review bot comments** before requesting human review

### AI Code Quality Expectations

| Expectation | Details |
|---|---|
| **No blind copy-paste** | Review every line AI generates |
| **Understand IPC implications** | AI may not grasp ARKIS's security model |
| **Verify type safety** | AI may produce `any` or incorrect types |
| **Test locally** | AI cannot test against your specific setup |
| **Remove AI artifacts** | No AI comments, placeholder text, or debug logs |

---

<div align="center">

## 📊 CODE REVIEW CHECKLIST

</div>

### For Contributors — Self-Review Before Submitting

```
🔍 Self-Review Checklist:

FUNCTIONAL CORRECTNESS:
[ ] Feature works as described in the issue
[ ] Edge cases are handled (null, empty, invalid input)
[ ] Error messages are informative and non-revealing
[ ] No regression in existing functionality

CODE QUALITY:
[ ] TypeScript strict mode passes
[ ] ESLint has zero warnings
[ ] Code follows naming conventions
[ ] No dead code or unused imports
[ ] Functions are focused and single-responsibility
[ ] No console.log() in production code (use proper logging)

SECURITY:
[ ] All IPC payloads are validated
[ ] No hardcoded secrets or keys
[ ] File paths are sanitized
[ ] Shell commands are parameterized
[ ] Error messages don't leak internal details

PERFORMANCE:
[ ] No unnecessary blocking on main thread
[ ] Async operations use proper await/then
[ ] No memory leaks (event listeners cleaned up)
[ ] Large operations are batched or chunked

DOCUMENTATION:
[ ] PR template is fully completed
[ ] New IPC channels are documented
[ ] README updated if public API changed
[ ] Code comments explain WHY, not WHAT
```

### For Reviewers — Evaluation Criteria

```
📋 Reviewer Evaluation Matrix:

| Criteria              | Weight | Pass Threshold |
|-----------------------|--------|----------------|
| Functional Correctness | 25%    | All test cases pass |
| Code Quality          | 20%    | Zero lint/type errors |
| Security              | 25%    | No vulnerabilities |
| Performance           | 10%    | No regressions |
| Documentation         | 10%    | Complete PR template |
| Architecture Fit      | 10%    | Aligns with project direction |

Overall Score ≥ 80% → Approve & Merge
Overall Score 60-79% → Request Changes
Overall Score < 60% → Close PR
```

---

<div align="center">

## 🏅 BECOMING A CORE MAINTAINER

</div>

### The Path to Maintainer Status

ARKIS is selectively expanding its maintainer team. Here is the progression:

```
📈 Maintainer Progression Ladder:

Level 0 — Observer
  └─ Star the repo, read the code, understand the architecture

Level 1 — Contributor (1-2 merged PRs)
  └─ Bug fixes, small features, documentation improvements

Level 2 — Trusted Contributor (3-5 merged PRs)
  └─ Complex features, architecture contributions, active in discussions

Level 3 — Core Maintainer (Invitation Only)
  └─ Write access, release management, security triage, architecture decisions

Level 4 — Co-Founder (Rare, Exceptional)
  └─ Full project ownership, strategic direction, public representation
```

### Maintainer Expectations

| Responsibility | Details |
|---|---|
| **Code Reviews** | Review PRs within 3-5 business days |
| **Issue Triage** | Label, categorize, and respond to issues |
| **Release Management** | Participate in version planning and testing |
| **Security Response** | Address vulnerabilities within 48 hours |
| **Community Engagement** | Participate in discussions and help newcomers |
| **Architecture Stewardship** | Ensure code aligns with project vision |

### Applying for Maintainer Status

1. **Merge 3+ PRs** demonstrating consistent quality and understanding
2. **Open an issue** titled `[Maintainer Application]` with:
   - List of your contributions (PRs, issues, discussions)
   - Areas of expertise within ARKIS
   - Vision for the project
3. **Founder review** — decision communicated within 7 days

---

<div align="center">

## 🗺️ CURRENT PRIORITIES & ROADMAP

</div>

### 🔥 High Priority (Q2 2026)

| Initiative | Status | Help Needed |
|---|---|---|
| **Engine Stability** | 🟡 In Progress | WebSocket connection hardening for multimodal live agent |
| **BYOK Security** | 🟢 Active | Audit key handling, eliminate edge cases in vault |
| **Agentic Tools** | 🟡 In Progress | Expand RAG Oracle and Mobile Telekinesis (ADB) |
| **Cross-Platform** | 🔴 Planned | macOS and Linux build pipeline preparation |

### 📋 Help Wanted Labels

Monitor these GitHub labels for contribution opportunities:

| Label | Meaning |
|---|---|
| `good first issue` | Ideal for newcomers |
| `help wanted` | Actively seeking contributions |
| `bug` | Something is broken — fix it |
| `enhancement` | New feature request |
| `security` | Security-related task |
| `documentation` | Docs improvements needed |

---

<div align="center">

## 📞 COMMUNICATION CHANNELS

</div>

| Channel | Purpose | Link |
|---|---|---|
| **GitHub Issues** | Bug reports, feature requests | [Issues](https://github.com/Rachit-Kakkad1/ARKIS_AI/issues) |
| **GitHub Discussions** | Questions, ideas, architecture talks | [Discussions](https://github.com/Rachit-Kakkad1/ARKIS_AI/discussions) |
| **Security Reports** | Vulnerability disclosure (private) | kakkadrachit1@gmail.com |
| **Maintainer Contact** | Direct communication with Founder | [Instagram](https://www.instagram.com/rachit.0529/) |

---

<div align="center">

## 📚 ADDITIONAL RESOURCES

</div>

| Document | Contents |
|---|---|
| [README.md](README.md) | Project overview, architecture, setup |
| [SECURITY.md](SECURITY.md) | Threat model, vulnerability reporting |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | Community standards and enforcement |
| [LICENSE](LICENSE) | MIT License full text |
| [ARKIS_CAPABILITY_REPORT.md](ARKIS_CAPABILITY_REPORT.md) | Detailed capability assessment |

---

<div align="center">

## 🏁 ACKNOWLEDGMENTS

</div>

ARKIS stands on the shoulders of **extraordinary** open-source infrastructure. We are grateful to the maintainers of:

**Electron** · **Vite** · **React** · **TypeScript** · **Tailwind CSS** · **Google GenAI SDK** · **Groq** · **LanceDB** · **Puppeteer** · **face-api.js** · **Tesseract.js** · **Monaco Editor** · **Leaflet** · **React Flow** · **Zustand** · **Framer Motion** · **GSAP** · **Three.js** · **nut.js** · **xterm.js** · **Recharts** · **Axios** · **Cheerio** · **PDF-Parse** · **Mammoth** · **bcrypt.js** · **electron-store** · **ESLint** · **Prettier**

Your work makes ARKIS possible. 🙏

---

<div align="center">

## ⚡ FINAL WORDS FROM THE FOUNDER

</div>

> *"I built ARKIS because I believe AI should **execute**, not just **converse**. Every contribution to this project brings us closer to a world where your computer truly understands what you want — and does it."*
>
> **— Rachit Kakkad (RK)**, Founder & Product Lead

If this guide helped you make a meaningful contribution — **thank you**. The future of human-computer interaction is being written, one PR at a time.

<div align="center">

<p align="center">
  <a href="https://github.com/Rachit-Kakkad1/ARKIS_AI/stargazers"><img src="https://img.shields.io/github/stars/Rachit-Kakkad1/ARKIS_AI?style=for-the-badge&color=10b981&logo=github&logoColor=white" alt="Stars"></a>
  <a href="https://github.com/Rachit-Kakkad1/ARKIS_AI/network/members"><img src="https://img.shields.io/github/forks/Rachit-Kakkad1/ARKIS_AI?style=for-the-badge&color=10b981&logo=git&logoColor=white" alt="Forks"></a>
  <a href="https://github.com/Rachit-Kakkad1/ARKIS_AI/graphs/contributors"><img src="https://img.shields.io/github/contributors/Rachit-Kakkad1/ARKIS_AI?style=for-the-badge&color=10b981&logo=github&logoColor=white" alt="Contributors"></a>
</p>

### 🧬 ARKIS — Neural OS. Execution Over Conversation.

*System online. Ready to forge.*

</div>

<!-- CONTRIBUTING.md v2.0 — Generated 2026-04-06 -->
<!-- Author: ARKIS AI — Autonomous Reasoning & Knowledge Intelligence System -->
<!-- Founder: Rachit Kakkad (RK) -->
