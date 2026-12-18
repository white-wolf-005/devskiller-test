var assert = require("assert");
var calculator = require("../app/calculator");

describe("Calculator", function() {
  it("returns zero", function() {
    let result = calculator.calculate("0");
    return assert.equal(result, 0);
  });

  it("calculates addition", function() {
    let result = calculator.calculate("+ 3 4");
    return assert.equal(result, 3 + 4);
  });

  it("calculates subtraction and multiplication", function() {
    let result = calculator.calculate("- 3 * 4 5");
    return assert.equal(result, 3 - (4 * 5));  // -17
  });

  it("calculates addition and multiplication", function() {
    let result = calculator.calculate("* + 3 4 5");
    return assert.equal(result, (3 + 4) * 5);  // 35
  });

  it("calculates subtraction, division and addition", function() {
    let result = calculator.calculate("/ - 3 4 + 5 2");
    return assert.equal(result, (3 - 4) / (5 + 2));
  });

  it("calculates division", function() {
    let result = calculator.calculate("/ 6 + 1 1");
    return assert.equal(result, 3);
  });

  it("handles a single number", function() {
    return assert.equal(calculator.calculate("42"), 42);
  });

  it("handles decimals and negative numbers", function() {
    let result = calculator.calculate("+ -1.5 2.25");
    return assert.equal(result, 0.75);
  });

  it("ignores extra whitespace", function() {
    let result = calculator.calculate("  *   2\t 3 ");
    return assert.equal(result, 6);
  });

  it("throws on empty expression", function() {
    assert.throws(() => calculator.calculate("   "), /Empty expression/);
  });

  it("throws on missing operands", function() {
    assert.throws(() => calculator.calculate("+ 3"), /Not enough operands/);
  });

  it("throws on too many operands", function() {
    assert.throws(() => calculator.calculate("+ 3 4 5"), /Too many operands/);
  });

  it("throws on invalid tokens", function() {
    assert.throws(() => calculator.calculate("+ 3 x"), /Invalid token/);
  });

  it("throws on division by zero", function() {
    assert.throws(() => calculator.calculate("/ 1 0"), /Division by zero/);
  });
})

