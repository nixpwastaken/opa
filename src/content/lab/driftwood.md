---
title: "Driftwood"
description: "An offline-first note sync engine that merges without a central server."
pubDate: 2026-02-19
stack: ["Rust", "CRDTs", "libp2p"]
status: "archived"
repoUrl: "https://github.com/example/driftwood"
accent: "#6272a4"
---

Driftwood syncs plain-text notes between devices using CRDTs over a peer-to-peer transport, so two devices that haven't seen each other in weeks can still merge cleanly when they finally connect.

## What it got right

Conflict-free merging actually worked, even across long offline stretches. Peer discovery on a local network was close to instant.

## What it got wrong

Peer discovery across the open internet, without a server to introduce peers, turned out to need more infrastructure than the "no server" premise could justify. NAT traversal ate most of the project's remaining time.

## Status

Archived. The CRDT merge core is still the part I'm proudest of, and pieces of it live on in Backburner.
