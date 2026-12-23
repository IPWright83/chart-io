import type { IZoomBrushProps } from "./ZoomBrush";
import { ZoomBrush as ZoomBrushBase } from "./ZoomBrush";

import { withSVG } from "../../hoc";

/**
 * Renders a brush, with a preview of the plots, that can be used to zoom in on a section of the chart
 */
export const ZoomBrush = withSVG<IZoomBrushProps>(ZoomBrushBase, "zoom-brush");

export type { IZoomBrushProps };
