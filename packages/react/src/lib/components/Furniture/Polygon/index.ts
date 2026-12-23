import { IPolygonProps, Polygon as PolygonBase } from "./Polygon";
import { withSVG } from "../../../hoc";

/**
 * Renders a Polygon on top of the chart
 */
export const Polygon = withSVG(PolygonBase, "polygon");

export type { IPolygonProps };
