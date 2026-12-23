/**
 * Compares a value between categories, using vertical columns.
 */
import React from "react";
import { Column, XAxis, XYChart, YAxis } from "../../lib";

const data = [
    { month: "Jan", sales: 120 },
    { month: "Feb", sales: 180 },
    { month: "Mar", sales: 150 },
];

export const ColumnExample = () => (
    <XYChart data={data} width={600} height={400} plotMargin={{ left: 75, right: 30, top: 30, bottom: 60 }}>
        <YAxis fields="sales" title="Sales" />
        <XAxis fields="month" scaleType="band" title="Month" />
        <Column x="month" y="sales" />
    </XYChart>
);
