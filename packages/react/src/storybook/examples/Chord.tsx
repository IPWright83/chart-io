/**
 * Shows the flow between a set of nodes around a circle, with each row being a single flow.
 */
import React from "react";
import { Chord } from "../../lib";

const data = [
    { from: "London", to: "Paris", trips: 120 },
    { from: "Paris", to: "London", trips: 90 },
    { from: "London", to: "Berlin", trips: 60 },
    { from: "Berlin", to: "Paris", trips: 45 },
];

export const ChordExample = () => (
    <Chord data={data} source="from" target="to" value="trips" width={500} height={500} />
);
