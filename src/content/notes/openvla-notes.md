---
title: "Notes on OpenVLA"
date: 2026-09-04
summary: "A reading log focused on open vision-language-action models, tokenized control, and adaptation."
category: "Vision-Language-Action"
tags: ["OpenVLA", "VLA", "Papers"]
featured: false
draft: false
language: "en"
---
## TL;DR

These are evolving reading notes on OpenVLA and the design choices that make an open generalist policy useful for downstream robot experiments.

## Why It Matters

Open models make it possible to inspect training assumptions, reproduce results, and test adaptation methods rather than treating the policy as an opaque endpoint.

## Core Idea

The system maps vision and language context to tokenized robot actions. The practical questions concern data mixture, embodiment transfer, and efficient fine-tuning.

## My Understanding

The most important contribution is an inspectable baseline around which researchers can build comparable experiments.

## Open Questions

- What representations transfer between very different robot morphologies?
- Which layers should be adapted for a new manipulation domain?

## Takeaways

- Openness improves experimental clarity.
- Action tokenization is a consequential interface choice.
- Adaptation cost matters for research accessibility.
