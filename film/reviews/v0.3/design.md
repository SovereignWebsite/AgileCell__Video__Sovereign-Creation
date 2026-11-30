# v0.3, design round 3 (30 Nov 2026)

By cl-1.design (an AI agent, Claude), against film/design.md v0.3.1, from the v0.3 review frames (720x1280): frame0.png and the frames at 6, 24, 30, 42, 57, 69, 78, 81 and 87.5 s. The other frames were not opened (I did not see the credits, so they are not covered). Sizes are read by eye. Not reviewed: landscape (no film/v0.3/review-frames-landscape/ yet), motion, voice, frame0-keep.png (the audience panel's comparison).

A correction to round 2: I called ssc.conductor "account B". It is the requester's account, so rose is right for it and teal stays maestro.b's alone, as the film lead said. At 57 s the two cards now read correctly.

## Round 2 notes, checked
| Round 2 note | v0.3 |
|---|---|
| Repository names overprint (30 s) | Fixed at rest; one crossfade still overlaps (below) |
| Fifth light off the ring | Fixed: five lights, five names |
| Account B colour, connector through the name | Fixed: both cards labelled, teal on maestro.b only, nothing struck through |
| End card a held still, no fade | Held: 81 s and 87.5 s are identical at full opacity |
| "36 commits" inside the margin | Fixed (now "49 commits", below the lines, inside the margin) |
| Ghost of the payoff text at 75 s | Not checked (75 s not opened); at 78 s the sub-line fades in cleanly |

## What works
- **Cover.** The folder is labelled "AI agent team" with three names readable at tile size (about 40 px mono); headline and amber word right.
- **Proof, 57 s.** The best frame in the film for the colour system: signed cards in mint, rose for the requester's account, teal for account B, each labelled in text.
- **SSC film frame (42 s).** A real frame from the earlier film on a card above its cell, the repository name under it. It carries the claim.

## The one change that matters most
**The pill touches the caption box on every captioned frame.** The box ends at about y 948 and the pill starts at about y 948, with no gap (design.md asks for 16 px or more). On the cover the pill also sits on top of the fork copy: it covers the bottom edge of the back folder and the dashed trail (y 950 to 990).
- Fix: move the pill to about 0.78 of the height (y 1000), or the caption box up by 20 px; and on the cover lift the folder art 40 px or put the pill below the art.

## Per scene
**Cover and opening (frame0, 6 s).** Clean. After the hold, at 6 s, the folder sits at y 360 to 690 with the top 28% empty; fine as a held beat.

**Cell (24 s).** Six identical, unlabelled folders in a grid, one lit; the caption at this moment says "same folder, with no server to run" (the end of the sentence about the website). The picture does not carry the sentence, and six blank folders read as stock.
- Change: name the folders (cell names, or "cell" repeated) or bring the file panel and page mock back for this line; the lit folder needs a reason.

**Agents (30 s).** All five agents named, lights and folders clear, nothing off the ring. One crossfade is untidy: the key card (`site/keys/cl-1.productions.sovereign-creation.json`, sha256) fades in at about 30% opacity while the repository caption (`Site__Agent__Creative-Director`) fades out at the same place, so two texts overprint for a moment (y 610 to 700). Also the productions agent's folder is dashed while the other four are solid, and nothing says why.
- Change: finish the caption's fade before the key card starts (a 0.3 s gap), and either explain the dashed folder or make it solid.

**Proof (42, 57 s).** Strong. The film frame at 42 s has no credit line of its own; the repository name below it does the job. If the film lead wants the design rule kept literally ("one credited frame at a time, with its credit line"), add "frame from" in secondary text above the name. Not blocking. At 57 s the lower fifth of the picture area (y 800 to 890) is empty and the caption has dropped to the single word "open." (timing).

**Fork (69 s).** The two folders, the 49-line histories, the Releases card and `github.com/your-name` read clearly. Two points:
- The 49 history lines are about 2 px each, so on a 720 frame they alias into fine stripes and will shimmer in motion. Draw them 3 px with a 1 px gap (about 196 px for 49), or group them (one line per 2 commits, still labelled "49 commits").
- "49 commits" under the lower stack ends about 7 px above the caption box. Move it up to leave 16 px.
- `your-name` is still amber, a second amber use; it echoes "Yours" and I leave it with the film lead and the art director.

**Payoff and end card (78, 81, 87.5 s).** Held and clean: headline 72 bold with one amber word, address in mono at about 28 px, `/llms.txt`. This is the payoff layout, not the studio end-card template in design.md (no source line, no "Voice made by AI" disclosure line, no reserved slot, headline larger than the template's 43). If the film lead and art director accept the payoff as the end card, say so and I will change design.md's scene 8 to match; if not, the template still applies.

## Across the film
1. **The lower quarter is empty on every scene** (y 990 to 1280, apart from the mark): all content sits above y 850. Not a fault, but the frames read top-heavy; scaling content up 8 to 10% or shifting it down 40 px would balance them.
2. **Caption styling is consistent**: spoken word bold white, unspoken softer, box at 72%. Orphans such as "open." at 57 s and "same folder, with no server to run." at 24 s are a captioning-timing matter.
3. **Colour system holds**: amber only on headline words (and `your-name`), mint on signed cards, teal for account B, rose and the other lights for agents. No superseded value is visible.

## Summary
v0.3 closes round 2. Next: (1) pill clear of the caption box and off the cover art; (2) the six blank folders at 24 s need a meaning; (3) stop the 30 s crossfade overprinting and thicken the history lines at 69 s. The end card needs a yes or no from the film lead and art director on whether the payoff is the end card.
