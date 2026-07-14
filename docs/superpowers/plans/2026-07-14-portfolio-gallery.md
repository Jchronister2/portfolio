# Portfolio Gallery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the static resume page with a verified interactive portfolio gallery, publish a current general resume, and produce a private repository-publication audit.

**Architecture:** Keep GitHub Pages runtime static and dependency-free. Store curated exhibit content in `projects.js`, render the gallery and accessible detail dialog from `app.js`, and isolate the hero canvas in `hero-field.js`. Use Node-based structural tests and Playwright browser tests for behavior and layout.

**Tech Stack:** HTML5, CSS, vanilla JavaScript, Canvas 2D, Node.js tests, Playwright, GitHub Pages.

## Global Constraints

- No target-company names in public resume copy or filename.
- No customer data, credentials, private screenshots, or internal source excerpts.
- Windmill public wording is `Windmill agent platform for Kartorium engineering workflows`.
- Avalanche is full-time `Developer` work and retains `microcontroller-based IoT control system`.
- Respect `prefers-reduced-motion`, keyboard navigation, and responsive layout.
- Do not change other repository visibility as part of this implementation.

---

### Task 1: Establish Content Contracts And Tests

**Files:**
- Create: `package.json`
- Create: `tests/site-structure.test.mjs`
- Create: `tests/portfolio.spec.mjs`
- Create: `projects.js`

**Interfaces:**
- Produces: `window.PORTFOLIO_PROJECTS`, an array of exhibit objects consumed by `app.js` and `hero-field.js`.

- [ ] Write structural tests for required landmarks, public-copy boundaries, six exhibit IDs, and the general resume link.
- [ ] Write browser tests for filters, dialog focus management, keyboard behavior, reduced motion, links, and three target viewports.
- [ ] Run the tests and verify the pre-redesign site fails the new expectations.
- [ ] Add the six source-backed exhibit records with titles, categories, roles, technologies, evidence-safe summaries, details, and links.

### Task 2: Build The Gallery Experience

**Files:**
- Replace: `index.html`
- Replace: `styles.css`
- Create: `app.js`
- Create: `hero-field.js`
- Create: `assets/portrait.jpg`
- Create: `assets/tie-that-binds.png`
- Create: `assets/kartorium-production.png`
- Create: `assets/kartorium-visual-twin.png`
- Create: `assets/kartorium-ai-search.png`

**Interfaces:**
- Consumes: `window.PORTFOLIO_PROJECTS`.
- Produces: filter buttons, exhibit grid, accessible detail dialog, hero canvas, resume timeline, and contact surface.

- [ ] Build semantic page landmarks and the full-bleed hero.
- [ ] Implement the project filter and accessible detail dialog.
- [ ] Implement the pointer- and keyboard-aware hero project field.
- [ ] Build responsive styling for mobile, tablet, and desktop without card nesting or layout shifts.
- [ ] Capture and optimize only public-safe project imagery.
- [ ] Run structural and browser tests until they pass.

### Task 3: Publish A Current General Resume

**Files:**
- Create: private Career version folder `2026-07-14-general-technical-founder-portfolio-v1`
- Replace: `Jonathan_Chronister_Resume_2026.pdf`
- Create: `resume.html`

**Interfaces:**
- Produces: the public PDF linked from the site and the private source, gate report, and readiness note.

- [ ] Draft one-page role-neutral resume copy from current evidence notes.
- [ ] Render the PDF without browser headers or footers.
- [ ] Run Job Helper quality gates and rendered-text verification.
- [ ] Visually inspect the PDF for clipping, density, and balanced whitespace.
- [ ] Copy the verified PDF into the portfolio repo and update the site link.

### Task 4: Verify And Publish GitHub Pages

**Files:**
- Modify as needed: `tests/portfolio.spec.mjs`, `styles.css`, `app.js`, `hero-field.js`

**Interfaces:**
- Produces: tested branch, GitHub commit, and deployed Pages site.

- [ ] Run all Node and Playwright tests.
- [ ] Capture desktop and mobile screenshots and inspect them for overlap, blank media, and framing.
- [ ] Run a public-data and secret scan over the repository diff.
- [ ] Commit the intended files, push the branch, integrate into `main`, and wait for the Pages build.
- [ ] Verify the deployed site and resume URL return HTTP 200 and repeat a browser smoke test against production.

### Task 5: Audit Repository Publication Candidates

**Files:**
- Create: private Career note `03 Evidence/Repository Public Release Audit 2026-07-14.md`
- Modify: private Career `04 Resume and LinkedIn/Current Resume.md`

**Interfaces:**
- Produces: ranked public-release recommendations and exact cleanup actions.

- [ ] Inventory repositories across Jchronister2, local Projects, and relevant Karta-owned work.
- [ ] Scan candidate repositories for secrets, personal data, proprietary code, missing licenses, generated artifacts, and poor public framing.
- [ ] Classify each candidate and document concrete blockers or release steps.
- [ ] Update the Career portfolio/current-resume notes and today's Life daily note with final artifact links.
