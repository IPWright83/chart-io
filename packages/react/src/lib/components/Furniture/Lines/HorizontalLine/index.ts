import { HorizontalLine as HorizontalLineBase, IHorizontalLineProps } from "./HorizontalLine";
import { withSVG } from "../../../../hoc";

/**
 * Highlights a single y value, with a line across the width of the chart
 */
export const HorizontalLine = withSVG(HorizontalLineBase, "horizontal-line");

export type { IHorizontalLineProps };
