import type { IShapeCorners } from "../types";

import type { IShapeGeometry } from "./geometry";

/**
 * Rounds a number to 2 decimal places to keep generated paths compact
 */
const n = (value: number) => Math.round(value * 100) / 100;

/**
 * Works out the radius of each corner [topLeft, topRight, bottomRight, bottomLeft]
 * @param  corners      Which corners are rounded
 * @param  radius       The requested radius
 * @param  width        The width of the rectangle
 * @param  height       The height of the rectangle
 * @return              The radius of each corner, clamped so neighbouring corners never overlap
 */
function getCornerRadii(
    corners: IShapeCorners,
    radius: number,
    width: number,
    height: number,
): [number, number, number, number] {
    // When only one end is rounded both of its corners can use the whole of the other dimension
    switch (corners) {
        case "none":
            return [0, 0, 0, 0];
        case "top": {
            const r = Math.min(radius, width / 2, height);
            return [r, r, 0, 0];
        }
        case "bottom": {
            const r = Math.min(radius, width / 2, height);
            return [0, 0, r, r];
        }
        case "left": {
            const r = Math.min(radius, height / 2, width);
            return [r, 0, 0, r];
        }
        case "right": {
            const r = Math.min(radius, height / 2, width);
            return [0, r, r, 0];
        }
        default: {
            const r = Math.min(radius, width / 2, height / 2);
            return [r, r, r, r];
        }
    }
}

/**
 * Creates the path for a rectangle, optionally with rounded corners
 * @param  x            The x position
 * @param  y            The y position
 * @param  width        The width (negative widths are normalised)
 * @param  height       The height (negative heights are normalised)
 * @param  corners      Which corners should be rounded
 * @param  radius       The corner radius
 * @return              The SVG path data
 */
export function rectPath(
    x: number,
    y: number,
    width: number,
    height: number,
    corners: IShapeCorners = "all",
    radius = 0,
): string {
    const left = width < 0 ? x + width : x;
    const top = height < 0 ? y + height : y;
    const w = Math.abs(width);
    const h = Math.abs(height);

    if (!(radius > 0) || corners === "none") {
        return `M${n(left)},${n(top)}h${n(w)}v${n(h)}h${n(-w)}Z`;
    }

    const [tl, tr, br, bl] = getCornerRadii(corners, radius, w, h);
    const right = left + w;
    const bottom = top + h;
    const arc = (r: number, toX: number, toY: number) => (r > 0 ? `A${n(r)},${n(r)} 0 0 1 ${n(toX)},${n(toY)}` : "");

    return (
        `M${n(left + tl)},${n(top)}` +
        `H${n(right - tr)}${arc(tr, right, top + tr)}` +
        `V${n(bottom - br)}${arc(br, right - br, bottom)}` +
        `H${n(left + bl)}${arc(bl, left, bottom - bl)}` +
        `V${n(top + tl)}${arc(tl, left + tl, top)}Z`
    );
}

/**
 * Creates the path for a circle
 * @param  cx       The x position of the center
 * @param  cy       The y position of the center
 * @param  r        The radius
 * @return          The SVG path data
 */
export function circlePath(cx: number, cy: number, r: number): string {
    const radius = Math.max(0, r);
    return (
        `M${n(cx - radius)},${n(cy)}` +
        `A${n(radius)},${n(radius)} 0 1 0 ${n(cx + radius)},${n(cy)}` +
        `A${n(radius)},${n(radius)} 0 1 0 ${n(cx - radius)},${n(cy)}Z`
    );
}

/**
 * Creates the path for a polygon, optionally with rounded corners
 * @param  points       The vertices of the polygon
 * @param  radius       The corner radius
 * @return              The SVG path data
 */
export function polygonPath(points: Array<[number, number]>, radius = 0): string {
    if (points.length === 0) {
        return "";
    }

    if (!(radius > 0) || points.length < 3) {
        return `M${points.map(([x, y]) => `${n(x)},${n(y)}`).join("L")}Z`;
    }

    // For each vertex, cut back along both edges and join the cut points with a curve through the vertex
    const count = points.length;
    const segments = points.map((point, i) => {
        const previous = points[(i - 1 + count) % count];
        const next = points[(i + 1) % count];

        const toPrevious = [previous[0] - point[0], previous[1] - point[1]];
        const toNext = [next[0] - point[0], next[1] - point[1]];
        const lengthPrevious = Math.hypot(toPrevious[0], toPrevious[1]) || 1;
        const lengthNext = Math.hypot(toNext[0], toNext[1]) || 1;
        const cut = Math.min(radius, lengthPrevious / 2, lengthNext / 2);

        const start = [point[0] + (toPrevious[0] / lengthPrevious) * cut, point[1] + (toPrevious[1] / lengthPrevious) * cut];
        const end = [point[0] + (toNext[0] / lengthNext) * cut, point[1] + (toNext[1] / lengthNext) * cut];

        return { start, point, end };
    });

    return (
        segments
            .map(
                ({ start, point, end }, i) =>
                    `${i === 0 ? "M" : "L"}${n(start[0])},${n(start[1])}` +
                    `Q${n(point[0])},${n(point[1])} ${n(end[0])},${n(end[1])}`,
            )
            .join("") + "Z"
    );
}

/**
 * Creates the plain (un-sketched) path for a geometry, applying any corner radius
 * @param  geometry     The geometry
 * @param  radius       The corner radius for rectangles and polygons
 * @return              The SVG path data
 */
export function geometryPath(geometry: IShapeGeometry, radius = 0): string {
    switch (geometry.type) {
        case "rect":
            return rectPath(geometry.x, geometry.y, geometry.width, geometry.height, geometry.corners, radius);
        case "circle":
            return circlePath(geometry.cx, geometry.cy, geometry.r);
        case "polygon":
            return polygonPath(geometry.points, radius);
        case "polyline":
            return geometry.points.length > 0
                ? `M${geometry.points.map(([x, y]) => `${n(x)},${n(y)}`).join("L")}`
                : "";
        case "path":
            return geometry.d;
    }
}
