import { merge } from "lodash";

import type { IData, ITheme, IValue } from "../types";
import { themes } from "../themes";

import type { IAxisSpec, IChartSpec, ISpecValue } from "./IChartSpec";
import { parseSpecDate } from "./formats";

/**
 * Gets the data from a chart spec. JSON doesn't support dates, so this converts the values for any
 * fields that use a time scale
 * @param  spec     The chart spec
 * @return          The data for the chart
 */
export function getSpecData(spec: IChartSpec): IData {
    const dateFields = spec.axes.filter((axis) => axis.scaleType === "time").flatMap((axis) => axis.fields);
    if (dateFields.length === 0) {
        return spec.data;
    }

    return spec.data.map((d) => {
        const dates = dateFields.filter((field) => field in d).map((field) => [field, parseSpecDate(d[field]) ?? null]);
        return { ...d, ...Object.fromEntries(dates) };
    });
}

/**
 * Gets the values for a setting of an axis, converting them to dates if it's using a time scale
 * @param  axis       The axis
 * @param  values     The values, e.g. for the domain
 * @return            The values to use for the scale
 */
export function getSpecAxisValues(axis: IAxisSpec, values?: ISpecValue[]): IValue[] | undefined {
    return axis.scaleType === "time" ? values?.map(parseSpecDate) : values;
}

/**
 * Gets the theme from a chart spec, by applying any changes to the theme that it's based upon
 * @param  theme     The theme from the spec
 * @return           The theme for the chart
 */
export function getSpecTheme(theme: IChartSpec["theme"] = "light"): ITheme {
    if (typeof theme === "string") {
        return themes[theme];
    }

    const { base = "light", ...changes } = theme;
    const result = merge({}, themes[base], changes);

    // Merging would leave behind any extra colors from the original theme
    if (changes.series?.colors) {
        result.series.colors = changes.series.colors as ITheme["series"]["colors"];
    }

    return result as ITheme;
}
