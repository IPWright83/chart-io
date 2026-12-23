import { findClosestMatch, getSuggestion } from "./findClosestMatch";

describe("findClosestMatch", () => {
    it("should find a field with a typo", () => {
        expect(findClosestMatch("cost", ["sales", "costs", "month"])).toBe("costs");
        expect(findClosestMatch("mnoth", ["sales", "costs", "month"])).toBe("month");
        expect(findClosestMatch("Unit Prices", ["Unit Price", "Unit Cost"])).toBe("Unit Price");
    });

    it("should prefer the closest match", () => {
        expect(findClosestMatch("sales2", ["sales10", "sales1", "sales"])).toBe("sales1");
    });

    it("should ignore the case", () => {
        expect(findClosestMatch("MONTH", ["sales", "month"])).toBe("month");
    });

    it("should not suggest something unrelated", () => {
        expect(findClosestMatch("profit", ["sales", "month"])).toBeUndefined();
        expect(findClosestMatch("x", ["y"])).toBeUndefined();
        expect(findClosestMatch("x", [])).toBeUndefined();
    });
});

describe("getSuggestion", () => {
    it("should suggest the closest match", () => {
        expect(getSuggestion("cost", ["sales", "costs"])).toBe(`Did you mean "costs"?`);
    });

    it("should list the options if there's no close match", () => {
        expect(getSuggestion("profit", ["sales", "costs"])).toBe(`Expected one of: "sales", "costs"`);
    });
});
