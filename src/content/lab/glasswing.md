---
title: "Glasswing"
description: "A tiny in-browser playground for writing and sharing WebGL shaders."
pubDate: 2026-05-27
stack: ["WebGL", "GLSL", "Vite"]
status: "experiment"
repoUrl: "https://github.com/example/glasswing"
liveUrl: "https://glasswing.example.com"
accent: "#ff5555"
---

Glasswing is a single-page editor for fragment shaders: write GLSL on the left, see it rendered full-screen on the right, and share the result as a URL with the shader source baked into the fragment identifier.

## Scope, on purpose

This isn't trying to be Shadertoy. It's a scratchpad for the handful of shader tricks I actually reach for — noise fields, simple raymarching, a few post-processing passes — kept small enough that I can read the whole codebase in an afternoon.

## Notes

- Shares via URL fragment, so nothing is stored server-side
- A small library of reusable noise and SDF functions, documented inline
- Render loop pauses automatically when the tab isn't visible

## Status

An experiment I come back to every few months when I want to play with a new effect.
