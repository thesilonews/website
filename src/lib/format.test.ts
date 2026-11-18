import { expect, test } from "bun:test";
import { apDate, toSeconds } from "./format";

test("AP dates", () => {
  expect(apDate("2026-03-25")).toBe("March 25, 2026");
  expect(apDate("2026-09-02")).toBe("Sept. 2, 2026");
  expect(apDate("2026-11-17")).toBe("Nov. 17, 2026");
  expect(() => apDate("2026-13-01")).toThrow();
  expect(() => apDate("March 1")).toThrow();
});

test("timestamps to seconds", () => {
  expect(toSeconds("0:42")).toBe(42);
  expect(toSeconds("1:05")).toBe(65);
  expect(toSeconds("1:02:03")).toBe(3723);
  expect(() => toSeconds("1:xx")).toThrow();
});
