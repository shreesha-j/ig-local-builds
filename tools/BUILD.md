# How to build one page (local builder instructions)

You are building ONE polished web page in `builds/<slug>/`, recreating ("ditto") what a short Instagram post shows. It should be **better designed and crisper than the post**: clean grid, real typography, smooth motion, nothing clumsy. Your page brief is `builds/<slug>/BRIEF.md`. **Read it first and follow it exactly.** It overrides anything here.

Context files for your post (read only what you need, with `grep -n` and `sed -n 'A,Bp'`):
- `posts/<post>/UNDERSTANDING.md` (summary by a vision model; may contain mistakes; BRIEF.md wins);
- `posts/<post>/frame_notes.md` (what is on screen in each frame);
- `posts/<post>/transcript.txt`, `posts/<post>/post.md` (caption).

## Hard rules

- **You cannot see images.** NEVER use the Read tool on `.png`, `.jpg` or `.webp` files. To see an image, ask the local vision model:
  `python3 tools/look.py "concrete question" path/to/a.jpg [more.jpg]`
- **Files.**
  - Work only inside `builds/<slug>/`.
  - Never `rm`; move junk to `~/.Trash/`.
  - No git commands that change history (no commit, reset or checkout).
- **No network.** No CDNs, no web fonts from the internet, no npm.
  - Use `../../shared/base.css` (fonts and design tokens) and the fonts in `../../shared/fonts/`.
  - three.js: `<script type="importmap">{"imports":{"three":"../../shared/vendor/three-0.170.0.module.js","three/addons/":"../../shared/vendor/jsm/"}}</script>`.
- **Code shape.**
  - Plain HTML, CSS and JS (ES modules).
  - Files: `index.html`, `style.css`, `main.js`, plus more `.js` modules if needed. Keep each file under 500 lines.
- **Brands.** No logos or brand names of the post's creator or of products shown (Invideo, Artlist, Instagram and so on). Use the brand "Your Studio" if a brand is needed. No talking-head person.
- **Quality.**
  - It must work at 1440×900 and at 390×844 (phone).
  - Respect `prefers-reduced-motion`.
  - Aim for 60 fps.

## Steps

1. **Plan.** Write `builds/<slug>/PLAN.md` (under 40 lines): the sections or scenes with timings, the design tokens you will use, the list of assets, and the files.
2. **Assets** (only if the brief asks for images). Use the local image tools (`PY=/Users/sreeshaj/Documents/Work/temp/Local_project/.claude/skills/ditto-real-art/.venv/bin/python`, `T=/Users/sreeshaj/Documents/Work/temp/Local_project/.claude/skills/ditto-real-art/tools/local.py`):
   - Write `builds/<slug>/src/gen/jobs.json`, then run `$PY $T gen builds/<slug>/src/gen/jobs.json builds/<slug>/src/gen`. Use 3–4 candidates per asset (different seeds).
   - `$PY $T sheet builds/<slug>/src/gen/sheet.jpg <candidates...>`, then `python3 tools/look.py "Which numbered image (left to right) is sharpest and best matches: <want>? Any defects?" builds/<slug>/src/gen/sheet.jpg`.
   - Cut-outs: `$PY $T cut in.png out.png`. Depth: `$PY $T depth in.png depth.png`. Smooth frames: `$PY $T tween a.png b.png outdir N`.
   - Ship resized `.webp` files (`python3` + PIL, longest side 1600 px or less) in `builds/<slug>/assets/`.
3. **Build** the page, section by section, checking each one in the browser before the next.
4. **Check.**
   - The site is served at `http://127.0.0.1:8552/builds/<slug>/`.
   - Capture with `node /Users/sreeshaj/Documents/Work/temp/Local_project/.claude/skills/ditto-site/tools/cdp.mjs URL OUTDIR STEPS.json`. A STEPS.json example:
     `[{"size":[1440,900]},{"wait":1500,"shot":"s01"},{"wheel":800,"wait":900,"shot":"s02"},{"mouse":[720,450],"wait":600,"shot":"s03"},{"eval":"document.querySelector('button').click()","wait":800,"shot":"s04"}]`
     It prints `ERRORS: [...]`, which must be `ERRORS: []`. Fix every error.
   - Then ask the vision model (one call, all shots): `python3 tools/look.py "These are screenshots of a web page. List every visible problem: overlapping or cut-off text, misaligned elements, empty or broken areas, images missing, low contrast, anything that looks unfinished." OUTDIR/s01.jpg OUTDIR/s02.jpg ...`
   - Fix and re-check. Do at most 4 rounds.
   - Also run one phone capture (`{"size":[390,844]}`).
5. **Finish.**
   - Copy the final shots into `builds/<slug>/check/`.
   - Write `builds/<slug>/README.md`: what it is, how to use it, the controls, how it is built, and the image prompts used.
   - End with a short report (under 20 lines): done, open issues, and the last ERRORS line.
