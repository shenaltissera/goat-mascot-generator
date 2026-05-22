# Goat Mascot Generator

A React + Vite avatar generator based on the alpaca image generator idea, rebuilt with a goat mascot style.

## Features

- Layered SVG goat assets
- Random goat generator
- Trait controls for background, coat, horns, ears, eyes, mouth, beard, tail, and accessories
- PNG download using `html-to-image`
- Includes your goat mascot reference images in `public/reference/`

## Run locally

```bash
npm install
npm run dev
```

Then open the local Vite URL in your browser.

## Build

```bash
npm run build
```

## Asset structure

```txt
public/goat/
  backgrounds/
  body/
  horns/
  ears/
  eyes/
  mouth/
  beard/
  tail/
  accessories/
```

Add new transparent SVG/PNG layers into these folders, then add the file names in `src/main.jsx` inside the `config` object.
