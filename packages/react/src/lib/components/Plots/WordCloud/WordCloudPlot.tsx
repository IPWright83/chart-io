import React from "react";

import { useChartProps, usePlotChecks } from "../../../hooks";
import { withCanvas, withSVG } from "../../../hoc";

import { IWordCloudBaseProps, WordCloudBase } from "./WordCloudBase";

export interface IWordCloudPlotProps extends Omit<IWordCloudBaseProps, "layer" | "canvas"> {
    /**
     * Should Canvas be used instead of SVG?
     */
    useCanvas?: boolean;
}

const CanvasWordCloudPlot = withCanvas(WordCloudBase, "plot word-cloud");
const SVGWordCloudPlot = withSVG(WordCloudBase, "plot word-cloud");

/**
 * Represents a WordCloud plot, sizing each word in the dataset's `category` field proportionally to
 * `value` and packing them into the available space without overlapping. Used internally by
 * `<WordCloud>` - use that unless you need to compose the plot into a chart of your own
 * @param  plotProps   The set of React properties
 * @return             The WordCloudPlot component
 */
export function WordCloudPlot(plotProps: IWordCloudPlotProps) {
    usePlotChecks("WordCloudPlot", plotProps, {
        fields: ["category", "value"],
        requiresVirtualCanvas: true,
    });

    const { useCanvas = false, ...props } = useChartProps(plotProps);

    if (useCanvas) {
        return <CanvasWordCloudPlot {...props} />;
    }

    return <SVGWordCloudPlot {...props} />;
}

WordCloudPlot.requiresVirtualCanvas = true;
WordCloudPlot.isPlot = true;
