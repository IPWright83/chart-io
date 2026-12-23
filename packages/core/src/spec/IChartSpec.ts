import type { ICompassPosition, IMargin, IPosition, IScaleType } from "../types";

import type { ISpecFormat } from "./formats";
import type { ISpecColor } from "./ISpecColor";
import type { IThemeSpec } from "./IThemeSpec";

/**
 * The name of a field in the data
 */
export type ISpecField = string;

/**
 * A single value. Dates should be provided as an ISO 8601 string (e.g. `"2024-01-31"`)
 */
export type ISpecValue = string | number;

/**
 * An axis, which also creates the scale for its fields
 */
export interface IAxisSpec {
    /**
     * The side of the chart to draw the axis on
     */
    position: IPosition;
    /**
     * The fields that share this axis. This has to include all of the fields which the plots use
     * @minItems 1
     */
    fields: ISpecField[];
    /**
     * The type of scale to use, which is based on the data by default. Use `"band"` for the categories
     * of a column or bar, and `"time"` for dates
     */
    scaleType?: IScaleType;
    /**
     * Overrides the values that the axis covers, which is based on the data by default
     * @minItems 2
     */
    domain?: ISpecValue[];
    /**
     * Should the values of the fields be added together? This is needed for stacked plots
     * @default false
     */
    aggregate?: boolean;
    /**
     * A title for the axis
     */
    title?: string;
    /**
     * How to format the label of each tick
     */
    format?: ISpecFormat;
    /**
     * Should gridlines be drawn?
     * @default true
     */
    showGridlines?: boolean;
    /**
     * The approximate number of ticks
     * @minimum 0
     */
    ticks?: number;
    /**
     * The exact values to show a tick for, instead of using `ticks`
     */
    tickValues?: ISpecValue[];
    /**
     * The length of the ticks in pixels
     * @default 6
     */
    tickSizeInner?: number;
    /**
     * The length of the ticks at either end of the axis in pixels
     * @default 6
     */
    tickSizeOuter?: number;
    /**
     * The gap between a tick and its label in pixels
     * @default 3
     */
    tickPadding?: number;
}

interface IBasePlotSpec {
    /**
     * Should the plot respond to the mouse with markers & tooltips?
     * @default true
     */
    interactive?: boolean;
}

interface ISinglePlotSpec extends IBasePlotSpec {
    /**
     * The field for the x position
     */
    x: ISpecField;
    /**
     * The field for the y position
     */
    y: ISpecField;
    /**
     * The color of the plot, which comes from the theme by default
     */
    color?: ISpecColor;
    /**
     * Should the plot be included in the legend?
     * @default true
     */
    showInLegend?: boolean;
}

interface IMultiplePlotSpec extends IBasePlotSpec {
    /**
     * The field for the x position
     */
    x: ISpecField;
    /**
     * The fields for the y position, with one for each series
     * @minItems 1
     */
    ys: ISpecField[];
    /**
     * The color of each series, which come from the theme by default
     * @minItems 1
     */
    colors?: ISpecColor[];
}

interface ILayoutSpec {
    /**
     * Places the series on top of each other. The axis for the values also needs `aggregate`
     * @default false
     */
    stacked?: boolean;
    /**
     * Places the series next to each other
     * @default false
     */
    grouped?: boolean;
}

/** A single line, see `<Line>` */
export interface ILineSpec extends ISinglePlotSpec {
    type: "line";
}

/** A line for each of the `ys`, see `<Lines>` */
export interface ILinesSpec extends IMultiplePlotSpec {
    type: "lines";
}

/** A single area, see `<Area>` */
export interface IAreaSpec extends ISinglePlotSpec {
    type: "area";
    /**
     * The field for the bottom of the area, which is otherwise 0
     */
    y2?: ISpecField;
}

/** An area for each of the `ys`, see `<Areas>` */
export interface IAreasSpec extends IMultiplePlotSpec {
    type: "areas";
    /**
     * Places the series on top of each other. The axis for the values also needs `aggregate`
     * @default false
     */
    stacked?: boolean;
}

/** A set of points, see `<Scatter>` */
export interface IScatterSpec extends ISinglePlotSpec {
    type: "scatter";
    /**
     * The radius of each point in pixels
     * @minimum 0
     */
    radius?: number;
}

/** A set of points for each of the `ys`, see `<Scatters>` */
export interface IScattersSpec extends IMultiplePlotSpec {
    type: "scatters";
    /**
     * The radius of each point in pixels
     * @minimum 0
     */
    radius?: number;
}

/** A single set of vertical columns, see `<Column>` */
export interface IColumnSpec extends ISinglePlotSpec {
    type: "column";
}

/** Vertical columns for each of the `ys`, which have to be stacked or grouped. See `<Columns>` */
export interface IColumnsSpec extends IMultiplePlotSpec, ILayoutSpec {
    type: "columns";
}

/** A single set of horizontal bars, see `<Bar>` */
export interface IBarSpec extends ISinglePlotSpec {
    type: "bar";
}

/** Horizontal bars for each of the `xs`, which have to be stacked or grouped. See `<Bars>` */
export interface IBarsSpec extends IBasePlotSpec, ILayoutSpec {
    type: "bars";
    /**
     * The fields for the x position, with one for each series
     * @minItems 1
     */
    xs: ISpecField[];
    /**
     * The field for the y position
     */
    y: ISpecField;
    /**
     * The color of each series, which come from the theme by default
     * @minItems 1
     */
    colors?: ISpecColor[];
}

export type IXYPlotSpec =
    | ILineSpec
    | ILinesSpec
    | IAreaSpec
    | IAreasSpec
    | IScatterSpec
    | IScattersSpec
    | IColumnSpec
    | IColumnsSpec
    | IBarSpec
    | IBarsSpec;

/**
 * A chart with an X & Y axis, see `<XYChart>`
 */
export interface IXYChartSpec {
    /**
     * The URL of the JSON Schema, which allows editors to validate & autocomplete the spec
     */
    $schema?: string;
    /**
     * The version of the spec that this was written for
     * @default 1
     */
    version?: 1;
    type: "xy";
    /**
     * The data for the chart, with an object for each row
     */
    data: Record<string, string | number | null>[];
    /**
     * @minItems 1
     */
    axes: IAxisSpec[];
    /**
     * The plots to draw, with later ones on top
     */
    plots: IXYPlotSpec[];
    /**
     * Either the name of a theme, or some changes to make to one
     * @default "light"
     */
    theme?: "light" | "dark" | IThemeSpec;
    /**
     * The width in pixels
     * @minimum 1
     * @default 500
     */
    width?: number;
    /**
     * The height in pixels
     * @minimum 1
     * @default 500
     */
    height?: number;
    /**
     * The space around the plots in pixels, which is used by the axes
     * @default { left: 30, top: 30, right: 30, bottom: 30 }
     */
    plotMargin?: IMargin;
    /**
     * How long it takes to animate any changes in milliseconds
     * @minimum 0
     * @default 250
     */
    animationDuration?: number;
    /**
     * Should the plots use an HTML Canvas instead of SVG? This is faster for large datasets
     * @default false
     */
    useCanvas?: boolean;
    /**
     * Where the legend is placed, as a compass direction
     * @default "E"
     */
    legendPosition?: ICompassPosition;
}

/**
 * Describes a chart using only plain data, so that it can be stored or created as JSON
 */
export type IChartSpec = IXYChartSpec;
