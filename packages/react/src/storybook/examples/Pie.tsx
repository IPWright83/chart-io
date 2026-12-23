/**
 * Shows how much each category contributes to a total. Use `<Donut>` instead of `<Pie>` for a hole in the center.
 */
import React from "react";
import { Pie, RadialChart } from "../../lib";

const data = [
    { product: "Laptop", sales: 120 },
    { product: "Phone", sales: 180 },
    { product: "Tablet", sales: 60 },
];

export const PieExample = () => (
    <RadialChart data={data} width={400} height={400}>
        <Pie category="product" value="sales" />
    </RadialChart>
);
