import{j as a}from"./jsx-runtime-BjG_zV1W.js";import{r as C}from"./index-DpTt3J-R.js";import{s as v}from"./sales_records_dataset-WHK6HSqq.js";import"./index-BUAuFyIg.js";import{X as S}from"./index-DcC9Ru9r.js";import{Y as b}from"./YAxis-BsRlIqTa.js";import{X as O}from"./XAxis-BHTRLRiU.js";import{a as E}from"./Scatters-BiU-zRnf.js";import"./index-Bk0V94ZZ.js";import"./Lines-B4XgK2Dz.js";import"./index.es-Ctw2dEx5.js";import"./react-redux-BpWTAnya.js";import"./index-BDmzkLxD.js";import"./index-Dd3Z8kkC.js";import"./index-CyL410Iy.js";import"./Columns-CXPOzPfs.js";import"./renderCanvas-TQNhtmDG.js";import"./Areas-DQg7eWAt.js";import"./index-Cd1qetIN.js";import"./Bars-CQKbRlaA.js";import"./index-BRjlp36w.js";import"./interpolateArc-BeeJJFCD.js";import"./useTooltip-DhV4ewqv.js";import"./index-DTmXYqfW.js";import"./index-CKkowSeX.js";import"./Radar-CYSfAlxl.js";import"./interpolatePoints-DwMMV_8i.js";import"./index-24vgE2X7.js";import"./index-XiVz0ZZZ.js";import"./lodash-DOJiQ2Wu.js";import"./index-BDwKXy10.js";import"./Legend-BVMQ5lnH.js";import"./index-zCiTtDnp.js";import"./index-BmYvQTbQ.js";import"./Circle-Qf3Tu8hN.js";import"./Line-BjKan0E4.js";import"./Square-CZVurtTs.js";import"./index-CEIvxqPD.js";import"./Tooltip-B_MaFAYX.js";import"./index-DuojOxm2.js";import"./TooltipItem-DupFlbVo.js";import"./index-BMMsfHMD.js";import"./RadialAreas-CKBPm_xB.js";import"./index-FNU6uf6P.js";import"./index-RGo51v2q.js";import"./index-B-mOcigL.js";import"./index-BGCQquiY.js";import"./ContextMenu-B_kaMET0.js";import"./index-D5nvoAmD.js";import"./index-DblQex1T.js";import"./index-PWB626bD.js";import"./LabelsPlot-CLvjH70Q.js";import"./LinksPlot-D0E64N3g.js";import"./NodesPlot-MDzUZaRS.js";import"./index-DwjvuSBB.js";import"./index-DJk8oxtS.js";import"./index-BTQvvwPq.js";import"./index-Bw5er9pu.js";import"./index-au29IJ04.js";import"./calculateScale-CFosT0_9.js";import"./index-wQPFz04L.js";import"./RectsPlot-Ic8i2-gY.js";import"./index-qfLwLNR-.js";import"./index-DreoyfSA.js";import"./index-JZ6guQkY.js";import"./index--GYoGPYr.js";import"./index-Cv7usILb.js";import"./usePivot-DntlFdlN.js";import"./index-qNh5LxrY.js";import"./index-DryT-W8R.js";import"./index-Bes22oxN.js";import"./index-o2D-s92a.js";import"./index-CShwiJ9Y.js";import"./index-BsmLvje6.js";import"./index-DR7L7Ch1.js";import"./JsonChart-D_ZGLRUO.js";import"./index-C88yR9zs.js";const Lr={title:"Exporting"},n=r=>{const i=C.useRef(null);return a.jsxs("div",{children:[a.jsxs(S,{contextMenu:!1,ref:i,plotMargin:{left:r.leftMargin,right:r.rightMargin,top:r.topMargin,bottom:r.bottomMargin},data:v,width:r.width,height:r.height,animationDuration:r.animationDuration,theme:r.theme,useCanvas:r.useCanvas,onClick:r.onClick,onMouseOver:r.onMouseOver,onMouseOut:r.onMouseOut,children:[a.jsx(b,{fields:[r.y,r.y2,r.y3]}),a.jsx(O,{fields:[r.x]}),a.jsx(E,{x:r.x,ys:[r.y,r.y2,r.y3],radius:r.radius})]}),a.jsx("button",{type:"button",onClick:()=>{i.current.exportImage(r.exportName,r.exportFormat,r.exportScale)},children:"Save Image"})]})},t=n.bind({});t.storyName="Exporting SVG charts to a PNG";t.args={useCanvas:!1,exportName:"svgExport",exportFormat:"PNG",exportScale:1,width:800,height:500,animationDuration:0,leftMargin:70,rightMargin:40,topMargin:40,bottomMargin:40,data:v,y:"Total Profit",x:"Units Sold",y2:"Total Revenue",y3:"Total Cost"};const o=n.bind({});o.storyName="Exporting SVG charts to a JPG";o.args={...t.args,exportFormat:"JPG"};const e=n.bind({});e.storyName="Exporting SVG charts with a larger scale";e.args={...t.args,exportScale:5};const s=n.bind({});s.storyName="Exporting Canvas charts to a PNG";s.args={...t.args,exportName:"canvasExport",exportFormat:"PNG",useCanvas:!0};var m,p,g;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`args => {
  const chartRef = useRef(null);
  return <div>
      <XYChart contextMenu={false} ref={chartRef} plotMargin={{
      left: args.leftMargin,
      right: args.rightMargin,
      top: args.topMargin,
      bottom: args.bottomMargin
    }} data={sales_records_dataset} width={args.width} height={args.height} animationDuration={args.animationDuration} theme={args.theme} useCanvas={args.useCanvas} onClick={args.onClick} onMouseOver={args.onMouseOver} onMouseOut={args.onMouseOut}>
        <YAxis fields={[args.y, args.y2, args.y3]} />
        <XAxis fields={[args.x]} />
        <Scatters x={args.x} ys={[args.y, args.y2, args.y3]} radius={args.radius} />
      </XYChart>
      <button type="button" onClick={() => {
      chartRef.current.exportImage(args.exportName, args.exportFormat, args.exportScale);
    }}>
        Save Image
      </button>
    </div>;
}`,...(g=(p=t.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};var u,c,l;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`args => {
  const chartRef = useRef(null);
  return <div>
      <XYChart contextMenu={false} ref={chartRef} plotMargin={{
      left: args.leftMargin,
      right: args.rightMargin,
      top: args.topMargin,
      bottom: args.bottomMargin
    }} data={sales_records_dataset} width={args.width} height={args.height} animationDuration={args.animationDuration} theme={args.theme} useCanvas={args.useCanvas} onClick={args.onClick} onMouseOver={args.onMouseOver} onMouseOut={args.onMouseOut}>
        <YAxis fields={[args.y, args.y2, args.y3]} />
        <XAxis fields={[args.x]} />
        <Scatters x={args.x} ys={[args.y, args.y2, args.y3]} radius={args.radius} />
      </XYChart>
      <button type="button" onClick={() => {
      chartRef.current.exportImage(args.exportName, args.exportFormat, args.exportScale);
    }}>
        Save Image
      </button>
    </div>;
}`,...(l=(c=o.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var x,h,d;e.parameters={...e.parameters,docs:{...(x=e.parameters)==null?void 0:x.docs,source:{originalSource:`args => {
  const chartRef = useRef(null);
  return <div>
      <XYChart contextMenu={false} ref={chartRef} plotMargin={{
      left: args.leftMargin,
      right: args.rightMargin,
      top: args.topMargin,
      bottom: args.bottomMargin
    }} data={sales_records_dataset} width={args.width} height={args.height} animationDuration={args.animationDuration} theme={args.theme} useCanvas={args.useCanvas} onClick={args.onClick} onMouseOver={args.onMouseOver} onMouseOut={args.onMouseOut}>
        <YAxis fields={[args.y, args.y2, args.y3]} />
        <XAxis fields={[args.x]} />
        <Scatters x={args.x} ys={[args.y, args.y2, args.y3]} radius={args.radius} />
      </XYChart>
      <button type="button" onClick={() => {
      chartRef.current.exportImage(args.exportName, args.exportFormat, args.exportScale);
    }}>
        Save Image
      </button>
    </div>;
}`,...(d=(h=e.parameters)==null?void 0:h.docs)==null?void 0:d.source}}};var f,M,y;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`args => {
  const chartRef = useRef(null);
  return <div>
      <XYChart contextMenu={false} ref={chartRef} plotMargin={{
      left: args.leftMargin,
      right: args.rightMargin,
      top: args.topMargin,
      bottom: args.bottomMargin
    }} data={sales_records_dataset} width={args.width} height={args.height} animationDuration={args.animationDuration} theme={args.theme} useCanvas={args.useCanvas} onClick={args.onClick} onMouseOver={args.onMouseOver} onMouseOut={args.onMouseOut}>
        <YAxis fields={[args.y, args.y2, args.y3]} />
        <XAxis fields={[args.x]} />
        <Scatters x={args.x} ys={[args.y, args.y2, args.y3]} radius={args.radius} />
      </XYChart>
      <button type="button" onClick={() => {
      chartRef.current.exportImage(args.exportName, args.exportFormat, args.exportScale);
    }}>
        Save Image
      </button>
    </div>;
}`,...(y=(M=s.parameters)==null?void 0:M.docs)==null?void 0:y.source}}};const Qr=["ExportSVGPNG","ExportSVGJPG","ExportSVGScale","ExportCanvas"];export{s as ExportCanvas,o as ExportSVGJPG,t as ExportSVGPNG,e as ExportSVGScale,Qr as __namedExportsOrder,Lr as default};
//# sourceMappingURL=Export.stories-ClC1Qpdr.js.map
