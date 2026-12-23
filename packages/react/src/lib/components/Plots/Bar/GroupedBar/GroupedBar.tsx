import { chartSelectors, IState } from "@chart-io/core";

import React from "react";
import { useSelector } from "react-redux";

import { useChartProps, usePlotChecks } from "../../../../hooks";
import { withCanvas, withSVG, withXYPlot } from "../../../../hoc";

import { GroupedBarBase, IGroupedBarBaseProps } from "./GroupedBarBase";

export interface IGroupedBarProps extends Omit<IGroupedBarBaseProps, "interactive" | "layer"> {
    /**
     * Should Canvas be used instead of SVG?
     */
    useCanvas?: boolean;
}

const GroupedCanvasBar = withCanvas(withXYPlot<IGroupedBarProps>(GroupedBarBase), "plot grouped-bar");
const GroupedSVGBar = withSVG(withXYPlot<IGroupedBarProps>(GroupedBarBase), "plot grouped-bar");

/**
 * Represents a Bar plot
 * @param  plotProps   The set of React properties
 * @return             The Bar plot component
 */
export function GroupedBar(plotProps: IGroupedBarProps) {
    usePlotChecks("GroupedBar", plotProps, {
        chart: "XYChart",
        fields: ["xs", "y"],
        scales: { xs: "XAxis", y: "YAxis" },
        requiresVirtualCanvas: true,
    });

    const { useCanvas = false, colors, ...props } = useChartProps(plotProps);
    const theme = useSelector((s: IState) => chartSelectors.theme(s));
    const palette = colors || theme.series.colors;

    if (useCanvas) {
        return <GroupedCanvasBar {...props} colors={palette} />;
    }

    return <GroupedSVGBar {...props} colors={palette} />;
}

GroupedBar.requiresVirtualCanvas = true;
GroupedBar.isPlot = true;
GroupedBar.brush = {
    horizontal: false,
    vertical: true,
};
GroupedBar.zoom = {
    horizontal: false,
    vertical: true,
};
