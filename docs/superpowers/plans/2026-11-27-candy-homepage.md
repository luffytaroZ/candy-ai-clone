# Candy.ai Homepage Clone Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy a responsive Next.js copy of Candy.ai's current public homepage.

**Architecture:** Focused React components consume typed data extracted from the live guest page. Plain CSS recreates the responsive layout and the small interactive parts run on the client.

**Tech Stack:** Next.js, React, TypeScript, CSS, Vitest, Testing Library

**Spec:** `docs/superpowers/specs/2026-11-27-candy-homepage-design.md`

## Global Constraints

- Public English homepage only.
- No visible browser control.
- Use the live public copy and assets.
- Make one production deployment after local checks pass.

## Review Focus

- At 390px, no page-level horizontal overflow.
- At 1440px, the sidebar stays fixed and content clears it.
- Hero arrows and dots always select the correct slide.
- Empty search results show a clear message.
- FAQ buttons expose correct expanded state.

---

### Task 1: Foundation and Data

**Files:** Create the Next.js scaffold, `src/data/site-data.ts`, base layout, global CSS, and asset downloader.

- [ ] Add a smoke test for the page title and root heading.
- [ ] Create the scaffold and typed page data.
- [ ] Download the selected public assets.
- [ ] Run tests and the production build.
- [ ] Commit the foundation.

### Task 2: Navigation and Hero

**Files:** Create `src/components/navigation.tsx` and `src/components/hero-carousel.tsx`.

- [ ] Add interaction tests for slide selection.
- [ ] Implement responsive navigation and the six-slide carousel.
- [ ] Verify tests and build.
- [ ] Commit navigation and hero.

### Task 3: Character Gallery

**Files:** Create `src/components/character-gallery.tsx` and gallery styles.

- [ ] Add tests for search and active filters.
- [ ] Implement the responsive card scroller and guest modal actions.
- [ ] Verify tests and build.
- [ ] Commit the gallery.

### Task 4: Content, FAQ, CTA, and Footer

**Files:** Create `src/components/content-sections.tsx` and assemble `src/app/page.tsx`.

- [ ] Add tests for FAQ expand and collapse.
- [ ] Implement the lower page sections and footer.
- [ ] Verify lint, tests, type checks, and build.
- [ ] Commit the complete page.

### Task 5: Delivery

**Files:** Update `README.md` and deployment configuration if needed.

- [ ] Run the full local quality gate.
- [ ] Check responsive HTML and static assets using a local server.
- [ ] Create or connect a GitHub repository and push commits.
- [ ] Make one production deployment and verify the live URL.
- [ ] Commit any final documentation change and push it.
