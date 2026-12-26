import{j as i}from"./jsx-runtime-BjG_zV1W.js";import{q as m}from"./index.es-Ctw2dEx5.js";import{l as b}from"./lodash-DOJiQ2Wu.js";import{s as X}from"./sales_records_dataset-WHK6HSqq.js";import"./index-BUAuFyIg.js";import{X as Y}from"./index-DcC9Ru9r.js";import{Y as A}from"./YAxis-BsRlIqTa.js";import{X as w}from"./XAxis-BHTRLRiU.js";import{C as M}from"./Columns-CXPOzPfs.js";import"./index-DpTt3J-R.js";import"./index-Bk0V94ZZ.js";import"./Lines-B4XgK2Dz.js";import"./Scatters-BiU-zRnf.js";import"./react-redux-BpWTAnya.js";import"./index-BDmzkLxD.js";import"./index-Dd3Z8kkC.js";import"./renderCanvas-TQNhtmDG.js";import"./index-CyL410Iy.js";import"./Areas-DQg7eWAt.js";import"./index-Cd1qetIN.js";import"./Bars-CQKbRlaA.js";import"./index-BRjlp36w.js";import"./interpolateArc-BeeJJFCD.js";import"./useTooltip-DhV4ewqv.js";import"./index-DTmXYqfW.js";import"./index-CKkowSeX.js";import"./Radar-CYSfAlxl.js";import"./interpolatePoints-DwMMV_8i.js";import"./index-24vgE2X7.js";import"./index-XiVz0ZZZ.js";import"./index-BDwKXy10.js";import"./Legend-BVMQ5lnH.js";import"./index-zCiTtDnp.js";import"./index-BmYvQTbQ.js";import"./Circle-Qf3Tu8hN.js";import"./Line-BjKan0E4.js";import"./Square-CZVurtTs.js";import"./index-CEIvxqPD.js";import"./Tooltip-B_MaFAYX.js";import"./index-DuojOxm2.js";import"./TooltipItem-DupFlbVo.js";import"./index-BMMsfHMD.js";import"./RadialAreas-CKBPm_xB.js";import"./index-FNU6uf6P.js";import"./index-RGo51v2q.js";import"./index-B-mOcigL.js";import"./index-BGCQquiY.js";import"./ContextMenu-B_kaMET0.js";import"./index-D5nvoAmD.js";import"./index-DblQex1T.js";import"./index-PWB626bD.js";import"./LabelsPlot-CLvjH70Q.js";import"./LinksPlot-D0E64N3g.js";import"./NodesPlot-MDzUZaRS.js";import"./index-DwjvuSBB.js";import"./index-DJk8oxtS.js";import"./index-BTQvvwPq.js";import"./index-Bw5er9pu.js";import"./index-au29IJ04.js";import"./calculateScale-CFosT0_9.js";import"./index-wQPFz04L.js";import"./RectsPlot-Ic8i2-gY.js";import"./index-qfLwLNR-.js";import"./index-DreoyfSA.js";import"./index-JZ6guQkY.js";import"./index--GYoGPYr.js";import"./index-Cv7usILb.js";import"./usePivot-DntlFdlN.js";import"./index-qNh5LxrY.js";import"./index-DryT-W8R.js";import"./index-Bes22oxN.js";import"./index-o2D-s92a.js";import"./index-CShwiJ9Y.js";import"./index-BsmLvje6.js";import"./index-DR7L7Ch1.js";import"./JsonChart-D_ZGLRUO.js";import"./index-C88yR9zs.js";const $t={title:"Theming",parameters:{docs:{transformSource:t=>(t=t.replace(/data={\[.*?\]}/gs,"data={[ ...dataset ]}"),t=t.replaceAll(/undefined,?/g,""),t=t.replace(/^\s*\n/gm,""),t)},chromatic:{delay:300}}},U=b.uniqBy(X,t=>t["Item Type"]),a=t=>{const n="Item Type",p="Unit Price",d="Unit Cost";return i.jsxs(Y,{contextMenu:!1,data:U,plotMargin:{left:30,right:10,top:10,bottom:30},width:800,height:500,theme:t.theme,children:[i.jsx(A,{fields:[p,d]}),i.jsx(w,{fields:[n],scaleType:"band",showGridlines:!1}),i.jsx(M,{x:n,ys:[p,d],grouped:!0})]})},r=a.bind({});r.storyName="Light (Default)";r.args={theme:m.light};const e=a.bind({});e.storyName="Dark";e.args={theme:m.dark};const o=a.bind({});o.storyName="Theme 1";o.args={theme:{...m.dark,background:"#F3F1E5",axis:{stroke:"#969495"},gridlines:{stroke:"#969495"},series:{colors:["#2FC2AF","#433F3E"]}}};const s=a.bind({});s.storyName="Theme 2";s.args={theme:{...m.dark,background:"#000000",axis:{stroke:"#FFFFFF",strokeOpacity:1,strokeWidth:2},droplines:{strokeWidth:5,strokeDasharray:8},gridlines:{stroke:"#FFFFFF",strokeOpacity:.2,strokeWidth:3},series:{opacity:.7,selectedOpacity:1,colors:["#682B8F","#FF8B35"]}}};var c,h,l;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`args => {
  const x = "Item Type";
  const y = "Unit Price";
  const y2 = "Unit Cost";
  return <XYChart contextMenu={false} data={data} plotMargin={{
    left: 30,
    right: 10,
    top: 10,
    bottom: 30
  }} width={800} height={500} theme={args.theme}>
      <YAxis fields={[y, y2]} />
      <XAxis fields={[x]} scaleType="band" showGridlines={false} />
      <Columns x={x} ys={[y, y2]} grouped={true} />
    </XYChart>;
}`,...(l=(h=r.parameters)==null?void 0:h.docs)==null?void 0:l.source}}};var y,g,u;e.parameters={...e.parameters,docs:{...(y=e.parameters)==null?void 0:y.docs,source:{originalSource:`args => {
  const x = "Item Type";
  const y = "Unit Price";
  const y2 = "Unit Cost";
  return <XYChart contextMenu={false} data={data} plotMargin={{
    left: 30,
    right: 10,
    top: 10,
    bottom: 30
  }} width={800} height={500} theme={args.theme}>
      <YAxis fields={[y, y2]} />
      <XAxis fields={[x]} scaleType="band" showGridlines={false} />
      <Columns x={x} ys={[y, y2]} grouped={true} />
    </XYChart>;
}`,...(u=(g=e.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};var x,f,T;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`args => {
  const x = "Item Type";
  const y = "Unit Price";
  const y2 = "Unit Cost";
  return <XYChart contextMenu={false} data={data} plotMargin={{
    left: 30,
    right: 10,
    top: 10,
    bottom: 30
  }} width={800} height={500} theme={args.theme}>
      <YAxis fields={[y, y2]} />
      <XAxis fields={[x]} scaleType="band" showGridlines={false} />
      <Columns x={x} ys={[y, y2]} grouped={true} />
    </XYChart>;
}`,...(T=(f=o.parameters)==null?void 0:f.docs)==null?void 0:T.source}}};var C,F,k;s.parameters={...s.parameters,docs:{...(C=s.parameters)==null?void 0:C.docs,source:{originalSource:`args => {
  const x = "Item Type";
  const y = "Unit Price";
  const y2 = "Unit Cost";
  return <XYChart contextMenu={false} data={data} plotMargin={{
    left: 30,
    right: 10,
    top: 10,
    bottom: 30
  }} width={800} height={500} theme={args.theme}>
      <YAxis fields={[y, y2]} />
      <XAxis fields={[x]} scaleType="band" showGridlines={false} />
      <Columns x={x} ys={[y, y2]} grouped={true} />
    </XYChart>;
}`,...(k=(F=s.parameters)==null?void 0:F.docs)==null?void 0:k.source}}};const tr=["LightTheme","DarkTheme","Theme1","Theme2"];export{e as DarkTheme,r as LightTheme,o as Theme1,s as Theme2,tr as __namedExportsOrder,$t as default};
//# sourceMappingURL=Theme.stories-DwXpb9jd.js.map
