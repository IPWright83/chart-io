---
"@chart-io/core": patch
"@chart-io/react": patch
---

Fixed solid sketches (`sketch: { fillStyle: "solid" }`) in SVG. Stacked areas no longer lose a series when the data changes, translucent fills (e.g. Radar) stay translucent, and outlines follow the opacity and position of their shape.
