# Requirements

## Product goal

Tesla Home is a personal web dashboard optimized primarily for use in the
browser of a 2023 Tesla Model Y. It should provide a clear, touch-friendly home
screen suited to the vehicle's 15-inch landscape display.

V1 provides a compact launcher for frequently used navigation, charging,
weather, and news services.

## V1 services

- **Navigation:** Waze, Google Maps, and A Better Routeplanner (ABRP).
- **Charging:** Laadmiskaart (laadimiskaart.ee) and PlugShare.
- **Utility:** Yr weather and ERR news.

## V1 constraints

- Use HTML, CSS, and vanilla JavaScript only.
- Do not use React, Vue, Node.js, npm, frameworks, or build tools.
- Do not use backend services or add server-side functionality.
- Keep the site directly deployable to GitHub Pages.
- Optimize the interface for a Tesla Model Y 15-inch landscape touchscreen.
- Use large touch targets and a dark interface.
- Prioritize fast loading and minimal dependencies.
- Keep configuration and data separate from presentation where practical.
- Open service links in the same browser tab using normal HTTPS web URLs.
- Show the current local time using a 24-hour clock.
- Use local assets only: no external fonts, UI libraries, analytics, or cookies.
- Avoid unnecessary scrolling on the primary Tesla landscape display while
  remaining usable on desktop and phone screens.
