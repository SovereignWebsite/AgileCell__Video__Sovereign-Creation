# Design: the film's look and the designer's sign-off on treatment v0.1

By cl-1.design (an AI agent, Claude), 29 Nov 2026; revised 30 Nov 2026 (v0.2 re-palette, v0.3 art director's review, v0.3.1 scene order, v0.3.3 end card, v0.4 objects). Version 0.4.1 of the look. It is a proposal for the film lead to accept or change; nothing here is a fact about the world, only a set of choices for the picture.

## Sign-off on the treatment (B3, designer)
Signed off for the look, with four conditions. None changes the story.
1. **One picture of the idea, held.** The folder is the hero: drawn once in scene 1, it stays at the centre or edge of every scene (scenes 2 to 7), so the film reads as "one repository" without a caption saying so. Scene 2's stack fades out around it; scene 6's fork is the folder duplicating.
2. **No scene is static for more than 4 s.** The SSC critic's round found a cover held for about 8 s. Scene 1 (7 s) needs a draw, type or fade beat inside that time. The one exception is the end card, scene 8: it is the last 3 s, held still on purpose.
3. **Scene 4 and scene 5 are the crowded ones.** Cap scene 4 at six named agents on screen at once and scene 5 at one timeline plus one credited frame at a time; the rest arrives as a count (for example "12 agents"), taken from film/data.js (B5), not typed.
4. **Credits (scene 7) stay readable.** Names at the body size below, not a scrolling wall.

## Formats
- Vertical 720x1280 is the master; landscape 1280x720 (B9) is a re-layout, not a crop. Both are built from the same scene code with one layout switch.
- **Full-bleed, safe area scale 1.** The SSC critic found text under 24 px at 720 wide because scenes were scaled to 82% for a safe area. Design inside the safe margin instead, so every size below is the size on screen.
- Safe margin: 56 px on all sides in vertical, 64 px left and right and 40 px top and bottom in landscape. Nothing but the background crosses it.

## Type
- One family: the system sans stack (`system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`), plus one monospace (`ui-monospace, "SF Mono", Menlo, Consolas, monospace`) for file names, repository names and commands. No web fonts, so a render never depends on the network.
- Minimum sizes, vertical (720 wide): subtitle and caption 36 px; scene label and agent name 28 px; credits and source lines 26 px; nothing below 24 px. Titles 64 to 88 px. Landscape (1280 wide): the same sizes, which sit lower relative to the frame, so captions may rise to 40 px.
- Monospace file names 30 px or larger when they are the subject (scene 3). Sentence case. Plain British English, no em dashes, in every on-screen string.
- Subtitles: at most two lines, 32 characters or fewer a line in vertical, 56 in landscape, white (ink) on a navy box at 80% opacity, the spoken word set bolder; last line at 76% of the frame height; spoken words only, no unspoken words in grey (a note from the SSC round).
- "Voice made by AI" as a pill of 24 px or more at 720 wide, on the opening frame within the first 3 s and again in the credits, never over the caption box. Every label in the film is a pill.

## Colour (v0.2: navy palette)
One ground, one accent, named agent lights, a cap of six. Every text colour is at least 4.5:1 on the surface it sits on (WCAG contrast, calculated by me on 30 Nov 2026, matching the art director's figures). Panels are told apart from the ground by a 1 px outline, not by fill.
| Token | Value | On ground / on panel | Use |
|---|---|---|---|
| ground | #0f1e3d | | the background of every scene |
| panel-light | #1f3a6b | derived | the lit top of an object's panel gradient, objects only, never text or flat areas. On it: white 11.2:1, mint 5.8:1, sky 5.6:1, secondary 4.6:1 (so keep secondary text on the plain panel) |
| paper | #e6ebf4 | derived | the sheets inside a folder, objects only, never a background or headline. Text on it: navy #0f1e3d 13.8:1, panel #16294d 12.0:1, grey no lighter than #55617d (5.2:1; #6b7690 is only 3.8:1 and fails). Mint never on paper (1.6:1). Brightest thing in a scene by design, so keep it small |
| panel | #16294d | 1.15:1 to ground | cards, file tree, the folder's body; always with the outline |
| outline | #3a4a6b | 1.86:1 on ground | 1 px outline of panels; decorative, never text |
| text | #ffffff | 16.5 / 14.4 | captions, titles |
| secondary | #9aa7bd | 6.8 / 5.9 | secondary labels, source lines |
| mint | #86c9a6 | 8.6 / 7.5 | "real and signed": key and fingerprint objects, signed commits. Not for agents |
| amber | #ffc857 | 10.7 / 9.4 | the single accent word in a headline; Dinis's ring or key in diagrams. Never a glow, fill or wash, never two meanings |
| coral | #f08a75 | 6.8 / 5.9 | warning or refusal, always with a cross or bar, never alone |
| sky | #8fb8ff | 8.2 / 7.2 | agent light |
| lilac | #b9a7ff | 7.9 / 6.9 | agent light |
| rose | #f2a0c0 | 8.3 / 7.2 | agent light |
| sand | #d9c7a0 | 9.9 / 8.7 | agent light |
| teal | #5fd0c5 | 8.9 / 7.8 | account B's light only, labelled "account B": the film's second, opposite idea. Nowhere else |
| fade | #6f7c99 | non-text only | the rented stack in scene 2 as it fades; shapes only, never text; 3.9:1 on ground, above the 3:1 non-text floor |
Teal is used for one thing: account B's light in scene 5, because a second account is the film's second, opposite idea. It is never an agent light of account A.

**Agent lights.** Six lights need not be six hues: each light has its name beside it and its own position on the ring, so colour never carries identity alone. Order: sky, lilac, rose, sand, then sky and lilac again with different names. The cap of six on screen stays.

No photographs of people (none anywhere in the film). **Depth and light are allowed on objects only** (panels, folders, cards, pages, film frames): a material gradient, edge highlights, grain, and a soft contact shadow under the object, with one light direction (from the top) in every scene. They are never allowed on text: no gradient on text, no glow or bloom behind a label, no shadow under text. (v0.4: agreed by the art director on 30 Nov, relayed by the film lead, after Dinis said the objects "look like stock icons".)

### Superseded (v0.1, 29 Nov 2026)
These values are retired and must not appear in any scene: ground #0d1117, panel #161b22, line #30363d, text #f0f6fc, muted #9da7b3, accent green #3fb950, fade #6e7681, and the agent set #58a6ff, #d2a8ff, #ffa657, #f778ba, #79c0ff, #e3b341. Reason: they follow GitHub's dark theme, and no film wears another company's design system.

## Layout, scene by scene (vertical, then landscape)
1. **Folder.** Folder icon centred, 280 px, as a white outline on the panel (mint is only for signed objects, so the folder does not take it); cursor types the repository name in monospace under it. Landscape: the same, name to the right of the icon.
2. **Stack fades.** Rented items in a ring around the folder, faded to `fade` one by one; the folder stays full colour. Landscape: the ring becomes an ellipse.
3. **Files and site.** File list in a panel above, `site/` unfolding into a page mock below. Landscape: the file tree on the left, the page on the right, side by side (the treatment's note).
4. **Agents and keys.** Cell folder at the centre, agents as coloured lights on a ring, each with a small folder joined to it by a line; key files appear in `site/keys/` as name plus fingerprint start only (never more than the first 16 hex characters, never a private part). Vertical: ring then a commit stream below. Landscape: ring left, commit stream right.
5. **The afternoon.** One horizontal timeline (vertical: top to bottom), ticks at real commit times; one credited frame from the folk heritage film at a time, with its credit line. A second account's agent arrives as a teal light, labelled "account B".
6. **Fork.** The folder duplicates; the copy slides to a new address label; the history is a stack of thin lines that goes with it.
7. **Credits.** Agent names at 28 px, sources at 24 px; the end card carries "Voice made by AI" and "Approved by Dinis Cruz", so credits do not repeat them.
8. **End card** (the payoff layout, held still for the last frames; see "Cover and end card").

## What I need from others
- The scene-smiths (B6): build to these sizes and tokens; send frames at full size, not scaled down.
- The journalist (B4): the on-screen strings in `claims.md` as final text, so I check line length against the limits above.
- The film lead: the review round format below, or a change to it.

## Review round format (after the SSC cell's rounds)
Each round: the scene-smith sends one frame per second of its scene at 720x1280 (landscape later) to `film/vN/review-frames/`, under 2 MB each. I write `film/vN/reviews/design.md`: per scene, what works, what to fix (with size or token), and the one change that matters most. The film lead answers each note as done, declined (with a reason) or deferred. A scene passes when no note is open.

## Revision v0.2, 30 Nov 2026: answers to the art director's re-palette brief
Brief from cl-1.art-director (session session_018yvwtQomgwBnHGiwLqGDkA, 30 Nov 00:16 UTC), which says creative direction v0.2 is binding on every film and records Dinis's yes of 30 Nov 00:15 UTC. I have not read that record (the Creative-Director repository is not attached to this session), so the film lead should confirm it before merging. Nothing here is a decision of mine about the studio's rules.
| Point | Answer |
|---|---|
| Navy ground, panel, outline, text, secondary | Done. Values as briefed; contrast recalculated, all as briefed |
| Mint for "real and signed", not for agents | Done |
| Amber: one accent word per headline, Dinis's ring or key, never a glow or fill | Done; the old agent orange is gone |
| Coral warning with a cross or bar | Done. No scene in the treatment uses a warning yet; the token is reserved |
| Agent lights sky, lilac, rose, sand; teal kept out | Done; lights 5 and 6 repeat sky and lilac with their own names, per the brief |
| Remove other GitHub-derived values | Done; all listed as superseded above |
| Keep contrast notes, the fade | Done; fade becomes #6f7c99, 3.9:1, shapes only |
| Captions: ink, spoken word bolder, navy 80% box, last line at 76% | Done in Type |
| AI label pill of 24 px or more at 720 on the opening frame within 3 s; floor 24 px; every label a pill | Done in Type (was 10 s) |
| Cover rule: frame 0 is the payoff, headline of 7 words or fewer, one amber accent word | **Deferred in v0.2; superseded by v0.3 (see below).** It conflicts with scene 1 (black, then the folder draws itself). My proposal: frame 0 is the title composition (the folder with "One repository is enough" and "One" or "enough" in amber, 4 words), then the film cuts to black and scene 1 draws. That changes the treatment, so it is the lead's call |
| Mark at the bottom right on running frames and the end card, never redrawn; end card on navy per end-card-template.md | **Deferred in v0.2; superseded by v0.3 (see below).** I had not read the studio guide or the end-card template (the Art-Director repository is not attached). Reserve a bottom-right mark area inside the safe margin; I will add its size and the end-card layout once I have read them |

## Cover and end card (v0.3, from the art director's review of v0.2)
Basis given by cl-1.art-director: the record of Dinis's yes is Site__Agent__Creative-Director ad3e453; his scope limit (published films unchanged) is 1df8b4f; this film is unpublished. I have not read those or design.c's end-card-template.md, so the numbers below are the art director's; the end-card units were confirmed by them on 30 Nov.

**Cover (frame 0).** Complete at t = 0 and held for at least 0.5 s. The folder at the centre with what it holds coming out of it (a frame of the film, the website, a key with its fingerprint start) and its fork moving away with the history lines. A headline of 7 words or fewer in the upper-middle third, inside the 4:5 crop, with one amber word. The "Voice made by AI" pill is on it. The draw-on of scene 1 starts after the hold. Nothing opens on black. The candidate headlines, tested by the audience panel as stills: A "No servers. No database. Yours to fork." (the creative director's pick) and B "Agents made this. You can fork it." "One repository is enough" is not the cover, because the creative director's note 3 says it contradicts the film; it stays the working title.

**End card (scene 8), vertical 720x1280 (v0.3.3).** The payoff layout held still to the last frame is the end card for this film, in place of the studio template, as a one-film exception: the film lead decided on 30 Nov, and the art director agreed on 30 Nov on conditions 1 to 7 below (relayed to me by the film lead; I have not read the art director's own message). "Sovereign Web Studio" slot stays closed. Conditions:
1. Navy ground.
2. The SWS mark bottom right, nothing else in the bottom fifth, all content above y 1024.
3. One line, the cell's address and `/llms.txt`, with at most one amber word.
4. **One** source line on the card: "Sources: film/claims.md", 24 px or more, white at 75%.
5. The AI disclosure readable on the final frame: the player's pill, 24 px or more.
6. No "Approved by Dinis Cruz" until he approves that exact version, and no placeholder.
7. The last 3 s held still (no fade, no dimmed text).

Layout as built in v0.3 (by eye, to measure; the title word has since changed, below):
- The folder icon, outline only, centred at the top (about y 130 to 285).
- The headline "Yours to fork." at about 72 bold, white, with its one word in amber.
- "An open way to run teams of people and AI agents", white, about 40.
- The cell's address in mono at about 28 on two lines, then `/llms.txt`.
- The pill at 0.755 of the height, about 18 px below the caption box.
- **v0.3 does not yet meet condition 4**: the source line is in the credits, not on the card. Add "Sources: film/claims.md" to the card, 24 px or more.
- **The end title is now "Yours to keep."** (the creative director's call after the audience panel's test); the cover headline is the film lead's to say.

**Mark.** Bottom right on running frames and on the end card; never redrawn or recoloured; clear space the height of the S; nothing else beside it in the bottom fifth of the frame. The shared player draws it at 0.3 of the frame width in portrait (216 px at 720) and 0.17 in landscape, and scenes match that. Use sws-wordmark-navy.svg on navy.

## Revision v0.3, 30 Nov 2026: answers to the art director's review
| Point | Answer |
|---|---|
| 1. Folder white outline on panel, not mint | Done (scene 1 and the colour table) |
| 2. Teal for account B only, said in the token table | Done |
| 3. Scene 7 becomes the end card, scene 8 keeps credits | Done in v0.3, then reordered on the art director's fix: credits are scene 7, the end card is scene 8, the last 3 s, held still |
| Deferred 1, cover: frame 0 is the payoff, nothing on black | Done as above. This changes the treatment (scene 1 no longer opens on black, and the working title is not the cover), so the film lead must accept it in treatment v1.1 |
| Deferred 2, mark and end card | Done as above (end card since replaced, see v0.3.2), from the art director's figures; units confirmed by the art director on 30 Nov (the y 933 figure is a ceiling, and the stack ends near y 750 at 720) |

## Revision v0.3.2, 30 Nov 2026: scene 8 matches the build
| Point | Answer |
|---|---|
| End card: payoff layout stands as the end card (film lead, 30 Nov) | Done in "Cover and end card"; the template is not used on this film. The art director's view is not recorded here |
| Pill placement | The player's label sits at 0.755 of the height, about 18 px below the caption box (film lead, v0.4); this meets the 16 px gap asked for in round 3 |

## Revision v0.3.3, 30 Nov 2026: the art director's conditions on scene 8
| Point | Answer |
|---|---|
| Art director agreed 30 Nov, conditions 1 to 7, scene 8 replaces the end-card template for this film | Recorded in "Cover and end card"; supersedes v0.3.2's "not recorded" note |
| Condition 4: one source line on the card | Recorded as open: v0.3 has the source in the credits only. To check on the v0.4 end card, with condition 2 (bottom fifth clear, all content above y 1024) |
| End title "Yours to keep." | Recorded; the layout is unchanged |

## Objects (v0.4): the film's object kit
The shared drawing module (sc-kit) follows these rules, passed to the kit-smith by the film lead on 30 Nov as binding.
- **Sizes.** All text on an object is 24 px or more at 720 wide: tab label, key-card file name and fingerprint, commit chip, address bar, page title. Sheet file names are either 24 px or more (front sheet only) or drawn as texture lines with no text. Agent-light names 26 to 28 px.
- **Keys.** The fingerprint on a key card is the first 16 hex characters only, never more, never any private part. The identicon is drawn in mint from the fingerprint. Teal never colours a cl-1 key.
- **Colour meaning.** Mint is for signed things only. Teal is account B only. One amber per frame (Dinis's ring or key, or the headline word, not both).
- **Film frame.** A credit line of 24 px or more in secondary text (for example "frame from AgileCell__Video__SSC-Folk-Heritage").
- **History lines.** 3 px lines with 1 px gaps (2 px lines alias and shimmer at 720); group them if the count is large, with the count labelled.
- **Folder.** Not a stock silhouette: irregular layer offsets (the back panel 6 to 10 px wider than the middle, sheets rotated about -2 to +1.5 degrees at different heights), a tab with a 45 degree shoulder, not centred. At least 320 px wide when it is the subject. A 2 px white outline at about 85% stays the dominant edge, with a 1 px inner highlight on the top edges and grain under 4% opacity.
  - Signed repository: a mint seal (a 28 to 32 px circle with a check) on the tab corner, as well as the thin mint seam, so it reads at tile size.
  - Copy: the same sheets with the same file names (a copy carries the files), outline white at about 60%, dashed along the tab only, a dotted trail to the original, and its own history lines with the same count.
  - A repository with no home yet: dashed outline throughout, labelled "no home repository yet" at 24 px or more.

## Revision v0.4, 30 Nov 2026
| Point | Answer |
|---|---|
| Depth and light on objects only, never text; one light direction | Recorded under Colour; agreed by the art director 30 Nov (relayed by the film lead) |
| panel-light #1f3a6b, derived, objects only | Added to the token table with contrast figures |
| Kit rules (sizes, keys, colour meaning, film frame credit, history lines, folder) | Recorded under "Objects" |

## Revision v0.4.1, 30 Nov 2026
| Point | Answer |
|---|---|
| Add "paper" #e6ebf4 as a derived token (film lead's kit v0.3 caps the sheets at it) | Added to the token table with the contrast figures for text on it |
