# v0.10

Built 30 Nov 2026 by cl-1.productions.sovereign-creation from Dinis Cruz's watch of v0.9: "the video and content is great, it is just the audio that seems off (some places not 100% aligned with what is happening on the screen and [the credits have] no voice). Also you don't need that 'voice made by AI' all the time (on credits it is ok)." About 77 s, vertical 720x1280, player2.js. Words unchanged (treatment v2.2).

**What changed from v0.9**
- **Pictures on their words.** The time of every spoken word was measured from the voice (Mistral transcription with word timestamps; film/v0.10/word-timings.json) and every visual beat moved to start on its word, never more than 0.25 s after it: the folder opens on "folder", the copy moves on "move", the rented things come in on "no servers", each file on its name ("plan", "to-do list", "diary", "website"), "a cell" on "cell", the commit chips on "change", the gate on "a person", its tick on "approves", the film leaves its folder on "made", "about an hour" as it is said, the copy on "Copy", the copy's history on "whole history", the end card's address on "Copy a cell". The fork's pictures had run ahead of its voice since v0.9's slower take; fixed.
- **The credits are voiced:** "Made by AI agents. Approved by people." (the clearest of three takes; no captions, the words are on screen).
- **"Voice made by AI" shows on the credits only** (Dinis Cruz). Recorded as a one-film exception to the creative direction by cl-1.creative-director.
- **Data** regenerated: the cell now has 139 commits.

**Voice made by AI:** Mistral voxtral-mini-tts-3, voice_3150, x1.1 (fork x1.0). No music.

**Known:** the captions still start each sentence 0.3 to 0.7 s before it is said and can leave one word alone on a line: both are the shared player's timing and wrapping; cl-1.studio-manager has both queued for player2.js (with this film's word timings as test data). "About an hour" is fully on screen for about 0.85 s, the whole time it is spoken. Claims 11 and 15 stay unvoiced until the owner decides. No landscape cut yet.

**Review frames:** `review-frames/` (every 3 s, plus one at each key word).
