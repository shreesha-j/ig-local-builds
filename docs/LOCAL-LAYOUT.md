# ig-local-builds: the folder as it was on the Mac, and where it went (2026-12-27)

The local folder was `agents/implementation/output/ig-ditto-local` (52 MB). It was pushed to GitHub as
`shreesha-j/ig-local-builds` and removed from the Mac. New home on the Mac: `projects/frontend/rebuilds/ig-local-builds`
(the old path is a shortcut to it).

| Part | Kept in | Get it back with |
|---|---|---|
| Posts (text, transcripts, chosen frames, understanding), the four builds, tools, history | GitHub `shreesha-j/ig-local-builds` (private), branch `main` | `git clone git@github.com:shreesha-j/ig-local-builds.git` |
| The posts' original videos (`posts/*/media/`) and extra frames (`posts/*/frames_multi/`) | Google Drive of the owner's personal account, folder `ig-local-builds`, `ig-local-builds-post-videos-2026-12-27.zip` (rclone remote `gdrive-personal:ig-local-builds`) | unzip at the repo root |
| The history before the author change | the same Drive folder, `ig-ditto-local-full-history-2026-12-27.bundle` | `git clone <bundle> ig-old` |
| `.claude-local/` (the local agent's settings; can hold account details), logs | not kept | - |

## How it was made

2026-12-20: four posts fetched (text, transcript, frames), each understood by a local vision model (`UNDERSTANDING.md`),
then built into a page by local models following `tools/BUILD.md`, with the design base in `shared/`. On 2026-12-27 the
history was rebuilt for GitHub (every author set to shreesha-j; the old commits carried the work email) and the page
title renamed from "IG ditto" to "IG local builds".
