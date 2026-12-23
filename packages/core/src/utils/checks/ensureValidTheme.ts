import type { ITheme } from "../../types";
import { themes } from "../../themes";
import { getSuggestion } from "../findClosestMatch";
import { logWarning } from "../logger";

const FILL_STYLES = ["hachure", "solid", "zigzag", "cross-hatch", "dots", "dashed", "zigzag-line"];

// The sketch settings that represent a size or an amount. An angle can be negative
const POSITIVE_SKETCH_SETTINGS = ["roughness", "bowing", "hachureGap", "fillWeight", "strokeWidth"];

// A theme may come from JavaScript or JSON, so the shape could contain anything
interface IUncheckedShape {
    cornerRadius?: unknown;
    sketch?: Record<string, unknown> | boolean;
}

const isPositiveNumber = (value: unknown) => typeof value === "number" && value >= 0;

/**
 * Ensures that a theme only contains valid values and logs a warning for each that isn't
 * @param  theme                The name of a theme or a custom theme
 * @param  componentName        The name of the chart component
 * @return                      True if the theme is valid
 */
const ensureValidTheme = (theme: string | ITheme | undefined, componentName: string): boolean => {
    const problems: string[] = [];

    if (typeof theme === "string") {
        if (!Object.keys(themes).includes(theme)) {
            problems.push(`"${theme}" isn't the name of a theme. ${getSuggestion(theme, Object.keys(themes))}`);
        }
    } else {
        const shape = (theme as { shape?: IUncheckedShape })?.shape;
        const sketch = typeof shape?.sketch === "object" ? shape.sketch : undefined;

        const checkPositive = (name: string, value: unknown) => {
            if (value !== undefined && value !== null && !isPositiveNumber(value)) {
                problems.push(`\`${name}\` is ${JSON.stringify(value)}. It should be a number of 0 or more`);
            }
        };

        checkPositive("shape.cornerRadius", shape?.cornerRadius);
        POSITIVE_SKETCH_SETTINGS.forEach((name) => checkPositive(`shape.sketch.${name}`, sketch?.[name]));

        const fillStyle = sketch?.fillStyle;
        if (fillStyle !== undefined && fillStyle !== null && !FILL_STYLES.includes(fillStyle as string)) {
            // prettier-ignore
            problems.push(`\`shape.sketch.fillStyle\` is ${JSON.stringify(fillStyle)}. ${getSuggestion(`${fillStyle}`, FILL_STYLES)}`);
        }
    }

    problems.forEach((problem) =>
        logWarning("W016", `The \`theme\` prop of <${componentName}> is invalid, ${problem}`),
    );

    return problems.length === 0;
};

export { ensureValidTheme };
