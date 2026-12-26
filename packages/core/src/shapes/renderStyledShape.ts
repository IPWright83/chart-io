import { absolutize, normalize, parsePath } from "path-data-parser";
import type { IColor, IShapeStyle } from "../types";

import { getCanvasShapeStyle } from "./canvasShapeStyle";
import { createStyledShape, getStyledShape, isShapeStyled, resolveSketchStyle } from "./createStyledShape";
import type { IStyledShape } from "./createStyledShape";
import { readShapeGeometry } from "./geometry";
import type { IShapeGeometry } from "./geometry";

type ISegment = ReturnType<typeof normalize>[number];

const parsed = new Map<string, ISegment[]>();
const MAX_PARSED_CACHE = 5000;

/**
 * Parses SVG path data into absolute move, line, curve & close commands only
 * (arcs, quadratic curves etc. are converted), so it can be drawn with the basic canvas API
 * @param  d    The SVG path data
 * @return      The normalised segments
 */
function parse(d: string): ISegment[] {
    let segments = parsed.get(d);

    if (!segments) {
        segments = normalize(absolutize(parsePath(d)));

        // A simple bound on the cache, styled shapes are regenerated every frame while animating
        if (parsed.size >= MAX_PARSED_CACHE) {
            parsed.clear();
        }

        parsed.set(d, segments);
    }

    return segments;
}

/**
 * Traces SVG path data onto a canvas context. Path2D isn't available in every environment
 * (e.g. node-canvas) so the path is traced manually.
 * @param  context      The canvas context
 * @param  d            The SVG path data
 */
export function tracePath(context: CanvasRenderingContext2D, d: string) {
    context.beginPath();

    if (!d) {
        return;
    }

    parse(d).forEach(({ key, data }) => {
        switch (key) {
            case "M":
                context.moveTo(data[0], data[1]);
                break;
            case "L":
                context.lineTo(data[0], data[1]);
                break;
            case "C":
                context.bezierCurveTo(data[0], data[1], data[2], data[3], data[4], data[5]);
                break;
            case "Z":
                context.closePath();
                break;
        }
    });
}

/**
 * The paint used to render a shape
 */
export interface IShapePaint {
    fill?: string | null;
    fillOpacity?: number;
    stroke?: string | null;
    strokeOpacity?: number;
    strokeWidth?: number;
    opacity?: number;
}

const isPainted = (color: string | null | undefined) => !!color && color !== "none" && color !== "transparent";

/**
 * Paints styled shape paths onto a canvas
 * @param  context      The canvas context
 * @param  shape        The styled shape
 * @param  paint        The colors & widths of the shape
 * @param  style        The shape style from the theme
 * @param  translate    An optional translation to draw the shape with
 */
export function paintStyledShape(
    context: CanvasRenderingContext2D,
    shape: IStyledShape,
    paint: IShapePaint,
    style: IShapeStyle | undefined,
    translate?: [number, number],
) {
    const { fill, stroke, strokeWidth = 1, opacity = 1, fillOpacity = 1, strokeOpacity = 1 } = paint;
    const filled = isPainted(fill);

    context.save();

    if (translate) {
        context.translate(translate[0], translate[1]);
    }

    if (shape.sketched) {
        // Sketched shapes draw their outline and fill lines in the shape's color
        if (filled && shape.solidFill) {
            tracePath(context, shape.fill);
            context.globalAlpha = opacity * fillOpacity;
            context.fillStyle = fill;
            context.fill();
        }

        const strokeColor = filled ? fill : stroke;

        if (isPainted(strokeColor)) {
            // The thin sketched outline & fill lines of filled shapes look best with rounded ends. Unfilled
            // shapes (e.g. wide links) keep their usual line ends
            if (filled) {
                context.lineCap = "round";
                context.lineJoin = "round";
            }

            tracePath(context, shape.stroke);
            context.globalAlpha = opacity * (filled ? 1 : strokeOpacity);
            context.strokeStyle = strokeColor;
            context.lineWidth = filled ? resolveSketchStyle(style).strokeWidth : strokeWidth;
            context.stroke();
        }

        context.restore();
        return;
    }

    if (filled) {
        tracePath(context, shape.fill);
        context.globalAlpha = opacity * fillOpacity;
        context.fillStyle = fill;
        context.fill();
    }

    if (isPainted(stroke)) {
        tracePath(context, shape.stroke);
        context.globalAlpha = opacity * strokeOpacity;
        context.strokeStyle = stroke;
        context.lineWidth = strokeWidth;
        context.stroke();
    }

    context.restore();
}

/**
 * Reads the paint of a (virtual) DOM node
 * @param  node     The node
 * @return          The paint
 */
export function readShapePaint(node: Element): IShapePaint {
    const style = (node as HTMLElement).style;
    const value = (name: string) => style?.getPropertyValue(name) || node.getAttribute(name);

    return {
        fill: value("fill"),
        fillOpacity: Number(value("fill-opacity") || 1),
        stroke: value("stroke"),
        strokeOpacity: Number(value("stroke-opacity") || 1),
        strokeWidth: Number(value("stroke-width")?.toString().replace("px", "")) || 1,
        opacity: Number(value("opacity") || 1),
    };
}

/**
 * Renders a node marked with `data-shape` to the canvas, using the shape style
 * @param  context          The canvas context
 * @param  node             The (virtual) DOM node
 * @param  style            The shape style from the theme
 * @param  overrideColor    A color to fill with instead, used when drawing to the virtual (hit-testing) canvas
 */
export function renderStyledShape(
    context: CanvasRenderingContext2D,
    node: Element,
    style: IShapeStyle | undefined,
    overrideColor?: IColor,
) {
    const geometry = readShapeGeometry(node);

    if (!geometry) {
        return;
    }

    const paint = readShapePaint(node);
    const filled = isPainted(paint.fill);

    if (overrideColor) {
        // Hit-testing uses the plain (but rounded) geometry, so the hit area isn't affected by the sketch
        const shape = createStyledShape(geometry, { cornerRadius: style?.cornerRadius }, { filled, seed: 1 });
        paintStyledShape(
            context,
            shape,
            filled
                ? { fill: `${overrideColor}`, stroke: "rgb(255, 255, 255)", strokeWidth: 1 }
                : { stroke: `${overrideColor}`, strokeWidth: Math.max(paint.strokeWidth, 6) },
            undefined,
            (geometry as { translate?: [number, number] }).translate,
        );
        return;
    }

    renderStyledGeometry(context, node, geometry, paint, style);
}

/**
 * Renders a geometry to the canvas using the shape style. This is used by plots that draw directly to
 * the canvas (e.g. Line & Area) rather than through virtual DOM nodes.
 * @param  context      The canvas context
 * @param  key          Any object identifying the shape, used to keep its sketch stable between renders
 * @param  geometry     The plain geometry
 * @param  paint        The colors & widths of the shape
 * @param  style        The shape style from the theme
 */
export function renderStyledGeometry(
    context: CanvasRenderingContext2D,
    key: object,
    geometry: IShapeGeometry,
    paint: IShapePaint,
    style: IShapeStyle | undefined,
) {
    const shape = getStyledShape(key, geometry, style, isPainted(paint.fill));
    paintStyledShape(context, shape, paint, style, geometry.type === "path" ? geometry.translate : undefined);
}


const shapeKeys = new WeakMap<object, Map<string, object>>();

/**
 * Gets a stable object identifying a named shape belonging to an owner (e.g. one series of a plot),
 * for shapes that aren't represented by a DOM node
 * @param  owner    The owner of the shape, e.g. the plot's canvas
 * @param  name     The name of the shape within its owner
 * @return          A stable object identifying the shape
 */
export function getShapeKey(owner: object, name: string): object {
    let keys = shapeKeys.get(owner);
    if (!keys) {
        keys = new Map();
        shapeKeys.set(owner, keys);
    }

    let key = keys.get(name);
    if (!key) {
        key = {};
        keys.set(name, key);
    }

    return key;
}

/**
 * A D3 shape generator (e.g. `d3.line()`), which draws to its context or returns SVG path data without one
 */
export interface IPathGenerator<T> {
    (datum: T): string | null | void;
    context(context: CanvasRenderingContext2D | null): unknown;
}

/**
 * Draws a D3 shape straight to a canvas with the canvas's shape style (see `setCanvasShapeStyle`).
 * Used by plots that draw a path directly with a D3 shape generator, rather than through virtual DOM nodes.
 * @param  context      The canvas context
 * @param  name         A name identifying the path within the canvas (e.g. the series), keeping its sketch stable
 * @param  generator    The D3 shape generator
 * @param  datum        The data to generate the shape from
 * @param  paint        The colors & widths of the path
 * @param  translate    An optional translation to draw the path with
 */
export function renderCanvasPath<T>(
    context: CanvasRenderingContext2D,
    name: string,
    generator: IPathGenerator<T>,
    datum: T,
    paint: IShapePaint,
    translate?: [number, number],
) {
    const style = getCanvasShapeStyle(context.canvas);

    if (isShapeStyled(style, "path")) {
        generator.context(null);
        const d = generator(datum);

        if (d) {
            const key = getShapeKey(context.canvas, name);
            renderStyledGeometry(context, key, { type: "path", d, translate }, paint, style);
        }

        return;
    }

    // Without a style D3 can draw directly to the canvas, which avoids generating and then parsing path data
    context.save();

    if (translate) {
        context.translate(translate[0], translate[1]);
    }

    context.beginPath();
    generator.context(context);
    generator(datum);

    if (isPainted(paint.fill)) {
        context.fillStyle = paint.fill;
        context.fill();
    }

    if (isPainted(paint.stroke)) {
        context.strokeStyle = paint.stroke;
        context.lineWidth = paint.strokeWidth ?? 1;
        context.stroke();
    }

    context.restore();
}
