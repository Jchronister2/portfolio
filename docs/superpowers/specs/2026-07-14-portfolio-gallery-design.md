# Portfolio Gallery Design

## Purpose

Replace the current resume-only GitHub Pages site with a public portfolio that serves three audiences in order:

1. Hiring managers and recruiters should understand Jonny's seniority, scope, and strongest evidence within one minute.
2. Engineers should be able to inspect architecture, technical decisions, and source links without reading a long resume.
3. Clients and partners should see concrete systems, business context, and delivery ownership without private customer information.

The site remains a static GitHub Pages deployment. It must be fast, accessible, dependency-light, and maintainable without a build pipeline.

## Positioning

Lead with Jonny as a technical founder and senior software engineer who builds production systems for physical operations. Preserve the breadth that differentiates him:

- industrial SaaS and production intelligence
- AI search and production Python processing
- agent-platform orchestration and human approval
- 3D, GIS, and spatial workflows
- IoT controls and hardware/software integration
- practical side projects and developer tools

Avoid a target-company headline, generic AI hype, lone-founder framing, and unsupported scale claims.

## Visual Direction

The site should feel like a working exhibition rather than a marketing landing page.

- Use a white and near-black editorial base with teal, vermilion, yellow, and blue accents so the palette is not one-note.
- Keep corners at 8px or less.
- Use a full-bleed interactive hero field, not a hero card or split-layout hero.
- Use actual public project imagery where it is safe. Use purpose-built interactive diagrams for projects where screenshots would expose customer or personal data.
- Use strong typographic hierarchy, compact labels, and restrained motion.
- Respect `prefers-reduced-motion` and preserve keyboard access.

## Page Structure

### 1. Sticky Header

- Name mark: `JC / systems, products, tools`
- Navigation: Work, Resume, About, Contact
- Compact PDF resume action with a download icon

### 2. Full-Bleed Hero

- H1: `Jonathan Chronister`
- Supporting line: `Technical founder and senior software engineer building dependable systems for physical operations.`
- Interactive project field that reacts to pointer and keyboard focus without resizing the layout.
- Primary action: explore selected work.
- Secondary action: open the general resume PDF.
- A visible hint of the first gallery section on desktop and mobile.

### 3. Selected Work Gallery

Six initial exhibits:

1. Production Intelligence
2. 3D Visual Twin
3. AI Search
4. Windmill Agent Platform
5. Avalanche IoT Control System
6. Practical Tools, including The Tie That Binds and selected utility projects

Filters: All, Industrial, AI and agents, Spatial and 3D, Devices, Tools.

Each exhibit includes:

- project title and category
- concise problem and outcome
- Jonny's role and team context
- technology line
- public source or product link when available
- expandable detail panel with architecture, decisions, and evidence boundaries

### 4. Evidence Strip

Use compact, source-backed signals:

- technical co-founder since 2020
- led a 4-6 person engineering team at peak
- mentored 20+ interns and junior engineers
- reduced measured project load time by 94%
- reduced tracked deployment issues from 1.5 to 0.3 per deployment

Do not imply these metrics all belong to a single project or that Jonny acted alone.

### 5. Resume And Experience

- Compact on-page timeline for Kartorium, Avalanche Escape Rooms, education, and certificate.
- Skills grouped by systems rather than badge clouds.
- One prominent link to the current general resume PDF.
- Public resume title remains company-neutral and role-neutral.

### 6. Contact

- Direct email, LinkedIn, GitHub, and Anchorage location.
- No contact form or third-party tracking.

## Interaction Model

- Project filters are semantic buttons with selected state.
- Exhibit details open in an accessible dialog/drawer and restore focus on close.
- Hero field uses a canvas with labelled project nodes and subtle connecting paths.
- Keyboard users can move through project nodes and open the corresponding exhibit.
- Motion is decorative only and disabled under reduced-motion preferences.

## Content And Evidence Boundaries

- Kartorium is a team and company story. Use `led`, `helped lead`, and `with the team` where appropriate.
- Windmill is described as an agent platform for Kartorium engineering workflows. Do not call it local in public copy, name Codex in the headline, or publish internal PR/script counts.
- Avalanche Escape Rooms was full-time employment. Use `Developer`, not consultant.
- Preserve `microcontroller-based IoT control system` in the Avalanche description.
- AI Search supports production Python ingestion, summaries, embeddings, pgvector, and semantic retrieval. Do not claim complete production RAG or measured relevance.
- Do not expose customer names, private screenshots, source code, email contents, credentials, or internal architecture secrets.

## General Resume

Create a new role-neutral one-page resume from current Career evidence. It should emphasize technical-founder scope, team leadership, production systems, industrial/IoT work, AI Search, agent-platform work, AWS operations, and customer delivery. Use `building production software since 2017` or dated experience rather than an unexplained years-of-experience number.

## Repository Audit

After the site is verified, create a private report that classifies local and GitHub repositories as:

- ready to make public
- public after cleanup
- keep private
- needs manual ownership or licensing decision

Check tracked secrets, private data, generated artifacts, customer references, licenses, documentation quality, commit history, and whether the project strengthens the public portfolio. Do not change repository visibility in this work.

## Acceptance Criteria

- The public site is usable at 375x812, 768x1024, and 1440x900.
- Hero, gallery, dialog, filters, links, and resume download work with keyboard and pointer input.
- No overlapping or clipped text.
- No browser console errors.
- No customer or personal data in the repository.
- The PDF is one page, readable, and text-verified.
- GitHub Pages deploys from the updated main branch and returns HTTP 200.
- The private repository audit names concrete cleanup steps without changing visibility.
