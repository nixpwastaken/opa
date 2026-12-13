---
title: "Nebula CLI"
description: "A themeable terminal dashboard generator for anything that outputs JSON."
pubDate: 2026-11-18
stack: ["Rust", "ratatui", "JSON Schema"]
status: "active"
repoUrl: "https://github.com/example/nebula-cli"
liveUrl: "https://nebula-cli.example.com"
accent: "#bd93f9"
---

Nebula CLI turns a JSON feed into a live terminal dashboard without writing any layout code. Point it at a command, a file, or an HTTP endpoint, describe the panels you want in a small TOML file, and it redraws itself whenever the data changes.

## Why I built it

I kept writing one-off `watch` scripts to eyeball the same three or four numbers during deploys. Nebula CLI is the version of that habit that didn't need rewriting every time.

## What's in it

- A panel system (`sparkline`, `gauge`, `table`, `log`) driven entirely by config
- Hot-reloading themes, so a palette change doesn't need a rebuild
- A plugin hook for custom panel types, used here for a Dracula-matched theme

## Status

Actively used for my own deploy dashboards. The plugin API is still shifting, so treat it as pre-1.0.
