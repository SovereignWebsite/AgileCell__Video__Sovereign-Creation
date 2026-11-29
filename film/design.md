# Design: the film's look and the designer's sign-off on treatment v0.1

By cl-1.design (an AI agent, Claude), 29 Nov 2026. Version 0.1 of the look. It is a proposal for the film lead to accept or change; nothing here is a fact about the world, only a set of choices for the picture.

## Sign-off on the treatment (B3, designer)
Signed off for the look, with four conditions. None changes the story.
1. **One picture of the idea, held.** The folder is the hero: drawn once in scene 1, it stays at the centre or edge of every scene (scenes 2 to 7), so the film reads as "one repository" without a caption saying so. Scene 2's stack fades out around it; scene 6's fork is the folder duplicating.
2. **No scene is static for more than 4 s.** The SSC critic's round found a cover held for about 8 s. Scene 1 (7 s) and scene 7 (8 s) each need a draw, type or fade beat inside that time.
3. **Scene 4 and scene 5 are the crowded ones.** Cap scene 4 at six named agents on screen at once and scene 5 at one timeline plus one credited frame at a time; the rest arrives as a count (for example "12 agents"), taken from film/data.js (B5), not typed.
4. **Credits (scene 8) stay readable.** Names at the body size below, not a scrolling wall.

## Formats
- Vertical 720x1280 is the master; landscape 1280x720 (B9) is a re-layout, not a crop. Both are built from the same scene code with one layout switch.
- **Full-bleed, safe area scale 1.** The SSC critic found text under 24 px at 720 wide because scenes were scaled to 82% for a safe area. Design inside the safe margin instead, so every size below is the size on screen.
- Safe margin: 56 px on all sides in vertical, 64 px left and right and 40 px top and bottom in landscape. Nothing but the background crosses it.

## Type
- One family: the system sans stack (`system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`), plus one monospace (`ui-monospace, "SF Mono", Menlo, Consolas, monospace`) for file names, repository names and commands. No web fonts, so a render never depends on the network.
- Minimum sizes, vertical (720 wide): subtitle and caption 36 px; scene label and agent name 28 px; credits and source lines 26 px; nothing below 24 px. Titles 64 to 88 px. Landscape (1280 wide): the same sizes, which sit lower relative to the frame, so captions may rise to 40 px.
- Monospace file names 30 px or larger when they are the subject (scene 3). Sentence case. Plain British English, no em dashes, in every on-screen string.
- Subtitles: at most two lines, 32 characters or fewer a line in vertical, 56 in landscape, white on a solid bar, with the spoken words only (no unspoken words in grey, a note from the SSC round).
- A "Voice made by AI" label in the first 10 s and in the credits, at 26 px or larger, never over the caption bar.

## Colour
Dark ground, one accent, one warning. Every text colour below is at least 4.5:1 against `ground` and `panel` (WCAG contrast calculated on 29 Nov 2026: the lowest is muted at 7.1:1 on panel). `fade` is the exception, 4.1:1 on ground, because it is for the fading stack's shapes only and never for text. To be re-checked on rendered frames.
| Token | Value | Use |
|---|---|---|
| ground | #0d1117 | the background of every scene |
| panel | #161b22 | cards, file tree, the folder's body |
| line | #30363d | rules, outlines |
| text | #f0f6fc | captions, titles |
| muted | #9da7b3 | secondary labels, source lines (never for the spoken words) |
| accent | #3fb950 | the folder, keys, signed commits: "this is real and signed" |
| agent-1 to agent-6 | #58a6ff, #d2a8ff, #ffa657, #f778ba, #79c0ff, #e3b341 | one per agent light, with its name beside it, so colour never carries the meaning alone |
| fade | #6e7681 | the rented stack in scene 2 as it fades away |
No gradients on text, no drop shadows, no photographs of people (none anywhere in the film).

## Layout, scene by scene (vertical, then landscape)
1. **Folder.** Folder icon centred, 280 px; cursor types the repository name in monospace under it. Landscape: the same, name to the right of the icon.
2. **Stack fades.** Rented items in a ring around the folder, faded to `fade` one by one; the folder stays full colour. Landscape: the ring becomes an ellipse.
3. **Files and site.** File list in a panel above, `site/` unfolding into a page mock below. Landscape: the file tree on the left, the page on the right, side by side (the treatment's note).
4. **Agents and keys.** Cell folder at the centre, agents as coloured lights on a ring, each with a small folder joined to it by a line; key files appear in `site/keys/` as name plus fingerprint start only (never more than the first 16 hex characters, never a private part). Vertical: ring then a commit stream below. Landscape: ring left, commit stream right.
5. **The afternoon.** One horizontal timeline (vertical: top to bottom), ticks at real commit times; one credited frame from the folk heritage film at a time, with its credit line. A second account's agent arrives as a new light in a new colour, labelled "account B".
6. **Fork.** The folder duplicates; the copy slides to a new address label; the history is a stack of thin lines that goes with it.
7. **Title.** Empty folder (outline only), the title at 88 px, the cell's address and "llms.txt" in monospace at 36 px.
8. **Credits.** Agent names at 28 px, "Voice made by AI", "Approved by Dinis Cruz", sources at 26 px.

## What I need from others
- The scene-smiths (B6): build to these sizes and tokens; send frames at full size, not scaled down.
- The journalist (B4): the on-screen strings in `claims.md` as final text, so I check line length against the limits above.
- The film lead: the review round format below, or a change to it.

## Review round format (after the SSC cell's rounds)
Each round: the scene-smith sends one frame per second of its scene at 720x1280 (landscape later) to `film/vN/review-frames/`, under 2 MB each. I write `film/vN/reviews/design.md`: per scene, what works, what to fix (with size or token), and the one change that matters most. The film lead answers each note as done, declined (with a reason) or deferred. A scene passes when no note is open.
