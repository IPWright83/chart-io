import React from "react";

import { useChartProps } from "../../../../hooks";
import { withCanvas, withRadialPlot, withSVG } from "../../../../hoc";

import { DonutBase, IDonutBaseProps } from "./DonutBase";

export interface IDonutProps extends Omit<IDonutBaseProps, "layer" | "canvas" | "cx" | "cy" | "maxRadius"> {
    /**
     * Should Canvas be used instead of SVG?
     */
    useCanvas?: boolean;
}

const CanvasDonut = withCanvas(withRadialPlot<IDonutProps>(DonutBase), "plot donut");
const SVGDonut = withSVG(withRadialPlot<IDonutProps>(DonutBase), "plot donut");

/**
 * Represents a Donut plot
 * @param  plotProps   The set of React properties
 * @return             The Donut plot component
 */
export function Donut(plotProps: IDonutProps) {
    const { useCanvas = false, ...props } = useChartProps(plotProps);

    if (useCanvas) {
        return <CanvasDonut {...props} />;
    }

    return <SVGDonut {...props} />;
}

Donut.requiresVirtualCanvas = true;
Donut.isPlot = true;
Donut.hasCenterHole = true;
