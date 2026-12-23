import { themes } from "../themes";

import { chartSpecSchema, formatSpecError, validateChartSpec } from "./validateChartSpec";
import { getSpecAxisValues, getSpecData, getSpecTheme } from "./resolveSpec";
import type { IAxisSpec, IChartSpec } from "./IChartSpec";
import { getSpecFormatter } from "./formats";

const spec: IChartSpec = {
    type: "xy",
    data: [
        { month: "Jan", date: "2024-01-01", sales: 10, costs: 5 },
        { month: "Feb", date: "2024-02-01", sales: 20, costs: null },
    ],
    axes: [
        { position: "left", fields: ["sales", "costs"] },
        { position: "bottom", fields: ["month"], scaleType: "band" },
    ],
    plots: [{ type: "columns", x: "month", ys: ["sales", "costs"], grouped: true }],
};

// These deliberately aren't typed, as specs can come from anywhere
const getErrors = (changes: object) => validateChartSpec({ ...spec, ...changes }).map(formatSpecError);
const withPlot = (plot: object) => getErrors({ plots: [plot] });
const withAxis = (axis: object) => getErrors({ axes: [spec.axes[0], { ...spec.axes[1], ...axis }] });

describe("validateChartSpec", () => {
    it("should accept a valid spec", () => {
        expect(validateChartSpec(spec)).toEqual([]);
    });

    it("should accept all of the settings", () => {
        expect(
            getErrors({
                $schema: "chart-spec.schema.json",
                version: 1,
                theme: { base: "dark", background: "#fff", series: { opacity: 1, colors: ["steelblue"] } },
                width: 800,
                height: 400,
                plotMargin: { left: 1, right: 2, top: 3, bottom: 4 },
                animationDuration: 0,
                useCanvas: true,
                legendPosition: "N",
            }),
        ).toEqual([]);
    });

    it("should accept a spec without any data yet", () => {
        expect(getErrors({ data: [] })).toEqual([]);
    });

    it("should ignore properties that are undefined, as they don't exist in JSON", () => {
        expect(getErrors({ theme: undefined, other: undefined })).toEqual([]);
    });

    describe("structure", () => {
        it.each([
            [undefined, "spec: undefined isn't valid, it needs to be an object"],
            [null, "spec: null isn't valid, it needs to be an object"],
            ["{}", 'spec: "{}" isn\'t valid, it needs to be an object'],
            [[], "spec: an array isn't valid, it needs to be an object"],
        ])("should report a spec of %s", (value, expected) => {
            expect(validateChartSpec(value).map(formatSpecError)).toEqual([expected]);
        });

        it("should report everything that's missing", () => {
            expect(validateChartSpec({}).map(formatSpecError)).toEqual([
                "type: is required",
                "data: is required",
                "axes: is required",
                "plots: is required",
            ]);
        });

        it("should report an unknown type of chart, or version", () => {
            expect(getErrors({ type: "pie", version: 2 })).toEqual([
                'type: "pie" isn\'t valid, it needs to be "xy"',
                "version: 2 isn't valid, it needs to be 1",
            ]);
        });

        it("should report an unknown setting with the available options", () => {
            expect(withPlot({ type: "line", x: "month", y: "sales", colour: "red" })).toEqual([
                "plots[0].colour: isn't supported, the options are interactive, x, y, color, showInLegend or type",
            ]);
        });

        it("should not treat an inherited property as a known setting", () => {
            expect(getErrors(JSON.parse('{ "theme": { "__proto__": { "a": 1 }, "toString": 1 } }'))).toEqual([
                expect.stringContaining("theme.__proto__: isn't supported"),
                expect.stringContaining("theme.toString: isn't supported"),
            ]);
        });

        it("should report an unknown or missing type of plot", () => {
            expect(getErrors({ plots: [{ type: "colums" }, { x: "month" }, "line"] })).toEqual([
                expect.stringMatching(/^plots\[0\]\.type: "colums" isn't valid, use "line", .* or "bars"$/),
                expect.stringMatching(/^plots\[1\]\.type: is required, use "line", .* or "bars"$/),
                "plots[2]: \"line\" isn't valid, it needs to be an object",
            ]);
        });

        it("should only report the problems for the type of plot being used", () => {
            expect(withPlot({ type: "columns", x: "month", ys: "sales", grouped: "yes" })).toEqual([
                'plots[0].ys: "sales" isn\'t valid, it needs to be an array',
                'plots[0].grouped: "yes" isn\'t valid, it needs to be true or false',
            ]);
        });

        it("should report an unknown option", () => {
            expect(withAxis({ position: "middle" })).toEqual([
                'axes[1].position: "middle" isn\'t valid, it needs to be "left", "right", "top" or "bottom"',
            ]);
        });

        it("should report an empty list, or a number which is too small", () => {
            expect([...withAxis({ fields: [] }), ...getErrors({ width: 0 }), ...getErrors({ height: NaN })]).toEqual([
                "axes[1].fields: needs at least 1 item",
                "width: 0 isn't valid, it needs to be a number of at least 1",
                "height: NaN isn't valid, it needs to be a number of at least 1",
            ]);
        });

        it("should report an invalid color", () => {
            expect([
                ...withPlot({ type: "line", x: "month", y: "sales", color: "blu" }),
                ...getErrors({ theme: { series: { colors: ["red", "nope"] } } }),
            ]).toEqual([
                expect.stringContaining('plots[0].color: "blu" isn\'t a color'),
                expect.stringContaining('theme.series.colors[1]: "nope" isn\'t a color'),
            ]);
        });

        it("should report an invalid theme", () => {
            expect(getErrors({ theme: "drak" })).toEqual([
                'theme: "drak" isn\'t valid, it needs to be "light", "dark" or an object',
            ]);
        });

        it("should report values in the data that aren't supported", () => {
            expect(getErrors({ data: [{ "Item Type": { name: "a" } }] })).toEqual([
                'data[0]["Item Type"]: an object isn\'t valid, it needs to be a string, a number or null',
            ]);
        });

        it("should report a function, as these can't be used in JSON", () => {
            expect(withAxis({ format: () => "" })).toEqual([
                expect.stringContaining("axes[1].format: a function isn't valid, it needs to be \"number\""),
            ]);
        });
    });

    describe("fields", () => {
        it("should report any that aren't in the data", () => {
            expect(withPlot({ type: "columns", x: "month", ys: ["sales", "cost"], grouped: true })).toEqual([
                'plots[0].ys[1]: field "cost" not found in data',
            ]);
            expect(withAxis({ fields: ["month", "year"] })).toEqual(['axes[1].fields[1]: field "year" not found in data']);
        });

        it("should find those which are only in some of the data", () => {
            expect(getErrors({ data: [{ month: "Jan", sales: 1 }, { month: "Feb", costs: 1 }] })).toEqual([]);
        });

        it("should report any that aren't on a suitable axis", () => {
            expect(withPlot({ type: "bar", x: "sales", y: "month" })).toEqual([
                'plots[0].x: field "sales" needs to be in the fields of an axis with a position of "bottom" or "top"',
                'plots[0].y: field "month" needs to be in the fields of an axis with a position of "left" or "right"',
            ]);
        });
    });

    it.each([
        [{}, "to position each series"],
        [{ stacked: true, grouped: true }, "but not both"],
    ])("should report columns with a layout of %j", (layout, expected) => {
        expect(withPlot({ type: "columns", x: "month", ys: ["sales"], ...layout })).toEqual([
            `plots[0]: needs either "stacked" or "grouped" to be true, ${expected}`,
        ]);
    });

    it("should report values that aren't dates for a time scale", () => {
        const plots = [{ type: "line", x: "month", y: "sales" }];
        expect(
            getErrors({
                plots,
                axes: [
                    spec.axes[0],
                    { position: "bottom", fields: ["month"], scaleType: "time", domain: ["2024-01-01", "soon"] },
                ],
            }),
        ).toEqual([
            expect.stringContaining('data[0].month: "Jan" isn\'t a date'),
            expect.stringContaining('axes[1].domain[1]: "soon" isn\'t a date'),
        ]);
    });
});

describe("chartSpecSchema", () => {
    // Update validateSchema if this fails, as otherwise the new keyword would be ignored
    it("should only use features that are supported by the validation", () => {
        const supported =
            "$ref|$schema|definitions|description|default|type|const|enum|format|anyOf|properties|required|additionalProperties|items|minItems|minimum".split(
                "|",
            );

        const check = (schema: any) => {
            expect(supported).toEqual(expect.arrayContaining(Object.keys(schema)));
            expect([undefined, "color"]).toContain(schema.format);

            Object.values({ ...schema.definitions, ...schema.properties }).forEach(check);
            (schema.anyOf ?? []).forEach(check);
            [schema.items, schema.additionalProperties].filter((s) => typeof s === "object").forEach(check);
        };

        check(chartSpecSchema);
    });
});

describe("getSpecData", () => {
    it("should return the original data if there aren't any dates", () => {
        expect(getSpecData(spec)).toBe(spec.data);
    });

    it("should convert the fields of a time scale to dates", () => {
        const data = getSpecData({
            ...spec,
            data: [{ date: "2024-01-31", sales: 1 }, { date: "2024-01-31T10:30:00Z" }, { date: null }, { sales: 2 }],
            axes: [{ position: "bottom", fields: ["date"], scaleType: "time" }],
        });

        expect(data).toEqual([
            // Midnight in the local time zone, so that the axis has the right day
            { date: new Date(2024, 0, 31), sales: 1 },
            { date: new Date("2024-01-31T10:30:00Z") },
            { date: null },
            { sales: 2 },
        ]);
    });
});

describe("getSpecAxisValues", () => {
    const axis: IAxisSpec = { position: "bottom", fields: ["date"] };

    it("should only convert the values for a time scale", () => {
        expect(getSpecAxisValues(axis, ["2024-01-01"])).toEqual(["2024-01-01"]);
        expect(getSpecAxisValues({ ...axis, scaleType: "time" }, ["2024-01", 0])).toEqual([
            new Date(2024, 0, 1),
            new Date(0),
        ]);
        expect(getSpecAxisValues({ ...axis, scaleType: "time" }, undefined)).toBeUndefined();
    });
});

describe("getSpecTheme", () => {
    it("should use the name of a theme", () => {
        expect(getSpecTheme()).toBe(themes.light);
        expect(getSpecTheme("dark")).toBe(themes.dark);
    });

    it("should apply changes to a theme", () => {
        const original = JSON.stringify(themes.dark);
        const theme = getSpecTheme({ base: "dark", axis: { strokeWidth: 5 }, series: { colors: ["red"] } });

        expect(theme).toEqual({
            ...themes.dark,
            axis: { ...themes.dark.axis, strokeWidth: 5 },
            series: { ...themes.dark.series, colors: ["red"] },
        });
        expect(JSON.stringify(themes.dark)).toBe(original);
    });
});

describe("getSpecFormatter", () => {
    it.each([
        ["number", 1234.5, "1,234.5"],
        ["compact", 1234, "1.23k"],
        ["compact", 2500000000, "2.5B"],
        ["compact", 0.5, "0.5"],
        ["percent", 0.25, "25%"],
        ["currency", 1234.5, "$1,234.50"],
        ["currency", 1200, "$1,200"],
        ["currency", "Jan", "Jan"],
        ["date", new Date(2024, 0, 31), "31 Jan 2024"],
        ["month", "2024-01-31", "Jan 2024"],
        ["year", new Date(2024, 0, 31), "2024"],
        ["time", new Date(2024, 0, 31, 13, 45), "13:45"],
        ["date", "Jan", "Jan"],
    ] as const)("should format as a %s, with a value of %s", (name, value, expected) => {
        expect(getSpecFormatter(name)(value)).toBe(expected);
    });
});
