# ig-local-builds

Four Instagram posts, understood by local models (no paid models) and planned as small web pages, 2026-12-20. One page
was finished (kinetic), one got as far as code (paper), two stopped at the brief.

| Post | What it shows | Build | State |
|---|---|---|---|
| `posts/instagram_Deb92wnISDm/` | an AI agent making motion-graphics text animations with sound | [`builds/kinetic/`](builds/kinetic/) | finished page |
| `posts/instagram_DhELXmcBvvD/` | a "paper explainer": cut-out pictures animated with code over 7 beats | [`builds/paper/`](builds/paper/) | code and raw output |
| `posts/instagram_Dg-_O-mCUu8/` | a promo reel, "5 free AI tools for 3D animation" | [`builds/fivetools/`](builds/fivetools/) | brief only |
| `posts/instagram_Dgm_wQBm9eR/` | six AI "video looks" (thermal, glass, Super 8, mixed media, night vision, datamosh) | [`builds/sixlooks/`](builds/sixlooks/) | brief only |

Each post folder holds the post text, its transcript, chosen frames and `UNDERSTANDING.md` (what the local model saw and
its build plan); `index.html` shows all four side by side. `tools/` has the builder brief and scripts; `shared/` the
design base.

Run: `python3 -m http.server 8564 --bind 127.0.0.1` in this folder, then open http://127.0.0.1:8564/ and
`/builds/<name>/`.

Not in this repo: the posts' original videos (other people's work) and extra frames; they are on Google Drive. See
[`docs/LOCAL-LAYOUT.md`](docs/LOCAL-LAYOUT.md). Private.
