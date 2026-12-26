import{j as o}from"./jsx-runtime-BjG_zV1W.js";import{q as u}from"./index.es-Ctw2dEx5.js";import{f as p}from"./index-CFMwmiIJ.js";import{s as _}from"./sales_records_dataset-WHK6HSqq.js";import{a as H}from"./argTypes-DuN6ki1s.js";import{w as J,j as V}from"./dataControls-DatG45sm.js";import"./renderChart-TOtA6P0p.js";import{a as C,b as K}from"./storybook-DK4mvF6X.js";import"./index-DreoyfSA.js";import{X as q}from"./index-DcC9Ru9r.js";import{a as d,C as Q}from"./Columns-CXPOzPfs.js";import{l as Z}from"./lodash-DOJiQ2Wu.js";import{Y as W}from"./YAxis-BsRlIqTa.js";import{X as z}from"./XAxis-BHTRLRiU.js";import"./isChromatic-VqprqId_.js";import"./index-DpTt3J-R.js";import"./react-redux-BpWTAnya.js";import"./test-utils-C-DEfvFY.js";import"./index-D5nvoAmD.js";import"./client-CbGTh6y2.js";import"./index-JZ6guQkY.js";import"./index-Dd3Z8kkC.js";import"./index-BDmzkLxD.js";import"./calculateScale-CFosT0_9.js";import"./index--GYoGPYr.js";import"./index-Cv7usILb.js";import"./index-au29IJ04.js";import"./index-XiVz0ZZZ.js";import"./index-BGCQquiY.js";import"./ContextMenu-B_kaMET0.js";import"./index-DryT-W8R.js";import"./index-qNh5LxrY.js";import"./index-DblQex1T.js";import"./index-BDwKXy10.js";import"./Legend-BVMQ5lnH.js";import"./index-zCiTtDnp.js";import"./index-BmYvQTbQ.js";import"./Circle-Qf3Tu8hN.js";import"./Line-BjKan0E4.js";import"./Square-CZVurtTs.js";import"./index-PWB626bD.js";import"./index-C88yR9zs.js";import"./index-CEIvxqPD.js";import"./Tooltip-B_MaFAYX.js";import"./index-DuojOxm2.js";import"./TooltipItem-DupFlbVo.js";import"./renderCanvas-TQNhtmDG.js";const{width:ee,height:te,margin:n,useCanvas:oe,theme:ne,color:re}=H,et={title:"Charts/XYCharts/Column",component:d,parameters:{docs:{transformSource:e=>(e=e.replace(/data={\[.*?\]}/gs,"data={[ ...dataset ]}"),e=e.replaceAll(/undefined,?/g,""),e=e.replace(/^\s*\n/gm,""),e)},chromatic:{delay:300}},args:{onClick:p(),onMouseOver:p(),onMouseOut:p()},argTypes:{useCanvas:oe,width:ee,height:te,theme:ne,color:re,leftMargin:n,rightMargin:n,topMargin:n,bottomMargin:n}},h=Z.uniqBy(_,e=>e["Item Type"]),L=["Units Sold","Unit Price","Unit Cost","Total Revenue","Total Cost","Total Profit"];function ae(e){const $=new Set(e.map(l=>l["Item Type"])),f=_.find(l=>!$.has(l["Item Type"]));if(f)return f;const M=e[Math.floor(Math.random()*e.length)];return V({...M,"Item Type":`${M["Item Type"]} (New)`},L,.3)}const se={initialData:h,randomize:e=>V(e,L,.3),createPoint:ae,minLength:2},g=e=>o.jsxs(q,{contextMenu:!1,data:e.data??h,plotMargin:{left:e.leftMargin,right:e.rightMargin,top:e.topMargin,bottom:e.bottomMargin},width:e.width,height:e.height,animationDuration:e.animationDuration,useCanvas:e.useCanvas,theme:e.theme,onClick:e.onClick,onMouseOver:e.onMouseOver,onMouseOut:e.onMouseOut,children:[o.jsx(W,{fields:[e.y,e.y2,e.y3]}),o.jsx(z,{fields:[e.x],scaleType:"band",showGridlines:!1}),o.jsx(d,{x:e.x,y:e.y,color:e.color}),e.y2&&o.jsx(d,{x:e.x,y:e.y2,color:e.color2})]}),N=J(g,se),y=e=>o.jsxs(q,{contextMenu:!1,data:h,plotMargin:{left:e.leftMargin,right:e.rightMargin,top:e.topMargin,bottom:e.bottomMargin},width:e.width,height:e.height,animationDuration:e.animationDuration,useCanvas:e.useCanvas,theme:e.theme,onClick:e.onClick,onMouseOver:e.onMouseOver,onMouseOut:e.onMouseOut,children:[o.jsx(W,{fields:[e.y,e.y2,e.y3],aggregate:e.stacked}),o.jsx(z,{fields:[e.x],scaleType:"band",showGridlines:!1}),o.jsx(Q,{x:e.x,ys:[e.y,e.y2],grouped:e.grouped,stacked:e.stacked})]}),t={name:"Basic Plot",render:N,args:{useCanvas:!1,width:800,height:500,animationDuration:250,color:"#99C1DC",color2:"#fc998e",leftMargin:70,rightMargin:40,topMargin:40,bottomMargin:40,y:"Unit Price",x:"Item Type"},play:C("rect.column",{clientX:107,clientY:396})},r={name:"Custom Color",render:g,args:{...t.args,color:"orange"}},a={name:"Using Canvas",render:N,args:{...t.args,useCanvas:!0},play:K({clientX:107,clientY:396})},s={name:"Ratio Columns",render:g,args:{...t.args,y2:"Unit Cost",theme:{...u.light,series:{...u.light.series,opacity:1}}}},i={name:"Stacked Columns",render:y,args:{...t.args,y2:"Unit Cost",stacked:!0},play:C("rect.column",{clientX:107,clientY:396})},m={name:"Grouped Columns",render:y,args:{...t.args,y2:"Unit Cost",grouped:!0},play:C("rect.column",{clientX:107,clientY:396})},c={name:"Custom Theme",render:y,args:{...t.args,y2:"Unit Cost",grouped:!0,theme:{...u.dark,background:"#F3F1E5",axis:{stroke:"#969495"},gridlines:{stroke:"#969495"},colors:["#2FC2AF","#433F3E"]}}};var T,x,k;t.parameters={...t.parameters,docs:{...(T=t.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: "Basic Plot",
  render: ColumnTemplateWithControls,
  args: {
    useCanvas: false,
    width: 800,
    height: 500,
    animationDuration: 250,
    color: "#99C1DC",
    color2: "#fc998e",
    leftMargin: 70,
    rightMargin: 40,
    topMargin: 40,
    bottomMargin: 40,
    y: "Unit Price",
    x: "Item Type"
  },
  play: createSVGTest("rect.column", {
    clientX: 107,
    clientY: 396
  })
}`,...(k=(x=t.parameters)==null?void 0:x.docs)==null?void 0:k.source}}};var v,S,U;r.parameters={...r.parameters,docs:{...(v=r.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: "Custom Color",
  render: ColumnTemplate,
  args: {
    ...Basic.args,
    color: "orange"
  }
}`,...(U=(S=r.parameters)==null?void 0:S.docs)==null?void 0:U.source}}};var w,b,j;a.parameters={...a.parameters,docs:{...(w=a.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: "Using Canvas",
  render: ColumnTemplateWithControls,
  args: {
    ...Basic.args,
    useCanvas: true
  },
  play: createCanvasTest({
    clientX: 107,
    clientY: 396
  })
}`,...(j=(b=a.parameters)==null?void 0:b.docs)==null?void 0:j.source}}};var X,F,Y;s.parameters={...s.parameters,docs:{...(X=s.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: "Ratio Columns",
  render: ColumnTemplate,
  args: {
    ...Basic.args,
    y2: "Unit Cost",
    theme: {
      ...themes.light,
      series: {
        ...themes.light.series,
        opacity: 1
      }
    }
  }
}`,...(Y=(F=s.parameters)==null?void 0:F.docs)==null?void 0:Y.source}}};var B,D,O;i.parameters={...i.parameters,docs:{...(B=i.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: "Stacked Columns",
  render: ColumnsTemplate,
  args: {
    ...Basic.args,
    y2: "Unit Cost",
    stacked: true
  },
  play: createSVGTest("rect.column", {
    clientX: 107,
    clientY: 396
  })
}`,...(O=(D=i.parameters)==null?void 0:D.docs)==null?void 0:O.source}}};var G,E,I;m.parameters={...m.parameters,docs:{...(G=m.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: "Grouped Columns",
  render: ColumnsTemplate,
  args: {
    ...Basic.args,
    y2: "Unit Cost",
    grouped: true
  },
  play: createSVGTest("rect.column", {
    clientX: 107,
    clientY: 396
  })
}`,...(I=(E=m.parameters)==null?void 0:E.docs)==null?void 0:I.source}}};var P,R,A;c.parameters={...c.parameters,docs:{...(P=c.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: "Custom Theme",
  render: ColumnsTemplate,
  args: {
    ...Basic.args,
    y2: "Unit Cost",
    grouped: true,
    theme: {
      ...themes.dark,
      background: "#F3F1E5",
      axis: {
        stroke: "#969495"
      },
      gridlines: {
        stroke: "#969495"
      },
      colors: ["#2FC2AF", "#433F3E"]
    }
  }
}`,...(A=(R=c.parameters)==null?void 0:R.docs)==null?void 0:A.source}}};const tt=["Basic","Color","Canvas","Ratio","Stacked","Grouped","CustomTheme"];export{t as Basic,a as Canvas,r as Color,c as CustomTheme,m as Grouped,s as Ratio,i as Stacked,tt as __namedExportsOrder,et as default};
//# sourceMappingURL=Column.stories-DvkvIU2_.js.map
