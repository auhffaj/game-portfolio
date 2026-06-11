# Personal Game Portfolio Website Design

Date: 2026-06-11

## Goal

Build a Chinese-first personal website for showcasing a portfolio of in-development game projects. The site should help visitors understand the creator's game development ability, style, and project direction. It should feel like an independent game creator or small studio site, while staying easy to maintain as projects evolve.

## Audience

Primary visitors are collaborators, recruiters, peers, and people interested in the creator's development work. The site should make it easy for them to scan multiple projects, understand the creator's strengths, and open individual project pages for deeper detail.

## Core Direction

The site will use Astro with Markdown content collections. Each game project will be maintained as a Markdown file, allowing new projects and updates to be added without editing layout code. The first version will include 5-6 sample project entries that can be replaced with real work.

The content language is Chinese. Technical terms such as engine names, tools, and project titles can remain in English when natural.

## Site Structure

### Home Page

The home page should behave as the main portfolio entry point, not a resume-style introduction page.

It includes:

- Top navigation: works, devlog, about, contact.
- Hero section with a concise creator positioning statement, such as making fast-paced action game prototypes with exploration and adventure elements.
- Featured in-development project area, highlighting one main project.
- Selected projects section with three representative works.
- Full project archive section for browsing 5+ projects by status, genre, engine, and tags.
- Short about section and contact links near the bottom.

The home page should quickly communicate both personality and capability. It should support limited media assets by using polished default project covers when screenshots are missing.

### Project Listing

The project listing page presents all projects in a dense, scannable layout. Cards should include:

- Cover or generated placeholder.
- Project title.
- Development status.
- Genre or project type.
- Engine or main technology.
- Short one-line pitch.
- Key tags.

The listing should support future filtering by status, genre, engine, and tags, but the first version can keep filtering simple if needed.

### Project Detail Page

Each project detail page is rendered from a Markdown file. It includes:

- Header: title, status, genre, engine, development period, and core pitch.
- Media section: screenshots, video, GIF, or a generated development placeholder when assets are missing.
- Overview: what the game is, what the player does, and current development progress.
- Design highlights: movement feel, combat loop, level structure, enemy systems, item systems, or other gameplay features.
- Technical implementation: engine, tools, systems, and the creator's role.
- Development record: chronological milestones or short progress notes.
- Links: playable build, video, repository, store page, article, or social post. Missing links are hidden.

The page should make unfinished projects feel intentional and understandable rather than incomplete.

### Devlog

The site should reserve a devlog structure for future updates. Devlog entries live in Markdown and can be linked to projects. The first version may include the route and sample content, but does not need a full publishing workflow.

### About And Contact

The about page should focus on the creator's game development identity, skills, tools, and current interests. It should not read like a generic biography. Contact links can include email, Bilibili, itch.io, GitHub, Steam, or other platforms as available.

## Visual Design

The visual direction is dark editor energy plus arcade intensity:

- Background: deep gray or near black.
- Accent colors: cyan-green, amber, and small red status accents.
- Texture: subtle grid, scanline, or coordinate-system cues.
- Avoid making the whole site feel like a retro pixel-art theme.
- Typography: clear modern Chinese sans-serif body text, with stronger display styling for titles.
- Cards: information-dense, readable, and structured around cover, status, tags, and pitch.
- Motion: light hover movement, border glow, tag highlights, and a lightweight hero background effect.
- Mobile: prioritize readability and reduce nonessential motion.

The palette should avoid becoming a single-color purple, beige, brown, or dark-blue theme.

## Content Model

Project Markdown files live in `src/content/projects/`.

Each project should define frontmatter similar to:

```yaml
title: "Project Name"
engine: "Unity"
period: "2025 - Now"
status: "in-development"
genre: "action-adventure"
pitch: "One sentence describing the core player experience."
featured: true
priority: 1
tags: ["Action", "Platformer", "Roguelike"]
cover: "/images/projects/project-name/cover.jpg"
links:
  demo: ""
  video: ""
  repo: ""
  store: ""
```

Project body content should include overview, design highlights, technical notes, and development record sections.

Devlog Markdown files live in `src/content/devlog/` and can reference a project slug.

Images live in `public/images/projects/`. When a project has no image, the UI should render a styled placeholder rather than a broken or empty image.

## Architecture

Use Astro for static site generation and Markdown content collections for structured project data.

Suggested high-level structure:

- `src/pages/index.astro`: home page.
- `src/pages/projects/index.astro`: project listing.
- `src/pages/projects/[slug].astro`: project detail page.
- `src/pages/devlog/index.astro`: devlog listing.
- `src/pages/about.astro`: about page.
- `src/content/projects/`: project Markdown files.
- `src/content/devlog/`: devlog Markdown files.
- `src/components/`: reusable navigation, project card, tag, status badge, media placeholder, and layout components.
- `src/styles/`: global styles and design tokens.
- `public/images/projects/`: project media assets.

## Error Handling And Empty States

- Missing project cover renders a deterministic placeholder based on project title or tags.
- Missing optional links are hidden.
- Empty devlog state shows a short message and points users back to projects.
- Invalid or incomplete project frontmatter should fail during build through Astro content schema validation.

## Testing And Verification

Implementation should be verified with:

- `npm run build` for static generation and schema validation.
- Browser inspection of the local site on desktop and mobile widths.
- Check that the home page, project listing, at least one detail page, devlog listing, and about page render correctly.
- Add or edit one sample Markdown project and confirm pages update automatically.
- Confirm text does not overlap or overflow on mobile.
- Confirm missing images and missing links render cleanly.

## Success Criteria

The first complete version is successful when:

- The home page clearly communicates that the creator makes action, platformer, roguelike, or adventure game projects.
- At least 5 sample in-development projects are browseable.
- Each project has a detail page generated from Markdown.
- The site remains polished even with limited screenshots or videos.
- The site is Chinese-first and easy to update.
- The build completes successfully.

## Out Of Scope For First Version

- CMS integration.
- User accounts or comments.
- Complex interactive filtering beyond the initial project browsing needs.
- E-commerce, payments, or store integration beyond external links.
- Full bilingual support.
- A complete long-form devlog publishing system.
