/**
 * Multiple series can be placed side by side with `grouped`.
 */
import React from "react";
import { Columns, XAxis, XYChart, YAxis } from "../../lib";

const data = [
    { month: "Jan", sales: 120, costs: 80 },
    { month: "Feb", sales: 180, costs: 95 },
    { month: "Mar", sales: 150, costs: 110 },
];

export const GroupedColumnExample = () => (
    <XYChart data={data} width={600} height={400}>
        <YAxis fields={["sales", "costs"]} />
        <XAxis fields="month" scaleType="band" />
        <Columns x="month" ys={["sales", "costs"]} grouped />
    </XYChart>
);
