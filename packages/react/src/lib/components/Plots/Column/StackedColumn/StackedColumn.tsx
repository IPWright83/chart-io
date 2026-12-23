import { chartSelectors, IState } from "@chart-io/core";

import React from "react";
import { useSelector } from "react-redux";

import { useChartProps, usePlotChecks } from "../../../../hooks";
import { withCanvas, withSVG, withXYPlot } from "../../../../hoc";

import { IStackedColumnBaseProps, StackedColumnBase } from "./StackedColumnBase";

export interface IStackedColumnProps extends Omit<IStackedColumnBaseProps, "interactive" | "layer"> {
    /**
     * Should Canvas be used instead of SVG?
     */
    useCanvas?: boolean;
}

const StackedCanvasColumn = withCanvas(withXYPlot<IStackedColumnProps>(StackedColumnBase), "plot stacked-column");
const StackedSVGColumn = withSVG(withXYPlot<IStackedColumnProps>(StackedColumnBase), "plot stacked-column");

/**
 * Represents a Column plot
 * @param  plotProps   The set of React properties
 * @return             The Column plot component
 */
export function StackedColumn(plotProps: IStackedColumnProps) {
    usePlotChecks("StackedColumn", plotProps, {
        chart: "XYChart",
        fields: ["x", "ys"],
        scales: { x: "XAxis", ys: "YAxis" },
        requiresVirtualCanvas: true,
    });

    const { useCanvas = false, colors, ...props } = useChartProps(plotProps);
    const theme = useSelector((s: IState) => chartSelectors.theme(s));
    const palette = colors || theme.series.colors;

    if (useCanvas) {
        return <StackedCanvasColumn {...props} colors={palette} />;
    }

    return <StackedSVGColumn {...props} colors={palette} />;
}

StackedColumn.requiresVirtualCanvas = true;
StackedColumn.isPlot = true;
StackedColumn.brush = {
    horizontal: true,
    vertical: false,
};
StackedColumn.zoom = {
    horizontal: true,
    vertical: false,
};
