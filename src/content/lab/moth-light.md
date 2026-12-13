---
title: "Moth Light"
description: "An e-ink dashboard for a Raspberry Pi, built for a desk, not a wall."
pubDate: 2026-10-30
stack: ["Python", "Pillow", "Raspberry Pi Zero", "Waveshare e-paper"]
status: "active"
repoUrl: "https://github.com/example/moth-light"
accent: "#f1fa8c"
---

Moth Light drives a small e-paper panel sitting on my desk. It refreshes a handful of times a day with the day's agenda, the weather, and whichever habit I'm currently tracking in Tideline.

## The constraint that shaped it

E-ink panels flash and ghost on every full refresh, so the whole project is really an exercise in deciding what's worth redrawing and how rarely. Most dashboards update everything; this one updates almost nothing.

## Pipeline

1. A cron job on the Pi renders a 1-bit PNG with Pillow
2. The panel driver pushes only the regions that changed
3. A tiny status LED blinks once per successful refresh, so I know it's alive without looking at the screen

## Status

Running on my desk since early autumn. Battery life on the battery-backed version is still an open question.
