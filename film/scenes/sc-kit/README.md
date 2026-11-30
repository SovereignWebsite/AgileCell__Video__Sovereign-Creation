# sc-kit: the object kit of "Yours to keep"

`kit.js` is a plain ES module of Canvas 2D drawing functions: the objects every scene of the film draws (the repository folder, agent lights, key cards, a browser page, a film frame, commit chips, the approval gate). A scene draws onto the 2D canvas it already owns, in design pixels (720x1280 or 1280x720), after setting its own transform. `scene.js` in this folder is the demo (`?scene=sc-kit`, 12 s): every object from the cell's real data.

Every function is pure: the same inputs give the same pixels. Texture comes from a seeded hash (`seed`), never `Math.random`, `Date` or `fetch`. Fonts are the system stack and the mono stack only. All take `alpha` (0..1, default 1). Every `x, y` is the **centre** of the object, in px at design size. Each draw function returns its bounds `{left, right, top, bottom}` (the light returns its right edge, the chip its width).

```js
import { drawFolder, drawLight, lightPitch, drawKeyCard, drawPage, drawFilmFrame, drawCommitChip, drawGate, drawHistory, drawTrail, identicon, seed, roundRect, C, FONT, MONO } from './kit.js';
```

## Functions

| Function | Params (defaults) |
|---|---|
| `drawFolder(ctx, o)` | `x, y, w, h` (body size; the 40 px tab sits above it; `w >= 320` when it is the subject), `label` (tab text, 24 px mono; the tab grows to fit, never ellipsised), `sheets` (file names; the first is written on the front sheet), `lines` (up to 3 strings, the first lines of that file, 20 px), `open` 0..1 (0), `signed` (false: mint seam, seal on the tab corner, small seal on the front), `tone` `'main'` / `'copy'` / `'nohome'` ('main'), `seal` `'front'` / `'tab'` / `'both'` ('front': the one circled mint tick on the front, no tab rosette; the thin tab seam stays), `plate` (text on the front's plate, drawn only when a string is given, 24 px; e.g. `'70 commits'`), `note` (pill under a `nohome` folder), `detail` `'low'` for small sizes (about 120 px wide: two sheets, no grain, no text), `alpha` |
| `drawLight(ctx, o)` | `x, y, r` (core radius, 12), `color`, `name` (pill to the right, `nameSize` 27, minimum 24), `nameBelow` (name centred under the light, 24 px, no pill), `pulse` 0..1 (halo), `phase` (radians, turns the orbit ticks), `detail` `'low'` (core and one halo), `alpha`. Returns the right edge |
| `lightPitch(r = 12)` | the least centre-to-centre distance between two lights (2.2 x the orbit radius). Lay lights out with it |
| `drawKeyCard(ctx, o)` | `x, y, w` (use `w >= 460`), `file` (24 px; wraps at "cl-1." and before ".json" and the card grows, never ellipsised), `fingerprint` (the first 8 hex digits are shown at 24 px; the identicon uses all the hex given, never more than 16), `color` (mint) |
| `drawPage(ctx, o)` | `x, y, w, h`, `address` (shown in full, 24 px mono; wraps in two lines after ".video"), `title`, `progress` 0..1 (content draws in from the top) |
| `drawFilmFrame(ctx, o)` | `x, y, w, h`, `image` (a loaded `HTMLImageElement`, cover-fitted; otherwise a miniature of the film's own picture), `credit` (24 px secondary, under the frame), `creditW` (640) |
| `drawCommitChip(ctx, o)` | `x, y, sha, agent, color, signed`; text 24 px. Returns the width |
| `drawGate(ctx, o)` | `x, y, w` (across both posts, 110 to 240), `open` 0..1 (a barrier arm pivots up from the left post; a padlock on it while closed), `approved` (mint tick circle and the amber lamp to the right, about 130 px more room), `who` (24 px pill under the gate, closed or open, e.g. `'a person approves'`) |
| `drawHistory(ctx, o)` | `x, y` (top left), `w, h, n, colors`: n commit lines, 3 px with 1 px gaps, grouped into bands if n does not fit |
| `drawTrail(ctx, o)` | `x1, y1, x2, y2, color, phase`: the dotted trail from an original to its copy |
| `drawRented(ctx, o)` | `x, y, w`, `kind` `'server'` / `'database'` / `'invoice'` / `'dashboard'`, `fade` 0..1 (dissolves: alpha down, drifts down and sinks). The old way in the 'fade' tone (#6f7c99, shapes only): no words, no logos |
| `identicon(fp)` | 25 booleans, row-major 5x5, mirrored; 15 free cells from the fingerprint's hex |
| `seed(str)`, `roundRect(ctx, x, y, w, h, r)` | seeded PRNG `() => [0,1)`; a rounded-rectangle path |

## Floors

- Anything the viewer must read is **24 px or more** at 720 wide (tab labels, file names, fingerprints, chip text, page address and title, plates, light names, credits). Where it does not fit, show less (a fingerprint's first 8 digits), wrap, or grow the object; never shrink and never ellipsise a name or link.
- Key cards `w >= 460`. Lights spaced by `lightPitch(r)` or more. Folders `w >= 320` as the subject.
- Strokes sit on whole pixels at 720 wide: 2 px outlines, 1 px highlights.

## Colour meanings

- **Mint** (#86c9a6): signed things only (the seam and seal, key cards, signed chips, the approval tick). Not agents, not copies.
- **Teal** (#5fd0c5): account B only; the kit never uses it, a scene may for account B's light. Never a copy or a cl-1 key.
- **Amber** (#ffc857): one per frame. The approved gate's lamp is that frame's amber. Never a glow or a fill.
- Agent lights: sky, lilac, rose, sand. Panel-light #1f3a6b is a token for objects only; secondary text sits on plain panel.
- Depth and light (gradients, inner shadow, contact shadow, grain under 4%) are for **objects only**, with one light from the top left: highlights on the top and left edges, shadows to the bottom right. **Never a shadow, glow or bloom on or behind text.**

## What is decorative

Nothing may depend on these: the folder's rear sheets' placeholder bars and text lines, the front sheet's 20 px `lines` and the grain, the page's body lines, the film frame's miniature picture. Real, readable things are the 24 px names, labels and fingerprints.

## One object in two tones

The folder: the same call with `tone: 'main'` and `tone: 'copy'` and the same `sheets` and `lines`, so the copy shows the same file names. The copy is cooler and slightly translucent, its outline is white at about 60%, dashed along the tab only; `drawTrail` joins it to the original. Demo frame: `frames/sc-kit/sc-kit-two-tone.png` (landscape, t = 8: the original top left, the copy below it, the dotted trail between). A light in two agent colours works the same way (`color: C.sky`, `color: C.lilac`).

## Testing

`node site/productions/_build/shoot.js sc-kit <folder> 0,4,8,11 portrait` (and without `portrait` for landscape), with `site/` served on 8770.
