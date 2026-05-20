import test from "node:test";
import assert from "node:assert/strict";
import { createPrototypeState, summarizePriorityScenarios } from "../prototype/scripts/view-model.mjs";
import { demoState } from "../prototype/scripts/demo-state.mjs";

test("createPrototypeState exposes internal and client summaries", () => {
  const state = createPrototypeState(demoState);

  assert.equal(state.customerName, "华东智造股份");
  assert.equal(state.industry.trackCount, 3);
  assert.equal(state.internal.conservativeCount, 3);
  assert.equal(state.internal.exploratoryCount, 3);
  assert.equal(state.internal.questionCategoryCount, 7);
  assert.equal(state.client.cardCount, 3);
  assert.match(state.internal.priorityHeadline, /P1/);
});

test("summarizePriorityScenarios keeps P1 scenarios first", () => {
  const summary = summarizePriorityScenarios(demoState.skill2aOutput.converged_scenarios);

  assert.equal(summary[0].priority, "P1");
  assert.equal(summary[1].priority, "P1");
  assert.equal(summary[2].priority, "P2");
});
