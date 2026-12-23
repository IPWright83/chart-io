import { IVerticalBandProps, VerticalBand as VerticalBandBase } from "./VerticalBand";
import { withSVG } from "../../../../hoc";

/**
 * Highlights a range of x values, with a band across the height of the chart
 */
export const VerticalBand = withSVG(VerticalBandBase, "vertical-band");

export type { IVerticalBandProps };
