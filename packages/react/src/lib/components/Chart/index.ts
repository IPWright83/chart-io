import { Chart as ChartBase, IChartBaseProps, IChartRef } from "./Chart";
import { IWithStoreProps, withStore } from "../../hoc";

export interface IChartProps extends IChartBaseProps, IWithStoreProps {}

/**
 * Represents a chart, providing the data, dimensions & theme to everything inside of it. This is the
 * base that `<XYChart>` & `<RadialChart>` are built upon, and doesn't include any of the extras (such
 * as a Legend or Tooltips)
 */
const Chart = withStore<IChartProps, IChartRef>(ChartBase);

// istanbul ignore next
export { Chart, ChartBase };
export type { IChartBaseProps, IChartRef };
