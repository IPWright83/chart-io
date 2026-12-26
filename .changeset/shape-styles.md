---
"@chart-io/core": minor
"@chart-io/react": minor
---

Added shape styles, set once on the theme and applied across every chart: `theme.shape = { cornerRadius, sketch }`. `cornerRadius` rounds the corners of columns, bars, treemap cells, funnel segments, sankey nodes and pie/donut slices (columns & bars only round the end away from the axis, and stacked plots only round the outermost segment). `sketch` gives every shape (including lines, areas, scatter points, links and chords) a hand-drawn look using [rough.js](https://roughjs.com), set it to `true` or configure it with `roughness`, `fillStyle` (`"hachure"`, `"solid"`, `"zigzag"`, `"cross-hatch"`, `"dots"`, `"dashed"` or `"zigzag-line"`) and `strokeWidth`. Both can be combined.

Styles work when rendering to SVG and to Canvas, and animate properly frame by frame as data changes. Sketches are seeded per shape, so they stay stable between renders rather than jittering.

Without a style, plots draw the same primitives as before (e.g. `<rect>` and `<circle>`). Shapes changed by a style are drawn as `<path>` elements instead, with a `data-shape` attribute (`rect`, `circle`, `polygon`, `polyline` or `path`) and their usual geometry attributes (e.g. `x`/`y`/`width`/`height`), so select plot elements by class (e.g. `.column`) rather than by tag if you use styles. Custom plots can support styles by appending their shapes with `shapeElement`. `<Donut>`/`<StackedDonut>` now default their `cornerRadius` to the theme's.
