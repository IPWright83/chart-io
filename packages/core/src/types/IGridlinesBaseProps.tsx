import { IPosition } from "./IPosition";
import { IScale } from "./IScale";
import { ITicks, ITickValues } from "./ITicks";

export interface IGridlinesBaseProps {
    /**
     * The position of the axis [top, bottom, left, right]
     */
    position: IPosition;
    /**
     * The D3 scale object used for the axis
     */
    scale: IScale;
    /**
     * Internal parameter - the SVG useRef layer
     */
    layer: React.MutableRefObject<Element>;
    /**
     * The approximate number of gridlines, or the interval between them for a time scale. See
     * https://github.com/d3/d3-axis#axis_ticks
     */
    ticks?: ITicks;
    /**
     * The padding, in pixels, between a tick and its label. See https://github.com/d3/d3-axis#axis_tickPadding
     * @default 3
     */
    tickPadding?: number;
    /**
     * The explicit values to draw a gridline for. See https://github.com/d3/d3-axis#axis_tickValues
     */
    tickValues?: ITickValues;
}
