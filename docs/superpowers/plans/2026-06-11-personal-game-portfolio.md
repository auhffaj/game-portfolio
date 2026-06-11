# Personal Game Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an Astro + Markdown Chinese-first personal game portfolio site for 5+ in-development action/adventure game projects.

**Architecture:** Astro generates a static site from Markdown content collections. Project and devlog content live in `src/content/`, while reusable UI components render cards, badges, placeholders, and page layout. CSS variables and focused components keep the dark game-creator visual system consistent across desktop and mobile.

**Tech Stack:** Astro, TypeScript content schemas, Markdown content collections, plain CSS, npm scripts, static assets in `public/`.

---

## File Structure

- `package.json`: npm scripts and dependencies for Astro.
- `astro.config.mjs`: Astro site config.
- `tsconfig.json`: TypeScript configuration using Astro defaults.
- `src/content/config.ts`: content collection schemas for projects and devlog.
- `src/content/projects/*.md`: sample project Markdown files used to generate listing and detail pages.
- `src/content/devlog/*.md`: sample devlog Markdown file and future devlog structure.
- `src/layouts/BaseLayout.astro`: document shell, SEO metadata, navigation slot, and shared layout frame.
- `src/components/SiteNav.astro`: top navigation.
- `src/components/ProjectCard.astro`: compact project card for homepage and listing.
- `src/components/StatusBadge.astro`: normalized status labels and colors.
- `src/components/TagList.astro`: reusable tag rendering.
- `src/components/MediaPlaceholder.astro`: fallback cover when a project has no image.
- `src/pages/index.astro`: home page with hero, featured project, selected projects, archive preview, and contact CTA.
- `src/pages/projects/index.astro`: full project listing page.
- `src/pages/projects/[slug].astro`: project detail page generated from Markdown.
- `src/pages/devlog/index.astro`: devlog listing and empty-friendly route.
- `src/pages/about.astro`: creator profile, skills, tools, and contact links.
- `src/styles/global.css`: design tokens, base styles, layout utilities, responsive behavior, and component styling.
- `public/images/projects/.gitkeep`: keeps the project image folder available for future assets.

## Task 1: Scaffold Astro Project

**Files:**
- Create: `package.json`
- Create: `astro.config.mjs`
- Create: `tsconfig.json`
- Create: `src/env.d.ts`
- Create: `public/images/projects/.gitkeep`

- [ ] **Step 1: Create npm and Astro configuration**

Create `package.json` with:

```json
{
  "name": "game-portfolio",
  "type": "module",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview"
  },
  "dependencies": {
    "@astrojs/check": "latest",
    "astro": "latest",
    "typescript": "latest"
  },
  "devDependencies": {}
}
```

Create `astro.config.mjs` with:

```js
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://auhffaj.github.io/game-portfolio'
});
```

Create `tsconfig.json` with:

```json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

Create `src/env.d.ts` with:

```ts
/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />
```

Create an empty `public/images/projects/.gitkeep` file.

- [ ] **Step 2: Install dependencies**

Run:

```bash
npm install
```

Expected: `node_modules/` and `package-lock.json` are created, with no install errors.

- [ ] **Step 3: Run initial build check**

Run:

```bash
npm run build
```

Expected: Astro reports no pages yet or builds the empty scaffold without dependency errors. If it fails because pages do not exist yet, continue to Task 2 and rerun after pages are added.

- [ ] **Step 4: Commit scaffold**

Run:

```bash
git add -A
git commit -m "chore: scaffold astro site"
```

Expected: commit succeeds.

## Task 2: Add Content Schemas And Sample Markdown

**Files:**
- Create: `src/content/config.ts`
- Create: `src/content/projects/ember-runner.md`
- Create: `src/content/projects/iron-echo.md`
- Create: `src/content/projects/deep-gear.md`
- Create: `src/content/projects/moonfall-ruins.md`
- Create: `src/content/projects/signal-blade.md`
- Create: `src/content/projects/void-cartographer.md`
- Create: `src/content/devlog/first-archive-note.md`

- [ ] **Step 1: Define content collection schemas**

Create `src/content/config.ts` with:

```ts
import { defineCollection, z } from 'astro:content';

const linkSchema = z.object({
  demo: z.string().url().optional().or(z.literal('')),
  video: z.string().url().optional().or(z.literal('')),
  repo: z.string().url().optional().or(z.literal('')),
  store: z.string().url().optional().or(z.literal('')),
  article: z.string().url().optional().or(z.literal(''))
}).default({});

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    status: z.enum(['prototype', 'in-development', 'paused', 'released']),
    genre: z.string(),
    engine: z.string(),
    period: z.string(),
    pitch: z.string(),
    featured: z.boolean().default(false),
    priority: z.number().int().min(1).default(99),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    links: linkSchema
  })
});

const devlog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    project: z.string().optional(),
    summary: z.string(),
    tags: z.array(z.string()).default([])
  })
});

export const collections = { projects, devlog };
```

- [ ] **Step 2: Add six sample project files**

Create the six project Markdown files with Chinese body content and ASCII frontmatter values. Use this pattern for `src/content/projects/ember-runner.md`:

```md
---
title: "Ember Runner"
status: "in-development"
genre: "Action Platformer"
engine: "Unity"
period: "2025 - Now"
pitch: "在坍塌城市中高速移动、连段战斗、寻找下一条生路。"
featured: true
priority: 1
tags: ["Action", "Platformer", "Movement", "Combat"]
links:
  demo: ""
  video: ""
  repo: ""
  store: ""
---

## 项目概览

《Ember Runner》是一个强调冲刺、墙跳和近距离连段的动作平台原型。当前重点是打磨移动手感，让玩家在高速路线选择中保持清晰判断。

## 设计亮点

- 冲刺、跳跃和攻击共享节奏资源，鼓励玩家把移动和战斗连接起来。
- 关卡以短路线和垂直空间为主，便于快速迭代手感。
- 敌人设计围绕打断、追击和空间压迫展开。

## 技术实现

使用 Unity 构建角色控制器、状态机和基础战斗系统。当前重点是输入缓冲、土狼时间和动画过渡。

## 开发记录

- 2025 Q4：完成基础移动验证。
- 2026 Q1：开始整合敌人原型和房间流程。
```

Create the other five files with the same section structure:

- `iron-echo.md`: `title: "Iron Echo"`, `status: "prototype"`, `genre: "Action Roguelike"`, `engine: "Godot"`, `priority: 2`, tags `Action`, `Roguelike`, `Build`, `Arena`.
- `deep-gear.md`: `title: "Deep Gear"`, `status: "in-development"`, `genre: "Adventure"`, `engine: "Unity"`, `priority: 3`, tags `Adventure`, `Exploration`, `Systems`.
- `moonfall-ruins.md`: `title: "Moonfall Ruins"`, `status: "paused"`, `genre: "Metroidvania"`, `engine: "Unity"`, `priority: 4`, tags `Metroidvania`, `Level Design`, `Boss`.
- `signal-blade.md`: `title: "Signal Blade"`, `status: "prototype"`, `genre: "Combat Prototype"`, `engine: "Unreal Engine"`, `priority: 5`, tags `Combat`, `Timing`, `Prototype`.
- `void-cartographer.md`: `title: "Void Cartographer"`, `status: "in-development"`, `genre: "Exploration Roguelike"`, `engine: "Godot"`, `priority: 6`, tags `Exploration`, `Roguelike`, `Map`.

Each file must include `项目概览`, `设计亮点`, `技术实现`, and `开发记录` sections.

- [ ] **Step 3: Add sample devlog entry**

Create `src/content/devlog/first-archive-note.md` with:

```md
---
title: "作品档案搭建记录"
date: 2026-06-11
project: "ember-runner"
summary: "整理开发中项目的展示结构，让作品集先能承载持续更新。"
tags: ["Portfolio", "Devlog"]
---

这个站点的第一步不是宣布某个游戏完成，而是把正在形成的项目放进一个稳定结构里。后续每个项目都可以持续补充截图、视频、试玩链接和开发记录。
```

- [ ] **Step 4: Run content schema check through build**

Run:

```bash
npm run build
```

Expected: If no pages exist yet, Astro may still report missing pages; content schema errors must not appear. If schema errors appear, fix frontmatter before continuing.

- [ ] **Step 5: Commit content model**

Run:

```bash
git add -A
git commit -m "feat: add portfolio content model"
```

Expected: commit succeeds.

## Task 3: Build Shared Layout And Visual System

**Files:**
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/components/SiteNav.astro`
- Create: `src/components/StatusBadge.astro`
- Create: `src/components/TagList.astro`
- Create: `src/components/MediaPlaceholder.astro`
- Create: `src/styles/global.css`

- [ ] **Step 1: Create global CSS**

Create `src/styles/global.css` with design tokens, base styles, grid texture, cards, buttons, prose, and responsive behavior. Include these required selectors: `:root`, `body`, `a`, `.site-shell`, `.section`, `.section-heading`, `.button`, `.button.secondary`, `.grid-bg`, `.card`, `.project-grid`, `.tag-list`, `.tag`, `.status-badge`, `.media-placeholder`, `.prose`, and mobile rules under `@media (max-width: 720px)`.

The color tokens must include:

```css
:root {
  --bg: #080a0d;
  --panel: #10151b;
  --panel-strong: #151c24;
  --text: #edf4ef;
  --muted: #99a8a4;
  --line: rgba(154, 255, 214, 0.18);
  --cyan: #4ee8c8;
  --amber: #ffbe55;
  --red: #ff5d5d;
  --ink: #050607;
}
```

- [ ] **Step 2: Create base layout**

Create `src/layouts/BaseLayout.astro` with props `title` and `description`, import `../styles/global.css`, render metadata, include `SiteNav`, and wrap content in `.site-shell`.

```astro
---
import SiteNav from '../components/SiteNav.astro';
import '../styles/global.css';

interface Props {
  title?: string;
  description?: string;
}

const {
  title = '个人游戏作品集',
  description = '展示开发中的动作、平台、Roguelike 与冒险游戏项目。'
} = Astro.props;
const pageTitle = title === '个人游戏作品集' ? title : `${title} | 个人游戏作品集`;
---
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content={description} />
    <meta property="og:title" content={pageTitle} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content="website" />
    <title>{pageTitle}</title>
  </head>
  <body>
    <div class="grid-bg" aria-hidden="true"></div>
    <SiteNav />
    <main class="site-shell">
      <slot />
    </main>
  </body>
</html>
```

- [ ] **Step 3: Create shared components**

Create `SiteNav.astro`, `StatusBadge.astro`, `TagList.astro`, and `MediaPlaceholder.astro`.

`StatusBadge.astro` must map statuses:

```ts
const labels = {
  prototype: '原型验证',
  'in-development': '开发中',
  paused: '暂停整理',
  released: '已发布'
};
```

`TagList.astro` accepts `tags: string[]` and renders nothing if the list is empty.

`MediaPlaceholder.astro` accepts `title`, `genre`, and optional `cover`; if `cover` exists, render an image; otherwise render a stylized placeholder with title initials and genre.

- [ ] **Step 4: Build check layout components**

Run:

```bash
npm run build
```

Expected: Build reaches page discovery. If pages are still missing, continue to Task 4.

- [ ] **Step 5: Commit visual foundation**

Run:

```bash
git add -A
git commit -m "feat: add portfolio visual foundation"
```

Expected: commit succeeds.

## Task 4: Implement Home And Project Listing

**Files:**
- Create: `src/components/ProjectCard.astro`
- Create: `src/pages/index.astro`
- Create: `src/pages/projects/index.astro`

- [ ] **Step 1: Create project card component**

Create `src/components/ProjectCard.astro` accepting an Astro content entry prop named `project`. It must render the cover/placeholder, status badge, title, pitch, metadata row, tags, and link to `/projects/${project.slug}/`.

- [ ] **Step 2: Create homepage**

Create `src/pages/index.astro` that:

- Loads all projects with `getCollection('projects')`.
- Sorts by `priority` ascending.
- Finds the first `featured` project.
- Shows a hero with Chinese creator positioning text.
- Shows the featured project.
- Shows the top three projects in a selected projects section.
- Shows a compact archive preview of all projects.
- Shows a short about/contact CTA.

- [ ] **Step 3: Create project listing page**

Create `src/pages/projects/index.astro` that loads all projects, sorts by priority, and renders every project with `ProjectCard`. Include a short intro explaining that these are in-development projects and prototypes.

- [ ] **Step 4: Build check homepage and listing**

Run:

```bash
npm run build
```

Expected: Build succeeds or only fails because detail/devlog/about pages are not implemented yet. No component or content errors should appear.

- [ ] **Step 5: Commit homepage and listing**

Run:

```bash
git add -A
git commit -m "feat: add portfolio home and project listing"
```

Expected: commit succeeds.

## Task 5: Implement Project Details, Devlog, And About Pages

**Files:**
- Create: `src/pages/projects/[slug].astro`
- Create: `src/pages/devlog/index.astro`
- Create: `src/pages/about.astro`

- [ ] **Step 1: Create project detail route**

Create `src/pages/projects/[slug].astro` with `getStaticPaths()` returning all project entries. Render header metadata, media placeholder, rendered Markdown content, and optional links. Hide empty links.

- [ ] **Step 2: Create devlog listing**

Create `src/pages/devlog/index.astro` that loads `devlog`, sorts by date descending, and renders title, date, summary, and tags. If entries are empty, show a friendly Chinese empty state pointing back to `/projects/`.

- [ ] **Step 3: Create about page**

Create `src/pages/about.astro` with sections for creator identity, development focus, tools, and contact. Use placeholder contact labels that are easy to replace: GitHub, Bilibili, itch.io, Email.

- [ ] **Step 4: Run full build**

Run:

```bash
npm run build
```

Expected: Build completes successfully and outputs static files to `dist/`.

- [ ] **Step 5: Commit remaining pages**

Run:

```bash
git add -A
git commit -m "feat: add project detail and profile pages"
```

Expected: commit succeeds.

## Task 6: Verify Responsiveness And Markdown Maintenance

**Files:**
- Modify: `src/content/projects/ember-runner.md`
- Check: generated pages in local browser

- [ ] **Step 1: Start dev server**

Run:

```bash
npm run dev
```

Expected: Astro prints a local URL such as `http://localhost:4321/`.

- [ ] **Step 2: Inspect key routes**

Open the local URL and inspect these routes at desktop and mobile widths:

- `/`
- `/projects/`
- `/projects/ember-runner/`
- `/devlog/`
- `/about/`

Expected: no overlapping text, broken links, empty image gaps, or unreadable cards.

- [ ] **Step 3: Test Markdown-driven update**

Edit `src/content/projects/ember-runner.md` and change the `pitch` value to:

```yaml
pitch: "高速移动、短兵战斗和坍塌城市探索交织在一起。"
```

Refresh `/` and `/projects/ember-runner/`.

Expected: both pages show the updated pitch without layout code changes.

- [ ] **Step 4: Restore polished sample pitch if desired**

Keep the new pitch if it reads better. Otherwise restore the previous pitch:

```yaml
pitch: "在坍塌城市中高速移动、连段战斗、寻找下一条生路。"
```

- [ ] **Step 5: Run production build**

Run:

```bash
npm run build
```

Expected: build succeeds.

- [ ] **Step 6: Commit verification polish**

Run:

```bash
git add -A
git commit -m "test: verify markdown portfolio workflow"
```

Expected: commit succeeds if files changed. If no files changed, skip this commit.

## Task 7: Push Completed Site

**Files:**
- Check: repository state

- [ ] **Step 1: Confirm clean build and status**

Run:

```bash
npm run build
git status --short
```

Expected: build succeeds. `git status --short` is empty or only shows intentional files that need committing.

- [ ] **Step 2: Push commits**

Run:

```bash
git push
```

Expected: commits push to `git@github.com:auhffaj/game-portfolio.git`.

---

## Self-Review

Spec coverage:

- Astro + Markdown architecture is covered by Tasks 1 and 2.
- Home, listing, detail, devlog, and about pages are covered by Tasks 4 and 5.
- Dark editor plus arcade visual direction is covered by Task 3.
- Missing media and optional links are covered by Tasks 3 and 5.
- 5+ sample projects are covered by Task 2.
- Markdown maintenance verification is covered by Task 6.
- Build and push verification is covered by Task 7.

Placeholder scan:

- The plan intentionally uses replaceable sample contact labels on the about page, but does not leave implementation steps undefined.
- No task depends on an unspecified future implementation.

Type consistency:

- Project fields match `src/content/config.ts` and are reused consistently as `status`, `genre`, `engine`, `period`, `pitch`, `featured`, `priority`, `tags`, `cover`, and `links`.
- Status values match the schema and badge labels.
