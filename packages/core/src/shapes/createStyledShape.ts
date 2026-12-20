import rough from "roughjs";
import type { IShapeStyle, ISketchStyle } from "../types";

import { getGeometryKey } from "./geometry";
import type { IShapeGeometry, IShapeType } from "./geometry";
import { geometryPath } from "./paths";

/**
 * The result of styling a shape. Both SVG and canvas render from these paths
 * so the two renderers always look the same.
 */
export interface IStyledShape {
    /**
     * The region that is filled with the shape's color (and used for hit testing). Empty for unfilled shapes
     */
    fill: string;
    /**
     * The lines that are stroked. For a plain shape this is the shape's own outline
     */
    stroke: string;
    /**
     * A single path containing everything, used by SVG where a shape is one `<path>` element
     */
    d: string;
    /**
     * True if the shape has been drawn with the sketch style
     */
    sketched: boolean;
    /**
     * True if a sketched, filled shape should have its fill region painted (the `solid` fill style),
     * rather than only its fill lines (e.g. hachure)
     */
    solidFill: boolean;
}

export type IResolvedSketchStyle = Required<ISketchStyle>;

const DEFAULT_SKETCH: IResolvedSketchStyle = {
    roughness: 1,
    bowing: 1,
    fillStyle: "hachure",
    hachureGap: 4,
    hachureAngle: -41,
    fillWeight: 1,
    strokeWidth: 1,
    disableMultiStroke: false,
};

/**
 * Resolves the sketch settings for a shape style, applying defaults
 * @param  style    The shape style from the theme
 * @return          The full sketch settings, or null if sketching is turned off
 */
export function resolveSketchStyle(style: IShapeStyle | undefined): IResolvedSketchStyle | null {
    if (!style?.sketch) {
        return null;
    }

    return style.sketch === true ? DEFAULT_SKETCH : { ...DEFAULT_SKETCH, ...style.sketch };
}

/**
 * Determines if a shape style changes how a given shape type is drawn. When it doesn't, renderers can
 * keep drawing the shape exactly as they always have.
 * @param  style    The shape style from the theme
 * @param  type     The type of shape
 * @return          True if the style changes the shape
 */
export function isShapeStyled(style: IShapeStyle | undefined, type: IShapeType | null): boolean {
    if (!style || !type) {
        return false;
    }

    if (style.sketch) {
        return true;
    }

    return (style.cornerRadius ?? 0) > 0 && (type === "rect" || type === "polygon");
}

let generator: ReturnType<typeof rough.generator> | undefined;
const getGenerator = () => (generator = generator ?? rough.generator());

/**
 * Converts the sets of a rough drawable into separate path strings
 */
function getSketchPaths(drawable: ReturnType<ReturnType<typeof rough.generator>["path"]>) {
    const gen = getGenerator();
    const paths = { fill: "", hatch: "", outline: "" };

    drawable.sets.forEach((set) => {
        const d = gen.opsToPath(set);

        switch (set.type) {
            case "fillPath":
                paths.fill += d;
                break;
            case "fillSketch":
                paths.hatch += d;
                break;
            default:
                paths.outline += d;
                break;
        }
    });

    return paths;
}

/**
 * Creates a rough drawable for a geometry, using rough's dedicated shapes where they give a nicer result
 */
function createDrawable(geometry: IShapeGeometry, basePath: string, rounded: boolean, options: object) {
    const gen = getGenerator();

    if (geometry.type === "rect" && !rounded) {
        const x = geometry.width < 0 ? geometry.x + geometry.width : geometry.x;
        const y = geometry.height < 0 ? geometry.y + geometry.height : geometry.y;
        return gen.rectangle(x, y, Math.abs(geometry.width), Math.abs(geometry.height), options);
    }

    if (geometry.type === "circle") {
        return gen.circle(geometry.cx, geometry.cy, geometry.r * 2, options);
    }

    if (geometry.type === "polygon" && !rounded) {
        return gen.polygon(geometry.points, options);
    }

    if (geometry.type === "polyline") {
        return gen.linearPath(geometry.points, options);
    }

    return gen.path(basePath, options);
}

/**
 * Checks if a geometry is too small (or invalid) to be sketched. Rough produces scribbles for
 * zero sized shapes, which would otherwise appear e.g. at the base of a column as it animates in.
 */
function isDegenerate(geometry: IShapeGeometry): boolean {
    switch (geometry.type) {
        case "rect":
            return !(Math.abs(geometry.width) >= 0.5 && Math.abs(geometry.height) >= 0.5);
        case "circle":
            return !(geometry.r >= 0.5);
        case "polygon":
        case "polyline":
            return geometry.points.some(([x, y]) => !isFinite(x) || !isFinite(y));
        case "path":
            return geometry.d.length === 0 || geometry.d.includes("NaN");
    }
}

export interface IStyledShapeOptions {
    /**
     * True if the shape is filled (rather than just stroked, like a line)
     */
    filled: boolean;
    /**
     * The seed for the sketch randomness. The same seed always produces the same sketch for the
     * same geometry, which keeps shapes stable between renders and smooth while animating.
     */
    seed: number;
}

/**
 * Applies a shape style to a geometry
 * @param  geometry     The plain geometry of the shape
 * @param  style        The shape style from the theme
 * @param  options      Whether the shape is filled and the seed for sketching
 * @return              The styled paths to render
 */
export function createStyledShape(
    geometry: IShapeGeometry,
    style: IShapeStyle | undefined,
    { filled, seed }: IStyledShapeOptions,
): IStyledShape {
    const radius = style?.cornerRadius ?? 0;
    const basePath = geometryPath(geometry, radius);
    const sketch = resolveSketchStyle(style);

    if (!sketch) {
        return { fill: filled ? basePath : "", stroke: basePath, d: basePath, sketched: false, solidFill: false };
    }

    if (isDegenerate(geometry)) {
        return { fill: "", stroke: "", d: "", sketched: true, solidFill: false };
    }

    const rounded = radius > 0;
    const options = {
        seed,
        roughness: sketch.roughness,
        bowing: sketch.bowing,
        fillStyle: sketch.fillStyle,
        hachureGap: sketch.hachureGap,
        hachureAngle: sketch.hachureAngle,
        fillWeight: sketch.fillWeight,
        strokeWidth: sketch.strokeWidth,
        disableMultiStroke: sketch.disableMultiStroke,
        // Any color will do; only the geometry of the generated paths is used
        fill: filled ? "#000" : undefined,
    };

    const paths = getSketchPaths(createDrawable(geometry, basePath, rounded, options));
    const solidFill = filled && sketch.fillStyle === "solid";

    // Patterned fills (e.g. hachure) have no fill region of their own, but one is still needed so the
    // whole shape (not just its lines) responds to the mouse in SVG. Generate the matching solid region.
    //
    // Rough approximates curved paths (e.g. arcs & areas) with very few points when filling them, which
    // can cut across holes such as the middle of a donut. Use the exact path for their fill region instead.
    if (filled && geometry.type === "path") {
        paths.fill = basePath;
    } else if (filled && !solidFill) {
        paths.fill = getSketchPaths(
            createDrawable(geometry, basePath, rounded, { ...options, fillStyle: "solid" }),
        ).fill;
    }

    const stroke = paths.fill + paths.hatch + paths.outline;

    return { fill: paths.fill, stroke, d: stroke, sketched: true, solidFill };
}

const seeds = new WeakMap<object, number>();
let nextSeed = 1;

/**
 * Gets a stable seed for an element, so it is always sketched the same way
 * @param  node     The element (or any object identifying the shape)
 * @return          The seed
 */
export function getShapeSeed(node: object): number {
    let seed = seeds.get(node);

    if (seed === undefined) {
        seed = nextSeed;
        nextSeed = (nextSeed % 2147483646) + 1;
        seeds.set(node, seed);
    }

    return seed;
}

interface ICacheEntry {
    key: string;
    style: IShapeStyle | undefined;
    filled: boolean;
    result: IStyledShape;
}

const cache = new WeakMap<object, ICacheEntry>();

/**
 * Applies a shape style to the geometry of an element, re-using the previous result if nothing has changed.
 * Sketching is relatively expensive, and elements are frequently redrawn without changing (e.g. on hover).
 * @param  node         The element (or any object identifying the shape)
 * @param  geometry     The plain geometry of the shape
 * @param  style        The shape style from the theme
 * @param  filled       True if the shape is filled
 * @return              The styled paths to render
 */
export function getStyledShape(
    node: object,
    geometry: IShapeGeometry,
    style: IShapeStyle | undefined,
    filled: boolean,
): IStyledShape {
    const key = getGeometryKey(geometry);
    const cached = cache.get(node);

    if (cached && cached.key === key && cached.style === style && cached.filled === filled) {
        return cached.result;
    }

    const result = createStyledShape(geometry, style, { filled, seed: getShapeSeed(node) });
    cache.set(node, { key, style, filled, result });

    return result;
}
