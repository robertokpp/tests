import { sum } from "./sum";

describe("sum", () => {
  test("example", () => {
    const result = sum(3, 7);

    expect(result).toBe(10);
  });

  test("example2", () => {
    const result = sum(2, 2);

    expect(result).toBe(4);
  });
});
