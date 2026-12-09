"""Run from the repository root with piper-tts, FFmpeg and an LJ Speech medium voice file."""
from pathlib import Path
import json
import subprocess
import sys
import tempfile
import wave
import onnxruntime
onnxruntime.disable_telemetry_events()
from piper_tts import PiperVoice

voice = PiperVoice.load(sys.argv[1])
lines = json.loads(subprocess.check_output([
    'node','--input-type=module','-e',
    'import {speechList} from "./scripts/speech-list.mjs"; console.log(JSON.stringify(speechList))'
]))
with tempfile.TemporaryDirectory() as work:
    wav = Path(work)/'speech.wav'
    for n,(text,slug) in enumerate(lines.items()):
        dest = Path('audio/.voice-cache')/(slug+'.mp3')
        dest.parent.mkdir(exist_ok=True)
        if dest.exists() and dest.stat().st_size:
            continue
        if n % 20 == 0:
            print(n,len(lines),flush=True)
        with wave.open(str(wav),'wb') as stream:
            voice.synthesize_wav(text,stream)
        subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(wav),'-ac','1','-ar','22050','-b:a','48k','-map_metadata','-1',str(dest)], check=True)
subprocess.run([sys.executable, 'scripts/pack-speech.py'], check=True)
