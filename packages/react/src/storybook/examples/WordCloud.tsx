/**
 * Shows a set of words, sized by a value such as how often they're used.
 */
import React from "react";
import { WordCloud } from "../../lib";

const data = [
    { word: "React", mentions: 90 },
    { word: "Charts", mentions: 65 },
    { word: "SVG", mentions: 30 },
    { word: "Canvas", mentions: 25 },
];

export const WordCloudExample = () => (
    <WordCloud data={data} category="word" value="mentions" width={500} height={400} />
);
