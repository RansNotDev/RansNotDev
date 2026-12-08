# Remove custom cursor

Deleted: src/components/Cursor.jsx, src/components/Cursor.css
Changed: src/App.jsx (removed Cursor import and <Cursor /> render)

The deleted files held all the custom cursor code: the cursor: none rules, the has-custom-cursor body class, the listeners and the cursor-* classes. No other src files referenced them. Normal cursor: pointer and not-allowed rules are kept.

Verification: npx vite build passes. grep of src finds no Cursor component import, cursor: none, has-custom-cursor or cursor-dot/follower/ripple/label classes. In headless Chrome on the built site, 0 custom cursor elements exist, body computed cursor is auto, and body has no classes. Not committed, as instructed.
