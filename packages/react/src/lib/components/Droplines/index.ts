import { Droplines as DroplinesBase, IDroplinesBaseProps } from "./Droplines";
import { withSVG } from "../../hoc";

export type IDroplinesProps = Omit<IDroplinesBaseProps, "layer">;

/**
 * Renders the droplines, from a data point to the axes, that are triggered by various plots
 */
export const Droplines = withSVG<IDroplinesProps>(DroplinesBase, "droplines");
