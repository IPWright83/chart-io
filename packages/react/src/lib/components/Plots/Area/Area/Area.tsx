import React from "react";

import { AreaBase, IAreaBaseProps } from "./AreaBase";
import { useChartProps, usePlotChecks } from "../../../../hooks";
import { withCanvas, withSVG, withXYPlot } from "../../../../hoc";

export interface IAreaProps extends Omit<IAreaBaseProps, "layer" | "canvas"> {
    /**
     * Should this plot use an HTML Canvas instead of SVG?
     */
    useCanvas?: boolean;
}

const WrappedCanvasArea = withCanvas<IAreaProps>(withXYPlot(AreaBase), "plot area");
const WrappedSVGArea = withSVG<IAreaProps>(withXYPlot(AreaBase), "plot area");

/**
 * Represents a Area plot
 * @param  plotProps   The set of React properties
 * @return             The Area plot component
 */
export function Area(plotProps: IAreaProps) {
    usePlotChecks("Area", plotProps, {
        chart: "XYChart",
        fields: ["x", "y", "y2"],
        scales: { x: "XAxis", y: "YAxis" },
    });

    const { useCanvas = false, ...props } = useChartProps(plotProps);

    if (useCanvas) {
        return <WrappedCanvasArea {...props} />;
    }

    return <WrappedSVGArea {...props} />;
}

Area.requiresVirtualCanvas = false;
Area.isPlot = true;
Area.brush = {
    horizontal: true,
    vertical: false,
};
Area.zoom = {
    horizontal: true,
    vertical: false,
};
