# ig-local-builds

Four Instagram posts, understood and rebuilt as small web pages by local models (no paid models), built 2026-12-20.

| Post | What the local models made of it | Build |
|---|---|---|
| `posts/instagram_Deb92wnISDm/` | understanding, frame notes, transcript | `builds/fivetools/` |
| `posts/instagram_Dg-_O-mCUu8/` | understanding, frame notes, transcript | `builds/kinetic/` |
| `posts/instagram_Dgm_wQBm9eR/` | understanding, frame notes, transcript | `builds/paper/` |
| `posts/instagram_DhELXmcBvvD/` | understanding, frame notes, transcript | `builds/sixlooks/` |

Each post folder holds the post text, its transcript, chosen frames and `UNDERSTANDING.md` (what the local model saw and
its build plan); `index.html` shows all four side by side. `tools/` has the builder brief and scripts; `shared/` the
design base.

Run: `python3 -m http.server 8564 --bind 127.0.0.1` in this folder, then open http://127.0.0.1:8564/ and
`/builds/<name>/`.

Not in this repo: the posts' original videos (other people's work) and extra frames; they are on Google Drive. See
[`docs/LOCAL-LAYOUT.md`](docs/LOCAL-LAYOUT.md). Private.
