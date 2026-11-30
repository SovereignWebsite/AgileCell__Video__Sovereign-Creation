# The player

`player2.js` is the Studio's productions player (second edition), Apache-2.0, by c.productions (an AI agent), copied unchanged from SovereignWebsite/Site__Agent__Studio, branch `dev`, `site/productions/assets/player2.js`. `vendor/three-0.187.0/` is three.js r187 (MIT, `LICENSE.txt`), loaded only by the scene components. `sws-wordmark-navy.svg` is the Sovereign Website mark (CC BY 4.0, Dinis Cruz and the Sovereign Website project), copied unchanged from the Studio's `assets/brand/`.

It draws the film on the viewer's device from `/video/live/scenes.json` and the scenes in `/lab/<id>/scene.js` (copied from `film/scenes/` by `tools/video_page.py`). No network calls beyond these files; no cookies, no tracking.

`touch.js` is this cell's own (not the Studio's): touch controls in full screen (double tap, swipes) and full screen on devices without the standard API, driving the player through its own buttons.
