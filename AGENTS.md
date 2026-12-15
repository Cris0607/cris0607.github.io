# Portfolio development guidelines

## Project structure

- Keep the site static and dependency-free at runtime. The public page lives in index.html, with styles in css/styles.css, native JavaScript in js/app.js, and local resources and their notices in assets/.
- Preserve English public copy, the dark palette, violet accent, and CG monogram. Keep the current GitHub Pages entry point at the repository root.
- Use semantic HTML and native controls. Keep CSS grouped by purpose and share values through custom properties when they express a common design decision. Keep JavaScript functions scoped to one behavior and favor native browser APIs.
- Document preview commands, design constraints, and the provenance and license of third-party assets in the README or accompanying notices. Add dependencies only when they solve a concrete need and their cost and license have been reviewed.

## Accessibility and performance

- Target WCAG 2.2 AA. Preserve visible keyboard focus, ordered navigation, descriptive link names, accessible control states, and sufficient contrast. Respect reduced-motion preferences.
- Keep content and anchor navigation available without JavaScript. Treat enhancements as optional and keep their initialization independent.
- Verify reflow at 320 CSS px, common phone, tablet and desktop widths, narrow landscape viewports, and browser zoom. Fix the element that overflows instead of hiding overflow on the document.
- Favor small, optimized, locally served assets. Reuse font variants and icons, avoid expensive scroll work, and check resource weight after asset changes.

## Content and privacy

- Write public content in English. Verify skills, responsibilities, results, dates, and credentials before adding them. Do not invent experience, metrics, achievements, or credentials.
- Distinguish professional experience, academic project work, and foundational knowledge. Distinguish personal contributions from work delivered by a group. Label training credentials according to the issuer.
- Use only authorized material. Protect personal and company information. Never commit or publish credentials, internal configurations, private data, or restricted code. Use authorized examples with fictitious data for public demonstrations.

## Git workflow

- Work on a feature branch and keep commits small and specific. Use English Conventional Commits.
- Stage files by explicit path. Review the staged diff and run the checks relevant to the change before each commit.
- Preserve existing work. Do not force-push, use destructive resets, or delete unrelated work.
- Obtain review and authorization before merging into main or publishing changes.

## Continuity

- Check Git before resuming and read ROADMAP.md and PROGRESS.md when available. Resume at the last documented checkpoint and use existing audits unless the evidence or scope has changed.
- Save work at coherent checkpoints. After each checkpoint, update the local roadmap and progress notes with completed work, relevant tests, decisions, limitations, and the specific next action.
- Mark a task complete only after checking its requested outcome. Keep unfinished or blocked work visible and continuity files untracked unless publication is authorized.
