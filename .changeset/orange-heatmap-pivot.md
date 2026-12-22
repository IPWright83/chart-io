---
"@chart-io/core": minor
"@chart-io/react": minor
---

Added `<Heatmap>`, a grid of cells - one per `rows`/`columns` combination in the data - colored by `value` along a sequential (or diverging) scale. It's a self-contained chart, but unlike `<Treemap>`/`<Sankey>`/`<Chord>` it composes `<XYChart>` plus real `<XAxis>`/`<YAxis>` internally, since it always needs both a row and a column axis.

Set `pivotable` to let the user switch, via the "Pivot" action on the chart's right-click `<ContextMenu>`, between the full grid and two stacked-bar-chart layouts sharing the same cells: `"rows"` collapses the column axis into a linear scale, stacking each row's cells into a single horizontal bar; `"columns"` does the same collapsing the row axis instead, stacking each column's cells into a vertical bar. Every cell is keyed by its row/column pair, so switching layouts transitions each one to its new position/size rather than re-creating it - this pivot state lives in the store, the same way `<Treemap zoomable>`'s zoom state does.

Pass an odd-length `colors` palette (3, 5, ...) - e.g. for a correlation matrix - and the color scale centers on 0 instead of the data's own midpoint, so equal-and-opposite values get equally saturated, opposite colors.

In the full grid layout, the color scale shows as a gradient bar embedded at the bottom of the chart's `<Legend>` - the same convention a `<ZAxis>`'s size legend uses - via a new `useColorLegend` hook and `colorLegend`/`setColorLegend`/`clearColorLegend` store state in `@chart-io/core`, rather than a fixed element positioned under the plot.

Also adds chart-level pivot state (`pivotable`/`pivot`, mirroring `zoomable`/`zoom`) to `@chart-io/core`, and wires the previously-stubbed "Pivot" `<ContextMenu>` action up to it - hovering it reveals "rows" and "columns" sub-segments that switch a pivotable chart straight to that layout (the current layout's slot becomes a cancel back to the grid), and it's disabled otherwise. To support this, `IContextMenuItem.activeSegments` now takes selectable sub-items (`IContextMenuSubItem`, each with its own `label`/`icon`/`onSelect`) rather than bare icons, and an item with `activeSegments` acts purely as a parent - clicking its own wedge selects nothing. `pivot` is generic to whichever axis is collapsed (`"x"` | `"y"` | `undefined` for the full grid), not tied to `<Heatmap>`'s own `rows`/`columns` vocabulary, so other chart types can reuse the same store state and `<ContextMenu>` action.
