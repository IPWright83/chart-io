import { chartSelectors, IState } from "@chart-io/core";

import React from "react";
import { useSelector } from "react-redux";

import { useChartProps, usePlotChecks } from "../../../../hooks";
import { withCanvas, withSVG, withXYPlot } from "../../../../hoc";

import { IStackedBarBaseProps, StackedBarBase } from "./StackedBarBase";

export interface IStackedBarProps extends Omit<IStackedBarBaseProps, "interactive" | "layer"> {
    /**
     * Should Canvas be used instead of SVG?
     */
    useCanvas?: boolean;
}

const StackedCanvasBar = withCanvas(withXYPlot<IStackedBarProps>(StackedBarBase), "plot stacked-bar");
const StackedSVGBar = withSVG(withXYPlot<IStackedBarProps>(StackedBarBase), "plot stacked-bar");

/**
 * Represents a Bar plot
 * @param  plotProps   The set of React properties
 * @return             The Bar plot component
 */
export function StackedBar(plotProps: IStackedBarProps) {
    usePlotChecks("StackedBar", plotProps, {
        chart: "XYChart",
        fields: ["xs", "y"],
        scales: { xs: "XAxis", y: "YAxis" },
        requiresVirtualCanvas: true,
    });

    const { useCanvas = false, colors, ...props } = useChartProps(plotProps);
    const theme = useSelector((s: IState) => chartSelectors.theme(s));
    const palette = colors || theme.series.colors;

    if (useCanvas) {
        return <StackedCanvasBar {...props} colors={palette} />;
    }

    return <StackedSVGBar {...props} colors={palette} />;
}

StackedBar.requiresVirtualCanvas = true;
StackedBar.isPlot = true;
StackedBar.brush = {
    horizontal: false,
    vertical: true,
};
StackedBar.zoom = {
    horizontal: false,
    vertical: true,
};
