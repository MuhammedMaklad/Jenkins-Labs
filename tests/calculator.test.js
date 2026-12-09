const { add, multiply } = require("../src/calculator");

test("adds 1 + 2 to equal 3", () => {
  expect(add(1, 2)).toBe(3);
});

test("multiplies 2 * 3 to equal 6", () => {
  expect(multiply(2, 3)).toBe(6);
});

test("multiplies 0 * 5 to equal 0", () => {
  expect(multiply(0, 5)).toBe(0);
});

test("adds -1 + -1 to equal -2", () => {
  expect(add(-1, -1)).toBe(-2);
});

test("divides 6 / 2 to equal 3", () => {
  const { divide } = require("../src/calculator");
  expect(divide(6, 2)).toBe(3);
});

test("divides 5 / 0 to throw an error", () => {
  const { divide } = require("../src/calculator");
  expect(() => divide(5, 0)).toThrow("Cannot divide by zero");
});
