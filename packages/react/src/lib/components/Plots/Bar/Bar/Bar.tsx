import React from "react";

import { useChartProps, usePlotChecks } from "../../../../hooks";
import { withCanvas, withSVG, withXYPlot } from "../../../../hoc";

import { BarBase, IBarBaseProps } from "./BarBase";

export interface IBarProps extends Omit<IBarBaseProps, "layer" | "canvas"> {
    /**
     * Should Canvas be used instead of SVG?
     */
    useCanvas?: boolean;
}

const CanvasBar = withCanvas(withXYPlot<IBarProps>(BarBase), "plot bar");
const SVGBar = withSVG(withXYPlot<IBarProps>(BarBase), "plot bar");

/**
 * Represents a Bar plot
 * @param  plotProps   The set of React properties
 * @return             The Bar plot component
 */
export function Bar(plotProps: IBarProps) {
    usePlotChecks("Bar", plotProps, {
        chart: "XYChart",
        fields: ["x", "y"],
        scales: { x: "XAxis", y: "YAxis" },
        requiresVirtualCanvas: true,
    });

    const { useCanvas = false, ...props } = useChartProps(plotProps);

    if (useCanvas) {
        return <CanvasBar {...props} />;
    }

    return <SVGBar {...props} />;
}

Bar.requiresVirtualCanvas = true;
Bar.isPlot = true;
Bar.brush = {
    horizontal: false,
    vertical: true,
};
Bar.zoom = {
    horizontal: false,
    vertical: true,
};
