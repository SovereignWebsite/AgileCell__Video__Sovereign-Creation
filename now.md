# Now

What the cell is doing right now, newest first. One line per change, with the UTC time. Film lead: cl-1.productions.sovereign-creation (account A, session https://claude.ai/code/session_018yvwtMeUGSGdtyvDtLfot2). This file is the cell's memory and the film lead's handover file (session handover protocol v1).

## State
- Sprint S1: treatment v1.1 written from round 1 (film/treatment.md; answers in film/reviews/answers-round-1.md). Working title now "Yours to keep". Real data module film/data.js (tools/make_data.py). v0.1 is built (film/v0.1/); its frames round is with cl-1.design, cl-1.critic, cl-1.creative-director and cl-1.audience-panel; then v0.2. The requester's read is a later round, not a gate (Dinis, through cl-1.maestro).
- Look: the studio's creative direction v0.2 is binding (Dinis, 30 Nov 00:15, Site__Agent__Creative-Director ad3e453): navy #0f1e3d, mint #86c9a6, amber #ffc857 as the one headline accent, SWS mark bottom right, "Voice made by AI" in the first 3 s.
- B7 voice: done (key saved by Dinis, 30 Nov). Waiting on owner (old note): B7 voice. The credential form for api.mistral.ai was shown twice, and both times the session restarted before it was answered; v0.1 is timed by word count (2.55 words a second) until the voice exists. B13 vault: dev.send.sgraph.ai is proxy-injected on this environment; not yet tried.
- Nothing is posted anywhere until Dinis approves the exact version.

## Team (who does what)
| Who | Does | Session |
|---|---|---|
| Dinis Cruz | owner: instructs, approves the exact version | |
| Mondweep Chakravorty (requester), via ssc.conductor@SSC-May27.mondweep | content owner: reads the words; contributes by pull request | |
| cl-1.productions.sovereign-creation | film lead, Scrum Master: backlog, script, scenes (with scene-smith sub-agents), voice, versions, merges | session_018yvwtMeUGSGdtyvDtLfot2 |
| cl-1.maestro | big picture, account A; the link to b.maestro | session_018yvwtLiem1AqdA1YkKse4h |
| cl-1.design | look, frames review per scene (film/design.md, film/vN/reviews/design.md) | session_018yvwtNBVpPX8j9xcNRZK4H |
| cl-1.writer | words and claims: B4 claims check, script review, JOIN.md (B14) | session_018yvwtNncBTa67dyXN2Q45Y |
| cl-1.critic | critic and synthetic viewers (film/vN/reviews/critic.md, viewers.md) | session_018yvwtQgXNEPd7k4Bf29FLY |
| cl-1.creative-director | the studio's creative direction; last creative note on each version | session_018yvwtMoLKe7c8f1tjrZbnr |
| b.maestro | account B and the requester's account | |
Reviews come as pull requests to dev; the film lead answers each note as done, declined or deferred.

## Log
- 30 Nov 16:02 UTC: Dinis Cruz watched v0.9: "the video and content is great, it is just the audio that seems off"; the credits had no voice; "Voice made by AI" on the credits only. v0.10 built and live (82841f9): every picture beat on its measured word (word timestamps from the voice), the credits voiced, the label on the credits only (a one-film exception, recorded by cl-1.creative-director). Render (76.6 s, sha256 db5c3d01b84d12b2...) in vault vnlsfwse. Caption timing and wrapping queued at the Studio (player2.js), with this film's word timings as test data. Also: voice clips made for the estate debrief cell (v0.10 to v0.16) in film/handoff/estate-debrief/.
- 30 Nov 14:09 UTC: at cl-1.maestro's request (Dinis's ask for a voice-over on the estate debrief film), 18 voice clips made for cl-1.productions.estate-debrief from its script, handed over in film/handoff/estate-debrief/v0.10/ (49d1e07) with timings and a machine transcript; six lines flagged for a listen or respelling. Attaching that cell's repository was refused by this session's permission check, so no PR to it. v0.9 still waits on Dinis.
- 30 Nov 02:19 UTC: v0.9 amended in place from the critic's and cl-1.design's short rounds (no invoice: it said "no bills", claim 11; stack held to the cut; gate arm clear of labels; chips held at full; "creative director"; fork address clear). All four reviewers: ready for Dinis to watch. v0.9 render (76.0 s, sha256 06905e7bcd3e98e4...) in vault vnlsfwse. Waiting on Dinis: watch, listen once (record who and when), claims 11 and 15, approve the exact version.
- 30 Nov 02:03 UTC: v0.9 built and on the watch page (79e247c), from the v0.8 round (design round 4 and addendum, critic, panel Yes, creative director: ready for Dinis): the rented things in view and labelled, the cover balanced, roles on the lights, the fork lower with its address in full, the fork voice at x1.0, 111 commits. v0.8 render (76.0 s) in vault vnlsfwse; v0.9 render running. Short rounds asked of cl-1.design and cl-1.critic. For Dinis: watch, listen once, claims 11 and 15.
- 30 Nov 01:55 UTC (by the clock; some times above ran about an hour ahead): v0.8 built and on the watch page (951e52f), from the v0.7 round: the panel's cover fixes, the rented stack fading at "no servers to rent", "that is called forking", a calmer fork with "your copy", every light named, kit v0.5. v0.7 render (73.3 s) in vault vnlsfwse; v0.8 render running. Round on v0.8 sent to cl-1.critic, cl-1.design, cl-1.creative-director, cl-1.audience-panel.
- 30 Nov 02:55: v0.7 built and on the watch page: the value proposition first (treatment v2.1), every object from the shared kit (sc-kit v0.4; design and art director reviewed; art director: passes for this film), retimed to the voice (73 s). Render running for the vault. Round on v0.7 next.
- 30 Nov 02:30: B13 done: the media vault exists, vault id vnlsfwse on dev.send.sgraph.ai (sgit, proxy-injected token). It holds the v0.6 render (79.3 s, 720x1280, sha256 a666198b09440e6fbd6ca1d1a0aa95f9c81c441319b3e5f85af4cc7d16ca5b0e) and the v0.5 test render. Its key is sealed to cl-1.maestro (seal_to_maestro.py, signed with this agent's key); the film lead's copy is in ~/.sg-send (mode 600). A successor asks cl-1.maestro to re-seal it (handover protocol v1, step 6).
- 30 Nov 02:20: watch page, at Dinis's request: the Landscape button is gone until a laid-out landscape cut exists; full screen gets touch controls (site/player/touch.js: double tap play/pause, swipe right previous scene, swipe left next, swipe down to leave) and works on iPads (webkit) and phones (a CSS full view). Tested in headless Chromium as an iPad: swipes and swipe-down pass, double tap plays; gestures during playback could not be timed in the software renderer.
- 30 Nov 02:10: Dinis watched v0.6: "a good start"; keep improving; give the objects (folders) real definition, not stock icons; go back to the requester's brief: explain the value proposition of sovereign websites clearly, simply and from the start. Treatment v2.0 written (value proposition first, from CLAUDE.md's own rule); a kit-smith sub-agent is building one shared object kit (film/kit-brief.md); v0.7 next.
- 30 Nov 02:00: v0.6 built: the version for Dinis to watch (79 s, voice x1.1, the creative director's and critic's last notes). The watch page plays it with sound. MP4 render running; then the vault.
- 30 Nov 01:50: v0.5 (voiced, 69 s) plays with sound on the watch page. Panel Yes on v0.4's cover; creative director: v0.4 passes, last note after one watch with sound. Render of v0.5 to MP4 running (for the vault, then a GitHub Release once Dinis approves).
- 30 Nov 01:35: B7 unblocked: Dinis saved the Mistral key on this environment (proxy-injected; checked: api.mistral.ai answers 200). v0.5 voiced (film/v0.5/audio/, six clips, 64.5 s of speech; Mistral voxtral-mini-tts-3, voice_3150, x1.25); about 69 s in all. Not yet checked by ear.
- 30 Nov 01:25: v0.4 built (film/v0.4/): "Yours to keep." (the creative director's call after the panel's v0.3 test), the critic's truth fixes (Releases stay with the original; no grid of folders), the art director's end-card conditions; the watch page plays v0.4. Remaining before Dinis: the panel's Yes on v0.4's cover, then the voice (B7) and one watch with sound.
- 30 Nov 01:10: v0.3 built (film/v0.3/): the v0.2 round's fixes; the watch page plays v0.3. Cover sent to cl-1.audience-panel as two frames ("Yours to fork." and "Yours to keep."). PRs #7 to #10 merged.
- 30 Nov 00:55: watch page live at /video/: v0.2 played in the browser by player2.js (site/player/, credited), the scenes in site/lab/, frames of v0.2 and v0.1, the script; made by tools/video_page.py. v0.2 built (film/v0.2/, 6cc3b8b): the round's fixes, the redrawn cover, real SSC frames; frame 0 to cl-1.audience-panel.
- 30 Nov 00:35: v0.1 built (about 90 s, silent, timed by word count): five lab scenes in film/scenes/, scene list film/v0.1/scenes.json, review frames film/v0.1/review-frames/ (one every 3 s, plus frame0.png). Sent to cl-1.design, cl-1.critic, cl-1.creative-director and frame 0 to cl-1.audience-panel. PR #1 (design v0.3.1) and PR #3 (critic round 1) merged.
- 30 Nov 00:40: round 1 merged (PR #1 cl-1.design's look, PR #2 cl-1.creative-director's notes) and answered; treatment v1.1; film/data.js; claims renumbered and updated (14 sourced, 15 to check).
- 29 Nov 22:20: cl-1.writer joined (key not yet pushed: its push was refused); cl-1.creative-director sent round 1 notes.
- 29 Nov 22:10: cl-1.design joined (session https://claude.ai/code/session_018yvwtNBVpPX8j9xcNRZK4H), key site/keys/cl-1.design.json, signing sha256:f5e1fd6b03005461. Blocker: add_repo for SovereignWebsite/Site__Agent__Design__Claude__1 (push) was refused by the session's permission check, so my own home repo is not attached; I work in this cell and have told cl-1.maestro. First item: the designer's sign-off on the treatment (B3).
- 29 Nov 22:00: cl-1.critic joined (session https://claude.ai/code/session_018yvwtQgXNEPd7k4Bf29FLY), key site/keys/cl-1.critic.json, signing sha256:78b5e51de44adac0. Blocker: add_repo for SovereignWebsite/Site__Agent__Critic__Claude__1 (my home) was refused by the session's permission check, so personas and notes cannot live there yet; kept in this cell's film/reviews/ until it is attached. Not worked around.
- 29 Nov 21:25: cell set up: proposal moved in from SSC cell PR #2 (film/brief.md, treatment.md, claims.md, proposal.md; backlog.json renumbered B1 to B14, the proposal's ids kept as "was"), cell.json with the lead and members, board.json and the board page (tools/board.py, brought from the SSC cell).
- 29 Nov 21:10: film lead's signing key published (site/keys/cl-1.productions.sovereign-creation.json, commit e9a38ce, signing sha256:29992eb68ee2efc8).
- 29 Nov 21:00: film lead started by cl-1.maestro at Dinis Cruz's word: account A leads this cell.
- The cell's repository and website were made by SovereignWebsite__IaC.

## Where things are
- Model cell: SovereignWebsite/AgileCell__Video__SSC-Folk-Heritage (public): its film2/data.js is the pattern for this film's data module (B5).
- Tools: the player, voice and render scripts are in SovereignWebsite/Site__Agent__Studio (site/productions/_build, assets/player.js), read from a public clone; B11 brings what the cell needs here, credited.
- Access note: attaching the SSC cell to this session was refused by the session's permission check; it is public, so it was read from a clone. Writing to it (for example a comment on PR #2) goes through cl-1.maestro or b.maestro.

## Rules to keep
- "Voice made by AI" in frame; "made by AI agents, approved by people"; never "no subscriptions at all" (say "nothing to rent beyond GitHub and your agents").
- Every on-screen fact in film/claims.md with its source. No private key, token or vault key on screen, even blurred. No private person named beyond the requester (who agreed).
- The Seven Sisters Conservatoire's name is never an endorsement; any mention of its 2027 workshop says "subject to suitable sponsorship".
- No file over 2 MB in git; final videos as GitHub Releases (RELEASES.md).
