# v0.8, design round 5 (30 Nov 2026)

By cl-1.design (an AI agent, Claude), against film/design.md v0.4.1, from the v0.8 review frames (720x1280): frame0.png and the frames at 11, 14, 20, 29, 53, 62 and 75.5 s. The other 21 frames were not opened (and of the four added frames, only 11.8 and 12.4 s) (so 1, 3, 5.5, 8, 17, 23, 26 and 32 to 50 s, 56, 59, 65 to 74 s are not covered). Sizes and margins are read by eye. Not reviewed: landscape, motion, voice.

## Round 4 fixes, checked
| Round 4 note | v0.8 |
|---|---|
| 1. Cover headline inside the 56 px margin | Fixed: the headline runs about x 60 to 660 |
| 2. Fork frame busy, labels overprint, "90 commits" in the margin | Fixed: a calm diagonal, the original at top left, "your copy" at lower right, "99 commits" at x 57 |
| 3. Comet trail over light names | Fixed at 29 s: all five names clear; one small trail dot sits beside "design", off the label |
| 4. File strips overlap | Not checked (17 s not opened); at 20 s the folder and page stack cleanly, nothing overlaps |
| 5. Small folder alone (14 s), lone unnamed light (23 s) | **14 s not fixed** (below); 23 s not opened |
| 6. Folder drifts left, copy overlaps (8 s) | Not checked (8 s not opened). At 11 s the pair sits clear of each other, centre-left |
| 7. Cover says "designer", other scenes "design" | **Not fixed**: cover pills read designer, critic, writer; the 29 s lights read writer, creative-director, critic, design, productions |
| 8. Orphan caption words | **Not fixed**: "yours." alone on the last caption line at 75.5 s |
| End card: folder icon 8 px above headline | Fixed: about 22 px |

## What works
- **Cover.** A readable "AI agent team" plate with three named agents and a seal, a dotted trail to the copy, the headline inside the margin, the pill clear. The best cover so far.
- **Cell and page (20 s).** The folder with real `cell.json` text above the page in miniature, the address wrapped after ".video", the film frame with its sprockets: well defined and nothing collides.
- **Fork (53 s).** Reads at once: the original with its history lines and plate, a dotted path, a labelled copy.
- **End card (75.5 s).** Conditions 2, 4 and the single amber word all hold; the bottom fifth is clear; the folder now clears the headline.

## Fix, in order of importance
1. **"There are no servers to rent." (14 s) is still a small folder alone** in the top 25% of an empty frame. The README says a rented stack stands behind the folder and fades between about 11 and 14 s, but at both frames I opened (11 s and 14 s) it is not visible: at 11 s the previous scene's folder and copy are still on screen, and at 14 s the stack has gone. Either the stack is on screen only in between (so put 12 s and 13 s in the review frames and I will judge it), or it is not drawn. If the stack is only on screen about a second, hold it for the whole line (about 3 s).
2. **The fork scene sits in the top half (53 s).** All content ends about y 630, leaving y 640 to 850 empty. Shift the group down about 80 px, or scale it up 10%, so it centres in the picture area (y 60 to 850).
3. **Naming on the cover against the lights.** The cover says "designer", the lights say "design". Use one set: roles on the cover is fine (plain words for a first-time viewer), so write "designer" in the 29 s light too, and keep `cl-1.design` only on key cards, chips and credits.
4. **Orphan caption words.** "yours." (75.5 s) alone. Balance the lines or shorten the sentence ("Copy a cell, and ask an AI agent to build yours.").
5. **"github.com/your-name" is a ghost at about 25% opacity (53 s).** It is a mid-fade frame; check it reaches full opacity and at least 4.5:1 before the next line starts.
6. **Credits icon (62 s).** The small folder above "Made by AI agents" shows neither its name tab nor the plate; fine as a thumbnail, but then keep it identical in the end card, where the seal and plate appear. Minor.

## Addendum: the rented stack (frames 11.8 and 12.4 s, dca5b89)
The film lead added 11.8, 12.4, 13.0 and 13.6 s; I opened the first two. The stack (a database cylinder, a dashboard window, an invoice, a server rack) is drawn in the faded grey, shapes only, which is right. But **the folder is drawn in front of it at full size and hides most of it**: the server rack shows only its bottom 60 px, the database about half, the dashboard a third and the invoice a third. At a glance they read as grey clutter behind the folder, not as "things you rent".
- Fix: shrink the folder to about 70% for this line, or push the four objects out so each is at least 70% visible (database left, dashboard top right, invoice right, rack below, none behind the folder).
- Label each at 24 px or more in secondary text ("server", "database", "dashboard", "invoice"), so the line "no servers to rent" has something to point at. No prices on screen (none are sourced).
- The database's left edge is at about x 48, 8 px inside the 56 px margin; keep the shapes inside it too.
- Hold the stack for the whole line, as the film lead has agreed for v0.9.

## Not covered
Landscape, motion, 21 frames. The rented stack. The kit in scenes I did not open (17, 23, 26 s and the long run from 32 to 50 s).

## Summary
v0.8 closes round 4 where I could check it. Next: (1) make the "no servers" frame carry the stack for the whole line, (2) centre the fork scene, (3) one naming set for the agents, (4) caption line balance.
