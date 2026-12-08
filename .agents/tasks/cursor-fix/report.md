# Cursor fix report

## Earlier uncommitted edit (badge / .hero__photo-toggle removal)
Checked with git diff. It only removed the "Psst... Click Me!" branch and the `.hero__photo-toggle` selector. It causes no defect and was left as is.

## Defects found and fixed (src/components/Cursor.jsx, Cursor.css)
1. **Ring jumped to the top-left corner while the mouse button was held.** `.cursor-follower--down { transform: scale(.82) !important }` overrode the inline translate transform. Reproduced: ring centre went to (0,0) on mousedown. Fix: removed that CSS rule and the class toggling. The press squeeze (0.82) is now applied inside the rAF transform.
2. **No cursor at all over `code` / `pre`** (certification credential IDs, chat inline code). JS hid the custom cursor there, but body had `cursor:none`, so the pointer was invisible. Reproduced: computed cursor `none` on all 11 code elements. Fix: `code`, `pre` and their descendants now get `cursor:text`.
3. **Native pointer shown together with the custom cursor** on non-link elements that set `cursor:pointer` (project card visuals, vision HUD overlay and others). Fix: `body.has-custom-cursor, body.has-custom-cursor * { cursor:none !important }`, with the existing text-field exceptions kept.

## Checked, no defect
- Headless Chrome via playwright-core (installed in C:\tmp\pw, outside the repo), vite dev server.
- Dark and light, 1280x800: custom cursor starts hidden, appears on first move, dot and ring track position, GitHub link shows the "GitHub ↗" badge, no page errors.
- Leave and re-enter: both hide on leave and return on re-entry (after the fix, with `pointerleave` dispatched on `html`; I did not test real OS-level window exit).
- Touch viewport (390px, hasTouch): `has-custom-cursor` class is not added and the cursor elements are `display:none`.
- z-index: cursor 99997-99999 is above the modals (max 3000) and the chat (200).
- Performance: one rAF loop, transform-only writes, one forced reflow only on click ripple.
- Each section below was checked only through the code, not in the browser.

## Build and verification
- `npm run build`: passes.
- Before the fix: mousedown ring at (0,0), code cursor `none`, `cursor:pointer` elements present. After: ring stays at (400,300) while pressed, code cursor `text`, 0 elements with a visible native cursor except text fields.

## Left for you / minor, not changed
- Hover state is not refreshed while scrolling with a stationary mouse, until the next mouse move.
- The cursor is enabled only at load based on `(pointer: fine)`. Hybrid devices that switch input later are not handled.
- Changes are uncommitted, as instructed.
