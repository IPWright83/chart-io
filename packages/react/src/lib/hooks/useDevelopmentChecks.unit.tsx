import { createStore, themes } from "@chart-io/core";
import type { ITheme } from "@chart-io/core";

import { Provider } from "react-redux";
import React from "react";
import { act, render } from "@testing-library/react";

import {
    AngleAxis,
    Area,
    Column,
    Columns,
    Donut,
    Line,
    Lines,
    Radar,
    RadialAxis,
    RadialChart,
    Treemap,
    XAxis,
    XYChart,
    YAxis,
} from "../components";

import { DEVELOPMENT_CHECK_DELAY } from "./useDevelopmentChecks";

const data = [
    { month: "Jan", sales: 10, costs: 5, date: new Date(2024, 0, 1) },
    { month: "Feb", sales: 20, costs: 8, date: new Date(2024, 1, 1) },
];

const axes = [
    <YAxis key="y" fields={["sales", "costs"]} />,
    <XAxis key="x" fields="month" scaleType="band" />,
];

describe("development checks", () => {
    let messages: string[];

    beforeEach(() => {
        jest.useFakeTimers();
        messages = [];

        const addMessage = (message: string) => {
            if (`${message}`.startsWith("@chart-io")) {
                messages.push(message.replace(/^.*?((E|W)\d{3}: )/, "$1").replace(/\. You can read more.*$/, ""));
            }
        };

        jest.spyOn(console, "warn").mockImplementation(addMessage);
        jest.spyOn(console, "error").mockImplementation(addMessage);
    });

    afterEach(() => {
        jest.useRealTimers();
        jest.restoreAllMocks();
    });

    const renderAndCheck = (element: JSX.Element) => {
        const result = render(element);
        act(() => {
            jest.advanceTimersByTime(DEVELOPMENT_CHECK_DELAY);
        });
        return result;
    };

    it("should not report anything for a valid XYChart", () => {
        renderAndCheck(
            <XYChart data={data} animationDuration={0} zoomBrush="inline">
                {axes}
                <Columns x="month" ys={["sales", "costs"]} grouped />
                <Lines x="month" ys={["sales"]} />
            </XYChart>,
        );

        expect(messages).toEqual([]);
    });

    it("should not report anything for a valid RadialChart", () => {
        const metrics = ["sales", "costs"];

        renderAndCheck(
            <RadialChart data={data} animationDuration={0}>
                <AngleAxis fields="metrics" domain={metrics} />
                <RadialAxis fields={metrics} domain={[0, 20]} />
                <Radar category="metrics" name="month" ys={metrics} />
            </RadialChart>,
        );

        expect(messages).toEqual([]);
    });

    it("should not report anything before there is data", () => {
        renderAndCheck(
            <XYChart data={undefined} animationDuration={0}>
                {axes}
                <Lines x="month" ys={["sales"]} />
            </XYChart>,
        );

        expect(messages).toEqual([]);
    });

    describe("E009 - plot outside of a matching chart", () => {
        it("should be reported when there isn't a chart", () => {
            expect(() => render(<Column x="month" y="sales" />)).toThrow();
            expect(messages).toContain(
                "E009: <Column> isn't inside of a chart. Move it inside of a <XYChart> component",
            );
        });

        it("should be reported for an XY plot in a RadialChart", () => {
            renderAndCheck(
                <RadialChart data={data} animationDuration={0}>
                    <Column x="month" y="sales" />
                </RadialChart>,
            );

            expect(messages).toEqual([
                "E009: <Column> can't be used inside of a <RadialChart>. Move it inside of a <XYChart> component",
            ]);
        });

        it("should be reported for a radial plot in an XYChart", () => {
            renderAndCheck(
                <XYChart data={data} animationDuration={0}>
                    <Donut category="month" value="sales" />
                </XYChart>,
            );

            expect(messages).toEqual([
                "E009: <Donut> can't be used inside of a <XYChart>. Move it inside of a <RadialChart> component",
            ]);
        });
    });

    describe("E010 - missing axis", () => {
        it("should be reported for a plot without an axis", () => {
            renderAndCheck(
                <XYChart data={data} animationDuration={0}>
                    <YAxis fields={["sales"]} />
                    <Column x="month" y="sales" />
                </XYChart>,
            );

            expect(messages).toEqual([
                `E010: <Column> can't be drawn as there's no scale for the "month" field in the \`x\` prop. Add an axis for it, such as <XAxis fields={["month"]} />`,
            ]);
        });

        it("should suggest the radial axes for a radial plot", () => {
            renderAndCheck(
                <RadialChart data={data} animationDuration={0}>
                    <Radar name="month" ys={["sales"]} />
                </RadialChart>,
            );

            expect(messages).toEqual([expect.stringContaining(`such as <RadialAxis fields={["sales"]} />`)]);
        });
    });

    it("should report E001 for columns without a band scale", () => {
        const years = [
            { year: 2023, sales: 10 },
            { year: 2024, sales: 20 },
        ];

        renderAndCheck(
            <XYChart data={years} animationDuration={0}>
                <YAxis fields={["sales"]} />
                <XAxis fields={["year"]} />
                <Column x="year" y="sales" />
            </XYChart>,
        );

        expect(messages).toContainEqual(expect.stringContaining("E001: Incompatible scale for a <Column />"));
    });

    describe("W012 - missing field", () => {
        it("should be reported for both plots and axes, just once for each", () => {
            const chart = (chartData) => (
                <XYChart data={chartData} animationDuration={0}>
                    <YAxis fields={["sales", "cost"]} />
                    <XAxis fields="month" scaleType="band" />
                    <Lines x="mnth" ys={["sales", "costs"]} />
                </XYChart>
            );

            const { rerender } = renderAndCheck(chart(data));
            rerender(chart([...data]));
            act(() => {
                jest.advanceTimersByTime(DEVELOPMENT_CHECK_DELAY);
            });

            expect(messages.sort()).toEqual([
                `W012: The "cost" field in the \`fields\` prop of <YAxis> doesn't exist in the data. Did you mean "costs"?`,
                `W012: The "mnth" field in the \`x\` prop of <Line> doesn't exist in the data. Did you mean "month"?`,
            ]);
        });

        it("should be reported for a self contained chart", () => {
            renderAndCheck(<Treemap data={data} animationDuration={0} categories={["months"]} value="sales" />);

            expect(messages).toContain(
                `W012: The "months" field in the \`categories\` prop of <TreemapPlot> doesn't exist in the data. Did you mean "month"?`,
            );
        });
    });

    describe("W013 - unsuitable values", () => {
        it("should be reported for an axis", () => {
            renderAndCheck(
                <XYChart data={data} animationDuration={0}>
                    <YAxis fields="month" scaleType="linear" />
                    <XAxis fields="sales" scaleType="time" />
                </XYChart>,
            );

            expect(messages).toEqual([
                expect.stringContaining(`W013: The "month" field contains string values (e.g. "Jan")`),
                expect.stringContaining(`W013: The "sales" field contains number values (e.g. 10)`),
            ]);
        });
    });

    describe("W014 - chart level props not received", () => {
        it("should be reported for a plot with a store but no chart", () => {
            const store = createStore();

            renderAndCheck(
                <Provider store={store}>
                    <svg>
                        <Area x="month" y="sales" />
                    </svg>
                </Provider>,
            );

            expect(messages).toEqual([
                expect.stringContaining("W014: <Area> didn't receive the chart level props"),
            ]);
        });

        it("should be reported when a plot uses Canvas but the chart doesn't", () => {
            // The chart overrides `useCanvas` for its direct children, but can't for those within a component
            const CanvasPlots = ({ interactive }: { interactive: boolean }) => (
                <React.Fragment>
                    <Column x="month" y="sales" useCanvas interactive={interactive} />
                    <Line x="month" y="sales" useCanvas />
                </React.Fragment>
            );

            const chart = (interactive: boolean) => (
                <XYChart data={data} animationDuration={0}>
                    {axes}
                    <CanvasPlots interactive={interactive} />
                </XYChart>
            );

            const { unmount } = renderAndCheck(chart(false));
            expect(messages).toEqual([]);
            unmount();

            renderAndCheck(chart(true));
            expect(messages).toEqual([
                expect.stringContaining("W014: <Column> has the `useCanvas` prop but the chart doesn't"),
            ]);
        });

        it("should not be reported when the chart uses Canvas", () => {
            renderAndCheck(
                <XYChart data={data} animationDuration={0} useCanvas>
                    {axes}
                    <React.Fragment>
                        <Column x="month" y="sales" />
                    </React.Fragment>
                </XYChart>,
            );

            expect(messages).toEqual([]);
        });
    });

    it("should report W015 for a chart without a size", () => {
        renderAndCheck(<XYChart data={data} width={0} animationDuration={0} />);

        expect(messages).toEqual([
            expect.stringContaining("W015: The `width` prop of <XYChart> is 0, so nothing will be visible"),
        ]);
    });

    it("should report W016 for an invalid theme", () => {
        const theme = { ...themes.light, shape: { cornerRadius: -1 } } as ITheme;
        renderAndCheck(<RadialChart data={data} theme={theme} animationDuration={0} />);

        expect(messages).toEqual([
            expect.stringContaining(
                "W016: The `theme` prop of <RadialChart> is invalid, `shape.cornerRadius` is -1",
            ),
        ]);
    });
});

describe("production builds", () => {
    const originalEnv = process.env.NODE_ENV;

    afterEach(() => {
        process.env.NODE_ENV = originalEnv;
        jest.resetModules();
    });

    it("should not run any checks", async () => {
        jest.resetModules();
        process.env.NODE_ENV = "production";
        const { useAxisChecks, useChartChecks, usePlotChecks } = await import("./useDevelopmentChecks");

        // These would throw outside of a component if they were to use any other hooks
        expect(usePlotChecks("Column", {}, { fields: ["x"] })).toBeUndefined();
        expect(useAxisChecks("XAxis", { fields: "x" })).toBeUndefined();
        expect(useChartChecks({ width: 0, height: 0, theme: "light" })).toBeUndefined();
    });
});
