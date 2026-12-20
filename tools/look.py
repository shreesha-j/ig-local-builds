"""Eyes for a text-only coding model: ask the LOCAL vision model (qwen3-vl via Ollama) about images.

usage: python3 tools/look.py "question" IMG [IMG ...]
Prints the answer as text. Ask concrete questions ("Is any text cut off or overlapping? List problems."),
not "is it good". Several images are compared in the order given.
"""
import base64, io, json, os, sys, urllib.request
from PIL import Image

VLM = os.environ.get('VLM', 'qwen3-vl:8b')
q, imgs = sys.argv[1], sys.argv[2:]
enc = []
for p in imgs:
    im = Image.open(p).convert('RGB'); im.thumbnail((1280, 1280)); b = io.BytesIO(); im.save(b, 'JPEG', quality=85)
    enc.append(base64.b64encode(b.getvalue()).decode())
body = json.dumps({'model': VLM, 'stream': False, 'think': False, 'options': {'num_ctx': 16384, 'temperature': 0.1},
                   'messages': [{'role': 'user', 'images': enc, 'content': q + '\nAnswer concretely and briefly; say exactly what you see, never guess.'}]}).encode()
r = urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:11434/api/chat', body, {'Content-Type': 'application/json'}), timeout=900)
print(json.load(r)['message']['content'].strip())
