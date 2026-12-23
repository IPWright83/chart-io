import React from "react";

import { childrenToArray } from "./childrenToArray";

describe("childrenToArray", () => {
    const getTypes = (children: any) => childrenToArray(children).map((c) => c.type);

    it("should wrap a single child", () => {
        expect(getTypes(<div />)).toEqual(["div"]);
    });

    it("should return an empty array when there's nothing to render", () => {
        expect(childrenToArray(undefined)).toEqual([]);
        expect(childrenToArray(null)).toEqual([]);
        expect(childrenToArray(false)).toEqual([]);
    });

    it("should flatten nested arrays and skip empty children", () => {
        expect(getTypes([<div key="1" />, [<p key="2" />, null], undefined, false])).toEqual(["div", "p"]);
    });

    it("should flatten nested Fragments", () => {
        const children = [
            <div key="1" />,
            <React.Fragment key="2">
                <p />
                <>
                    <span />
                </>
            </React.Fragment>,
        ];

        expect(getTypes(children)).toEqual(["div", "p", "span"]);
    });
});
