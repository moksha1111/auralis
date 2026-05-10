# Auralis — premium audio e-commerce with drag-reveal slider

> Premium audio store with a vertical drag-reveal slider that clip-paths between layered headphone shots.

**[Live demo →](https://auralis-3nb6.onrender.com)**

![preview](docs/preview.gif)

## What it does

A boutique audio store: hero, drag-reveal product showcase, collection grid, product detail, and cart. The headline interaction is a vertical drag handle that reveals a second product image beneath the first via animated `clip-path`.

## Tech

React 18 · Vite · Tailwind CSS v3

## Highlights

- Vertical drag-reveal slider built on layered images and an animated `clip-path: inset()` mask
- Pointer + touch handlers for smooth drag with momentum-easing on release
- Editorial product layouts and refined dark palette
- Scroll-fade reveal animations via `IntersectionObserver`

## Run locally

```bash
npm install
npm run dev    # http://localhost:5195
```
