import { chartSelectors, IState } from "@chart-io/core";

import React from "react";
import { useSelector } from "react-redux";

import { useChartProps, usePlotChecks } from "../../../../hooks";
import { withCanvas, withSVG, withXYPlot } from "../../../../hoc";

import { GroupedColumnBase, IGroupedColumnBaseProps } from "./GroupedColumnBase";

export interface IGroupedColumnProps extends Omit<IGroupedColumnBaseProps, "interactive" | "layer"> {
    /**
     * Should Canvas be used instead of SVG?
     */
    useCanvas?: boolean;
}

const GroupedCanvasColumn = withCanvas(withXYPlot<IGroupedColumnProps>(GroupedColumnBase), "plot grouped-column");
const GroupedSVGColumn = withSVG(withXYPlot<IGroupedColumnProps>(GroupedColumnBase), "plot grouped-column");

/**
 * Represents a Column plot
 * @param  plotProps   The set of React properties
 * @return             The Column plot component
 */
export function GroupedColumn(plotProps: IGroupedColumnProps) {
    usePlotChecks("GroupedColumn", plotProps, {
        chart: "XYChart",
        fields: ["x", "ys"],
        scales: { x: "XAxis", ys: "YAxis" },
        requiresVirtualCanvas: true,
    });

    const { useCanvas = false, colors, ...props } = useChartProps(plotProps);
    const theme = useSelector((s: IState) => chartSelectors.theme(s));
    const palette = colors || theme.series.colors;

    if (useCanvas) {
        return <GroupedCanvasColumn {...props} colors={palette} />;
    }

    return <GroupedSVGColumn {...props} colors={palette} />;
}

GroupedColumn.requiresVirtualCanvas = true;
GroupedColumn.isPlot = true;
GroupedColumn.brush = {
    horizontal: true,
    vertical: false,
};
GroupedColumn.zoom = {
    horizontal: true,
    vertical: false,
};
