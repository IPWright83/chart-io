import { d3 } from "../d3";
import type { IShapeCorners } from "../types";

/**
 * The kinds of shape a plot can ask to be drawn. Set as the `data-shape` attribute on an element.
 *
 *  - `rect`    — reads `x`, `y`, `width`, `height` (and optional `data-corners`)
 *  - `circle`  — reads `cx`, `cy`, `r`
 *  - `polygon` — reads `points`
 *  - `polyline` — reads `points` (an open, unfilled line)
 *  - `path`    — any other path. In SVG the plot writes `d` itself. On canvas the geometry
 *                is taken from `data-path-type` (arc, link, link-radial, ribbon) or `d`.
 */
export type IShapeType = "rect" | "circle" | "polygon" | "polyline" | "path";

export interface IRectGeometry {
    type: "rect";
    x: number;
    y: number;
    width: number;
    height: number;
    corners: IShapeCorners;
}

export interface ICircleGeometry {
    type: "circle";
    cx: number;
    cy: number;
    r: number;
}

export interface IPolygonGeometry {
    type: "polygon" | "polyline";
    points: Array<[number, number]>;
}

export interface IPathGeometry {
    type: "path";
    d: string;
    /**
     * A translation the path should be drawn with (only used by canvas, where SVG would use a transform)
     */
    translate?: [number, number];
}

export type IShapeGeometry = IRectGeometry | ICircleGeometry | IPolygonGeometry | IPathGeometry;

/**
 * Parses an SVG `points` attribute into coordinate pairs
 * @param  points   The points attribute, e.g. "0,0 10,0 10,10"
 * @return          The coordinate pairs
 */
export function parsePoints(points: string | null): Array<[number, number]> {
    return (points ?? "")
        .trim()
        .split(/\s+/)
        .filter((pair) => pair.length > 0)
        .map((pair) => {
            const [x, y] = pair.split(",").map(Number);
            return [x, y] as [number, number];
        });
}

const num = (node: Element, name: string) => Number(node.getAttribute(name)) || 0;

/**
 * Builds the un-styled path for one of the path types the canvas renderers understand,
 * relative to its center where the type has one
 * @param  node     The (virtual) DOM node
 * @return          The path geometry, or null if there is no geometry to draw
 */
function readPathGeometry(node: Element): IPathGeometry | null {
    const pathType = node.getAttribute("data-path-type");
    const center: [number, number] = [num(node, "data-cx"), num(node, "data-cy")];

    switch (pathType) {
        case "arc": {
            const d = d3
                .arc()
                .innerRadius(num(node, "data-inner-radius"))
                .outerRadius(num(node, "data-outer-radius"))
                .padAngle(num(node, "data-pad-angle"))
                .cornerRadius(num(node, "data-corner-radius"))({
                startAngle: num(node, "data-start-angle"),
                endAngle: num(node, "data-end-angle"),
            } as d3.DefaultArcObject);

            return d ? { type: "path", d, translate: center } : null;
        }

        case "ribbon": {
            const ribbon = d3.ribbon().radius(num(node, "data-radius")) as unknown as (r: unknown) => string;
            const d = ribbon({
                source: { startAngle: num(node, "data-source-start-angle"), endAngle: num(node, "data-source-end-angle") },
                target: { startAngle: num(node, "data-target-start-angle"), endAngle: num(node, "data-target-end-angle") },
            });

            return d ? { type: "path", d, translate: center } : null;
        }

        case "link": {
            const x0 = num(node, "data-x0");
            const y0 = num(node, "data-y0");
            const x1 = num(node, "data-x1");
            const y1 = num(node, "data-y1");
            const midX = (x0 + x1) / 2;

            return { type: "path", d: `M${x0},${y0}C${midX},${y0},${midX},${y1},${x1},${y1}` };
        }

        case "link-radial": {
            const d = d3
                .linkRadial<unknown, { angle: number; radius: number }>()
                .angle((p) => p.angle)
                .radius((p) => p.radius)({
                source: { angle: num(node, "data-angle0"), radius: num(node, "data-radius0") },
                target: { angle: num(node, "data-angle1"), radius: num(node, "data-radius1") },
            });

            return d ? { type: "path", d, translate: center } : null;
        }

        default: {
            const d = node.getAttribute("d");
            return d ? { type: "path", d } : null;
        }
    }
}

/**
 * Reads the geometry of a node marked with a `data-shape` attribute
 * @param  node     The (virtual) DOM node
 * @return          The geometry of the shape, or null if it doesn't have a drawable shape
 */
export function readShapeGeometry(node: Element): IShapeGeometry | null {
    switch (node.getAttribute("data-shape") as IShapeType) {
        case "rect":
            return {
                type: "rect",
                x: num(node, "x"),
                y: num(node, "y"),
                width: num(node, "width"),
                height: num(node, "height"),
                corners: (node.getAttribute("data-corners") as IShapeCorners) ?? "all",
            };

        case "circle":
            return { type: "circle", cx: num(node, "cx"), cy: num(node, "cy"), r: num(node, "r") };

        case "polygon":
        case "polyline": {
            const type = node.getAttribute("data-shape") as "polygon" | "polyline";
            const points = parsePoints(node.getAttribute("points"));
            return points.length > 0 ? { type, points } : null;
        }

        case "path":
            return readPathGeometry(node);

        default:
            return null;
    }
}

/**
 * Creates a stable key describing a geometry, used to cache styled shapes
 * @param  geometry     The geometry
 * @return              The key
 */
export function getGeometryKey(geometry: IShapeGeometry): string {
    switch (geometry.type) {
        case "rect":
            return `r${geometry.x},${geometry.y},${geometry.width},${geometry.height},${geometry.corners}`;
        case "circle":
            return `c${geometry.cx},${geometry.cy},${geometry.r}`;
        case "polygon":
        case "polyline":
            return `${geometry.type}${geometry.points.join(" ")}`;
        case "path":
            return `d${geometry.d}`;
    }
}
