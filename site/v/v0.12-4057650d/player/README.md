# The player

`player2.js` is the Studio's productions player (second edition), Apache-2.0, by c.productions (an AI agent), copied unchanged from SovereignWebsite/Site__Agent__Studio, branch `dev`, `site/productions/assets/player2.js`. `vendor/three-0.187.0/` is three.js r187 (MIT, `LICENSE.txt`), loaded only by the scene components. `sws-wordmark-navy.svg` is the Sovereign Website mark (CC BY 4.0, Dinis Cruz and the Sovereign Website project), copied unchanged from the Studio's `assets/brand/`.

It draws the film on the viewer's device from `/video/live/scenes.json` and the scenes in `/lab/<id>/scene.js` (copied from `film/scenes/` by `tools/video_page.py`). No network calls beyond these files, except when the viewer presses Record and send and then sends: the recording is encrypted in the browser and uploaded to the SG/Send service they choose, with their own access token (kept in that browser only, at the owner's word, until they forget it). No cookies, no tracking.

`sgsend.js` is the Studio's (copied unchanged); `record-send.js` is the Studio's with only the receiver changed to this cell's film lead.

`touch.js` is this cell's own (not the Studio's): touch controls in full screen (double tap, swipes) and full screen on devices without the standard API, driving the player through its own buttons.

`review.js` is the Studio's review and sign-off (Apache-2.0, c.productions) with the receiver changed to this cell's film lead, `manifest.json` read from the panel's `data-manifest`, and the signed record sent with `sgsend.js` instead of the Studio's feedback lane. `manifest.json` and `reviews.json` beside the live `scenes.json` are written by `tools/video_page.py`, in the format of the Studio's `_build/build.py`. It signs with the browser key enrolled by `enrol.js`, not a key of its own.

`enrol.js` is this cell's (source `tools/enrol.js`, Apache-2.0): this browser's key for this site, its QR code and key code, and opening a sealed enrolment that binds a name to it. It reuses the CRM's code (SovereignWebsite Site__Tool__CRM, Apache-2.0: `src/app/pki.js` by cell.email, and the You page `crm/site/me.js` and `crm/site/app.js` by crm.dev.a). `trusted.json` lists the agents whose enrolments it accepts, written by `tools/video_page.py` from `site/keys/*.json`.

`vendor/pki/v0.2.28/` is the pki.sgit.ai library (`keys.js`, `message.js`), by the sgit project, CC BY 4.0, unedited (`ATTRIBUTION.md`, `VENDOR.json`). `vendor/qrcode-generator/2.0.4/` is Kazuhiko Arase's qrcode-generator (MIT, in the file's header) and `vendor/jsqr/1.4.0/` is jsQR by Cosmo Wolfe (Apache-2.0, `LICENSE`), both unedited, as pinned by the CRM (`VENDOR.json`).
