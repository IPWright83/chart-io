import { chartActions, chartSelectors, IState } from "@chart-io/core";
import type { ICompassPosition, ILegendFormatter } from "@chart-io/core";

import React, { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { getDockPosition } from "./getDockPosition";
import { getLegendMaxDimensions } from "./getLegendMaxDimensions";
import { getLegendPosition, LEGEND_MARGIN } from "./getLegendPosition";
import { Legend } from "./Legend";

export interface ILegendOverlayProps {
    /**
     * The compass position to dock the legend at initially. Dragging the legend re-docks it at
     * whichever of the 8 compass positions it's dropped nearest to, which takes over from this
     * @default "E"
     */
    position?: ICompassPosition;
    /**
     * A set of custom formatters for the Legend, keyed by the name of the item
     * @default {}
     */
    formatters?: Record<string, ILegendFormatter>;
}

export function LegendOverlay({ position = "E", formatters = {} }: ILegendOverlayProps) {
    const dispatch = useDispatch();
    const width = useSelector((s: IState) => chartSelectors.dimensions.width(s));
    const height = useSelector((s: IState) => chartSelectors.dimensions.height(s));
    const items = useSelector((s: IState) => chartSelectors.legend.items(s));
    const showLegend = useSelector((s: IState) => chartSelectors.legend.isVisible(s));
    // Raw store value, deliberately not the `chartSelectors.legend.position` selector - that one
    // falls back to "E" itself, which would hide whether the user has actually dragged the legend
    // to an explicit position or not
    const draggedPosition = useSelector((s: IState) => chartSelectors.legend.store(s).position);
    const sizeLegend = useSelector((s: IState) => chartSelectors.legend.sizeLegend(s));
    const colorLegend = useSelector((s: IState) => chartSelectors.legend.colorLegend(s));
    const theme = useSelector((s: IState) => chartSelectors.theme(s));

    // The prop is the default position; once the user drags the legend, the store tracks where
    // they left it and takes over from the prop
    const dockedPosition = draggedPosition ?? position;

    const containerRef = useRef<SVGForeignObjectElement>(null);
    const grabOffset = useRef({ x: 0, y: 0 });
    // The Legend's own on-screen size at the moment it's grabbed - pinned for the duration of the
    // drag so picking it up (and moving it) doesn't itself resize it. Without this, the drag-mode
    // maxWidth/maxHeight below (direction-agnostic, since the dock orientation isn't known mid-drag)
    // would immediately override whatever direction-specific clamp `getLegendMaxDimensions` had it
    // rendered with while docked, reflowing/clipping the box right as it's picked up
    const dragSize = useRef({ width: 0, height: 0 });
    const [dragPosition, setDragPosition] = useState<{ left: number; top: number } | null>(null);

    if (!showLegend) {
        return null;
    }

    const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
        if (event.button !== 0 || !containerRef.current) {
            return;
        }

        const containerRect = containerRef.current.getBoundingClientRect();
        const legendRect = event.currentTarget.getBoundingClientRect();

        grabOffset.current = {
            x: event.clientX - legendRect.left,
            y: event.clientY - legendRect.top,
        };
        dragSize.current = {
            width: legendRect.width,
            height: legendRect.height,
        };

        event.currentTarget.setPointerCapture(event.pointerId);
        setDragPosition({
            left: legendRect.left - containerRect.left,
            top: legendRect.top - containerRect.top,
        });
    };

    const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
        if (!dragPosition || !containerRef.current) {
            return;
        }

        const containerRect = containerRef.current.getBoundingClientRect();

        setDragPosition({
            left: event.clientX - containerRect.left - grabOffset.current.x,
            top: event.clientY - containerRect.top - grabOffset.current.y,
        });
    };

    const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
        if (!dragPosition || !containerRef.current) {
            return;
        }

        const containerRect = containerRef.current.getBoundingClientRect();
        const dropX = event.clientX - containerRect.left;
        const dropY = event.clientY - containerRect.top;

        dispatch(chartActions.setLegendPosition(getDockPosition(dropX, dropY, containerRect.width, containerRect.height)));
        setDragPosition(null);
    };

    const isHorizontal = dockedPosition !== "E" && dockedPosition !== "W";
    // A size or color legend can be considerably taller than the default row of color swatches -
    // let it grow to fit rather than clipping it against the (deliberately small) theme default
    const defaultMaxHeight = sizeLegend || colorLegend ? height - 4 * LEGEND_MARGIN : theme.legend.defaultMaxHeight;

    const positionStyle: React.CSSProperties = dragPosition
        ? {
              position: "absolute" as const,
              left: dragPosition.left,
              top: dragPosition.top,
              // Pinned to the size it was grabbed at, so following the pointer doesn't itself
              // resize it - the dock orientation (and so which axis `getLegendMaxDimensions` would
              // let grow) isn't known again until it's dropped
              width: dragSize.current.width,
              height: dragSize.current.height,
          }
        : {
              ...getLegendPosition(dockedPosition),
              ...getLegendMaxDimensions(dockedPosition, width, height, theme.legend.defaultMaxWidth, defaultMaxHeight),
          };

    const style = {
        width: "100%",
        height: "100%",
        pointerEvents: "none" as const,
    };

    return (
        <foreignObject ref={containerRef} width={width} height={height} style={style}>
            <Legend
                items={items}
                sizeLegend={sizeLegend}
                colorLegend={colorLegend}
                horizontal={isHorizontal}
                positionStyle={positionStyle}
                formatters={formatters}
                dragging={!!dragPosition}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
            />
        </foreignObject>
    );
}
