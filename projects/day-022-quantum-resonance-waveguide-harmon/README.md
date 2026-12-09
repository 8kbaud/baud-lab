# Phosphor Mirror Lissajous Trace

Inspired by ancient shih-shih box inlays and vintage analog vector oscilloscopes.

## The Mechanic
Two orthogonal harmonic oscillators compute Lissajous coordinates: `x = A * sin(omegaX * t + phaseX)` and `y = B * cos(omegaY * t + phaseY)`. Dragging on the canvas dynamically alters the frequency multipliers and phase offsets.

## Interaction
- **Click & Drag**: Perturbs carrier frequencies and shifts trace phase.
- **Control Panel**: Adjust phosphor decay persistence, grid scale, and harmonic frequency ratios.