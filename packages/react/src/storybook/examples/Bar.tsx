/**
 * Compares a value between categories, using horizontal bars. The categories are on the y axis.
 */
import React from "react";
import { Bar, XAxis, XYChart, YAxis } from "../../lib";

const data = [
    { product: "Laptop", sales: 120 },
    { product: "Phone", sales: 180 },
    { product: "Tablet", sales: 60 },
];

export const BarExample = () => (
    <XYChart data={data} width={600} height={400} plotMargin={{ left: 60, right: 30, top: 30, bottom: 30 }}>
        <YAxis fields="product" scaleType="band" />
        <XAxis fields="sales" />
        <Bar x="sales" y="product" />
    </XYChart>
);
