# Blueprint Frontmatter Schema

Use this frontmatter block for each Archetype Dashboard tracking document.

```yaml
---
feature: archetype-dashboard
status: planned | active | complete
phase: 0
increment: "0.1"
owner: Britton
source_plan: masterPlan.md
code_paths:
  - src/App.tsx
manual_checks:
  - npm run build
---
```

Keep `code_paths` limited to files actually touched by the increment.
