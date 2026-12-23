import React from "react";

import { useChartProps, usePlotChecks } from "../../../../hooks";
import { withCanvas, withSVG, withXYPlot } from "../../../../hoc";

import { IScatterBaseProps, ScatterBase } from "./ScatterBase";

export interface IScatterProps extends Omit<IScatterBaseProps, "layer" | "canvas"> {
    /**
     * Should Canvas be used instead of SVG?
     */
    useCanvas?: boolean;
}

const CanvasScatter = withCanvas(withXYPlot<IScatterProps>(ScatterBase), "plot scatter");
const SVGScatter = withSVG(withXYPlot<IScatterProps>(ScatterBase), "plot scatter");

/**
 * Represents a Scatter plot
 * @param  plotProps   The set of React props
 * @return             The Scatter plot component
 */
export function Scatter(plotProps: IScatterProps) {
    usePlotChecks("Scatter", plotProps, {
        chart: "XYChart",
        fields: ["x", "y", "z"],
        scales: { x: "XAxis", y: "YAxis" },
        requiresVirtualCanvas: true,
    });

    const { useCanvas = false, ...props } = useChartProps(plotProps);

    if (useCanvas) {
        return <CanvasScatter {...props} />;
    }

    return <SVGScatter {...props} />;
}

Scatter.requiresVirtualCanvas = true;
Scatter.isPlot = true;
Scatter.brush = {
    horizontal: true,
    vertical: true,
};
Scatter.zoom = {
    horizontal: true,
    vertical: true,
};
