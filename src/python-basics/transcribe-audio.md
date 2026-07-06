# Transcribe Audio

You can transcribe an audio file automatically with Python. If you have an audio file with spoken words, the program will output a transcription of that audio file completely automatically.

This example uses English as the input language for the audio file, but technically any language can be used, as long as the speech recognition engine supports it.

## Setup

Start off by creating an audio file with some speech. This can be any audio file with English words. Save the file as `transcript.mp3`.

If you are unsure where to get a spoken-word audio file, you can use Bluemix to generate one.

You can install the required Python modules with pip. ffmpeg can be installed with your package manager (`apt-get`, `emerge`, `yum`, `pacman`).

```bash
pip install speechrecognition pydub
```

## Transcribe

```python
import speech_recognition as sr
from os import path
from pydub import AudioSegment

# convert mp3 file to wav
sound = AudioSegment.from_mp3("transcript.mp3")
sound.export("transcript.wav", format="wav")

# transcribe audio file
AUDIO_FILE = "transcript.wav"

# use the audio file as the audio source
r = sr.Recognizer()
with sr.AudioFile(AUDIO_FILE) as source:
    audio = r.record(source)  # read the entire audio file

print("Transcription: " + r.recognize_google(audio))
```

It will output the transcription of the original audio file.
