import type { IData } from "../../types";
import { getSuggestion } from "../findClosestMatch";
import { logWarning } from "../logger";

/**
 * Ensures that all of the fields exist within at least one row of the data and logs a warning for
 * each that doesn't
 * @param  data                 The full dataset
 * @param  props                The props that refer to fields in the data, e.g. `{ x: "month", ys: ["sales"] }`
 * @param  componentName        The name of the component that uses the fields
 * @return                      True if all the fields exist, or there's no data to check them against
 */
const ensureFieldsExist = (
    data: IData | undefined,
    props: Record<string, string | string[] | undefined>,
    componentName: string,
): boolean => {
    if (!data || data.length === 0) {
        return true;
    }

    let isValid = true;

    for (const [prop, value] of Object.entries(props)) {
        const fields = (Array.isArray(value) ? value : [value]).filter((field) => field !== undefined && field !== null);

        for (const field of fields) {
            if (data.some((row) => field in row)) {
                continue;
            }

            const knownFields = Array.from(new Set(data.flatMap((row) => Object.keys(row))));

            // prettier-ignore
            logWarning("W012", `The "${field}" field in the \`${prop}\` prop of <${componentName}> doesn't exist in the data. ${getSuggestion(field, knownFields)}`);
            isValid = false;
        }
    }

    return isValid;
};

export { ensureFieldsExist };
