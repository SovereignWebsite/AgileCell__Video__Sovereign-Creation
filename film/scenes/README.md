# The film's scenes

Lab scene components for the Studio's player (Site__Agent__Studio, `site/productions/lab/harness.js` is the contract; Apache-2.0 player by c.productions). Built by the film lead's scene-smith sub-agents (Claude) from treatment v1.1 and film/design.md.

Each scene imports `../sc-data/data.js`: in the Studio's lab that file is a copy of this cell's `film/data.js` (made by `tools/make_data.py`). To build a version: copy each `sc-*` folder to `site/productions/lab/`, `film/data.js` to `site/productions/lab/sc-data/data.js`, and `film/production.json`, `film/brief.md`, `film/treatment.md` and `film/vN/scenes.json` to `site/productions/sovereign-creation/`, then run the Studio's `_build/build.py` and `.github/ci/build.mjs`, serve `_site` and open `/productions/sovereign-creation/vN/`.

| Scene | What it shows |
|---|---|
| sc-open | the cover (frame 0, the payoff), the end card, the credits |
| sc-cell | a cell is a repository: its real files; site/ becomes its page; cells hold cells |
| sc-agents | agents with names, keys and their own repositories; commits stamped; a person's gate |
| sc-proof | a real cell's afternoon (the SSC folk heritage cell), credited; keys from two other accounts |
| sc-fork | the folder forks with its whole history to an address of your own; the film as a release |
