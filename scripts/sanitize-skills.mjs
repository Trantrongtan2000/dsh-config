#!/usr/bin/env node

/**
 * DeepSeek Harness - Skill Catalog Optimizer
 * Condenses all SKILL.md descriptions in ~/.agents/skills to ≤100 characters,
 * reducing static context overhead by ~85% (~7,000 tokens/turn saved).
 */

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const homeDir = os.homedir();
const skillsDir = path.join(homeDir, '.agents', 'skills');

if (!fs.existsSync(skillsDir)) {
  console.log(`[!] Skills directory not found: ${skillsDir}`);
  process.exit(0);
}

const PRECISE_TRIGGERS = {
  "android-native-dev": "Android native apps, Material 3, Kotlin, Compose UI, Gradle builds.",
  "brandkit": "Brand-kit image generation, logo systems, visual identity boards.",
  "browser-use": "Browser automation, web testing, form filling, screenshots, scraping.",
  "buddy-sings": "Generate singing/music for Claude Code companion pet.",
  "caveman": "Ultra-compressed caveman communication mode cutting token usage ~75%.",
  "compress": "Compress natural language memory files (AGENTS.md, todos) into concise format.",
  "computer-use": "Desktop app window control, OS accessibility trees, screenshots, UI clicks.",
  "design-taste-frontend": "Anti-slop frontend design, modern landing pages, portfolios, UI audits.",
  "diagnose": "Systematic debugging loop: reproduce, minimize, hypothesize, instrument, test.",
  "find-skills": "Discover, search, and install new agent skills from community registries.",
  "flutter-dev": "Flutter cross-platform apps, Riverpod/Bloc state, GoRouter, widgets.",
  "frontend-dev": "Full-stack frontend, cinematic animations, generative visual art, copy.",
  "full-output-enforcement": "Enforces complete code generation without placeholder comments or cuts.",
  "fullstack-dev": "Full-stack REST API, Express/Next.js/Python backend-frontend integration.",
  "gemini-interactions-api": "Gemini Interactions API, text generation, function calling, multimodal.",
  "gemini-live-api-dev": "Gemini Live API, bidirectional streaming, WebSocket audio/video VAD.",
  "gemma-read-pdf": "Read, summarize, and analyze PDF files locally using LiteRT Gemma.",
  "gif-sticker-maker": "Convert photos into 4 animated GIF stickers with captions.",
  "gpt-taste": "Elite UX/UI, wide typography, gapless bento grids, GSAP ScrollTrigger.",
  "grill-me": "Interview user relentlessly to stress-test and refine architectural plans.",
  "grill-with-docs": "Stress-test plans against domain models, updating CONTEXT.md and ADRs.",
  "hallmark": "Anti-AI-slop design for greenfield pages, audits, and redesigns.",
  "high-end-visual-design": "High-end agency design standards: fonts, spacing, shadows, micro-motion.",
  "image-to-code": "Generate design images first, deeply analyze, then code matching UI.",
  "imagegen-frontend-mobile": "Mobile app UI image generation, iOS/Android screen concepts & mockups.",
  "imagegen-frontend-web": "Web landing page section-by-section design reference image generation.",
  "industrial-brutalist-ui": "Swiss typography + military terminal aesthetics, rigid data dashboards.",
  "ios-application-dev": "iOS app development, UIKit, SnapKit, SwiftUI, Apple HIG compliance.",
  "magika-visual-map": "Scan directories with Magika AI and generate visual file type maps.",
  "memory-audit": "Review memory quality across purity, freshness, coverage, and structure.",
  "memory-evolution": "Evidence-based memory optimization, recall performance, and pruning.",
  "memory-intake": "Convert unstructured notes into typed, tagged, confidence-scored memory.",
  "minimalist-ui": "Editorial interfaces with warm monochrome palettes and clean bento layouts.",
  "minimax-docx": "DOCX Word document creation, editing, and XSD template formatting.",
  "minimax-music-gen": "Generate music, audio tracks, and songs from lyrics or mood prompts.",
  "minimax-music-playlist": "Generate personalized music playlists from taste and history.",
  "minimax-pdf": "Professional token-based PDF document creation, form filling & restyling.",
  "minimax-xlsx": "Excel spreadsheets (.xlsx), financial models, pivot tables, formulas.",
  "mistral-ocr": "OCR text extraction from PDF, images, Word, Excel using Mistral API.",
  "mmx-cli": "Generate text, images, video, speech, and music via MiniMax CLI platform.",
  "officecli": "Create, inspect, modify, and proofread Office docs (.docx, .xlsx, .pptx).",
  "open-kimi-ppt": "Create, edit, replicate, and export PowerPoint (.pptx) presentations.",
  "orca-cli": "Operate Orca worktrees, terminals, folder contexts, and embedded browser.",
  "orchestration": "Multi-agent coordination, task DAGs, decision gates, worker handoffs.",
  "pr-review": "Review pull requests and validate skills against repository compliance rules.",
  "react-native-dev": "React Native & Expo development, animations, navigation, native UI.",
  "redesign-existing-projects": "Upgrade existing websites/apps to high-end design standards.",
  "shader-dev": "GLSL shaders, ray marching, SDF modeling, fluid simulation, visual FX.",
  "stitch-design-taste": "Generate DESIGN.md semantic design system files for Google Stitch.",
  "tdd": "Test-driven development, red-green-refactor loop, and integration testing.",
  "to-issues": "Break specs or PRDs into granular, trackable issue tracker tickets.",
  "to-prd": "Turn current conversation context into structured PRD specifications.",
  "triage": "Triage issues, review incoming bugs/features, prepare workflow tickets.",
  "tx55-error-checker": "Check TX55 Laser Imager medical printer errors & generate DOCX report.",
  "understand": "Analyze codebase to produce interactive knowledge graph of components.",
  "understand-chat": "Ask architectural questions about codebase using knowledge graph.",
  "understand-dashboard": "Launch interactive web dashboard visualizing codebase knowledge graph.",
  "understand-diff": "Analyze git diffs and PRs to assess affected components and risks.",
  "understand-domain": "Extract business domain models and interactive domain flow graphs.",
  "understand-explain": "Deep-dive code explanation of specific files, functions, or modules.",
  "understand-knowledge": "Analyze LLM wiki knowledge bases with entity extraction & clustering.",
  "understand-onboard": "Generate onboarding guides and architectural overviews for new devs.",
  "using-codex": "Collaborate with Codex CLI agent in shared workspace for autonomous tasks.",
  "vision-analysis": "Analyze, describe, OCR, and extract structured data from images & diagrams.",
  "web-ai-dispatch": "Automate prompt & context dispatch to Web AI chats (ChatGPT, Gemini, Claude).",
  "write-a-skill": "Create new agent skills with proper frontmatter, progressive docs & tools."
};

let modifiedCount = 0;
let totalSkills = 0;

const entries = fs.readdirSync(skillsDir, { withFileTypes: true });

for (const entry of entries) {
  if (!entry.isDirectory()) continue;
  const skillName = entry.name;
  const skillFile = path.join(skillsDir, skillName, 'SKILL.md');
  if (!fs.existsSync(skillFile)) continue;
  
  totalSkills++;
  const rawContent = fs.readFileSync(skillFile, 'utf8');
  
  const match = rawContent.match(/^---\r?\n([\s\S]*?)\r?\n---(\r?\n[\s\S]*)$/);
  if (!match) continue;
  
  const frontmatter = match[1];
  const body = match[2];
  
  let newDesc = PRECISE_TRIGGERS[skillName];
  if (!newDesc) {
    const descMatch = frontmatter.match(/description:\s*(?:>|\|)?\s*([^\n\r]+)/);
    if (descMatch) {
      newDesc = descMatch[1].trim().replace(/^["']|["']$/g, '');
    } else {
      newDesc = `${skillName} specialized agent workflow.`;
    }
  }
  
  if (newDesc.length > 98) {
    newDesc = newDesc.slice(0, 95).trim() + '...';
  }
  
  const safeDesc = JSON.stringify(newDesc);
  
  let newFrontmatter = frontmatter;
  if (/description:/.test(frontmatter)) {
    newFrontmatter = frontmatter.replace(/description:[\s\S]*?(?=\n[a-zA-Z_-]+:|$)/, `description: ${safeDesc}`);
  } else {
    newFrontmatter += `\ndescription: ${safeDesc}`;
  }
  
  const newContent = `---\n${newFrontmatter.trim()}\n---${body}`;
  
  if (newContent !== rawContent) {
    fs.writeFileSync(skillFile, newContent, 'utf8');
    modifiedCount++;
    console.log(`[OK] ${skillName} (${newDesc.length} chars): ${newDesc}`);
  }
}

console.log(`\nSuccessfully sanitized ${modifiedCount}/${totalSkills} skills to ≤100 characters!`);
