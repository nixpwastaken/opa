---
title: "Quiet Signal"
description: "A self-hosted RSS reader that mails you a single digest instead of a feed to scroll."
pubDate: 2026-07-09
stack: ["Go", "SQLite", "cron"]
status: "active"
repoUrl: "https://github.com/example/quiet-signal"
accent: "#ffb86c"
---

Quiet Signal polls a list of feeds, deduplicates against what it's already sent, and mails one digest a day instead of leaving an inbox of unread items to feel guilty about. There's no reading interface at all — email is the interface.

## Why a digest instead of a reader

Every RSS reader I used became another unread-count badge demanding attention. Collapsing a day's worth of feeds into one email, read once over coffee, removed the badge entirely.

## Under the hood

- A single Go binary and a SQLite file; the whole thing runs on a Raspberry Pi
- Digest formatting is a Go template, easy to reskin
- Feed health (dead URLs, broken XML) is tracked so stale feeds get flagged, not silently dropped

## Status

Running unattended for several months. The main maintenance has been pruning feeds that went quiet.
