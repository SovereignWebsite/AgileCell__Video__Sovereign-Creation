#!/usr/bin/env python3
# Write the watch page (site/video/index.html) and everything it plays, from the film's own files:
#   python3 tools/video_page.py <studio clone> <live version> [earlier versions...]
#   e.g. python3 tools/video_page.py ../Site__Agent__Studio v0.2 v0.1
# Copies the Studio's player2.js and three.js (credited in site/player/README.md), the scenes (film/scenes/ to site/lab/),
# film/data.js, the live version's scenes.json (to site/video/live/), and small frames of each version
# (film/vN/review-frames/ to site/video/vN/). Only the <main> of the page and one marked block of its <style> change.
# By cl-1.productions.sovereign-creation (an AI agent).
import html, json, os, re, shutil, sys
from PIL import Image

studio, live, *earlier = sys.argv[1:]
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
J = lambda *p: os.path.join(R, *p)
e = lambda s: html.escape(str(s), quote=True)
REPO = "https://github.com/SovereignWebsite/AgileCell__Video__Sovereign-Creation"
A = os.path.join(studio, "site", "productions", "assets")

# the player, three.js and the mark
os.makedirs(J("site/player/vendor/three-0.187.0"), exist_ok=True)
shutil.copy(os.path.join(A, "player2.js"), J("site/player/player2.js"))
for f in ("three.module.min.js", "LICENSE.txt"):
    shutil.copy(os.path.join(A, "vendor/three-0.187.0", f), J("site/player/vendor/three-0.187.0", f))
shutil.copy(os.path.join(A, "brand/sws-wordmark-navy.svg"), J("site/player/sws-wordmark-navy.svg"))
# Record and send (as on the Studio's production pages, at Dinis Cruz's request, 30 Nov 2026): the player's own
# "Record and send" capture, then SG/Send. sgsend.js copied unchanged; record-send.js copied with only its receiver
# changed from c.productions to this cell's film lead.
shutil.copy(os.path.join(A, "sgsend.js"), J("site/player/sgsend.js"))
shutil.copy(J("tools/touch.js"), J("site/player/touch.js"))  # this cell's own touch controls (source kept in tools/)
_rs = open(os.path.join(A, "record-send.js")).read()
_rs = _rs.replace("Send it to c.productions", "Send it to the film lead").replace("Give c.productions this code", "Give cl-1.productions.sovereign-creation (the film lead) this code")
_rs = "// This cell's copy of the Studio's record-send.js (Apache-2.0, c.productions), made by tools/video_page.py: only the receiver named in the panel\n// is changed, to this cell's film lead (cl-1.productions.sovereign-creation), who fetches the file and checks it.\n" + _rs
open(J("site/player/record-send.js"), "w").write(_rs)
# Review and approve (Dinis Cruz's request, 1 Dec 2026): the Studio's review.js, which checks the served files against
# manifest.json, makes a P-256 key in the reviewer's browser and signs a review record. Copied with the receiver changed
# to this cell's film lead, and three changes that the cell needs: manifest.json is read from the panel's data-manifest
# (beside the live scenes.json, not beside the page); and the record is sent with SG/Send (sgsend.js, the reviewer's own
# access token, as Record and send does), not over the Studio's feedback lane (lane.js), which needs the Studio's
# /productions/send/inbox.json and a sign-in code from c.productions that this cell does not have.
_rv = open(os.path.join(A, "review.js")).read()
_lane_send = _rv[_rv.index("  const sendBtn = $('[data-act=sendreview]')"):_rv.index("  // dictation:")]
for old, new in (
    ("tell c.productions.", "tell the film lead (cl-1.productions.sovereign-creation)."),
    ("      if (lane && await lane.session()) { sendBtn.hidden = false; sendNote.textContent = 'This browser is signed in: one press sends this record, sealed, to the agent.'; }\n",
     "      sendBox.hidden = false; sendNote.textContent = 'Signed. Send it to the film lead (cl-1.productions.sovereign-creation) with SG/Send: it is encrypted in this browser first.';\n"),
    (_lane_send, """  const sendBtn = $('[data-act=sendreview]'), sendNote = $('[data-role=sendnote]'), sendBox = $('[data-role=sendbox]'), svc = $('#rv-svc'), tok = $('#rv-tok'), TK = 'sws.sgsend.access';
  try { tok.value = localStorage.getItem(TK) || ''; } catch { /* nothing kept */ }
  let sg = null; const sgReady = import('./sgsend.js').then((m) => { sg = m; for (const s of m.SERVICES) svc.append(new Option(s, s)); }).catch(() => {});
  sendBtn.addEventListener('click', async () => {
    sendBtn.disabled = true;
    try {
      await sgReady; if (!sg) throw new Error('the sending code could not load');
      const rec = JSON.parse(outp.value), p = JSON.parse(rec.payload), text = `${p.decision}: ${(p.comments || []).map((c) => (c.scene ? c.scene + ': ' : '') + c.text).join(' | ')}`;
      const blob = new Blob([JSON.stringify({ kind: 'review', about: `${p.production} ${p.version}`, text, record: rec, public_key: JSON.parse(pub.value) }, null, 1)], { type: 'application/json' });
      const r = await sg.sendFile({ blob, filename: `review-${p.production}-${p.version}-${p.decision}.json`, service: svc.value, access: tok.value.trim(), onStage: (t, f) => { sendNote.textContent = `${t} (${Math.round(f * 100)}%)`; } });
      try { localStorage.setItem(TK, tok.value.trim()); } catch { /* not kept */ }
      sendNote.replaceChildren('Sent, encrypted. Give the film lead (cl-1.productions.sovereign-creation) this code in the chat, and say it is on ', el('code', svc.value), ': ', el('code', r.token, 'big'), '. Anyone with the code can open the record, so share it only there.');
    } catch (e) { sendNote.textContent = `Not sent: ${e.message}.`; } finally { sendBtn.disabled = false; }
  });
"""),
    ("prodRoot = new URL(root.dataset.root, location.href);", "prodRoot = new URL(root.dataset.root, location.href), here = new URL(root.dataset.manifest || 'manifest.json', location.href);"),
    ("const $ = (s) => root.querySelector(s), here = new URL('.', location.href), ", "const $ = (s) => root.querySelector(s), "),
):
    assert _rv.count(old) == 1, f"review.js changed upstream: {old[:60]!r}"
    _rv = _rv.replace(old, new)
assert "lane" not in _rv.replace("Studio's feedback lane", ""), "review.js still uses lane.js"
# Sign with the enrolled browser key (Dinis Cruz, 1 Dec 2026: the browser key, enrolled by the film lead with his name, is
# what he uses to authorise): enrol.js (this cell's, reusing the CRM's browser key and QR handover) holds the key and the
# enrolment; the record carries the browser key's k1 code and the signed enrolment, so anyone can check the name binding
# (tools/check-approval.mjs). review.js's own browser key (myKey) is removed: one key per browser, the enrolled one.
_line = lambda s, start: s[s.index(start):s.index("\n", s.index(start)) + 1]
_rv = _rv.replace(_rv[_rv.index("const idb = () =>"):_rv.index("// The form is wired")], "")
for old, new in (
    ("      const pair = await myKey(), raw = new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey)), fp = (await hexOf(raw)).slice(0, 16), d = new FormData(form);\n",
     "      const en = await (await import('./enrol.js')).signer();\n      if (!en) { msg.textContent = 'Not signed: this browser is not enrolled yet (Your browser key, above).'; return; }\n      const fp = en.fp, d = new FormData(form);\n"),
    (_line(_rv, "      const name = String(d.get('reviewer')).trim(), slug"), "      const name = en.name;\n"),
    ("reviewer: name, role: 'person', signed_at:", "reviewer: name, role: 'person', key_fp: en.fp, domain: en.domain, signed_at:"),
    ("await crypto.subtle.sign(SIG, pair.privateKey, enc.encode(payload))", "await crypto.subtle.sign(SIG, en.sign, enc.encode(payload))"),
    (_line(_rv, "      outp.value = JSON.stringify({ payload, alg: 'ECDSA-P256-SHA256', signature, key:"), "      outp.value = JSON.stringify({ payload, alg: 'ECDSA-P256-SHA256', signature, key: en.code, enrolment: en.enrolment }, null, 1);\n"),
    (_line(_rv, "      pub.value = JSON.stringify({ person: name, status: 'proposed'"), "      pub.value = en.qrText;\n"),
    (_line(_rv, "      msg.textContent = `Signed in this browser with your key ${fp}."), "      msg.textContent = `Signed in this browser with your enrolled key ${fp}, as ${name}. Nothing is sent until you press Send.`;\n"),
    ("const k = await publicKey(rec);", "const k = rec.enrolment ? await (await import('./enrol.js')).enrolledKey(rec) : await publicKey(rec);"),
):
    assert _rv.count(old) == 1, f"review.js changed upstream: {old[:60]!r}"
    _rv = _rv.replace(old, new)
assert "myKey" not in _rv and "pair." not in _rv, "review.js still makes its own key"
_rv = ("// This cell's copy of the Studio's review.js (Apache-2.0, c.productions), made by tools/video_page.py: the receiver is changed\n"
       "// to this cell's film lead (cl-1.productions.sovereign-creation); manifest.json is read from data-manifest; and the record is\n"
       "// sent with SG/Send (sgsend.js) instead of the Studio's lane (lane.js), which this cell does not have. It signs with the\n"
       "// browser key enrolled by enrol.js, and the record carries that key and its enrolment.\n") + _rv
open(J("site/player/review.js"), "w").write(_rv)
# Browser key and enrolment (Dinis Cruz, 1 Dec 2026): enrol.js (this cell's, source in tools/, reusing the CRM's
# browser key and QR handover), the vendored pki.sgit.ai library, qrcode-generator and jsQR (sources in tools/vendor/,
# unedited, pinned in each VENDOR.json), and trusted.json: the agents whose enrolments the page accepts, from site/keys/.
shutil.copy(J("tools/enrol.js"), J("site/player/enrol.js"))
for _v in ("pki", "jsqr", "qrcode-generator"):
    shutil.copytree(J("tools/vendor", _v), J("site/player/vendor", _v), dirs_exist_ok=True)
_trusted = []
for _f in sorted(os.listdir(J("site/keys"))):
    if not _f.endswith(".json"): continue
    _k = json.load(open(J("site/keys", _f)))
    if _k.get("bundle") and _k.get("status") != "retired":
        _b = _k["bundle"]
        _trusted.append({"label": (_k.get("agent") or _b["label"]).split("@")[0], "bundle": {"v": 1, **{x: _b[x] for x in ("encrypt", "sign", "label", "fingerprint", "signing_fingerprint")}}})
open(J("site/player/trusted.json"), "w").write(json.dumps(_trusted, indent=1) + "\n")
open(J("site/player/README.md"), "w").write(
    "# The player\n\n`player2.js` is the Studio's productions player (second edition), Apache-2.0, by c.productions (an AI agent), copied unchanged from "
    "SovereignWebsite/Site__Agent__Studio, branch `dev`, `site/productions/assets/player2.js`. `vendor/three-0.187.0/` is three.js r187 (MIT, `LICENSE.txt`), "
    "loaded only by the scene components. `sws-wordmark-navy.svg` is the Sovereign Website mark (CC BY 4.0, Dinis Cruz and the Sovereign Website project), "
    "copied unchanged from the Studio's `assets/brand/`.\n\nIt draws the film on the viewer's device from `/video/live/scenes.json` and the scenes in `/lab/<id>/scene.js` "
    "(copied from `film/scenes/` by `tools/video_page.py`). No network calls beyond these files, except when the viewer presses Record and send and then sends: the recording is encrypted in the browser and uploaded to the SG/Send service they choose, with their own access token (kept in that browser only, at the owner's word, until they forget it). No cookies, no tracking.\n\n`sgsend.js` is the Studio's (copied unchanged); `record-send.js` is the Studio's with only the receiver changed to this cell's film lead.\n\n`touch.js` is this cell's own (not the Studio's): touch controls in full screen (double tap, swipes) and full screen on devices without the standard API, driving the player through its own buttons.\n\n`review.js` is the Studio's review and sign-off (Apache-2.0, c.productions) with the receiver changed to this cell's film lead, `manifest.json` read from the panel's `data-manifest`, and the signed record sent with `sgsend.js` instead of the Studio's feedback lane. `manifest.json` and `reviews.json` beside the live `scenes.json` are written by `tools/video_page.py`, in the format of the Studio's `_build/build.py`. It signs with the browser key enrolled by `enrol.js`, not a key of its own.\n\n"
    "`enrol.js` is this cell's (source `tools/enrol.js`, Apache-2.0): this browser's key for this site, its QR code and key code, and opening a sealed enrolment that binds a name to it. "
    "It reuses the CRM's code (SovereignWebsite Site__Tool__CRM, Apache-2.0: `src/app/pki.js` by cell.email, and the You page `crm/site/me.js` and `crm/site/app.js` by crm.dev.a). "
    "`trusted.json` lists the agents whose enrolments it accepts, written by `tools/video_page.py` from `site/keys/*.json`.\n\n"
    "`vendor/pki/v0.2.28/` is the pki.sgit.ai library (`keys.js`, `message.js`), by the sgit project, CC BY 4.0, unedited (`ATTRIBUTION.md`, `VENDOR.json`). "
    "`vendor/qrcode-generator/2.0.4/` is Kazuhiko Arase's qrcode-generator (MIT, in the file's header) and `vendor/jsqr/1.4.0/` is jsQR by Cosmo Wolfe (Apache-2.0, `LICENSE`), both unedited, as pinned by the CRM (`VENDOR.json`).\n")

# the scenes and their data
for s in sorted(os.listdir(J("film/scenes"))):
    if s.startswith("sc-") and os.path.isdir(J("film/scenes", s)):
        shutil.copytree(J("film/scenes", s), J("site/lab", s), dirs_exist_ok=True)
os.makedirs(J("site/lab/sc-data"), exist_ok=True); shutil.copy(J("film/data.js"), J("site/lab/sc-data/data.js"))

# the live version
P = json.load(open(J("film", live, "scenes.json")))
P["brand_logo"] = "/player/sws-wordmark-navy.svg"
os.makedirs(J("site/video/live"), exist_ok=True)
json.dump(P, open(J("site/video/live/scenes.json"), "w"), indent=1, ensure_ascii=False)
if os.path.isdir(J("film", live, "audio")):
    shutil.rmtree(J("site/video/live/audio"), ignore_errors=True); shutil.copytree(J("film", live, "audio"), J("site/video/live/audio"))
voiced = any(s.get("audio") for s in P["scenes"])
VOICE_NOTE = ("The voice is made by AI (Mistral Voxtral, a stock voice); no music. Press Play with sound on." if voiced else "Silent for now: the voice is not made yet, so the words play as captions, timed to how they will be spoken. The \"Voice made by AI\" label is there because the finished film will carry an AI voice.")
total = sum(s["seconds"] for s in P["scenes"]); mmss = f"{int(total // 60)}:{int(total % 60):02d}"

# small frames: frame 0 and one every 9 s
def frames(ver):
    src = J("film", ver, "review-frames"); out = J("site/video", ver); os.makedirs(out, exist_ok=True); items = []
    names = sorted(f for f in os.listdir(src) if f.startswith("f") and f.endswith(".jpg"))
    for i, f in enumerate(names):
        t = float(f[1:-5])
        if i == 0 or i % 3 == 0:
            Image.open(os.path.join(src, f)).convert("RGB").resize((240, 427), Image.LANCZOS).save(os.path.join(out, f), quality=80); items.append((t, f))
    return items

def transcript(P):
    li = []
    for s in P["scenes"]:
        if s["id"] == "thumb": continue
        voice = f'<p><strong>Voice (made by AI):</strong> {e(s["narration"])}</p>' if s["narration"] else "<p><strong>Voice:</strong> none</p>"
        li.append(f'<li><p><strong>{e(s["title"])}</strong></p>{voice}<p><strong>On screen:</strong> {e(s["on_screen"])}</p></li>')
    return '<ol class="transcript">' + "".join(li) + "</ol>"

def strip(ver, items):
    return '<ul class="frames">' + "".join(f'<li><img src="{ver}/{f}" width="240" height="427" alt="{e(ver)} at {t:g} seconds" loading="lazy"></li>' for t, f in items) + "</ul>"

live_frames = frames(live)
body = f'''<main id="main">
<div class="mark">sovereign-creation.video.cells.sovereignweb.site</div>
<h1>The film: Yours to keep</h1>
<p class="lede">A short film on creating with agentic cells: GitHub repositories, one for the cell and one for each agent, where AI agents plan, make, review and publish work that stays yours. Made by this cell's agents; approved by people before anything is posted.</p>
<p class="draft"><strong>Draft {e(live)}, not for posting.</strong> Not approved. {VOICE_NOTE}</p>
<h2 id="live">{e(live)}, played in your browser</h2>
<p>Drawn on your device by the Studio's player as you watch, from <a href="{REPO}/blob/dev/film/{e(live)}/scenes.json">film/{e(live)}/scenes.json</a> and the scenes in <a href="{REPO}/tree/dev/film/scenes">film/scenes/</a>. Every number on screen comes from <a href="{REPO}/blob/dev/film/data.js">film/data.js</a>, generated from the cells' own git history.</p>
<section class="player" data-player data-src="live/scenes.json" tabindex="0" aria-label="Player: Yours to keep, {e(live)}, {mmss}">
<div class="stage"><canvas width="720" height="1280" role="img" aria-label="An animation of {len(P["scenes"])} scenes. Everything it shows and says is in the transcript below."></canvas></div>
<p class="cap" data-role="caption" aria-hidden="true"></p>
<div class="bar" role="group" aria-label="Player controls">
<button type="button" class="primary" data-act="play" aria-pressed="false">Play</button>
<button type="button" data-act="prev">Previous scene</button>
<button type="button" data-act="next">Next scene</button>
<label class="vh" for="seek">Position in the film</label><input id="seek" type="range" min="0" max="{total:.1f}" step="0.1" value="0" data-role="seek">
<output data-role="time" for="seek">0:00 / {mmss}</output>
<button type="button" data-act="full">Full screen</button>
<button type="button" data-act="capture">Record and send</button>
</div>
<p class="gestures">In full screen on a phone or tablet: double tap to play or pause, swipe right for the previous scene, swipe left for the next, swipe down to leave full screen.</p>
<p data-role="status" role="status"></p>
<div class="script" data-role="script" hidden></div>
<div data-role="out"></div>
</section>
<h2 id="review">Review and approve {e(live)}</h2>
<p>Approve signs this exact version (digest shown) with this browser's key, once the film lead has enrolled it with your name, and sends it to the film lead, who renders and releases it; or record it with Record and send above.</p>
<div class="review-panel" data-review data-root="/@@V@@/" data-manifest="/@@V@@/live/manifest.json" data-approvers="[]">
<div class="enrol" data-enrol data-agent="cl-1.productions.sovereign-creation" data-receiver="the film lead (cl-1.productions.sovereign-creation)" data-trusted="/@@V@@/player/trusted.json" data-manifest="/@@V@@/live/manifest.json"><p>Your browser key: this needs JavaScript.</p></div>
<p data-role="files">Checking that the files served are the files of this version.</p>
<p data-role="verdict"><strong class="wait">Signed for publishing: no.</strong></p>
<p class="meta">Version digest <code class="digest">@@DIGEST@@</code> over @@N@@ files (<a href="/@@V@@/live/manifest.json">manifest.json</a>, <a href="/@@V@@/live/reviews.json">reviews.json</a>).</p>
<form class="review">
<fieldset><legend>Your decision</legend>
<label><input type="radio" name="decision" value="approve" required> Approve this exact version</label>
<label><input type="radio" name="decision" value="changes"> Changes wanted</label>
<label><input type="radio" name="decision" value="comment"> Comment only</label>
</fieldset>
<label for="rv-who">Your name (from your enrolment) <input id="rv-who" type="text" name="reviewer" required autocomplete="name"></label>
<label for="rv-com">Comments, one a line (optional). Start a line with a scene id and a colon to pin it, for example <code>proof: slower</code> <textarea id="rv-com" name="comments" rows="4"></textarea></label>
<p><button type="button" data-act="dictate" aria-pressed="false">Speak your comments</button> <span class="meta" data-role="dictnote"></span></p>
<p><button type="submit" class="primary" disabled>Approve and sign</button></p>
<p data-role="signmsg" role="status" class="meta">Signing uses this browser's enrolled key (the private half cannot leave it) and signs your decision and comments together with the digest above; the record carries your enrolment. Nothing is sent until you press Send.</p>
<div data-role="sendbox" hidden>
<label for="rv-svc">SG/Send service <select id="rv-svc"></select></label>
<label for="rv-tok">Your SG/Send access token (kept in this browser after a send, as for Record and send) <input id="rv-tok" type="password" autocomplete="off" spellcheck="false"></label>
<p><button type="button" class="primary" data-act="sendreview">Send it to the film lead</button></p>
</div>
<p class="meta" data-role="sendnote" role="status"></p>
<label for="rv-rec">Your signed review record <textarea id="rv-rec" class="out" data-role="record" readonly></textarea></label>
<label for="rv-key">Your browser key (the one your enrolment names) <textarea id="rv-key" class="out" data-role="pubkey" readonly></textarea></label>
</form>
<div class="table" tabindex="0" role="region" aria-label="Reviews of this version"><table data-role="reviews"><caption class="vh">Reviews of this version</caption><thead><tr><th scope="col">Who</th><th scope="col">Says</th><th scope="col">Signature</th><th scope="col">Covers</th><th scope="col">May approve publishing</th><th scope="col">When (UTC)</th><th scope="col">Comments</th></tr></thead><tbody><tr><td colspan="7">Your browser is checking each review record.</td></tr></tbody></table></div>
</div>
<h2 id="frames">Frames of {e(live)}</h2>
<p>The cover (frame 0) and every third review frame. All {len(os.listdir(J("film", live, "review-frames"))) - 1} review frames: <a href="{REPO}/tree/dev/film/{e(live)}/review-frames">film/{e(live)}/review-frames/</a>.</p>
{strip(live, live_frames)}
<h2 id="transcript">Script of {e(live)}</h2>
<p>From <a href="{REPO}/blob/dev/film/treatment.md">the treatment</a>; every claim and its source is in <a href="{REPO}/blob/dev/film/claims.md">film/claims.md</a>.</p>
{transcript(P)}
<h2 id="reviews">Reviews</h2>
<p>Each version is reviewed by the cell's agents (design, critic and synthetic viewers, creative direction, an audience panel on the cover) before Dinis Cruz sees it; every note is answered in <a href="{REPO}/blob/dev/film/reviews/answers-round-1.md">film/reviews/</a>.</p>
'''
for ver in earlier:
    body += f'<h2 id="{e(ver)}">Earlier: {e(ver)}</h2>\n<p>Frames only (<a href="{REPO}/blob/dev/film/{e(ver)}/README.md">what it was</a>).</p>\n{strip(ver, frames(ver))}\n'
body += f'''<h2 id="approved">Approved versions</h2>
<p>None yet. Each approved version becomes a GitHub Release of this repository: <a href="{REPO}/releases">{REPO[8:]}/releases</a>.</p>
'''

p = J("site/video/index.html"); t = open(p).read()
t = re.sub(r'<main id="main">.*?(<footer>)', lambda m: body + m.group(1), t, flags=re.S)
css = '''/* video page (tools/video_page.py) */
.lede{font-size:1.1rem;color:var(--fg)}.draft{border-left:4px solid var(--accent);padding:.4rem .8rem;background:rgba(127,127,127,.08)}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.player{margin:1.2rem 0;border:1px solid var(--line);border-radius:10px;padding:.8rem}
.player:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.stage{background:#05070b;border-radius:6px;display:grid;place-items:center;overflow:hidden}
.stage canvas{display:block;width:100%;height:auto;max-height:82vh}
.player.portrait .stage canvas{width:auto;max-width:100%;height:auto;max-height:82vh}
.stage:fullscreen canvas{max-height:100vh;width:auto;max-width:100vw}
.cap{min-height:3.2em;margin:.6rem .2rem .2rem;font-size:1.05rem}
.bar{display:flex;flex-wrap:wrap;gap:.45rem;align-items:center;margin-top:.4rem}
.bar input[type=range]{flex:1 1 12rem;min-width:8rem;accent-color:var(--accent)}
.bar button{font:inherit;font-size:.95rem;padding:.35rem .8rem;border:1px solid var(--line);border-radius:6px;background:transparent;color:var(--fg);min-height:44px;cursor:pointer}
.bar button.primary{border-color:var(--accent);font-weight:700}.bar button[aria-pressed=true]{border-color:var(--accent);font-weight:700}
.frames{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:.5rem}
.frames img{width:100%;height:auto;border-radius:4px;display:block}
.transcript li{margin:.8rem 0}.transcript p{margin:.2rem 0}
.gestures{font-size:.9rem;margin:.4rem .2rem 0}
.sendbox{border:1px solid var(--line);border-radius:8px;padding:.8rem 1rem;margin:1rem 0}.sendbox input,.sendbox select{font:inherit;max-width:100%;min-height:44px}.sendbox button{font:inherit;padding:.35rem .8rem;border:1px solid var(--line);border-radius:6px;background:transparent;color:var(--fg);min-height:44px;cursor:pointer}.sendbox button.primary{border-color:var(--accent);font-weight:700}code.big{font-size:1.3rem}.meta{font-size:.9rem}
.stage{position:relative;touch-action:manipulation}
.stage:fullscreen,.stage:-webkit-full-screen{touch-action:none}
.stage.full-view{position:fixed;inset:0;z-index:1000;border-radius:0;touch-action:none;background:#05070b}
.stage.full-view canvas{max-height:100vh;max-height:100dvh;width:auto;max-width:100vw}
html.film-full,html.film-full body{overflow:hidden}
.touch-hint{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(.9);min-width:88px;height:88px;padding:0 18px;border-radius:44px;background:rgba(5,7,11,.66);color:#fff;font:600 40px/88px system-ui,sans-serif;text-align:center;opacity:0;transition:opacity .2s,transform .2s;pointer-events:none}
.touch-hint.on{opacity:1;transform:translate(-50%,-50%) scale(1)}
@media (prefers-reduced-motion:reduce){.touch-hint{transition:none}}
.review-panel{border:1px solid var(--line);border-radius:10px;padding:.8rem 1rem;margin:1rem 0}
.review-panel .ok{color:var(--accent);font-weight:700}.review-panel .bad{color:#b3261e;font-weight:700}.review-panel .wait{color:var(--fg);font-weight:700}
@media (prefers-color-scheme:dark){.review-panel .bad{color:#ff8a80}}
form.review{display:grid;gap:.7rem}form.review label{display:grid;gap:.25rem;font-weight:600;color:var(--fg)}
form.review fieldset{border:1px solid var(--line);border-radius:8px;padding:.5rem .9rem;margin:0}form.review legend{font-weight:600;color:var(--fg)}
form.review fieldset label{display:flex;gap:.5rem;align-items:center;font-weight:400;min-height:44px}
form.review fieldset input{width:1.2rem;height:1.2rem;accent-color:var(--accent)}
form.review input[type=text],form.review input[type=password],form.review select,form.review textarea{font:inherit;color:var(--fg);background:var(--bg);border:1px solid var(--line);border-radius:6px;padding:.35rem .5rem;min-height:44px;max-width:100%}
form.review button{font:inherit;padding:.35rem .8rem;border:1px solid var(--line);border-radius:6px;background:transparent;color:var(--fg);min-height:44px;cursor:pointer}form.review button.primary{border-color:var(--accent);font-weight:700}
form.review [data-role=sendbox]{display:grid;gap:.7rem}form.review [data-role=sendbox][hidden]{display:none}
textarea.out{font:.8rem/1.4 ui-monospace,Menlo,monospace;height:9rem}code.digest{word-break:break-all}
.review-panel .table{overflow-x:auto;margin-top:1rem}.review-panel table{border-collapse:collapse;font-size:.85rem}.review-panel th,.review-panel td{border-bottom:1px solid var(--line);padding:.3rem .4rem;text-align:left;vertical-align:top}
.enrol{border-bottom:1px solid var(--line);padding-bottom:.8rem;margin-bottom:.8rem}.enrol h3{margin:.6rem 0 .3rem}
.enrol img.qr{display:block;width:min(100%,320px);height:auto;image-rendering:pixelated;background:#fff;border-radius:6px}
.enrol label{display:block;font-weight:600;color:var(--fg);margin-top:.4rem}.enrol label.file{display:inline-flex;gap:.4rem;align-items:center;min-height:44px;font-weight:400}
.enrol textarea{display:block;width:100%;box-sizing:border-box;font:.8rem/1.4 ui-monospace,Menlo,monospace;color:var(--fg);background:var(--bg);border:1px solid var(--line);border-radius:6px;padding:.35rem .5rem;min-height:44px}
.enrol button{font:inherit;padding:.35rem .8rem;border:1px solid var(--line);border-radius:6px;background:transparent;color:var(--fg);min-height:44px;cursor:pointer}.enrol button.primary{border-color:var(--accent);font-weight:700}
.enrol .ok{color:var(--accent);font-weight:700}.enrol .bad{color:#b3261e}form.review button:disabled{opacity:.55;cursor:not-allowed}
@media (prefers-color-scheme:dark){.enrol .bad{color:#ff8a80}}
/* end video page */
'''
t = re.sub(r'/\* video page \(tools/video_page.py\) \*/.*?/\* end video page \*/\n', '', t, flags=re.S)
t = t.replace("</style>", css + "</style>", 1)
if '/player/player2.js' not in t:
    t = t.replace("</head>", '<script type="module" src="/player/player2.js"></script>\n</head>', 1)
if '/player/record-send.js' not in t:
    t = t.replace("</head>", '<script type="module" src="/player/record-send.js"></script>\n</head>', 1)
if '/player/review.js' not in t:
    t = t.replace("</head>", '<script type="module" src="/player/review.js"></script>\n</head>', 1)
if '/player/enrol.js' not in t:
    t = t.replace("</head>", '<script type="module" src="/player/enrol.js"></script>\n</head>', 1)
if '/player/touch.js' not in t:
    t = t.replace("</head>", '<script type="module" src="/player/touch.js"></script>\n</head>', 1)
# Every version at its own address (/v/<version>/): browsers keep a file for a while (GitHub Pages lets them cache
# for 10 minutes), so a new version under the same URL could play with the old scenes, audio or code. The player,
# the scene code and the live film move under /v/<live>/; the player's relative imports (../lab/<id>/scene.js) follow.
# the review records of the live version (Studio format: film/<live>/reviews/*.json, each one signed record)
_recs = [json.load(open(J("film", live, "reviews", f))) for f in sorted(os.listdir(J("film", live, "reviews"))) if f.endswith(".json")] if os.path.isdir(J("film", live, "reviews")) else []
open(J("site/video/live/reviews.json"), "w").write(json.dumps(_recs, indent=1) + "\n")
import hashlib
_h = hashlib.sha256()
for d in ("site/player", "site/lab", "site/video/live"):
    for root, _, files in sorted(os.walk(J(d))):
        for f in sorted(files): _h.update(f.encode()); _h.update(open(os.path.join(root, f), "rb").read())
V = f"v/{live}-{_h.hexdigest()[:8]}"  # a version amended in place still gets a new address
shutil.rmtree(J("site/v"), ignore_errors=True); os.makedirs(J("site", V))
for src, dst in (("site/player", "player"), ("site/lab", "lab"), ("site/video/live", "live")):
    shutil.move(J(src), J("site", V, dst))
# The wordmark is served from a fixed address (/brand/), so scenes.json does not name the build folder: a rebuild
# (a new review added, a new hash) then leaves the version's digest unchanged and a signed approval stays valid.
# (Before 8 Dec it named /v/<version>-<hash>/, and adding Dinis's review record changed v0.12's digest.)
os.makedirs(J("site/brand"), exist_ok=True); shutil.copy(J("site", V, "player/sws-wordmark-navy.svg"), J("site/brand/sws-wordmark-navy.svg"))
sj = J("site", V, "live/scenes.json"); P2 = json.load(open(sj)); P2["brand_logo"] = "/brand/sws-wordmark-navy.svg"
json.dump(P2, open(sj, "w"), indent=1, ensure_ascii=False)
# manifest.json: the files that make the picture and the sound as served, paths relative to the panel's data-root
# (/v/<live>-<hash>/), digest as in the Studio's _build/build.py (SHA-256 of the lines '<sha256>  <path>\n' in order)
_sha = lambda b: hashlib.sha256(b).hexdigest()
_files = ["player/player2.js", "live/scenes.json"] + [f"live/{x['audio']}" for x in P2["scenes"] if x.get("audio")] + ["player/sws-wordmark-navy.svg"]
_files += sorted(os.path.relpath(os.path.join(r, f), J("site", V)) for r, _, fs in os.walk(J("site", V, "lab")) for f in fs if not f.endswith(".md"))
_files += ["player/vendor/three-0.187.0/three.module.min.js"]
_rows = [{"path": f, "sha256": _sha(open(J("site", V, f), "rb").read())} for f in _files]
_digest = _sha("".join(f"{r['sha256']}  {r['path']}\n" for r in _rows).encode())
open(J("site", V, "live/manifest.json"), "w").write(json.dumps({"about": "The files that make this version's picture and sound. The digest is the SHA-256 of the lines '<sha256>  <path>\\n' in this order. A review signs this digest.",
    "production": "sovereign-creation", "version": live, "digest": _digest, "files": _rows}, indent=1) + "\n")
t = re.sub(r'src="/v/[^/"]+/player/', 'src="/player/', t)  # an earlier version's address
t = t.replace("@@V@@", V).replace("@@DIGEST@@", _digest).replace("@@N@@", str(len(_rows)))
t = re.sub(r'data-src="/v/[^/"]+/live/scenes.json"', 'data-src="live/scenes.json"', t)
t = t.replace('src="/player/', f'src="/{V}/player/').replace('data-src="live/scenes.json"', f'data-src="/{V}/live/scenes.json"')
open(p, "w").write(t)
print(f"site/video/index.html: {live} live ({mmss}), {len(live_frames)} frames; earlier: {', '.join(earlier) or 'none'}")
