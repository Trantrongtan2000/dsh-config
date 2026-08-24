# DeepSeek Harness (DSH) — Windows Optimized Configuration & Context Engine

[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-v0.1.1--rc.2-blue.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![Platform](https://img.shields.io/badge/Platform-Windows%2011%20(x64)-0078D6.svg)](https://microsoft.com/windows)
[![Token Optimization](https://img.shields.io/badge/Token%20Savings-~85%25%20per%20turn-success.svg)](#token-optimization-architecture)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

The production-ready, highly-optimized configuration repository for **DeepSeek Harness (DSH)** on Windows 11. Specifically engineered to eliminate prompt bloat, enable high-precision visual reasoning, integrate persistent local memory, and streamline agentic coding workflows.

---

## 🌟 Key Optimizations & Features

### 1. ⚡ Two-Stage Just-In-Time (JIT) Skill Catalog
- **Problem**: Default DSH scans 60+ skills with 500-char descriptions, wasting **~8,500 tokens on every single turn**.
- **Solution**: Condenses 67 skill descriptions to crisp, trigger-oriented **≤100 character strings**.
- **Result**: Baseline context catalog shrinks by **~85% (from 8.5k down to ~1.2k tokens)** while retaining **100% autonomous model skill discovery**.

### 2. 👁️ Transparent Multi-Tier Vision (`@anionex/dsh-vision-toolkit`)
- **Direct Image Pasting**: Text-only models (`combo/ow`, DeepSeek V3/R1) automatically route visual inputs through **Google Gemini 3.6/3.7 Flash** without breaking chat state.
- **6 Visual Meta-Tools**: `vision_describe`, `vision_ground` (bounding-box coordinates), `vision_ocr` (long-screenshot OCR), `vision_crop`, `restore_ui` (image-to-React/Tailwind), `restore_structure` (sketch-to-Mermaid).

### 3. 📊 Context Telemetry & Diagnostics (`dsh-context`)
- **Visual Context Dashboard**: Real-time 6-color stacked token bar breakdown (`System`, `Tools`, `User`, `Injected Context`, `Assistant`, `Tool Results`).
- **In-Chat Command**: Type `/context` anytime to inspect per-step token evolution, prunes, and compaction events.

### 4. 🧠 SQLite Local Memory (`dsh-local-memory`)
- Persistent, vector-searchable long-term memory across sessions.
- On-demand recall: answers *"What were the architectural decisions for this project?"* without bloating static system prompts.

### 5. 🪟 Windows 11 Native Enhancements
- **In-Browser Directory Picker**: Replaced background OS `IFileOpenDialog` hangs with interactive in-app browsing modal.
- **Sandbox Escalation Patch**: Auto-approves redundant permissions under `danger-full-access` mode.
- **Empty Stream Fallback**: Gracefully parses thinking token blocks in `combo/ow`.

---

## 📁 Repository Structure

```
dsh-config/
├── settings.yaml              # Master settings: Upstream OpenCodex, 9Router, Vision Routing, Danger Presets
├── mcp.json                   # MCP integration: context-mode, llm-checker, context7
├── .env.example               # Environment variable templates
├── profiles/
│   └── web/
│       ├── package.json       # Web Profile plugins: dsh-context, dsh-vision-toolkit, dsh-local-memory
│       └── cordis.patch.yml   # Runtime overrides
└── scripts/
    ├── setup-windows.ps1      # 1-Click Automated Setup for Windows
    └── sanitize-skills.mjs    # Batch Skill Catalog Optimizer (≤100 chars)
```

---

## 🚀 Quick Start (1-Click Windows Setup)

### Step 1: Clone into `~/.dsh`
```powershell
git clone https://github.com/Trantrongtan2000/dsh-config.git "$HOME\.dsh"
```

### Step 2: Run Automated Optimization Script
```powershell
cd "$HOME\.dsh\scripts"
powershell -ExecutionPolicy Bypass -File .\setup-windows.ps1
```

### Step 3: Launch DeepSeek Harness Web Server
```powershell
# From deepseek-harness workspace:
pnpm --filter @deepseek-ai/dsh exec node lib/bin.js web

# Or if dsh CLI is in PATH:
dsh web
```

Open your browser at: **`http://localhost:3080`**.

---

## 🧩 Model Routing Map

| Provider | Endpoint | Models Supported | Capabilities |
| :--- | :--- | :--- | :--- |
| **OpenCodex** | `http://127.0.0.1:10100/v1` | `combo/ow`, `cf`, `coder`, `pro`, `free`, `fast` | Primary reasoning, Agentic code editing, Multimodal |
| **Vision Router** | `http://127.0.0.1:10100/v1` | `google/gemini-3.6-flash`, `google/gemini-3.5-flash` | High-speed, low-cost OCR & visual evidence extraction |
| **9Router** | `http://localhost:20128/v1` | `deepnek`, `ow` | RTK compressed fast routing |

---

## 🛠️ Context Diagnostics & Telemetry

Open any session on `http://localhost:3080` and run `/context` to inspect:
- **Baseline Skill Catalog**: ~1.1k – 1.4k tokens (vs 8.5k unoptimized).
- **Tool Result Pruner**: Automatically truncates terminal outputs exceeding 8 KB (retaining 40 head lines + 120 tail lines).
- **Compaction**: Triggers semantic history summarization at 65% context capacity.

---

## 📜 License

MIT License © 2026 [Trantrongtan2000](https://github.com/Trantrongtan2000).
