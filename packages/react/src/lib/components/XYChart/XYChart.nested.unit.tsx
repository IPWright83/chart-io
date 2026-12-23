import { render, waitFor } from "@testing-library/react";
import React from "react";

import { testMouseClick, wait } from "../../testUtils";
import { XAxis, YAxis } from "../Axis";
import { Column, Columns, Line, Lines } from "../Plots";
import { VIRTUAL_CANVAS_DEBOUNCE } from "../VirtualCanvas";
import { XYChart } from "./XYChart";

const data = [
    { x: "A", y: 5 },
    { x: "B", y: 10 },
];

const Wrapper = ({ children }: React.PropsWithChildren) => <>{children}</>;

const axes = [<XAxis key="x" fields="x" scaleType="band" />, <YAxis key="y" fields="y" />];

const structures = {
    "a direct child": (plot) => [...axes, <React.Fragment key="empty" />, plot],
    "within a Fragment": (plot) => (
        <>
            {axes}
            {plot}
        </>
    ),
    "within nested Fragments": (plot) => (
        <>
            {axes}
            <>{plot}</>
        </>
    ),
    "within a custom component": (plot) => (
        <Wrapper>
            {axes}
            {plot}
        </Wrapper>
    ),
};

describe("XYChart plots", () => {
    describe.each(Object.entries(structures))("%s", (_, getChildren) => {
        const chartProps = { data, animationDuration: 0, width: 200, height: 200, contextMenu: false };

        it("should render to SVG by default", async () => {
            const { container } = render(
                <XYChart {...chartProps}>{getChildren(<Column key="plot" x="x" y="y" />)}</XYChart>,
            );

            await waitFor(() => expect(container.querySelectorAll("rect.column").length).toBe(2));
            expect(container.querySelector("canvas")).toBeNull();
        });

        it("should receive event handlers using SVG", async () => {
            const onClick = jest.fn();
            const { container } = render(
                <XYChart {...chartProps} onClick={onClick}>
                    {getChildren(<Column key="plot" x="x" y="y" />)}
                </XYChart>,
            );

            await waitFor(() => expect(container.querySelectorAll("rect.column").length).toBe(2));
            await testMouseClick(container, "rect.column", onClick, data[0]);
        });

        it("should render to a canvas and receive event handlers with useCanvas", async () => {
            const onClick = jest.fn();
            const { container } = render(
                <XYChart {...chartProps} useCanvas={true} onClick={onClick}>
                    {getChildren(<Columns key="plot" x="x" ys={["y"]} grouped={true} />)}
                </XYChart>,
            );

            await wait(VIRTUAL_CANVAS_DEBOUNCE * 3);

            expect(container.querySelector("canvas.plot")).not.toBeNull();
            expect(container.querySelector("g.plot")).toBeNull();

            await testMouseClick(container, ".virtual-canvas", onClick, expect.objectContaining(data[1]), {
                bubbles: true,
                pageX: 140,
                pageY: 160,
            });
        });

        it("should not include a virtual canvas unless a plot needs it", async () => {
            const { container } = render(
                <XYChart {...chartProps} useCanvas={true}>
                    {getChildren(<Line key="plot" x="x" y="y" />)}
                </XYChart>,
            );

            await wait(VIRTUAL_CANVAS_DEBOUNCE * 2);

            expect(container.querySelector("canvas.plot")).not.toBeNull();
            expect(container.querySelector(".virtual-canvas")).toBeNull();
        });
    });

    it("should prefer a prop set on a nested plot over the chart's", async () => {
        const { container } = render(
            <XYChart data={data} animationDuration={0} useCanvas={true}>
                <Wrapper>
                    {axes}
                    <Column x="x" y="y" useCanvas={false} />
                </Wrapper>
            </XYChart>,
        );

        await waitFor(() => expect(container.querySelectorAll("rect.column").length).toBe(2));
        expect(container.querySelector("canvas")).toBeNull();
    });

    it("should show plots within a Fragment in the brush, always using SVG", async () => {
        const { container } = render(
            <XYChart data={data} animationDuration={0} useCanvas={true} zoomBrush="inline">
                <>
                    {axes}
                    <Lines x="x" ys={["y"]} />
                </>
            </XYChart>,
        );

        await wait(VIRTUAL_CANVAS_DEBOUNCE);

        expect(container.querySelectorAll("canvas.plot").length).toBe(1);
        expect(container.querySelector(".g-horizontal-zoom-brush g.plot, .g-horizontal-zoom-brush .g-plot")).not.toBeNull();
        expect(container.querySelector(".g-horizontal-zoom-brush canvas")).toBeNull();
    });
});
