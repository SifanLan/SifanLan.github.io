---
title: "VEMAC: A Flexible-Topology Multi-Agent Collaboration Framework for Reconfigurable Embodied Systems"
description: "How can two robots keep working toward the same goal as they dock into one body and split apart again?"
summary: "Two wheel-legged modules split to explore and pass tight corners, then dock to climb stairs. VEMAC carries the shared map and task progress across these changes."
year: 2026
featured: true
tags: ["Embodied AI", "Multi-Agent Systems", "Modular Robotics", "Isaac Sim"]
cover: "/images/projects/vemac/figure-1.png"
coverFit: "contain"
coverAlt: "Figure 1: the docked robot climbs stairs, and split modules pass a narrow right-angle turn"
videoSlots:
  - title: "Simulation | Full mission"
    kind: "simulation"
    src: "/videos/projects/vemac/simulation-full-mission.mp4"
    poster: "/images/projects/vemac/simulation-full-mission.jpg"
  - title: "Real robot | Stair ascent and split deployment"
    kind: "real"
    src: "/videos/projects/vemac/real-stairs-split-deployment.mp4"
    poster: "/images/projects/vemac/real-stairs-split-deployment.jpg"
  - title: "Real robot | Corner traversal and reassembly"
    kind: "real"
    src: "/videos/projects/vemac/real-corner-reassembly.mp4"
    poster: "/images/projects/vemac/real-corner-reassembly.jpg"
role: "Research Project"
placeholder: false
---

## Project Overview

A pair of wheel-legged modules can cover more ground when moving independently, climb stairs when docked, and negotiate a tight turn by splitting again. The challenge is to keep the same mission going while the robot body, control authority, and available skills change.

## How VEMAC Works

A persistent coordinator assigns work to either two independent agents or one composite agent. During docking or separation, the runtime pauses ordinary commands and waits for sensor confirmation before transferring control. A shared environment service preserves the map, completed goals, and pending tasks, so the newly active agents can pick up the mission and reassess which routes and skills are feasible.

## Simulation and Real-Robot Results

In ten paired Isaac Sim exploration conditions, the two modules achieved 83.92% mean map coverage in 120 seconds when deployed separately, compared with 71.24% when docked, a gain of 12.68 percentage points.

The full-mission simulation shows repeated split and merge cycles. The two hardware demos show the docked robot climbing an outdoor staircase before splitting on the landing, and the modules passing a confined right-angle turn one at a time before reassembling.
