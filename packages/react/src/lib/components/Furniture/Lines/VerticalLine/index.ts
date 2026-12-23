import { IVerticalLineProps, VerticalLine as VerticalLineBase } from "./VerticalLine";
import { withSVG } from "../../../../hoc";

/**
 * Highlights a single x value, with a line across the height of the chart
 */
export const VerticalLine = withSVG(VerticalLineBase, "vertical-line");

export type { IVerticalLineProps };
