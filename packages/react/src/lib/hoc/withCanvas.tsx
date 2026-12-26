import { chartSelectors, IState, logWarning } from "@chart-io/core";
import type { IShapeStyle } from "@chart-io/core";

import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";

import { useCanvasShapeStyle, useShapeStyle } from "../hooks/useShapeStyle";

/**
 * Wraps a D3 layer to make it work as a Canvas component
 * @param  WrappedComponent     The D3 layer to render to the Canvas
 * @param  className            An optional class name to add to the DOM
 * @return                      The wrapped layer
 */
const withCanvas = <P extends object>(WrappedComponent: React.ComponentType<P>, className: string) => {
    if (!className) {
        logWarning("W003", "className is required when using the withCanvas higher order component");
    }

    /**
     * The canvas, and the detached layer that the component draws to
     * @param  shapeStyle   The theme's shape style
     * @param  props        The props for the wrapped component
     */
    function CanvasLayer({ shapeStyle, props }: { shapeStyle: IShapeStyle | undefined; props: P }) {
        const canvas = useRef(null);
        const [layer, setLayer] = useState({});

        const width = useSelector((s: IState) => chartSelectors.dimensions.width(s));
        const height = useSelector((s: IState) => chartSelectors.dimensions.height(s));

        // Draws the plot with the theme's shape style
        useCanvasShapeStyle(canvas, shapeStyle);

        useEffect(() => {
            setLayer({ current: document.createElement("custom") });
        }, []);

        return (
            <React.Fragment>
                <foreignObject width={width} height={height} style={styles.foreignObject}>
                    <canvas
                        className={`canvas ${className}`}
                        width={width}
                        height={height}
                        ref={canvas}
                        style={styles.canvas}
                    ></canvas>
                </foreignObject>
                <WrappedComponent {...props} layer={layer} canvas={canvas.current} />
            </React.Fragment>
        );
    }

    /**
     * Wraps a component within a Canvas
     * @param  {...any}            props        The rest of the props
     * @return {ReactDOMComponent}              The wrapped layer
     */
    return function withCanvas(props) {
        const { shapeStyle, shapeStyleKey } = useShapeStyle();

        return <CanvasLayer key={shapeStyleKey} shapeStyle={shapeStyle} props={props} />;
    };
};

const styles = {
    canvas: {
        position: "absolute" as const,
        left: 0,
        top: 0,
    },
    foreignObject: {
        pointerEvents: "none" as const,
    },
};

export { withCanvas };
