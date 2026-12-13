---
title: "What I learned maintaining a self-hosted RSS reader"
description: "Months of running Quiet Signal unattended, and what actually broke."
pubDate: 2026-11-22
tags: ["quiet-signal", "self-hosting", "rss"]
accent: "#ffb86c"
---

Quiet Signal has been running unattended on a Raspberry Pi for months now, turning a list of feeds into a single daily email. The software hasn't been the maintenance burden. The feeds have.

## Feeds rot quietly

URLs redirect, then 404, then come back with a different content type. None of that looks like a crash — it looks like a feed that just stops updating, which is indistinguishable from a blog that stopped posting until you go check.

## The fix was visibility, not resilience

I didn't need the poller to be cleverer about broken feeds. I needed to know when one went quiet. Adding a "last successful fetch" column and flagging anything over two weeks stale turned an invisible failure mode into a five-minute monthly chore.

## The part that didn't need fixing

The actual digest generation — dedup, formatting, sending — hasn't needed a single change since the first week. Boring software staying boring is the goal, and for once it happened without extra effort.
