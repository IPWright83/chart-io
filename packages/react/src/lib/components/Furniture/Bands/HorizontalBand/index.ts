import { HorizontalBand as HorizontalBandBase, IHorizontalBandProps } from "./HorizontalBand";
import { withSVG } from "../../../../hoc";

/**
 * Highlights a range of y values, with a band across the width of the chart
 */
export const HorizontalBand = withSVG(HorizontalBandBase, "horizontal-band");

export type { IHorizontalBandProps };
