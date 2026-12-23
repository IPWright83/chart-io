import React from "react";

import { useChartProps, usePlotChecks } from "../../../../hooks";
import { withCanvas, withSVG, withXYPlot } from "../../../../hoc";

import { ColumnBase, IColumnBaseProps } from "./ColumnBase";

export interface IColumnProps extends Omit<IColumnBaseProps, "layer" | "canvas"> {
    /**
     * Should Canvas be used instead of SVG?
     */
    useCanvas?: boolean;
}

const CanvasColumn = withCanvas(withXYPlot<IColumnProps>(ColumnBase), "plot column");
const SVGColumn = withSVG(withXYPlot<IColumnProps>(ColumnBase), "plot column");

/**
 * Represents a Column plot
 * @param  plotProps   The set of React properties
 * @return             The Column plot component
 */
export function Column(plotProps: IColumnProps) {
    usePlotChecks("Column", plotProps, {
        chart: "XYChart",
        fields: ["x", "y"],
        scales: { x: "XAxis", y: "YAxis" },
        requiresVirtualCanvas: true,
    });

    const { useCanvas = false, ...props } = useChartProps(plotProps);

    if (useCanvas) {
        return <CanvasColumn {...props} />;
    }

    return <SVGColumn {...props} />;
}

Column.requiresVirtualCanvas = true;
Column.isPlot = true;
Column.brush = {
    horizontal: true,
    vertical: false,
};
Column.zoom = {
    horizontal: true,
    vertical: false,
};
