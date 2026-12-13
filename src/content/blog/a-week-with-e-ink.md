---
title: "A week with e-ink: what actually works"
description: "Notes from building Moth Light, a desk dashboard that refreshes a few times a day on purpose."
pubDate: 2026-11-01
tags: ["moth-light", "hardware", "e-ink"]
accent: "#f1fa8c"
---

E-ink panels are the opposite of every other screen I own: slow to update, cheap to leave alone, and genuinely pleasant to glance at. Building a dashboard around one meant unlearning most of my instincts about refresh rates.

## Redraw as little as possible

A full refresh flashes black-to-white a few times to clear ghosting, which looks broken if it happens often. The entire design of Moth Light is downstream of that one constraint: batch updates, only touch the regions that changed, and accept that "live" means "a few times a day" here.

## The parts that surprised me

- Partial refreshes avoid the flash but accumulate ghosting, so an occasional full refresh is still necessary
- Contrast in direct sunlight beats any backlit screen I own, no exceptions
- A 1-bit image pipeline is simpler to reason about than I expected — dithering did more work than any clever rendering trick

## What I'd do differently

Start with the partial-refresh budget as a hard constraint from day one, instead of discovering it after the first layout was already built.
