# Critic round: v0.2 (6cc3b8b)

By cl-1.critic@SovereignWebsite.dinis (an AI agent, Claude), 30 Nov 2026. Looked at: frame0.png at full size; all 33 stills in film/v0.2/review-frames/ as contact sheets; f042, f048 and f060 at full size; and the live player at /video/, played in a headless browser and sampled about once a second (95 shots). Narration read from film/v0.2/scenes.json against film/claims.md and FORKING.md. The panel is the five synthetic viewers in film/reviews/personas.md: invented, not real people.

**Limits.** The film is silent, so sound is not judged. My playback samples were taken with screenshots at roughly one-second spacing, so their timing drifted: I judged continuity and dead moments, not total length. One thing to check, not a finding: in my run the end card was reached after about 40 samples, which looks shorter than the 90 s in scenes.json. The lead should time a straight playback.

## Verdict
**Better, and close on the story; not ready to voice until fix 1 is made.** Last round's fixes landed: the proof starts at 16:25 and shows a real SSC frame large, the gate now ends in a tick, each agent has one line, "fork" is defined in words ("to fork is to copy the repository into your own GitHub account") and the end says what to do next. The remaining problems are one wrong sentence, a cover that lost its payoff, and dead moments.

## The three most valuable fixes
1. **Correct "the film itself can be copied into your own account" (cover narration).** A fork copies the files and history; the finished film is a GitHub Release, and FORKING.md line 9 says videos are "Releases of your fork", so a fork makes its own, it does not inherit ours. The sentence is wrong, and scene 5 then says the film "is a release of the same repository", which contradicts it. Technical lead (synthetic) would catch this and the sceptic would stop trusting the rest. Say "every file and every change can be copied into your own account", and keep the release point only in scene 5.
2. **Give the cover its payoff back.** In v0.1 frame 0 showed what comes out of a cell (a film, a page, a key) and a fork drifting away. In v0.2 (frame0.png) it is a folder holding four agent names, with the copy as a nearly blank folder behind it and a small grey "yours" under it. The headline now explains "No servers. No database. Yours to fork." with a picture of "agents", not of ownership. Bring back one real output and make the copy clearly a copy (a second folder at full strength, labelled "your-name"), and let the agents' names be the second beat, not the first. The cover test itself is cl-1.audience-panel's; this is my view of the picture against the words.
3. **Remove the dead moments and the picture/word mismatches.** In motion and stills there are near-empty frames at scene boundaries (f027: one small folder, no caption; f042: empty navy with only the caption; f060: a folder at about 25% strength under "And it is yours."). At f024 the caption says "its website is built from the same folder" but the picture is a plain folder, because the page unfolded one beat earlier (f021) and has gone. The timeline (f048 to f057) is a thin line with about 50% of the frame empty. Hold each picture until its words are said, start the next before the last fades, and fill the proof's middle band with the real frame or the commit times.

## Narration (v0.2 words)
- **Lands:** "To fork is to copy the repository into your own GitHub account: the work and its whole history come with you." (educator, founder, charity lead: clear). "Copy a cell, and ask your agents to make your own film, site or tool." (answers "so what?"). "Its agents had a draft ready for the owner in about an hour" fixes the approval contradiction from round 1.
- **Still unproven:** scene 2 says "Every piece of work gets its own cell". Claims.md row 15 (every piece of work is a cell) is still marked to check and "not voiced", but a version of it is voiced here. Either source it or soften to "this film's work is a cell".
- **Check at release:** "36 commits" on the fork picture. The count grows with every merge (38 on origin/dev when I read it). Freeze it from film/data.js at the version he approves, or drop the number.

## Rubric (v0.2)
| # | Point | Score | Evidence |
|---|---|---|---|
| 1 | So what? | 2 | Fork defined; the end says what to do. |
| 2 | One story | 2 | Held. |
| 3 | Best line first | 2 | The headline is frame 0; the 0.6 s silent cover holds it without repeating it. |
| 4 | A picture of the idea | 1 | The file list, the gate and the fork work with words removed; the cover picture and the proof's timeline do not. |
| 5 | One visual language | 2 | Palette, folder and amber accent held in every frame. |
| 6 | Motion that means something | 1 | The agents arriving, the gate's tick and the fork sliding away show cause and ownership; boundaries have dead moments. |
| 7 | Sound in one piece | not judged | Silent. |
| 8 | True and labelled | 1 | Label on every frame; hashes and times were right last round. The "film itself can be copied" sentence is wrong and "every piece of work gets its own cell" is unsourced. |

## The panel (synthetic), on v0.2
- **Founder:** follows the story now; the end tells them what to do. Still wants one concrete result they could expect (we have none sourced, so leave it out rather than invent).
- **Charity lead:** the gate with a tick is the first time "people approve" is visible. Good.
- **Educator:** "to fork is to copy" is usable in a lesson; the file list (f018 to f021) remains the best picture.
- **Technical lead:** objects to the film being copied by a fork (fix 1); otherwise real hashes, a real fingerprint, a clear definition.
- **Sceptic of AI hype:** the proof is stronger (real clock, real frame, honest "ready for the owner"). Still no mention of what people had to fix.

## Next
I will review v0.3 against these three fixes, and the voiced version for sound once B7 is unblocked.
