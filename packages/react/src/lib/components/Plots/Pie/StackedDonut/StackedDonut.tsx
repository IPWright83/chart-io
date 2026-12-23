import React from "react";

import { useChartProps, usePlotChecks } from "../../../../hooks";
import { withCanvas, withRadialPlot, withSVG } from "../../../../hoc";

import { IStackedDonutBaseProps, StackedDonutBase } from "./StackedDonutBase";

export interface IStackedDonutProps
    extends Omit<IStackedDonutBaseProps, "layer" | "canvas" | "cx" | "cy" | "maxRadius"> {
    /**
     * Should Canvas be used instead of SVG?
     */
    useCanvas?: boolean;
}

const CanvasStackedDonut = withCanvas(withRadialPlot<IStackedDonutProps>(StackedDonutBase), "plot stacked-donut");
const SVGStackedDonut = withSVG(withRadialPlot<IStackedDonutProps>(StackedDonutBase), "plot stacked-donut");

/**
 * Represents a StackedDonut plot
 * @param  plotProps   The set of React properties
 * @return             The StackedDonut plot component
 */
export function StackedDonut(plotProps: IStackedDonutProps) {
    usePlotChecks("StackedDonut", plotProps, {
        chart: "RadialChart",
        fields: ["categories", "value"],
        requiresVirtualCanvas: true,
    });

    const { useCanvas = false, ...props } = useChartProps(plotProps);

    if (useCanvas) {
        return <CanvasStackedDonut {...props} />;
    }

    return <SVGStackedDonut {...props} />;
}

StackedDonut.requiresVirtualCanvas = true;
StackedDonut.isPlot = true;
StackedDonut.hasCenterHole = true;
