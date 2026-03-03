import { cleanInput } from "./repl";
import { describe, expect, test } from "vitest";

describe.each([
    {
        input: "  hello  world  ",
        expected: ["hello", "world"]
    },
    {
        input: "TESTing 123 th78jv",
        expected: ["testing", "123", "th78jv"]
    },
    {
        input: "   multiple   spaces   ",
        expected: ["multiple", "spaces"]
    },
    {
        input: "",
        expected: []
    },
    {
        input: "   ",
        expected: []
    },
    {
        input: "MixedCASE Input",
        expected: ["mixedcase", "input"]
    },
    {
        input: "Special!@# Characters$%^",
        expected: ["special!@#", "characters$%^"]
    }
])("cleanInput($input)", ({ input, expected }) => {
    test(`Expected: ${expected}`, () => {
        const actual = cleanInput(input);
        expect(actual).toHaveLength(expected.length);
        for (const i in expected) {
            expect(actual[i]).toBe(expected[i]);
        }
    });
});