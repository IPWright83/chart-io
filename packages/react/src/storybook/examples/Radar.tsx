/**
 * Compares multiple values for each item, with a polygon per row. The `<AngleAxis>` lists the fields as its `domain`.
 */
import React from "react";
import { AngleAxis, Radar, RadialAxis, RadialChart } from "../../lib";

const skills = ["speed", "power", "defense", "stamina"];
const data = [
    { player: "Alex", speed: 80, power: 65, defense: 70, stamina: 85 },
    { player: "Sam", speed: 60, power: 90, defense: 75, stamina: 55 },
];

export const RadarExample = () => (
    <RadialChart data={data} width={400} height={400} plotMargin={{ left: 60, right: 60, top: 60, bottom: 60 }}>
        <AngleAxis fields="category" domain={skills} />
        <RadialAxis fields={skills} domain={[0, 100]} />
        <Radar name="player" ys={skills} />
    </RadialChart>
);
