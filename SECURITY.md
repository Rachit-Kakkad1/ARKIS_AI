# Security Policy

If you believe you've found a legitimate security vulnerability in the ARKIS OS Agent, please report it privately. Do not open public GitHub issues for critical zero-days or remote code execution (RCE) flaws.

## Reporting

Report vulnerabilities directly via email to the Lead Architect:

- **gamerpandeyharsh@gmail.com**

Please allow up to 48 hours for an initial response. ARKIS is currently a solo-developed project, but all severe reports are triaged with the highest priority.

### Required in Reports

To ensure rapid triage, please include:

1. **Title & Severity Assessment** (Low/Medium/High/Critical)
2. **Affected Component** (e.g., Main Process IPC, React UI, LanceDB Oracle, Mobile ADB Bridge)
3. **Technical Reproduction** (Exact steps to trigger the flaw)
4. **Demonstrated Impact** (What does this allow an attacker to do?)
5. **Environment** (OS Version, ARKIS Version)
6. **Remediation Advice** (Suggested fix, if applicable)

Reports without clear reproduction steps or demonstrated impact will be deprioritized.

---

## 🛡️ ARKIS Trust & Threat Model (CRITICAL)

ARKIS is **not** a cloud-based web app. It is a local, kernel-level Operating System extension built on Electron. Because of this, the security model operates under the **"Trusted Operator"** paradigm.

### 1. The Trusted Operator Assumption

ARKIS assumes that anyone who has unlocked the host machine and launched the application is the **Trusted Operator**.

- ARKIS is designed to execute commands, read files, click the screen, and modify the OS on behalf of the user.
- **If a user explicitly asks ARKIS to delete a file, and ARKIS deletes it, that is a feature, not a vulnerability.** * Vulnerabilities are defined as actions taken *without* the user's consent, or malicious escalation *bypassing\* the IPC bridge.

### 2. Single-User Boundary

ARKIS does **not** model one installation as a multi-tenant, adversarial boundary.

- It is designed for one user per machine/OS profile.
- If multiple mutually untrusted users share the same OS login profile, the security boundary is already broken at the OS level, not by ARKIS.

### 3. 100% BYOK (Bring Your Own Key) Architecture

Privacy is absolute. ARKIS operates on a strict zero-trust architecture regarding external servers.

- **Your API keys (Gemini, Groq, Tavily, Notion) NEVER touch our servers.**
- Credentials are encrypted locally using your Operating System's native secure keychain:
  - **Windows:** `DPAPI` via Electron `safeStorage`
  - **macOS:** Apple Keychain
  - **Linux:** Secret Service API
- The keys are stored in a local, encrypted `arkis_secure_vault.json` file.
- **Out of Scope:** Reports demonstrating that a malicious actor who already has root access to your machine can decrypt this file are out of scope. If an attacker has root, the machine is already compromised.

---

## ❌ Out of Scope

The following scenarios are considered expected behavior under the ARKIS threat model and will be closed as `invalid` or `no-action`:

1. **Prompt Injection (Without Boundary Bypass):** "Tricking" the LLM via text injection is out of scope _unless_ it results in an unauthorized bypass of the Electron IPC bridge or executes a restricted OS command without user confirmation.
2. **Local Physical Access:** Any attack that requires the attacker to physically sit at the unlocked host machine.
3. **Malicious Workspace Files:** "An attacker writes a malicious payload into `notes.txt`, and the RAG Oracle reads it." Reading files is the Oracle's job. Unless you can prove the RAG pipeline executes the text as arbitrary code, this is out of scope.
4. **Expected OS Execution:** Reports treating explicit operator-control surfaces (like the `run_terminal` or `click_on_screen` tools) as vulnerabilities. These are intentional, trusted-operator features.
5. **Missing Network Headers:** Missing HSTS or similar web-centric headers on local Electron `file://` or `localhost` protocols.

---

## ✅ In Scope (High Priority)

We are highly interested in reports regarding:

1. **IPC Bridge Escapes:** Any method where the untrusted React Renderer process can execute arbitrary Node.js code in the Main Process without using the predefined `ipcMain.handle` channels.
2. **Remote Code Execution (RCE):** Any method where an external, remote attacker can force the ARKIS engine to execute code without the local Trusted Operator's consent.
3. **Vault Key Leakage:** Flaws in how `safeStorage` encrypts/decrypts the BYOK credentials, leading to keys being logged in plaintext, exposed to the Renderer process unnecessarily, or leaked over the network.
4. **Path Traversal:** Flaws in the `read_file` or `manage_file` tools that allow the AI to bypass intended directory restrictions (if configured).

---

## Bug Bounties

ARKIS is a labor of love and an open-source initiative. There is currently no bug bounty program and no budget for paid reports. Please still disclose responsibly so we can secure the engine for the community. The best way to help the project right now is by responsibly disclosing and submitting PRs.

<!-- Update iteration 2: 20260405_160718 -->

<!-- Update iteration 4: 20260405_160719 -->

<!-- Update iteration 6: 20260405_160719 -->

<!-- Update iteration 8: 20260405_160719 -->

<!-- Update iteration 10: 20260405_160720 -->

<!-- Update iteration 12: 20260405_160720 -->

<!-- Update iteration 14: 20260405_160720 -->

<!-- Update iteration 16: 20260405_160721 -->

<!-- Update iteration 18: 20260405_160721 -->

<!-- Update iteration 20: 20260405_160721 -->

<!-- Update iteration 22: 20260405_160722 -->

<!-- Update iteration 24: 20260405_160722 -->

<!-- Update iteration 26: 20260405_160722 -->

<!-- Update iteration 28: 20260405_160723 -->

<!-- Update iteration 30: 20260405_160723 -->

<!-- Update iteration 32: 20260405_160723 -->

<!-- Update iteration 34: 20260405_160724 -->

<!-- Update iteration 36: 20260405_160724 -->

<!-- Update iteration 38: 20260405_160724 -->

<!-- Update iteration 40: 20260405_160725 -->

<!-- Update iteration 42: 20260405_160725 -->

<!-- Update iteration 44: 20260405_160725 -->

<!-- Update iteration 46: 20260405_160725 -->

<!-- Update iteration 48: 20260405_160726 -->

<!-- Update iteration 50: 20260405_160726 -->

<!-- Commit-ID-Iteration-1 -->

<!-- Commit-ID-Iteration-3 -->

<!-- Commit-ID-Iteration-5 -->

<!-- Commit-ID-Iteration-7 -->

<!-- Commit-ID-Iteration-9 -->

<!-- Commit-ID-Iteration-11 -->

<!-- Commit-ID-Iteration-13 -->

<!-- Commit-ID-Iteration-15 -->

<!-- Commit-ID-Iteration-17 -->

<!-- Commit-ID-Iteration-19 -->

<!-- Commit-ID-Iteration-21 -->

<!-- Commit-ID-Iteration-23 -->

<!-- Commit-ID-Iteration-25 -->

<!-- Commit-ID-Iteration-27 -->

<!-- Commit-ID-Iteration-29 -->

<!-- Commit-ID-Iteration-31 -->

<!-- Commit-ID-Iteration-33 -->

<!-- Commit-ID-Iteration-35 -->

<!-- Commit-ID-Iteration-37 -->

<!-- Commit-ID-Iteration-39 -->

<!-- Commit-ID-Iteration-41 -->

<!-- Commit-ID-Iteration-43 -->

<!-- Commit-ID-Iteration-45 -->

<!-- Commit-ID-Iteration-47 -->

<!-- Commit-ID-Iteration-49 -->

<!-- system_log_1 -->

<!-- system_log_3 -->

<!-- system_log_5 -->

<!-- system_log_7 -->

<!-- system_log_9 -->

<!-- system_log_11 -->

<!-- system_log_13 -->

<!-- system_log_15 -->

<!-- system_log_17 -->

<!-- system_log_19 -->

<!-- system_log_21 -->

<!-- system_log_23 -->

<!-- system_log_25 -->

<!-- system_log_27 -->

<!-- system_log_29 -->

<!-- system_log_31 -->

<!-- system_log_33 -->

<!-- system_log_35 -->

<!-- system_log_37 -->

<!-- system_log_39 -->

<!-- system_log_41 -->

<!-- system_log_43 -->

<!-- system_log_45 -->

<!-- system_log_47 -->

<!-- system_log_49 -->

<!-- update_ref_v_1 -->

<!-- update_ref_v_3 -->

<!-- update_ref_v_5 -->

<!-- update_ref_v_7 -->

<!-- update_ref_v_9 -->

<!-- update_ref_v_11 -->

<!-- update_ref_v_13 -->

<!-- update_ref_v_15 -->

<!-- update_ref_v_17 -->

<!-- update_ref_v_19 -->

<!-- update_ref_v_21 -->

<!-- update_ref_v_23 -->

<!-- update_ref_v_25 -->

<!-- update_ref_v_27 -->

<!-- update_ref_v_29 -->

<!-- update_ref_v_31 -->

<!-- update_ref_v_33 -->

<!-- update_ref_v_35 -->

<!-- update_ref_v_37 -->

<!-- update_ref_v_39 -->

<!-- update_ref_v_41 -->

<!-- update_ref_v_43 -->

<!-- unique-marker-1 -->

<!-- unique-marker-3 -->

<!-- unique-marker-5 -->

<!-- unique-marker-7 -->

<!-- unique-marker-9 -->

<!-- unique-marker-11 -->

<!-- unique-marker-13 -->

<!-- unique-marker-15 -->

<!-- unique-marker-17 -->

<!-- unique-marker-19 -->

<!-- unique-marker-21 -->

<!-- unique-marker-23 -->

<!-- unique-marker-25 -->

<!-- unique-marker-27 -->

<!-- unique-marker-29 -->

<!-- unique-marker-31 -->

<!-- unique-marker-33 -->

<!-- unique-marker-35 -->

<!-- unique-marker-37 -->

<!-- unique-marker-39 -->

<!-- unique-marker-41 -->

<!-- unique-marker-43 -->

<!-- unique-marker-45 -->

<!-- unique-marker-47 -->

<!-- unique-marker-49 -->
