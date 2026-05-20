export function createShowcaseModel(data) {
  return {
    hero: {
      skillCount: data.skillSections.length,
      title: data.hero.title,
      subtitle: data.hero.subtitle,
      checks: data.hero.headlineChecks
    },
    evaluationChecks: data.evaluationChecks,
    timeline: data.timeline,
    coreLoop: data.coreLoop,
    scenarioGuidanceChecklist: data.scenarioGuidanceChecklist,
    skillSections: data.skillSections,
    clientPackage: data.clientPackage
  };
}
