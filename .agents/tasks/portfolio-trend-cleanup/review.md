# Remove eye-follow portrait, formal static dark-mode photo, dead-code cleanup

The dark-mode portrait no longer tracks the cursor. `InteractivePortrait.jsx` is now a static `<img>` in a bordered figure (`/profile-dark.webp` in dark mode, `/profile_lightmode.png` in light mode). All pointer/scroll/resize listeners, the nine `profile-gaze/*.webp` frames, the "Wanna go light?" bubble, the tap hint and the cursor "Psst... Click Me!" badge are gone. Dead assets, `Loader`, five unused icons and an unrelated Python script and `requirements.txt` were deleted, and card hover lift was calmed across Projects, Articles and Certifications.

Watch for: (1) the formal photo is a byte copy of the old `center.webp` (same 48688 bytes); whether it looks formal was not visually verified (possible). (2) The "on trend" request is only modestly delivered: hero treatment, calmer hovers, `text-wrap` (confirmed). (3) `Certifications.jsx:131` still says "gaze-tracking modules" (confirmed, user content).

**Verdict**: APPROVED

## High-level view

The eye-follow feature is fully removed. A grep of src, index.html and the repo finds no `mousemove`, `gaze` or `profile-gaze` references other than the Certifications copy. The remaining `pointermove` in `Cursor.jsx` drives the custom cursor and is unrelated.

Dark mode now shows one static image with no interaction. The photo-as-theme-toggle behavior was removed with it; the Nav toggle is the only theme switch left, and `toggleTheme` is no longer passed to `Hero`.

Deleted assets and code check out as unreferenced: no hits for `profile-light`, `profile.jpg`, `PhysiCapital.png`, the two dashboard PNGs, `Loader`, `.py` or the Python packages. The code uses `/projects/physicapital.png`, which still exists. `profile_darkmode.png` was correctly kept for OG/JSON-LD. The five removed Icon entries have no remaining users, per the coder's grep.

The trend work is conservative: calmer hover, balanced text wrapping, framed portrait. No content or routing changed. The build passes per the coder's notes (not re-run).

<details>
<summary>Issues (3)</summary>

1. **Formal photo unverified** (possible) — `profile-dark.webp` is the old gaze `center.webp`; the user should open dark mode and confirm it is the formal picture they want, else replace the file.
2. **Stale "gaze-tracking" copy** (confirmed) — `Certifications.jsx:131` still advertises gaze-tracking modules; ask the user whether to reword.
3. **Trend scope and no browser check** (likely) — wider redesign was not done and nothing was checked in a browser; confirm the look and that no `/profile-gaze/` requests appear. Unused-CSS audit not done.

</details>

<details>
<summary>Details</summary>

## Static portrait replaces gaze tracker

The component went from about 150 lines of state, preload and listeners to a single image with explicit width/height and `fetchpriority="high"`. Deleting the photo-button also removed the only caller of the Cursor badge branch, so the `Cursor.jsx` and `Cursor.css` edits are consistent with it. No dangling `.hero__bubble`, `.hero__tap-hint` or `.hero__photo-toggle` selectors remain.

## Cleanup risk

Removed files are binary deletions with no recovery outside git. The grep evidence supports that none is referenced. One residual risk is external links to `/profile.jpg` or `/profile-light.png` (possible, not checkable here).

</details>

<details>
<summary>File map</summary>

Deleted: gaze frames, unused images, Loader, Python script, requirements.txt. Modified: App.jsx, Hero.jsx/css, InteractivePortrait.jsx, Cursor.jsx/css, Icon.jsx, Projects/Articles/Certifications CSS, index.css. Added: public/profile-dark.webp. Full diff: `git diff`.

</details>
