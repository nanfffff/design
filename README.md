# Focus Light Timer

A tiny, dependency-free traffic-light timer for study sessions, classroom routines, meetings, and focused work.

The light stays **green** while plenty of time remains, turns **yellow** for the final 20%, and turns **red** when time is up.

## Features

- 5, 15, 25, and 45 minute presets
- Custom duration in minutes
- Start, pause, resume, and reset
- Visual red / yellow / green status
- Progress bar and completion beep
- No build step and no external dependencies

## Run locally

Open `index.html` in a browser, or serve the folder with any static file server:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Test

Requires Node.js 18 or newer:

```bash
node --test
```

## Project structure

```text
.
├── index.html
├── styles.css
├── timer.js
└── test/
    └── timer.test.js
```

## License

MIT
