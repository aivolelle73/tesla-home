---
trigger: always_on
description: Core V1 architecture, dependency, and hosting constraints for Tesla Home.
---

# Tesla Home — Architecture & V1 Constraints

These rules apply throughout the Tesla Home repository (adapted from `AGENTS.md` for Google Antigravity):

- **V1 Tech Stack:** Use only HTML, CSS, and vanilla JavaScript. Do not add Node.js, npm, build tools, or framework-generated code.
- **No Unapproved Frameworks or Backend:** Do not introduce a frontend framework or add backend/server-side functionality without explicit user approval.
- **Minimal Dependencies & Local Assets:** Keep dependencies minimal. Use local assets only (no external JavaScript, fonts, analytics, or cookies).
- **Separation of Concerns:** Keep configuration and service data separate from presentation where practical (e.g., `dashboardGroups` in `js/app.js`).
- **GitHub Pages Compatibility:** Keep all file paths and structure compatible with static hosting directly from the repository root on GitHub Pages.
