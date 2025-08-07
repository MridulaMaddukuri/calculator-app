# Calculator App

A minimal, accessible calculator built with vanilla HTML/CSS/JS.

## Run locally

Open `index.html` in your browser. No build step required.

## Usage

- Click buttons to build an expression, then press `=` to evaluate.
- Keyboard:
  - Numbers `0-9` and `.` for decimals
  - Operators `+`, `-`, `*`, `/`
  - `Enter` or `=` to evaluate
  - `Escape` for AC (clear)
  - `%` for percent; `±` via the button
- Examples:
  - `12 + 7 * 3 =` → `33`
  - `10 / 4 =` → `2.5`
  - `50 %` → `0.5`

## Screenshots

Add your screenshots into `assets/` and name them like `screenshot-1.png`, `screenshot-2.png`.

![Calculator screenshot 1](assets/screenshot-1.png)
![Calculator screenshot 2](assets/screenshot-2.png)

## Demo (GIF)

Place a demo GIF at `assets/demo.gif` and it will render here:

![Calculator demo](assets/demo.gif)

Quick way to create a GIF from a screen recording on macOS:

```bash
# 1) Record a short .mov with QuickTime Player (File → New Screen Recording)
# 2) Convert to GIF with ffmpeg (brew install ffmpeg if needed)
ffmpeg -i demo.mov -vf "fps=20,scale=600:-1:flags=lanczos" -c:v gif assets/demo.gif
```

## Features

- Keyboard support (numbers, + - * /, Enter, Escape, %)
- Operator precedence handled correctly
- AC, ±, %, and equals
- Responsive layout

## Notes

- Division by zero yields `Error`.
