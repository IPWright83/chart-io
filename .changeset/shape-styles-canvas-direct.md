---
"@chart-io/core": patch
---

Improved the performance of sketched shapes when rendering to Canvas. Sketches are now drawn straight from the drawing operations rough.js generates, rather than being converted to SVG path data and parsed back again, which removes long pauses while sketched charts animate.
