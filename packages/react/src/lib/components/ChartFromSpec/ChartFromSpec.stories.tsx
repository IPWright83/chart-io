import type { IChartSpec } from "@chart-io/core";

import type { Meta } from "@storybook/react";
import React from "react";

import { SpecEditor } from "../../../storybook/SpecEditor";

import { ChartFromSpec } from "./ChartFromSpec";

export default {
    title: "Components/ChartFromSpec",
    component: ChartFromSpec,
    parameters: {
        chromatic: { delay: 300 },
    },
} as Meta<typeof ChartFromSpec>;

const data = [
    { month: "2024-01", sales: 12000, costs: 8000 },
    { month: "2024-02", sales: 18000, costs: 9500 },
    { month: "2024-03", sales: 15000, costs: 11000 },
    { month: "2024-04", sales: 21000, costs: 12500 },
];

const columnsSpec: IChartSpec = {
    version: 1,
    type: "xy",
    width: 500,
    height: 400,
    plotMargin: { left: 60, right: 30, top: 30, bottom: 40 },
    theme: { base: "light", background: "#fafafa" },
    axes: [
        { position: "left", fields: ["sales", "costs"], format: "currency" },
        { position: "bottom", fields: ["month"], scaleType: "band", format: "month" },
    ],
    plots: [{ type: "columns", x: "month", ys: ["sales", "costs"], grouped: true }],
    data,
};

const Template = (args) => <ChartFromSpec {...args} />;

export const Columns = {
    name: "Columns",
    render: Template,
    args: { spec: columnsSpec },
};

export const Mixed = {
    name: "Mixed Plots",
    render: Template,
    args: {
        spec: {
            ...columnsSpec,
            theme: "dark",
            plotMargin: { left: 80, right: 30, top: 30, bottom: 40 },
            axes: [
                { position: "left", fields: ["sales", "costs"], format: "compact", title: "Total ($)" },
                { position: "bottom", fields: ["month"], scaleType: "time", format: "month", ticks: 4 },
            ],
            plots: [
                { type: "area", x: "month", y: "sales" },
                { type: "line", x: "month", y: "costs", color: "orange" },
                { type: "scatter", x: "month", y: "costs", color: "orange", showInLegend: false },
            ],
        },
    },
};

export const Bars = {
    name: "Stacked Bars",
    render: Template,
    args: {
        spec: {
            ...columnsSpec,
            axes: [
                { position: "left", fields: ["month"], scaleType: "band", format: "month" },
                { position: "bottom", fields: ["sales", "costs"], aggregate: true, format: "compact" },
            ],
            plots: [{ type: "bars", xs: ["sales", "costs"], y: "month", stacked: true }],
        },
    },
};

export const Canvas = {
    name: "Using Canvas",
    render: Template,
    args: { spec: { ...columnsSpec, useCanvas: true } },
};

export const Editor = {
    name: "Live Editor",
    render: (args) => <SpecEditor initialSpec={args.spec} />,
    args: { spec: columnsSpec },
};
