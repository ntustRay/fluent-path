"""Store independently encoded MP3 clips in small groups for static hosting."""
from pathlib import Path
import json
import subprocess

entries = json.loads(subprocess.check_output([
    'node','--input-type=module','-e',
    'import {speechList} from "./scripts/speech-list.mjs"; console.log(JSON.stringify(speechList))'
]))
folder = Path('audio')
chunk = bytearray()
index = {}
part = 0

def flush():
    if chunk:
        (folder / f'voices-{part}.bin').write_bytes(chunk)
        chunk.clear()

for line, slug in entries.items():
    clip = (folder / '.voice-cache' / (slug + '.mp3')).read_bytes()
    if len(chunk) + len(clip) > 256_000:
        flush()
        part += 1
    index[line] = [part, len(chunk), len(clip)]
    chunk.extend(clip)
flush()
Path('data/speech-map.js').write_text('export const clips = '+json.dumps(index,ensure_ascii=False,separators=(',',':'))+';\n', encoding='utf8')
