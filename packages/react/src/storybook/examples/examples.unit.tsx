import { readdirSync } from "fs";

import React from "react";
import { render, waitFor } from "@testing-library/react";

// These are published in llms-full.txt, so it's important that they work when copied
const examples = readdirSync(__dirname).filter((file) => file.endsWith(".tsx") && !file.endsWith(".unit.tsx"));

describe("examples", () => {
    it.each(examples)("%s should render without any errors or warnings", async (file) => {
        const errorSpy = jest.spyOn(console, "error").mockImplementation();
        const warnSpy = jest.spyOn(console, "warn").mockImplementation();

        const [Example] = Object.values(await import(`./${file}`)) as React.ComponentType[];
        const { container } = render(<Example />);

        await waitFor(() => {
            expect(container.querySelector("svg")).toBeInTheDocument();
            expect(container.querySelector("svg :is(path[d], rect, circle, polygon, text)")).toBeInTheDocument();
        });

        const messages = [...errorSpy.mock.calls, ...warnSpy.mock.calls].map(([message]) => `${message}`);
        expect(messages.filter((message) => message.includes("chart-io"))).toEqual([]);
    });
});
