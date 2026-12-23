# Studio hardware guide

Open Moonwake over HTTPS or localhost. Keep a project backup before changing a live setup. All hardware features are optional. The built-in piano, drum pads, note editor and offline renders work without MIDI permission.

## Record a keyboard and pads together

1. In **Recording settings**, choose **Connect MIDI keyboard** and grant MIDI access. Select a port or leave **All inputs** selected. Use **All MIDI channels** for a split performance.
2. Choose **Incoming notes**. **Selected Starline** records pitched notes on the current part. **Channels 1–3 to Starlines, 10 to drums** records up to three pitched parts and a kit at once. **Drum pads** treats all received channels as percussion. The receive filter runs first.
3. Choose **Record keys + pads**. Uncheck snap for natural timing. Studio uses incoming timestamps, velocity and sustain pedal releases. It uses the [audio output timestamp](https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/getOutputTimestamp) when available. Stop, play back and check note lengths. Undo removes the performance as one edit.

| Pad | Kick | Snare | Hat | Perc | Rim | Shaker | Clap | Ride |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Input note | 36 | 38 | 42 | 50 | 37 | 82 | 39 | 51 |

Other drum notes are ignored. The selected sound bank can change the outgoing percussion pitch. The repeating drum pattern still covers half a section.

## Map a knob or fader

Open **MIDI Learn**, select a control and press **Learn**. Move an absolute controller through the displayed value to pick up the mix without a jump. Each binding belongs to one port, channel and controller number. Relearning moves the binding. **Remove mapping** frees it.

Studio maps volume and pan on all four tracks, MIDI master and music/drum balance. The mappings stay in this browser. Level and pan edits are saved in the project. Use the expression editor to write stepped automation. Bank, data entry, sustain, parameter selection and channel-mode controls are reserved.

## Play an external synth

Open **External MIDI instrument**. Choose a MIDI output and one unique send channel per track. Set unused sends to **Off**. Select the patches on the synth. To avoid doubling, enable **Silence local instruments on routed tracks**. Forwarding incoming notes is opt-in. Leave it off if the keyboard already plays its own sound or feeds MIDI back into Studio.

Studio uses [Web MIDI](https://www.w3.org/TR/webmidi/) without system-exclusive access. Playback sends notes, velocities, channel volume, pan and expression. **Panic** stops routed notes and disables the output. Reselect a port after disconnection. MIDI clock sync, patch management and audio capture from plugins are outside this routing feature.

A MIDI cable carries performance data. To include a synth's sound in a WAV, record its line output through an interface, then mute the matching Starline before exporting. Local instrument suppression applies to live monitoring. Offline renders use the project instruments and recorded lanes.

## Select an interface

In **Vocal booth** choose **Audio input** and **Input channel**, then connect. Names may appear after permission. **Mono mix** requests a mono stream. Numbered inputs request enough channels to reach the selected one and use a [channel splitter](https://developer.mozilla.org/en-US/docs/Web/API/BaseAudioContext/createChannelSplitter). Studio offers inputs 1–32, subject to the device and browser. It shows the reported format and Studio rate. Verify the meter with a signal on only the desired channel, especially if the channel count is unknown.

Each lane captures one mono input at a time. Studio stores the dry take at 24 kHz, 16-bit mono for up to 160 seconds. Select **Studio output** for stereo playback. If the browser offers an [output picker](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/selectAudioOutput), **Choose another output** can authorize a new destination. Otherwise use the system route. Verify headphone routing before enabling monitoring.

## Align a recording

1. Lower the output level and disable direct monitoring, software monitoring and any interface mixer return to the same output. Use a compatible line output and line input. Use the same device, channel, sample rate and buffer settings planned for the session.
2. Connect that output to the selected line input. In **Recording alignment**, press **Measure loopback**. Studio sends two quiet sweeps through its master. It accepts consistent returns within 500 ms. An unsuccessful measurement leaves the previous value unchanged. A known delay can also be entered manually.
3. Disconnect the loopback cable before monitoring or recording. Record a short take with count-in. The measured advance applies to new takes. Adjust **Take advance (ms)** on an existing lane, or set it to zero to hear the uncorrected placement. Recheck calibration after changing the route.

The original samples stay intact. Recording alignment moves the take in the arrangement. It cannot shorten headphone monitoring delay. The separate **Timing** fader adds a musical offset. WAV rendering compensates for the [compressor lookahead](https://www.w3.org/TR/webaudio-1.0/#DynamicsCompressorNode) so the vocal lane, bus and master share a sample origin.

## Change tempo or meter

Set the opening BPM and song meter, then open **Recording settings → Tempo and meter map** while paused. Count sixteenths from step 1 across the entire song. Enter a step, BPM or meter, and press **Set change**. Select a listed entry to edit both values together. **Remove** deletes both events at that position. Undo restores them.

For example, set 120 BPM, change to 60 BPM at step 5 and switch to 3/4 at step 9. The first four sixteenths last half a second, the next four last one second and bar 2 starts at 1.5 seconds. In 6/8 the metronome accents two dotted-quarter beats per bar. BPM always counts quarter notes.

Changes apply to playback, clicks, held notes, expression, section-anchored vocals, MIDI and WAV. Meter changes start a bar without resizing the clip or drum pattern. Audio retains its recorded speed. Delay settings and tempo-dependent sound design use the base project tempo. Sky uses whole BPM. Studio supports 48–144 BPM and 4/4, 3/4 and 6/8, with meter changes on whole sixteenths. Whole-arrangement MIDI import retains supported maps. Importing an individual clip keeps the destination timing. MIDI export uses 480 ticks per quarter.

## Hardware checks still open

- Test USB and DIN MIDI with real keys, a sustain pedal and a synth. Compare a recorded return with scheduled attacks, especially after pause, seek and repeated notes. Check disconnect and Panic during held notes.
- Send a distinct tone through each physical input, switch headphone outputs, check channel order and measure repeated loopbacks at the interface's native sample rates. Confirm the take stays aligned after reopening the project.
- Repeat during a long recording and after a route interruption. Check permission denial, unsupported browsers and fallback to system output.

The local tests use simulated MIDI endpoints and generated audio routed through Chrome's Web Audio engine.
