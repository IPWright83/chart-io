import { chartSelectors, observeShapes, setCanvasShapeStyle } from "@chart-io/core";
import type { IShapeObserver, IShapeStyle, IState } from "@chart-io/core";

import type React from "react";
import { useContext, useEffect, useRef, useState } from "react";
import { ReactReduxContext } from "react-redux";

const selectShapeStyle = (state: IState) => chartSelectors.theme(state)?.shape;

/**
 * Gets the shape style (e.g. rounded corners or sketch) from the chart's theme. Unlike `useSelector` this
 * doesn't require a store, since the SVG/Canvas layers are also used outside of a chart (e.g. furniture in tests)
 * @return  The shape style, or undefined for plain shapes
 */
export function useShapeStyleFromTheme(): IShapeStyle | undefined {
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

    return shapeStyle;
}

/**
 * Keeps the shapes within an SVG layer styled using the theme's shape style. Plots describe each shape's
 * geometry with attributes (see `observeShapes` in `@chart-io/core`) and the styled path is generated for them.
 * @param  layer    The SVG layer containing the plot's shapes
 */
export function useSVGShapeStyle(layer: React.MutableRefObject<Element>) {
    const shapeStyle = useShapeStyleFromTheme();
    const styleRef = useRef(shapeStyle);
    const observer = useRef<IShapeObserver>();

    styleRef.current = shapeStyle;

    useEffect(() => {
        if (!layer.current) {
            return;
        }

        observer.current = observeShapes(layer.current, () => styleRef.current);

        return () => {
            observer.current?.disconnect();
            observer.current = undefined;
        };
    }, [layer]);

    useEffect(() => {
        observer.current?.refresh();
    }, [shapeStyle]);
}

/**
 * Registers the theme's shape style against a plot's canvas, so the canvas renderers draw with it
 * @param  canvas   The plot's canvas
 * @return          A key that changes whenever the shape style changes. Plots only redraw when their data
 *                  changes, so the plot should be re-mounted with this key to redraw in the new style.
 */
export function useCanvasShapeStyle(canvas: React.MutableRefObject<HTMLCanvasElement>): string {
    const shapeStyle = useShapeStyleFromTheme();

    // Registered during render as well as in an effect, so it's in place before any plot draws
    setCanvasShapeStyle(canvas.current, shapeStyle);

    useEffect(() => {
        setCanvasShapeStyle(canvas.current, shapeStyle);
    }, [canvas, shapeStyle]);

    return shapeStyle ? JSON.stringify(shapeStyle) : "plain";
}
