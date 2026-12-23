/**
 * Shows a hierarchy as rings (also known as a sunburst), with the first category as the innermost ring.
 */
import React from "react";
import { RadialChart, StackedDonut } from "../../lib";

const data = [
    { region: "Europe", country: "France", sales: 40 },
    { region: "Europe", country: "Spain", sales: 30 },
    { region: "Asia", country: "Japan", sales: 50 },
    { region: "Asia", country: "India", sales: 35 },
];

export const StackedDonutExample = () => (
    <RadialChart data={data} width={400} height={400}>
        <StackedDonut categories={["region", "country"]} value="sales" />
    </RadialChart>
);
