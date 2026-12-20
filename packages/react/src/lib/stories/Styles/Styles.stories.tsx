import { themes } from "@chart-io/core";
import type { IShapeStyle, ITheme } from "@chart-io/core";

import type { Meta, StoryObj } from "@storybook/react";
import React, { useMemo, useState } from "react";

import { gdp_dataset } from "../../../data/gdp_dataset";
import { nutrients_dataset } from "../../../data/nutrients_dataset";
import { trade_flows_dataset } from "../../../data/trade_flows_dataset";
import {
    AngleAxis,
    Areas,
    Bar,
    Chord,
    CirclePacking,
    Columns,
    Dendrogram,
    Donut,
    Funnel,
    Lines,
    ParallelCoordinates,
    Pie,
    Radar,
    RadialAxis,
    RadialChart,
    Sankey,
    Scatter,
    Treemap,
    XAxis,
    XYChart,
    YAxis,
} from "../../components";

/**
 * A small seeded random number generator, so every story renders the same data (keeping visual tests stable)
 * while the "Randomise data" button can still produce new data to show the styles animating
 */
function createRandom(seed: number) {
    let state = seed + 0x6d2b79f5;
    return () => {
        state = (state + 0x6d2b79f5) | 0;
        let t = Math.imul(state ^ (state >>> 15), 1 | state);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

function createMonthlyData(seed: number) {
    const random = createRandom(seed);
    return MONTHS.map((month, i) => ({
        month,
        date: new Date(2024, i, 1),
        sales: Math.round(40 + random() * 60),
        costs: Math.round(20 + random() * 40),
        profit: Math.round(5 + random() * 30),
    }));
}

function createScatterData(seed: number) {
    const random = createRandom(seed + 1000);
    return Array.from({ length: 30 }, () => ({ x: Math.round(random() * 100), y: Math.round(random() * 100) }));
}

const continentData = Array.from(
    gdp_dataset.reduce(
        (byContinent, d) => byContinent.set(d.continent, (byContinent.get(d.continent) ?? 0) + d.gdp),
        new Map<string, number>(),
    ),
    ([continent, gdp]) => ({ continent, gdp }),
);

const funnelData = [
    { stage: "Visits", count: 12000 },
    { stage: "Product Views", count: 6400 },
    { stage: "Added to Cart", count: 2300 },
    { stage: "Checkout", count: 1200 },
    { stage: "Purchases", count: 640 },
];

const skills = ["Speed", "Power", "Defense", "Stamina", "Agility"];
const players = [
    { player: "Player A", Speed: 80, Power: 65, Defense: 70, Stamina: 85, Agility: 60 },
    { player: "Player B", Speed: 60, Power: 90, Defense: 75, Stamina: 55, Agility: 80 },
];

const nutrientDimensions = ["calories", "protein", "fat", "carbs", "fiber"];

const WIDTH = 360;
const HEIGHT = 260;
const XY_MARGIN = { left: 40, right: 15, top: 15, bottom: 30 };
const MARGIN = { left: 15, right: 15, top: 15, bottom: 15 };

/**
 * A titled card holding one chart in the gallery
 */
function Card({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <figure style={styles.card}>
            <figcaption style={styles.caption}>{title}</figcaption>
            {children}
        </figure>
    );
}

interface IStyleGalleryProps {
    /**
     * The shape style to demonstrate
     */
    shape?: IShapeStyle;
    /**
     * Should the charts render to a Canvas instead of SVG?
     */
    useCanvas: boolean;
    /**
     * Use the dark theme as the base theme
     */
    dark: boolean;
    /**
     * An optional font family, e.g. a handwritten font to go with the sketch style
     */
    fontFamily?: string;
}

/**
 * Renders a gallery of chart types, all using the same shape style
 */
function StyleGallery({ shape, useCanvas, dark, fontFamily }: IStyleGalleryProps) {
    const [seed, setSeed] = useState(1);
    const monthly = useMemo(() => createMonthlyData(seed), [seed]);
    const scatter = useMemo(() => createScatterData(seed), [seed]);

    const theme = useMemo<ITheme>(() => {
        const base = dark ? themes.dark : themes.light;
        return {
            ...base,
            font: fontFamily ? { ...base.font, family: fontFamily } : base.font,
            label: fontFamily ? { ...base.label, fontFamily } : base.label,
            shape,
        };
    }, [shape, dark, fontFamily]);

    const xy = { data: monthly, width: WIDTH, height: HEIGHT, plotMargin: XY_MARGIN, theme, useCanvas, contextMenu: false };
    const chart = { width: WIDTH, height: HEIGHT, plotMargin: MARGIN, theme, useCanvas };

    return (
        <div style={{ ...styles.page, background: dark ? "#222" : "#f5f5f5", color: dark ? "#eee" : "#222" }}>
            <div style={styles.toolbar}>
                <button onClick={() => setSeed((s) => s + 1)}>Randomise data</button>
                <span style={styles.hint}>Updates the XY charts so you can see the style animating</span>
            </div>

            <div style={styles.grid}>
                <Card title="Grouped Columns">
                    <XYChart {...xy}>
                        <YAxis fields={["sales", "costs"]} />
                        <XAxis fields={["month"]} scaleType="band" showGridlines={false} />
                        <Columns x="month" ys={["sales", "costs"]} grouped />
                    </XYChart>
                </Card>

                <Card title="Stacked Columns">
                    <XYChart {...xy}>
                        <YAxis fields={["sales", "costs", "profit"]} aggregate />
                        <XAxis fields={["month"]} scaleType="band" showGridlines={false} />
                        <Columns x="month" ys={["sales", "costs", "profit"]} stacked />
                    </XYChart>
                </Card>

                <Card title="Bars">
                    <XYChart {...xy}>
                        <YAxis fields={["month"]} scaleType="band" showGridlines={false} />
                        <XAxis fields={["sales"]} />
                        <Bar x="sales" y="month" />
                    </XYChart>
                </Card>

                <Card title="Lines">
                    <XYChart {...xy}>
                        <YAxis fields={["sales", "costs"]} />
                        <XAxis fields={["date"]} scaleType="time" showGridlines={false} />
                        <Lines x="date" ys={["sales", "costs"]} />
                    </XYChart>
                </Card>

                <Card title="Stacked Areas">
                    <XYChart {...xy}>
                        <YAxis fields={["sales", "costs"]} aggregate />
                        <XAxis fields={["date"]} scaleType="time" showGridlines={false} />
                        <Areas x="date" ys={["sales", "costs"]} stacked />
                    </XYChart>
                </Card>

                <Card title="Scatter">
                    <XYChart {...xy} data={scatter}>
                        <YAxis fields={["y"]} />
                        <XAxis fields={["x"]} />
                        <Scatter x="x" y="y" radius={6} />
                    </XYChart>
                </Card>

                <Card title="Pie">
                    <RadialChart {...chart} data={continentData} contextMenu={false}>
                        <Pie category="continent" value="gdp" />
                    </RadialChart>
                </Card>

                <Card title="Donut">
                    <RadialChart {...chart} data={continentData} contextMenu={false}>
                        <Donut category="continent" value="gdp" padAngle={0.02} />
                    </RadialChart>
                </Card>

                <Card title="Radar">
                    <RadialChart {...chart} data={players} contextMenu={false}>
                        <AngleAxis fields="category" domain={skills} />
                        <RadialAxis fields={skills} />
                        <Radar name="player" ys={skills} filled />
                    </RadialChart>
                </Card>

                <Card title="Treemap">
                    <Treemap {...chart} data={gdp_dataset} categories={["continent", "country"]} value="gdp" />
                </Card>

                <Card title="Circle Packing">
                    <CirclePacking {...chart} data={gdp_dataset} categories={["continent", "country"]} value="gdp" />
                </Card>

                <Card title="Funnel">
                    <Funnel {...chart} data={funnelData} category="stage" value="count" />
                </Card>

                <Card title="Sankey">
                    <Sankey {...chart} data={gdp_dataset} categories={["continent", "sector"]} value="gdp" />
                </Card>

                <Card title="Chord">
                    <Chord {...chart} data={trade_flows_dataset} source="from" target="to" value="trade" />
                </Card>

                <Card title="Dendrogram">
                    <Dendrogram {...chart} data={gdp_dataset} categories={["continent", "country"]} value="gdp" />
                </Card>

                <Card title="Parallel Coordinates">
                    <ParallelCoordinates
                        {...chart}
                        plotMargin={{ left: 30, right: 30, top: 25, bottom: 25 }}
                        data={nutrients_dataset}
                        dimensions={nutrientDimensions}
                        name="food"
                    />
                </Card>
            </div>
        </div>
    );
}

const styles = {
    page: { padding: 16, fontFamily: "sans-serif" },
    toolbar: { display: "flex", alignItems: "center", gap: 12, marginBottom: 16 },
    hint: { fontSize: 12, opacity: 0.7 },
    grid: { display: "flex", flexWrap: "wrap" as const, gap: 16 },
    card: { margin: 0, padding: 8, background: "rgba(127, 127, 127, 0.08)", borderRadius: 8 },
    caption: { fontSize: 13, fontWeight: 600, marginBottom: 6 },
};

/**
 * A handwritten font stack to pair with the sketch style
 */
const HANDWRITTEN_FONT = '"Segoe Print", "Bradley Hand", "Comic Sans MS", "Chalkboard SE", cursive';

const meta: Meta<typeof StyleGallery> = {
    title: "Styles",
    component: StyleGallery,
    parameters: {
        layout: "fullscreen",
        chromatic: { delay: 1000 },
    },
    argTypes: {
        useCanvas: { control: "boolean", description: "Render every chart to a Canvas instead of SVG" },
        dark: { control: "boolean", description: "Use the dark theme as the base theme" },
        shape: { control: "object", description: "The `shape` style set on the theme" },
        fontFamily: { control: "text" },
    },
    args: {
        useCanvas: false,
        dark: false,
    },
};

export default meta;

type Story = StoryObj<typeof StyleGallery>;

export const Plain: Story = {
    name: "Plain (Default)",
    args: { shape: undefined },
};

export const PlainCanvas: Story = {
    name: "Plain (Canvas)",
    args: { ...Plain.args, useCanvas: true },
};

export const Rounded: Story = {
    args: { shape: { cornerRadius: 6 } },
};

export const RoundedCanvas: Story = {
    name: "Rounded (Canvas)",
    args: { ...Rounded.args, useCanvas: true },
};

export const Sketch: Story = {
    args: { shape: { sketch: true }, fontFamily: HANDWRITTEN_FONT },
};

export const SketchCanvas: Story = {
    name: "Sketch (Canvas)",
    args: { ...Sketch.args, useCanvas: true },
};

export const SketchSolid: Story = {
    name: "Sketch Solid",
    args: { shape: { sketch: { fillStyle: "solid", roughness: 1.5 } }, fontFamily: HANDWRITTEN_FONT },
};

export const SketchSolidCanvas: Story = {
    name: "Sketch Solid (Canvas)",
    args: { ...SketchSolid.args, useCanvas: true },
};

export const SketchRounded: Story = {
    name: "Sketch + Rounded",
    args: {
        shape: { cornerRadius: 8, sketch: { fillStyle: "cross-hatch", hachureGap: 6 } },
        fontFamily: HANDWRITTEN_FONT,
    },
};

export const SketchRoundedCanvas: Story = {
    name: "Sketch + Rounded (Canvas)",
    args: { ...SketchRounded.args, useCanvas: true },
};

export const SketchDark: Story = {
    name: "Sketch (Dark)",
    args: { shape: { sketch: { fillStyle: "zigzag", roughness: 1.2 } }, fontFamily: HANDWRITTEN_FONT, dark: true },
};
