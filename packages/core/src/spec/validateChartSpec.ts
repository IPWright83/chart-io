import type { IAxisSpec, IChartSpec, IXYChartSpec, IXYPlotSpec } from "./IChartSpec";
import { getPropertyPath, IJsonSchema, ISpecError, validateSchema } from "./validateSchema";
import { parseSpecDate } from "./formats";
import schema from "./chartSpec.schema.json";

/**
 * The JSON Schema for a chart spec
 */
export const chartSpecSchema = schema as IJsonSchema;

const HORIZONTAL_FIELDS = ["x", "xs"];
const VERTICAL_FIELDS = ["y", "y2", "ys"];

/**
 * Determines whether an axis is along the top or bottom of a chart
 * @param  axis     The axis
 * @return          True if it's for the x position
 */
export const isHorizontalAxis = (axis: IAxisSpec) => axis.position === "bottom" || axis.position === "top";

/**
 * Gets all the fields that are used by some of the settings, along with their paths
 * @param  settings     The spec for an axis or a plot
 * @param  path         The path to the settings
 * @param  keys         The names of the settings that contain a field
 * @return              The fields
 */
function getFields(settings: IAxisSpec | IXYPlotSpec, path: string, keys: string[]) {
    return keys.flatMap((key) => {
        const value: string | string[] | undefined = settings[key];
        const fieldPath = getPropertyPath(path, key);

        if (Array.isArray(value)) {
            return value.map((field, i) => ({ field, path: `${fieldPath}[${i}]` }));
        }

        return value === undefined ? [] : [{ field: value, path: fieldPath }];
    });
}

/**
 * Checks that the values of an axis can be converted to dates
 * @param  spec     The chart spec
 * @param  axis     The axis
 * @param  path     The path to the axis
 * @return          Any values that aren't a date, with a maximum of one for each field
 */
function validateDates(spec: IXYChartSpec, axis: IAxisSpec, path: string): ISpecError[] {
    const createError = (value: unknown, valuePath: string) => ({
        path: valuePath,
        message: `${JSON.stringify(value)} isn't a date, which is needed for a "time" scale. Use a format such as "2024-01-31"`,
    });

    const fieldErrors = axis.fields.flatMap((field) => {
        const index = spec.data.findIndex((d) => (d[field] ?? undefined) !== undefined && !parseSpecDate(d[field]));
        return index === -1 ? [] : [createError(spec.data[index][field], getPropertyPath(`data[${index}]`, field))];
    });

    const settingErrors = (["domain", "tickValues"] as const).flatMap((key) =>
        (axis[key] ?? []).flatMap((value, i) =>
            parseSpecDate(value) ? [] : [createError(value, `${path}.${key}[${i}]`)],
        ),
    );

    return [...fieldErrors, ...settingErrors];
}

/**
 * Checks everything in an XY chart that can't be described by the JSON Schema
 * @param  spec     The chart spec, which already matches the schema
 * @return          Any problems with the spec
 */
function validateXYChart(spec: IXYChartSpec): ISpecError[] {
    const dataFields = new Set(spec.data.flatMap((d) => Object.keys(d)));
    const getMissingFields = (fields: { field: string; path: string }[]) =>
        fields
            // There's nothing to check against until there's some data
            .filter(({ field }) => spec.data.length > 0 && !dataFields.has(field))
            .map(({ field, path }) => ({ path, message: `field "${field}" not found in data` }));

    const axisErrors = spec.axes.flatMap((axis, i) => [
        ...getMissingFields(getFields(axis, `axes[${i}]`, ["fields"])),
        ...(axis.scaleType === "time" ? validateDates(spec, axis, `axes[${i}]`) : []),
    ]);

    const plotErrors = spec.plots.flatMap((plot, i) => {
        const path = `plots[${i}]`;
        const missingFields = getMissingFields(getFields(plot, path, [...HORIZONTAL_FIELDS, ...VERTICAL_FIELDS]));
        const missingPaths = missingFields.map((error) => error.path);

        const missingAxes = [
            { keys: HORIZONTAL_FIELDS, isHorizontal: true, positions: '"bottom" or "top"' },
            { keys: VERTICAL_FIELDS, isHorizontal: false, positions: '"left" or "right"' },
        ].flatMap(({ keys, isHorizontal, positions }) => {
            const axes = spec.axes.filter((axis) => isHorizontalAxis(axis) === isHorizontal);

            return getFields(plot, path, keys)
                .filter((f) => !missingPaths.includes(f.path) && !axes.some((axis) => axis.fields.includes(f.field)))
                .map((f) => ({
                    path: f.path,
                    message: `field "${f.field}" needs to be in the fields of an axis with a position of ${positions}`,
                }));
        });

        const hasLayout = plot.type === "columns" || plot.type === "bars";
        const layoutErrors =
            hasLayout && !!plot.stacked === !!plot.grouped
                ? [{ path, message: `needs either "stacked" or "grouped" to be true, ${plot.stacked ? "but not both" : "to position each series"}` }]
                : [];

        return [...missingFields, ...missingAxes, ...layoutErrors];
    });

    return [...axisErrors, ...plotErrors];
}

/**
 * Validates a chart spec, so that any problems can be reported before attempting to render it
 * @param  spec     The chart spec, which may have come from somewhere that's not trusted
 * @return          Any problems with the spec, which is empty if it's valid
 */
export function validateChartSpec(spec: unknown): ISpecError[] {
    const errors = validateSchema(spec, chartSpecSchema);

    // Any other checks rely upon the spec having the right structure
    return errors.length > 0 ? errors : validateXYChart(spec as IChartSpec);
}

/**
 * Converts a problem with a chart spec into a single message
 * @param  error     The problem
 * @return           The message, starting with the path
 */
export function formatSpecError({ path, message }: ISpecError): string {
    return `${path || "spec"}: ${message}`;
}
