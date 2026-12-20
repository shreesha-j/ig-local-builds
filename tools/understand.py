"""Understand fetched Instagram posts with a LOCAL vision model (Ollama, no Claude tokens).

usage: python3 tools/understand.py posts/instagram_<code> [...]     (folders made by `kit instagram --out posts`)
env:   VLM=qwen3-vl:8b (default)   OLLAMA=http://127.0.0.1:11434
Pass 1: the VLM describes every sampled frame (carousels: 2 frames from every video).
Pass 2: the same model reads caption + transcript + frame notes and writes <post>/UNDERSTANDING.md.
"""
import base64, glob, io, json, os, subprocess, sys, time, urllib.request
from PIL import Image

VLM = os.environ.get('VLM', 'qwen3-vl:8b')
API = os.environ.get('OLLAMA', 'http://127.0.0.1:11434') + '/api/chat'


def ask(prompt, images=(), ctx=16384):
    msg = {'role': 'user', 'content': prompt}
    if images: msg['images'] = list(images)
    body = json.dumps({'model': VLM, 'messages': [msg], 'stream': False, 'think': False,
                       'options': {'num_ctx': ctx, 'temperature': 0.2}}).encode()
    r = urllib.request.urlopen(urllib.request.Request(API, body, {'Content-Type': 'application/json'}), timeout=900)
    return json.load(r)['message']['content'].strip()


def b64(path, side=896):
    im = Image.open(path).convert('RGB'); im.thumbnail((side, side)); buf = io.BytesIO(); im.save(buf, 'JPEG', quality=85)
    return base64.b64encode(buf.getvalue()).decode()


def frames_for(post):
    vids = sorted(glob.glob(os.path.join(post, 'media', '*.mp4')))
    if len(vids) <= 1:
        return [(os.path.basename(f).split('_')[1].replace('.jpg', ''), f) for f in sorted(glob.glob(os.path.join(post, 'frames', 'f*.jpg')))]
    out = []; d = os.path.join(post, 'frames_multi'); os.makedirs(d, exist_ok=True)
    for k, v in enumerate(vids, 1):   # carousel: 2 frames from every slide video
        dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', v], capture_output=True, text=True).stdout or 1)
        for q in (0.3, 0.75):
            f = os.path.join(d, f'slide{k:02d}_{q:.2f}.jpg')
            if not os.path.exists(f):
                subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{dur * q:.2f}', '-i', v, '-frames:v', '1', f])
            out.append((f'slide {k} @{dur * q:.1f}s', f))
    for f in sorted(glob.glob(os.path.join(post, 'media', '*.jpg'))):   # carousel image slides
        out.append(('image ' + os.path.basename(f), f))
    return out


def read(p):
    return open(p, encoding='utf-8').read().strip() if os.path.exists(p) else ''


def understand(post):
    meta = read(os.path.join(post, 'post.md'))[:2500]; tr = read(os.path.join(post, 'transcript.txt'))[:4000]
    notes = []
    for t, f in frames_for(post):
        t0 = time.time()
        d = ask('This is one frame (' + t + ') from a short social-media post. Context (caption):\n' + meta[:800] +
                '\n\nDescribe precisely what is on screen, factually, in at most 120 words: what kind of thing it is '
                '(website or app UI, 3D render, code editor, design tool, person talking to camera, phone recording…); '
                'all visible text verbatim; layout and positions; colours (hex guesses); typography; objects; '
                'and any sign of motion or interaction (cursor, hover state, transition, blur).', [b64(f)])
        notes.append(f'[{t}] {d}'); print(post, t, f'{time.time() - t0:.0f}s', flush=True)
    open(os.path.join(post, 'frame_notes.md'), 'w').write('\n\n'.join(notes))
    doc = ask(f'''You are planning a faithful "ditto" web rebuild of what a short social-media post shows.
Source material (all you have):
## Caption and metadata
{meta}
## Spoken transcript (auto, may have errors)
{tr or '(no speech)'}
## Frame-by-frame notes, in time order
{chr(10).join(notes)}

Write markdown with exactly these sections:
# What it is
2-4 sentences: what the post shows, who made it, and what the creator claims or offers.
# The thing to rebuild
The concrete visible artifact to recreate as a web page (website, interaction, animation, 3D scene, UI), NOT the person talking. If several, list them.
# Timeline
time -> what happens on screen.
# Visual spec
layout, colours (hex), typography, objects, materials.
# Motion and interactions
every movement, transition, hover/scroll/click behaviour you can infer.
# Likely tech
e.g. three.js / WebGL shaders / GSAP / CSS / Blender render / AI video, with reasons.
# Ditto build plan
numbered steps for a single static web page (HTML/CSS/JS, three.js allowed); which images or textures to generate with a local image model; what must be procedural.
# Unknowns
what the frames cannot show and must be guessed.''', ctx=32768)
    open(os.path.join(post, 'UNDERSTANDING.md'), 'w').write(doc + '\n'); print('wrote', post + '/UNDERSTANDING.md', flush=True)


if __name__ == '__main__':
    for p in sys.argv[1:]:
        understand(p.rstrip('/'))
