---
name: prune-rules
description: 清理过长的规则文档、提示词和反复纠正记录，把能自动检查的内容交给测试或脚本；在规则越写越长或同一个错重复出现时使用。
---

# Prune Rules

Use this skill when a rule file, long prompt, or repeated correction history has become noisy or contradictory.

Do not use it for a one-off temporary task that will not be repeated.

## Workflow

1. Read the existing rules and the recent corrections together.
2. Classify each rule:
   - Already obvious from the code or source of truth: delete it.
   - Can be enforced by a test, type, lint rule, schema, or script: automate it and remove the prose.
   - Requires human judgment: compress it to one sentence.
3. Preserve safety, permission, and irreversible-operation constraints.
4. Test the remaining rules against one real task with and without the text. Remove text that does not materially improve the result.

## Output

Show what was removed, what became automated, what remains, and the evidence that the remaining rules still help.
