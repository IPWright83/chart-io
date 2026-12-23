import type { ITitleProps } from "@chart-io/core";
import { chartSelectors, IState } from "@chart-io/core";

import React from "react";
import { useSelector } from "react-redux";

import { getTransform } from "./getTransform";

/**
 * Renders the title for an Axis
 * @return The Title component
 */
export function Title({ position, title }: ITitleProps) {
    const plotWidth = useSelector((s: IState) => chartSelectors.dimensions.plot.width(s));
    const plotHeight = useSelector((s: IState) => chartSelectors.dimensions.plot.height(s));
    const plotMargin = useSelector((s: IState) => chartSelectors.dimensions.plot.margin(s));
    const theme = useSelector((s: IState) => chartSelectors.theme(s));

    const transform = getTransform(position, plotWidth, plotHeight, plotMargin);

    if (!title) {
        return null;
    }

    const style = {
        textAnchor: "middle" as const,
        fontSize: theme.font.size,
        fontFamily: theme.font.family,
        fill: theme.axis.stroke.toString(),
        userSelect: "none" as const,
    };

    return (
        <text className={`chart-io axis-title axis-title-${position}`} transform={transform} style={style}>
            {title}
        </text>
    );
}
