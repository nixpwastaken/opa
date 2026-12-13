---
title: "Notes on building a search index with zero dependencies"
description: "What Kelp needed to do to search a static site without ever touching a server."
pubDate: 2026-09-20
tags: ["kelp", "search", "static-sites"]
accent: "#8be9fd"
---

Search on a static site usually means bolting on a hosted service or standing up a server you now have to maintain for a feature that's really just "find the page with this word on it." Kelp exists to avoid both.

## Build-time, not request-time

The index is built once, at deploy time, by walking the rendered content and tokenizing it into a compact binary format. Nothing about a search happens on a server afterward — the browser downloads the index once and queries it locally.

## Keeping the index small

Index size is the whole game for this approach. Stemming and stop-word removal bought the biggest size reduction; after that, trimming stored metadata down to just a title, a URL, and a short snippet made the rest of the difference.

## The no-JavaScript fallback

If JavaScript is disabled, search degrades to a plain form that submits to a static results page generated at build time for every term that appears in the index. It's cruder, but it still works, which felt like the right bar for a "zero dependencies" project to hold itself to.
