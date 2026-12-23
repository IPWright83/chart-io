/**
 * Shows the relationship between 2 values. Add a `z` field and a `<ZAxis>` to turn it into a bubble chart.
 */
import React from "react";
import { Scatter, XAxis, XYChart, YAxis, ZAxis } from "../../lib";

const data = [
    { height: 160, weight: 55, age: 21 },
    { height: 172, weight: 68, age: 35 },
    { height: 185, weight: 84, age: 48 },
];

export const ScatterExample = () => (
    <XYChart data={data} width={600} height={400}>
        <YAxis fields="weight" />
        <XAxis fields="height" />
        <ZAxis fields="age" />
        <Scatter x="height" y="weight" z="age" />
    </XYChart>
);
