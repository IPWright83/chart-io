/**
 * Shows an area around a circle, for values that repeat in a cycle such as the hours of a day.
 */
import React from "react";
import { AngleAxis, RadialArea, RadialAxis, RadialChart } from "../../lib";

const data = [
    { hour: 0, visitors: 10 },
    { hour: 6, visitors: 25 },
    { hour: 12, visitors: 80 },
    { hour: 18, visitors: 60 },
    { hour: 24, visitors: 10 },
];

export const RadialAreaExample = () => (
    <RadialChart data={data} width={400} height={400} plotMargin={{ left: 50, right: 50, top: 50, bottom: 50 }}>
        <AngleAxis fields="hour" scaleType="linear" />
        <RadialAxis fields="visitors" />
        <RadialArea x="hour" y="visitors" />
    </RadialChart>
);
