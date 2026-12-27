import { d3, themes } from "@chart-io/core";
import type { IShapeStyle } from "@chart-io/core";

import { act } from "@testing-library/react";
import React from "react";

import { Column } from "../components/Plots/Column/Column/Column";
import { Scatter } from "../components/Plots/Scatter/Scatter/Scatter";
import { createMockStore, renderChart, wait } from "../testUtils";

describe("shape styles", () => {
    const data = [
        { x: "A", y: 5 },
        { x: "B", y: 10 },
    ];

    const xScale = d3.scaleBand().domain(["A", "B"]).range([0, 100]);
    const yScale = d3.scaleLinear().domain([0, 20]).range([100, 0]);

    /**
     * Creates a store where the shape style of the theme can be changed
     */
    function createStore(initialShape?: IShapeStyle) {
        const listeners = new Set<() => void>();
        const createState = (shape?: IShapeStyle) =>
            createMockStore({
                chart: {
                    animationDuration: 0,
                    dimensions: { height: 200, width: 200 },
                    data,
                    scales: {
                        x: { domain: xScale.domain(), range: xScale.range(), scale: xScale },
                        y: { domain: yScale.domain(), range: yScale.range(), scale: yScale },
                    },
                    theme: { ...themes.light, shape },
                },
            }).getState();

        let state = createState(initialShape);

        return {
            getState: () => state,
            dispatch: jest.fn(),
            subscribe: (listener: () => void) => {
                listeners.add(listener);
                return () => listeners.delete(listener);
            },
            setShape: async (shape?: IShapeStyle) => {
                act(() => {
                    state = createState(shape);
                    listeners.forEach((listener) => listener());
                });

                // Plots draw asynchronously (see `useRender`)
                await wait(50);
            },
        };
    }

    // The layer has the same class as the columns within it
    const COLUMN = ".column:not(g)";
    const POINT = ".scatter-point";

    const getTags = (container: Element, selector: string) =>
        Array.from(container.querySelectorAll(selector)).map((node) => node.tagName);

    it("draws primitives without a style", async () => {
        const columns = await renderChart({ children: <Column x="x" y="y" />, store: createStore() });
        const points = await renderChart({ children: <Scatter x="x" y="y" />, store: createStore() });

        expect(getTags(columns.container, COLUMN)).toEqual(["rect", "rect"]);
        expect(getTags(points.container, POINT)).toEqual(["circle", "circle"]);
        expect(columns.container.querySelector("[data-shape], [data-corners]")).toBeNull();
    });

    it("draws styled paths with a style", async () => {
        const store = createStore({ cornerRadius: 4 });
        const { container } = await renderChart({ children: <Column x="x" y="y" />, store });
        const column = container.querySelector(COLUMN);

        // Allow the transition to finish
        await wait(50);

        expect(getTags(container, COLUMN)).toEqual(["path", "path"]);
        expect(column.getAttribute("data-corners")).toBe("top");
        expect(column.getAttribute("d")).toContain("A4,4");
    });

    it("swaps between primitives and paths when the style changes", async () => {
        const store = createStore();
        const { container } = await renderChart({ children: <Column x="x" y="y" />, store });

        await store.setShape({ sketch: true });
        expect(getTags(container, COLUMN)).toEqual(["path", "path"]);
        expect(container.querySelector(COLUMN).getAttribute("d")).toContain("C");

        await store.setShape({ cornerRadius: 4 });
        expect(container.querySelector(COLUMN).getAttribute("d")).toContain("A4,4");

        await store.setShape(undefined);
        expect(getTags(container, COLUMN)).toEqual(["rect", "rect"]);
    });

    it("redraws the canvas when the style changes", async () => {
        const store = createStore();
        const { container } = await renderChart({ children: <Column x="x" y="y" useCanvas />, store });
        const getImage = () => (container.querySelector(".canvas") as HTMLCanvasElement).toDataURL();

        await wait(20);
        const plain = getImage();

        await store.setShape({ sketch: true });
        const sketched = getImage();
        expect(sketched).not.toBe(plain);

        await store.setShape(undefined);
        expect(getImage()).toBe(plain);
    });
});
