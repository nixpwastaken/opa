---
title: "Offline-first isn't a feature, it's a constraint"
description: "What Tideline and Driftwood taught me about designing for no network at all, not just a flaky one."
pubDate: 2026-08-08
tags: ["tideline", "driftwood", "offline"]
accent: "#50fa7b"
---

"Offline-first" is usually sold as a feature: the app still works on a bad connection. Building Tideline and Driftwood taught me it's better treated as a constraint applied from the start, not a resilience layer added at the end.

## Resilience vs. constraint

A resilience layer assumes a server exists and the app copes when it's unreachable. A constraint assumes no server exists at all. Those lead to different architectures — the second one never has a "sync succeeded" code path to fall back from, because there's no sync to succeed or fail.

## Where it paid off

Tideline's data model — a local, append-only log of habit check-ins — exists because "no server" meant there was never a reason to design around overwriting state. Append-only turned out to be simpler, not harder, than the mutable model I'd have reached for with a backend in the picture.

## Where it cost me

Driftwood's peer discovery problem, covered in its own project notes, is the other side of this: some problems a server solves for free become genuinely hard without one. The constraint is real, not just a framing exercise.
