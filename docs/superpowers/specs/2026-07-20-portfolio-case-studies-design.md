# Portfolio Case Studies Design

## Goal

Expand the existing static portfolio gallery into evidence-rich project case studies without turning the homepage into a long resume or exposing customer, company, account, or internal-system data.

## Scope

The first release expands five stories: Kartorium operational software, Kartorium spatial systems, Kartorium AI Search, the Windmill Agent Platform, Avalanche Escape Rooms, and Claude Cockpit. It also creates the data and privacy structure needed for a later anonymized consulting case study. Flashcards is explicitly deferred until the laptop copy is reconciled.

## Experience Model

The homepage remains a scannable gallery. Each project can provide a `gallery` array containing public-safe media, captions, alt text, source type, and redaction status. Opening a project shows a lead image, selectable thumbnails, and a short case-study narrative covering challenge, architecture, ownership, outcome, and evidence boundary.

Projects with several distinct product surfaces may use separate gallery entries rather than duplicate cards. Kartorium remains split into Production Intelligence, Spatial Systems, and AI Search because each proves a different capability.

## Media Rules

- Publish screenshots of the real shipped interface when inspection is useful and safe.
- Use synthetic conversations and projects for Claude Cockpit.
- Use diagrams when a real screenshot would expose private messages, customer records, source code, credentials, or internal infrastructure.
- Store original captures outside the public repository. Commit only reviewed derivatives.
- Each committed image must have a manifest entry with public filename, project, source class, redactions, approval state, and a short evidence note.
- No image may display customer names, emails, account identifiers, access tokens, private URLs, financial records, or production secrets.

## Content Rules

- Kartorium is a company and team story. Preserve team-led wording.
- Windmill is public-facing as `Windmill Agent Platform`, not a local Codex workflow. Describe durable orchestration, safety, recovery, and human gates without publishing internal counts or sensitive topology.
- Avalanche Escape Rooms is full-time employment and a microcontroller-based IoT control system. Room imagery should connect The Cure, The Mine, and Blitzkrieg to the live physical environment without claiming ownership of third-party photography.
- The consulting case study must not use private client or product names in public copy or assets. It should be published only after source rights and redactions are reviewed.
- Agentic Software Delivery may name Codex and Claude Code as tools, but the story is the operating method: task intake, context, implementation, validation, PR review, recovery, and human approval.
- Flashcards is unchanged in this release.

## Interaction

The existing accessible dialog remains the case-study surface. The dialog gains a media viewer with a stable aspect ratio, previous/next controls, thumbnail selection, captions, and keyboard support. Projects without a gallery retain their existing generated artwork.

## Evidence Inventory

A private manifest outside the public repository tracks candidate evidence from Google Drive, local files, public company pages, repositories, and staged application screenshots. Candidate evidence is not automatically publishable. Each item is classified as approved, needs redaction, needs ownership review, private reference only, or deferred.

## Verification

- Structure tests validate every media item has an asset, alt text, caption, source class, and approved public status.
- Browser tests cover dialog media navigation, keyboard controls, focus restoration, filters, and projects without galleries.
- Visual checks cover 375x812, 768x1024, and 1440x900 with no clipping or overlap.
- Accessibility checks retain the existing Axe pass.
- A repository scan rejects known private names and common credential patterns from public files.
- GitHub Pages must continue to return HTTP 200 after deployment.

## Deferred Work

- Laptop Flashcards reconciliation and screenshots.
- Publishing the anonymized consulting case study before source and naming review.
- Any live Kartorium capture that has not passed customer-data review.
