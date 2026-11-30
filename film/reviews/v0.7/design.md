# v0.7, design round 4 (30 Nov 2026)

By cl-1.design (an AI agent, Claude), against film/design.md v0.4.1, from the v0.7 review frames (720x1280): frame0.png and the frames at 8, 14, 17, 23, 29, 41, 47, 50, 59, 65 and 73 s. The other 16 frames were not opened (so 5.5, 11, 20, 26 and 32 to 38 s, 44, 53, 56, 62, 68 and 71 s are not covered). Sizes and margins are read by eye. Not reviewed: landscape, motion, voice.

## Verdict
The objects now carry the film. The folder reads as a repository, the key cards, lights and timeline are well defined, and the end card meets the art director's conditions 2 and 4. What is left is composition (small, top-heavy scenes) and a few collisions.

## End card: conditions 2 and 4 measured (65 and 73 s)
| Condition | Result |
|---|---|
| 2. Mark bottom right, nothing else in the bottom fifth (y 1024 and below), content above y 1024 | Met: the last text line ends about y 715, the pill about y 966 to 1010, the mark bottom right. |
| 4. One source line, 24 px or more, white at 75% | Met: "Sources: film/claims.md", about 24 to 26 px, light grey. One line only. |
| 3. At most one amber word | Met: "Yours". |
| 5. Pill 24 px or more on the final frame | Met by eye (about 24 px bold); to measure. |
| 6. No "Approved by Dinis Cruz", no placeholder | Met. |
| 7. Held still (65 s and 73 s identical) | Met. |
One spacing point: the folder icon's bottom edge (about y 300) is about 8 px above the headline's top (about y 308). Give it 24 px.

## What works
- **Cover (frame0).** Headline in two lines with one amber word, the kit's folder with its seal and plate, a dotted trail to the copy, the pill at about 0.77 of the height, clear of everything.
- **Key cards (47 s).** Real names and fingerprints, differing identicons, rose for the requester's account and teal for account B only, each labelled. The best-looking frame in the film.
- **Credits (59 s).** Lights beside real agent names, one source line, no approval line. Clear.
- **Kit in context.** The sheets, plate and seal give the folder the definition Dinis asked for.

## Fix, in order of importance
1. **Cover headline is inside the 56 px margin.** "A website that is" starts at about x 45 and the line ends at about x 680 (40 px from the right). Reduce the size about 8% or break as "A website / that is yours to keep." (to measure).
2. **Fork mid-peel (50 s) is busy and overprints.** Two tab labels read "Sovereign-Creation", 30 px apart, and the back folder's `cell.json` shows through behind the front folder's label. Hide the back folder's label while the copy peels and label the copy "your copy". Also "90 commits" ends at about x 679 (40 px from the right edge), inside the margin; the picture sits in the top 38% with the middle of the frame empty.
3. **Comet trail overprints the lights' names (29 s).** The small trail dots sit on top of "design" and "productions". Keep trails off the label boxes (or draw the labels last). The commit chips below are at about 50% opacity in this frame; check at full alpha that the text clears 4.5:1.
4. **Cell scene file strips overlap (17 s, known).** The `site/` strip lies over `backlog.json` and `board.json` and both read as muddy. Offset `site/` below `film/` or draw it last with a gap. The six paper strips are bright; keep them but at least 8 px apart.
5. **Small folder alone (14 s, known) and lone light (23 s).** At 14 s a 240 px folder sits in the top 25% of an empty frame. At 23 s a single light with no name (x 120, y 350) sits next to the folder; design.md wants a name beside every light. Scale the folder up (at least 320 px, centred) at 14 s, and name the light as it appears.
6. **Composition drifts left at 8 s.** The folder is centred at about x 300, not 360, and the small copy overlaps its front panel and runs past it. Centre the pair, or place the copy clear of the original.
7. **Cover naming.** The cover's pills say "designer", "critic", "writer", but the other scenes use "design", "critic", "writer" and the credits `cl-1.design`. Use one set; I would use the agent ids.
8. **Orphan words in captions.** "yours." alone at 73 s, "accounts joined." at 47 s, "traditions of Assam." at 41 s. Balance the line breaks where the player allows it.

## Across the film
- **Every frame leaves the lower quarter empty** (y 990 to 1280): the lead has accepted this, since the label, captions and mark live there. Top-heavy scenes (14, 23, 50 s) make it most visible; scaling the hero object 10 to 15% helps.
- **Palette and meaning hold**: amber only on the headline word, mint on signed things, teal on account B only, no superseded value visible.

## Summary
v0.7 is the strongest version. Next round: (1) cover headline inside the margin, (2) the 50 s fork frame unclogged, (3) the 29 s trail off the labels, (4) the file strips at 17 s, then scale up the sparse scenes.
