import{j as S}from"./jsx-runtime-BjG_zV1W.js";import{q as T}from"./index.es-Ctw2dEx5.js";import{f as o}from"./index-CFMwmiIJ.js";import{g as w}from"./gdp_dataset-DV7KFYC9.js";import{a as b}from"./argTypes-DuN6ki1s.js";import{w as D,j as s}from"./dataControls-DatG45sm.js";import"./renderChart-TOtA6P0p.js";import{a as M,b as O}from"./storybook-DK4mvF6X.js";import{S as C}from"./index-wQPFz04L.js";import"./isChromatic-VqprqId_.js";import"./index-DpTt3J-R.js";import"./react-redux-BpWTAnya.js";import"./test-utils-C-DEfvFY.js";import"./index-D5nvoAmD.js";import"./client-CbGTh6y2.js";import"./index-XiVz0ZZZ.js";import"./lodash-DOJiQ2Wu.js";import"./index-BDmzkLxD.js";import"./index-BDwKXy10.js";import"./Legend-BVMQ5lnH.js";import"./index-zCiTtDnp.js";import"./index-BmYvQTbQ.js";import"./Circle-Qf3Tu8hN.js";import"./Line-BjKan0E4.js";import"./Square-CZVurtTs.js";import"./index-CEIvxqPD.js";import"./Tooltip-B_MaFAYX.js";import"./index-DuojOxm2.js";import"./TooltipItem-DupFlbVo.js";import"./index-Dd3Z8kkC.js";import"./LabelsPlot-CLvjH70Q.js";import"./renderCanvas-TQNhtmDG.js";import"./LinksPlot-D0E64N3g.js";import"./RectsPlot-Ic8i2-gY.js";import"./useTooltip-DhV4ewqv.js";const{width:B,height:X,margin:n,useCanvas:Y,theme:j}=b,de={title:"Charts/Flow/Sankey",component:C,parameters:{docs:{transformSource:e=>(e=e.replace(/data={\[.*?\]}/gs,"data={[ ...dataset ]}"),e=e.replaceAll(/undefined,?/g,""),e=e.replace(/^\s*\n/gm,""),e)},chromatic:{delay:300}},args:{onClick:o(),onMouseOver:o(),onMouseOut:o()},argTypes:{useCanvas:Y,width:B,height:X,theme:j,leftMargin:n,rightMargin:n,topMargin:n,bottomMargin:n}},f=w,x={initialData:f,randomize:e=>s(e,["gdp"],.3),createPoint:e=>{const i=e[Math.floor(Math.random()*e.length)];return s({...i,country:`${i.country} (New)`},["gdp"],.3)},minLength:6},v=e=>S.jsx(C,{data:e.data??f,plotMargin:{left:e.leftMargin,right:e.rightMargin,top:e.topMargin,bottom:e.bottomMargin},width:e.width,height:e.height,animationDuration:e.animationDuration,theme:e.theme,useCanvas:e.useCanvas,onClick:e.onClick,onMouseOver:e.onMouseOver,onMouseOut:e.onMouseOut,categories:e.categories,value:e.value}),k=D(v,x),t={name:"Basic Plot",render:k,args:{useCanvas:!1,width:800,height:500,animationDuration:250,theme:T.light,leftMargin:40,rightMargin:40,topMargin:40,bottomMargin:40,categories:["continent","sector"],value:"gdp"},play:M("rect.sankey-node",{clientX:150,clientY:150})},a={name:"Using Canvas",render:k,args:{...t.args,useCanvas:!0},play:O({clientX:150,clientY:150})},r={name:"3-column Sankey",render:v,args:{...t.args,categories:["continent","country","sector"]},play:M("rect.sankey-node",{clientX:150,clientY:150})};var m,c,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: "Basic Plot",
  render: SankeyTemplateWithControls,
  args: {
    useCanvas: false,
    width: 800,
    height: 500,
    animationDuration: 250,
    theme: themes.light,
    leftMargin: 40,
    rightMargin: 40,
    topMargin: 40,
    bottomMargin: 40,
    categories: ["continent", "sector"],
    value: "gdp"
  },
  play: createSVGTest("rect.sankey-node", {
    clientX: 150,
    clientY: 150
  })
}`,...(p=(c=t.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var l,g,u;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: "Using Canvas",
  render: SankeyTemplateWithControls,
  args: {
    ...Basic.args,
    useCanvas: true
  },
  play: createCanvasTest({
    clientX: 150,
    clientY: 150
  })
}`,...(u=(g=a.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};var d,h,y;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: "3-column Sankey",
  render: SankeyTemplate,
  args: {
    ...Basic.args,
    categories: ["continent", "country", "sector"]
  },
  play: createSVGTest("rect.sankey-node", {
    clientX: 150,
    clientY: 150
  })
}`,...(y=(h=r.parameters)==null?void 0:h.docs)==null?void 0:y.source}}};const he=["Basic","Canvas","ThreeColumn"];export{t as Basic,a as Canvas,r as ThreeColumn,he as __namedExportsOrder,de as default};
//# sourceMappingURL=Sankey.stories-K9PG6s5o.js.map
