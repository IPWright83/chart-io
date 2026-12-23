import type { IOnClick, IOnMouseOut, IOnMouseOver } from "./IMouseEvents";
import type { IPlotProps } from "./IPlotProps";

/**
 * PropTypes that are common broadly common for Props
 */
export interface IEventPlotProps extends IPlotProps {
    /**
     * A function that will be triggered whenever the mouse moves over an element for the first time
     */
    onMouseOver?: IOnMouseOver;

    /**
     * A function that will be triggered whenever the mouse moves out an element
     */
    onMouseOut?: IOnMouseOut;

    /**
     * A function that will be triggered whenever the mouse clicks on an element
     */
    onClick?: IOnClick;
}
