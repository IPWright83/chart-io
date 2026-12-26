import type { IShapeCorners, IShapeStyle } from "../types";

import { isShapeStyled } from "./createStyledShape";
import type { IShapeType } from "./geometry";

/**
 * Creates the element for a shape, for use with D3's `selection.append()`. This is a plain primitive (e.g. a `<rect>`),
 * unless the shape style changes how it looks. In that case it's a `<path>` with a `data-shape` attribute, which is
 * drawn from the same geometry attributes that the primitive uses (e.g. `x`, `y`, `width` & `height`).
 * @param  type     The type of shape
 * @param  style    The shape style from the theme
 * @return          A function creating the element, typed as the primitive so plots can treat both the same way
 */
export function shapeElement<T extends IShapeType>(type: T, style: IShapeStyle | undefined) {
    const styled = isShapeStyled(style, type);

    return function (this: Element): SVGElementTagNameMap[T] {
        // Uses the parent's namespace, as canvas plots append to a detached element that isn't SVG
        const element = document.createElementNS(this.namespaceURI, styled ? "path" : type);

        if (styled) {
            element.setAttribute("data-shape", type);
        }

        return element as SVGElementTagNameMap[T];
    };
}

/**
 * Gets the value for a rect's `data-corners` attribute, which isn't needed unless the theme rounds corners
 * @param  style    The shape style from the theme
 * @param  corners  The corners to round
 * @return          The corners, or null to leave the attribute out
 */
export function shapeCorners(style: IShapeStyle | undefined, corners: IShapeCorners): IShapeCorners | null {
    return (style?.cornerRadius ?? 0) > 0 ? corners : null;
}
