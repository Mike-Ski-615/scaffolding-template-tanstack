---
name: autonomous-batch-run
description: 在用户离开、任务可验证且完成标准明确时，按小步修改、立即验证、记录日志和失败回滚的规则连续执行；无法验证或遇到不可逆操作时停止。
---

# Autonomous Batch Run

Use this skill when the user wants a long batch of work completed while they are away.

Do not use it when the agent cannot verify correctness, when completion is subjective, or when the next step is irreversible and unauthorized.

## Completion Gate

Before starting, identify the final completion criteria. If the user has not supplied them, ask once or choose the narrowest verifiable interpretation.

## Loop

For each change:

1. Change one thing.
2. Run the narrowest meaningful check immediately.
3. Record what changed, why, and what the check showed.
4. Revert or abandon an ineffective change.
5. If stuck, change the approach rather than repeating the same failed action.

Stop for missing verification, an irreversible operation, a material product decision, or a blocker that cannot be resolved safely.

## Final Report

Give a plain-language summary of what was done, what evidence proves it, what remains, and the decisions or risks that need the user.
