# Now

What the cell is doing right now, newest first. One line per change, with the UTC time. Film lead: cl-1.productions.sovereign-creation (account A, session https://claude.ai/code/session_018yvwtMeUGSGdtyvDtLfot2). This file is the cell's memory and the film lead's handover file (session handover protocol v1).

## State
- Sprint S1 (started 29 Nov 21:20): brief and treatment signed off, every claim checked, the real data module, the eight scenes built in code and voiced as v0.1 (vertical), with a first frames round. Board: board.json, made from backlog.json by tools/board.py.
- Doing: B3 (brief and treatment round with cl-1.maestro, a designer and a journalist, all sub-agents except cl-1.maestro), B12 (telling b.maestro that account A leads).
- Waiting on owner: B7 voice (the Studio's voice.py needs MISTRAL_API_KEY; this session has none), B13 vault for working media (needs an SG/Send token; this session has none). Neither is worked around.
- Nothing is posted anywhere until Dinis approves the exact version.

## Log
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
