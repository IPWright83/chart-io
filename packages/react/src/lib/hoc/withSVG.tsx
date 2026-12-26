import { logWarning } from "@chart-io/core";
import type { IShapeStyle } from "@chart-io/core";

import React, { useRef } from "react";

import { useShapeStyle, useSVGShapeStyle } from "../hooks/useShapeStyle";

/**
 * Wraps a D3 layer to make it work as an SVG component
 * @param  WrappedComponent     The D3 layer to render to the SVG
 * @param  className            An optional class name to add to the DOM
 * @return                      The wrapped layer
 */
const withSVG = <P extends object>(WrappedComponent: React.ComponentType<P>, className: string) => {
    if (!className) {
        logWarning("W003", "className is required when using the withSVG higher order component");
    }

    /**
     * The SVG group that the component draws to
     * @param  shapeStyle   The theme's shape style
     * @param  props        The props for the wrapped component
     */
    function SVGLayer({ shapeStyle, props }: { shapeStyle: IShapeStyle | undefined; props: P }) {
        const layer = useRef(null);

        // Draws any shapes the plot adds with the theme's shape style
        useSVGShapeStyle(layer, shapeStyle);

        return (
            <g ref={layer} className={`g-${className}`}>
                <React.StrictMode>
                    <WrappedComponent {...props} layer={layer} />
                </React.StrictMode>
            </g>
        );
    }

    /**
     * Wraps a component within an SVG group
     * @param  {...any}            props        The rest of the props
     * @return {ReactDOMComponent}              The wrapped layer
     */
    return function withSVG(props) {
        const { shapeStyle, shapeStyleKey } = useShapeStyle();

        return <SVGLayer key={shapeStyleKey} shapeStyle={shapeStyle} props={props} />;
    };
};

export { withSVG };
