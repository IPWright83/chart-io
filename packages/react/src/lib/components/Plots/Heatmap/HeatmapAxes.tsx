import React from "react";

import { XAxis, YAxis } from "../../Axis";

import { heatmapAxisFor, IUseHeatmapDomainsProps, useHeatmapDomains } from "./useHeatmapLayout";
import { usePivot } from "../usePivot";

export interface IHeatmapAxesProps extends IUseHeatmapDomainsProps {
    /**
     * Lets the user switch between the full grid, a row-stacked-bar-chart and a
     * column-stacked-bar-chart via the chart's `<ContextMenu>` - see `<Heatmap>`
     * @default false
     */
    pivotable?: boolean;
}

/**
 * Renders the `<XAxis>`/`<YAxis>` a `<Heatmap>` needs for the current pivot - a band scale over
 * `columns`/`rows` in the full grid, switching to a linear scale over `value` on whichever axis is
 * pivoted away. Deliberately a separate component from `<HeatmapPlot>`: it only reads `pivot` and the
 * row/column domains (derived from `data`), never the scale it itself produces, so registering a new
 * scale here doesn't re-render this component into re-registering another
 * @param  props       The set of React properties
 * @return             The HeatmapAxes component
 */
export function HeatmapAxes({ rows, columns, value, pivotable = false }: IHeatmapAxesProps) {
    const { pivot } = usePivot(pivotable);
    const { rowValues, columnValues, maxRowTotal, maxColumnTotal } = useHeatmapDomains({ rows, columns, value });

    const { xField, yField, xScaleType, yScaleType, xDomain, yDomain } = heatmapAxisFor(
        pivot,
        rows,
        columns,
        value,
        maxRowTotal,
        maxColumnTotal,
        rowValues,
        columnValues,
    );

    return (
        <React.Fragment>
            {/* Gridlines only on a pivoted (linear) axis, where they help read a stacked bar's total -
                on a band axis they'd just run through the middle of every cell, showing through any
                cell that isn't fully opaque (see the theme's `series.opacity`) */}
            <XAxis fields={[xField]} scaleType={xScaleType} domain={xDomain} showGridlines={xScaleType === "linear"} />
            <YAxis fields={[yField]} scaleType={yScaleType} domain={yDomain} showGridlines={yScaleType === "linear"} />
        </React.Fragment>
    );
}
