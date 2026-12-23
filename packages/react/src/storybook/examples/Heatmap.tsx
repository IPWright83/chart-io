/**
 * Shows a value for each combination of 2 categories, using a grid of colored cells.
 */
import React from "react";
import { Heatmap } from "../../lib";

const data = [
    { day: "Mon", time: "Morning", visitors: 20 },
    { day: "Mon", time: "Evening", visitors: 45 },
    { day: "Tue", time: "Morning", visitors: 30 },
    { day: "Tue", time: "Evening", visitors: 60 },
];

export const HeatmapExample = () => (
    <Heatmap
        data={data}
        rows="time"
        columns="day"
        value="visitors"
        width={500}
        height={400}
        plotMargin={{ left: 70, right: 30, top: 30, bottom: 30 }}
    />
);
