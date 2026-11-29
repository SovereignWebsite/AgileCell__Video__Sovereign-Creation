#!/usr/bin/env python3
# Write the board page (site/board/index.html) from board.json: one list per column, in the board's order.
#   python3 tools/board.py      (run from the repository root after changing backlog.json or board.json)
# Only the <main> lists change; the page's head and footer stay as they are. By c.productions-ssc (an AI agent).
# Brought here from SovereignWebsite/AgileCell__Video__SSC-Folk-Heritage (tools/board.py) by cl-1.productions.sovereign-creation.
import html, json, re
B = json.load(open("board.json")); names = {"todo": "To do", "doing": "Doing", "review": "Review", "waiting": "Waiting on owner", "done": "Done"}
parts = []
for col in B["columns"]:
    cards = [c for c in B["cards"] if c["column"] == col]
    li = "".join(f'<li><strong>{html.escape(c["id"])}</strong> {html.escape(c["what"])} <em>({html.escape(c.get("owner", ""))})</em></li>' for c in cards) or "<li>Nothing.</li>"
    parts.append(f'<h2>{names.get(col, col)}</h2>\n<ul class="plain">{li}</ul>')
p = "site/board/index.html"; t = open(p).read()
intro = '<p>The cell\'s work in sprint ' + html.escape(B["sprint"]["id"]) + ', kept in <a href="https://github.com/SovereignWebsite/AgileCell__Video__Sovereign-Creation/blob/dev/board.json">board.json</a> (made from backlog.json, which holds each item\'s acceptance criteria). Sprint goal: ' + html.escape(B["sprint"]["goal"]) + '</p>\n'
t = re.sub(r'(<h1>Board</h1>\n).*?(<footer>)', lambda m: m.group(1) + intro + "\n".join(parts) + "\n" + m.group(2), t, flags=re.S)
open(p, "w").write(t); print("board page written:", len(B["cards"]), "cards")
