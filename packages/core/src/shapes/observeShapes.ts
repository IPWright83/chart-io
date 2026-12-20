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

interface ISVGShapeState {
    /**
     * The path the plot itself last wrote (for `path` shapes)
     */
    source?: string | null;
    /**
     * The path we last wrote
     */
    written?: string;
    /**
     * The original values of any styles we've overridden
     */
    overrides?: Map<string, string>;
}

const states = new WeakMap<Element, ISVGShapeState>();

/**
 * Overrides an inline style on an element, remembering the original so it can be restored
 */
function override(element: SVGElement, state: ISVGShapeState, property: string, value: string) {
    state.overrides = state.overrides ?? new Map();

    if (!state.overrides.has(property)) {
        state.overrides.set(property, element.style.getPropertyValue(property));
    }

    if (element.style.getPropertyValue(property) !== value) {
        element.style.setProperty(property, value);
    }
}

/**
 * Restores any inline styles that were overridden
 */
function restore(element: SVGElement, state: ISVGShapeState) {
    state.overrides?.forEach((value, property) => {
        if (value) {
            element.style.setProperty(property, value);
        } else {
            element.style.removeProperty(property);
        }
    });

    state.overrides = undefined;
}

/**
 * Reads the geometry of an SVG shape element
 */
function readGeometry(node: Element, type: IShapeType, state: ISVGShapeState): IShapeGeometry | null {
    if (type !== "path") {
        return readShapeGeometry(node);
    }

    // For paths the plot writes `d` itself. Anything other than what we last wrote is a new path from the plot
    const current = node.getAttribute("d");
    if (current !== state.written) {
        state.source = current;
    }

    return state.source ? { type: "path", d: state.source } : null;
}

/**
 * Applies the shape style to an SVG element that has a `data-shape` attribute, writing its `d` attribute
 * (and for sketched shapes, its stroke) from the element's geometry
 * @param  node     The SVG element (expected to be a `<path>`)
 * @param  style    The shape style from the theme
 */
export function applyShapeStyle(node: Element, style: IShapeStyle | undefined) {
    const type = node.getAttribute("data-shape") as IShapeType;
    if (!type) {
        return;
    }

    let state = states.get(node);
    if (!state) {
        state = {};
        states.set(node, state);
    }

    const geometry = readGeometry(node, type, state);
    if (!geometry) {
        return;
    }

    const element = node as SVGElement;
    const fill = element.style.getPropertyValue("fill") || node.getAttribute("fill");
    const filled = fill !== "none" && fill !== "transparent" && !(type === "path" && !fill);
    const shape = getStyledShape(node, geometry, style, filled);

    if (node.getAttribute("d") !== shape.d) {
        node.setAttribute("d", shape.d);
    }
    state.written = shape.d;

    if (!shape.sketched) {
        restore(element, state);
        return;
    }

    // Sketched filled shapes draw their outline and fill lines (e.g. hachure) in the shape's color, with rounded
    // line ends. The fill region is still present (for mouse events) but only visible with a solid fill.
    // Unfilled shapes (e.g. lines & links) keep their own stroke.
    if (filled) {
        override(element, state, "stroke-linecap", "round");
        override(element, state, "stroke-linejoin", "round");
        override(element, state, "stroke", fill || "black");
        override(element, state, "stroke-width", `${resolveSketchStyle(style).strokeWidth}`);

        if (!shape.solidFill) {
            override(element, state, "fill-opacity", "0");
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

export interface IShapeObserver {
    /**
     * Re-applies the shape style to every shape (e.g. after the style has changed)
     */
    refresh: () => void;
    /**
     * Stops observing
     */
    disconnect: () => void;
}

/**
 * Watches an SVG layer for shape elements (those with a `data-shape` attribute) and keeps their path in sync
 * with their geometry and the shape style.
 *
 * Plots only describe the geometry of a shape (e.g. `x`, `y`, `width` & `height` for a rect) and are free to
 * animate those attributes with D3 transitions. Mutation observers run after each animation frame's attribute
 * updates but before the browser paints, so the styled path is regenerated for every frame of an animation.
 * @param  root         The layer to observe
 * @param  getStyle     A function returning the current shape style
 * @return              The observer
 */
export function observeShapes(root: Element, getStyle: () => IShapeStyle | undefined): IShapeObserver {
    const refresh = () => root.querySelectorAll("[data-shape]").forEach((node) => applyShapeStyle(node, getStyle()));

    if (typeof MutationObserver === "undefined") {
        // istanbul ignore next
        return { refresh, disconnect: () => undefined };
    }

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

        const style = getStyle();
        nodes.forEach((node) => node.isConnected && applyShapeStyle(node, style));
    });

    observer.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: SHAPE_ATTRIBUTES });
    refresh();

    return { refresh, disconnect: () => observer.disconnect() };
}
