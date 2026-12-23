import type { IPlotProps } from "@chart-io/core";
import React from "react";

import { useChartProps, usePlotChecks } from "../../../../hooks";
import { withCanvas, withSVG, withXYPlot } from "../../../../hoc";
import { LineBase } from "./LineBase";

export interface ILineProps extends Omit<IPlotProps, "layer" | "canvas"> {
    /**
     * Should Canvas be used instead of SVG?
     */
    useCanvas?: boolean;
}

const WrappedCanvasLine = withCanvas(withXYPlot<ILineProps>(LineBase), "plot line");
const WrappedSVGLine = withSVG(withXYPlot<ILineProps>(LineBase), "plot line");

/**
 * Represents a Line plot
 * @param  plotProps   The set of React properties
 * @return             The Line plot component
 */
export function Line(plotProps: ILineProps) {
    usePlotChecks("Line", plotProps, {
        chart: "XYChart",
        fields: ["x", "y"],
        scales: { x: "XAxis", y: "YAxis" },
    });

    const { useCanvas = false, ...props } = useChartProps(plotProps);

    if (useCanvas) {
        return <WrappedCanvasLine {...props} />;
    }

    return <WrappedSVGLine {...props} />;
}

Line.requiresVirtualCanvas = false;
Line.isPlot = true;
Line.brush = {
    horizontal: true,
    vertical: false,
};
Line.zoom = {
    horizontal: true,
    vertical: false,
};
