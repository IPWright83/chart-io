import React from "react";

import { useChartProps, usePlotChecks } from "../../../../hooks";
import { withCanvas, withRadialPlot, withSVG } from "../../../../hoc";

import { IRadarSeriesBaseProps, RadarSeriesBase } from "./RadarSeriesBase";

export interface IRadarSeriesProps
    extends Omit<IRadarSeriesBaseProps, "layer" | "canvas" | "cx" | "cy" | "maxRadius"> {
    /**
     * Should Canvas be used instead of SVG?
     */
    useCanvas?: boolean;
}

const CanvasRadarSeries = withCanvas(withRadialPlot<IRadarSeriesProps>(RadarSeriesBase), "plot radar-series");
const SVGRadarSeries = withSVG(withRadialPlot<IRadarSeriesProps>(RadarSeriesBase), "plot radar-series");

/**
 * Represents a single series of a Radar plot
 * @param  plotProps   The set of React properties
 * @return             The RadarSeries plot component
 */
export function RadarSeries(plotProps: IRadarSeriesProps) {
    // The category isn't checked as it's just a name to share the scale, rather than a field in the data
    usePlotChecks("RadarSeries", plotProps, {
        chart: "RadialChart",
        fields: ["name", "ys"],
        scales: { ys: "RadialAxis" },
        requiresVirtualCanvas: true,
    });

    const { useCanvas = false, ...props } = useChartProps(plotProps);

    if (useCanvas) {
        return <CanvasRadarSeries {...props} />;
    }

    return <SVGRadarSeries {...props} />;
}

RadarSeries.requiresVirtualCanvas = true;
RadarSeries.isPlot = true;
