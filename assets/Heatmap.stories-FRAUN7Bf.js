import{j as N}from"./jsx-runtime-BjG_zV1W.js";import{q as _}from"./index.es-Ctw2dEx5.js";import{f as y,e as i,a as f}from"./index-CFMwmiIJ.js";import{g as j}from"./gdp_dataset-DV7KFYC9.js";import{a as U}from"./argTypes-DuN6ki1s.js";import{w as n}from"./renderChart-TOtA6P0p.js";import{a as b,b as $}from"./storybook-DK4mvF6X.js";import{H as W}from"./index-qfLwLNR-.js";import"./react-redux-BpWTAnya.js";import"./index-DpTt3J-R.js";import"./test-utils-C-DEfvFY.js";import"./index-D5nvoAmD.js";import"./client-CbGTh6y2.js";import"./index-DcC9Ru9r.js";import"./index-XiVz0ZZZ.js";import"./lodash-DOJiQ2Wu.js";import"./index-BDmzkLxD.js";import"./index-BGCQquiY.js";import"./ContextMenu-B_kaMET0.js";import"./index-DryT-W8R.js";import"./index-qNh5LxrY.js";import"./index-DblQex1T.js";import"./index-BDwKXy10.js";import"./Legend-BVMQ5lnH.js";import"./index-zCiTtDnp.js";import"./index-BmYvQTbQ.js";import"./Circle-Qf3Tu8hN.js";import"./Line-BjKan0E4.js";import"./Square-CZVurtTs.js";import"./index-PWB626bD.js";import"./index-Dd3Z8kkC.js";import"./index-C88yR9zs.js";import"./index-CEIvxqPD.js";import"./Tooltip-B_MaFAYX.js";import"./index-DuojOxm2.js";import"./TooltipItem-DupFlbVo.js";import"./index-DreoyfSA.js";import"./index-JZ6guQkY.js";import"./calculateScale-CFosT0_9.js";import"./index--GYoGPYr.js";import"./XAxis-BHTRLRiU.js";import"./index-Cv7usILb.js";import"./YAxis-BsRlIqTa.js";import"./index-au29IJ04.js";import"./usePivot-DntlFdlN.js";import"./RectsPlot-Ic8i2-gY.js";import"./renderCanvas-TQNhtmDG.js";import"./useTooltip-DhV4ewqv.js";const{width:J,height:K,margin:m,useCanvas:Q,theme:Z}=U,at={title:"Charts/Miscellaneous/Heatmap",component:W,parameters:{docs:{transformSource:e=>(e=e.replace(/data={\[.*?\]}/gs,"data={[ ...dataset ]}"),e=e.replaceAll(/undefined,?/g,""),e=e.replace(/^\s*\n/gm,""),e)},chromatic:{delay:300}},args:{onClick:y(),onMouseOver:y(),onMouseOut:y()},argTypes:{useCanvas:Q,width:J,height:K,theme:Z,leftMargin:m,rightMargin:m,topMargin:m,bottomMargin:m}},ee=j,s=e=>N.jsx(W,{data:e.data??ee,plotMargin:{left:e.leftMargin,right:e.rightMargin,top:e.topMargin,bottom:e.bottomMargin},width:e.width,height:e.height,animationDuration:e.animationDuration,theme:e.theme,useCanvas:e.useCanvas,onClick:e.onClick,onMouseOver:e.onMouseOver,onMouseOut:e.onMouseOut,rows:e.rows,columns:e.columns,value:e.value,colors:e.colors,cornerRadius:e.cornerRadius,pivotable:e.pivotable}),o={name:"Basic Plot",render:s,args:{useCanvas:!1,width:800,height:600,animationDuration:250,theme:_.light,leftMargin:130,rightMargin:30,topMargin:20,bottomMargin:80,rows:"country",columns:"sector",value:"gdp",cornerRadius:2},play:b("rect.heatmap-cell",{clientX:400,clientY:300})},p={name:"Using Canvas",render:s,args:{...o.args,useCanvas:!0},play:$({clientX:400,clientY:300})};async function te(){for(let e=0;e<10;e++){const t=document.body.querySelectorAll(".context-menu-item"),a=Array.from(t).find(r=>r.textContent.trim().startsWith("Pivot"));if(a)return a;await n(50)}throw new Error("The 'Pivot' context-menu item never appeared")}async function l(e,t,a=400,r=300){const v=e.querySelector("svg");f.contextMenu(v,{bubbles:!0,clientX:a,clientY:r});const c=await te();f.mouseEnter(c.querySelector(".context-menu-wedge")),f.click(c.querySelector(`.active-segment[data-id='${t}'] path`))}const u={name:"Pivotable (Grid / Rows / Columns)",render:s,args:{...o.args,pivotable:!0},play:async({canvasElement:e})=>{await n(800);const t=()=>Array.from(e.querySelectorAll("rect.heatmap-cell")).map(r=>r.getAttribute("width"));i(new Set(t()).size).toBe(1),await l(e,"pivot-rows"),await n(800),i(new Set(t()).size).toBeGreaterThan(1),i(e.querySelector(".color-legend")).toBeNull(),await l(e,"pivot-columns"),await n(800);const a=Array.from(e.querySelectorAll("rect.heatmap-cell")).map(r=>r.getAttribute("height"));i(new Set(a).size).toBeGreaterThan(1),await l(e,"pivot-grid"),await n(800),i(new Set(t()).size).toBe(1),i(e.querySelector(".color-legend")).not.toBeNull()}},d={name:"Pivoted to Rows",render:s,args:{...o.args,pivotable:!0},play:async({canvasElement:e})=>{await n(800),await l(e,"pivot-rows"),await n(800);const t=Array.from(e.querySelectorAll("rect.heatmap-cell")).map(a=>a.getAttribute("width"));i(new Set(t).size).toBeGreaterThan(1)}},h={name:"Pivoted to Columns",render:s,args:{...o.args,pivotable:!0},play:async({canvasElement:e})=>{await n(800),await l(e,"pivot-columns"),await n(800);const t=Array.from(e.querySelectorAll("rect.heatmap-cell")).map(a=>a.getAttribute("height"));i(new Set(t).size).toBeGreaterThan(1)}},ae=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],re=Array.from({length:24},(e,t)=>t);function oe(e,t){const v=20*Math.exp(-((t-14)**2)/50),c=e>=5?.4:1,I=Math.sin(e*3+t)*2;return Math.max(0,Math.round(v*c+I))}const ne=ae.flatMap((e,t)=>re.map(a=>({day:e,hour:`${String(a).padStart(2,"0")}:00`,level:oe(t,a)}))),g={name:"Weekly Pattern (Day / Hour)",render:s,args:{...o.args,data:ne,rows:"day",columns:"hour",value:"level",colors:["#f7fbff","#08306b"],leftMargin:60,pivotable:!0},play:b("rect.heatmap-cell",{clientX:400,clientY:300})},S=["Price","Volume","Volatility","Sentiment","Momentum","Liquidity"],ie=[[1,.42,-.35,.61,.58,-.12],[.42,1,.55,-.2,.3,.66],[-.35,.55,1,-.48,-.3,.25],[.61,-.2,-.48,1,.72,-.15],[.58,.3,-.3,.72,1,.1],[-.12,.66,.25,-.15,.1,1]],se=S.flatMap((e,t)=>S.map((a,r)=>({rowVariable:e,columnVariable:a,correlation:ie[t][r]}))),w={name:"Correlation Matrix (diverging colors)",render:s,args:{...o.args,data:se,rows:"rowVariable",columns:"columnVariable",value:"correlation",colors:["#b2182b","#f7f7f7","#2166ac"],leftMargin:90,pivotable:!1},play:b("rect.heatmap-cell",{clientX:400,clientY:300})};var M,T,P;o.parameters={...o.parameters,docs:{...(M=o.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: "Basic Plot",
  render: HeatmapTemplate,
  args: {
    useCanvas: false,
    width: 800,
    height: 600,
    animationDuration: 250,
    theme: themes.light,
    leftMargin: 130,
    rightMargin: 30,
    topMargin: 20,
    bottomMargin: 80,
    rows: "country",
    columns: "sector",
    value: "gdp",
    cornerRadius: 2
  },
  play: createSVGTest("rect.heatmap-cell", {
    clientX: 400,
    clientY: 300
  })
}`,...(P=(T=o.parameters)==null?void 0:T.docs)==null?void 0:P.source}}};var A,C,B;p.parameters={...p.parameters,docs:{...(A=p.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: "Using Canvas",
  render: HeatmapTemplate,
  args: {
    ...Basic.args,
    useCanvas: true
  },
  play: createCanvasTest({
    clientX: 400,
    clientY: 300
  })
}`,...(B=(C=p.parameters)==null?void 0:C.docs)==null?void 0:B.source}}};var x,q,E;u.parameters={...u.parameters,docs:{...(x=u.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: "Pivotable (Grid / Rows / Columns)",
  render: HeatmapTemplate,
  args: {
    ...Basic.args,
    pivotable: true
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    await wait(800);
    const widthsFor = () => Array.from(canvasElement.querySelectorAll("rect.heatmap-cell")).map(cell => cell.getAttribute("width"));

    // In the grid every cell shares its column's fixed band width
    expect(new Set(widthsFor()).size).toBe(1);

    // Pivoting to rows collapses the sector (column) axis into a linear scale - each country's
    // cells now stack edge-to-edge, sized by their own share of that country's total GDP
    await selectPivot(canvasElement, "pivot-rows");
    await wait(800);
    expect(new Set(widthsFor()).size).toBeGreaterThan(1);
    expect(canvasElement.querySelector(".color-legend")).toBeNull();

    // Pivoting to columns instead collapses the country (row) axis - each sector's cells stack
    // vertically by height instead
    await selectPivot(canvasElement, "pivot-columns");
    await wait(800);
    const heightsFor = Array.from(canvasElement.querySelectorAll("rect.heatmap-cell")).map(cell => cell.getAttribute("height"));
    expect(new Set(heightsFor).size).toBeGreaterThan(1);

    // Back to the grid, and the legend returns
    await selectPivot(canvasElement, "pivot-grid");
    await wait(800);
    expect(new Set(widthsFor()).size).toBe(1);
    expect(canvasElement.querySelector(".color-legend")).not.toBeNull();
  }
}`,...(E=(q=u.parameters)==null?void 0:q.docs)==null?void 0:E.source}}};var H,k,G;d.parameters={...d.parameters,docs:{...(H=d.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: "Pivoted to Rows",
  render: HeatmapTemplate,
  args: {
    ...Basic.args,
    pivotable: true
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    await wait(800);
    await selectPivot(canvasElement, "pivot-rows");
    await wait(800);
    const widths = Array.from(canvasElement.querySelectorAll("rect.heatmap-cell")).map(cell => cell.getAttribute("width"));
    expect(new Set(widths).size).toBeGreaterThan(1);
  }
}`,...(G=(k=d.parameters)==null?void 0:k.docs)==null?void 0:G.source}}};var R,z,D;h.parameters={...h.parameters,docs:{...(R=h.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: "Pivoted to Columns",
  render: HeatmapTemplate,
  args: {
    ...Basic.args,
    pivotable: true
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    await wait(800);
    await selectPivot(canvasElement, "pivot-columns");
    await wait(800);
    const heights = Array.from(canvasElement.querySelectorAll("rect.heatmap-cell")).map(cell => cell.getAttribute("height"));
    expect(new Set(heights).size).toBeGreaterThan(1);
  }
}`,...(D=(z=h.parameters)==null?void 0:z.docs)==null?void 0:D.source}}};var V,F,O;g.parameters={...g.parameters,docs:{...(V=g.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: "Weekly Pattern (Day / Hour)",
  render: HeatmapTemplate,
  args: {
    ...Basic.args,
    data: weeklyPatternData,
    rows: "day",
    columns: "hour",
    value: "level",
    colors: ["#f7fbff", "#08306b"],
    leftMargin: 60,
    pivotable: true
  },
  play: createSVGTest("rect.heatmap-cell", {
    clientX: 400,
    clientY: 300
  })
}`,...(O=(F=g.parameters)==null?void 0:F.docs)==null?void 0:O.source}}};var Y,X,L;w.parameters={...w.parameters,docs:{...(Y=w.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  name: "Correlation Matrix (diverging colors)",
  render: HeatmapTemplate,
  args: {
    ...Basic.args,
    data: correlationData,
    rows: "rowVariable",
    columns: "columnVariable",
    value: "correlation",
    colors: ["#b2182b", "#f7f7f7", "#2166ac"],
    leftMargin: 90,
    pivotable: false
  },
  play: createSVGTest("rect.heatmap-cell", {
    clientX: 400,
    clientY: 300
  })
}`,...(L=(X=w.parameters)==null?void 0:X.docs)==null?void 0:L.source}}};const rt=["Basic","Canvas","Pivotable","PivotedToRows","PivotedToColumns","WeeklyPattern","CorrelationMatrix"];export{o as Basic,p as Canvas,w as CorrelationMatrix,u as Pivotable,h as PivotedToColumns,d as PivotedToRows,g as WeeklyPattern,rt as __namedExportsOrder,at as default};
//# sourceMappingURL=Heatmap.stories-FRAUN7Bf.js.map
