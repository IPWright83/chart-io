import {
    chartSelectors,
    d3,
    getShapePath,
    interpolateMultiPath,
    isNullOrUndefined,
    IState,
    renderCanvasPath,
    shapeElement,
} from "@chart-io/core";
import type { IColor, IScaleMode } from "@chart-io/core";

import React, { useMemo } from "react";
import { useSelector } from "react-redux";

import { useLegendItem, useRender } from "../../../../hooks";
import { useRadialDatumFocus } from "./useRadialDatumFocus";

export interface IRadialAreaBaseProps {
    /**
     * The layer to be rendered upon. Typically this is an `<svg:g>` or a fake HTMLElement when using canvas.
     */
    layer?: React.MutableRefObject<Element>;
    /**
     * The x-coordinate of the center of the plot. Provided by `withRadialPlot`
     */
    cx?: number;
    /**
     * The y-coordinate of the center of the plot. Provided by `withRadialPlot`
     */
    cy?: number;
    /**
     * The key of the field used for the angular position, e.g. a date or number. Should match the
     * `fields` used by the sibling `<AngleAxis>`
     */
    x: string;
    /**
     * The key of the field used for the radial position, read from the baseline (`0`) outward.
     * Should match the `fields` used by the sibling `<RadialAxis>`
     */
    y: string;
    /**
     * The color of the plot. Defaults to the theme's series colors
     */
    color?: IColor;
    /**
     * Should the area be drawn as a closed loop, joining the last point back to the first? Useful
     * for a fully cyclical domain (e.g. a full year of dates) where the shape should wrap around
     * seamlessly. Leave this as `false` for a partial domain, where closing the loop would draw an
     * incorrect line straight across the middle of the chart
     * @default false
     */
    closed?: boolean;
    /**
     * Should the area within the series be filled? Set to `false` for a stroke-only outline - useful
     * with `<RadialAreas>` when one series' values sit entirely inside another's at every angle, since
     * a filled series in front will otherwise hide a filled series behind it no matter the fill
     * order or opacity
     * @default true
     */
    filled?: boolean;
    /**
     * The opacity of the filled area, when `filled` is true
     * @default the theme's series opacity
     */
    fillOpacity?: number;
    /**
     * Should the plot be interactive and be able to trigger markers & tooltips?
     * @default true
     */
    interactive?: boolean;
    /**
     * Should this series feature in the Legend?
     * @default true
     */
    showInLegend?: boolean;
    /**
     * An HTML Canvas if the plot should be rendering to canvas instead
     */
    canvas?: HTMLCanvasElement;
    /**
     * An internal setting, to prefer using a brush scale. You should not need to use it directly
     */
    scaleMode?: IScaleMode;
}

/**
 * Represents a RadialArea plot: a single filled area from the center outward to `y`, following a
 * continuous angular domain (`x`) around the circle - the polar equivalent of `<Area>`. Requires
 * an `<AngleAxis>` (typically with a continuous `scaleType` such as `"time"`) and a `<RadialAxis>`
 * to provide the angular/radial scales
 * @param  props       The set of React properties
 * @return             The RadialArea plot component
 */
export function RadialAreaBase({
    x,
    y,
    color,
    closed = false,
    filled = true,
    fillOpacity,
    scaleMode = "plot",
    showInLegend = true,
    interactive = true,
    layer,
    canvas,
    cx,
    cy,
}: IRadialAreaBaseProps) {
    const data = useSelector((s: IState) => chartSelectors.data(s));
    const xScale = useSelector((s: IState) => chartSelectors.scales.getScale(s, x, scaleMode));
    const yScale = useSelector((s: IState) => chartSelectors.scales.getScale(s, y, scaleMode));
    const theme = useSelector((s: IState) => chartSelectors.theme(s));
    const width = useSelector((s: IState) => chartSelectors.dimensions.width(s));
    const height = useSelector((s: IState) => chartSelectors.dimensions.height(s));
    const animationDuration = useSelector((s: IState) => chartSelectors.animationDuration(s));

    const sortedData = useMemo(() => data.toSorted((a, b) => d3.ascending(a[x], b[x])), [data, x]);

    const fillColor = d3.color(`${color ?? theme.series.colors[0]}`);
    fillColor.opacity = fillOpacity ?? theme.series.opacity;
    const strokeColor = d3.color(`${color ?? theme.series.colors[0]}`).darker();

    useLegendItem(y, "line", showInLegend, fillColor);

    useRender(() => {
        if (!xScale || !yScale) {
            return;
        }

        const angleOf = xScale as unknown as (value: unknown) => number;
        const radiusOf = yScale as unknown as (value: unknown) => number;
        const baselineRadius = yScale.range()[0] as number;

        const areaShape = d3
            .areaRadial()
            .curve(closed ? d3.curveLinearClosed : d3.curveLinear)
            .angle((d) => angleOf(d[x]))
            .innerRadius(() => baselineRadius)
            .outerRadius((d) => Math.max(0, radiusOf(d[y])))
            .defined((d) => !isNullOrUndefined(d[y]));

        // Handle Canvas rendering - draw the path generated by d3 directly to the canvas, the same
        // approach as AreaBase, so RadialArea doesn't need virtual nodes like Radar's polygon
        if (canvas) {
            const context = canvas.getContext("2d");
            context.clearRect(0, 0, width, height);

            // Draw the area using the theme's shape style
            renderCanvasPath(
                context,
                "radial-area",
                areaShape,
                // @ts-ignore: TODO: Not sure how to fix this
                sortedData,
                { fill: filled ? fillColor.toString() : "none", stroke: strokeColor.toString() },
                [cx, cy],
            );

            // Note that because we've drawn directly to the canvas, there is no need
            // for us to use the canvas render loop
            return;
        }

        if (!layer.current) {
            return;
        }

        d3.select(layer.current).attr("transform", `translate(${cx}, ${cy})`);

        let path = d3.select(layer.current).select<SVGPathElement>("path.radial-area");
        if (path.empty()) {
            path = d3.select(layer.current).append(shapeElement("path", theme.shape)).attr("class", "radial-area");
        }

        // @ts-ignore: TODO: Not sure how to fix this
        const current: string = areaShape(sortedData);

        path
            .datum(sortedData)
            .style("fill", filled ? fillColor.toString() : "none")
            .style("stroke", strokeColor.toString())
            .style("pointer-events", "none")
            .transition("radial-area")
            .duration(animationDuration)
            .attrTween("d", function () {
                // Animate from the path we drew, as a shape style may have replaced `d` (e.g. with a sketch).
                // Nothing to animate from on the very first render - jump straight to the final shape
                const previous = getShapePath(this) || current;
                return interpolateMultiPath(previous, current);
            });
    }, [
        x,
        y,
        sortedData,
        xScale,
        yScale,
        layer,
        canvas,
        width,
        height,
        cx,
        cy,
        closed,
        filled,
        fillOpacity,
        animationDuration,
        color,
        theme.series.colors,
        theme.series.opacity,
    ]);

    useRadialDatumFocus({ interactive, x, y, xScale, yScale, data: sortedData, color: strokeColor, cx, cy });

    return null;
}
