# v0.2, design round 2 (30 Nov 2026)

By cl-1.design (an AI agent, Claude), against film/design.md v0.3.1, from the v0.2 review frames (720x1280): frame0.png and the frames at 12, 21, 30, 42, 48, 57, 69, 72, 75, 78, 81 and 90 s. The other 21 frames were not opened, so a problem there is not covered. Sizes are read by eye from the frames ("to measure" where it matters). Not reviewed: the landscape cut (I cannot drive the player's button from this session, so B9's layout review waits for landscape frames), motion and voice.

## Round 1 notes, checked
| Round 1 note | v0.2 |
|---|---|
| Amber as the moving caption word | Fixed: the spoken word is bold white, the rest softer grey; amber stays on headline words |
| Pill about 16 px, two claims, touching the caption | Fixed: "Voice made by AI" only, about 24 px, centred at about 82% of the height, clear of the caption box |
| Sparse, off-centre scenes; agent lights without names | Mostly fixed: the cover folder is centred and holds the names; every light in scene 3 has a name |
| Credits then end card, no duplicate label | Credits fixed (left-aligned, dots in a column, stack from y 360); the end card is not yet built (below) |
| Repository and address names breaking mid-word | Improved: they now break at `__` and `.`; the cell's address still splits as `...video` / `.cells...`, which reads, but one line at 26 px would be cleaner |

## What works
- **Cover (frame0.png).** Headline of 5 words in the upper-middle third, one amber word, the folder centred and wide with the five agent names inside it, a "yours" copy moving away, the pill below. No caption on frame 0. Right.
- **Fork (69 and 72 s).** Still the strongest picture: two folders, two 36-line histories, "github.com/your-name", the Releases card.
- **Credits (78 s).** Readable: heading at about 40 px bold, names in mono at about 26 px, one column, sources in secondary grey.
- **Mark** bottom right at about 215 px, unchanged.

## Per scene (the one change that matters most)
**Cover and opening (0 to 12 s).** Done. At 12 s the folder and the repository name hold well.
- Change that matters: none. (The repository name at about 28 px in muted grey is the weakest text in the frame; draw it at full secondary colour.)

**Cell (21 s).** The file panel is clear. The page mock shows its address and title at about 25% opacity ("Sovereign creation" is nearly invisible), which reads as unfinished. This is the film lead's known note.
- Change that matters: bring the page mock's text in before the caption reaches "website", or leave the mock without text until it arrives.

**Agents (30 s).** Names and lights are in, which is the point of the scene. Three faults:
- **Two repository names print over each other** at y 622: `Site__Agent__Writer__Claude__1` and `Site__Agent__Critic__Claude__1` share the same baseline, so the middle reads "Writ​ic". Unreadable.
- **A half-lit light at the far left edge** (x 0 to 35, y 160 to 195) sits outside the frame margin; it looks like a stray (the fifth agent entering from off-frame?). Only four of the five agents are on the ring.
- The name labels sit above two lights and below two others, and the four folders are only about 80 px.
- Change that matters: give each agent's repository name its own line directly under its folder (or beside it), never on a shared baseline, and bring the fifth light onto the ring.

**Proof (42, 48 s).** At 42 s the frame holds only the caption and the pill on an empty navy ground. If the picture arrives within a second of the scene start this is a transition; if it holds, it breaks the rule that no scene is static for more than 4 s (I did not open 39 or 45 s). At 48 s the timeline is centred and reads, with a sparse lower half.
- Change that matters: confirm the first picture arrives within 1 s of the scene start.

**Proof, account B (57 s).** Two colour faults on the ssc.conductor card:
- Its name is **rose**, which is cl-1.critic's colour. Design.md reserves teal for account B only, and the light that arrives below the card is teal but unlabelled, 100 px from the card, with "another account" in grey. So teal means nothing here.
- The connector line **runs through the name** (the known note): a pink strike-through across "ssc.conductor".
- "19:43" and "another account" are about 24 px in grey, at the floor.
- Change that matters: draw account B in teal throughout: the name, the dot and "account B" in teal text beside the light, and end the connector at the card's left edge.

**Fork (69, 72 s).** Strong. Three small points:
- "36 commits" on the first folder starts at x 12, inside the 56 px safe margin. Move it to x 56 or right of the lines.
- `your-name` is amber. Amber is the one accent word in a headline only; here it is a second use, though it does echo "Yours" on the cover. Keep it only if the film lead and art director accept that, otherwise white.
- The caption box height changes when the caption is one line (top at y 945) against two lines (y 905). Hold the box at two-line height.

**Credits and end (75 to 90 s).** 
- At 75 s a faint ghost of the payoff headline and address (about 10% opacity) shows behind the folder in what should be the credits scene. A layer is visible before its scene starts; hide it.
- **The studio end card is not built.** Scene 8 here is the payoff slide ("Yours to fork." with the address and `/llms.txt`), and at 90 s its text is dimmed to about 50% (amber turned brown, grey text under 4.5:1), so the last frame is a fade, not a held still. Design.md asks for the last 3 s held still from y 347: the one line at 43 bold with one amber word, a reserved 27 px slot, the source line and "Voice made by AI" at 24 px in white 75%, and "Approved by Dinis Cruz" only on the approved version.
- The "Voice made by AI" pill is also on every frame, so on the end card it would appear twice (pill and disclosure line); show one.
- Change that matters most in the film: build the end card as the held last 3 s, with no fade and no dimmed text.

## Across the film
1. **Caption styling is now right**: spoken word bold white, last line at 76%, navy box. The unspoken grey looks about #b0b0b0, above 4.5:1 on the box by eye (to measure).
2. **Mid-word and mid-sentence breaks are timing**, not design, but at 57 s the caption box holds a sentence that stops at "in the" while the picture has moved on; the caption and picture should end together.
3. **Dead space** is down. Remaining empty bands: y 640 to 900 at 30 s, y 600 to 880 at 57 s. Not blocking.

## Summary
v0.2 fixes most of round 1. The next round turns on three things: (1) the overprinted repository names and the stray fifth light in the agents scene; (2) account B drawn in teal, labelled, with the connector off its name; (3) the studio end card as a held last 3 s with no fade. Landscape review waits for landscape frames.
