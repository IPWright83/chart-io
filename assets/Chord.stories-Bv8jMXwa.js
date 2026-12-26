import{j as M}from"./jsx-runtime-BjG_zV1W.js";import{q as v}from"./index.es-Ctw2dEx5.js";import{f as n}from"./index-CFMwmiIJ.js";import{t as S}from"./trade_flows_dataset-CSfXkEaQ.js";import{a as T}from"./argTypes-DuN6ki1s.js";import"./renderChart-TOtA6P0p.js";import{a as f}from"./storybook-DK4mvF6X.js";import{C}from"./index-DJk8oxtS.js";import"./react-redux-BpWTAnya.js";import"./index-DpTt3J-R.js";import"./test-utils-C-DEfvFY.js";import"./index-D5nvoAmD.js";import"./client-CbGTh6y2.js";import"./index-XiVz0ZZZ.js";import"./lodash-DOJiQ2Wu.js";import"./index-BDmzkLxD.js";import"./index-BDwKXy10.js";import"./Legend-BVMQ5lnH.js";import"./index-zCiTtDnp.js";import"./index-BmYvQTbQ.js";import"./Circle-Qf3Tu8hN.js";import"./Line-BjKan0E4.js";import"./Square-CZVurtTs.js";import"./index-CEIvxqPD.js";import"./Tooltip-B_MaFAYX.js";import"./index-DuojOxm2.js";import"./TooltipItem-DupFlbVo.js";import"./index-Dd3Z8kkC.js";import"./LabelsPlot-CLvjH70Q.js";import"./renderCanvas-TQNhtmDG.js";import"./useTooltip-DhV4ewqv.js";import"./interpolateArc-BeeJJFCD.js";const{width:y,height:w,margin:e,useCanvas:b,theme:O}=T,nt={title:"Charts/Relational/Chord",component:C,parameters:{docs:{transformSource:t=>(t=t.replace(/data={\[.*?\]}/gs,"data={[ ...dataset ]}"),t=t.replaceAll(/undefined,?/g,""),t=t.replace(/^\s*\n/gm,""),t)},chromatic:{delay:300}},args:{onClick:n(),onMouseOver:n(),onMouseOut:n()},argTypes:{useCanvas:b,width:y,height:w,theme:O,leftMargin:e,rightMargin:e,topMargin:e,bottomMargin:e}},B=S,i=t=>M.jsx(C,{data:t.data??B,plotMargin:{left:t.leftMargin,right:t.rightMargin,top:t.topMargin,bottom:t.bottomMargin},width:t.width,height:t.height,animationDuration:t.animationDuration,theme:t.theme,useCanvas:t.useCanvas,onClick:t.onClick,onMouseOver:t.onMouseOver,onMouseOut:t.onMouseOut,source:t.source,target:t.target,value:t.value,sort:t.sort}),r={name:"Basic Plot",render:i,args:{useCanvas:!1,width:600,height:600,animationDuration:250,theme:v.light,leftMargin:40,rightMargin:40,topMargin:40,bottomMargin:40,source:"from",target:"to",value:"trade",sort:!1},play:f("path.chord-group",{clientX:300,clientY:40})},o={name:"Using Canvas",render:i,args:{...r.args,useCanvas:!0}},a={name:"Sorted by Total Flow",render:i,args:{...r.args,sort:!0},play:f("path.chord-group",{clientX:300,clientY:40})};var s,m,p;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  name: "Basic Plot",
  render: ChordTemplate,
  args: {
    useCanvas: false,
    width: 600,
    height: 600,
    animationDuration: 250,
    theme: themes.light,
    leftMargin: 40,
    rightMargin: 40,
    topMargin: 40,
    bottomMargin: 40,
    source: "from",
    target: "to",
    value: "trade",
    sort: false
  },
  play: createSVGTest("path.chord-group", {
    clientX: 300,
    clientY: 40
  })
}`,...(p=(m=r.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var c,l,d;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: "Using Canvas",
  render: ChordTemplate,
  args: {
    ...Basic.args,
    useCanvas: true
  }
}`,...(d=(l=o.parameters)==null?void 0:l.docs)==null?void 0:d.source}}};var u,h,g;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: "Sorted by Total Flow",
  render: ChordTemplate,
  args: {
    ...Basic.args,
    sort: true
  },
  play: createSVGTest("path.chord-group", {
    clientX: 300,
    clientY: 40
  })
}`,...(g=(h=a.parameters)==null?void 0:h.docs)==null?void 0:g.source}}};const it=["Basic","Canvas","Sorted"];export{r as Basic,o as Canvas,a as Sorted,it as __namedExportsOrder,nt as default};
//# sourceMappingURL=Chord.stories-Bv8jMXwa.js.map
