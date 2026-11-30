# Brief: the film's object kit (sc-kit), v0.7

Dinis Cruz watched v0.6 (30 Nov 2026): "increase the design and detail of the current frame objects (like the folders), since they don't have very good definition and look like stock icons". Your job: build ONE shared drawing module that every scene of the film will use, so the objects have real definition, depth and detail, and look made for this film, not like icons.

## Where
- Studio clone: `ST=/tmp/claude-0/-home-user-AgileCell--Video--Sovereign-Creation/ed508f36-b8df-5826-a3e6-fd2451178896/scratchpad/ext/studio`. Write ONLY in `$ST/site/productions/lab/sc-kit/` (`kit.js`, plus a demo scene `scene.js` in the same folder) and in `/tmp/claude-0/-home-user-AgileCell--Video--Sovereign-Creation/ed508f36-b8df-5826-a3e6-fd2451178896/scratchpad/frames/sc-kit/`. No other file. Do not commit, push, start servers (one serves `$ST/site` on 8770) or call any API.
- Read first: `$ST/site/productions/lab/harness.js` (scene contract), the current scenes `$ST/site/productions/lab/sc-open/scene.js` and `sc-agents/scene.js` (to see how objects are drawn now and what they need), `/home/user/AgileCell__Video__Sovereign-Creation/film/design.md` (palette, sizes, the art director's rules), and the data `$ST/site/productions/lab/sc-data/data.js`.
- Register the demo: it is loaded as `?scene=sc-kit` by the lab (the file must export `meta` and `create` like any scene; the lab list does not need editing).

## The module: `kit.js`
Plain ES module, Canvas 2D functions that draw onto a context the scenes already use (they draw on a 2D canvas used as a texture). Every function: pure (same inputs, same pixels), no Math.random (use a seeded hash where texture needs noise), no Date, no fetch, no fonts beyond the system stack and the mono stack in design.md. Crisp at 720 px wide: align strokes to half pixels, 1.5 to 2 px outlines.

Palette (binding, creative direction v0.2): ground navy #0f1e3d, panel #16294d, outline #3a4a6b (decorative), text white, secondary #9aa7bd, mint #86c9a6 for signed things only, amber #ffc857 one accent per frame, agent lights sky #8fb8ff, lilac #b9a7ff, rose #f2a0c0, sand #d9c7a0, teal #5fd0c5 for account B only.

Functions (sizes in px at the design size; all take an `alpha`):
1. `drawFolder(ctx, {x, y, w, h, label, sheets, open, signed, tone, alpha})`: THE hero object: a repository, not an icon.
   - Built in layers: a back panel with its tab; 2 to 4 paper sheets standing inside it, peeking over the front edge, each slightly offset and rotated a degree or two, each with a few fine text lines and, if given, a tiny real file name (mono 14 to 16 px) along its top (from `sheets: ['cell.json', 'now.md', ...]`); a front panel.
   - Material: a soft vertical gradient on each panel (lighter at the top edge: #1f3a6b to #16294d), a 1 px highlight along the top edges, a faint inner shadow at the bottom, a very fine seeded grain or line texture at low opacity, a soft shadow under the folder on the ground (shapes only), rounded corners 10 to 14 px. The outline white at about 85% (the folder is "white outline" in the design rules; keep it the dominant edge).
   - The tab carries `label` (mono, 18 to 22 px, white 90%), e.g. a repository name, truncated with a middle ellipsis if too long.
   - `open` 0..1: the front panel tilts down/forward (draw it shorter and skewed) so the sheets rise and show more.
   - `signed`: a thin mint seam along the tab and a tiny mint check on it.
   - `tone`: 'main' or 'copy' (the copy is cooler and slightly translucent, with a dashed outline segment, so a copy reads as a copy).
2. `drawLight(ctx, {x, y, r, color, name, alpha, pulse})`: an agent as a light: a bright core, two soft halo rings, a thin orbit ring with four small ticks, and if `name` a label in a dark pill (mono 26 to 28 px white) beside it. `pulse` 0..1 brightens the halo.
3. `drawKeyCard(ctx, {x, y, w, file, fingerprint, color, alpha})`: a key as a real card: rounded card on panel colour with a mint outline, a punched hole at the left with a tiny key glyph, the file name (mono 22 px white), the fingerprint (mono 20 px mint), and an IDENTICON at the right: a 5x5 symmetric grid derived deterministically from the fingerprint's hex, drawn in mint on panel, so each key looks visibly different and the detail comes from real data.
4. `drawPage(ctx, {x, y, w, h, address, title, progress, alpha})`: a browser window: title bar with three dots, an address bar with a lock glyph and `address` (mono), then the page: a title line (`title`, bold), a small hero image block (a mini film frame), text lines; `progress` 0..1 draws the content in from top to bottom.
5. `drawFilmFrame(ctx, {x, y, w, h, image, alpha})`: a film frame with sprocket holes down both sides and a thin outline; draws `image` (an already-loaded HTMLImageElement) inside if given, or a dark frame with a play mark.
6. `drawCommitChip(ctx, {x, y, sha, agent, color, signed, alpha})`: a rounded chip: agent dot, short sha (mono), the agent id, a mint tick if signed.
7. `drawGate(ctx, {x, y, w, open, approved, alpha})`: two posts with caps, a bar between them that lifts when `open` rises, and when `approved` a 56 px circle with a tick beside an amber light.
8. Helpers: `identicon(fp) -> 25 booleans`, `seed(str) -> PRNG`, `roundRect`.

## The demo scene `sc-kit/scene.js`
`meta.id = 'sc-kit'`, 12 s. Portrait: a showcase of every object at its real film size on the navy ground, using real data (the cell's repo name on the folder tab, the files from DATA.this_cell.files as sheets, the five agents from DATA.this_cell.keys as lights with names, two key cards with their real fingerprints and identicons, a page with the cell's address, a film frame, three commit chips, a gate that opens at 8 s). The folder opens and closes across the 12 s so the open state is shown. Landscape: the same, re-laid out.

## Test
Serve is running. `cd $ST && node site/productions/_build/shoot.js sc-kit <frames folder> 0,4,8,11 portrait` and landscape. LOOK at the frames at full size. Criticise them against Dinis's words ("good definition", not "stock icons") and the design rules (sizes, palette, one amber). At least three rounds. Then crop the folder at 2x to check edges are crisp.

## Report (under 400 words)
The API (signatures), what each object looks like now, what changed between rounds, weaknesses, frame paths.
