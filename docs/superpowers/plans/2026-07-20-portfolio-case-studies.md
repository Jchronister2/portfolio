# Portfolio Case Studies Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add evidence-rich, privacy-reviewed case-study galleries for Jonny's strongest projects while keeping the static portfolio fast and maintainable.

**Architecture:** Extend each project record with an optional media gallery and render it inside the existing accessible dialog. Keep candidate evidence in a private Career manifest and commit only approved derivative assets to the public repository.

**Tech Stack:** Static HTML, CSS, JavaScript, Node test runner, Playwright, Axe, GitHub Pages

## Global Constraints

- Flashcards remains unchanged until the laptop copy is reconciled.
- Public assets must not expose customer names, emails, credentials, private URLs, financial data, or internal secrets.
- Windmill public copy uses `Windmill Agent Platform` and does not publish internal PR, script, or validator counts.
- Avalanche is full-time employment and must retain the phrase `microcontroller-based IoT control system`.
- The consulting case study cannot publicly name the private client or its product.
- Kartorium claims use team-led wording and approved screenshots only.

---

### Task 1: Private Evidence Manifest

**Files:**
- Create: `C:\Users\Jommbles\Documents\Obsidian Notes\Career\03 Evidence\Portfolio Case Study Evidence Manifest 2026-07-20.md`
- Modify: `C:\Users\Jommbles\Documents\Obsidian Notes\Life\03 Projects\Portfolio.md`

**Interfaces:**
- Consumes: local files, Google Drive search results, public pages, and repository screenshots.
- Produces: a candidate-media table with `project`, `source`, `rights`, `privacy`, `status`, and `public destination` fields.

- [ ] Search local files and Google Drive for Kartorium, Avalanche, Windmill, Claude Cockpit, and anonymized consulting evidence.
- [ ] Record every candidate as `approved`, `needs redaction`, `needs ownership review`, `private reference only`, or `deferred`.
- [ ] Record Flashcards as deferred to the laptop reconciliation.
- [ ] Verify no candidate is copied into the public repository before it is marked approved.

### Task 2: Gallery Data Contract And Tests

**Files:**
- Modify: `projects.js`
- Modify: `tests/site-structure.test.mjs`
- Modify: `tests/portfolio.spec.mjs`

**Interfaces:**
- Consumes: optional `project.gallery` arrays.
- Produces: validated gallery items shaped as `{ src, alt, caption, sourceClass, publicStatus }`.

- [ ] Add failing structure tests requiring non-empty alt text, captions, recognized source classes, approved status, and existing asset paths.
- [ ] Add failing browser tests for thumbnail selection, previous/next controls, keyboard navigation, and generated-art fallback.
- [ ] Run `npm run test:structure` and confirm the new tests fail before implementation.

### Task 3: Accessible Case-Study Media Viewer

**Files:**
- Modify: `index.html`
- Modify: `app.js`
- Modify: `styles.css`

**Interfaces:**
- Consumes: the validated `project.gallery` data contract.
- Produces: `renderProjectGallery(project)` and `selectProjectMedia(index)` behavior inside `#project-dialog`.

- [ ] Add a stable-ratio main image, caption, previous/next icon buttons, and thumbnail list to the dialog.
- [ ] Render the selected media item and update alt text, caption, button states, and `aria-current`.
- [ ] Support ArrowLeft and ArrowRight while the dialog is open without breaking Escape or focus restoration.
- [ ] Hide the viewer for projects without approved gallery media.
- [ ] Run `npm run test:structure` and the focused Playwright gallery tests until they pass.

### Task 4: First Approved Project Media

**Files:**
- Add approved derivatives under: `assets/case-studies/`
- Modify: `projects.js`

**Interfaces:**
- Consumes: approved items from the private evidence manifest.
- Produces: public galleries for Kartorium Production Intelligence, Spatial Systems, AI Search, Windmill Agent Platform, Avalanche IoT, and Claude Cockpit.

- [ ] Add the existing three reviewed Kartorium screenshots as initial gallery anchors with precise alt text and captions.
- [ ] Add only privacy-reviewed Windmill, Avalanche, and Claude Cockpit derivatives; keep projects on generated artwork when approved assets are not yet available.
- [ ] Add an Agentic Software Delivery project only when at least two approved visual artifacts support the story.
- [ ] Do not add the anonymized consulting project until its source-rights review passes.

### Task 5: Privacy And Visual Gates

**Files:**
- Modify: `tests/site-structure.test.mjs`
- Modify: `tests/portfolio.spec.mjs`
- Add: `tests/public-content.test.mjs`

**Interfaces:**
- Consumes: public HTML, JavaScript, CSS, and committed assets.
- Produces: repeatable privacy, accessibility, responsive, and interaction verification.

- [ ] Add a public-content test rejecting private consulting names, common token patterns, and unapproved media statuses.
- [ ] Run `npm test` and confirm all structure, browser, and Axe checks pass.
- [ ] Capture and inspect screenshots at 375x812, 768x1024, and 1440x900.
- [ ] Run `git diff --check` and verify the public repository contains no unapproved source files.

### Task 6: Publish And Record Evidence

**Files:**
- Modify: `C:\Users\Jommbles\Documents\Obsidian Notes\Career\03 Evidence\Portfolio Case Study Evidence Manifest 2026-07-20.md`
- Modify: `C:\Users\Jommbles\Documents\Obsidian Notes\Life\03 Projects\Portfolio.md`
- Modify: `C:\Users\Jommbles\Documents\Obsidian Notes\Life\01 Daily\2026-07-20.md`

**Interfaces:**
- Consumes: the verified public commit and GitHub Pages run.
- Produces: durable links to the commit, deployment, reviewed assets, and remaining blockers.

- [ ] Commit the reviewed portfolio changes on a deliberate feature branch.
- [ ] Push and open a pull request without publishing deferred evidence.
- [ ] Verify GitHub Pages deployment and live HTTP 200 after merge approval.
- [ ] Record what shipped and what remains blocked on laptop access, redaction, or ownership review.
