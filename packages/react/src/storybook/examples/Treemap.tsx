/**
 * Shows a hierarchy as nested rectangles, sized by a value. The outermost group is the first of the `categories`.
 */
import React from "react";
import { Treemap } from "../../lib";

const data = [
    { region: "Europe", country: "France", sales: 40 },
    { region: "Europe", country: "Spain", sales: 30 },
    { region: "Asia", country: "Japan", sales: 50 },
    { region: "Asia", country: "India", sales: 35 },
];

export const TreemapExample = () => (
    <Treemap data={data} categories={["region", "country"]} value="sales" width={600} height={400} />
);
