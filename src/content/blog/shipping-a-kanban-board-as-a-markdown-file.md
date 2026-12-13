---
title: "Shipping a kanban board as a markdown file"
description: "Why Backburner treats a plain markdown file as the database, and what that forced me to get right."
pubDate: 2026-12-05
tags: ["backburner", "tools", "markdown"]
accent: "#ff79c6"
---

Every kanban tool I've tried eventually wants to own the data. You export, sort of, into a format that's never quite the one you started with. Backburner started as an attempt to avoid that by never taking ownership in the first place.

## The file is the app

A Backburner board is a markdown file: `##` headings become columns, `- [ ]` items become cards. The web UI is a view onto that file, not a replacement for it. Open the file in any editor and you're looking at the same board, just without the drag handles.

## What that constraint forced

Treating the file as ground truth meant every UI action had to round-trip through a markdown parser and back without losing information — nested checklists, inline links, trailing whitespace people rely on for alignment. Getting that round-trip lossless took longer than the drag-and-drop interface did.

## Where it's heading

Multiple boards as multiple files was free once the single-file case worked. Syncing those files between machines is deliberately left to whatever you already use to sync files — the project has no opinion on that, and I'd like to keep it that way.
