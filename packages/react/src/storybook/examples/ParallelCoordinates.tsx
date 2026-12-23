/**
 * Compares many values for each item, with a vertical axis for each field and a line per row.
 */
import React from "react";
import { ParallelCoordinates } from "../../lib";

const data = [
    { food: "Apple", protein: 0.3, fat: 0.2, carbs: 14 },
    { food: "Egg", protein: 13, fat: 11, carbs: 1.1 },
    { food: "Rice", protein: 2.7, fat: 0.3, carbs: 28 },
];

export const ParallelCoordinatesExample = () => (
    <ParallelCoordinates data={data} name="food" dimensions={["protein", "fat", "carbs"]} width={600} height={400} />
);
