---
name: evidence-investigation
description: 只读调查陌生代码、异常行为或资料，要求每个判断都有实际文件、日志或运行输出作证据；在查 Bug、接手项目或核对事实时使用。
---

# Evidence Investigation

Use this skill when the user wants the truth about how something works or why an anomaly happens, and actual files or logs are available.

Do not claim evidence-based investigation when the relevant files, logs, or runtime data cannot be accessed.

## Workflow

1. Do not modify code or files.
2. Inspect the real artifacts first: files, logs, data, commands, and runtime output.
3. For every important claim, state what was observed and cite the file, line, command, or output.
4. Separate observed facts, inferences, and unknowns.
5. Rank the most likely causes, but do not present a guess as a conclusion.

## Output

List what was inspected, the most likely cause, the evidence for it, and the checks that would distinguish competing explanations.
