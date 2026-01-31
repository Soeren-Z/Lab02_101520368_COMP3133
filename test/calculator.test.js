const assert = require('assert');
const calculator = require('../app/calculator');
const { describe } = require('mocha');

describe("Validating calculator operations", () => {
    // Passing test for addition function
    it("10 + 3 should return 13", () => {
        assert.equal(calculator.add(10, 3), 13);
    });
    // Failing test for addition function
    it("11 + 7 should return 17", () => {
        assert.equal(calculator.add(11, 7), 17);
    });

    // Passing test for subtration function
    it("21 - 6 should return 15", () => {
        assert.equal(calculator.sub(21, 6), 15);
    });
    // Failing test for subtration function
    it("9 - 12 should return 3", () => {
        assert.equal(calculator.sub(9, 12), 3);
    });

    // Passing test for multiplaction function
    it("6 * 7 should return 42", () => {
        assert.equal(calculator.mul(6, 7), 42);
    });
    // Failing test for multiplaction function
    it("7 * 8 should return 55", () => {
        assert.equal(calculator.mul(7, 8), 55);
    });

    // Passing test for division function
    it("77 / 7 should return 11", () => {
        assert.equal(calculator.div(77, 7), 11);
    });
    // Failing test for division function
    it("18 / 6 should return 2", () => {
        assert.equal(calculator.div(18, 6), 2);
    });
});