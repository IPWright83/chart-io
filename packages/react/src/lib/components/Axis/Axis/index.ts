import { Axis as AxisBase, IAxisProps } from "./Axis";
import { withSVG } from "../../../hoc";

import { Gridlines } from "./Gridlines";
import { Title } from "./Title";

import { getD3Axis } from "./getD3Axis";
import { getTransform } from "./getTransform";

/**
 * Represents an Axis, drawn along any side of the chart. Unlike `<XAxis>` & `<YAxis>` this doesn't
 * create a scale, so one must already exist for the `fields`
 */
const Axis = withSVG(AxisBase, "axis");

// @ts-expect-error: Extending the interface on purpose
Axis.getD3Axis = getD3Axis;

// @ts-expect-error: Extending the interface on purpose
Axis.getTransform = getTransform;

// istanbul ignore next
export { Axis, Gridlines, Title };
export type { IAxisProps };
