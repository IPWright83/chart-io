import type { AxisTimeInterval } from "d3-axis";

/**
 * Suggests how many ticks an axis should have. Either an approximate number of ticks, or an interval
 * (e.g. `d3.timeMonth.every(1)`) for a time scale
 */
export type ITicks = number | AxisTimeInterval | number[];

/**
 * An explicit set of values to use for the ticks on an axis
 */
export type ITickValues = string[] | number[] | Date[];
