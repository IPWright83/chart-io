export * from "./LegendOverlay";
export * from "./Legend";

import { ILegendOverlayProps, LegendOverlay as LegendOverlayBase } from "./LegendOverlay";
import { withSVG } from "../../hoc";

/**
 * Renders the Legend on top of the chart, docked to one of its sides or corners
 */
export const LegendOverlay = withSVG(LegendOverlayBase, "legend-overlay");

export type { ILegendOverlayProps };
