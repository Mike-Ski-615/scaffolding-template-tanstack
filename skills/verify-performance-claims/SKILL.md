---
name: verify-performance-claims
description: 核查性能或测试结果的真实性，检查运行次数、波动、缓存、跳过的分支和指标错误；在 AI 声称提速或优化完成时使用。
---

# Verify Performance Claims

Use this skill when someone claims a performance improvement, test improvement, or optimization and the evidence may be incomplete.

Do not use it for subjective writing or idea-generation tasks with no measurable result.

## Workflow

1. Do not accept “faster” or “fixed” as a conclusion before checking the conditions.
2. Record the number of runs, best and worst values, variance, data used, and differences from the real workload.
3. Check for cache warm-up, skipped branches, changed inputs, disabled checks, different environments, and incorrectly chosen metrics.
4. Compare before and after under the same conditions.
5. Provide the raw outputs or a reproducible command, not only a summary percentage.

If the comparison is not valid, say why and what must be rerun.
