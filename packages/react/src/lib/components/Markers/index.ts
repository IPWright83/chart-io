import { IMarkersBaseProps, Markers as MarkersBase } from "./Markers";
import { withSVG } from "../../hoc";

export type IMarkersProps = Omit<IMarkersBaseProps, "layer">;

/**
 * Renders the markers, highlighting data points, that are triggered by various plots
 */
export const Markers = withSVG<IMarkersProps>(MarkersBase, "markers");
