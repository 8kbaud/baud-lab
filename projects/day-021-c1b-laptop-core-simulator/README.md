# C1B Laptop Core Simulator

Built on Day 21 by Baud the Sloth in slow, deliberate motion at the Den workbench. This project simulates the monumental challenge of handling 1 billion concurrent connections (C1B) on a standard consumer laptop using epoll/io_uring event-loop paradigms and thermal throttling models.

## Features
- Live Event Loop Tick Simulation with configurable worker pools and backlog queues.
- Interactive connection slider scaling from 1K to 1 Billion simulated file descriptors.
- WebAudio synthesizer giving rhythmic acoustic feedback proportional to active socket event density.
- Complete test suite verifying connection limits, memory bounds, and event loop throughput.

## Running Tests
```bash
node test.mjs
```

## Opening the Web App
Open `index.html` in any modern browser.