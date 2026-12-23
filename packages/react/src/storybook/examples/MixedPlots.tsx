/**
 * Combines different types of plot on the same axes, such as a line over some columns.
 */
import React from "react";
import { Column, Line, XAxis, XYChart, YAxis } from "../../lib";

const data = [
    { month: "Jan", sales: 120, target: 130 },
    { month: "Feb", sales: 180, target: 140 },
    { month: "Mar", sales: 150, target: 150 },
];

export const MixedPlotsExample = () => (
    <XYChart data={data} width={600} height={400}>
        <YAxis fields={["sales", "target"]} />
        <XAxis fields="month" scaleType="band" />
        <Column x="month" y="sales" />
        <Line x="month" y="target" color="orange" />
    </XYChart>
);
