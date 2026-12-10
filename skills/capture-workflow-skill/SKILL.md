---
name: capture-workflow-skill
description: 把刚跑通的可复用工作流整理成项目内 Skill，记录触发条件、输入、判断标准、工具、输出格式和验证方式；只在用户要长期复用时使用。
---

# Capture Workflow Skill

Use this skill after a workflow has been demonstrated successfully and the user wants future runs to follow the same process.

Do not turn a one-off temporary task into a skill.

## Workflow

1. Reconstruct the workflow from the actual completed run, not from an imagined ideal process.
2. Capture:
   - When the skill should be invoked and when it should not.
   - Required inputs and expected outputs.
   - Decision rules and non-obvious constraints.
   - Tools or commands that are actually available.
   - Validation steps and failure handling.
3. Keep the skill concise. Put large schemas or detailed procedures in `references/` only when needed.
4. Create the skill in the user's chosen project location, using a lowercase hyphenated folder name and a valid `SKILL.md` frontmatter.
5. Validate the skill and run one realistic test request if the workflow is complex.

Do not add speculative rules that were not demonstrated by the completed workflow.
