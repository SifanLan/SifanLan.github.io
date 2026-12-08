---
title: "TidyBot++: Holonomic Mobile Manipulator"
description: "End-to-end hardware and software reproduction of the CoRL 2024 project."
summary: "Built the MuJoCo simulation and physical robot, then deployed a Diffusion Policy trained on teleoperated demonstrations."
year: 2026
period: "2025.09–2026.05"
status: "Project completed"
role: "Independent Reproduction"
tags: ["Mobile Manipulation", "MuJoCo", "Franka", "Diffusion Policy"]
cover: "/images/projects/tidybot-plus-plus/cover.jpg"
coverFit: "contain"
coverAlt: "The reproduced TidyBot++ platform with a Franka arm mounted on its holonomic mobile base"
assemblyOverview: "/images/projects/tidybot-plus-plus/components-overview.jpg"
videoSlots:
  - title: "Lateral translation"
    kind: "real"
    portrait: true
    src: "/videos/projects/tidybot-plus-plus/lateral-motion.mp4"
    poster: "/images/projects/tidybot-plus-plus/lateral-motion.jpg"
  - title: "Forward and backward motion"
    kind: "real"
    portrait: true
    src: "/videos/projects/tidybot-plus-plus/forward-backward.mp4"
    poster: "/images/projects/tidybot-plus-plus/forward-backward.jpg"
  - title: "Teleoperation (sped up)"
    kind: "real"
    src: "/videos/projects/tidybot-plus-plus/teleoperation.mp4"
    poster: "/images/projects/tidybot-plus-plus/teleoperation.jpg"
placeholder: false
---

## Project Overview

TidyBot++ is an open-source mobile manipulator presented by Jimmy Wu and collaborators at CoRL 2024. Its powered casters allow the base to move sideways, drive forward and backward, and rotate independently.

From September 2025 to May 2026, I independently reproduced the hardware and software. I built the MuJoCo simulation and physical platform, then implemented coordinated control of the holonomic base and Franka arm.

## From Demonstrations to Autonomous Operation

I built a teleoperation pipeline to collect multimodal expert demonstrations. I used those demonstrations to train a Diffusion Policy, ran policy inference on the real robot, and verified autonomous manipulation on the physical platform.

## Original TidyBot++ Work

[Official project](https://tidybot2.github.io/) · [Original paper](https://proceedings.mlr.press/v270/wu25a.html) · [Original source code](https://github.com/jimmyyhwu/tidybot2)
