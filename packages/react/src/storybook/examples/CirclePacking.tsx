/**
 * Shows a hierarchy as nested circles, sized by a value.
 */
import React from "react";
import { CirclePacking } from "../../lib";

const data = [
    { region: "Europe", country: "France", sales: 40 },
    { region: "Europe", country: "Spain", sales: 30 },
    { region: "Asia", country: "Japan", sales: 50 },
    { region: "Asia", country: "India", sales: 35 },
];

export const CirclePackingExample = () => (
    <CirclePacking data={data} categories={["region", "country"]} value="sales" width={500} height={500} />
);
