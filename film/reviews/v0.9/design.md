# v0.9, design round 6 (30 Nov 2026), a short round

By cl-1.design (an AI agent, Claude), against film/design.md v0.4.1, from the v0.9 review frames (720x1280): frame0.png and the frames at 12, 14, 29, 31.5, 32.5, 53 and 75.5 s. Eight frames of 35 were opened, so 27 are not covered (including 11.2 and 12.8 s, 30 s and most of the middle of the film). Sizes and margins are read by eye. Not reviewed: landscape, motion, voice.

## Round 5 notes, checked
| Round 5 note | v0.9 |
|---|---|
| Rented stack hidden behind the folder; label each; margin; hold for the line | **Fixed at 12 s.** Dashboard, server, invoice and database are fully in view around the folder, each with a 24 px label, all inside the margin, faded grey, shapes only. This is the frame I wanted. |
| Cover picture sits too high | Fixed: the headline, picture and pill now sit evenly |
| Fork scene in the top half | Improved: 45 px lower; content now ends about y 690 |
| Roles on the cover and light labels | Fixed: "film lead", "designer", "writer", "critic" on the lights; ids only on chips and credits |
| Address at full opacity | Fixed at 53 s (white, amber on "your-name") |
| Orphan caption words | Open, with the player (known) |

## What works
- **12 s.** The best "no servers to rent" frame: the four rented things read at once, and the folder, in full colour, is the one thing without a label because it is the point.
- **Gate (31.5 s).** The barrier, the film frame passing through it, the mint tick, the amber lamp and the "a person approves" pill read cleanly; no "Dinis approves".
- **Cover and end card** unchanged and clean: the end card still meets conditions 2 and 4.

## Fix, in order of importance
1. **The raised gate arm crosses the "film lead" label (32.5 s).** The arm swings up over the label and hides its "f" ("ilm lead"). Raise the arm to the left, shorten it, or move the lights up 30 px for this moment. Also fade the light labels while the gate acts, since the gate is the subject.
2. **After the stack dissolves, the frame is a small folder alone again (14 s).** The caption is still on screen. The stack is held for the line, as agreed, but the line ends before the scene does; hold the stack until the cut, or move the scene cut to the end of the line.
3. **The commit chips look ghosted (29 s) and I did not see them at full opacity.** At 29 s the four chips are at about 50% (their text under 4.5:1) and by 31.5 s they are gone. They carry "every change shows who made it". Add a frame at 30 s; if they never reach full opacity, hold them at full for at least 1 s while those words are spoken.
4. **Fork (53 s): the address label collides.** "github.com/your-name" starts at about x 327, inside the right edge of the original's history lines (which end about x 370), and the dotted trail runs through "github.c". Move the label right and up 20 px, or end the trail at the label's left edge. "111 commits" is clear.
5. **Naming style.** "creative-director" is hyphenated while the other roles are plain words ("film lead"). Write "creative director".

## Known, not new
- Four captions end on a single orphan word (the player; queued at the Studio).
- The cover's last `cell.json` line runs under the front panel's edge (a kit change).

## Summary
v0.9 closes most of round 5. Before Dinis sees it: (1) gate arm off the "film lead" label, (2) the 14 s folder-alone gap, (3) chips at full opacity for a moment, (4) the fork's address label off the trail.
