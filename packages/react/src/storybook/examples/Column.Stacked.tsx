/**
 * Or on top of each other with `stacked`, which also needs `aggregate` on the axis for the values.
 */
import React from "react";
import { Columns, XAxis, XYChart, YAxis } from "../../lib";

const data = [
    { month: "Jan", online: 70, retail: 50 },
    { month: "Feb", online: 110, retail: 70 },
    { month: "Mar", online: 90, retail: 60 },
];

export const StackedColumnExample = () => (
    <XYChart data={data} width={600} height={400}>
        <YAxis fields={["online", "retail"]} aggregate />
        <XAxis fields="month" scaleType="band" />
        <Columns x="month" ys={["online", "retail"]} stacked />
    </XYChart>
);
