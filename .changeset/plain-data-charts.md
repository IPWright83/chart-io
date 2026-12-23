---
"@chart-io/core": minor
"@chart-io/react": minor
---

Add `<ChartFromSpec>`, which renders an XY chart that's described by plain JSON rather than JSX. The spec is validated before it's rendered, with the path of any problems reported as an `E011` error. A JSON Schema for the spec is published as `@chart-io/core/dist/chart-spec.schema.json`
