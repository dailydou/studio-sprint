// Zero-dependency smoke test for Studio Sprint (single-file index.html).
// Run: node smoke-test.mjs
import { readFileSync } from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";

const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const match = html.match(/<script>([\s\S]*)<\/script>/);
assert.ok(match, "index.html contains a script block");
const script = match[1];

// 0. Syntax check + no native blocking confirm() left.
new vm.Script(script);
assert.ok(!script.includes("confirm("), "no native confirm() calls");

// Minimal DOM / localStorage stubs so the real app script can boot headlessly.
function makeEl() {
  return {
    textContent: "", innerHTML: "", value: "", min: "", dataset: {}, style: {},
    options: [], classList: { add() {}, remove() {}, toggle() {} },
    addEventListener() {}, appendChild() {}, scrollIntoView() {}, closest() { return null; },
  };
}
const els = new Map();
const store = new Map();
const context = {
  console, crypto, setTimeout, clearTimeout, setInterval, clearInterval,
  localStorage: {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
  },
  document: {
    querySelector: sel => { if (!els.has(sel)) els.set(sel, makeEl()); return els.get(sel); },
    querySelectorAll: () => [],
    body: makeEl(),
  },
  navigator: {},
};
context.window = context;
vm.createContext(context);
vm.runInContext(
  script + "\n;globalThis.__test={BRIEF_RULES,ruleMatches,briefSteps,schedule,validProject,planProject,getProjects:()=>projects};",
  context,
);
const T = context.__test;
const titles = text => T.briefSteps(text).map(s => s.title);
let passed = 0;
const check = (name, fn) => { fn(); passed++; console.log("PASS:", name); };

// Cold start: empty localStorage seeds 3 samples, every step has a stable id,
// and rendered toggles use step.id (not an array index).
check("cold start seeds 3 samples with step ids", () => {
  const projects = T.getProjects();
  assert.equal(projects.length, 3);
  for (const p of projects) {
    const ids = p.steps.map(s => s.id);
    assert.ok(ids.every(id => typeof id === "string" && id.length > 0));
    assert.equal(new Set(ids).size, ids.length, "step ids unique");
  }
  const rendered = els.get("#projects").innerHTML;
  assert.ok(rendered.includes(`data-toggle="${projects[0].id}:${projects[0].steps[0].id}"`));
});

// 1. Rule word boundaries.
check("faux leather finish does not trigger ux step", () =>
  assert.ok(!titles("faux leather finish").includes("Interactive prototype pass")));
check("gui reference does not trigger ui step", () =>
  assert.ok(!titles("gui reference").includes("Interactive prototype pass")));
check("toolbox / sandbox / checkbox do not trigger box step", () => {
  for (const w of ["toolbox", "sandbox", "checkbox"])
    assert.ok(!titles(w).includes("Dieline & mockup check"), w);
});
check("relabeling / catalogue / logotype do not false-trigger", () => {
  assert.ok(!titles("relabeling").includes("Dieline & mockup check"));
  assert.ok(!titles("logotype history").includes("Logo variants & VI sheet"));
});
check("mobile app UI prototype triggers prototype step", () =>
  assert.ok(titles("mobile app UI prototype").includes("Interactive prototype pass")));
check("sample deliverables still hit their steps", () => {
  assert.ok(titles("Box dieline + 3 mockup photos, CMYK print files").includes("Dieline & mockup check"));
  assert.ok(titles("Logo variants, menu, cup sleeve, Instagram templates, VI guideline sheet").includes("Logo variants & VI sheet"));
  assert.ok(titles("Logo variants, menu, cup sleeve, Instagram templates, VI guideline sheet").includes("Social templates set"));
  assert.ok(titles("A2 poster, CMYK, PDF upload").includes("Submission-file check"));
});

// 2. Negation / already-done exclusion.
check("already finished mockup is intercepted", () =>
  assert.ok(!titles("already finished mockup").includes("Mockup photography")));
check("no need for a dieline is intercepted", () =>
  assert.ok(!titles("no need for a dieline").includes("Dieline & mockup check")));
check("skip research adds nothing; skip mockup intercepted", () => {
  assert.equal(titles("skip research").length, 0);
  assert.ok(!titles("skip the mockup").includes("Mockup photography"));
});
check("Chinese negation still intercepted", () =>
  assert.ok(!titles("不需要 mockup，只要 PDF").includes("Mockup photography")));

// 3. Scheduling boundary: deadline = today (totalDays 1, bodyDays 0).
check("totalDays=1 overloads and body steps overflow", () => {
  const d = new Date();
  const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const r = T.schedule({ type: "poster", due: today, hours: 2, level: "mid", deliverables: "" });
  assert.equal(r.totalDays, 1);
  assert.equal(r.overloaded, true);
  assert.ok(r.steps.slice(0, -1).every(s => s.overflow === true));
});

// 4. Dirty-data validation.
check("validProject rejects bad hours / est / due", () => {
  const base = {
    id: "p1", title: "Test", due: "2027-01-10", hours: 2, type: "poster",
    steps: [{ title: "Step", est: 1, done: false, date: "2027-01-09" }],
  };
  assert.equal(T.validProject(base), true);
  assert.equal(T.validProject({ ...base, hours: -2 }), false);
  assert.equal(T.validProject({ ...base, steps: [{ ...base.steps[0], est: NaN }] }), false);
  assert.equal(T.validProject({ ...base, due: "2026-99-99" }), false);
  assert.equal(T.validProject({ ...base, due: "2026-02-30" }), false);
});

// Step ids survive a replan (edit flow) for same-titled steps.
check("planProject preserves step id and done state", () => {
  const d = new Date(Date.now() + 10 * 86400000);
  const due = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const p = { id: "p2", title: "Edit me", type: "poster", due, hours: 2, level: "mid", deliverables: "", steps: [] };
  T.planProject(p);
  const firstId = p.steps[0].id;
  p.steps[0].done = true;
  T.planProject(p);
  assert.equal(p.steps[0].id, firstId);
  assert.equal(p.steps[0].done, true);
});

console.log(`\nAll ${passed} smoke checks passed.`);
