import type { IOnClick, IOnMouseOut, IOnMouseOver } from "@chart-io/core";

import { createContext, useContext } from "react";

/**
 * The settings a chart shares with every plot inside of it, however deeply it's nested
 */
export interface IChartContext {
    /**
     * Should the plots use an HTML Canvas instead of SVG?
     */
    useCanvas?: boolean;
    /**
     * The time in milliseconds to spend animating data transitions
     */
    animationDuration?: number;
    /**
     * A function that will be triggered whenever the mouse moves over an element for the first time
     */
    onMouseOver?: IOnMouseOver;
    /**
     * A function that will be triggered whenever the mouse moves out an element
     */
    onMouseOut?: IOnMouseOut;
    /**
     * A function that will be triggered whenever the mouse clicks on an element
     */
    onClick?: IOnClick;
    /**
     * Allows a Canvas based plot to register its elements with the chart's virtual canvas,
     * which is what provides mouse events for a Canvas
     */
    renderVirtualCanvas?: (...args: any[]) => void;
}

/**
 * The value of the context for anything that isn't inside of a chart
 */
export const NO_CHART: IChartContext = {};

/**
 * Provides the chart level settings to plots. Also used with an empty value to isolate plots from
 * the chart, e.g. for the miniature plots drawn inside of a brush
 */
export const ChartContext = createContext<IChartContext>(NO_CHART);

/**
 * Fills in any chart level props (e.g. `useCanvas` or `onClick`) that a plot wasn't explicitly given
 * from the chart that it's within. This allows a plot to be nested inside of any other component.
 * A prop set on the plot itself always wins
 * @param  props     The props the plot was rendered with
 * @return           The props, including any chart level ones
 */
export function useChartProps<P extends object>(props: P): P {
    const context = useContext(ChartContext);
    const result = { ...props };

    // An explicit undefined is treated the same as the prop being missing
    for (const key of Object.keys(context)) {
        if (props[key] === undefined) {
            result[key] = context[key];
        }
    }

    return result;
}
