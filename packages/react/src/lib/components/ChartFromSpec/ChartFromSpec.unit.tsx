import type { IChartSpec } from "@chart-io/core";
import { themes } from "@chart-io/core";

import { render, waitFor } from "@testing-library/react";
import React from "react";

import { Area, Areas, Bar, Bars, Column, Columns, Line, Lines, Scatter, Scatters } from "../Plots";
import { getBuffer, wait } from "../../testUtils";
import { XAxis, YAxis } from "../Axis";
import { IChartRef } from "../Chart";
import { VIRTUAL_CANVAS_DEBOUNCE } from "../VirtualCanvas";
import { XYChart } from "../XYChart";

import { ChartFromSpec } from "./ChartFromSpec";

describe("ChartFromSpec", () => {
    const data = [
        { month: "Jan", date: "2024-01-01", sales: 10, costs: 5 },
        { month: "Feb", date: "2024-02-01", sales: 20, costs: 8 },
        { month: "Mar", date: "2024-03-01", sales: 15, costs: 12 },
    ];

    const spec: IChartSpec = {
        type: "xy",
        data,
        animationDuration: 0,
        axes: [
            { position: "left", fields: ["sales", "costs"] },
            { position: "bottom", fields: ["month"], scaleType: "band" },
        ],
        plots: [{ type: "columns", x: "month", ys: ["sales", "costs"], grouped: true }],
    };

    const barAxes: IChartSpec["axes"] = [
        { position: "left", fields: ["month"], scaleType: "band" },
        { position: "bottom", fields: ["sales", "costs"], aggregate: true },
    ];

    /**
     * Renders a chart, returning the HTML without any randomly generated IDs
     * @param  element     The chart
     * @return             The HTML
     */
    const getHTML = async (element: JSX.Element) => {
        const { container, unmount } = render(element);
        await wait();

        const ids = new Map<string, string>();
        const html = container.innerHTML.replace(
            /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|chart-io-\w+/g,
            (id) => ids.get(id) ?? (ids.set(id, `id-${ids.size}`), `id-${ids.size - 1}`),
        );
        unmount();
        return html;
    };

    const columnAxes = [<YAxis key="y" fields={["sales", "costs"]} />, <XAxis key="x" fields={["month"]} scaleType="band" />];
    const horizontalAxes = [
        <YAxis key="y" fields={["month"]} scaleType="band" />,
        <XAxis key="x" fields={["sales", "costs"]} aggregate />,
    ];

    const ys = ["sales", "costs"];
    const base = { x: "month", y: "sales" };

    it.each<[string, IChartSpec["plots"][number], JSX.Element]>([
        ["line", { type: "line", ...base, color: "red" }, <Line key="p" {...base} color="red" />],
        ["lines", { type: "lines", x: "month", ys }, <Lines key="p" x="month" ys={ys} />],
        ["area", { type: "area", ...base, y2: "costs" }, <Area key="p" {...base} y2="costs" />],
        ["areas", { type: "areas", x: "month", ys }, <Areas key="p" x="month" ys={ys} />],
        ["scatter", { type: "scatter", ...base, radius: 9 }, <Scatter key="p" {...base} radius={9} />],
        ["scatters", { type: "scatters", x: "month", ys }, <Scatters key="p" x="month" ys={ys} />],
        ["column", { type: "column", ...base, showInLegend: false }, <Column key="p" {...base} showInLegend={false} />],
        ["columns", { type: "columns", x: "month", ys, grouped: true }, <Columns key="p" x="month" ys={ys} grouped />],
        ["bar", { type: "bar", x: "sales", y: "month" }, <Bar key="p" x="sales" y="month" />],
        ["bars", { type: "bars", xs: ys, y: "month", stacked: true }, <Bars key="p" xs={ys} y="month" stacked />],
    ])("should render %s the same as the equivalent JSX", async (type, plot, element) => {
        const isBar = type.startsWith("bar");
        const fromSpec = await getHTML(
            <ChartFromSpec spec={{ ...spec, axes: isBar ? barAxes : spec.axes, plots: [plot] }} />,
        );
        const fromJSX = await getHTML(
            <XYChart data={data} animationDuration={0}>
                {[...(isBar ? horizontalAxes : columnAxes), element]}
            </XYChart>,
        );

        // Ensure that it's not just comparing 2 empty charts
        expect(fromSpec).toMatch(new RegExp(`class="[^"]*\\b${type.replace(/s$/, "")}\\b`));
        expect(fromSpec).toEqual(fromJSX);
    });

    it("should render the same image as the equivalent JSX when using Canvas", async () => {
        const getImage = async (element: JSX.Element) => {
            const { container, unmount } = render(element);
            await wait(VIRTUAL_CANVAS_DEBOUNCE * 2);
            const image = getBuffer(container.querySelector("canvas.canvas"));
            unmount();
            return image;
        };

        const fromSpec = await getImage(<ChartFromSpec spec={{ ...spec, useCanvas: true }} />);
        const createChart = (children: JSX.Element) => (
            <XYChart data={data} animationDuration={0} useCanvas>
                {[...columnAxes, children]}
            </XYChart>
        );

        expect(fromSpec.equals(await getImage(createChart(<Columns key="p" x="month" ys={ys} grouped />)))).toBe(true);
        // Ensure that it's not just comparing 2 empty images
        expect(fromSpec.equals(await getImage(createChart(<Column key="p" x="month" y="sales" />)))).toBe(false);
    });

    it("should apply the settings for the chart, theme & axes", async () => {
        const plotMargin = { left: 60, right: 10, top: 20, bottom: 50 };
        const fromSpec = await getHTML(
            <ChartFromSpec
                spec={{
                    ...spec,
                    width: 600,
                    height: 300,
                    plotMargin,
                    theme: { base: "dark", background: "#123456" },
                    axes: [
                        { position: "right", fields: ys, format: "currency", title: "Total", ticks: 3, domain: [0, 50] },
                        { position: "top", fields: ["date"], scaleType: "time", format: "month", showGridlines: false },
                    ],
                    plots: [{ type: "lines", x: "date", ys }],
                }}
            />,
        );
        const fromJSX = await getHTML(
            <XYChart
                data={data.map((d, i) => ({ ...d, date: new Date(2024, i, 1) }))}
                animationDuration={0}
                width={600}
                height={300}
                plotMargin={plotMargin}
                theme={{ ...themes.dark, background: "#123456" }}
            >
                <YAxis
                    position="right"
                    fields={ys}
                    tickFormat={(value) => `$${value}`}
                    title="Total"
                    ticks={3 as any}
                    domain={[0, 50]}
                />
                <XAxis
                    position="top"
                    fields={["date"]}
                    scaleType="time"
                    tickFormat={(value) => value.toLocaleDateString("en-GB", { month: "short", year: "numeric" })}
                    showGridlines={false}
                />
                <Lines x="date" ys={ys} />
            </XYChart>,
        );

        expect(fromSpec).toContain("$40");
        expect(fromSpec).toContain("Feb 2024");
        expect(fromSpec).toEqual(fromJSX);
    });

    it("should update when the spec changes", async () => {
        const { container, rerender } = render(<ChartFromSpec spec={spec} />);
        await waitFor(() => expect(container.querySelector(".axis-left").textContent).toContain("20"));

        const [left, bottom] = spec.axes;
        rerender(<ChartFromSpec spec={{ ...spec, axes: [{ ...left, format: "currency" }, bottom] }} />);
        await waitFor(() => expect(container.querySelector(".axis-left").textContent).toContain("$20"));
    });

    it("should provide access to the chart", () => {
        const ref = React.createRef<IChartRef>();
        render(<ChartFromSpec spec={spec} ref={ref} />);
        expect(ref.current.exportImage).toEqual(expect.any(Function));
    });

    describe("with an invalid spec", () => {
        const invalidSpec = { ...spec, plots: [{ ...spec.plots[0], ys: ["sales", "cost"] }] } as IChartSpec;

        it("should log the errors rather than rendering", () => {
            const errorSpy = jest.spyOn(console, "error").mockImplementation();
            const { container } = render(<ChartFromSpec spec={invalidSpec} />);

            expect(container).toBeEmptyDOMElement();
            expect(errorSpy).toHaveBeenCalledTimes(1);
            expect(errorSpy).toHaveBeenCalledWith(
                expect.stringContaining(
                    'E011: Invalid chart spec:\n- plots[0].ys[1]: field "cost" not found in data\n',
                ),
            );
        });

        it("should provide the errors to onError instead", () => {
            const errorSpy = jest.spyOn(console, "error").mockImplementation();
            const onError = jest.fn();
            render(<ChartFromSpec spec={invalidSpec} onError={onError} />);

            expect(onError).toHaveBeenCalledWith([
                { path: "plots[0].ys[1]", message: 'field "cost" not found in data' },
            ]);
            expect(errorSpy).not.toHaveBeenCalled();
        });

        it("should render once it's been fixed", async () => {
            const { container, rerender } = render(<ChartFromSpec spec={invalidSpec} onError={jest.fn()} />);
            rerender(<ChartFromSpec spec={spec} />);
            await waitFor(() => expect(container.querySelectorAll(".column").length).toBeGreaterThan(0));
        });
    });
});
