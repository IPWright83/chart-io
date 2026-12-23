import { childrenToArray } from "../../utils";

/**
 * Determine if droplines should be shown based on the plots used
 * @param  children     The array of React elements
 * @return              True if droplines should be enabled
 */
export function shouldShowDroplines(children: any): boolean {
    const plots = childrenToArray(children);

    // Just a single child
    if (plots.length <= 1) {
        return true;
    }

    const names = plots.map((child) => child.type?.name ?? child.type);

    // Disable vertical drop lines when we have multiple Line or Area
    if (names.includes("Areas") || names.includes("Lines")) {
        return false;
    }

    // Check for manually added multiple Line or Area plots
    return names.filter((n) => n === "Area" || n === "Line").length <= 1;
}
