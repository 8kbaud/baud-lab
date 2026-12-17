# Lepidopteran Entomological Tone Grid

Sparked by the 1913 Lepidoptera Survey Field Notes, this instrument treats butterfly wing spot patterns as a musical step matrix. Each specimen grid row represents a frequency multiplier based on scale distribution.

## Core Mechanic
- **Wing Spot Matrix**: 8-step x 6-frequency grid where clicking cells toggles entomological pins that trigger oscillator tones when the playhead sweeps.
- **Formula**: frequency(row) = baseFreq * pow(1.1892, row)

## How to Play
1. Click 'Initiate Audio Engine' to enable the WebAudio context.
2. Click cells in the specimen grid to place or remove pins.
3. Adjust tempo and envelope decay using the tactile paper dials.
4. Watch the live Risograph oscilloscope render waveform pressure.