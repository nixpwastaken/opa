---
title: "Procedural pixel art, three different ways"
description: "Mirrored noise, rule-based growth, and palette remapping, compared using Pixel Loom."
pubDate: 2026-06-30
tags: ["pixel-loom", "generative-art", "game-dev"]
accent: "#ff80bf"
---

Pixel Loom generates placeholder sprites for game jams using three different approaches, and building all three in one tool made it easy to compare them directly.

## Mirrored noise

Fill half a canvas with structured noise, mirror it, and you get something that reads as a creature or icon almost for free. It's the fastest of the three and the one most likely to produce something usable on the first try, but results tend to look similar to each other after a few dozen generations.

## Rule-based growth

Branching and clustering rules — grow a line, occasionally fork, stop when a boundary is hit — produce much more varied results and are a better fit for plants and rocks than for creatures. The trade-off is tuning: small rule changes have outsized effects on the output.

## Palette remapping

The cheapest trick of the three: take an existing sprite and remap its palette by hue, value, or a fixed swap table. It doesn't generate new shapes, but for "I need five recolored variants of this one enemy" it's hard to beat on speed.

## Which one I actually use

Mirrored noise for anything I need right now, rule-based growth when I have an afternoon to tune it, and palette remapping whenever a shape already exists and just needs variety.
