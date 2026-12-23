import {
    chartSelectors,
    ensureFieldsExist,
    ensureValidDimensions,
    ensureValidTheme,
    ensureValuesMatchScale,
    IS_DEVELOPMENT,
    logError,
    logWarning,
} from "@chart-io/core";
import type { IScaleType, IState, ITheme } from "@chart-io/core";

import { createContext, useContext, useEffect } from "react";
import { ReactReduxContext, useSelector, useStore } from "react-redux";

import { ChartContext, NO_CHART } from "./useChartProps";

/**
 * How long to wait before checking a component. The data, dimensions & scales all reach the store
 * over the course of a few renders, so checking immediately would report problems that don't exist
 */
export const DEVELOPMENT_CHECK_DELAY = 500;

export type IChartFamily = "XYChart" | "RadialChart";

/**
 * The type of chart being used, so that plots can determine if they're in a suitable one. Any plot
 * can be used in a plain `<Chart>`, for which this is undefined
 */
export const ChartFamilyContext = createContext<IChartFamily | undefined>(undefined);

export interface IPlotChecks {
    /**
     * The names of the props that refer to fields within the data
     */
    fields: string[];
    /**
     * The type of chart that the plot has to be used in, if it can't be used in all of them
     */
    chart?: IChartFamily;
    /**
     * The props that require a scale for their field, with the component that normally creates it
     */
    scales?: Record<string, string>;
    /**
     * Does the plot rely upon the virtual canvas for mouse events when using Canvas?
     */
    requiresVirtualCanvas?: boolean;
}

// The problems that have already been reported for each chart, identified by its store
const reportedProblems = new WeakMap<object, Set<string>>();

/**
 * Runs a set of checks shortly after a component settles, and again when any dependency changes
 * @param  componentName    The name of the component being checked
 * @param  runChecks        Runs the checks. Is given a function to wrap each check with, which ensures
 *                          that the same problem is only reported once for a chart. Without this it'd be
 *                          repeated for live data, or by each of the plots inside of a `<Columns>`
 * @param  dependencies     The values that the checks depend upon
 */
function useDelayedChecks(
    componentName: string,
    runChecks: (reportOnce: (key: string, check: () => boolean) => boolean) => void,
    dependencies: unknown[],
) {
    const store = useStore();

    useEffect(() => {
        const reportOnce = (key: string, check: () => boolean) => {
            const reported = reportedProblems.get(store) ?? new Set<string>();
            reportedProblems.set(store, reported);

            const problem = `${componentName}:${key}`;
            if (reported.has(problem)) {
                return false;
            }

            const isValid = check();
            if (!isValid) {
                reported.add(problem);
            }

            return isValid;
        };

        const timeout = setTimeout(() => runChecks(reportOnce), DEVELOPMENT_CHECK_DELAY);
        return () => clearTimeout(timeout);
    }, dependencies);
}

/**
 * Checks a plot for common mistakes
 * @param  componentName     The name of the plot
 * @param  props             The props that the plot was given
 * @param  checks            Describes what the plot requires
 */
function usePlotChecksInDevelopment(componentName: string, props: object, checks: IPlotChecks) {
    const { fields, chart, scales = {}, requiresVirtualCanvas = false } = checks;
    const hasStore = !!useContext(ReactReduxContext);
    const context = useContext(ChartContext);
    const chartFamily = useContext(ChartFamilyContext);
    const chartName = chart ?? "Chart";

    if (!hasStore) {
        // This is about to throw as there's no Redux store, so provide a much better explanation
        logError(
            "E009",
            `<${componentName}> isn't inside of a chart. Move it inside of a <${chartName}> component`,
        );
    }

    const store = useStore();
    const data = useSelector((s: IState) => chartSelectors.data(s));

    const allProps = props as Record<string, any>;
    const fieldProps = Object.fromEntries(fields.map((prop) => [prop, allProps[prop]]));
    const fieldsKey = JSON.stringify(fieldProps);

    // Plots within a brush are copies, so would only repeat the problems of the original
    const isBrush = allProps.scaleMode === "brush";
    // The fields may not refer to the data directly if it's going to be transformed
    const hasCustomFields = !!(allProps.buildHierarchy || allProps.buildSankeyGraph);

    const useCanvas = allProps.useCanvas ?? context.useCanvas;
    const isMissingContext = context === NO_CHART;
    const isMissingVirtualCanvas =
        requiresVirtualCanvas &&
        !!useCanvas &&
        allProps.interactive !== false &&
        !(allProps.renderVirtualCanvas ?? context.renderVirtualCanvas);

    useDelayedChecks(
        componentName,
        (reportOnce) => {
            if (isBrush) {
                return;
            }

            if (chart && chartFamily && chart !== chartFamily) {
                reportOnce("chart", () => {
                    // prettier-ignore
                    logError("E009", `<${componentName}> can't be used inside of a <${chartFamily}>. Move it inside of a <${chart}> component`);
                    return false;
                });

                // It won't have the right axes either, but that's not the cause of the problem
                return;
            }

            if (isMissingContext) {
                reportOnce("context", () => {
                    // prettier-ignore
                    logWarning("W014", `<${componentName}> didn't receive the chart level props (e.g. \`useCanvas\` or \`onClick\`), as it has a Redux store but isn't inside of a chart. Move it inside of a <${chartName}> component, and ensure only 1 copy of @chart-io/react is installed`);
                    return false;
                });
            } else if (isMissingVirtualCanvas) {
                reportOnce("virtualCanvas", () => {
                    // prettier-ignore
                    logWarning("W014", `<${componentName}> has the \`useCanvas\` prop but the chart doesn't, so it won't respond to the mouse. Set \`useCanvas\` on the chart instead, or \`interactive={false}\` on <${componentName}> if this is intentional`);
                    return false;
                });
            }

            // Check every prop, rather than stopping at the first which has a problem
            const missingProps = hasCustomFields
                ? []
                : Object.entries(fieldProps).filter(
                      ([prop, value]) =>
                          !reportOnce(`fields:${prop}:${value}`, () =>
                              ensureFieldsExist(data, { [prop]: value }, componentName),
                          ),
                  );

            // Without any data or valid fields it's not possible to create a scale
            if (missingProps.length > 0 || !data?.length) {
                return;
            }

            for (const [prop, axis] of Object.entries(scales)) {
                const value = allProps[prop];
                const field = Array.isArray(value) ? value[0] : value;

                if (field && !chartSelectors.scales.getScale(store.getState() as IState, field, "plot")) {
                    reportOnce(`scale:${field}`, () => {
                        // prettier-ignore
                        logError("E010", `<${componentName}> can't be drawn as there's no scale for the "${field}" field in the \`${prop}\` prop. Add an axis for it, such as <${axis} fields={["${field}"]} />`);
                        return false;
                    });
                }
            }
        },
        [data, fieldsKey, chartFamily, isMissingContext, isMissingVirtualCanvas, isBrush, hasCustomFields],
    );
}

/**
 * Checks an axis for common mistakes
 * @param  componentName     The name of the axis
 * @param  props             The props that the axis was given
 */
function useAxisChecksInDevelopment(
    componentName: string,
    props: { fields: string | string[]; scaleType?: IScaleType; domain?: unknown; aggregate?: boolean },
) {
    const { fields, scaleType, domain, aggregate } = props;
    const data = useSelector((s: IState) => chartSelectors.data(s));
    const fieldsKey = JSON.stringify([fields, scaleType]);
    const hasDomain = !!domain;

    useDelayedChecks(
        componentName,
        (reportOnce) => {
            // With a domain the field can just be a name to share the scale (e.g. for a <Radar>)
            const hasFields =
                hasDomain ||
                reportOnce(`fields:${fieldsKey}`, () => ensureFieldsExist(data, { fields }, componentName));

            // Aggregating a set of values always results in numbers
            if (hasFields && !aggregate) {
                const fieldsArray = (Array.isArray(fields) ? fields : [fields]).filter((field) => !!field);
                reportOnce(`scale:${fieldsKey}`, () =>
                    ensureValuesMatchScale(data, fieldsArray, scaleType, componentName),
                );
            }
        },
        [data, fieldsKey, hasDomain, aggregate],
    );
}

/**
 * Checks a chart for common mistakes
 * @param  props             The props that the chart is using
 */
function useChartChecksInDevelopment(props: {
    width: number;
    height: number;
    theme: string | ITheme;
}) {
    const { width, height, theme } = props;
    const componentName = useContext(ChartFamilyContext) ?? "Chart";

    useDelayedChecks(
        componentName,
        (reportOnce) => {
            reportOnce(`dimensions:${width}x${height}`, () =>
                ensureValidDimensions(width, height, componentName),
            );
        },
        [width, height, componentName],
    );

    // A custom theme is often re-created for every render, so only consider the part that's checked
    const themeKey = typeof theme === "string" ? theme : JSON.stringify((theme as { shape?: unknown })?.shape);

    useDelayedChecks(
        componentName,
        (reportOnce) => {
            reportOnce(`theme:${themeKey}`, () => ensureValidTheme(theme, componentName));
        },
        [themeKey, componentName],
    );
}

// Production builds don't run any of the checks. As this never changes for the lifetime of the page
// it doesn't break the rules of hooks
const noop = () => undefined;

export const usePlotChecks: typeof usePlotChecksInDevelopment = IS_DEVELOPMENT ? usePlotChecksInDevelopment : noop;
export const useAxisChecks: typeof useAxisChecksInDevelopment = IS_DEVELOPMENT ? useAxisChecksInDevelopment : noop;
export const useChartChecks: typeof useChartChecksInDevelopment = IS_DEVELOPMENT ? useChartChecksInDevelopment : noop;
