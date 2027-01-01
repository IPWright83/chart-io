import { d3 } from "../d3";
import type { IShapeStyle } from "../types";
import { getCanvasShapeStyle, setCanvasShapeStyle } from "./canvasShapeStyle";
import { createStyledShape, getShapeSeed, getStyledShape, isShapeStyled, resolveSketchStyle, toSVGPath } from "./createStyledShape";
import { readShapeGeometry } from "./geometry";
import type { IShapeType } from "./geometry";
import { applyShapeStyle, getShapePath, observeShapes } from "./observeShapes";
import { circlePath, polygonPath, rectPath } from "./paths";
import { renderCanvasPath, renderStyledShape, tracePath } from "./renderStyledShape";
import { shapeCorners, shapeElement } from "./shapeElement";

const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * Creates an SVG shape element with the given attributes & styles
 */
function createShape(attributes: Record<string, string | number>, style: Record<string, string> = {}) {
    const node = document.createElementNS(SVG_NS, "path");
    Object.entries(attributes).forEach(([name, value]) => node.setAttribute(name, `${value}`));
    Object.entries(style).forEach(([name, value]) => node.style.setProperty(name, value));
    return node;
}

/**
 * Waits for any pending mutation observer callbacks
 */
const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("shapes", () => {
    describe("paths", () => {
        it("creates a plain rectangle", () => {
            expect(rectPath(10, 20, 30, 40)).toBe("M10,20h30v40h-30Z");
        });

        it("normalises negative sizes", () => {
            expect(rectPath(40, 60, -30, -40)).toBe("M10,20h30v40h-30Z");
        });

        it("rounds all corners", () => {
            expect(rectPath(0, 0, 20, 40, "all", 5)).toBe(
                "M5,0H15A5,5 0 0 1 20,5V35A5,5 0 0 1 15,40H5A5,5 0 0 1 0,35V5A5,5 0 0 1 5,0Z",
            );
        });

        it("rounds only the top corners", () => {
            expect(rectPath(0, 0, 20, 40, "top", 5)).toBe("M5,0H15A5,5 0 0 1 20,5V40H0V5A5,5 0 0 1 5,0Z");
        });

        it("rounds only the right corners", () => {
            expect(rectPath(0, 0, 40, 20, "right", 5)).toBe("M0,0H35A5,5 0 0 1 40,5V15A5,5 0 0 1 35,20H0V0Z");
        });

        it("clamps the radius so corners never overlap", () => {
            // A 6px wide column can only have a 3px radius
            expect(rectPath(0, 0, 6, 40, "top", 10)).toBe("M3,0H3A3,3 0 0 1 6,3V40H0V3A3,3 0 0 1 3,0Z");
        });

        it("doesn't round when corners is none", () => {
            expect(rectPath(0, 0, 20, 40, "none", 5)).toBe("M0,0h20v40h-20Z");
        });

        it("creates a circle", () => {
            expect(circlePath(10, 10, 5)).toBe("M5,10A5,5 0 1 0 15,10A5,5 0 1 0 5,10Z");
        });

        it("creates a plain polygon", () => {
            expect(
                polygonPath([
                    [0, 0],
                    [10, 0],
                    [10, 10],
                ]),
            ).toBe("M0,0L10,0L10,10Z");
        });

        it("creates a rounded polygon", () => {
            const d = polygonPath(
                [
                    [0, 0],
                    [10, 0],
                    [10, 10],
                    [0, 10],
                ],
                2,
            );
            expect(d).toBe("M0,2Q0,0 2,0L8,0Q10,0 10,2L10,8Q10,10 8,10L2,10Q0,10 0,8Z");
        });
    });

    describe("readShapeGeometry", () => {
        it("reads a rect", () => {
            const node = createShape({ "data-shape": "rect", x: 1, y: 2, width: 3, height: 4, "data-corners": "top" });
            expect(readShapeGeometry(node)).toEqual({ type: "rect", x: 1, y: 2, width: 3, height: 4, corners: "top" });
        });

        it("defaults rect corners to all", () => {
            const node = createShape({ "data-shape": "rect", x: 1, y: 2, width: 3, height: 4 });
            expect(readShapeGeometry(node)).toMatchObject({ corners: "all" });
        });

        it("reads a circle", () => {
            const node = createShape({ "data-shape": "circle", cx: 1, cy: 2, r: 3 });
            expect(readShapeGeometry(node)).toEqual({ type: "circle", cx: 1, cy: 2, r: 3 });
        });

        it("reads a polygon and polyline", () => {
            const polygon = createShape({ "data-shape": "polygon", points: "0,0 10,0 10,10" });
            const polyline = createShape({ "data-shape": "polyline", points: "0,0 10,0" });
            expect(readShapeGeometry(polygon)).toEqual({
                type: "polygon",
                points: [
                    [0, 0],
                    [10, 0],
                    [10, 10],
                ],
            });
            expect(readShapeGeometry(polyline)).toMatchObject({ type: "polyline" });
        });

        it("reads an arc from its data attributes", () => {
            const node = createShape({
                "data-shape": "path",
                "data-path-type": "arc",
                "data-cx": 50,
                "data-cy": 60,
                "data-inner-radius": 0,
                "data-outer-radius": 10,
                "data-start-angle": 0,
                "data-end-angle": Math.PI,
            });
            const geometry = readShapeGeometry(node);
            expect(geometry).toMatchObject({ type: "path", translate: [50, 60] });
            expect(geometry.type === "path" && geometry.d.startsWith("M")).toBe(true);
        });

        it("reads a plain path", () => {
            const node = createShape({ "data-shape": "path", d: "M0,0L10,10" });
            expect(readShapeGeometry(node)).toEqual({ type: "path", d: "M0,0L10,10" });
        });

        it("returns null for nodes that aren't shapes", () => {
            expect(readShapeGeometry(createShape({}))).toBeNull();
        });
    });

    describe("isShapeStyled", () => {
        it("is false without a style", () => {
            expect(isShapeStyled(undefined, "rect")).toBe(false);
        });

        it("only applies corner radii to rects and polygons", () => {
            expect(isShapeStyled({ cornerRadius: 4 }, "rect")).toBe(true);
            expect(isShapeStyled({ cornerRadius: 4 }, "polygon")).toBe(true);
            expect(isShapeStyled({ cornerRadius: 4 }, "circle")).toBe(false);
            expect(isShapeStyled({ cornerRadius: 4 }, "path")).toBe(false);
        });

        it("applies sketching to everything", () => {
            expect(isShapeStyled({ sketch: true }, "circle")).toBe(true);
            expect(isShapeStyled({ sketch: true }, "path")).toBe(true);
        });
    });

    describe("resolveSketchStyle", () => {
        it("returns null when not sketching", () => {
            expect(resolveSketchStyle({ cornerRadius: 3 })).toBeNull();
        });

        it("applies defaults", () => {
            expect(resolveSketchStyle({ sketch: true })).toMatchObject({ roughness: 1, fillStyle: "hachure" });
            expect(resolveSketchStyle({ sketch: { roughness: 2 } })).toMatchObject({ roughness: 2, fillStyle: "hachure" });
        });
    });

    describe("createStyledShape", () => {
        const rect = { type: "rect" as const, x: 0, y: 0, width: 20, height: 40, corners: "all" as const };

        it("returns the plain path without a style", () => {
            const shape = createStyledShape(rect, undefined, { filled: true, seed: 1 });
            expect(shape).toMatchObject({
                fill: ["M0,0h20v40h-20Z"],
                stroke: ["M0,0h20v40h-20Z"],
                d: "M0,0h20v40h-20Z",
                sketched: false,
                solidFill: false,
            });
        });

        it("doesn't fill unfilled shapes", () => {
            const shape = createStyledShape(rect, undefined, { filled: false, seed: 1 });
            expect(shape.fill).toEqual([]);
        });

        it("sketches deterministically for a given seed", () => {
            const a = createStyledShape(rect, { sketch: true }, { filled: true, seed: 7 });
            const b = createStyledShape(rect, { sketch: true }, { filled: true, seed: 7 });
            const c = createStyledShape(rect, { sketch: true }, { filled: true, seed: 8 });

            expect(a.sketched).toBe(true);
            expect(a.d).toBe(b.d);
            expect(a.d).not.toBe(c.d);
        });

        it("always includes a fill region for filled shapes", () => {
            const hachure = createStyledShape(rect, { sketch: true }, { filled: true, seed: 1 });
            const solid = createStyledShape(rect, { sketch: { fillStyle: "solid" } }, { filled: true, seed: 1 });

            expect(hachure.fill.length).toBeGreaterThan(0);
            expect(hachure.solidFill).toBe(false);
            expect(solid.solidFill).toBe(true);
        });

        it("fills paths with their exact geometry so holes (e.g. donuts) stay empty", () => {
            const arc = {
                type: "path" as const,
                d: "M-40.34,107.693A115,115,0,0,1,-32.133,-110.42L-16.765,-57.61A60,60,0,0,0,-21.047,56.187Z",
            };

            for (const fillStyle of ["solid", "hachure"] as const) {
                const shape = createStyledShape(arc, { sketch: { fillStyle } }, { filled: true, seed: 1 });
                expect(shape.fill).toEqual([arc.d]);
                expect(shape.d.startsWith(arc.d)).toBe(true);
            }
        });

        it("keeps rough's drawing operations for sketches, building the SVG path from them", () => {
            const shape = createStyledShape(rect, { sketch: true }, { filled: true, seed: 1 });

            expect(shape.stroke.length).toBeGreaterThan(0);
            expect(shape.stroke.every((path) => typeof path !== "string")).toBe(true);
            expect(shape.d).toBe(toSVGPath(shape.stroke));
            expect(shape.d.startsWith("M")).toBe(true);
        });

        it("sketches lines without a fill", () => {
            const line = { type: "path" as const, d: "M0,0L50,50L100,0" };
            const shape = createStyledShape(line, { sketch: true }, { filled: false, seed: 1 });

            expect(shape.fill).toEqual([]);
            expect(shape.stroke.length).toBeGreaterThan(0);
        });

        it("draws the outline once when there is little roughness", () => {
            const line = { type: "polyline" as const, points: [[0, 0], [50, 50]] as Array<[number, number]> };
            const strokes = (roughness: number) => {
                const shape = createStyledShape(line, { sketch: { roughness } }, { filled: false, seed: 1 });
                return shape.d.match(/M/g).length;
            };

            expect(strokes(0)).toBe(1);
            expect(strokes(1)).toBe(2);
        });

        it("skips sketching shapes too small to draw", () => {
            const shape = createStyledShape({ ...rect, height: 0 }, { sketch: true }, { filled: true, seed: 1 });
            expect(shape.d).toBe("");
        });

        it("sketches rounded shapes", () => {
            const shape = createStyledShape(rect, { sketch: true, cornerRadius: 5 }, { filled: true, seed: 1 });
            expect(shape.sketched).toBe(true);
            expect(shape.d.length).toBeGreaterThan(0);
        });

        it("sketches every geometry type", () => {
            const style = { sketch: true };
            const options = { filled: true, seed: 1 };

            expect(createStyledShape({ type: "circle", cx: 10, cy: 10, r: 5 }, style, options).d).not.toBe("");
            expect(
                createStyledShape(
                    {
                        type: "polygon",
                        points: [
                            [0, 0],
                            [10, 0],
                            [5, 10],
                        ],
                    },
                    style,
                    options,
                ).d,
            ).not.toBe("");
            expect(
                createStyledShape(
                    {
                        type: "polyline",
                        points: [
                            [0, 0],
                            [10, 0],
                        ],
                    },
                    style,
                    { filled: false, seed: 1 },
                ).d,
            ).not.toBe("");
        });
    });

    describe("getStyledShape", () => {
        it("caches the result for unchanged geometry and style", () => {
            const node = {};
            const style = { sketch: true };
            const geometry = { type: "circle" as const, cx: 10, cy: 10, r: 5 };

            const a = getStyledShape(node, geometry, style, true);
            const b = getStyledShape(node, { ...geometry }, style, true);
            const c = getStyledShape(node, { ...geometry, r: 6 }, style, true);

            expect(a).toBe(b);
            expect(c).not.toBe(a);
        });

        it("gives each node a stable seed", () => {
            const a = {};
            const b = {};
            expect(getShapeSeed(a)).toBe(getShapeSeed(a));
            expect(getShapeSeed(a)).not.toBe(getShapeSeed(b));
        });
    });

    describe("canvasShapeStyle", () => {
        it("registers a style against a canvas", () => {
            const canvas = document.createElement("canvas");
            const style = { cornerRadius: 3 };

            expect(getCanvasShapeStyle(canvas)).toBeUndefined();
            setCanvasShapeStyle(canvas, style);
            expect(getCanvasShapeStyle(canvas)).toBe(style);
            setCanvasShapeStyle(canvas, undefined);
            expect(getCanvasShapeStyle(canvas)).toBeUndefined();
        });

        it("ignores a missing canvas", () => {
            expect(() => setCanvasShapeStyle(null, { cornerRadius: 3 })).not.toThrow();
            expect(getCanvasShapeStyle(null)).toBeUndefined();
        });
    });

    describe("applyShapeStyle", () => {
        it("writes a rounded path", () => {
            const node = createShape(
                { "data-shape": "rect", x: 0, y: 0, width: 10, height: 20, "data-corners": "top" },
                { fill: "red" },
            );
            applyShapeStyle(node, { cornerRadius: 2 });
            expect(node.getAttribute("d")).toBe(rectPath(0, 0, 10, 20, "top", 2));
        });

        it("strokes sketched filled shapes in their fill color", () => {
            const node = createShape(
                { "data-shape": "rect", x: 0, y: 0, width: 10, height: 20 },
                { fill: "red", stroke: "blue" },
            );

            applyShapeStyle(node, { sketch: true });
            expect(node.style.stroke).toBe("red");
            expect(node.style.getPropertyValue("fill-opacity")).toBe("0");
        });

        it("keeps the fill visible for solid sketches", () => {
            const node = createShape({ "data-shape": "rect", x: 0, y: 0, width: 10, height: 20 }, { fill: "red" });
            applyShapeStyle(node, { sketch: { fillStyle: "solid" } });
            expect(node.style.getPropertyValue("fill-opacity")).toBe("");
        });

        it("writes the fill & outline of solid sketches as separate SVG paths", () => {
            const style = { sketch: { fillStyle: "solid" as const } };
            const root = document.createElementNS(SVG_NS, "g");
            const node = createShape({ "data-shape": "rect", x: 0, y: 0, width: 10, height: 20 }, { fill: "red" });
            root.appendChild(node);
            applyShapeStyle(node, style);

            const shape = getStyledShape(node, readShapeGeometry(node), style, true);
            expect(node.getAttribute("d")).toMatch(/^M[-\d]/);
            expect(node.getAttribute("d")).toBe(toSVGPath(shape.fill));
            expect((node.nextSibling as SVGPathElement).getAttribute("d")).toBe(shape.d);
        });

        it("sketches the original path each time, rather than its own sketch", () => {
            const style = { sketch: true };
            const node = createShape({ "data-shape": "path", d: "M0,0L50,50L100,0" }, { fill: "none", stroke: "red" });

            applyShapeStyle(node, style);
            const sketched = node.getAttribute("d");
            expect(sketched).not.toBe("M0,0L50,50L100,0");
            expect(node.style.stroke).toBe("red");

            // e.g. the plot changes the color of the line
            node.style.setProperty("stroke", "blue");
            applyShapeStyle(node, style);
            expect(node.getAttribute("d")).toBe(sketched);
        });

        it("provides the original path for plots to animate from", () => {
            const node = createShape({ "data-shape": "path", d: "M0,0L50,50" }, { fill: "none", stroke: "red" });
            expect(getShapePath(node)).toBe("M0,0L50,50");

            applyShapeStyle(node, { sketch: true });
            expect(getShapePath(node)).toBe("M0,0L50,50");

            node.setAttribute("d", "M0,0L10,10");
            expect(getShapePath(node)).toBe("M0,0L10,10");
        });

        it("picks up new paths written by the plot", () => {
            const style = { sketch: true };
            const node = createShape({ "data-shape": "path", d: "M0,0L50,50" }, { fill: "none", stroke: "red" });
            applyShapeStyle(node, style);

            node.setAttribute("d", "M0,0L10,10");
            applyShapeStyle(node, style);

            const geometry = { type: "path" as const, d: "M0,0L10,10" };
            const expected = createStyledShape(geometry, style, { filled: false, seed: getShapeSeed(node) });
            expect(node.getAttribute("d")).toBe(expected.d);
        });

        it("ignores nodes that aren't shapes", () => {
            const node = createShape({ d: "M0,0" });
            applyShapeStyle(node, { sketch: true });
            expect(node.getAttribute("d")).toBe("M0,0");
        });
    });

    describe("observeShapes", () => {
        it("styles existing and newly added shapes, and follows geometry changes", async () => {
            const root = document.createElementNS(SVG_NS, "g");
            document.body.appendChild(root);

            const existing = createShape({ "data-shape": "rect", x: 0, y: 0, width: 10, height: 10 }, { fill: "red" });
            root.appendChild(existing);

            const disconnect = observeShapes(root, { cornerRadius: 2 });
            expect(existing.getAttribute("d")).toBe(rectPath(0, 0, 10, 10, "all", 2));

            const added = createShape({ "data-shape": "circle", cx: 5, cy: 5, r: 5 }, { fill: "red" });
            root.appendChild(added);
            await flush();
            expect(added.getAttribute("d")).toBe(circlePath(5, 5, 5));

            existing.setAttribute("height", "20");
            await flush();
            expect(existing.getAttribute("d")).toBe(rectPath(0, 0, 10, 20, "all", 2));

            disconnect();
            existing.setAttribute("height", "30");
            await flush();
            expect(existing.getAttribute("d")).toBe(rectPath(0, 0, 10, 20, "all", 2));

            root.remove();
        });
    });

    describe("shapeElement", () => {
        const append = (parent: Element, type: IShapeType, style?: IShapeStyle) =>
            d3.select(parent).append(shapeElement(type, style)).node() as Element;

        it.each(["rect", "circle", "polygon", "polyline", "path"] as const)("creates a plain %s without a style", (type) => {
            const node = append(document.createElementNS(SVG_NS, "g"), type);

            expect(node.tagName).toBe(type);
            expect(node.namespaceURI).toBe(SVG_NS);
            expect(node.hasAttribute("data-shape")).toBe(false);
        });

        it("creates a path when the style changes the shape", () => {
            const node = append(document.createElementNS(SVG_NS, "g"), "circle", { sketch: true });

            expect(node.tagName).toBe("path");
            expect(node.getAttribute("data-shape")).toBe("circle");
        });

        it("keeps primitives that the style doesn't change", () => {
            const root = document.createElementNS(SVG_NS, "g");

            expect(append(root, "rect", { cornerRadius: 4 }).tagName).toBe("path");
            expect(append(root, "circle", { cornerRadius: 4 }).tagName).toBe("circle");
        });

        it("uses the namespace of the parent, as canvas layers aren't SVG", () => {
            expect(append(document.createElement("custom"), "rect").nodeName).toBe("RECT");
        });
    });

    describe("shapeCorners", () => {
        it("is only set when corners are rounded", () => {
            expect(shapeCorners(undefined, "top")).toBeNull();
            expect(shapeCorners({ sketch: true }, "top")).toBeNull();
            expect(shapeCorners({ cornerRadius: 4 }, "top")).toBe("top");
        });
    });

    describe("canvas rendering", () => {
        const points: Array<[number, number]> = [
            [0, 0],
            [50, 50],
            [100, 0],
        ];

        function createContext() {
            const calls: string[] = [];
            const context = {
                canvas: document.createElement("canvas"),
                save: () => calls.push("save"),
                restore: () => calls.push("restore"),
                translate: (x: number, y: number) => calls.push(`translate(${x},${y})`),
                beginPath: () => calls.push("beginPath"),
                moveTo: () => calls.push("moveTo"),
                lineTo: () => calls.push("lineTo"),
                bezierCurveTo: () => calls.push("bezierCurveTo"),
                closePath: () => calls.push("closePath"),
                fill: () => calls.push("fill"),
                stroke: () => calls.push("stroke"),
            } as unknown as CanvasRenderingContext2D;

            return { context, calls };
        }

        it("fills a rounded rect", () => {
            const { context, calls } = createContext();
            const node = createShape({ "data-shape": "rect", x: 0, y: 0, width: 10, height: 20 }, { fill: "red" });

            renderStyledShape(context, node, { cornerRadius: 2 });

            expect(calls).toContain("bezierCurveTo");
            expect(calls).toContain("fill");
            expect(calls).not.toContain("stroke");
            expect(context.fillStyle).toBe("red");
        });

        it("strokes a sketched filled shape in its fill color", () => {
            const { context, calls } = createContext();
            const node = createShape({ "data-shape": "rect", x: 0, y: 0, width: 10, height: 20 }, { fill: "red" });

            renderStyledShape(context, node, { sketch: true });

            expect(calls).toContain("stroke");
            expect(calls).not.toContain("fill");
            expect(context.strokeStyle).toBe("red");
        });

        it("fills solid sketches", () => {
            const { context, calls } = createContext();
            const node = createShape({ "data-shape": "rect", x: 0, y: 0, width: 10, height: 20 }, { fill: "red" });

            renderStyledShape(context, node, { sketch: { fillStyle: "solid" } });

            expect(calls).toContain("fill");
            expect(calls).toContain("stroke");
        });

        it("draws the plain geometry to the virtual canvas", () => {
            const { context, calls } = createContext();
            const node = createShape({ "data-shape": "circle", cx: 5, cy: 5, r: 5 }, { fill: "red" });

            renderStyledShape(context, node, { sketch: true }, "rgb(0, 0, 1)" as never);

            expect(calls).toContain("fill");
            expect(context.fillStyle).toBe("rgb(0, 0, 1)");
        });

        it("translates paths with a center", () => {
            const { context, calls } = createContext();
            const node = createShape(
                {
                    "data-shape": "path",
                    "data-path-type": "arc",
                    "data-cx": 50,
                    "data-cy": 60,
                    "data-outer-radius": 10,
                    "data-end-angle": Math.PI,
                },
                { fill: "red" },
            );

            renderStyledShape(context, node, { sketch: true });
            expect(calls).toContain("translate(50,60)");
        });

        it("draws paths directly using the canvas's shape style", () => {
            const { context, calls } = createContext();
            setCanvasShapeStyle(context.canvas, { sketch: true });

            renderCanvasPath(context, "line", d3.line(), points, { stroke: "red", strokeWidth: 2 });

            expect(calls).toContain("stroke");
            expect(calls).toContain("bezierCurveTo");
            expect(context.lineWidth).toBe(2);
        });

        it("draws paths directly to the canvas without a style", () => {
            const { context, calls } = createContext();

            renderCanvasPath(context, "line", d3.line(), points, { stroke: "red", strokeWidth: 2 }, [5, 6]);

            expect(calls).toEqual(["save", "translate(5,6)", "beginPath", "moveTo", "lineTo", "lineTo", "stroke", "restore"]);
            expect(context.lineWidth).toBe(2);
        });

        it("traces rough's drawing operations directly", () => {
            const { context, calls } = createContext();

            tracePath(context, [
                {
                    type: "path",
                    ops: [
                        { op: "move", data: [0, 0] },
                        { op: "lineTo", data: [10, 0] },
                        { op: "bcurveTo", data: [10, 5, 5, 10, 0, 10] },
                    ],
                },
            ]);

            expect(calls).toEqual(["beginPath", "moveTo", "lineTo", "bezierCurveTo"]);
        });

        it("traces sketches exactly as their SVG path would be", () => {
            const record = () => {
                const points: number[][] = [];
                const context = {
                    beginPath: () => undefined,
                    moveTo: (...args: number[]) => points.push(["M", ...args] as never),
                    lineTo: (...args: number[]) => points.push(["L", ...args] as never),
                    bezierCurveTo: (...args: number[]) => points.push(["C", ...args] as never),
                    closePath: () => points.push(["Z"] as never),
                } as unknown as CanvasRenderingContext2D;

                return { context, points };
            };

            const shape = createStyledShape(
                { type: "rect", x: 0, y: 0, width: 20, height: 40, corners: "top" },
                { cornerRadius: 4, sketch: true },
                { filled: true, seed: 3 },
            );

            const direct = record();
            const parsed = record();
            tracePath(direct.context, shape.stroke);
            tracePath(parsed.context, shape.d);

            expect(direct.points.length).toBeGreaterThan(0);
            expect(direct.points).toEqual(parsed.points);
        });

        it("skips empty paths", () => {
            const { context, calls } = createContext();
            setCanvasShapeStyle(context.canvas, { sketch: true });

            renderCanvasPath(context, "line", d3.line(), [], { stroke: "red" });
            expect(calls).toHaveLength(0);
        });
    });
});
