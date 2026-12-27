# @chart-io/core

## 0.22.0

### Minor Changes

- 764e8d79: Added shape styles, set once on the theme and applied across every chart: `theme.shape = { cornerRadius, sketch }`. `cornerRadius` rounds the corners of columns, bars, treemap cells, funnel segments, sankey nodes and pie/donut slices (columns & bars only round the end away from the axis, and stacked plots only round the outermost segment). `sketch` gives every shape (including lines, areas, scatter points, links and chords) a hand-drawn look using [rough.js](https://roughjs.com), set it to `true` or configure it with `roughness`, `fillStyle` (`"hachure"`, `"solid"`, `"zigzag"`, `"cross-hatch"`, `"dots"`, `"dashed"` or `"zigzag-line"`) and `strokeWidth`. Both can be combined.

  Styles work when rendering to SVG and to Canvas, and animate properly frame by frame as data changes. Sketches are seeded per shape, so they stay stable between renders rather than jittering.

  Without a style, plots draw the same primitives as before (e.g. `<rect>` and `<circle>`). Shapes changed by a style are drawn as `<path>` elements instead, with a `data-shape` attribute (`rect`, `circle`, `polygon`, `polyline` or `path`) and their usual geometry attributes (e.g. `x`/`y`/`width`/`height`), so select plot elements by class (e.g. `.column`) rather than by tag if you use styles. Custom plots can support styles by appending their shapes with `shapeElement`. `<Donut>`/`<StackedDonut>` now default their `cornerRadius` to the theme's.

## 0.21.0

### Minor Changes

- fa05d6d5: Added `<Heatmap>`, a grid of cells - one per `rows`/`columns` combination in the data - colored by `value` along a sequential (or diverging) scale. It's a self-contained chart, but unlike `<Treemap>`/`<Sankey>`/`<Chord>` it composes `<XYChart>` plus real `<XAxis>`/`<YAxis>` internally, since it always needs both a row and a column axis.

  Set `pivotable` to let the user switch, via the "Pivot" action on the chart's right-click `<ContextMenu>`, between the full grid and two stacked-bar-chart layouts sharing the same cells: `"rows"` collapses the column axis into a linear scale, stacking each row's cells into a single horizontal bar; `"columns"` does the same collapsing the row axis instead, stacking each column's cells into a vertical bar. Every cell is keyed by its row/column pair, so switching layouts transitions each one to its new position/size rather than re-creating it - this pivot state lives in the store, the same way `<Treemap zoomable>`'s zoom state does.

  Pass an odd-length `colors` palette (3, 5, ...) - e.g. for a correlation matrix - and the color scale centers on 0 instead of the data's own midpoint, so equal-and-opposite values get equally saturated, opposite colors.

  In the full grid layout, the color scale shows as a gradient bar embedded at the bottom of the chart's `<Legend>` - the same convention a `<ZAxis>`'s size legend uses - via a new `useColorLegend` hook and `colorLegend`/`setColorLegend`/`clearColorLegend` store state in `@chart-io/core`, rather than a fixed element positioned under the plot.

  Also adds chart-level pivot state (`pivotable`/`pivot`, mirroring `zoomable`/`zoom`) to `@chart-io/core`, and wires the previously-stubbed "Pivot" `<ContextMenu>` action up to it - hovering it reveals "rows" and "columns" sub-segments that switch a pivotable chart straight to that layout (the current layout's slot becomes a cancel back to the grid), and it's disabled otherwise. To support this, `IContextMenuItem.activeSegments` now takes selectable sub-items (`IContextMenuSubItem`, each with its own `label`/`icon`/`onSelect`) rather than bare icons, and an item with `activeSegments` acts purely as a parent - clicking its own wedge selects nothing. `pivot` is generic to whichever axis is collapsed (`"x"` | `"y"` | `undefined` for the full grid), not tied to `<Heatmap>`'s own `rows`/`columns` vocabulary, so other chart types can reuse the same store state and `<ContextMenu>` action.

## 0.20.0

### Minor Changes

- 904c3c2e: Fixed a `<ParallelCoordinates>` bug where hovering/clicking a row that a brush had faded out (via `BRUSHED_OUT_OPACITY`) still triggered its tooltip/`onMouseOver`/`onClick` - on Canvas this was especially visible, since the virtual hit-test canvas always hit-tests at full opacity/a widened stroke (see `renderPolyline`), so a brushed-out row could be "picked up" well beyond where it's actually visible. A brushed-out row now stays purely visual - it's still drawn faded for context, but no longer responds to any interaction. Added Storybook stories demonstrating brushing on Canvas, including with a 10,000-row dataset to exercise Canvas's progressive/batched rendering (`PROGRESSIVE_RENDER_THRESHOLD`) while brushing.

  Fixed a `<LegendOverlay>` bug where picking the Legend up to drag it also resized it - the drag-mode `positionStyle` substituted generic, direction-agnostic `maxWidth`/`maxHeight` for whatever direction-specific clamp (`getLegendMaxDimensions`) it was rendered with while docked, and since the Legend has no explicit size of its own (just those max values), the mismatch reflowed/clipped it the instant it was grabbed. Its on-screen size is now pinned to whatever it was at pickup for the duration of the drag, so only its position follows the pointer.

  Added a general mechanism for permanently excluding a datum from a chart: `chartActions.hideDataPoint`/`chartActions.clearHiddenData`, backed by `chartSelectors.data`, which now excludes any hidden datum for every plot/axis/scale that reads through it - unlike `chartActions.setFilter` (a `<ParallelCoordinates>` axis brush), a hidden datum is removed outright rather than faded. This wires up the previously-stubbed "Hide data point" `<ContextMenu>` action, and a new `useDatumContextMenu` hook lets a plot's own mark open a "datum" `<ContextMenu>` on left-click, alongside whatever its own `onClick` prop already does (`<ContextMenuOverlay>`'s default `getItems` now shows `getDefaultDatumItems` for that context automatically) - right-clicking a mark is left alone, reserved for the chart's own background menu. Supported on `<Scatter>`, `<Bar>`/`<GroupedBar>`/`<StackedBar>`, `<Column>`/`<GroupedColumn>`/`<StackedColumn>`, `<Pie>`/`<Donut>`, `<Line>`/`<Area>`/`<StackedArea>`, `<Radar>` (hides the whole series, its only natural granularity), `<RadialArea>`, `<Treemap>`, `<CirclePacking>` (leaf nodes only - a branch/group node has no single real datum to hide), `<WordCloud>` and `<Funnel>` - not `<ParallelCoordinates>`, which already has its own, more targeted brush-based filtering. The background "Reset filters" `<ContextMenu>` action (now also included in `getDefaultBackgroundItems`, alongside the existing `<ParallelCoordinates>`-specific one) clears hidden data too.

## 0.19.0

### Minor Changes

- 956ea3e5: Fixed `<ContextMenuOverlay>` opening on every click anywhere in the chart, including on top of plot marks and other interactive elements - it now only opens on a right-click of the chart's actual background (the bare `<svg>`, or the invisible hit-target rect `<XYChart>`/`<RadialChart>` render behind everything else), suppressing the browser's native context menu for just that click. A right-click elsewhere (a bar, a line, an axis brush, ...) is left alone.

  Added a "Reset filters" action (`createResetFiltersAction`, with a new `contextMenuIcons.resetFilters` icon) that clears every filter set via `chartActions.setFilter` - shown disabled while nothing is filtered.

- 956ea3e5: Added `<ParallelCoordinates>`, showing one line per row of `data`, connecting a point for each field in `dimensions` across a set of independently-scaled vertical axes, one per dimension. Unlike an XY chart (fixed at two axes), it supports any number of dimensions, the same way each spoke of a `<Radar>` is scaled to its own field's domain.

  `<ParallelCoordinates>` is a self-contained chart - it accepts chart-level props like `data`/`width`/`height` directly, since it only ever has a single plot. It composes a `<ParallelCoordinatesPlot>` (the lines) with a new `<ParallelAxis>` per dimension (ticks, labels and brushes) as separate chart-level children, the same way `<XYChart>` composes a plot with its own `<XAxis>`/`<YAxis>`. Like other plots, it supports rendering to Canvas via `useCanvas`, with rendering automatically batched into progressive passes for large datasets; `<ParallelAxis>` is always rendered as SVG regardless, since brushing needs real, draggable DOM elements.

  Each axis can be dragged (`d3.brushY`) to filter rows by their value on that dimension. Brushing is backed by a new generic, reusable Redux mechanism - `chartActions.setFilter({ field, value })`/`chartSelectors.filters` - rather than being wired up bespoke to this one chart; selections on multiple axes combine, and read `chartSelectors.filters` to react to the current selection from outside the chart. Right-clicking the chart's background opens a radial context menu (see `<ContextMenuOverlay>`) with a "Reset filters" action that clears every axis' selection in one go, alongside "Hide"/"Show legend" - set `contextMenu={false}` to turn it off. Set `color` to color rows categorically instead of every row sharing one color, `brushable={false}` to disable brushing entirely, and `tooltip={true}` to opt into a hover tooltip (off by default, since a tooltip following every hover across potentially hundreds of crossing lines can be more noise than signal).

## 0.18.0

### Minor Changes

- fc5edef2: Added `<ContextMenu>`, a pluggable radial (pie-style) context menu - a ring of icon segments, with a small gap left at the bottom as a thumb/finger rest, that grow out from a center point on open and shrink back on close, styled from a new `theme.menu` palette. Every item's icon, label and click handler is supplied by the caller, so it can show a different set of actions depending on what it was opened on. It's rendered via a portal into `document.body` and positioned with `position: fixed`, so it isn't clipped by a chart's own bounds/`overflow`. `eventSelectors.contextMenu`/`eventActions.{openContextMenu,closeContextMenu}` track a menu's open/closed state, position and context in the Redux store independently of how it's triggered, and `<ContextMenuOverlay>` is a ready-made version wired up to a chart: enabled by default on `<XYChart>`/`<RadialChart>` (see their `contextMenu` prop), clicking anywhere in the chart opens a themed menu that dispatches the selected action into the store.

  `actions.tsx` provides a set of example actions: "Reset zoom" (backed by a new `chartActions.resetZoom`, which clears both a zoomable hierarchical plot's zoom path and any `<ZoomBrush>` domain) and "Hide legend"/"Show legend" (backed by a new `chartActions.setLegendVisible`) are fully wired up to the store. "Pivot", "Draw polygon", "Hide data point", "Focus data point" and "Add annotation" are pluggable placeholders with nowhere to dispatch to yet.

## 0.17.0

### Minor Changes

- 1731d65d: Added `<ZAxis>`, which builds the size (`z`) scale a `<Scatter z>`/`<Scatters z>` bubble series sizes its circles from, and registers a size legend explaining it - a nested-circle diagram drawn at the bottom of the chart's `<Legend>`, in the style of a New York Times bubble-size legend. `<ZAxis>` sets up the same scale `<Scatter z>`/`<Scatters z>` read their radius from (like `<XAxis>`/`<YAxis>` do for `x`/`y`), so the legend's circles are always drawn at the same size as the series' points they describe.

  The Legend can now be dragged to reposition it. Rather than being freeform, it docks to whichever of 8 compass positions around the edge of the chart (`"N"`, `"NE"`, `"E"`, `"SE"`, `"S"`, `"SW"`, `"W"`, `"NW"`) it's dropped nearest to. `<LegendOverlay>`'s `horizontalPosition`/`verticalPosition` props are replaced by a single `position` prop taking one of these compass values, defaulting to `"E"` (the same effective default as before).

## 0.16.0

### Minor Changes

- 4fdbc7ca: Added `<Sankey>`, laying out a flow diagram from a flat dataset: `categories` is an ordered list of fields, first column first, and each row flows left-to-right through them, contributing `value` to the link between every consecutive pair of columns. Flows between the same pair of node values are summed together into a single, wider band rather than drawn as separate parallel flows.

  `<Sankey>` is a self-contained chart - like `<Treemap>`, `<CirclePacking>`, `<Dendrogram>` and `<WordCloud>`, it accepts chart-level props like `data`/`width`/`height` directly, since it only ever has a single plot. The underlying graph builder is exported from `@chart-io/core` as `buildSankeyGraph` - override it (as `<Sankey buildSankeyGraph={...}>`) if your data doesn't already fit that flat, group-by-`categories` shape.

  A first-column node takes its color from the palette; every other node - which, unlike a hierarchy, can be fed by several incoming flows - takes the color of whichever incoming flow contributes the most value to it, tracing back to a first-column node. Each flow is drawn in its source node's color.

  Also fixed a Canvas rendering bug affecting `<Dendrogram>` and now `<Sankey>`, the two plots with semi-transparent links: the Canvas primitive read a link's opacity from the wrong CSS property, so a link's `strokeOpacity` was respected in SVG but rendered fully opaque on Canvas.

## 0.15.0

### Minor Changes

- 9d5d76af: Added `<Chord>`, showing the flow between nodes built from `source`/`target` as ribbons connecting arcs arranged around a circle. Each row of `data` is one flow, from the node named in `source` to the node named in `target`, sized by `value`; each node's arc is sized proportionally to its total flow (incoming and outgoing combined), and each ribbon takes the color of its source node.

  `<Chord>` is a self-contained chart - like `<CirclePacking>`, `<Treemap>` and `<Dendrogram>`, it accepts chart-level props like `data`/`width`/`height` directly, since it only ever has a single plot. Like other plots, it supports rendering to Canvas via `useCanvas`. The group ring's outer radius is derived automatically from the available plot radius (shrinking to leave room for labels), so only a `thickness` prop is needed rather than a separate inner/outer radius. `showInLegend` defaults to `false`, since every node's arc is already labelled directly on the diagram.

## 0.14.0

### Minor Changes

- f2ac3a31: Added `<WordCloud>`, sizing each word in a flat dataset's `category` field proportionally to `value` and packing the words - largest first, working outward from the center along an Archimedean spiral - into the available space without overlapping. Set `rotate` to alternate every other placed word between horizontal and vertical, for the more traditional word cloud look.

  `<WordCloud>` is a self-contained chart - like `<Treemap>`, `<CirclePacking>`, `<Dendrogram>` and `<RadialDendrogram>`, it accepts chart-level props like `data`/`width`/`height` directly, since it only ever has a single plot. The underlying layout is exported from `@chart-io/core` as `computeWordCloudLayout`, which measures words via a `<canvas>`-based `measureText` by default - override it (as `<WordCloud measureText={...}>`) if `<canvas>` isn't available in your environment.

  Words whose bounding box can't be placed anywhere without overlapping another word are dropped from the layout and a new `W010` warning is logged.

## 0.13.0

### Minor Changes

- da0aaf62: Added `<Funnel>` and `<Pyramid>`, stacking one trapezoid segment per row of data - built from `category`/`value` - each segment's width proportional to its value. `<Funnel>` narrows from the widest segment at the top down to the narrowest at the bottom (e.g. a sales/conversion funnel); `<Pyramid>` is a `<Funnel>` turned upside down, with the widest segment forming the flat base at the bottom instead. Every segment's shared edge tapers smoothly into the next, so the last segment stays a flat-bottomed (or, for `<Pyramid>`, flat-topped) rectangle. As with `<Treemap>`/`<StackedDonut>`, negative values aren't representable by a segment's width, so they're treated as `0` and a `W009` warning is logged.

  Both are self-contained charts - like `<Treemap>`, `<CirclePacking>`, `<Dendrogram>` and `<RadialDendrogram>`, they accept chart-level props like `data`/`width`/`height` directly, since each only ever has a single plot. Set `sort` to order segments by value (descending) instead of the order of the data.

  Also extracted the `W009` negative-value check `buildHierarchy` already used into a standalone `ensureNoNegativeValues` export from `@chart-io/core`, alongside the existing `ensureValuesAreUnique`/`ensureCombinationsAreUnique`/etc. checks, so `<Funnel>`/`<Pyramid>` can reuse the same warning instead of silently clamping.

## 0.12.0

### Minor Changes

- 8d22b1e7: Added `<CirclePacking>`, nesting a circle per node of the hierarchy built from `categories` inside its parent's circle, each sized proportionally to `value`. Unlike `<Treemap>`, every node at every level is drawn, not just leaves. Only leaves are labelled - siblings never overlap in a packed layout, but a dominant child is packed concentrically with its parent, so labelling every level would stack group and leaf labels on the same point; group names remain available via the tooltip and the breadcrumb trail.

  `<CirclePacking>` is a self-contained chart - like `<Treemap>`, `<Dendrogram>` and `<RadialDendrogram>`, it accepts chart-level props like `data`/`width`/`height` directly, since it only ever has a single plot. Set `zoomable` to let a click on a non-leaf node zoom in and refocus the layout on just its subtree, and `breadcrumb` to also show the current zoom path as a clickable trail.

## 0.11.0

### Minor Changes

- d3688e1c: Added a `d3.one()` utility to `@chart-io/core` for selecting/creating (or removing) at most a single child element under a selection, joined the same way as any other D3 data-bound selection - see https://github.com/d3/d3-selection/pull/300. Used it to simplify `<StackedDonut>`'s center-hole hit target (previously hand-rolled enter/exit/merge boilerplate) into a single call.
- d3688e1c: `<StackedDonut>` is now zoomable by default (`zoomable` defaults to `true` instead of `false`). Clicking the donut's center hole now zooms back out one level - previously there was no way to zoom back out by clicking on the chart itself, in either SVG or Canvas mode. While zoomed in, the center hole also now displays the focused node's name whenever nothing's hovered, instead of showing nothing.

### Patch Changes

- d3688e1c: Fixed the hovered slice not being highlighted on Canvas-rendered `<Pie useCanvas>`, `<Donut useCanvas>` and `<StackedDonut useCanvas>` charts. Hovering updated the slice's opacity on its underlying (detached) DOM node as before, but nothing repainted the visible `<canvas>` bitmap to reflect it, so the highlight silently never appeared - unlike SVG, where the browser repaints the style change on its own.

## 0.10.1

### Patch Changes

- a4554574: Fixed `<AngleAxis>`/`<RadialAxis>` spokes, rings and labels animating in from the center (0,0) on a `<Radar>`/`<RadialArea>`'s very first render - they now appear directly at their final position, and only animate when moving between two real positions on a later update.

  Fixed `state.data = [...action.payload]` no longer aliasing the caller's own data array into the Redux store. Immer freezes anything reachable from the store's state, so a caller's own array (e.g. a Storybook story's shared `args.data`) previously became frozen as a side effect of being passed to a chart, breaking any other code (including Storybook's own args handling) that still expected to be able to write to it - most visibly as `Cannot assign to read only property '0' of object '[object Array]'` when switching between Radial chart stories that reused the same data.

## 0.10.0

### Minor Changes

- 17303933: Added `<Dendrogram>`, drawing a tree of nodes (built from `categories`) connected by links, laid out left-to-right with every leaf aligned at the same depth. It's a self-contained chart - like `<Treemap>`, it accepts chart-level props like `data`/`width`/`height` directly, since it only ever has a single plot. Set `radial` to lay the same tree out radiating outward from the center instead, with every leaf aligned at the same radius.

  Introduces the shared zoom feature used by `<Treemap>`, `<Dendrogram>` and `<CirclePacking>`: set `zoomable` to let a click on a node zoom in and refocus the layout on its subtree, and `breadcrumb` to also show the current zoom path as a clickable trail letting you jump back to any ancestor level. `<StackedDonut>` also gained `zoomable` support, showing the breadcrumb via its wrapping `<RadialChart>`'s existing `breadcrumb` prop.

  Canvas support added a new `renderLink`/`renderLinkRadial` core primitives, replaying a link's geometry through `d3.linkHorizontal()`/`d3.linkRadial()` the same way `renderArc` already does for `d3.arc()`, and a `renderText` primitive so node labels render in Canvas mode too.

  `showInLegend` now defaults to `false` on `<Dendrogram>`, since node labels already identify each value. Node labels can be toggled off entirely with `labels={false}` for dense hierarchies, and styled independently of the general `font`/`axis` theme settings via a new `theme.label` section (`color`, `fontSize`, `fontFamily`). Pass a `[min, max]` tuple to `nodeRadius` instead of a fixed number to size each node's circle by its own value, proportional by area.

## 0.9.1

### Patch Changes

- 2d98366d: Fixed Canvas-rendered charts (e.g. `<Pie useCanvas>`, `<Donut useCanvas>`, `<Column useCanvas>`) not showing tooltips once the page had been scrolled after the chart mounted. The virtual canvas's hit-testing cached the canvas's bounding rect once on mount and never recomputed it, so scrolling (or any reflow that moved the chart) made every subsequent hover/click sample the wrong pixel and silently find no datum.

## 0.9.0

### Minor Changes

- 32a76912: Added a `<Treemap>` chart, subdividing the plot area into nested rectangles from a flat dataset - `categories` is an ordered list of fields, outermost group first, with each leaf cell's area proportional to `value`. It shares the same `buildHierarchy` data model as `<StackedDonut>` (including the new `buildHierarchy` override prop, and the `W009` negative-value warning), applying `d3.treemap()` instead of the angular partition layout.

  `<Treemap>` is a self-contained chart: unlike `<Bar>`/`<Line>` (which need an `<XYChart>` wrapper) or `<Pie>`/`<Radar>` (which need a `<RadialChart>` wrapper), it accepts chart-level props like `data`/`width`/`height` directly, since it only ever has a single plot. Set `zoomable` to let a click on a cell zoom in and refocus on that cell's immediate parent group, and `breadcrumb` to also show the current zoom path as a clickable trail - the same shared zoom feature available on `<Dendrogram>`/`<RadialDendrogram>`/`<CirclePacking>`.

### Patch Changes

- 32a76912: Fixed a bug where a deeper hierarchy node's brightened color could wash out to solid white and disappear against the page background - most visible on `<Treemap>`, where a washed-out cell reads as a blank gap rather than just a pale color. Extracted the color derivation `<StackedDonut>` and `<Treemap>` both use into a shared `colorHierarchyNode` utility in `@chart-io/core`, and capped how light a brightened color can get so it can never reach white, however many siblings a node has. Also fixed the same issue in the opposite direction against a dark theme: `colorHierarchyNode` now darkens (rather than brightens) deeper nodes when the theme's background is dark, capped so a color can never wash out to solid black either.

## 0.8.0

### Minor Changes

- 5b2c44b1: Moved the hierarchy-building logic behind `<StackedDonut>` into `@chart-io/core` as a shared `buildHierarchy` utility, decoupled from any particular layout. It now only groups, sums and (optionally) sorts a flat dataset into a `d3.hierarchy`, leaving each chart to apply its own layout on top (`<StackedDonut>` applies `d3.partition()` itself) - this is the first step towards sharing the same hierarchical data model across upcoming chart types (a treemap, dendrogram and radial dendrogram).

  Negative values in the hierarchy's `value` field are now treated as `0` (they aren't representable by any of these layouts) and log a new `W009` warning, rather than silently producing an incorrect or degenerate layout as before.

## 0.7.0

### Minor Changes

- 12dd70e7: Make the labeller chart-level rather than Radar-specific: `<Chart labeller>` (and so `<RadialChart>`/`<XYChart>`) now dispatches it into the redux store, mirroring how `theme` already works, so it's available to any plot type via the new `chartSelectors.labeller`. `<Radar>`'s own `labeller` prop now overrides the chart-level one for just that series rather than being the only way to set it.

  `<Radar>`'s `category` prop is now optional, defaulting to `"category"` - it only needs to be set explicitly when a chart has more than one independent Radar.

- 12dd70e7: Add a `<RadialArea>` chart - a filled area from the center outward, following a continuous angular domain (e.g. a full year of dates) around the circle. This is the polar equivalent of `<Area>`, and the shape behind [Observable's radial area chart example](https://observablehq.com/@d3/radial-area-chart/2). `<RadialAreas>` renders one series per field for multi-series comparisons.

  `<AngleAxis>` now supports continuous (`"time"`/`"linear"`) scale types in addition to categorical ones, drawing an evenly-spaced set of ticks rather than one spoke per raw data point. `<RadialAxis>` now shows real tick values (rather than always a normalized percentage) when it resolves to a single scale - one field, or multiple fields sharing an explicit `domain` - falling back to the normalized view only when fields are independently scaled (as `<Radar>` needs).

  `<RadialChart>` now includes an `<EventReceiver>` and `<Markers>` overlay (matching `<XYChart>`), so radial plots can support hover interactions driven by the global mouse position, not just per-element hover.

- 12dd70e7: Add a `<Radar>` chart, the polar equivalent of `<Lines>`: one closed polygon per series (one row of `data` per series), connecting a point for every field in `ys` around a shared angular scale, with a marker at each vertex for hover/click tooltips. Each series can be rendered `filled` (default) or as a stroke-only outline, which is useful when overlaying many series to compare trends without the fills obscuring one another.

  New `<AngleAxis>` and `<RadialAxis>` components (and matching `AngleScale`/`RadiusScale`) provide the spokes/category labels and normalized concentric rings that `<Radar>` needs, following the same `<XAxis>`/`<YAxis>` pattern used by `<Line>`. Unlike a shared linear axis, each field in `<RadialAxis>` gets its own independently computed domain, so one spoke can represent, say, a 1-5 rating while another represents a percentage or a raw count - the rings are always normalized (0-100%) so the differing domains stay comparable.

  `@chart-io/core` gains a generic `renderPolygon` canvas primitive so Radar series support Canvas rendering and hit-testing like other plots, and a new `createLabeller` utility that maps a field key (e.g. `"avg_score"`) to a display label (e.g. `"Mean Score"`) for use in tooltips, legends, and axis ticks - a first step towards future translation/formatting support.

- 12dd70e7: Add `chartSelectors.dimensions.plot.cx`/`cy`/`maxRadius` (`@chart-io/core`) and use them to de-duplicate the center-point/radius calculation that was repeated across `RadiusScale`, `AngleAxis`, `RadialAxis`, `withRadialPlot` and `CenterValueOverlay`. Also corrects the `aggregate` documentation on `RadiusScale`/`RadialAxis` (it computes a domain from the _sum_ of every field's value, the same as `<YAxis aggregate>` for a stacked chart - not a shared domain left unchanged, which is what an explicit `domain` override is for).

## 0.6.0

### Minor Changes

- 23d55506: Add Pie, Donut and StackedDonut charts. Introduces a `<PieChart>` wrapper (the polar equivalent of `<XYChart>`) composed with `<Pie>`, `<Donut>`, and `<StackedDonut>` plot components, following the same layering, HOC, and SVG/Canvas dual-rendering conventions as the existing XY plots. `@chart-io/core` gains a generic `renderArc` canvas primitive so Pie/Donut slices support Canvas rendering and hit-testing like other plots.

## 0.5.0

### Minor Changes

- cc56bcb5: Move chart plot rendering out of @chart-io/core and into the React components/hooks that use it, removing the renderers abstraction. Also fixes a broken Svelte package build caused by barrel exports pointing at components that don't exist yet.
- c21d0371: Moving some helper functions, adding Svelte package

## 0.4.0

### Minor Changes

- 91e1f56: Removes sub-packages @chart-io/types @chart-io/d3 @chart-io/detection

## 0.3.0

### Minor Changes

- 1415a40: Adopt Redux toolkit over Redux

## 0.2.0

### Minor Changes

- 13dd7aa: Added a new core package for main rendering logic
