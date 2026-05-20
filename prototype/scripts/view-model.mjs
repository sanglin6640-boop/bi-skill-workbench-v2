const priorityRank = {
  P1: 0,
  P2: 1,
  P3: 2
};

export function summarizePriorityScenarios(scenarios) {
  return [...scenarios].sort((left, right) => {
    const leftRank = priorityRank[left.priority] ?? 99;
    const rightRank = priorityRank[right.priority] ?? 99;
    return leftRank - rightRank;
  });
}

export function createPrototypeState(demoState) {
  const scenarios = demoState.skill1Output.candidate_scenarios;
  const conservativeCount = scenarios.filter((item) => item.scenario_type === "conservative").length;
  const exploratoryCount = scenarios.filter((item) => item.scenario_type === "exploratory").length;
  const prioritized = summarizePriorityScenarios(demoState.skill2aOutput.converged_scenarios);
  const topPriorities = prioritized.filter((item) => item.priority === "P1");

  return {
    customerName: demoState.sharedContext.customer_profile.customer_name,
    department: demoState.sharedContext.target_person.department,
    roleTitle: demoState.sharedContext.target_person.role_title,
    industry: {
      trackCount: demoState.industryResearchOutput.赛道分析.length,
      metricCount: demoState.industryResearchOutput.行业概览.关键指标.length,
      verificationCount: demoState.industryResearchOutput.待核实项.length
    },
    internal: {
      conservativeCount,
      exploratoryCount,
      questionCategoryCount: demoState.skill1Output.question_framework_7_categories.length,
      priorityHeadline: `当前收敛出 ${topPriorities.length} 个 P1 场景，建议从 ${topPriorities
        .map((item) => item.scenario_name)
        .join(" / ")} 先切入。`,
      riskCount: demoState.skill1Output.risk_alerts.length,
      quoteCount: demoState.visitFeedback.business_quotes.length
    },
    client: {
      cardCount: demoState.skill2bOutput.priority_scenario_cards.length,
      storylineCount: demoState.skill2bOutput.client_storyline.length,
      dashboardTitle: demoState.skill2bOutput.dashboard_demo_brief.page_name
    }
  };
}
