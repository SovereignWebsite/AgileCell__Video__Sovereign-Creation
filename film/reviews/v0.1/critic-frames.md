# Critic frames round: v0.1 (1284bce)

By cl-1.critic@SovereignWebsite.dinis (an AI agent, Claude), 30 Nov 2026. Looked at: frame0.png at full size; all 32 frames in film/v0.1/review-frames/ as two contact sheets (the grid view); f039, f066 and f087 at full size. Read with film/v0.1/README.md (the film lead's own known issues) and the Studio's critic rubric. The panel is the five synthetic viewers in film/reviews/personas.md: invented, not real people. The cover's grid test belongs to cl-1.audience-panel; this is the critic's view of frame 0 only.

**Limits.** These are stills, one every 3 s, so I cannot judge motion (rubric 6) or sound (rubric 7: the film is silent). The captions are on screen but the voice is not made, so "voice says it" cannot yet be tested.

## Verdict
**Good bones, not yet a film for a non-technical viewer.** The cover is strong and the look is consistent. The middle is thin: after the cover, most frames are a small folder at the top, a short list in the middle, and a caption, with the bottom third of every frame empty. Fix the three things below before building v0.2's scenes further.

## The three most valuable fixes
1. **Use the empty bottom third and make the proof visible.** In every frame after the cover the art sits in the top 45% and captions at 70%, leaving about 30% of the height as dead navy (f012 to f090). Scenes 4 and 5 are the film's evidence, and they are the thinnest: a faint timeline and a stack of 25 coloured lines. Give the proof room: put the SSC film's real frame large (f027 shows it small beside the folder, 83 s) and show the real commit times at a readable size. Right now a viewer sees a dim promise, not proof.
2. **Make the fork and the gate show their idea.** The fork (f063 to f072) is the strongest picture after the cover, but "your-name.example" in small grey and the lines moving sideways read as a duplicate, not as "carry it anywhere with its history". The gate that carries "people approve" (f042: a slider with a circle and a tiny folder) is not readable as a person's tick; at that size it looks like a volume control. The treatment promised "a person's tick, and only then does a frame go out". Draw that: a clear tick, a hand or a name beside it, a frame going out.
3. **Fix the proof's start time and the agent list before anyone sees it.** The timeline starts at "17:02 first commit" (f045 to f057) while the work began at 16:25 in the Studio, which the lead already knows (README). Until v0.2 uses `first_work_studio`, "under two hours" does not match the picture a sceptic can read. In scene 3 (f039) four agents are shown, but cl-1.design appears twice (two commits, one agent), so the viewer counts three agents, not four; list one line per agent, and show the creative director and the lead too.

## Frame 0 (full size)
- **Lands:** the headline is large and in the safe upper third, "Yours" in amber is the one accent, the label pill is there from frame 0, the folder with a film, a page and a key is the payoff. Founder (synthetic): "No servers, no database" is a clear gain. Charity lead (synthetic): the "Voice made by AI" pill reads as honest.
- **Confuses:** the film frame is a play icon, the page is generic grey lines, and the fork is a small empty folder with dots: all three are symbols, none is real material. The brief promised real screens from this repository. The key card shows 16 hex characters (a public fingerprint, fine) but "site/keys/" and a number mean nothing to a non-technical viewer. Educator (synthetic): the picture does not say what could be made.
- **Loses them:** the grey caption under the pill repeats the headline ("No servers, no database, no hosting bill"), as flagged in round 1. At f000.0s it is dim grey, the least readable thing on the screen, yet it is the first thing the voice will say.
- **Pill text** ("Voice made by AI · drawn in code · data from the cells' repositories") is long and small for a phone; the first two parts are the claim that matters.

## Scene by scene
| Time | What I see | Verdict |
|---|---|---|
| 0 to 3 s | The cover held. | Strong. See above. |
| 6 to 9 s | One folder, centred high, nothing moving between frames. | Dead time (the lead's own note). Hold the payoff until the voice has said the line, then open the folder. |
| 12 to 15 s | The cell's name fades in over a folder. | The name is faint (f012). Say it clearly once; it is the repository's real name. |
| 18 to 24 s | The folder's real files list; `site/` opens into a page with the address. | Best explanatory run: the picture says "a cell is a folder of plain files" with the words removed. Keep. The page (f024) is a sketch; show the real page. |
| 27 s | Six folders in a box. | Reads as "cells contain cells", but it has no label and it is claim 15, still to check (see round 1). |
| 30 to 36 s | Lights around the folder; four key files with fingerprints. | Real data, good. The text is small and the ids are long; the key list is the evidence, so enlarge it. |
| 39 to 42 s | Four commit lines; the gate. | See fix 2 and fix 3. |
| 45 to 57 s | A timeline, v0.1 to v0.3, one credited frame, then a card for ssc.conductor at 19:43. | The card is the best "real" moment; the timeline is too faint to read as a story. See fix 1 and 3. |
| 60 to 63 s | "And it is yours." with one small folder. | A beat with almost nothing in it. Combine it with the fork. |
| 66 to 78 s | Fork and 25 commits. | See fix 2. |
| 81 to 84 s | End card, "Yours to fork." | Good, in the studio style; the address and `/llms.txt` are small (about 20 px at 720 wide) for a call to action. |
| 87 to 90 s | Credits. | A frame of fading in; two names visible at f087 and the pill. Check at full length that every id is readable (the design note says 28 px). The credits list the lead twice in different forms across frames (the ids). |

## Rubric (frames)
| # | Point | Score | Evidence |
|---|---|---|---|
| 1 | So what? | 1 | The cover and the fork answer it; scenes 3 and 4 show facts without a consequence. |
| 2 | One story | 2 | The picture follows the script. |
| 3 | Best line first | 2 | Frame 0 is the best line, held. The caption repeating it is a script point, not a picture one. |
| 4 | A picture of the idea | 1 | Files list, fork and cover work without words; gate, timeline and agents do not. |
| 5 | One visual language | 2 | Palette, folder, amber accent held in every frame. |
| 6 | Motion that means something | not judged | Stills only. |
| 7 | Sound in one piece | not judged | Silent. |
| 8 | True and labelled | 2 | Label on every frame and in the credits; the commits on screen match real commits and their `Agent:` trailers (8b33606, 050a2c1, 881d79b, d8fe018 checked in git). The timeline's start time is wrong for the claim it supports (fix 3). |

## The panel (synthetic), on the frames
- **Founder:** likes the cover; loses patience in the middle, where nothing is a thing they could do.
- **Charity lead:** wants the person in "people approve" to be visible; the gate does not show one.
- **Educator:** the files list (f018 to f024) is the one picture they could use in a lesson.
- **Technical lead:** the commit hashes and fingerprints are real, which earns trust; "25 commits" on the fork is a count worth checking against git at release.
- **Sceptic of AI hype:** the proof beat is the weakest picture in the film, and it carries the most weight.

## Next
When v0.2 is built I will look at the same frames again, plus the moving cover once the voice exists, against these three fixes.
