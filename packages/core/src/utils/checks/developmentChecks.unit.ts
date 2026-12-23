import { themes } from "../../themes";
import type { ITheme } from "../../types";

import { ensureBandwidth } from "./ensureBandwidth";
import { ensureFieldsExist } from "./ensureFieldsExist";
import { ensureValidDimensions } from "./ensureValidDimensions";
import { ensureValidTheme } from "./ensureValidTheme";
import { ensureValuesMatchScale } from "./ensureValuesMatchScale";

describe("development checks", () => {
    let warn: jest.SpyInstance;

    beforeEach(() => {
        warn = jest.spyOn(console, "warn").mockImplementation(jest.fn());
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    const messages = () => warn.mock.calls.map(([message]) => message);

    describe("ensureBandwidth", () => {
        it("should return false for a negative bandwidth", () => {
            jest.spyOn(console, "error").mockImplementation(jest.fn());
            expect(ensureBandwidth(-3, "Column")).toBe(false);
        });
    });

    describe("ensureFieldsExist", () => {
        const data = [{ month: "Jan", sales: 1 }, { month: "Feb", costs: 2 }];

        it("should return true if the fields exist in any row", () => {
            expect(ensureFieldsExist(data, { x: "month", ys: ["sales", "costs"], z: undefined }, "Column")).toBe(true);
            expect(warn).not.toHaveBeenCalled();
        });

        it("should return true if there is no data yet", () => {
            expect(ensureFieldsExist([], { x: "month" }, "Column")).toBe(true);
            expect(ensureFieldsExist(undefined, { x: "month" }, "Column")).toBe(true);
        });

        it("should warn with a suggestion for each missing field", () => {
            expect(ensureFieldsExist(data, { x: "months", ys: ["sales", "profit"] }, "StackedColumn")).toBe(false);

            expect(messages()).toEqual([
                expect.stringContaining(
                    `W012: The "months" field in the \`x\` prop of <StackedColumn> doesn't exist in the data. Did you mean "month"?`,
                ),
                expect.stringContaining(
                    `W012: The "profit" field in the \`ys\` prop of <StackedColumn> doesn't exist in the data. Expected one of: "month", "sales", "costs"`,
                ),
            ]);
        });
    });

    describe("ensureValuesMatchScale", () => {
        const date = new Date(2024, 0, 1);

        it.each([
            ["linear", 5],
            ["linear", date],
            ["power", -5],
            ["log", 5],
            ["time", date],
            ["time", date.getTime()],
            ["band", "Jan"],
            ["point", 2024],
            [undefined, "Jan"],
            ["linear", null],
        ] as const)("should return true for a %s scale with %s", (scaleType, value) => {
            expect(ensureValuesMatchScale([{ a: value }], ["a"], scaleType, "XAxis")).toBe(true);
            expect(warn).not.toHaveBeenCalled();
        });

        it.each([
            ["linear", "Jan", "needs numbers"],
            ["power", "10", "needs numbers"],
            ["log", 0, "can't represent zero"],
            ["time", "2024-01-01", "needs dates"],
            ["time", 2024, "needs dates"],
        ] as const)("should warn for a %s scale with %s", (scaleType, value, problem) => {
            expect(ensureValuesMatchScale([{ a: null }, { a: value }], ["a"], scaleType, "XAxis")).toBe(false);
            expect(messages()).toEqual([
                expect.stringContaining(
                    `W013: The "a" field contains ${typeof value} values (e.g. ${JSON.stringify(value)}), but the \`scaleType\` prop of <XAxis> is "${scaleType}" which ${problem}`,
                ),
            ]);
        });

        it("should only warn once for each field", () => {
            const data = [
                { a: "1", b: "2" },
                { a: "3", b: "4" },
            ];

            ensureValuesMatchScale(data, ["a", "b"], "linear", "YAxis");
            expect(warn).toHaveBeenCalledTimes(2);
        });
    });

    describe("ensureValidDimensions", () => {
        it("should return true if the chart has a size", () => {
            expect(ensureValidDimensions(500, 500, "XYChart")).toBe(true);
            expect(warn).not.toHaveBeenCalled();
        });

        it.each([0, -5, NaN, null, undefined])("should warn for a width of %s", (width) => {
            expect(ensureValidDimensions(width, 500, "XYChart")).toBe(false);
            expect(messages()).toEqual([
                expect.stringContaining(`W015: The \`width\` prop of <XYChart> is ${width}, so nothing will be visible`),
            ]);
        });

        it("should warn for both the width and height", () => {
            expect(ensureValidDimensions(0, 0, "XYChart")).toBe(false);
            expect(warn).toHaveBeenCalledTimes(2);
        });
    });

    describe("ensureValidTheme", () => {
        const withShape = (shape: object) => ({ ...themes.light, shape }) as ITheme;

        it("should return true for valid themes", () => {
            expect(ensureValidTheme("dark", "XYChart")).toBe(true);
            expect(ensureValidTheme(undefined, "XYChart")).toBe(true);
            expect(ensureValidTheme(themes.light, "XYChart")).toBe(true);
            expect(ensureValidTheme(withShape({ cornerRadius: 0, sketch: true }), "XYChart")).toBe(true);
            expect(ensureValidTheme(withShape({ sketch: { fillStyle: "dots", hachureAngle: -41 } }), "XYChart")).toBe(
                true,
            );
            expect(warn).not.toHaveBeenCalled();
        });

        it("should warn for an unknown theme name", () => {
            expect(ensureValidTheme("Dark", "XYChart")).toBe(false);
            expect(messages()).toEqual([
                expect.stringContaining(
                    `W016: The \`theme\` prop of <XYChart> is invalid, "Dark" isn't the name of a theme. Did you mean "dark"?`,
                ),
            ]);
        });

        it("should warn for each invalid shape value", () => {
            const theme = withShape({ cornerRadius: -4, sketch: { fillStyle: "hatchure", roughness: "2" } });

            expect(ensureValidTheme(theme, "XYChart")).toBe(false);
            expect(messages()).toEqual([
                expect.stringContaining("`shape.cornerRadius` is -4. It should be a number of 0 or more"),
                expect.stringContaining('`shape.sketch.roughness` is "2". It should be a number of 0 or more'),
                expect.stringContaining('`shape.sketch.fillStyle` is "hatchure". Did you mean "hachure"?'),
            ]);
        });
    });
});
