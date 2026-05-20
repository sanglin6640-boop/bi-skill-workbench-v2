const showcaseData = {
  hero: {
    eyebrow: "BI Skill Workbench v2",
    title: "面向客户一线的 4 Skill 实战工作台：从访前进场到 BI 方案汇报，能不能真正闭环",
    subtitle:
      "这不是一个单纯展示 prompt 或页面长什么样的 Demo，而是一套给客户成功、BA、售前真正拿去用的工作方法：先带着行业和业务假设进场，再引导客户把场景自己说清楚，最后沉淀成可落地的 BI 看板和汇报材料。",
    headlineChecks: [
      {
        label: "技能个数",
        value: "4",
        note: "行业研究 / 访前引导 / 会后沉淀 / 对客展示"
      },
      {
        label: "核心目标",
        value: "1",
        note: "把客户场景说完整，并闭环到 BI 落地"
      },
      {
        label: "实战判断项",
        value: "4",
        note: "能否落地 / 是否贴业务 / 能否见客 / 价值是否可讲"
      },
      {
        label: "客户可见成果",
        value: "4",
        note: "行业切入点 / 场景故事线 / 看板结构稿 / 价值测算说明"
      }
    ]
  },
  evaluationChecks: [
    {
      title: "是否能落地",
      verdict: "可落地",
      detail:
        "围绕客户拜访的真实动作展开，不是一次性生成报告，而是覆盖访前准备、现场引导、会后沉淀、二访汇报四个阶段。",
      status: "good"
    },
    {
      title: "是否贴切业务",
      verdict: "高贴合",
      detail:
        "问题和场景不是停留在 BI 概念，而是直接围绕重点订单、计划变更、插单冲击、MES/WMS 口径这类真实业务话题。",
      status: "good"
    },
    {
      title: "是否能用于见客",
      verdict: "可分层使用",
      detail:
        "Skill 0 和 Skill 1 更偏内部准备与现场引导，Skill 2B 可以直接形成见客版材料，边界清晰，避免把内部判断直接外发。",
      status: "good"
    },
    {
      title: "是否能讲价值",
      verdict: "可以起量",
      detail:
        "不仅能讲看板长什么样，还能回到业务破圈、价值测算和推进路径，让客户理解为什么先做这几个场景。",
      status: "good"
    }
  ],
  timeline: [
    "第 0 步：Skill 0 做案头研究，先形成行业判断、BI 切入点和待核实项",
    "第 1 步：Skill 1 先确认调研对象、客户预期、项目背景、时间要求、范围边界",
    "第 2 步：Skill 1 用问题树引导客户把场景的口径、痛点、数据、分析思路、图表、使用人员自己说完整",
    "第 3 步：现场对话后，人工标注“被认可 / 被否 / 新增 / 原话 / 阻力 / 责任人”",
    "第 4 步：Skill 2A 把客户原话沉淀成指标口径、管理规则、隐性约束和推进路径",
    "第 5 步：Skill 2B 生成客户汇报故事线、看板结构稿、提示词和价值测算说明，形成二访闭环"
  ],
  coreLoop: [
    {
      title: "先带着假设进场",
      stage: "访前准备",
      detail:
        "不是空手见客户，而是先知道这个行业大概怎么赚钱、容易卡在哪、最可能从哪类场景切入 BI。",
      output: "行业赛道判断、切入假设、待核实项",
      owner: "Skill 0 + 人工判断"
    },
    {
      title: "引导客户把场景说完整",
      stage: "拜访现场",
      detail:
        "不是替客户回答，而是借助问题树让客户自己把场景讲透，尤其把口径、痛点、数据、分析思路、图表和使用人员说清楚。",
      output: "场景六要素、原话、问题树反馈、可落地候选场景",
      owner: "Skill 1 + CS/BA 现场引导"
    },
    {
      title: "把经验沉淀成规则",
      stage: "会后收敛",
      detail:
        "把客户说过的话整理成真正可复用的业务规则，沉淀成指标口径、管理规则、风险条件和推进节奏。",
      output: "业务经验、指标口径、优先级收敛、下次跟进建议",
      owner: "Skill 2A + 人工标注"
    },
    {
      title: "把结果包装成可见客材料",
      stage: "二访汇报",
      detail:
        "把内部收敛结果翻译成客户听得懂、愿意继续推进的故事线和结构稿，让对方看到 BI 真正能怎么帮业务。",
      output: "汇报故事线、场景卡、看板结构稿、价值测算说明",
      owner: "Skill 2B + 汇报人把关"
    }
  ],
  scenarioGuidanceChecklist: [
    "口径：关键指标怎么定义，什么情况算异常，什么情况不算",
    "痛点：当前最痛的业务问题是什么，为什么今天还没解决",
    "数据：依赖哪些系统和字段，颗粒度、频率、可信度怎么样",
    "分析思路：业务是怎么判断轻重缓急、归因和责任归属的",
    "图表：希望先看到什么概览，再钻取到哪些明细",
    "使用人员：谁最常看、谁用来跟进、谁来拍板和验收"
  ],
  skillSections: [
    {
      skillId: "skill-0",
      badge: "Skill 0",
      title: "行业研究",
      purpose:
        "先带着行业与企业假设进场，不是为了写一篇长报告，而是为了找到最可能让客户愿意开口的业务切入口。",
      businessFit:
        "适合售前、客户成功、BA 在进场前快速统一认知，知道这个客户更可能从经营分析切入，还是从业务执行透明化切入。",
      customerFacing:
        "可以节选“行业趋势 + 可能切入点”用于开场，但待核实项、推断依据和内部判断最好只在团队内使用。",
      humanInLoop:
        "人工需要决定先拿哪条赛道假设去试探，避免把所有分析都当成资料堆给客户。",
      inputs: [
        "企业名称：华东智造股份",
        "行业：制造业 / 汽车零部件",
        "研究目标：找到 BI 进场切入点和首轮谈资"
      ],
      outputs: [
        "行业整体阶段判断",
        "赛道地图与 BI 机会",
        "企业数字化现状推断",
        "待核实项清单"
      ],
      artifacts: [
        {
          label: "产出样例",
          value: "“供应链执行透明化”被识别为当前最适合破圈的首轮赛道"
        },
        {
          label: "为 Skill 1 做什么铺垫",
          value: "提前准备重点订单、计划变更、口径不一致这几类更容易让客户开口的话题"
        }
      ],
      sampleIO: {
        input:
          "{\n  企业名称: 华东智造股份,\n  所属行业: 汽车零部件,\n  研究目标: 找进场切入点\n}",
        output:
          "{\n  首选赛道: 供应链执行透明化,\n  切入方向: [重点订单异常追踪, 计划变更闭环],\n  待核实: 3 项\n}"
      }
    },
    {
      skillId: "skill-1",
      badge: "Skill 1",
      title: "拜访前调研与破圈助手",
      purpose:
        "核心不是“多给几个问题”，而是让团队能带着假设进场，并用问题把客户自己的业务场景引导完整。",
      businessFit:
        "最贴近一线同学真实工作，因为它解决的是“我不知道该怎么问”“怕不懂业务”“客户说得散，我接不住”这些现场问题。",
      customerFacing:
        "问题树本身偏内部工具，但六要素引导法、候选场景卡和试探问法，可以直接变成现场交流材料。",
      humanInLoop:
        "人工要判断何时追问、何时收束、何时把话题从痛点引导到 BI 看板和分析动作上。",
      inputs: [
        "调研对象：计划经理 / 仓储主管 / IT 接口负责人",
        "客户预期：找到供应链部门可落地的 BI 场景",
        "已知痛点：出仓慢 / 计划与执行脱节 / 重点订单预警不足"
      ],
      outputs: [
        "调研需求确认单",
        "方向明确 or 探索引导模式判断",
        "集中调研 or 分次调研建议",
        "7 大类问题树",
        "场景六要素采集框架",
        "6 个候选场景（3+3）"
      ],
      artifacts: [
        {
          label: "让人真正能用的点",
          value: "不是替客户总结，而是让客户自己把口径、痛点、数据、图表和使用动作讲出来。"
        },
        {
          label: "对后续 Skill 的价值",
          value: "一旦客户把场景说完整，后面生成看板结构稿、汇报故事线和样板 Demo 才会贴业务。"
        }
      ],
      sampleIO: {
        input:
          "{\n  调研模式未知,\n  拜访对象: 计划经理,\n  已知痛点: [出仓慢, 计划脱节]\n}",
        output:
          "{\n  调研模式: 探索引导,\n  六要素: [口径, 痛点, 数据, 分析思路, 图表, 使用人员],\n  候选场景: 6,\n  现场试探问法: 已生成\n}"
      }
    },
    {
      skillId: "skill-2a",
      badge: "Skill 2A",
      title: "业务经验沉淀器",
      purpose:
        "把会后材料从“客户说了什么”沉淀成“这个客户怎么判断风险、怎么定义指标、怎么推进场景”的可复用经验。",
      businessFit:
        "这是最容易形成方法资产的一层，因为客户真正有价值的东西往往不是一句“我想看个看板”，而是他背后的判断逻辑。",
      customerFacing:
        "大部分内容是内部用，但它直接决定你后面做出来的故事线、样板页面和口径是不是像客户自己的业务。",
      humanInLoop:
        "人工要标注原话、判断哪些是正式规则、哪些只是随口描述，并筛出最适合进入下一轮对客展示的内容。",
      inputs: [
        "现场反馈标注",
        "业务原话",
        "Skill 1 原始场景",
        "会议纪要 / 转写"
      ],
      outputs: [
        "指标判断规则",
        "管理规则",
        "隐性约束",
        "优先级收敛结果",
        "价值测算假设",
        "推进代办和下次拜访建议"
      ],
      artifacts: [
        {
          label: "产出样例",
          value: "“重点客户和次日必达订单才算高风险”被沉淀成指标口径，而不是只写“提升出仓效率”。"
        },
        {
          label: "为什么这步关键",
          value: "没有这一步，Skill 2B 很容易做成好看但不懂业务的页面。"
        }
      ],
      sampleIO: {
        input:
          "{\n  业务原话: '重点客户和次日必达订单才最危险',\n  场景反馈: 已认可 4 条\n}",
        output:
          "{\n  指标规则: 2 条,\n  管理规则: 2 条,\n  P1 场景: [重点订单追踪, 计划变更闭环],\n  价值测算假设: 已生成\n}"
      }
    },
    {
      skillId: "skill-2b",
      badge: "Skill 2B",
      title: "可视化展示器",
      purpose:
        "把前面积累的信息变成真正能拿给客户看的结果，让客户一眼就觉得“这就是我们当前最该先做的方向”。",
      businessFit:
        "如果这一层做好了，前面的行业研究、现场调研和会后沉淀，才会在客户面前体现成可理解、可推动的成果。",
      customerFacing:
        "这是 4 个 Skill 里最直接面向客户的一层，但必须严格隔离内部判断、阻力评级和待淘汰场景。",
      humanInLoop:
        "人工需要把控展示语气、删掉不宜对外说的内容，并确认哪 2-3 个场景最适合用来开启下一轮合作。",
      inputs: [
        "Skill 2A 的收敛场景",
        "指标口径",
        "客户最关心的问题",
        "汇报风格偏好"
      ],
      outputs: [
        "客户汇报故事线",
        "2-3 个优先场景卡",
        "看板结构稿",
        "汇报话术",
        "可复用提示词",
        "价值测算说明"
      ],
      artifacts: [
        {
          label: "能否直接见客",
          value: "可以，尤其适合作为第二次拜访、方案汇报或 Demo 预热材料。"
        },
        {
          label: "要讲清的边界",
          value: "它是方向稿和结构稿，不是立刻可上线的系统；价值测算也应明确写成假设与验证路径。"
        }
      ],
      sampleIO: {
        input:
          "{\n  优先场景: [重点订单追踪, 计划变更闭环],\n  客户关切: 准交率 / 异常透明 / 责任闭环\n}",
        output:
          "{\n  对客页: 已生成,\n  看板结构: 顶部总览 + 中部异常 + 底部订单明细,\n  汇报话术: 已生成,\n  价值测算说明: 已生成\n}"
      }
    }
  ],
  clientPackage: {
    dashboardTitle: "供应链重点订单与计划闭环看板",
    scenarioCards: ["重点订单异常追踪", "计划变更闭环", "插单影响评估"],
    readyForCustomer: ["汇报故事线", "场景卡片", "低保真看板结构稿", "价值测算说明"],
    internalOnly: ["阻力评估", "场景降级理由", "待核实项全量清单"],
    valueMeasurement: {
      title: "价值测算与业务破圈说明",
      items: [
        "业务破圈：把 BI 从“管理层月报工具”推进到“供应链执行透明化工具”。",
        "使用价值：优先落在计划经理和仓储主管日常会真的打开的高频场景。",
        "测算口径：围绕追单耗时减少、异常发现提前量、准交稳定性提升来讲价值。",
        "推进方式：先做结构稿和样板故事，确认方向后再进入字段核实与 Demo 验证。"
      ]
    }
  }
};

function createShowcaseModel(data) {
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
