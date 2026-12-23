import { Crosshair as CrosshairBase, ICrosshairProps } from "./Crosshair";
import { withSVG } from "../../hoc";

/**
 * Renders a crosshair that follows the position of the mouse
 */
export const Crosshair = withSVG<ICrosshairProps>(CrosshairBase, "crosshair");

export type { ICrosshairProps };
