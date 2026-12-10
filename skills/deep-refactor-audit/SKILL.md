---
name: deep-refactor-audit
description: 在可回退且有验证手段时，对老项目做深度重构、性能、测试和隐藏前提审计；在没有测试、不能回退或涉及不可逆操作时拒绝盲目重写。
---

# Deep Refactor Audit

Use this skill when the user explicitly wants a deep cleanup, performance investigation, or broad risk audit rather than a minimal patch.

Do not start a broad rewrite when there is no automated verification, no usable Git rollback, or the operation is irreversible. State the missing safety condition and choose a bounded investigation instead.

## Workflow

1. Establish a baseline: current tests, behavior, outputs, performance, and rollback point.
2. Select only the applicable goals from the user's request: redundancy removal, measured performance work, regression tests, or hidden-assumption discovery.
3. Preserve behavior unless the user explicitly authorizes a breaking change.
4. Make one experiment at a time. Test it, record the evidence, and revert changes that do not help.
5. When there are genuinely different viable designs, build small runnable variants and compare them with real results.
6. Stop before destructive, irreversible, or external production changes that the user has not approved.

## Output

Report the baseline, changes, measured results, tests, rollback behavior, and decisions that still need the user.
