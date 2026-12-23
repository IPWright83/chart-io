/* eslint-disable react/prop-types */
import { d3 } from "@chart-io/core";
import { chartSelectors, IState, logDebug } from "@chart-io/core";

import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

interface IWithXYPlotProps {
    /**
     * The layer to be rendered upon, provided by the `withSVG` or `withCanvas` higher order components
     */
    layer?: React.MutableRefObject<Element>;
    /**
     * The key of the field used for the x position
     */
    x?: string;
    /**
     * The key of the field used for the y position
     */
    y?: string;
    /**
     * The keys of the fields used for the x position, when there's more than one
     */
    xs?: string[];
    /**
     * The keys of the fields used for the y position, when there's more than one
     */
    ys?: string[];
    /**
     * Should we suppress clipping for this plot?
     */
    noClip?: boolean;
}

/**
 * Wraps a plot and handles some of the basics such as missing layers or scales
 * @param  WrappedComponent     The D3 layer to render
 * @return                      The wrapped layer
 */
const withXYPlot = <P extends object>(WrappedComponent: React.ComponentType<P>) => {
    /**
     * Wraps a component and handles some of the potentially missing parts
     * @param  {...any}    plotProps            All the props
     * @return {ReactDOMComponent}              The wrapped layer
     */
    return function withXYPlot(plotProps: P) {
        const { x, y, xs, ys, noClip, ...props } = plotProps as IWithXYPlotProps;
        const xScale = useSelector((s: IState) => chartSelectors.scales.getScale(s, x || xs?.[0], "plot"));
        const yScale = useSelector((s: IState) => chartSelectors.scales.getScale(s, y || ys?.[0], "plot"));
        const plotClipPath = useSelector((s: IState) => chartSelectors.plotClipPath(s));

        // TODO: need to do the same with the virtual canvas

        // We need to pass the ref through a useState due to the problem
        // of forwarding refs - https://reactjs.org/docs/forwarding-refs.html
        const [layer, setLayer] = useState({ current: undefined });
        useEffect(() => {
            setLayer(props.layer);

            // noClip is used to suppress clipping on brush plots
            if (props.layer.current && !noClip) {
                d3.select(props.layer.current).attr("clip-path", `url(#${plotClipPath})`);
            }
        }, [props.layer, plotClipPath, noClip]);

        // Unable to render without the layer avaliable
        if (!layer.current) {
            logDebug("Skipping render - layer not yet avaliable");
            return null;
        }

        if (!xScale) {
            logDebug(`Skipping render - X scale [${x || xs?.[0]}] not avaliable`);
        } else if (!yScale) {
            logDebug(`Skipping render - Y scale [[${y || ys?.[0]}]] not avaliable`);
        }

        if (!xScale || !yScale) {
            return null;
        }

        // https://stackoverflow.com/a/54583335/21061
        return <WrappedComponent layer={layer} x={x} y={y} ys={ys} xs={xs} {...(props as P)} />;
    };
};

export { withXYPlot };
