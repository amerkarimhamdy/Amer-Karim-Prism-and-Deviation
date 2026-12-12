import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const P = require("../lib.js");

const close = (a, b, tol = 1e-4) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} should be ${b}`);

test("the minimum deviation of a glass prism", () => {
  close(P.minimumDeviation(60, 1.5), 37.1808);
  close(P.minimumDeviation(60, 1.6), 46.2602);
  close(P.minimumDeviation(30, 1.5), 15.6886);
  close(P.minimumDeviation(60, 1), 0, 1e-9);
});

test("the refractive index from a measured minimum deviation", () => {
  close(P.refractiveIndex(60, 37.1808), 1.5);
  close(P.refractiveIndex(60, 40), 1.5321);
  close(P.refractiveIndex(60, 0), 1, 1e-9);
});

test("the two directions agree", () => {
  for (const n of [1.4, 1.5, 1.52, 1.6]) {
    const d = P.minimumDeviation(60, n);
    close(P.refractiveIndex(60, d), n, 1e-9);
  }
});

test("the critical angle of the glass", () => {
  close(P.criticalAngle(1.5), 41.8103);
  close(P.criticalAngle(1.6), 38.6822);
  close(P.criticalAngle(1.5, 1.33), 62.4573);
});

test("the colours spread apart", () => {
  const d = P.dispersion(60, 1.51, 1.53);
  close(d.red, 38.0507);
  close(d.violet, 39.814);
  close(d.spread, 1.7632);
  assert.ok(d.spread > 0);
});

test("everything about one prism", () => {
  const p = P.prism(60, 1.5);
  assert.equal(p.angle, 60);
  assert.equal(p.index, 1.5);
  close(p.minimumDeviation, 37.1808);
  close(p.criticalAngle, 41.8103);
});

test("what is refused", () => {
  assert.throws(() => P.minimumDeviation(0, 1.5), /بين صفر و180/);
  assert.throws(() => P.minimumDeviation(180, 1.5), /بين صفر و180/);
  assert.throws(() => P.refractiveIndex(60, -5), /سالبة/);
  assert.throws(() => P.minimumDeviation(60, 0.5), /أقل من واحد/);
  assert.throws(() => P.minimumDeviation(120, 1.6), /كبير أوي/);
  assert.throws(() => P.criticalAngle(1), /مفيش زاوية حرجة/);
  assert.throws(() => P.dispersion(60, 1.53, 1.51), /البنفسجي لازم/);
});

test("the file defines the global the page calls, with no module in sight", () => {
  const source = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.equal(typeof context.PrismAndDeviation, "object");
  assert.ok(Math.abs(context.PrismAndDeviation.minimumDeviation(60, 1.5) - 37.1808) < 1e-3);
});