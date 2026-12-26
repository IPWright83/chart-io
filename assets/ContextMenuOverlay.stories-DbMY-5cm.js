import{j as t}from"./jsx-runtime-BjG_zV1W.js";import{q as d,o as $,R as w,_ as Q}from"./index.es-Ctw2dEx5.js";import{a as i}from"./index-CFMwmiIJ.js";import{r as z}from"./index-DpTt3J-R.js";import{a as U,u as v}from"./react-redux-BpWTAnya.js";import{w as l}from"./renderChart-TOtA6P0p.js";import"./index-DreoyfSA.js";import"./index-Cd1qetIN.js";import{u as J}from"./usePivot-DntlFdlN.js";import{X as y}from"./index-DcC9Ru9r.js";import{C as Z}from"./ContextMenu-B_kaMET0.js";import{C as ee}from"./index-BGCQquiY.js";import{Y as g}from"./YAxis-BsRlIqTa.js";import{X as x}from"./XAxis-BHTRLRiU.js";import{B as f}from"./Bars-CQKbRlaA.js";import"./test-utils-C-DEfvFY.js";import"./index-D5nvoAmD.js";import"./client-CbGTh6y2.js";import"./index-JZ6guQkY.js";import"./index-Dd3Z8kkC.js";import"./index-BDmzkLxD.js";import"./calculateScale-CFosT0_9.js";import"./index--GYoGPYr.js";import"./index-Cv7usILb.js";import"./index-au29IJ04.js";import"./index-XiVz0ZZZ.js";import"./lodash-DOJiQ2Wu.js";import"./index-DryT-W8R.js";import"./index-qNh5LxrY.js";import"./index-DblQex1T.js";import"./index-BDwKXy10.js";import"./Legend-BVMQ5lnH.js";import"./index-zCiTtDnp.js";import"./index-BmYvQTbQ.js";import"./Circle-Qf3Tu8hN.js";import"./Line-BjKan0E4.js";import"./Square-CZVurtTs.js";import"./index-PWB626bD.js";import"./index-C88yR9zs.js";import"./index-CEIvxqPD.js";import"./Tooltip-B_MaFAYX.js";import"./index-DuojOxm2.js";import"./TooltipItem-DupFlbVo.js";import"./renderCanvas-TQNhtmDG.js";const Je={title:"Components/ContextMenuOverlay",component:ee,parameters:{chromatic:{delay:300}}},b=[{category:"Fruit",value:42},{category:"Vegetables",value:68},{category:"Grains",value:35},{category:"Dairy",value:51}],m={name:"Right-Click the Background",render:()=>t.jsxs(y,{data:b,width:500,height:350,theme:d.light,children:[t.jsx(g,{fields:["category"],scaleType:"band",showGridlines:!1}),t.jsx(x,{fields:["value"]}),t.jsx(f,{x:"value",y:"category",color:"#99C1DC"})]}),play:async({canvasElement:e})=>{await l(300);const n=e.querySelector("svg");i.contextMenu(n,{bubbles:!0,clientX:300,clientY:150})}};function te(){const e=U(),n=v(o=>o),r=v(o=>w.contextMenu.isOpen(o)),a=v(o=>w.contextMenu.position(o)),s=v(o=>w.contextMenu.context(o)),C=()=>e($.closeContextMenu());return t.jsx(Z,{x:(a==null?void 0:a.x)??0,y:(a==null?void 0:a.y)??0,open:r,items:Q(n),colors:d.light.menu,onSelect:o=>{o.onSelect(e,s),C()},onClose:C})}function K(){return J(!0),null}function ne(){const e=z.useRef(),n=(r,a,s)=>{e.current&&e.current.dispatch($.openContextMenu({x:s.clientX,y:s.clientY,context:{type:"datum",datum:r}}))};return t.jsxs(y,{data:b,width:500,height:350,theme:d.light,contextMenu:!1,onClick:n,onStoreCreated:r=>{e.current=r},children:[t.jsx(g,{fields:["category"],scaleType:"band",showGridlines:!1}),t.jsx(x,{fields:["value"]}),t.jsx(f,{x:"value",y:"category",color:"#fc998e"}),t.jsx(te,{}),t.jsx(K,{})]})}const h={name:"Click a Bar",render:()=>t.jsx(ne,{}),play:async({canvasElement:e})=>{await l(300);const n=e.querySelector("rect.bar");i.click(n,{bubbles:!0,clientX:300,clientY:150})}},c={name:"Pivot Action",render:()=>t.jsxs(y,{data:b,width:500,height:350,theme:d.light,children:[t.jsx(g,{fields:["category"],scaleType:"band",showGridlines:!1}),t.jsx(x,{fields:["value"]}),t.jsx(f,{x:"value",y:"category",color:"#99C1DC"}),t.jsx(K,{})]}),play:async({canvasElement:e})=>{await l(300);const n=e.querySelector("svg");i.contextMenu(n,{bubbles:!0,clientX:300,clientY:150})}};async function N(e){for(let n=0;n<10;n++){const a=Array.from(document.body.querySelectorAll(".context-menu-item")).find(s=>s.textContent.trim().startsWith(e));if(a)return a;await l(50)}throw new Error(`The '${e}' context-menu item never appeared`)}const u={name:"Pivot Action (Hovered)",render:c.render,play:async({canvasElement:e})=>{await l(300);const n=e.querySelector("svg");i.contextMenu(n,{bubbles:!0,clientX:300,clientY:150});const r=await N("Pivot");i.mouseEnter(r.querySelector("path"))}};function re(){const{pivotTo:e}=J(!0);return z.useEffect(()=>{e("y")},[e]),null}const p={name:"Pivot Action (Cancel)",render:()=>t.jsxs(y,{data:b,width:500,height:350,theme:d.light,children:[t.jsx(g,{fields:["category"],scaleType:"band",showGridlines:!1}),t.jsx(x,{fields:["value"]}),t.jsx(f,{x:"value",y:"category",color:"#99C1DC"}),t.jsx(re,{})]}),play:async({canvasElement:e})=>{await l(300);const n=e.querySelector("svg");i.contextMenu(n,{bubbles:!0,clientX:300,clientY:150});const r=await N("Pivot");i.mouseEnter(r.querySelector("path"))}};var E,P,A,S,M;m.parameters={...m.parameters,docs:{...(E=m.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: "Right-Click the Background",
  render: () => <XYChart data={data} width={500} height={350} theme={themes.light}>
            <YAxis fields={["category"]} scaleType="band" showGridlines={false} />
            <XAxis fields={["value"]} />
            <Bar x="value" y="category" color="#99C1DC" />
        </XYChart>,
  play: async ({
    canvasElement
  }) => {
    await wait(300);
    const svg = canvasElement.querySelector("svg");
    fireEvent.contextMenu(svg, {
      bubbles: true,
      clientX: 300,
      clientY: 150
    });
  }
}`,...(A=(P=m.parameters)==null?void 0:P.docs)==null?void 0:A.source},description:{story:"`<XYChart>`/`<RadialChart>` enable `<ContextMenuOverlay>` by default (see their `contextMenu`\nprop) - no need to add it explicitly",...(M=(S=m.parameters)==null?void 0:S.docs)==null?void 0:M.description}}};var X,j,Y;h.parameters={...h.parameters,docs:{...(X=h.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: "Click a Bar",
  render: () => <DatumMenuDemo />,
  play: async ({
    canvasElement
  }) => {
    await wait(300);
    const bar = canvasElement.querySelector("rect.bar");
    fireEvent.click(bar, {
      bubbles: true,
      clientX: 300,
      clientY: 150
    });
  }
}`,...(Y=(j=h.parameters)==null?void 0:j.docs)==null?void 0:Y.source}}};var q,D,k,T,B;c.parameters={...c.parameters,docs:{...(q=c.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: "Pivot Action",
  render: () => <XYChart data={data} width={500} height={350} theme={themes.light}>
            <YAxis fields={["category"]} scaleType="band" showGridlines={false} />
            <XAxis fields={["value"]} />
            <Bar x="value" y="category" color="#99C1DC" />
            <EnablePivotable />
        </XYChart>,
  play: async ({
    canvasElement
  }) => {
    await wait(300);
    const svg = canvasElement.querySelector("svg");
    fireEvent.contextMenu(svg, {
      bubbles: true,
      clientX: 300,
      clientY: 150
    });
  }
}`,...(k=(D=c.parameters)==null?void 0:D.docs)==null?void 0:k.source},description:{story:"The \"Pivot\" action (see `createPivotAction`) is enabled purely by a chart's `pivotable` flag - it\ndoesn't need an actual `<Heatmap>` to demonstrate, just any pivotable chart. Tested here in\nisolation (leaving the menu open, rather than selecting anything) so its icon/label are easy to\nreview on their own, without needing to right-click a full Heatmap first",...(B=(T=c.parameters)==null?void 0:T.docs)==null?void 0:B.description}}};var I,O,G,H,R;u.parameters={...u.parameters,docs:{...(I=u.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: "Pivot Action (Hovered)",
  render: PivotAction.render,
  play: async ({
    canvasElement
  }) => {
    await wait(300);
    const svg = canvasElement.querySelector("svg");
    fireEvent.contextMenu(svg, {
      bubbles: true,
      clientX: 300,
      clientY: 150
    });
    const pivotItem = await findMenuItem("Pivot");
    fireEvent.mouseEnter(pivotItem.querySelector("path"));
  }
}`,...(G=(O=u.parameters)==null?void 0:O.docs)==null?void 0:G.source},description:{story:'The same menu as `PivotAction`, but with the "Pivot" segment left hovered - its two `activeSegments`\nreveal as an outer ring band on hover (see `IContextMenuItem`), so this is the easiest way to\nreview the hovered state without a human actually having to hold the mouse over it',...(R=(H=u.parameters)==null?void 0:H.docs)==null?void 0:R.description}}};var _,L,F,V,W;p.parameters={...p.parameters,docs:{...(_=p.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: "Pivot Action (Cancel)",
  render: () => <XYChart data={data} width={500} height={350} theme={themes.light}>
            <YAxis fields={["category"]} scaleType="band" showGridlines={false} />
            <XAxis fields={["value"]} />
            <Bar x="value" y="category" color="#99C1DC" />
            <EnablePivotedState />
        </XYChart>,
  play: async ({
    canvasElement
  }) => {
    await wait(300);
    const svg = canvasElement.querySelector("svg");
    fireEvent.contextMenu(svg, {
      bubbles: true,
      clientX: 300,
      clientY: 150
    });
    const pivotItem = await findMenuItem("Pivot");
    fireEvent.mouseEnter(pivotItem.querySelector("path"));
  }
}`,...(F=(L=p.parameters)==null?void 0:L.docs)==null?void 0:F.source},description:{story:'The same menu as `PivotAction`, but pre-pivoted to "y" (columns) rather than left at the grid.\nLeft hovered (like `PivotActionHovered`) so its `activeSegments` are visible - the "columns"\nsegment swaps to a cancel (X) icon in this state, since selecting it returns the chart to its\nfull grid rather than re-selecting the layout already showing',...(W=(V=p.parameters)==null?void 0:V.docs)==null?void 0:W.description}}};const Ke=["OnChartBackground","OnADataPoint","PivotAction","PivotActionHovered","PivotActionCancel"];export{h as OnADataPoint,m as OnChartBackground,c as PivotAction,p as PivotActionCancel,u as PivotActionHovered,Ke as __namedExportsOrder,Je as default};
//# sourceMappingURL=ContextMenuOverlay.stories-DbMY-5cm.js.map
