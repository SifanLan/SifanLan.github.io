---
title: "Diffusion Policy: An Intuitive Introduction"
date: 2026-09-10
summary: "Why iterative denoising is a useful way to model multimodal robot action distributions."
category: "Robotics"
tags: ["Diffusion Policy", "Robot Learning", "Imitation Learning"]
featured: true
draft: false
language: "en"
---
## TL;DR

Diffusion policies generate robot actions by iteratively refining noise into coherent trajectories. This is especially useful when demonstrations contain several valid ways to perform the same task.

## Why It Matters

A mean-squared-error policy can average distinct behaviors into an action that is not useful at all. Diffusion models can preserve multiple modes in the action distribution.

## Core Idea

The policy learns to reverse a noising process conditioned on observations. At inference time, it starts with a noisy action sequence and denoises it into an executable plan.

## My Understanding

The key benefit is not "generating" actions in the creative sense. It is representing ambiguity without collapsing every valid strategy into one average trajectory.

## Open Questions

- How much inference latency is acceptable for reactive control?
- When does multimodality matter more than model simplicity?

## Takeaways

- Action distributions are often multimodal.
- Action chunks can improve temporal consistency.
- Receding-horizon execution keeps the policy responsive.
