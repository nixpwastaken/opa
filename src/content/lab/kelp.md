---
title: "Kelp"
description: "Full-text search for static sites that doesn't touch a server."
pubDate: 2026-09-14
stack: ["JavaScript", "WebAssembly", "FlexSearch"]
status: "active"
repoUrl: "https://github.com/example/kelp"
accent: "#8be9fd"
---

Kelp builds a compact search index at build time and ships it as a static asset, so searching a site never leaves the browser. It's the search this very site uses on the blog and lab pages.

## How it works

A build step walks the site's content, tokenizes it, and serializes an index to a `.kelp` file a few hundred kilobytes in size for a site this size. The client loads that file once and queries it entirely offline.

## Trade-offs

- Index size grows with content, so it's tuned for personal sites and docs, not large catalogs
- No typo tolerance yet beyond simple stemming
- Works identically with JavaScript disabled, after a no-JS form-based fallback kicks in

## Status

Stable enough that I stopped tinkering with it, which for a side project is the highest compliment I give.
