---
"@chart-io/core": patch
"@chart-io/react": minor
---

Every public component now has complete types & JSDoc for its props, so that editors can autocomplete them:

-   `<XYChart>`, `<Chart>`, `<RadialChart>` and every plot built upon them (e.g. `<Sankey>`, `<Treemap>`) were previously published as `any`
-   `position` on `<XAxis>` & `<YAxis>` only accepts valid positions, rather than any string
-   `ticks` on the axes accepts a number or a time interval (e.g. `d3.timeMonth.every(1)`), rather than just an array
-   `yStart`/`yStop` on `<HorizontalBand>` and `xStart`/`xStop` on `<VerticalBand>` are now optional

As the props are now typed, TypeScript may report errors for incorrect props which were previously ignored
