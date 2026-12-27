/**
 * Which corners of a rectangular shape should be rounded. Bars and columns typically only
 * round the end that represents the data value, leaving the baseline square.
 */
export type IShapeCorners = "all" | "none" | "top" | "bottom" | "left" | "right";

/**
 * The fill patterns available when sketching a filled shape
 */
export type ISketchFillStyle = "hachure" | "solid" | "zigzag" | "cross-hatch" | "dots" | "dashed" | "zigzag-line";

/**
 * Configures the hand-drawn "sketch" look
 */
export interface ISketchStyle {
    /**
     * How rough the drawing is. 0 gives crisp straight lines, higher numbers are increasingly wobbly and curved.
     * Outlines are drawn twice to look more hand-drawn, unless the roughness is below 0.5
     * @default 1
     */
    roughness?: number;
    /**
     * How the inside of filled shapes is drawn. The default, "hachure", shades them with diagonal lines
     * @default "hachure"
     */
    fillStyle?: ISketchFillStyle;
    /**
     * The width of the lines used to draw filled shapes, both their outline and shading. Thicker lines are spaced
     * further apart. Unfilled shapes such as lines keep their own stroke width
     * @default 1
     */
    strokeWidth?: number;
}

/**
 * Configures how the shapes of every plot are drawn. Leaving this out of the theme
 * draws plain geometric shapes.
 */
export interface IShapeStyle {
    /**
     * The radius in pixels used to round the corners of rectangular and polygonal shapes
     * (e.g. Columns, Bars, Treemap tiles, Funnel segments). Radial plots that support corner
     * radii (e.g. Pie & Donut) use this as their default.
     * @default 0
     */
    cornerRadius?: number;
    /**
     * Draw every shape with a hand-drawn look. `true` uses the default sketch settings
     * @default false
     */
    sketch?: boolean | ISketchStyle;
}
