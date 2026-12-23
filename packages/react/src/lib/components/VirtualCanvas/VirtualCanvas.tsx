import {
    addEventHandlers,
    chartSelectors,
    clearVirtualCanvas,
    IColorToDataMap,
    IState,
    removeEventHandlers,
    renderVirtualCanvas,
} from "@chart-io/core";

import { debounce } from "lodash";
import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useSelector, useStore } from "react-redux";

import { ChartContext } from "../../hooks";

import type { IRenderVirtualCanvasFunc } from "./getChildrenWithProps";
import { getChildrenWithProps } from "./getChildrenWithProps";
import { isVirtualCanvasRequired } from "./isVirtualCanvasRequired";

export const VIRTUAL_CANVAS_DEBOUNCE = 100;

export interface IVirtualCanvasProps {
    /**
     * The plots that are children of the virtual canvas
     */
    children: JSX.Element | JSX.Element[];
}

/**
 * The virtual canvas, draws elements to a non dom canvas and is used to
 * simulate mouse events on these elements
 * @param  {Object} props   The react props
 * @return {ReactElement}   A virtual canvas to add mouse events to canvas layers
 */
export function VirtualCanvas({ children }: IVirtualCanvasProps) {
    const width = useSelector((s: IState) => chartSelectors.dimensions.width(s));
    const height = useSelector((s: IState) => chartSelectors.dimensions.height(s));
    const store = useStore();

    // Many layers don't require the virtual canvas, so if they are all of these types then we don't include it.
    // We can't see a plot nested inside of another component, but it'll request the canvas when it renders
    const [hasRequestedCanvas, setHasRequestedCanvas] = useState(false);
    const includeVirtualCanvas = hasRequestedCanvas || isVirtualCanvasRequired(children);

    // This is going to be used for the main color -> datum lookup.
    // We need to use a useRef so dependencies (wiring up events) don't re-occur forcing a re-render loop
    const colorToData = useRef<IColorToDataMap>({});
    const canvasRef = useRef<HTMLCanvasElement>();

    // We can't trigger a useEffect when the colorToData ref changes so
    // instead we use a callback function to ensure we always grab the
    // correct reference when trying to do our data lookups in the
    // addEventHandlers function
    const getColorMap = useCallback(() => colorToData.current, [colorToData.current]);

    // Adds event handlers to the canvas for triggering events
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || !store) {
            return;
        }

        const { clickHandler, moveHandler } = addEventHandlers(canvas, getColorMap, store.dispatch);
        return () => {
            removeEventHandlers(canvas, clickHandler, moveHandler);
        };
    }, [canvasRef.current, store, getColorMap, includeVirtualCanvas]);

    // The dimensions are read when the debounced render occurs, so always need to be the latest
    const dimensions = useRef({ width, height });
    dimensions.current = { width, height };

    // This is a set of transient nodes, use as part of a debounced render function
    const nodes = useRef([]);

    // Render all the virtual nodes - this is debounced to ensure that we only trigger it once
    // after all of the child layers finished their render as we don't want layers to overwrite each other
    const renderAllVirtualNodes = useMemo(
        () =>
            debounce(async () => {
                const canvas = canvasRef.current;
                if (!canvas) {
                    return;
                }

                const { width, height } = dimensions.current;
                const nodesToRender = nodes.current;
                nodes.current = [];

                // Clear and re-render the virtual canvas
                clearVirtualCanvas(canvas, width, height);
                colorToData.current = await renderVirtualCanvas(canvas, width, height, nodesToRender);
            }, VIRTUAL_CANVAS_DEBOUNCE),
        [],
    );

    // Whenever a child (canvas layer) renders it'll call this renderVirtual function
    // at the end of its render loop. We need to ensure that all nodes (virtual dom elements)
    // exist within the dataset and then render the virtual canvas
    const renderVirtual: IRenderVirtualCanvasFunc = useCallback((update, events) => {
        nodes.current.push({ selection: update, events });

        // Avoid needlessly re-rendering all of the plots when we already have the canvas
        if (!canvasRef.current) {
            setHasRequestedCanvas(true);
        }

        renderAllVirtualNodes();
    }, []);

    // Plots nested within another component obtain the renderVirtual callback from the context
    const chartContext = useContext(ChartContext);
    const context = useMemo(
        () => ({ ...chartContext, renderVirtualCanvas: renderVirtual }),
        [chartContext, renderVirtual],
    );

    // We need to extend the child components to provide the renderVirtual callback down
    // which will automatically be called by any Canvas based layers
    const childrenWithProps = getChildrenWithProps(children, renderVirtual);

    const style = {
        position: "absolute" as const,
        opacity: 0,
        left: 0,
        top: 0,
        zindex: 10000,
    };

    return (
        <ChartContext.Provider value={context}>
            {childrenWithProps}
            {includeVirtualCanvas && (
                <foreignObject className="fo" width={width} height={height}>
                    <canvas
                        className="virtual-canvas"
                        width={width}
                        height={height}
                        ref={canvasRef}
                        style={style}
                    ></canvas>
                </foreignObject>
            )}
        </ChartContext.Provider>
    );
}
