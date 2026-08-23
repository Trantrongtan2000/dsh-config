# DeepSeek Harness (DSH) — Master Configuration & Profile Setup

This repository contains the complete configuration setup for **DeepSeek Harness (DSH)**, tailored for high-performance agentic coding, hybrid routing, multi-tier vision capabilities, and local GPU acceleration (Ollama Ornith 1.5 9B / ROCm).

---

## 📂 Repository Structure

```text
dsh-config/
├── settings.yaml              # Master settings: Providers (9Router, OpenCodex, Ollama), Models, Vision Router
├── mcp.json                   # MCP servers integration (context-mode, llm-checker, context7)
├── .env.example               # Environment variable templates
└── profiles/
    └── web/
        ├── package.json       # Plugin dependencies & active bundle manifest
        ├── cordis.patch.yml   # Profile-level runtime patch overrides
        └── pnpm-workspace.yaml# Workspace monorepo settings
```

---

## ⚡ Key Integrations Configured

1. **Smart Model Providers**:
   - **9Router (`http://localhost:20128/v1`)**: Fast-routing, RTK token compression, and fallback across 40+ cloud providers.
   - **OpenCodex (`http://127.0.0.1:10100/v1`)**: Universal Codex proxy with ChatGPT account pool management.
   - **Ollama Local GPU (`http://127.0.0.1:11434/v1`)**: High-throughput local inference (`ornith-1.5:64k`, `deepseek-r1:32k`, `qwen2.5-coder:32k`).

2. **Active Plugin Suite**:
   - `dsh-find-plugin`: In-app plugin marketplace and settings configuration.
   - `dsh-vision-router`: Multi-tier vision pipeline (`vision_describe`, `vision_ground`, `vision_crop`, `vision_pixel_diff`).
   - `dsh-pdf-vision`: Multi-page document scanner and inspector.
   - `dsh-file-upload`: Seamless document ingestion with Microsoft MarkItDown CLI.
   - `dsh-cost-meter` & `dsh-effort-slider`: Dynamic token accounting and reasoning effort control.
   - `dsh-tri-layer`: Tri-layer hybrid coding architecture (6 Meta-Tools, ScopeDiffGate, Headroom CCR).

3. **Active MCP Servers**:
   - `context-mode`: Token-efficient dynamic context indexing & search.
   - `llm-checker`: Automated code assertion and model verification.
   - `context7`: Up-to-date documentation provider.

---

## 🚀 Quick Restore / Setup on a New Machine

### 1. Clone this repository
```bash
git clone https://github.com/Trantrongtan2000/dsh-config.git ~/.dsh
```

### 2. Install dependencies for the Web profile
```bash
cd ~/.dsh/profiles/web
pnpm install
```

### 3. Launch DeepSeek Harness Web Server
```bash
pnpm dlx @deepseek-ai/dsh web
```
Access the web dashboard at: `http://127.0.0.1:3080`.

---

## 📄 License
MIT License.
