import { chartSelectors, IState } from "@chart-io/core";

import React from "react";
import { useSelector } from "react-redux";

import { IStackedAreaBaseProps, StackedAreaBase } from "./StackedAreaBase";
import { useChartProps, usePlotChecks } from "../../../../hooks";
import { withCanvas, withSVG, withXYPlot } from "../../../../hoc";

export interface IStackedAreaProps extends Omit<IStackedAreaBaseProps, "interactive" | "layer"> {
    /**
     * Should Canvas be used instead of SVG?
     */
    useCanvas?: boolean;
}

const StackedCanvasArea = withCanvas(withXYPlot<IStackedAreaProps>(StackedAreaBase), "plot stacked-area");
const StackedSVGArea = withSVG(withXYPlot<IStackedAreaProps>(StackedAreaBase), "plot stacked-area");

/**
 * Represents a Column plot
 * @param  plotProps   The set of React properties
 * @return             The Column plot component
 */
export function StackedArea(plotProps: IStackedAreaProps) {
    usePlotChecks("StackedArea", plotProps, {
        chart: "XYChart",
        fields: ["x", "ys"],
        scales: { x: "XAxis", ys: "YAxis" },
    });

    const { useCanvas = false, colors, ...props } = useChartProps(plotProps);
    const theme = useSelector((s: IState) => chartSelectors.theme(s));
    const palette = colors || theme.series.colors;

    if (useCanvas) {
        return <StackedCanvasArea {...props} colors={palette} />;
    }

    return <StackedSVGArea {...props} colors={palette} />;
}

StackedArea.requiresVirtualCanvas = false;
StackedArea.isPlot = true;
StackedArea.brush = {
    horizontal: true,
    vertical: false,
};
StackedArea.zoom = {
    horizontal: true,
    vertical: false,
};
