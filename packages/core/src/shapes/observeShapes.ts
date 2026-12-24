import type { IShapeStyle } from "../types";

import { getStyledShape, resolveSketchStyle } from "./createStyledShape";
import { readShapeGeometry } from "./geometry";
import type { IShapeGeometry, IShapeType } from "./geometry";

/**
 * The attributes that describe the geometry or paint of a shape. A change to any of these re-styles the shape.
 */
export const SHAPE_ATTRIBUTES = [
    "data-shape",
    "data-corners",
    "x",
    "y",
    "width",
    "height",
    "cx",
    "cy",
    "r",
    "points",
    "d",
    "fill",
    "style",
];

/**
 * Remembers the original `d` of each `path` shape. Other shapes keep their geometry in separate attributes (e.g. `x`),
 * but for these the plot writes to `d` and we then replace it with the styled version. Without the original, the next
 * change to the shape (e.g. its color) would sketch the already sketched path.
 */
const paths = new WeakMap<Element, { original: string; styled: string }>();

/**
 * Gets the path a plot drew, before any shape style was applied. Plots should use this rather than reading the `d`
 * attribute when they animate from the current path, otherwise they would animate from the sketched lines.
 * @param  node     The SVG path element
 * @return          The original path data
 */
export function getShapePath(node: Element): string | null {
    const current = node.getAttribute("d");
    const path = paths.get(node);

    // Anything other than the styled path we last wrote is a new path from the plot
    return path && path.styled === current ? path.original : current;
}

/**
 * Reads the geometry of an SVG shape element
 */
function readGeometry(node: Element, type: IShapeType): IShapeGeometry | null {
    if (type !== "path") {
        return readShapeGeometry(node);
    }

    const original = getShapePath(node);
    return original ? { type: "path", d: original } : null;
}

/**
 * Sets an inline style, only if it's different so that observers aren't notified needlessly
 */
function setStyle(element: SVGElement, property: string, value: string) {
    if (element.style.getPropertyValue(property) !== value) {
        element.style.setProperty(property, value);
    }
}

/**
 * Applies the shape style to an SVG element that has a `data-shape` attribute, writing its `d` attribute
 * (and for sketched shapes, its stroke) from the element's geometry
 * @param  node     The SVG element (expected to be a `<path>`)
 * @param  style    The shape style from the theme
 */
export function applyShapeStyle(node: Element, style: IShapeStyle) {
    const type = node.getAttribute("data-shape") as IShapeType;
    const geometry = type && readGeometry(node, type);
    if (!geometry) {
        return;
    }

    const element = node as SVGElement;
    const fill = element.style.getPropertyValue("fill") || node.getAttribute("fill");
    const filled = fill !== "none" && fill !== "transparent" && !(type === "path" && !fill);
    const shape = getStyledShape(node, geometry, style, filled);

    // We're about to replace the plot's `d`, so remember it to style (or animate) from next time
    if (geometry.type === "path") {
        paths.set(node, { original: geometry.d, styled: shape.d });
    }

    if (node.getAttribute("d") !== shape.d) {
        node.setAttribute("d", shape.d);
    }

    // Sketched filled shapes draw their outline and fill lines (e.g. hachure) in the shape's color, with rounded
    // line ends. The fill region is still present (for mouse events) but only visible with a solid fill.
    // Unfilled shapes (e.g. lines & links) keep their own stroke.
    if (shape.sketched && filled) {
        setStyle(element, "stroke-linecap", "round");
        setStyle(element, "stroke-linejoin", "round");
        setStyle(element, "stroke", fill || "black");
        setStyle(element, "stroke-width", `${resolveSketchStyle(style).strokeWidth}`);

        if (!shape.solidFill) {
            setStyle(element, "fill-opacity", "0");
        }
    }
}

/**
 * Adds any shape elements within a node (including itself) to a set
 */
function collect(node: Node, nodes: Set<Element>) {
    if (node.nodeType !== 1) {
        return;
    }

    const element = node as Element;
    if (element.hasAttribute("data-shape")) {
        nodes.add(element);
    }

    element.querySelectorAll("[data-shape]").forEach((child) => nodes.add(child));
}

/**
 * Watches an SVG layer for shape elements (those with a `data-shape` attribute) and keeps their path in sync
 * with their geometry.
 *
 * Plots only describe the geometry of a shape (e.g. `x`, `y`, `width` & `height` for a rect) and are free to
 * animate those attributes with D3 transitions. Mutation observers run after each animation frame's attribute
 * updates but before the browser paints, so the styled path is regenerated for every frame of an animation.
 * @param  root         The layer to observe
 * @param  style        The shape style from the theme
 * @return              A function to stop observing
 */
export function observeShapes(root: Element, style: IShapeStyle): () => void {
    const observer = new MutationObserver((records) => {
        const nodes = new Set<Element>();

        records.forEach((record) => {
            if (record.type === "attributes") {
                const target = record.target as Element;
                if (target.hasAttribute("data-shape")) {
                    nodes.add(target);
                }
            } else {
                record.addedNodes.forEach((node) => collect(node, nodes));
            }
        });

        nodes.forEach((node) => node.isConnected && applyShapeStyle(node, style));
    });

    observer.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: SHAPE_ATTRIBUTES });

    // Style anything that was drawn before we started observing
    root.querySelectorAll("[data-shape]").forEach((node) => applyShapeStyle(node, style));

    return () => observer.disconnect();
}
