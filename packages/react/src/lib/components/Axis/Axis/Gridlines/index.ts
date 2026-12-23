import type { IGridlinesBaseProps } from "@chart-io/core";
import { withSVG } from "../../../../hoc";
import { Gridlines as GridlinesBase } from "./Gridlines";

import { getTickSize } from "./getTickSize";

export type IGridlinesProps = Omit<IGridlinesBaseProps, "layer">;

/**
 * Renders gridlines across the plot area for each of the ticks on an axis
 */
export const Gridlines = withSVG<IGridlinesProps>(GridlinesBase, "gridlines");

// @ts-expect-error: Extending the interface on purpose
Gridlines.getTickSize = getTickSize;
