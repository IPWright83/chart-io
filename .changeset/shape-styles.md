---
"@chart-io/core": minor
"@chart-io/react": minor
---

Added shape styles, set once on the theme and applied across every chart: `theme.shape = { cornerRadius, sketch }`. `cornerRadius` rounds the corners of columns, bars, treemap cells, funnel segments, sankey nodes and pie/donut slices (columns & bars only round the end away from the axis, and stacked plots only round the outermost segment). `sketch` gives every shape (including lines, areas, scatter points, links and chords) a hand-drawn look using [rough.js](https://roughjs.com), set it to `true` or configure it with `roughness`, `bowing`, `fillStyle` (`"hachure"`, `"solid"`, `"zigzag"`, `"cross-hatch"`, `"dots"`, `"dashed"` or `"zigzag-line"`), `hachureGap`, `hachureAngle`, `fillWeight`, `strokeWidth` and `disableMultiStroke`. Both can be combined.

Styles work when rendering to SVG and to Canvas, and animate properly frame by frame as data changes. Sketches are seeded per shape, so they stay stable between renders rather than jittering.

To support this, plots now draw their shapes as `<path>` elements with a `data-shape` attribute (`rect`, `circle`, `polygon`, `polyline` or `path`) that keep their usual geometry attributes (e.g. `x`/`y`/`width`/`height`). A shared shape generator turns that geometry into the styled `d`, so new plots get styles for free. If you were selecting plot elements by tag name (e.g. `rect.column`), select them by class (e.g. `.column`) instead. `<Donut>`/`<StackedDonut>` now default their `cornerRadius` to the theme's.
