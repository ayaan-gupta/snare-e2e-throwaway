const test = require("node:test");
const assert = require("node:assert/strict");
const { receiptLines } = require("../lib/receipt");
const { lineItem } = require("../lib/catalog");

test("receiptLines formats items with names from catalog", () => {
  const items = [lineItem("mug", 1)];
  const lines = receiptLines(items);
  assert.equal(lines.length, 1);
  assert.match(lines[0], /^Mug\s+x1\s+\$12\.00$/);
});

test("receiptLines handles multiple items from catalog", () => {
  const items = [lineItem("mug", 2), lineItem("tee", 1)];
  const lines = receiptLines(items);
  assert.equal(lines.length, 2);
  assert.match(lines[0], /^Mug\s+x2\s+\$24\.00$/);
  assert.match(lines[1], /^Tee\s+x1\s+\$25\.00$/);
});

test("receiptLines works with sale price items", () => {
  const items = [lineItem("cap", 3)];
  const lines = receiptLines(items);
  assert.equal(lines.length, 1);
  assert.match(lines[0], /^Cap\s+x3\s+\$27\.00$/);
});
