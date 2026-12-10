---
name: state-machine-risk-audit
description: 在订单、支付、权限、审批或重试流程中先画完整状态流转，再检查并发、超时和重试反例；在实现高风险业务逻辑前使用。
---

# State Machine Risk Audit

Use this skill when a workflow has multiple states, retries, asynchronous work, or a high cost of duplicate or stuck actions.

Do not use it for a static page or a one-off script with no meaningful state transitions.

## Workflow

1. Do not change code yet.
2. Model every state, event, guard, side effect, and terminal state.
3. Draw the normal flow and show where retries, timeouts, duplicate events, concurrent actors, or out-of-order responses enter.
4. Find counterexample paths that could cause duplicate notifications, duplicate charges, lost updates, or stuck states.
5. Define acceptance tests for each risky path.
6. Ask the user to confirm the model before implementation.

## Output

Provide a state diagram or table, a failure-path list, and the tests that would prove the risks are covered.
