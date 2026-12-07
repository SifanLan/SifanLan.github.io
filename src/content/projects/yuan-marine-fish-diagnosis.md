---
title: "Yu'an — Marine Fish Diagnosis System for Responding to Nuclear Wastewater"
description: "An intelligent aquaculture system combining environmental sensing, adaptive regulation, remote control, and visual fish health diagnosis."
summary: "A 2024 embedded systems project built around STM32 and RT-Thread for fine-grained marine aquaculture management."
year: 2024
status: "Project completed"
featured: true
tags: ["Embedded Systems", "STM32", "RT-Thread", "Computer Vision", "IoT"]
cover: "/images/projects/yuan/prototype.png"
coverAlt: "Yu'an prototype with an aquarium, camera module, environmental sensors, and local control display"
award: "National Third Prize · 7th China College Students Embedded Chip and System Design Competition"
videoSlots:
  - title: "System Demonstration"
    src: "/videos/projects/yuan/project-demo.mp4"
    poster: "/images/projects/yuan/prototype.png"
mediaGallery:
  - title: "System Architecture"
    src: "/images/projects/yuan/system-architecture.png"
    alt: "Architecture diagram showing the sensors, STM32 and RT-Thread processing, computer vision, Wi-Fi cloud connection, and user interface"
  - title: "National Third Prize Certificate"
    src: "/images/projects/yuan/award-certificate.png"
    alt: "National third prize certificate for the Yu'an project in the 2024 embedded chip and system design competition"
role: "Team Member"
team: "Nanchang University"
placeholder: false
---

## Project Overview

“Yu'an” is a marine fish diagnosis and aquaculture management system designed in response to concerns about nuclear wastewater. Built around an STM32 main controller and the domestic RT-Thread operating system, the system measures the aquaculture environment, performs adaptive regulation, supports remote control, and uses computer vision to assist with external disease diagnosis in fish.

## System / Architecture

The sensing layer combines a camera with water temperature, water level, turbidity, and dissolved oxygen sensors. STM32 collects the environmental data, while RT-Thread coordinates data acquisition and transmission. The vision pipeline uses an Edge Impulse training workflow, a TensorFlow Lite model, and OpenMV hardware for localized image processing and object detection.

## Connected Management

Processed sensor and visual data can be transmitted through Wi-Fi to the Alibaba Cloud IoT platform. The cloud layer supports data storage, integration, and analysis, while the user-facing system provides management and warning functions for remote aquaculture monitoring.

## Key Capabilities

- Aquaculture environment measurement and adaptive regulation
- Remote monitoring and control
- Visual recognition for external fish health diagnosis
- Integrated environmental and visual data management

## Competition & Recognition

The project received the National Third Prize in the chip application track national finals of the 7th China College Students Embedded Chip and System Design Competition in 2024.
