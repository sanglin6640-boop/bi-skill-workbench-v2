import { demoState } from "./demo-state.mjs";
import { createPrototypeState, summarizePriorityScenarios } from "./view-model.mjs";

const root = document.querySelector("#app");
const heroPanel = document.querySelector("#hero-panel");
const buttons = document.querySelectorAll(".view-button");

const state = createPrototypeState(demoState);
let activeView = "industry";

function renderHero() {
  heroPanel.innerHTML = `
    <p class="label">演示摘要</p>
    <div class="metric-strip">
      <div class="metric-pill">
        <strong>${state.industry.trackCount}</strong>
        <span>行业研究赛道判断</span>
      </div>
      <div class="metric-pill">
        <strong>${state.internal.questionCategoryCount}</strong>
        <span>调研问题分类</span>
      </div>
      <div class="metric-pill">
        <strong>${state.client.cardCount}</strong>
        <span>客户汇报优先场景</span>
      </div>
      <div class="metric-pill">
        <strong>${state.industry.verificationCount}</strong>
        <span>待核实事项</span>
      </div>
    </div>
    <p class="subtitle">${state.internal.priorityHeadline}</p>
  `;
}

function renderIndustryView() {
  const tracks = demoState.industryResearchOutput.赛道分析
    .map(
      (item) => `
        <article class="scenario-card">
          <p class="label">${item.赛道名称}</p>
          <h3>${item.BI机会}</h3>
          <p>${item.赛道判断}</p>
        </article>
      `
    )
    .join("");

  const entryPoints = demoState.industryResearchOutput.切入点建议
    .map(
      (item) => `
        <article class="card">
          <h3>${item.方向}</h3>
          <p>${item.业务价值}</p>
          <div class="chip-row"><span class="chip">${item.对应产品}</span></div>
        </article>
      `
    )
    .join("");

  root.innerHTML = `
    <section class="panel-stack">
      <section class="panel">
        <div class="panel-header">
          <h2>行业研究报告</h2>
          <span class="step-badge">Skill 0</span>
        </div>
        <div class="grid-2">
          <article class="card">
            <h3>行业概览</h3>
            <p>${demoState.industryResearchOutput.行业概览.行业定位}</p>
            <p>${demoState.industryResearchOutput.行业概览.行业阶段}</p>
            <div class="chip-row">${demoState.industryResearchOutput.行业概览.关键指标
              .map((item) => `<span class="chip">${item}</span>`)
              .join("")}</div>
          </article>
          <article class="card">
            <h3>企业洞察</h3>
            <p>${demoState.industryResearchOutput.企业洞察.企业画像}</p>
            <p>${demoState.industryResearchOutput.企业洞察.数字化现状}</p>
          </article>
        </div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <h2>赛道判断</h2>
          <span class="step-badge">${state.industry.trackCount} 条赛道线索</span>
        </div>
        <div class="grid-3">${tracks}</div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <h2>BI 切入点建议</h2>
          <span class="step-badge">与后续调研联动</span>
        </div>
        <div class="grid-3">${entryPoints}</div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <h2>待核实项与提示词</h2>
          <span class="step-badge">进场前准备</span>
        </div>
        <div class="grid-2">
          <article class="card">
            <h3>待核实项</h3>
            <ul class="list">${demoState.industryResearchOutput.待核实项
              .map((item) => `<li>${item}</li>`)
              .join("")}</ul>
          </article>
          <article class="card prompt-card">
            <h3>报告提示词</h3>
            <ul class="list">${demoState.industryResearchOutput.提示词包
              .map((item) => `<li><strong>${item.名称}</strong>：${item.内容}</li>`)
              .join("")}</ul>
          </article>
        </div>
      </section>
    </section>
  `;
}

function renderInternalView() {
  const scenarios = demoState.skill1Output.candidate_scenarios
    .map(
      (item) => `
        <article class="scenario-card">
          <div class="chip-row">
            <span class="chip ${item.scenario_type}">${item.scenario_type === "conservative" ? "保守场景" : "大胆场景"}</span>
            <span class="chip">${item.relation_to_known_info ?? "medium"} 关联度</span>
          </div>
          <h3>${item.scenario_name}</h3>
          <p>${item.business_value}</p>
          <div class="quote">
            <strong>现场试探问法</strong>
            <span>${item.opening_probe}</span>
          </div>
        </article>
      `
    )
    .join("");

  const prioritized = summarizePriorityScenarios(demoState.skill2aOutput.converged_scenarios)
    .map(
      (item) => `
        <article class="card">
          <div class="chip-row">
            <span class="chip priority">${item.priority}</span>
            <span class="chip">${item.feasibility} feasibility</span>
            <span class="chip">${item.resistance_level} resistance</span>
          </div>
          <h3>${item.scenario_name}</h3>
          <p>${item.business_value}</p>
          <p>${item.why_selected}</p>
        </article>
      `
    )
    .join("");

  const questions = demoState.skill1Output.question_framework_7_categories
    .map(
      (item) => `
        <article class="card">
          <p class="label">${item.类别}</p>
          <h3>${item.主问题}</h3>
          <p>${item.提问原因}</p>
          <ul class="list">${item.追问链.map((follow) => `<li>${follow}</li>`).join("")}</ul>
        </article>
      `
    )
    .join("");

  const quotes = demoState.visitFeedback.business_quotes
    .map(
      (item) => `
        <div class="quote">
          <strong>${item.theme}</strong>
          <span>${item.quote}</span>
        </div>
      `
    )
    .join("");

  root.innerHTML = `
    <section class="panel-stack">
      <section class="panel">
        <div class="panel-header">
          <h2>内部工作台</h2>
          <span class="step-badge">Skill 1 + Skill 2A + Skill 2B</span>
        </div>
        <div class="flow-strip">
          <div class="flow-step"><strong>Step 0</strong><span>行业研究</span></div>
          <div class="flow-step"><strong>Step 1</strong><span>调研确认</span></div>
          <div class="flow-step"><strong>Step 2</strong><span>问题树与场景</span></div>
          <div class="flow-step"><strong>Step 3</strong><span>现场反馈</span></div>
          <div class="flow-step"><strong>Step 4</strong><span>沉淀与展示</span></div>
        </div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <h2>调研需求确认与节奏判断</h2>
          <span class="step-badge">${demoState.skill1Output.research_mode.模式}</span>
        </div>
        <div class="grid-3">
          <article class="card">
            <h3>调研对象</h3>
            <p>${demoState.skill1Output.research_confirmation.调研对象}</p>
          </article>
          <article class="card">
            <h3>客户预期</h3>
            <p>${demoState.skill1Output.research_confirmation.客户预期}</p>
          </article>
          <article class="card">
            <h3>节奏建议</h3>
            <p>${demoState.skill1Output.research_rhythm.节奏}</p>
            <p>${demoState.skill1Output.research_rhythm.推荐原因}</p>
          </article>
        </div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <h2>7 大问题分类问题树</h2>
          <span class="step-badge">${state.internal.questionCategoryCount} 类</span>
        </div>
        <div class="grid-3">${questions}</div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <h2>候选场景与谈资</h2>
          <span class="step-badge">${state.internal.conservativeCount}+${state.internal.exploratoryCount}</span>
        </div>
        <div class="grid-3">${scenarios}</div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <h2>现场反馈与业务经验</h2>
          <span class="step-badge">${state.internal.quoteCount} 条关键原话</span>
        </div>
        <div class="grid-2">
          <article class="card">
            <h3>确认到的压力与阻塞</h3>
            <p class="label">压力来源</p>
            <ul class="list">${demoState.visitFeedback.observed_pressure_sources
              .map((item) => `<li>${item}</li>`)
              .join("")}</ul>
            <p class="label">阻塞点</p>
            <ul class="list">${demoState.visitFeedback.observed_blockers.map((item) => `<li>${item}</li>`).join("")}</ul>
          </article>
          <article class="card">
            <h3>业务经验原话</h3>
            <div class="copy-block">${quotes}</div>
          </article>
        </div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <h2>方案收敛结果</h2>
          <span class="step-badge">P1 / P2</span>
        </div>
        <div class="grid-3">${prioritized}</div>
      </section>
    </section>
  `;
}

function renderClientView() {
  const cards = demoState.skill2bOutput.priority_scenario_cards
    .map(
      (item) => `
        <article class="scenario-card">
          <p class="label">${item.audience}</p>
          <h3>${item.title}</h3>
          <p>${item.business_value}</p>
          <ul class="list">${item.metric_focus.map((metric) => `<li>${metric}</li>`).join("")}</ul>
          <div class="quote">
            <strong>建议切入方式</strong>
            <span>${item.recommendation_summary}</span>
          </div>
        </article>
      `
    )
    .join("");

  const copy = demoState.skill2bOutput.meeting_ready_copy
    .map((line) => `<div class="copy-line">${line}</div>`)
    .join("");

  const dashboard = demoState.skill2bOutput.dashboard_demo_brief;

  root.innerHTML = `
    <section class="panel-stack">
      <section class="panel">
        <div class="panel-header">
          <h2>客户汇报页</h2>
          <span class="step-badge">${dashboard.page_name}</span>
        </div>
        <div class="grid-2">
          <article class="card">
            <h3>为什么从这里开始</h3>
            <ul class="list">${demoState.skill2bOutput.client_storyline.map((item) => `<li>${item}</li>`).join("")}</ul>
          </article>
          <article class="card">
            <h3>页面说明</h3>
            <p>受众：${dashboard.intended_audience}</p>
            <p>结构：${dashboard.layout_structure}</p>
            <div class="chip-row">${dashboard.filters.map((item) => `<span class="chip">${item}</span>`).join("")}</div>
          </article>
        </div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <h2>推荐场景卡</h2>
          <span class="step-badge">2-3 个优先方向</span>
        </div>
        <div class="grid-3">${cards}</div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <h2>看板结构稿</h2>
          <span class="step-badge">低保真 Demo</span>
        </div>
        <div class="dashboard-wireframe">
          <div class="dashboard-row top">
            <div class="dashboard-panel">
              <div class="mock-title">顶部总览</div>
              <p>重点订单及时率趋势</p>
              <p>高风险订单总量</p>
            </div>
            <div class="dashboard-panel">
              <div class="mock-title">侧边过滤</div>
              <p>${dashboard.filters.join(" / ")}</p>
            </div>
          </div>
          <div class="dashboard-row mid">
            <div class="dashboard-panel">
              <div class="mock-title">异常监控</div>
              <p>${dashboard.key_charts[1]}</p>
            </div>
            <div class="dashboard-panel">
              <div class="mock-title">计划变更闭环</div>
              <p>${dashboard.modules[2]}</p>
            </div>
          </div>
          <div class="dashboard-row bottom">
            <div class="dashboard-panel">
              <div class="mock-title">订单明细与责任跟进</div>
              <p>钻取路径：${dashboard.drill_down_path.join(" → ")}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <h2>汇报话术</h2>
          <span class="step-badge">Meeting Ready</span>
        </div>
        <div class="copy-block">${copy}</div>
      </section>
    </section>
  `;
}

function render() {
  renderHero();
  if (activeView === "industry") {
    renderIndustryView();
    return;
  }
  if (activeView === "internal") {
    renderInternalView();
    return;
  }
  renderClientView();
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    activeView = button.dataset.view;
    buttons.forEach((item) => item.classList.toggle("is-active", item === button));
    render();
  });
});

render();
