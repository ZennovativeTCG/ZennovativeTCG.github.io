Source for the animated hero demo at the top of the builder page (Stageshow kit, React).
Rebuild: copy these into a Stageshow workspace as examples/deckbox-hero + build-hero, run
`npx vite build --config build-hero/vite.config.ts`, then run `python3 build-hero/inject.py index.html build-hero/dist/stageshow.css`
to swap the new build into the page. React is aliased to Preact to keep the bundle small (needs `npm install preact`).
Demo prices follow the page config: Standard $45, flat art half $5, full tray $14, Kitted Out -$6.
Folders starting with _ are not served by GitHub Pages.

## Status

Taken off the live page on 2026-12-08. The source here still builds (see above), so the demo can be reused elsewhere, e.g. an app store listing.
