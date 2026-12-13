---
title: "Six small WebGL shaders worth stealing"
description: "The reusable noise and post-processing passes that live in Glasswing's shader library."
pubDate: 2026-05-02
tags: ["glasswing", "webgl", "glsl"]
accent: "#ff5555"
---

Glasswing's shader library is small on purpose — a handful of functions I reach for constantly instead of a sprawling collection I'd never fully remember. Here are the six that get reused the most.

## The noise functions

A 2D value-noise function and a simple fractal-brownian-motion wrapper around it cover most "make this look organic" requests on their own. Neither is fancy; both are fast enough to run per-pixel without a lookup texture.

## The SDF primitives

Signed-distance functions for a circle, a box, and a line segment, plus smooth-min for blending them, are enough to raymarch a surprising range of simple scenes without reaching for a full 3D pipeline.

## The post-processing pair

A chromatic-aberration pass and a vignette round out the library. Neither does anything clever; both do a disproportionate amount of work making an otherwise flat render look intentional.

## Why keep the library this small

Every function in it earns its place by getting reused across multiple shaders in the playground. The moment one stops getting reused, it's a candidate for deletion, not for "keeping around just in case."
