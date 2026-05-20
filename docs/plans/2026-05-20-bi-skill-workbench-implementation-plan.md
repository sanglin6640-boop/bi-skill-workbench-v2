# BI Skill Workbench v2 实施计划

我正在使用 writing-plans skill 编写实施计划。

## 文件分布

- `F:\codex project\bi-skill-workbench-v2\README.md`：项目总览
- `F:\codex project\bi-skill-workbench-v2\docs\specs\2026-05-20-bi-skill-workbench-design.md`：设计主文档
- `F:\codex project\bi-skill-workbench-v2\skills\...\SKILL.md`：4 个 Skill 定义
- `F:\codex project\bi-skill-workbench-v2\prompts\*.md`：中文提示词模板
- `F:\codex project\bi-skill-workbench-v2\schemas\*.schema.json`：输入输出结构定义
- `F:\codex project\bi-skill-workbench-v2\examples\manufacturing-supply-chain-demo\*.json`：主案例样例
- `F:\codex project\bi-skill-workbench-v2\prototype\index.html`：静态原型页入口
- `F:\codex project\bi-skill-workbench-v2\prototype\scripts\*.mjs`：页面逻辑与演示数据
- `F:\codex project\bi-skill-workbench-v2\tests\*.test.mjs`：本地校验

## 实施步骤

1. 基于 `v1` 复制独立版本，保证版本边界清晰。
2. 将总说明、设计文档、实施计划、版本记录全面改为中文。
3. 在 Skill 层新增 `行业研究 Skill`，并重写另外 3 个 Skill 的中文定义。
4. 把 BA 调研 Skill 的关键设计点融入 `Skill 1`：
   - 调研需求确认
   - 调研模式判断
   - 调研节奏建议
   - 7 大问题分类
   - HTML 报告输出规范
5. 增补 schema、prompt 和样例数据，使行业研究与访前调研字段一致。
6. 扩展原型页，新增 “行业研究报告” 一级按钮与对应视图。
7. 更新测试，验证：
   - 视图模型支持行业研究入口
   - 演示数据链路完整
8. 运行测试并修复问题。
9. 把版本更新记录写入 `changelog\v2.0.0.md`。

## 校验命令

```powershell
node --test .\bi-skill-workbench-v2\tests\*.test.mjs
```

期望结果：

- 所有测试通过
- 退出码为 `0`

## 范围检查

本计划覆盖：

- 中文化重写
- 新增行业研究 Skill
- 吸收 BA 调研方法论
- 三入口静态页面
- 样例与测试同步更新

暂缓项：

- 调研录音整理器独立实现
- 真正的模型调用和报告导出
