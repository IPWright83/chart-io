import { chartSelectors, observeShapes, setCanvasShapeStyle } from "@chart-io/core";
import type { IShapeStyle, IState } from "@chart-io/core";

import type React from "react";
import { useContext, useEffect, useState } from "react";
import { ReactReduxContext } from "react-redux";

const selectShapeStyle = (state: IState) => chartSelectors.theme(state)?.shape;

/**
 * Gets the shape style (e.g. rounded corners or sketch) from the chart's theme. Unlike `useSelector` this
 * doesn't require a store, since the SVG/Canvas layers are also used outside of a chart (e.g. furniture in tests)
 * @return  The shape style (undefined for plain shapes), and a key that changes whenever the style does. Plots choose
 *          which elements to draw using the style, so should be re-mounted with this key to draw in a new style.
 */
export function useShapeStyle(): { shapeStyle: IShapeStyle | undefined; shapeStyleKey: string } {
    const store = useContext(ReactReduxContext)?.store;
    const [shapeStyle, setShapeStyle] = useState(() => (store ? selectShapeStyle(store.getState()) : undefined));

    useEffect(() => {
        if (!store) {
            return;
        }

        const update = () => setShapeStyle(selectShapeStyle(store.getState()));
        update();

        return store.subscribe(update);
    }, [store]);

    return { shapeStyle, shapeStyleKey: shapeStyle ? JSON.stringify(shapeStyle) : "plain" };
}

/**
 * Keeps the shapes within an SVG layer styled using the theme's shape style. Plots describe each shape's
 * geometry with attributes (see `observeShapes` in `@chart-io/core`) and the styled path is generated for them.
 * @param  layer        The SVG layer containing the plot's shapes
 * @param  shapeStyle   The shape style from the theme
 */
export function useSVGShapeStyle(layer: React.MutableRefObject<Element>, shapeStyle: IShapeStyle | undefined) {
    useEffect(() => {
        // Without a style plots draw primitives (e.g. `<rect>`), so there is nothing to observe
        if (!layer.current || !shapeStyle) {
            return;
        }

        return observeShapes(layer.current, shapeStyle);
    }, [layer, shapeStyle]);
}

/**
 * Registers the theme's shape style against a plot's canvas, so the canvas renderers draw with it
 * @param  canvas       The plot's canvas
 * @param  shapeStyle   The shape style from the theme
 */
export function useCanvasShapeStyle(
    canvas: React.MutableRefObject<HTMLCanvasElement>,
    shapeStyle: IShapeStyle | undefined,
) {
    useEffect(() => {
        setCanvasShapeStyle(canvas.current, shapeStyle);
    }, [canvas, shapeStyle]);
}
