import { showcaseData } from "./showcase-data.mjs";
import { createShowcaseModel } from "./showcase-model.mjs";

const root = document.querySelector("#showcase-root");
const model = createShowcaseModel(showcaseData);

function renderHero() {
  return `
    <header class="hero showcase-hero">
      <div class="hero-copy">
        <p class="eyebrow">${showcaseData.hero.eyebrow}</p>
        <h1>${model.hero.title}</h1>
        <p class="subtitle">${model.hero.subtitle}</p>
      </div>
      <div class="hero-panel">
        <p class="label">评审概览</p>
        <div class="metric-strip">
          ${model.hero.checks
            .map(
              (item) => `
                <div class="metric-pill">
                  <strong>${item.value}</strong>
                  <span>${item.label}</span>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
    </header>
  `;
}

function renderEvaluationChecks() {
  return `
    <section class="panel">
      <div class="panel-header">
        <h2>落地评审维度</h2>
        <span class="step-badge">内部先判断，再决定怎么对客表达</span>
      </div>
      <div class="grid-4 rubric-grid">
        ${model.evaluationChecks
          .map(
            (item) => `
              <article class="card rubric-card">
                <p class="label">${item.title}</p>
                <h3 class="${item.status === "good" ? "status-good" : "status-watch"}">${item.verdict}</h3>
                <p>${item.detail}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderTimeline() {
  return `
    <section class="panel">
      <div class="panel-header">
        <h2>端到端实战链路</h2>
        <span class="step-badge">不是一次出稿，而是一条完整工作流</span>
      </div>
      <div class="timeline-grid">
        ${model.timeline
          .map(
            (item, index) => `
              <article class="flow-step timeline-step">
                <strong>${String(index + 1).padStart(2, "0")}</strong>
                <span>${item}</span>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderCoreLoop() {
  return `
    <section class="panel">
      <div class="panel-header">
        <h2>这件事的精髓</h2>
        <span class="step-badge">从引导客户说清场景，到 BI 落地闭环</span>
      </div>
      <div class="grid-2">
        ${model.coreLoop
          .map(
            (item) => `
              <article class="card">
                <p class="label">${item.stage}</p>
                <h3>${item.title}</h3>
                <p>${item.detail}</p>
                <div class="artifact-grid">
                  <div class="artifact-item">
                    <strong>阶段输出</strong>
                    <span>${item.output}</span>
                  </div>
                  <div class="artifact-item">
                    <strong>主责任方</strong>
                    <span>${item.owner}</span>
                  </div>
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderScenarioGuidance() {
  return `
    <section class="panel">
      <div class="panel-header">
        <h2>访前提问到底要带出什么</h2>
        <span class="step-badge">Skill 1 的核心不是问得多，而是问得完整</span>
      </div>
      <div class="grid-3">
        ${model.scenarioGuidanceChecklist
          .map(
            (item, index) => `
              <article class="card">
                <p class="label">要素 ${index + 1}</p>
                <h3>${item.split("：")[0]}</h3>
                <p>${item}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderSkillSections() {
  return model.skillSections
    .map(
      (section) => `
        <section class="panel skill-journey-panel">
          <div class="panel-header">
            <h2>${section.title}</h2>
            <span class="step-badge">${section.badge}</span>
          </div>
          <div class="grid-2 skill-journey-grid">
            <article class="card">
              <p class="label">这个 Skill 真正解决什么</p>
              <h3>${section.purpose}</h3>
              <p>${section.businessFit}</p>
              <div class="callout-block">
                <div class="quote">
                  <strong>对客可用性</strong>
                  <span>${section.customerFacing}</span>
                </div>
                <div class="quote">
                  <strong>人工介入点</strong>
                  <span>${section.humanInLoop}</span>
                </div>
              </div>
            </article>
            <article class="card">
              <p class="label">实际输入 / 输出</p>
              <div class="grid-2 artifact-split">
                <div>
                  <h3>输入</h3>
                  <ul class="list">${section.inputs.map((item) => `<li>${item}</li>`).join("")}</ul>
                </div>
                <div>
                  <h3>输出</h3>
                  <ul class="list">${section.outputs.map((item) => `<li>${item}</li>`).join("")}</ul>
                </div>
              </div>
              <div class="artifact-grid">
                ${section.artifacts
                  .map(
                    (item) => `
                      <div class="artifact-item">
                        <strong>${item.label}</strong>
                        <span>${item.value}</span>
                      </div>
                    `
                  )
                  .join("")}
              </div>
            </article>
          </div>
          <div class="grid-2" style="margin-top: 14px;">
            <article class="card code-card">
              <p class="label">示例输入</p>
              <pre>${section.sampleIO.input}</pre>
            </article>
            <article class="card code-card">
              <p class="label">示例输出</p>
              <pre>${section.sampleIO.output}</pre>
            </article>
          </div>
        </section>
      `
    )
    .join("");
}

function renderClientPackage() {
  return `
    <section class="panel">
      <div class="panel-header">
        <h2>对客可交付包</h2>
        <span class="step-badge">最终见客到底拿什么</span>
      </div>
      <div class="grid-2">
        <article class="card">
          <p class="label">场景与材料</p>
          <h3>${model.clientPackage.dashboardTitle}</h3>
          <p>这不是直接承诺上线页面，而是把客户已经说清楚的业务场景，整理成可信的结构稿与故事线。</p>
          <p class="label">优先场景</p>
          <ul class="list">${model.clientPackage.scenarioCards.map((item) => `<li>${item}</li>`).join("")}</ul>
        </article>
        <article class="card">
          <p class="label">价值测算</p>
          <h3>${model.clientPackage.valueMeasurement.title}</h3>
          <ul class="list">${model.clientPackage.valueMeasurement.items
            .map((item) => `<li>${item}</li>`)
            .join("")}</ul>
        </article>
      </div>
      <div class="grid-3" style="margin-top: 14px;">
        <article class="card">
          <p class="label">可直接对客</p>
          <ul class="list">${model.clientPackage.readyForCustomer.map((item) => `<li>${item}</li>`).join("")}</ul>
        </article>
        <article class="card">
          <p class="label">仅限内部</p>
          <ul class="list">${model.clientPackage.internalOnly.map((item) => `<li>${item}</li>`).join("")}</ul>
        </article>
        <article class="card">
          <p class="label">闭环结果</p>
          <p>客户成功和 BA 可以基于这套材料继续推进二访、Demo 验证、口径核实和方案立项，形成真正的业务闭环。</p>
        </article>
      </div>
    </section>
  `;
}

if (root) {
  root.innerHTML = `
    ${renderHero()}
    <section class="panel-stack">
      ${renderEvaluationChecks()}
      ${renderTimeline()}
      ${renderCoreLoop()}
      ${renderScenarioGuidance()}
      ${renderSkillSections()}
      ${renderClientPackage()}
    </section>
  `;
}
