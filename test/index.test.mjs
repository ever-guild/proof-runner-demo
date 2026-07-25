import assert from "node:assert";
import test from "node:test";
import { add } from "../dist/index.js";

test("adds two numbers correctly", () => {
  assert.strictEqual(add(2, 3), 5, "2 + 3 should equal 5");
});
