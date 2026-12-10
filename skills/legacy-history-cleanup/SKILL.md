---
name: legacy-history-cleanup
description: 从 Git 历史、Bug 修复和评审记录中找出老项目反复踩的坑，清理废话注释、把重要提醒变成自动检查，并列出需要重构的临时绕路；不先加新功能。
---

# Legacy History Cleanup

Use this skill for an old codebase with repeated fixes, stale comments, or temporary workarounds that newer agents keep copying.

Do not use it on an early prototype that is still changing shape too quickly to justify cleanup.

## Workflow

1. Do not add new features.
2. Inspect `git log`, bug fixes, review comments, and recent recurring mistakes.
3. Remove comments that merely restate the code.
4. Turn important warnings into tests, types, schemas, lint rules, or other executable checks where possible.
5. List temporary workarounds and separate safe deletions from changes that need structural work.
6. Ask for confirmation before broad restructuring.
7. Make changes one small step at a time and provide real verification evidence for each step.

## Output

Report recurring pitfalls, removed noise, new automated guards, remaining workarounds, and the risks of each structural change.
