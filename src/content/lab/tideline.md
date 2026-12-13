---
title: "Tideline"
description: "A habit tracker that keeps all of its data on your device, no account required."
pubDate: 2026-08-21
stack: ["Svelte", "IndexedDB", "PWA"]
status: "active"
liveUrl: "https://tideline.example.com"
accent: "#50fa7b"
---

Tideline tracks a handful of daily habits and draws them as a tideline-style streak graph. It installs as a PWA, works fully offline, and never phones home — there's no account to make because there's no server to make one on.

## Design goals

- Opening the app and marking a habit done should take under two seconds
- Nothing is ever synced anywhere unless you explicitly export it
- The streak graph should be honest about missed days instead of hiding them

## What's next

A manual export/import flow for moving between devices, since "no server" also means "no built-in sync."

## Status

In daily use. The export flow above is the main thing keeping it off a proper 1.0 tag.
