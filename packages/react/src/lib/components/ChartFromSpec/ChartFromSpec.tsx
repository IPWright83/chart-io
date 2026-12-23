import {
    formatSpecError,
    getSpecAxisValues,
    getSpecData,
    getSpecFormatter,
    getSpecTheme,
    isHorizontalAxis,
    logError,
    validateChartSpec,
} from "@chart-io/core";
import type { IAxisSpec, IChartSpec, ISpecError, IXYPlotSpec } from "@chart-io/core";

import React, { forwardRef, useEffect, useMemo } from "react";

import { Area, Areas, Bar, Bars, Column, Columns, Line, Lines, Scatter, Scatters } from "../Plots";
import { XAxis, YAxis } from "../Axis";
import { IChartRef } from "../Chart";
import { XYChart } from "../XYChart";

export interface IChartFromSpecProps {
    /**
     * Describes the chart using plain data. This is validated before it's rendered, so it's safe to use one
     * that was created by something else
     */
    spec: IChartSpec;
    /**
     * A function that will be triggered with the problems whenever the spec isn't valid. Defaults to
     * logging them to the console
     */
    onError?: (errors: ISpecError[]) => void;
}

const PLOTS: Record<IXYPlotSpec["type"], React.ElementType> = {
    line: Line,
    lines: Lines,
    area: Area,
    areas: Areas,
    scatter: Scatter,
    scatters: Scatters,
    column: Column,
    columns: Columns,
    bar: Bar,
    bars: Bars,
};

/**
 * Logs the problems with a spec to the console
 * @param  errors     The problems
 */
function logSpecErrors(errors: ISpecError[]) {
    logError("E011", `Invalid chart spec:\n${errors.map((error) => `- ${formatSpecError(error)}`).join("\n")}\n`);
}

/**
 * Creates the element for an axis
 * @param  axis      The axis from the spec
 * @param  index     The index of the axis within the spec
 * @return           The axis element
 */
function renderAxis(axis: IAxisSpec, index: number) {
    const { format, domain, tickValues, ...props } = axis;
    const Axis: React.ElementType = isHorizontalAxis(axis) ? XAxis : YAxis;

    return (
        <Axis
            // An axis doesn't update for all of its props, so replace it if there's been a change
            key={`axis-${index}-${JSON.stringify(axis)}`}
            {...props}
            domain={getSpecAxisValues(axis, domain)}
            tickValues={getSpecAxisValues(axis, tickValues)}
            tickFormat={format && getSpecFormatter(format)}
        />
    );
}

/**
 * Creates the element for a plot
 * @param  plot      The plot from the spec
 * @param  index     The index of the plot within the spec
 * @return           The plot element
 */
function renderPlot({ type, ...props }: IXYPlotSpec, index: number) {
    const Plot = PLOTS[type];
    return <Plot key={`plot-${index}-${type}`} {...props} />;
}

/**
 * Renders a chart that's described by plain data, which allows it to be stored as JSON or created by
 * something that can't write code. This uses the same components as you would with JSX. Nothing is
 * rendered if the spec isn't valid
 * @param  props       The set of React properties
 * @return             The ChartFromSpec component
 */
export const ChartFromSpec = forwardRef<IChartRef, IChartFromSpecProps>(({ spec, onError = logSpecErrors }, ref) => {
    const errors = useMemo(() => validateChartSpec(spec), [spec]);
    const isValid = errors.length === 0;
    const data = useMemo(() => (isValid ? getSpecData(spec) : undefined), [spec, isValid]);
    const theme = useMemo(() => (isValid ? getSpecTheme(spec.theme) : undefined), [spec, isValid]);

    useEffect(() => {
        if (errors.length > 0) {
            onError(errors);
        }
    }, [errors]);

    if (!isValid) {
        return null;
    }

    const { width, height, plotMargin, animationDuration, useCanvas, legendPosition } = spec;

    return (
        <XYChart
            ref={ref}
            data={data}
            theme={theme}
            width={width}
            height={height}
            plotMargin={plotMargin}
            animationDuration={animationDuration}
            useCanvas={useCanvas}
            legendPosition={legendPosition}
        >
            {[...spec.axes.map(renderAxis), ...spec.plots.map(renderPlot)]}
        </XYChart>
    );
});

ChartFromSpec.displayName = "ChartFromSpec";
