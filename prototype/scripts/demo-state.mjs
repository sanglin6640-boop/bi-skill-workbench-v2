export const demoState = {
  industryResearchOutput: {
    行业概览: {
      行业定位: "汽车零部件制造企业的竞争核心在交付稳定性、成本控制和多工厂协同。",
      行业阶段: "行业整体处于成熟竞争阶段，数字化建设正在从管理汇报走向业务透明化。",
      核心痛点: ["多系统口径不一致", "重点订单难预警", "计划变更闭环弱"],
      关键指标: ["订单准交率", "出仓及时率", "计划达成率", "重点客户保供成功率"]
    },
    赛道分析: [
      {
        赛道名称: "供应链执行透明化",
        赛道判断: "当前最适合切入，业务感知强，价值显性。",
        BI机会: "重点订单异常追踪、计划变更闭环、责任跟进透明化"
      },
      {
        赛道名称: "数据整合治理",
        赛道判断: "中期必要，但首轮阻力偏大。",
        BI机会: "MES/WMS 口径整合、状态同步"
      },
      {
        赛道名称: "经营分析升级",
        赛道判断: "客户已有一定基础，但不应作为首轮场景。",
        BI机会: "经营分析深化"
      }
    ],
    企业洞察: {
      企业画像: "管理层报表成熟度高，业务过程类场景成熟度低。",
      数字化现状: "已有 ERP/MES/WMS，但业务异常处理仍大量依赖 Excel 和微信群。",
      可能切入口: ["重点订单异常追踪", "计划变更闭环追踪", "插单影响评估"]
    },
    切入点建议: [
      { 方向: "重点订单异常追踪", 对应产品: "FineBI + FineReport", 业务价值: "把被动追单变成主动预警。" },
      { 方向: "计划变更闭环追踪", 对应产品: "FineBI", 业务价值: "减少计划改动后的执行断点。" },
      { 方向: "跨系统状态整合", 对应产品: "FDL", 业务价值: "为后续可信口径建设打基础。" }
    ],
    待核实项: ["重点订单标记规则", "TMS 数据是否可用", "计划变更是否有结构化记录"],
    提示词包: [
      {
        名称: "行业研究报告生成",
        用途: "生成中文研究报告初稿",
        内容: "请围绕汽车零部件制造行业，生成服务于客户拜访前准备的行业研究报告，覆盖行业概览、赛道、企业洞察、切入点和待核实项。"
      }
    ]
  },
  sharedContext: {
    customer_profile: {
      customer_name: "华东智造股份",
      industry: "制造业",
      sub_industry: "汽车零部件",
      existing_bi_status: "管理层月报已上线，但供应链部门日常使用不深"
    },
    visit_context: {
      visit_type: "新部门破圈",
      visit_goal: "识别供应链计划经理最关心的问题，并找到 2-3 个可落地的 BI 场景。"
    },
    target_person: {
      department: "供应链管理部",
      role_title: "计划经理",
      name: "陈晨",
      suspected_pressure_sources: ["准交率压力", "重点客户保供", "插单冲击"]
    },
    known_inputs: {
      known_pain_points: ["出仓慢", "计划与执行脱节", "MES/WMS 口径不一致", "重点订单预警缺失"]
    }
  },
  skill1Output: {
    research_confirmation: {
      调研对象: "计划经理、仓储主管、IT 接口负责人",
      客户预期: "找到供应链部门最适合先落地的 BI 场景",
      项目背景: "已有管理层 BI，希望推动供应链部门破圈",
      时间要求: "一周内完成方向确认",
      范围边界: "优先讨论供应链执行透明化"
    },
    research_mode: {
      模式: "探索引导模式",
      判断依据: "客户知道要把 BI 用起来，但还没有清晰场景清单。"
    },
    research_rhythm: {
      节奏: "集中调研",
      推荐原因: "客户现场时间集中，适合把初调和方向确认合并。"
    },
    stakeholders_initial: [
      {
        姓名或角色: "计划经理",
        层级: "管理层",
        关注点: "重点订单保供、计划变更闭环"
      },
      {
        姓名或角色: "仓储主管",
        层级: "执行层",
        关注点: "出仓异常、处理时效"
      },
      {
        姓名或角色: "IT 接口负责人",
        层级: "支撑层",
        关注点: "系统口径一致性"
      }
    ],
    question_framework_7_categories: [
      {
        类别: "A. 业务理解类",
        主问题: "您最近最花精力盯的供应链事项是什么？",
        追问链: ["最影响您日常节奏的是哪件？", "最近一次典型问题发生在哪个环节？"],
        提问原因: "建立业务语境"
      },
      {
        类别: "B. 数据与技术类",
        主问题: "您做交付判断时最需要看哪些数据？",
        追问链: ["这些数据分别来自哪个系统？", "哪些数据目前不太信？"],
        提问原因: "判断数据支撑能力"
      },
      {
        类别: "C. 现状与目标类",
        主问题: "现在最卡的地方是什么？理想状态是什么？",
        追问链: ["如果先解决一件事，您会先选哪件？"],
        提问原因: "确认优先级"
      },
      {
        类别: "D. 过程处理类",
        主问题: "计划变更后，这个流程怎么继续往下走？",
        追问链: ["谁确认变更已经同步到执行环节？"],
        提问原因: "理解执行断点"
      },
      {
        类别: "E. 人与组织类",
        主问题: "这类问题出现后，通常谁来拍板？谁要配合？",
        追问链: ["哪个角色最容易成为卡点？"],
        提问原因: "摸清组织关系"
      },
      {
        类别: "F. 风险与挑战类",
        主问题: "什么情况下最容易把这件事搞砸？",
        追问链: ["如果异常没有及时发现，最坏影响是什么？"],
        提问原因: "识别真实风险"
      },
      {
        类别: "G. 期望与合作类",
        主问题: "如果我们来帮您，您最希望先看到什么结果？",
        追问链: ["您更希望先看到预警，还是先看到协同闭环？"],
        提问原因: "确认合作和验收标准"
      }
    ],
    visit_hypothesis_summary:
      "对象大概率更关心重点订单、计划变更闭环和插单冲击，而不是先听行业方法论。",
    candidate_scenarios: [
      {
        scenario_id: "S1",
        scenario_type: "conservative",
        scenario_name: "重点订单出仓异常追踪",
        business_value: "减少重点客户投诉和被动追单。",
        relation_to_known_info: "high",
        opening_probe: "如果今天有几张重点订单快超时了，您通常如何最先发现？"
      },
      {
        scenario_id: "S2",
        scenario_type: "conservative",
        scenario_name: "计划变更与执行偏差看板",
        business_value: "看清变更后哪些执行环节没有跟上。",
        relation_to_known_info: "high",
        opening_probe: "计划改动后最容易失控的是哪段？"
      },
      {
        scenario_id: "S3",
        scenario_type: "conservative",
        scenario_name: "MES/WMS 口径差异定位",
        business_value: "减少状态不一致引发的扯皮。",
        relation_to_known_info: "high",
        opening_probe: "您现在最难判断的是执行真实卡点还是系统没同步吗？"
      },
      {
        scenario_id: "S4",
        scenario_type: "exploratory",
        scenario_name: "重点经销商保供优先级驾驶舱",
        business_value: "把重点客户保供规则透明化。",
        relation_to_known_info: "medium",
        opening_probe: "哪些订单会被默认放到最高优先级？"
      },
      {
        scenario_id: "S5",
        scenario_type: "exploratory",
        scenario_name: "跨工厂协同补货预警",
        business_value: "提前识别缺口并联动补货。",
        relation_to_known_info: "medium",
        opening_probe: "出现缺口时，您现在会怎么看全局库存和产能？"
      },
      {
        scenario_id: "S6",
        scenario_type: "exploratory",
        scenario_name: "插单影响评估与提前预警",
        business_value: "提前判断急单对承诺订单的冲击。",
        relation_to_known_info: "medium",
        opening_probe: "急单进来时，最担心它冲击哪类订单？"
      }
    ],
    guided_question_framework: {
      opening_questions: ["您最近最关注的三件事是什么？"],
      pressure_source_questions: ["这些压力主要来自领导、客户还是月度汇报？"],
      current_process_questions: ["您现在用什么方式追踪异常订单？"],
      blocker_questions: ["如果想把这件事透明化，现在最卡在哪里？"],
      scenario_probe_questions: ["如果能提前半天看到重点订单异常，会先改哪个动作？"],
      closing_confirmation_questions: ["下次更想先看哪个场景的 demo？"]
    },
    risk_alerts: [
      {
        risk_name: "MES 与 WMS 状态不同步",
        trigger_signal: "客户频繁提到系统状态和现场判断不一致。"
      },
      {
        risk_name: "部门只把 BI 当汇报工具",
        trigger_signal: "客户只谈领导汇报，不谈日常动作。"
      }
    ],
    opportunity_prompts: [
      {
        opportunity_name: "异常订单提前识别",
        bi_capability_hook: "异常监控与预警"
      },
      {
        opportunity_name: "计划变更闭环追踪",
        bi_capability_hook: "变更追踪与闭环分析"
      }
    ],
    html_report_outline: [
      "总览页：客户背景、调研目标、模式与节奏",
      "干系人页：角色、关注点、交流事项",
      "问题树页：7 大类问题与追问链",
      "场景页：6 个候选场景与使用建议"
    ]
  },
  visitFeedback: {
    business_quotes: [
      {
        speaker: "计划经理",
        quote: "重点客户和次日必达订单才最危险。",
        theme: "指标判断规则"
      },
      {
        speaker: "计划经理",
        quote: "插单不是不能接，怕的是接了以后看不清影响范围。",
        theme: "插单影响逻辑"
      }
    ],
    observed_pressure_sources: ["重点客户投诉风险", "领导对准交率连续追问", "旺季插单增加"],
    observed_blockers: ["跨系统状态口径不一致", "IT 资源有限"]
  },
  skill2aOutput: {
    converged_scenarios: [
      {
        scenario_name: "重点订单出仓异常追踪",
        source: "skill1_conservative",
        priority: "P1",
        business_value: "直接服务客户当前最高压力点。",
        feasibility: "high",
        resistance_level: "medium",
        why_selected: "客户明确认可。"
      },
      {
        scenario_name: "计划变更与执行偏差看板",
        source: "skill1_conservative",
        priority: "P1",
        business_value: "减少变更后的执行断点。",
        feasibility: "medium",
        resistance_level: "medium",
        why_selected: "客户明确表示是真实痛点。"
      },
      {
        scenario_name: "插单影响评估与提前预警",
        source: "skill1_exploratory",
        priority: "P2",
        business_value: "提前判断急单对原承诺订单的影响。",
        feasibility: "medium",
        resistance_level: "medium",
        why_selected: "客户认可价值。",
        why_not_selected_if_downgraded: "建议第二阶段推进。"
      }
    ],
    business_experience_extraction: {
      metric_judgement_rules: [
        "不是所有晚出仓都算高风险，重点客户和次日必达订单优先级最高。",
        "风险判断要看是否影响承诺时间。"
      ],
      management_rules: [
        "重点订单需要单独标识和优先跟踪。",
        "计划变更后必须明确谁负责确认执行同步。"
      ],
      implicit_constraints: ["短期不希望先做复杂接口治理。"],
      exception_handling_logic: [
        "出现重点订单风险时，计划经理会先人工确认仓储与排产状态。"
      ],
      cross_team_dependencies: ["仓储主管参与异常口径确认", "IT 接口负责人评估同步能力"],
      terminology_glossary: [
        { term: "重点订单", meaning: "会影响重点客户或次日必达承诺的订单。" }
      ]
    },
    metric_build_plan: [
      {
        scenario_name: "重点订单出仓异常追踪",
        core_metrics: ["重点订单出仓及时率", "异常订单数", "异常滞留时长"],
        owner_role: "计划经理",
        validation_questions: ["重点订单由谁定义？", "承诺时间字段来自哪里？"]
      },
      {
        scenario_name: "计划变更与执行偏差看板",
        core_metrics: ["计划变更次数", "变更后执行偏差率", "未闭环变更单数"],
        owner_role: "计划经理",
        validation_questions: ["变更记录现在由谁维护？", "哪些执行环节最常见掉队？"]
      }
    ],
    execution_todo: [
      {
        next_action: "确认重点订单定义与承诺时间字段来源",
        target_date: "2026-05-27",
        owner: "计划经理"
      },
      {
        next_action: "准备低保真 demo 以验证异常追踪和计划闭环页面",
        target_date: "2026-05-30",
        owner: "客户成功团队"
      }
    ],
    next_visit_suggestion: {
      next_visit_goal: "用更贴近日常动作的 demo 验证场景优先级和指标口径。",
      missing_information_to_collect: ["重点订单标记规则", "计划变更记录维护方式"],
      who_should_join_next_time: ["计划经理", "仓储主管", "IT 接口负责人"],
      what_demo_to_prepare: ["重点订单异常追踪页面", "计划变更闭环页面", "插单影响评估草图"]
    }
  },
  skill2bOutput: {
    client_storyline: [
      "当前最需要的是重点订单异常和计划变更执行断点的及时可见性。",
      "建议先从两个高贴合度场景切入，再逐步扩展到插单影响评估。"
    ],
    priority_scenario_cards: [
      {
        title: "重点订单异常追踪",
        audience: "计划经理 / 仓储主管",
        business_value: "提前识别可能影响重点客户承诺的高风险订单。",
        metric_focus: ["重点订单出仓及时率", "异常订单数", "异常滞留时长"],
        recommendation_summary: "先把重点订单、承诺时间和异常关闭状态串起来做统一看见。"
      },
      {
        title: "计划变更闭环",
        audience: "计划经理 / 执行协同团队",
        business_value: "让计划调整后的执行断点可视化。",
        metric_focus: ["计划变更次数", "变更后执行偏差率", "未闭环变更单数"],
        recommendation_summary: "以计划改动为主线，追踪哪些环节未按新计划同步执行。"
      },
      {
        title: "插单影响评估",
        audience: "计划经理",
        business_value: "帮助判断临时插单会压到哪些既有承诺订单。",
        metric_focus: ["插单次数", "受影响订单数", "插单导致的准交损失"],
        recommendation_summary: "作为第二阶段场景沉淀规则后再扩展。"
      }
    ],
    dashboard_demo_brief: {
      page_name: "供应链重点订单与计划闭环看板",
      intended_audience: "计划经理与供应链管理团队",
      layout_structure: "顶部总体态势，中部异常监控，底部订单明细与责任闭环。",
      modules: ["重点订单总览", "异常订单列表", "计划变更闭环追踪", "责任处理进度"],
      key_charts: ["重点订单及时率趋势", "异常类型分布", "未闭环变更任务排行"],
      filters: ["工厂", "仓库", "订单优先级", "日期"],
      drill_down_path: ["总览", "异常订单", "订单详情", "处理责任节点"]
    },
    meeting_ready_copy: [
      "建议先从重点订单异常追踪和计划变更闭环两个方向入手。",
      "这两个场景最贴近当前业务压力，也更容易快速看到使用价值。"
    ],
    visual_prompt_pack: [
      {
        prompt_name: "client-summary-page",
        purpose: "生成客户汇报页结构",
        prompt_text:
          "请基于已收敛的供应链 BI 场景，生成一页客户汇报结构，突出重点订单异常追踪和计划变更闭环，语言稳重、结构清晰、不过度承诺技术实现。"
      },
      {
        prompt_name: "dashboard-wireframe",
        purpose: "生成低保真看板草图说明",
        prompt_text:
          "请围绕计划经理视角，设计一个低保真看板结构，顶部展示重点订单总体态势，中部展示异常监控和计划变更闭环，底部展示订单明细与责任跟进。"
      }
    ]
  }
};
