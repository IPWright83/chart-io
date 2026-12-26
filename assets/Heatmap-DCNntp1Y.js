import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{useMDXComponents as r}from"./index-D-2zTmTn.js";import{M as i,C as s}from"./index-BqjxZ9nt.js";import{Basic as l,Canvas as d,Pivotable as c,WeeklyPattern as a,CorrelationMatrix as h}from"./Heatmap.stories-FRAUN7Bf.js";import"./index-DpTt3J-R.js";import"./iframe-BglNhx_D.js";import"./index-D5nvoAmD.js";import"./index-B77L4dcM.js";import"./index-DrFu-skq.js";import"./index.es-Ctw2dEx5.js";import"./index-CFMwmiIJ.js";import"./gdp_dataset-DV7KFYC9.js";import"./argTypes-DuN6ki1s.js";import"./renderChart-TOtA6P0p.js";import"./react-redux-BpWTAnya.js";import"./test-utils-C-DEfvFY.js";import"./client-CbGTh6y2.js";import"./storybook-DK4mvF6X.js";import"./index-qfLwLNR-.js";import"./index-DcC9Ru9r.js";import"./index-XiVz0ZZZ.js";import"./lodash-DOJiQ2Wu.js";import"./index-BDmzkLxD.js";import"./index-BGCQquiY.js";import"./ContextMenu-B_kaMET0.js";import"./index-DryT-W8R.js";import"./index-qNh5LxrY.js";import"./index-DblQex1T.js";import"./index-BDwKXy10.js";import"./Legend-BVMQ5lnH.js";import"./index-zCiTtDnp.js";import"./index-BmYvQTbQ.js";import"./Circle-Qf3Tu8hN.js";import"./Line-BjKan0E4.js";import"./Square-CZVurtTs.js";import"./index-PWB626bD.js";import"./index-Dd3Z8kkC.js";import"./index-C88yR9zs.js";import"./index-CEIvxqPD.js";import"./Tooltip-B_MaFAYX.js";import"./index-DuojOxm2.js";import"./TooltipItem-DupFlbVo.js";import"./index-DreoyfSA.js";import"./index-JZ6guQkY.js";import"./calculateScale-CFosT0_9.js";import"./index--GYoGPYr.js";import"./XAxis-BHTRLRiU.js";import"./index-Cv7usILb.js";import"./YAxis-BsRlIqTa.js";import"./index-au29IJ04.js";import"./usePivot-DntlFdlN.js";import"./RectsPlot-Ic8i2-gY.js";import"./renderCanvas-TQNhtmDG.js";import"./useTooltip-DhV4ewqv.js";function o(n){const t={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{title:"Charts/Miscellaneous/Heatmap"}),`
`,e.jsx(t.h1,{id:"heatmap-plots",children:"Heatmap Plots"}),`
`,e.jsxs(t.p,{children:["The ",e.jsx(t.code,{children:"<Heatmap>"})," component renders a grid of cells - one per ",e.jsx(t.code,{children:"rows"}),"/",e.jsx(t.code,{children:"columns"}),` combination in the data -
colored by `,e.jsx(t.code,{children:"value"}),` along a sequential (or diverging) scale. It's a self-contained chart - unlike
`,e.jsx(t.code,{children:"<Bar>"}),"/",e.jsx(t.code,{children:"<Column>"})," (which need an ",e.jsx(t.code,{children:"<XYChart>"})," wrapper plus ",e.jsx(t.code,{children:"<XAxis>"}),"/",e.jsx(t.code,{children:"<YAxis>"}),` added explicitly),
`,e.jsx(t.code,{children:"<Heatmap>"})," sets all of that up internally, since it always needs both."]}),`
`,e.jsx(s,{of:l}),`
`,e.jsxs(t.h2,{id:"heatmap-component",children:[e.jsx(t.code,{children:"<Heatmap>"})," Component"]}),`
`,e.jsx(t.h3,{id:"props",children:"Props"}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Prop"}),e.jsx(t.th,{children:"Type"}),e.jsx(t.th,{children:"Default"}),e.jsx(t.th,{children:"Note"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsxs(t.strong,{children:[e.jsx(t.code,{children:"rows"}),"*"]})}),e.jsx(t.td,{children:e.jsx(t.code,{children:"string"})}),e.jsx(t.td,{children:e.jsx(t.code,{children:"null"})}),e.jsx(t.td,{children:"The field used for each cell's row."})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsxs(t.strong,{children:[e.jsx(t.code,{children:"columns"}),"*"]})}),e.jsx(t.td,{children:e.jsx(t.code,{children:"string"})}),e.jsx(t.td,{children:e.jsx(t.code,{children:"null"})}),e.jsx(t.td,{children:"The field used for each cell's column."})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsxs(t.strong,{children:[e.jsx(t.code,{children:"value"}),"*"]})}),e.jsx(t.td,{children:e.jsx(t.code,{children:"string"})}),e.jsx(t.td,{children:e.jsx(t.code,{children:"null"})}),e.jsxs(t.td,{children:["The key of the field containing each cell's value, mapped to a color via ",e.jsx(t.code,{children:"colors"}),"."]})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.code,{children:"colors"})}),e.jsx(t.td,{children:e.jsx(t.code,{children:"string[]"})}),e.jsx(t.td,{children:"Derived from Theme"}),e.jsxs(t.td,{children:["The color range a cell's ",e.jsx(t.code,{children:"value"})," is mapped along - 2 or more colors, interpolated between as equally spaced stops. An odd-length palette (3, 5, ...) is treated as diverging - see below."]})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.code,{children:"cornerRadius"})}),e.jsx(t.td,{children:e.jsx(t.code,{children:"number"})}),e.jsx(t.td,{children:e.jsx(t.code,{children:"0"})}),e.jsx(t.td,{children:"The corner radius, in pixels, to apply to each cell."})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.code,{children:"pivotable"})}),e.jsx(t.td,{children:e.jsx(t.code,{children:"boolean"})}),e.jsx(t.td,{children:e.jsx(t.code,{children:"false"})}),e.jsxs(t.td,{children:[`Lets the user switch between the full grid, a row-stacked-bar-chart and a column-stacked-bar-chart via the "Pivot" action, reachable either from a cell's own left-click menu or the chart's right-click background menu. See `,e.jsx(t.a,{href:"#pivoting-grid-rows-columns",children:"Pivoting"})," below."]})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.code,{children:"interactive"})}),e.jsx(t.td,{children:e.jsx(t.code,{children:"boolean"})}),e.jsx(t.td,{children:e.jsx(t.code,{children:"true"})}),e.jsx(t.td,{children:"Whether the plot should be interactive. Setting this to false will disable tooltips from this plot."})]})]})]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.code,{children:"<Heatmap>"})," also accepts the usual chart-level props - ",e.jsx(t.code,{children:"data"}),", ",e.jsx(t.code,{children:"width"}),", ",e.jsx(t.code,{children:"height"}),", ",e.jsx(t.code,{children:"plotMargin"}),`,
`,e.jsx(t.code,{children:"theme"}),", ",e.jsx(t.code,{children:"animationDuration"}),", ",e.jsx(t.code,{children:"onClick"}),"/",e.jsx(t.code,{children:"onMouseOver"}),"/",e.jsx(t.code,{children:"onMouseOut"}),` and so on - directly, since it's a
self-contained chart, as well as `,e.jsx(t.code,{children:"<XYChart>"}),"-level props like ",e.jsx(t.code,{children:"zoomBrush"}),". Widen ",e.jsx(t.code,{children:"plotMargin.left"}),` to
give the row axis ticks room.`]}),`
`,e.jsxs(t.p,{children:["In the grid layout, the color scale shows as a gradient bar at the bottom of the chart's ",e.jsx(t.code,{children:"<Legend>"}),` -
the same convention a `,e.jsx(t.code,{children:"<ZAxis>"}),`'s size legend uses - rather than a fixed element under the plot, so it
docks/drags along with the rest of the legend. It docks at `,e.jsx(t.code,{children:'"SE"'}),` by default (rather than
`,e.jsx(t.code,{children:"<XYChart>"}),"'s usual ",e.jsx(t.code,{children:'"E"'}),") - pass ",e.jsx(t.code,{children:"legendPosition"})," to dock it elsewhere."]}),`
`,e.jsxs(t.blockquote,{children:[`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Note"}),": Every combination of the fields listed in ",e.jsx(t.code,{children:"rows"}),"/",e.jsx(t.code,{children:"columns"}),` should be unique in the data. If
your data has multiple rows for the same combination, aggregate it first. A `,e.jsx(t.code,{children:"rows"}),"/",e.jsx(t.code,{children:"columns"}),` pair
missing from the data is treated as a value of `,e.jsx(t.code,{children:"0"}),`, rather than leaving a gap - every row/column
combination is always rendered, which is what lets a row/column collapse cleanly into a stacked bar
when pivoted (see below).`]}),`
`]}),`
`,e.jsx(t.h3,{id:"using-canvas",children:"Using Canvas"}),`
`,e.jsxs(t.p,{children:["Like other plots, a ",e.jsx(t.code,{children:"<Heatmap>"})," can be rendered using an HTML Canvas instead of SVG by setting ",e.jsx(t.code,{children:"useCanvas"}),"."]}),`
`,e.jsx(s,{of:d}),`
`,e.jsx(t.h3,{id:"pivoting-grid--rows--columns",children:"Pivoting (Grid / Rows / Columns)"}),`
`,e.jsxs(t.p,{children:["This is the feature this component is built around. Set ",e.jsx(t.code,{children:"pivotable"}),` to let the user switch
between three layouts via the "Pivot" action - either from a cell's own left-click menu, or the
chart's right-click background menu (see `,e.jsx(t.code,{children:"<ContextMenuOverlay>"}),", enabled by default on ",e.jsx(t.code,{children:"<XYChart>"}),`).
Hovering "Pivot" reveals an outer ring with a `,e.jsx(t.strong,{children:"rows"})," and a ",e.jsx(t.strong,{children:"columns"}),` button - click one to switch
straight to that layout. Whichever layout is already showing swaps its button for a cancel (X) that
returns to the grid. All three share the same cells - keyed by
their row/column pair, so switching layouts doesn't recreate anything, it just transitions each cell
to its new position and size:`]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Grid"})," - the full 2D grid, exactly like the basic example above."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Rows"}),` - the column axis collapses into a linear scale: each row's cells stack edge-to-edge in
value order, becoming one horizontal bar per row, sized by that row's total.`]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Columns"}),` - the row axis collapses instead: each column's cells stack into one vertical bar,
sized by that column's total.`]}),`
`]}),`
`,e.jsx(t.p,{children:`Once pivoted, every cell renders in the same flat color (the palette's own "high" stop) instead of
the value-driven gradient - a cell's height/width already encodes its value once it's a bar segment,
so coloring it by value too would just look like an arbitrary per-segment gradient.`}),`
`,e.jsx(s,{of:c}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-jsx",children:`<Heatmap rows="country" columns="sector" value="gdp" pivotable={true} />
`})}),`
`,e.jsxs(t.p,{children:[e.jsx(t.code,{children:"<Heatmap>"})," reads and writes this pivot as chart-level state (alongside the ",e.jsx(t.code,{children:"<ContextMenu>"}),`'s "Pivot"
action), the same way `,e.jsx(t.code,{children:"<Treemap zoomable>"})," and its ",e.jsx(t.code,{children:"<ContextMenu>"}),`'s "Reset zoom" action share zoom
state - so it isn't a plain controlled prop.`]}),`
`,e.jsx(t.p,{children:`Here's the same mechanic on a larger, denser dataset - a full week of hourly readings - for a direct
comparison:`}),`
`,e.jsx(s,{of:a}),`
`,e.jsx(t.h3,{id:"diverging-colors",children:"Diverging colors"}),`
`,e.jsxs(t.p,{children:["Pass an odd number of ",e.jsx(t.code,{children:"colors"})," (3, 5, ...) - a palette with a natural middle stop - and ",e.jsx(t.code,{children:"<Heatmap>"}),`
centers the color scale on `,e.jsx(t.code,{children:"0"}),` instead of the data's own midpoint, so two cells with an equal and
opposite value get equally saturated (but opposite) colors, and a cell of exactly `,e.jsx(t.code,{children:"0"}),` always gets the
middle color. This is the standard treatment for a correlation matrix:`]}),`
`,e.jsx(s,{of:h}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-jsx",children:`<Heatmap
    rows="rowVariable"
    columns="columnVariable"
    value="correlation"
    colors={["#b2182b", "#f7f7f7", "#2166ac"]}
/>
`})}),`
`,e.jsx(t.p,{children:`An even-length palette (the default 2-stop ramp included) is always treated as sequential - the scale
simply spans the data's own lowest to highest value.`})]})}function xe(n={}){const{wrapper:t}={...r(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(o,{...n})}):o(n)}export{xe as default};
//# sourceMappingURL=Heatmap-DCNntp1Y.js.map
