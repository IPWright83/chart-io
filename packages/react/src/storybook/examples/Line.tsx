/**
 * Shows how one or more series change, typically over time.
 */
import React from "react";
import { Lines, XAxis, XYChart, YAxis } from "../../lib";

const data = [
    { date: new Date(2024, 0, 1), sales: 120, costs: 80 },
    { date: new Date(2024, 1, 1), sales: 180, costs: 95 },
    { date: new Date(2024, 2, 1), sales: 150, costs: 110 },
];

export const LineExample = () => (
    <XYChart data={data} width={600} height={400}>
        <YAxis fields={["sales", "costs"]} />
        <XAxis fields="date" scaleType="time" />
        <Lines x="date" ys={["sales", "costs"]} />
    </XYChart>
);
