import type { IShapeStyle } from "../types";

const styles = new WeakMap<HTMLCanvasElement, IShapeStyle>();

/**
 * Registers the shape style a canvas should be drawn with. The canvas renderers look the style up from
 * the canvas they are drawing to, so plots don't need to pass it through every render call.
 * @param  canvas   The canvas element
 * @param  style    The shape style from the theme (or undefined for plain shapes)
 */
export function setCanvasShapeStyle(canvas: HTMLCanvasElement | null | undefined, style: IShapeStyle | undefined) {
    if (!canvas) {
        return;
    }

    if (style) {
        styles.set(canvas, style);
    } else {
        styles.delete(canvas);
    }
}

/**
 * Gets the shape style registered for a canvas
 * @param  canvas   The canvas element
 * @return          The shape style, or undefined for plain shapes
 */
export function getCanvasShapeStyle(canvas: HTMLCanvasElement | null | undefined): IShapeStyle | undefined {
    return canvas ? styles.get(canvas) : undefined;
}
