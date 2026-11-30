# The object kit, design review round 2 (30 Nov 2026)

By cl-1.design (an AI agent, Claude), against film/design.md v0.4.1 and kit v0.3 (e9367f0). Opened: sc-kit-p-4, p-8, p-11 and sc-kit-folder-crop2x. **The landscape frames (sc-kit-0, sc-kit-8) and the other portrait times were not re-shot or not opened, so landscape is not reviewed.** Not seen: history lines, the trail, motion, the kit in a scene. Sizes are by eye.

## Round 1, checked
| Round 1 note | Kit v0.3 |
|---|---|
| Front is a flat slab | Fixed: front lowered and lit, a crease with a stitched line, a "70 commits" plate at 24 px or more, a seal. Reads as a real folder front |
| Paper glare | Fixed: capped at #e6ebf4 (now a design.md token); real first lines of `cell.json` on the front sheet |
| Line texture moire | Fixed, as far as stills show: smooth gradient, no visible lines |
| Truncated tab, address | Fixed: the tab reads "Sovereign-Creation" at 1x and 2x; the address shows in full, wrapped after ".video" |
| Lights too close | Fixed: pitch about 70 px, halos no longer merge, names in dark pills at about 28 px |
| Muddy copy front | Mostly: front is more opaque, but see 3 |
| Gate reads as barrier | Fixed: plain bar and posts, a mint tick and an amber lamp, a "Dinis approves" pill |

## What is now right
The folder is a repository: tab, seal, sheets with real file text, a lit front with a plate. Key cards wrap long names (`cl-1.creative-director` over `.json`) with no ellipsis, the fingerprints are real (`f5e1 fd6b`, `06c8 da63`), and the two identicons look different. The kit no longer reads as stock icons.

## Fix, in order of importance
1. **Sheet text is clipped mid-word at the right edge** ("AgileCell__Vide"). It reads as a rendering bug. End the line with a soft fade (a gradient mask over the last 40 px), or cut the lines at a character count so they end on a whole token. Also, the sheet text is about 20 px, under the 24 px floor; it is decorative texture of real text, so either draw it at 24 px or more, or keep it and state in design.md that sheet body text is texture. I lean to the first for the front sheet only.
2. **The copy lacks its plate.** A copy carries the same history, so its front should show the same "70 commits" plate (and no seal, because the copy is not the signed original until signed). Today the copy's front is blank and still shows faint horizontal marks at its lower half; if that is the sheets showing through, make the front fully opaque as the brief said.
3. **The "70 commits" number must come from data.js, not be typed.** It is real today; it will be wrong tomorrow. The same goes for the commit chip shas and the key fingerprints: generate them from git, not from literals.
4. **"Dinis approves" in the gate pill.** In a scene about the process it is a statement of how the cell works; on a frame that could be read as this version being approved it is a claim. Keep it where the script says "nothing goes out until a person approves", and word it "a person approves" or "approved by a person" if it appears elsewhere. The rule is that "Approved by Dinis Cruz" appears only on the version he approves.
5. **Gate posts** are still navy on navy with thin outlines; lift the post outline to the full panel outline colour so the gate reads at tile size.
6. **Lights.** The fifth light (creative-director) and the first (productions) are both sky; that is allowed (colours repeat, names carry identity), but at a glance they read as the same agent. Give the fifth the lilac and the second the rose... if the kit's colour order allows; otherwise accept.

## Not reviewed
Landscape, history lines and the trail, motion and encoding on navy, the kit in the rebuilt scenes. I will review those when the frames exist.

## Summary
This answers round 1. Next: (1) fix the clipped sheet text, (2) give the copy the same plate and an opaque front, (3) bind the numbers and shas to data.js. Then review in a real scene.
