import React, { forwardRef } from "react";
import { ICompassPosition, IMargin } from "@chart-io/core";

import { ChartFamilyContext } from "../../hooks";

import { Chart, IChartProps, IChartRef } from "../Chart";
import { ContextMenuOverlay } from "../ContextMenu";
import { Crosshair } from "../Crosshair";
import { Droplines } from "../Droplines";
import { EventReceiver } from "../EventReceiver";
import { LegendOverlay } from "../LegendOverlay";
import { Markers } from "../Markers";
import { RectangleClipPath } from "../ClipPath";
import { TooltipOverlay } from "../TooltipOverlay";
import { ZoomBrush } from "../ZoomBrush";

import { shouldShowDroplines } from "./shouldShowDroplines";

export interface IXYChartProps extends IChartProps {
    /**
     * The type of zoom brush to show if any
     */
    zoomBrush?: "inline" | "overlay";

    /**
     * The margin to apply around a zoomable brush if present
     * @default { left: 0, top: 10, right: 0, bottom: 10 }
     */
    brushMargin?: IMargin;

    /**
     * Should markers & tooltips be grouped together, or only show the nearest one?
     */
    groupEvents?: boolean;

    /**
     * Shows a pluggable radial `<ContextMenu>` (see `<ContextMenuOverlay>`) with "Reset zoom",
     * "Pivot", "Draw polygon" and "Hide/Show legend" actions when clicking the chart. Set to `false`
     * to turn it off, e.g. if you're wiring up your own via `<ContextMenuOverlay getItems={...}>`
     * @default true
     */
    contextMenu?: boolean;

    /**
     * The compass position the Legend docks at initially, before the user drags it elsewhere - see
     * `<LegendOverlay>`
     * @default "E"
     */
    legendPosition?: ICompassPosition;
}

export const XYChart = forwardRef<IChartRef, IXYChartProps>(
    ({ children, groupEvents = false, contextMenu = true, legendPosition, ...props }, ref) => {
        const showDroplines = !groupEvents || shouldShowDroplines(children);
        const showCrosshair = !showDroplines;

        return (
            <ChartFamilyContext.Provider value="XYChart">
                <Chart ref={ref} {...props}>
                    <EventReceiver />
                    <RectangleClipPath />
                    {children}
                    {showCrosshair && <Crosshair />}
                    <Markers onlyNearest={!groupEvents} />
                    {showDroplines && <Droplines onlyNearest={!groupEvents} />}
                    {props.zoomBrush && (
                        <ZoomBrush type={props.zoomBrush} margin={props.brushMargin}>
                            {children}
                        </ZoomBrush>
                    )}
                    <TooltipOverlay onlyNearest={!groupEvents} />
                    <LegendOverlay position={legendPosition} />
                    {contextMenu && <ContextMenuOverlay />}
                </Chart>
            </ChartFamilyContext.Provider>
        );
    },
);

XYChart.displayName = "XYChart";
