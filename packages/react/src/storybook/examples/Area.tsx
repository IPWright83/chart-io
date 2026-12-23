/**
 * Shows how one or more series change with the area below filled in, which can be stacked to show the total.
 */
import React from "react";
import { Areas, XAxis, XYChart, YAxis } from "../../lib";

const data = [
    { date: new Date(2024, 0, 1), online: 70, retail: 50 },
    { date: new Date(2024, 1, 1), online: 110, retail: 70 },
    { date: new Date(2024, 2, 1), online: 90, retail: 60 },
];

export const AreaExample = () => (
    <XYChart data={data} width={600} height={400}>
        <YAxis fields={["online", "retail"]} aggregate />
        <XAxis fields="date" scaleType="time" />
        <Areas x="date" ys={["online", "retail"]} stacked />
    </XYChart>
);
