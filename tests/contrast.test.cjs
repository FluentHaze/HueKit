const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const context = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(__dirname, "../contrast.js"), "utf8"), context);
const { readableInk, relativeLuminance } = context;

function ratio(bg, fg) {
  const a = relativeLuminance(bg);
  const b = relativeLuminance(fg);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

test("black, white and the original navy style", () => {
  assert.equal(readableInk("#000000"), "#FFFFFF");
  assert.equal(readableInk("#FFFFFF"), "#152238");
  assert.equal(readableInk("#777777"), "#000000");
  assert.equal(readableInk("#494949"), "#FFFFFF");
  assert.equal(ratio("#000000", "#FFFFFF"), 21);
});

test("all 256 grays meet the small-text target", () => {
  for (let n = 0; n < 256; n++) {
    const hex = "#" + n.toString(16).padStart(2, "0").repeat(3);
    assert.ok(ratio(hex, readableInk(hex)) >= 4.5, hex);
  }
});

test("4,096 sampled sRGB colors meet the small-text target", () => {
  for (let n = 0; n < 4096; n++) {
    const hex = "#" + n.toString(16).padStart(3, "0").split("").map((x) => x.repeat(2)).join("");
    assert.ok(ratio(hex, readableInk(hex)) >= 4.5, hex);
  }
});
