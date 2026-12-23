import type { IData, IScaleType, IValue } from "../../types";
import { logWarning } from "../logger";

// Smaller numbers than this (April 1970 in milliseconds) are far more likely to be something other
// than a timestamp in milliseconds, such as a year or a timestamp in seconds
const MIN_TIMESTAMP = 1e10;

/**
 * Finds what's wrong with using a value on a scale
 * @param  value          The value from the data
 * @param  scaleType      The type of the scale
 * @return                The problem with how to fix it, or undefined if the value is suitable
 */
function getProblem(value: IValue, scaleType: IScaleType): string | undefined {
    switch (scaleType) {
        case "linear":
        case "power":
        case "log":
            // A Date is coerced to a number, so will still be drawn correctly
            if (typeof value !== "number" && !(value instanceof Date)) {
                return `needs numbers. Convert the values to a number, or use a scaleType of "band"`;
            }

            if (scaleType === "log" && +value <= 0) {
                return `can't represent zero or negative numbers. Remove the values, or use a scaleType of "linear"`;
            }

            return undefined;

        case "time":
            if (!(value instanceof Date) && !(typeof value === "number" && Math.abs(value) >= MIN_TIMESTAMP)) {
                return `needs dates. Convert the values to a Date, or use a different scaleType`;
            }

            return undefined;

        // Any value can be used with a discrete scale
        default:
            return undefined;
    }
}

/**
 * Ensures that the values in the data can be represented by the type of scale, and logs a warning
 * for each field that can't
 * @param  data                 The full dataset
 * @param  fields               The names of the fields that use the scale
 * @param  scaleType            The type of the scale, if one was explicitly chosen
 * @param  componentName        The name of the component that creates the scale
 * @return                      True if all the values are suitable
 */
const ensureValuesMatchScale = (
    data: IData | undefined,
    fields: string[],
    scaleType: IScaleType | undefined,
    componentName: string,
): boolean => {
    if (!data || !scaleType) {
        return true;
    }

    let isValid = true;

    for (const field of fields) {
        for (const row of data) {
            const value = row[field];
            const problem = value === null || value === undefined ? undefined : getProblem(value, scaleType);

            if (problem) {
                // prettier-ignore
                logWarning("W013", `The "${field}" field contains ${typeof value} values (e.g. ${JSON.stringify(value)}), but the \`scaleType\` prop of <${componentName}> is "${scaleType}" which ${problem}`);
                isValid = false;
                break;
            }
        }
    }

    return isValid;
};

export { ensureValuesMatchScale };
