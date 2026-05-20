import test from "node:test";
import assert from "node:assert/strict";
import { createShowcaseModel } from "../prototype/scripts/showcase-model.mjs";
import { showcaseData } from "../prototype/scripts/showcase-data.mjs";

test("createShowcaseModel exposes four skill sections and business checks", () => {
  const model = createShowcaseModel(showcaseData);

  assert.equal(model.hero.skillCount, 4);
  assert.equal(model.skillSections.length, 4);
  assert.equal(model.evaluationChecks.length, 4);
  assert.equal(model.skillSections[0].skillId, "skill-0");
  assert.equal(model.skillSections[3].skillId, "skill-2b");
});

test("createShowcaseModel keeps the client-facing package aligned to selected scenarios", () => {
  const model = createShowcaseModel(showcaseData);

  assert.equal(model.clientPackage.scenarioCards.length, 3);
  assert.match(model.clientPackage.dashboardTitle, /\u770b\u677f/);
  assert.ok(model.timeline.length >= 5);
});

test("createShowcaseModel highlights the guided scenario loop and value estimation", () => {
  const model = createShowcaseModel(showcaseData);

  assert.equal(model.coreLoop.length, 4);
  assert.equal(model.scenarioGuidanceChecklist.length, 6);
  assert.match(model.scenarioGuidanceChecklist.join(" "), /\u53e3\u5f84/);
  assert.match(model.scenarioGuidanceChecklist.join(" "), /\u56fe\u8868/);
  assert.match(model.clientPackage.valueMeasurement.title, /\u4ef7\u503c/);
  assert.ok(model.clientPackage.readyForCustomer.includes("\u4ef7\u503c\u6d4b\u7b97\u8bf4\u660e"));
});
