---
title: "Backburner"
description: "A kanban board that lives entirely inside a single markdown file."
pubDate: 2026-10-02
stack: ["TypeScript", "remark", "chokidar"]
status: "active"
repoUrl: "https://github.com/example/backburner"
liveUrl: "https://backburner.example.com"
accent: "#ff79c6"
---

Backburner reads a markdown file with a few `##` headings as columns and `- [ ]` items as cards, watches it for changes, and serves a drag-and-drop board over it. Drag a card and it rewrites the markdown; edit the markdown and the board updates.

## Why markdown as the database

Every other kanban tool I tried wanted to own my data. Backburner treats the file as the source of truth on purpose, so the board is optional — the file is still just a file, readable in any editor, diffable in git, and syncable with whatever you already sync markdown with.

## Notes

- No accounts, no server-side state beyond the file itself
- Multiple boards are just multiple files
- Checkbox state round-trips losslessly, including nested sub-tasks

## Status

This is what I actually use to track my own project backlog, including the backlog for this website.
