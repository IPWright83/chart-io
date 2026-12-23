/**
 * Shows the flow between multiple stages, with a column for each field in `categories`.
 */
import React from "react";
import { Sankey } from "../../lib";

const data = [
    { source: "Search", page: "Home", outcome: "Purchase", visitors: 40 },
    { source: "Search", page: "Product", outcome: "Leave", visitors: 60 },
    { source: "Email", page: "Product", outcome: "Purchase", visitors: 30 },
];

export const SankeyExample = () => (
    <Sankey data={data} categories={["source", "page", "outcome"]} value="visitors" width={600} height={400} />
);
