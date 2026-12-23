# Vocal booth

## Where the controls belong

The booth owns the microphone, take, key, vocal processing and dry/processed comparison. Lead, Double and Harmony each hold an independently editable performance. Recording on one lane plays the backing and the other placed vocal lanes. Instruments & mixer still controls the selected instrument. The turntables and master EQ act on the combined song.

Connect a microphone on HTTPS or localhost, wear headphones and check the input meter. **Record vocal** starts at bar 1 with the backing track and stops at the end of the song order or when you stop it. The top **Record keys + pads** button records keys and pads separately. Connecting the microphone alone enables the meter. **Live monitor** is a separate opt-in switch. The lyrics and karaoke display also work with the microphone off.

**Hear original** and **Hear effects** solo the dry and treated takes through the same master. **Bypass effects** keeps the original in the arrangement. **Mute vocal** leaves the take in the project. Press **Record again** for a replacement. Undo restores the previous take during the editing session.

## Recording with an interface

Choose **Audio input** and **Input channel**, connect, then check the reported format and level. Each lane records one mono signal. Some browsers expose only a stereo pair. Use **Studio output** where the browser offers that control. Follow the [loopback procedure](studio-hardware.md#align-a-recording) with monitoring off to measure the delay before recording. **Take advance (ms)** changes playback and export alignment for the selected lane. The original samples stay intact.

## Hear your voice while recording

1. Connect wired headphones and set them as the current output. Check the system volume first. The browser plays through the selected device, which may be speakers. Start low to avoid feedback.
2. Connect the mic, choose the song key and try **Neon glide** for obvious correction or **Close lead** for a gentler effect. Turn on **Live monitor**. Sing a steady note and watch the frequency and target pitch. **Bypass effects** lets you compare the original sound.
3. Adjust **Headphones** independently of the recorded mix. Press **Record vocal** to sing with the song. Change the tuning or preset while recording if you like. The project stores a dry take and one editable set of effects, so changes made during a performance are not written as automation.
4. Switch off the monitor before unplugging headphones. Closing the booth, leaving Studio or hiding the page closes the mic. A reported audio device change also switches off monitoring. Some systems do not report a headphone being unplugged. The monitor never turns on from a saved project.

The live path uses an [audio worklet](https://developer.mozilla.org/en-US/docs/Web/API/AudioWorkletProcessor/process), a rolling pitch estimate and two crossfaded delay taps spaced one pitch period apart. The pitch stage uses a 16 ms delay. Input buffering, dynamics and [output latency](https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/outputLatency) add more delay. Bluetooth can make monitoring distracting. The live path uses a lighter room and delay effect, and the saved performance uses the offline processor described below. Browser support for worklets is required for live monitoring. Recording and post-processing can still work independently.

## Set up a vocal pocket

Choose the key by ear against the backing. In equal temperament A3, A4 and A5 are 220, 440 and 880 Hz. Moving up twelve semitones doubles frequency. Relative to the tonic, major uses semitones 0, 2, 4, 5, 7, 9, 11 and natural minor uses 0, 2, 3, 5, 7, 8, 10. D♭ and C♯ sound at the same pitch in this tuning, but their scales use different written note names. The vocal key selector retains that distinction. The harmony lane records the harmony you perform. For a C-major triad, try E or G above a C lead. Listen against the actual chord before choosing the interval. [UNSW note frequencies](https://newt.phys.unsw.edu.au/jw/notes.html)

For a rhythmic pocket, listen to phrase attacks against the kick and snare. Nudge the lane earlier or later with **Timing**, then compare with the full arrangement. For a frequency pocket, open **Vocal pocket in the backing**. Start at zero cut, play the busiest phrase and sweep for overlap with the keys. Apply only enough cut to hear the consonants clearly. The bell acts on the three melodic channels. Move doubles and harmonies with their own pan and level, then check the lead in the centre.

## Record, edit and recover

- Choose **Audio input** and **Input channel** for an interface. Numbered inputs isolate the corresponding channel when the device and browser expose it. Mono mix uses the browser's mono capture. Device names may appear only after microphone permission. **Studio output** is available where the browser offers output selection. For an interface with direct monitoring, choose either its hardware monitor or Studio’s software monitor to avoid a doubled headphone signal. [Ableton routing and monitoring](https://www.ableton.com/en/manual/routing-and-i-o/) · [Browser device enumeration](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/enumerateDevices)
- Choose a lane and record or import an audio file that the browser can decode. Import accepts up to 160 seconds per lane and offers a mono mix or an isolated left or right channel. If the mix cancels or the selected audio is silent, your take stays unchanged. Choose a different **File channel** and import again. For a multichannel session recorded elsewhere, bring in the isolated vocal takes. Place a take at song start or at the first occurrence of a section.
- Use the waveform and millisecond fields to trim the head or tail and apply fades. The selected audio begins at the lane’s placement. Dry audio stays intact for later edits. Each lane has its own correction, low cut, presence, compression, de-essing, drive, air, space, delay, pan and level.
- Under **Save and reuse vocal chains**, name a chain to store its effects in the project. Applying it to another lane preserves the destination key, scale, level, pan and timing. The same name updates that chain. Undo restores the earlier settings.
- The rendered room follows its impulse length and pre-delay. Delay repeats follow the base project tempo and the preset subdivision until their level falls at least 80 dB below the first repeat. Vocal stems and the master share the same export boundaries.
- Use **Project versions** to save named snapshots in this browser. **Save project** downloads all three original takes and their edit settings in a portable JSON file. **Open project** and **Open version** support Undo. The mixer exports the vocal bus or individual aligned, stereo vocal stems. MIDI exports the note arrangement.

## Ten starting points

The controls below are Moonwake choices. Interviews describe techniques on particular records. They do not establish a universal preset for an artist.

| Preset | What informed it | What to try |
| --- | --- | --- |
| Midnight halo | In [Sound On Sound’s Metro Boomin session](https://www.soundonsound.com/techniques/inside-track-metro-boomin-heroes-villains), Ethan Stevens describes a long, filtered return ducked by The Weeknd’s lead. [Illangelo’s account of The Hills](https://www.soundonsound.com/techniques/inside-track-weeknd) describes changing the spaces around the voice. | Hold a note, then leave a gap. The room recedes under the lead and blooms in the pause. Lower Air if the top sounds sharp. |
| Ad-lib throws | [Kesha Lee and Harry Fraud on working with Playboi Carti](https://daily.redbullmusicacademy.com/2019/06/modern-approaches-hip-hop-collaboration/) discuss changing vocal levels, brightness and quarter-note echoes between lines. | Try short, spaced phrases. Compression smooths the level, de-essing controls hiss and filtered quarter-note repeats fill gaps. The send follows the voice envelope automatically. |
| Neon glide | [Future’s engineer Seth Firkins](https://daily.redbullmusicacademy.com/2017/08/seth-firkins-interview/) distinguishes subtle correction from treating audible tuning as part of the performance. | Pick the right key, slide between pitches and start with full correction and 6 ms retune. Lengthen the time to soften transitions. |
| Close lead | [Noah “40” Shebib on Drake’s Headlines](https://www.soundonsound.com/techniques/noah-40-shebib-recording-drakes-headlines) describes light pitch centering on melodic rap alongside de-essing, EQ and compression. | Start with restrained pitch correction and a short room. Try reducing the amount to zero for speech. |
| Spoken word | Speech or rhythmically spoken lines | Correction, reverb and delay start at zero. |
| Natural lead | An exposed melodic phrase | Slow correction preserves more of the pitch approach. |
| Backing double | A second performance of the lead | A higher low cut and reduced presence make space for the lead. |
| Harmony stack | Separately sung harmony | Start behind the lead, then set pan and level in the arrangement. |
| Intimate acoustic | Quiet verses | A lower low cut retains more body. |
| Slap echo | Short phrases with room between them | A quarter-beat delay follows project tempo. |

## Signal path and limits

- Capture uses [microphone permission](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) and timestamps mono blocks with [the audio render clock](https://developer.mozilla.org/en-US/docs/Web/API/AudioWorkletGlobalScope/currentFrame). A legacy audio callback is available when a browser blocks the worklet. Closing the booth, hiding the page or leaving Studio releases the microphone. A normal interruption finalizes the usable recording. During recording, Studio saves half-second blocks in IndexedDB. If the browser crashes, reopen Studio and choose **Recover interrupted take**. Only completed writes can be restored. A storage warning means the recording may exist only in memory. Stop and download the project before leaving. Version saves and WAV exports wait until recording stops.
- A take follows the song order up to 160 seconds, equivalent to 32 bars in 4/4 at 48 BPM. Moonwake low-passes the input, then stores mono 24 kHz, 16-bit PCM in the local project. A full 160-second lane adds about 10.24 MB of base64 text to a project backup. Large draft recordings use IndexedDB. Save a project file before clearing browser data or if storage is full. Anyone receiving the project file can recover the original vocal, even when it is muted. Sky links and MIDI exclude the take.
- Pitch detection uses a [YIN-style normalized difference](https://librosa.org/doc/main/api/generated/librosa.yin.html) every 10 ms. It estimates the period of a single pitched source, skips noise and silence, targets the nearest allowed note and smooths the correction over time. [Pitch-synchronous overlap-add](https://www.fon.hum.uva.nl/praat/manual/overlap-add.html) changes pulse spacing while retaining the length of the performance. The default key comes from the project or world. Choose the correct root and scale for the performance.
- The processing order is pitch, split-band de-essing, adjustable high-pass and presence filters, compression, saturation, high shelf, then parallel filtered reverb and tempo delay. The dry envelope ducks the returns. Solo, song playback and WAV use the same rendered vocal. Timing shifts the vocal in the song by up to 250 ms either way. A positive value plays it later. A tempo edit changes the backing and echo spacing but keeps the original voice at its recorded speed.
- Both live and offline correction work best with one clean voice, roughly 70–1000 Hz. Backing bleed, simultaneous singers, breathy sounds, rapid vibrato and a mismatched scale can produce wrong notes or audible joins. Compare against the original and reduce correction when needed. Headphone and microphone latency vary by device.

## Saving and placing a take

Studio commits long vocal takes to IndexedDB before updating the draft. Wait for the saving message to clear before closing the tab. If storage fills up or another tab changes the draft, use **Download recovery project**. The JSON includes the original audio. Clearing browser site data also removes local takes.

Use **Vocal starts at** to follow the first occurrence of a section. Removing that section from the order silences its take until it returns. Tempo changes keep the original recording speed. The timing slider adjusts fine alignment.
