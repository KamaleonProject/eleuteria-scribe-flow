import { expect, test } from "vitest";
import { truncateText } from "@/lib/utils.ts";

test("keeps text that fits within the limit", () => {
  expect(truncateText("hello", 10)).toBe("hello");
  expect(truncateText("hello", 5)).toBe("hello");
});

test("truncates longer text and trims trailing spaces", () => {
  expect(truncateText("hello world", 6)).toBe("hello…");
  expect(truncateText("hello world", 8)).toBe("hello wo…");
});

test("returns an empty string for non-positive limits", () => {
  expect(truncateText("hello", 0)).toBe("");
  expect(truncateText("hello", -3)).toBe("");
});
