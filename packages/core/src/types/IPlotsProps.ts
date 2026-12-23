import type { IColor } from "./IColor";

/**
 * PropTypes that are common broadly common for Props
 */
export interface IPlotsProps {
    /**
     * The key of the field used for the x position
     */
    x: string;

    /**
     * The set of y fields to use to access the data for each plot
     */
    ys: Array<string>;

    /**
     * The set of colors to use for the different plots. Defaults to the theme's series colors
     */
    colors?: Array<IColor>;

    /**
     * Should the plot be interactive and be able to trigger markers & tooltips?
     * @default true
     */
    interactive?: boolean;

    /**
     * Should this plot use an HTML Canvas instead of SVG?
     * @default false
     */
    useCanvas?: boolean;
}
