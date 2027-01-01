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
    "transform",
];

/**
 * Remembers the original `d` of each `path` shape. Other shapes keep their geometry in separate attributes (e.g. `x`),
 * but for these the plot writes to `d` and we then replace it with the styled version. Without the original, the next
 * change to the shape (e.g. its color) would sketch the already sketched path.
 */
const paths = new WeakMap<Element, { original: string; styled: string }>();

const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * A decorative, non-interactive copy of each solid-filled sketch's hand-drawn outline (see `ensureOutline`)
 */
const outlines = new WeakMap<Element, SVGPathElement>();

/**
 * Gets (creating it if needed) the element used to draw a solid-filled sketch's hand-drawn outline on top
 * of its fill, keeping it immediately after the shape so it paints over the fill.
 *
 * Rough's hand-drawn retrace of a shape's outline only roughly follows its exact boundary. For simple
 * convex shapes that's invisible, but for a shape with a hole (e.g. a donut) or a concave boundary (e.g. a
 * chord ribbon) it can cross the real boundary, so filling it together with the exact shape in one SVG path
 * (as a single `fill` + `stroke` paint, the only way to draw a shape with one `<path>`) can wrongly cut into
 * or add to the visible fill. Canvas avoids this by filling the exact shape and stroking the sketched
 * outline as two separate operations; this draws them as two elements instead, to match.
 */
function ensureOutline(element: SVGElement): SVGPathElement {
    let outline = outlines.get(element);

    if (!outline) {
        outline = document.createElementNS(SVG_NS, "path");
        outline.setAttribute("fill", "none");
        outline.style.setProperty("pointer-events", "none");
        outlines.set(element, outline);
    }

    if (outline.previousSibling !== element) {
        element.parentNode?.insertBefore(outline, element.nextSibling);
    }

    return outline;
}

/**
 * Removes the decorative outline element created by `ensureOutline`, if there is one
 */
function removeOutline(element: Element) {
    outlines.get(element)?.remove();
    outlines.delete(element);
}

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

    // A solid fill is drawn as the shape's exact (un-sketched) geometry, with the sketched outline drawn
    // separately on top, purely decoratively. See `ensureOutline` for why these can't be one SVG path.
    const written = shape.sketched && filled && shape.solidFill ? shape.fill : shape.d;

    // We're about to replace the plot's `d`, so remember it to style (or animate) from next time
    if (geometry.type === "path") {
        paths.set(node, { original: geometry.d, styled: written });
    }

    if (shape.sketched && filled && shape.solidFill) {
        if (node.getAttribute("d") !== shape.fill) {
            node.setAttribute("d", shape.fill);
        }

        element.style.removeProperty("stroke");
        element.style.removeProperty("stroke-width");
        element.style.removeProperty("stroke-linecap");
        element.style.removeProperty("stroke-linejoin");

        const outline = ensureOutline(element);
        if (outline.getAttribute("d") !== shape.d) {
            outline.setAttribute("d", shape.d);
        }

        // Path shapes (e.g. arcs & ribbons) are drawn relative to a center, applied as a `transform`
        const transform = node.getAttribute("transform");
        if (transform) {
            outline.setAttribute("transform", transform);
        } else {
            outline.removeAttribute("transform");
        }

        setStyle(outline, "stroke", fill || "black");
        setStyle(outline, "stroke-width", `${resolveSketchStyle(style).strokeWidth}`);
        setStyle(outline, "stroke-linecap", "round");
        setStyle(outline, "stroke-linejoin", "round");
        setStyle(outline, "opacity", element.style.getPropertyValue("opacity"));
        return;
    }

    removeOutline(element);

    if (node.getAttribute("d") !== shape.d) {
        node.setAttribute("d", shape.d);
    }

    // Sketched filled shapes draw their outline and fill lines (e.g. hachure) in the shape's color, with rounded
    // line ends. The fill region is still present (for mouse events) but stays invisible (patterned fills, e.g.
    // hachure, are drawn by their lines, not their fill). Unfilled shapes (e.g. lines & links) keep their own stroke.
    if (shape.sketched && filled) {
        setStyle(element, "stroke-linecap", "round");
        setStyle(element, "stroke-linejoin", "round");
        setStyle(element, "stroke", fill || "black");
        setStyle(element, "stroke-width", `${resolveSketchStyle(style).strokeWidth}`);

        // Check the style rather than `shape.solidFill`, which is also false for shapes too small to sketch. Those
        // must keep the plot's own fill opacity, ready for when they grow (e.g. columns animating in).
        if (resolveSketchStyle(style).fillStyle !== "solid") {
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
        const removed = new Set<Element>();

        records.forEach((record) => {
            if (record.type === "attributes") {
                const target = record.target as Element;
                if (target.hasAttribute("data-shape")) {
                    nodes.add(target);
                }
            } else {
                record.addedNodes.forEach((node) => collect(node, nodes));
                record.removedNodes.forEach((node) => collect(node, removed));
            }
        });

        // A removed shape's decorative outline (see `ensureOutline`) is its own element, so it isn't removed
        // along with it
        removed.forEach((node) => !node.isConnected && removeOutline(node));

        nodes.forEach((node) => node.isConnected && applyShapeStyle(node, style));
    });

    observer.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: SHAPE_ATTRIBUTES });

    // Style anything that was drawn before we started observing
    root.querySelectorAll("[data-shape]").forEach((node) => applyShapeStyle(node, style));

    return () => observer.disconnect();
}
