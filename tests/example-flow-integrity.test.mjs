import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const testDir = path.dirname(fileURLToPath(import.meta.url));
const baseDir = path.resolve(testDir, "..", "examples", "manufacturing-supply-chain-demo");

function readJson(name) {
  const fullPath = path.join(baseDir, name);
  return JSON.parse(fs.readFileSync(fullPath, "utf8"));
}

test("example files align across the flow", () => {
  const industryResearch = readJson("industry-research-output.json");
  const skill1Output = readJson("skill1-output.json");
  const feedback = readJson("visit-feedback-packet.json");
  const skill2aOutput = readJson("skill2a-output.json");
  const skill2bOutput = readJson("skill2b-output.json");

  assert.ok(industryResearch.赛道分析.length >= 2);
  assert.ok(industryResearch.切入点建议.length >= 2);
  assert.equal(skill1Output.candidate_scenarios.length, 6);
  assert.equal(skill1Output.question_framework_7_categories.length, 7);
  assert.equal(feedback.scenario_feedback.length, 6);
  assert.ok(skill2aOutput.converged_scenarios.length >= 2);
  assert.ok(skill2bOutput.priority_scenario_cards.length >= 2);

  const scenarioIds = new Set(skill1Output.candidate_scenarios.map((item) => item.scenario_id));
  for (const item of feedback.scenario_feedback) {
    assert.ok(scenarioIds.has(item.scenario_id));
  }
});
