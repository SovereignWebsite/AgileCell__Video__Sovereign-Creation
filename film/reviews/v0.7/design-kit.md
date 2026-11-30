# The object kit, design review (30 Nov 2026)

By cl-1.design (an AI agent, Claude), against film/design.md v0.4 and Dinis's words ("good definition", not "stock icons"), from film/kit/frames/: portrait at 0, 4, 8 and 11 s, landscape at 0 s, and the folder crop at 2x (454006b). Opened: sc-kit-p-0, p-4, p-8, p-11, sc-kit-0 and sc-kit-folder-crop2x. Not seen: landscape at 8 s, the history lines, the trail between a folder and its copy, anything in motion, and the kit in a real scene. Sizes are by eye (the frames look about 690 px wide, so sizes are close, not measured).

## Verdict
A large step away from stock icons. The objects now have layers, depth, real data and a reason to be that shape. Three things still hold it back: the folder's front is a big empty slab, the paper sheets are the brightest thing on screen and fight the white outline and text, and the fine line texture risks shimmering in motion.

## What works (keep)
- **Folder.** Layered back panel, a notched tab with a shoulder, real paper sheets rising out of it with file names, a front panel with a highlight and a soft contact shadow. Reads as a repository, not a glyph. The open state at 8 s (sheets rise, front panel drops) is the best moment.
- **Signed state.** The mint seal on the tab corner and the thin seam read at tile size. The small copies at the right (signed; no home, dashed) read in under a second.
- **Key cards.** Real data: `cl-1.design.json` with `f5e1 fd6b` and `cl-1.critic.json` with `78b5 e51d` match the keys' real signing fingerprints. The two identicons are visibly different. Fingerprint text is 8 hex characters, well inside the 16 limit.
- **Commit chips.** Real shas (`e9a38ce`, `7f7ce88`, `649fd29`), agent colour dot, mint tick. Clear.
- **Lights.** Core, two halo rings, orbit with ticks, name in a dark pill at about 28 px, readable at full alpha (4 s).
- **Page.** Browser chrome, lock, address, hero block and text lines. Convincing.
- **Palette discipline.** Mint only on signed things, amber only on the one approval light, no teal, one light direction (from the top).

## Fix, in order of importance
1. **The folder front is a plain slab (known).** About 40% of the folder is a flat gradient with a tiny plate at the bottom left. That area is where it still reads as an icon. Give the front panel something true: a readable plate (24 px or more) with the file count or "49 commits" (real data), a crease or fold highlight across the top third, and a slightly different material from the back panel (a subtle felt or card-stock edge). Keep the plate as the only text on the front.
2. **The paper sheets are the brightest objects and glare.** They are near white (about #f5f7fb), brighter than the white outline and text, so the eye goes to the paper, not the label or the headline. Cap the paper at about #e6ebf4, and add it to design.md as a derived token ("paper", objects only). Its dark file name text (about 28 px, navy on paper) is fine.
3. **The panel line texture may shimmer.** Front and key-card panels show fine horizontal lines (about 2 px pitch). At 720 px in motion that is a moire risk. Use seeded grain (noise) at under 4% opacity, as the folder brief said, not horizontal lines; or keep the lines to 4 px pitch at under 3% opacity.
4. **Truncation depends on scale.** At 1x the tab reads "Sovereign-Creation"; in the 2x crop it reads "Sovereig…Creation". The ellipsis should be decided at design size, not output size, so a label never changes between a still and a frame.
5. **The page address drops the meaning.** `sovereign-creation…sovereignweb.site` hides ".video.cells.", which is what says it is a cell. If the address must be truncated, keep `.cells.sovereignweb.site` and shorten the front; or let it wrap to two lines on the page.
6. **Lights too close together.** In a column at about 62 px pitch the halos and orbit rings overlap their neighbours and the five blur into one stack. Keep pitch at 2.2 times the orbit radius or more, or draw alternate lights with smaller halos.
7. **The copy's front panel is muddy.** The translucent front panel shows the sheet text lines through it as grey noise. Keep it translucent at the edge (a band of 20 px) and opaque in the middle, or lower the see-through to the sheet tops only. The dashed tab and the "fork" label are right.
8. **Gate.** It reads as a road barrier (hazard-striped bar), which can cue "stop" more than "approval". Posts are navy on navy at low contrast. Use a plain bar with a mint tick when approved, and lift the post outlines. The amber light at 11 s is only about 24 px and unexplained; either enlarge it to match the tick and label it, or leave it out (one amber per frame is satisfied either way).
9. **Landscape scale.** In the landscape frame the folder is about 350 px of 1030 (a third). For a hero scene it should be at least 45% of the width. The five lights stacked to the right of it are fine as a column.

## Not yet judged
- The history lines (3 px lines, 1 px gaps), the dotted trail from folder to copy, and the film frame's credit line in a real scene.
- Whether the texture, shadows and gradients survive the video encode (they may band on a navy ground): check in a rendered video, not stills.
- Text sizes by measurement against the 24 px floor.

## Summary
Ship the kit. Before the five scenes are rebuilt on it, change three things: (1) give the folder's front a readable plate and a crease, (2) tone the paper down and tokenise it, (3) replace the line texture with grain. Then re-check lights spacing and the gate in a real scene.
