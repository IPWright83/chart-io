import { d3 } from "../d3";
import { logWarning } from "../utils";
import { getCanvasShapeStyle, isShapeStyled, renderStyledShape } from "../shapes";
import type { IShapeType } from "../shapes";
import type { IColor } from "../types";

import { renderArc } from "./renderArc";
import { renderCircle } from "./renderCircle";
import { renderLink } from "./renderLink";
import { renderLinkRadial } from "./renderLinkRadial";
import { renderPolygon } from "./renderPolygon";
import { renderPolyline } from "./renderPolyline";
import { renderRect } from "./renderRect";
import { renderRibbon } from "./renderRibbon";
import { renderText } from "./renderText";

/**
 * The node name equivalent of each shape type. Shapes are always `<path>` elements, but are drawn
 * from their geometry attributes like the element they represent
 */
const SHAPE_NODE_NAMES: Record<IShapeType, string> = {
    rect: "RECT",
    circle: "CIRCLE",
    polygon: "POLYGON",
    polyline: "POLYLINE",
    path: "PATH",
};

/**
 * Renders the canvas elements based on the join
 * @param  context             The Canvas context object to render to
 * @param  join                The D3 data join to render
 * @param  colors              A list of colors
 */
export function renderElements(
    context: CanvasRenderingContext2D,
    join: d3.Transition<Element, unknown, any, unknown>,
    colors?: IColor[],
) {
    if (!join) {
        return;
    }

    // Used a manual index, as the `i` parameter for `.each` resets
    // when dealing with a nested selection. This is only needed for
    // accessing the color
    let index = 0;

    // The shape style (e.g. rounded or sketched) the canvas should be drawn with
    const shapeStyle = getCanvasShapeStyle(context.canvas);

    join.each((d, i, elements) => {
        const node = elements[i];
        const overrideColor = colors ? colors[index++] : null;

        // Shapes that are affected by the shape style are drawn by the shape renderer. Everything else
        // (including all shapes when there is no shape style) is drawn exactly as before
        const shapeType = node.getAttribute("data-shape") as IShapeType | null;
        if (shapeType && isShapeStyled(shapeStyle, shapeType)) {
            renderStyledShape(context, node, shapeStyle, overrideColor);
            return;
        }

        switch (shapeType ? SHAPE_NODE_NAMES[shapeType] : node.nodeName) {
            case "CIRCLE":
                renderCircle(context, node, overrideColor);
                break;

            case "RECT":
                renderRect(context, node, overrideColor);
                break;

            case "TEXT":
                renderText(context, node, overrideColor);
                break;

            case "POLYGON":
                renderPolygon(context, node, overrideColor);
                break;

            case "POLYLINE":
                renderPolyline(context, node, overrideColor);
                break;

            case "PATH":
                // A <path> can represent many different shapes, so rather than assuming every path
                // is the same kind of shape, dispatch using the `data-path-type` attribute stamped
                // onto the node when it's rendered to SVG
                switch (node.getAttribute("data-path-type")) {
                    case "arc":
                        renderArc(context, node, overrideColor);
                        break;

                    case "link":
                        renderLink(context, node, overrideColor);
                        break;

                    case "link-radial":
                        renderLinkRadial(context, node, overrideColor);
                        break;

                    case "ribbon":
                        renderRibbon(context, node, overrideColor);
                        break;

                    default:
                        logWarning("W006", `Unsupported path type: ${node.getAttribute("data-path-type")}`);
                        break;
                }
                break;

            default:
                logWarning("W006", `Unsupported node type: ${node.nodeName}`);
                break;
        }
    });
}
