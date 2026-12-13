---
title: "Pixel Loom"
description: "A procedural pixel-art generator for quick game-jam placeholder sprites."
pubDate: 2026-04-11
stack: ["JavaScript", "Canvas API"]
status: "experiment"
repoUrl: "https://github.com/example/pixel-loom"
liveUrl: "https://pixel-loom.example.com"
accent: "#ff80bf"
---

Pixel Loom generates small symmetrical pixel-art sprites from a random seed — creatures, icons, rocks, plants — so a game jam doesn't stall out waiting on real art.

## The approach

It builds a sprite from a half-canvas and mirrors it, the same trick used by classic alien-invader generators, then layers a palette and a handful of symmetry-breaking rules (eyes, limbs, asymmetric damage) on top so results don't look too uniform.

## Three ways it generates art

1. Mirrored noise fields, for creatures and icons
2. Rule-based growth (branching, clustering) for plants and rocks
3. Palette remapping of an existing sprite, for quick recolors

## Status

Good enough for jam placeholders. Not trying to replace a real artist, and it says so in its own README.
