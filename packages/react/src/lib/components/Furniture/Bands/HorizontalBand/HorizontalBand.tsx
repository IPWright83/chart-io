import { chartSelectors, IState } from "@chart-io/core";
import type { IColor, IValue } from "@chart-io/core";

import React from "react";
import { useSelector } from "react-redux";

export interface IHorizontalBandProps {
    /**
     * The start y position of the rect given in the scale co-ordinates. Defaults to the start of the scale
     */
    yStart?: IValue;
    /**
     * The end y position of the rect given in the scale co-ordinates. Defaults to the end of the scale
     */
    yStop?: IValue;
    /**
     * The key to use to determine which scale to use
     */
    y: string;
    /**
     * The opacity to use for the band
     * @default 0.5
     */
    opacity?: number;
    /**
     * The fill color of the band
     */
    fill?: IColor;
    /**
     * The stroke color of the band
     */
    stroke?: IColor;
}

/**
 * Renders a HorizontalBand
 * @return The HorizontalBand component
 */
export function HorizontalBand({ yStart, yStop, y, opacity = 0.5, fill, stroke }: IHorizontalBandProps) {
    const left = useSelector((s: IState) => chartSelectors.dimensions.plot.left(s));
    const plotWidth = useSelector((s: IState) => chartSelectors.dimensions.plot.width(s));
    const scale = useSelector((s: IState) => chartSelectors.scales.getScale(s, y, "plot"));

    // Scale may not yet have been initialized
    if (!scale) {
        return null;
    }

    // Calculate the position based on the scale. If no start was given
    // use the start of the scale "range" which are the pixel co-ordinates
    // for the start of the Y axis
    // @ts-ignore: Not sure how to fix this one
    const startY = yStart ? scale(yStart) : scale.range()[0] as number;

    // Calculate the position based on the scale. If no stop was given
    // use the end of the scale "range" which are the pixel co-ordinates
    // for the end of the Y axis
    // @ts-ignore: Not sure how to fix this one
    const stopY = yStop ? scale(yStop) : scale.range()[scale.range().length - 1] as number;

    return (
        <rect
            x={left}
            width={plotWidth}
            y={stopY}
            height={startY - stopY}
            className="rect"
            style={{
                stroke: stroke?.toString(),
                opacity,
                fill: fill?.toString(),
                pointerEvents: "none" as const,
            }}
        />
    );
}
