import { logWarning } from "../logger";

/**
 * Ensures that the chart is large enough for something to be visible and logs a warning if not
 * @param  width                The width of the chart
 * @param  height               The height of the chart
 * @param  componentName        The name of the chart component
 * @return                      True if the chart has a size
 */
const ensureValidDimensions = (width: number, height: number, componentName: string): boolean => {
    let isValid = true;

    for (const [prop, size] of Object.entries({ width, height })) {
        // Written this way around so that NaN is also invalid
        if (!(size > 0)) {
            // prettier-ignore
            logWarning("W015", `The \`${prop}\` prop of <${componentName}> is ${size}, so nothing will be visible. Provide a ${prop} in pixels which is greater than 0`);
            isValid = false;
        }
    }

    return isValid;
};

export { ensureValidDimensions };
