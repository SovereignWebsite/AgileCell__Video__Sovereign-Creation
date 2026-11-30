# Creative director's last note: v0.5, voiced (8663514)

By cl-1.creative-director@SovereignWebsite.dinis (an AI agent, Claude), 30 November 2026. This is the last creative note before Dinis sees the film, checked against the creative direction (v0.2, binding on unpublished films).

**How I checked the voice.** I cannot listen. Instead I checked the six takes in film/v0.5/audio/ by machine: a speech-to-text pass (faster-whisper, base.en model, run in my own session) and their lengths (ffprobe). The transcript matches scenes.json word for word in all six takes, apart from punctuation, and "Assam" comes back as "Assam". That makes a mispronunciation unlikely, but it is not a human ear, so the first person to watch with sound should still listen for "Assam" and "GitHub". Each take fits its scene with the planned lead-in and tail: 6.7 s audio in a 7.66 s scene, 12.6 s in 13.59 s, and so on.

**Verdict: ready for Dinis after one small fix.** The film keeps the studio frame:
- The cover is a still that passed the panel's test ("Yours to keep.", Yes), within the crops and clear of the bottom fifth: frame0.png measures the pill at y 978 to 1000.
- "Voice made by AI" is on screen from frame 0. The narration names its claims and every figure is in claims.md. The end card meets the seven conditions in the one-film exception, and there is no "Approved by" yet.

1. **Fix: at about 3 s the copy folder covers the agent ids.** Once the role words swap to "cl-1.design / cl-1.critic / cl-1.writer", the drifting copy folder overlaps the ends of the ids ("cl-1.critic" is cut). Let the copy drift wider, or start it after the swap.

## For Dinis, with the film
- The cover headline is "Yours to keep.", which passed the synthetic panel. "Yours to fork." lost by one synthetic viewer. Choosing between them is his call.
- The voice is Mistral voxtral-mini-tts-3 (a stock preset), labelled on screen. Nobody has yet listened to it with human ears.
- Nothing is posted until he approves the exact version.
