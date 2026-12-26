import{j as $}from"./jsx-runtime-BjG_zV1W.js";import{q as f}from"./index.es-Ctw2dEx5.js";import{f as y,b as C,a as s}from"./index-CFMwmiIJ.js";import{n as z}from"./nutrients_dataset-BDPZSjLv.js";import{a as J}from"./argTypes-DuN6ki1s.js";import{w as b}from"./renderChart-TOtA6P0p.js";import{P as N}from"./index-Bw5er9pu.js";import"./react-redux-BpWTAnya.js";import"./index-DpTt3J-R.js";import"./test-utils-C-DEfvFY.js";import"./index-D5nvoAmD.js";import"./client-CbGTh6y2.js";import"./index-XiVz0ZZZ.js";import"./lodash-DOJiQ2Wu.js";import"./index-BDmzkLxD.js";import"./index-BGCQquiY.js";import"./ContextMenu-B_kaMET0.js";import"./index-BDwKXy10.js";import"./Legend-BVMQ5lnH.js";import"./index-zCiTtDnp.js";import"./index-BmYvQTbQ.js";import"./Circle-Qf3Tu8hN.js";import"./Line-BjKan0E4.js";import"./Square-CZVurtTs.js";import"./index-CEIvxqPD.js";import"./Tooltip-B_MaFAYX.js";import"./index-DuojOxm2.js";import"./TooltipItem-DupFlbVo.js";import"./index-au29IJ04.js";import"./calculateScale-CFosT0_9.js";import"./index-Dd3Z8kkC.js";import"./interpolatePoints-DwMMV_8i.js";import"./renderCanvas-TQNhtmDG.js";import"./useTooltip-DhV4ewqv.js";const{width:K,height:Q,margin:u,useCanvas:Z,theme:ee}=J,Ue={title:"Charts/Multivariate/ParallelCoordinates",component:N,parameters:{docs:{transformSource:e=>(e=e.replace(/data={\[.*?\]}/gs,"data={[ ...dataset ]}"),e=e.replaceAll(/undefined,?/g,""),e=e.replace(/^\s*\n/gm,""),e)},chromatic:{delay:300}},args:{onClick:y(),onMouseOver:y(),onMouseOut:y()},argTypes:{useCanvas:Z,width:K,height:Q,theme:ee,leftMargin:u,rightMargin:u,topMargin:u,bottomMargin:u}},te=z,ne=["calories","protein","fat","carbs","fiber"],M=["Fruit","Vegetable","Meat","Fish","Dairy","Grain"];function re(e){return Array.from({length:e},(a,t)=>{const n=M[t%M.length],r=t/e;return{food:`Item ${t}`,group:n,calories:Math.round(150+120*Math.sin(r*12.1)+40*Math.sin(r*47.3+t)),protein:Math.max(0,Math.round((10+9*Math.sin(r*8.7+1))*10)/10),fat:Math.max(0,Math.round((8+7*Math.sin(r*15.3+2))*10)/10),carbs:Math.max(0,Math.round((20+18*Math.sin(r*6.2+3))*10)/10),fiber:Math.max(0,Math.round((3+2.5*Math.sin(r*21.4+4))*10)/10)}})}const ae=re(1e4),oe={...f.light,series:{...f.light.series,opacity:.05}},c=e=>$.jsx(N,{data:e.data??te,plotMargin:{left:e.leftMargin,right:e.rightMargin,top:e.topMargin,bottom:e.bottomMargin},width:e.width,height:e.height,animationDuration:e.animationDuration,theme:e.theme,useCanvas:e.useCanvas,onClick:e.onClick,onMouseOver:e.onMouseOver,onMouseOut:e.onMouseOut,dimensions:e.dimensions,name:e.name,color:e.color,showInLegend:e.showInLegend,brushable:e.brushable}),o={name:"Basic Plot",render:c,args:{useCanvas:!1,width:700,height:500,animationDuration:250,theme:f.light,leftMargin:40,rightMargin:40,topMargin:40,bottomMargin:40,dimensions:ne,name:"food"}},m={name:"Using Canvas",render:c,args:{...o.args,useCanvas:!0}},d={name:"Colored by Category",render:c,args:{...o.args,color:"group",showInLegend:!0}},h={name:"Without Brushing",render:c,args:{...o.args,brushable:!1}},p={name:"With a Brush Filter Applied",render:c,args:{...o.args},play:async({canvasElement:e})=>{const a=await C(()=>{const l=e.querySelector(".parallel-coordinates-axis-brush .overlay");if(!l)throw new Error("Brush overlay did not render in time");return l},{timeout:2e3}),t=a.getBoundingClientRect(),n=t.left+t.width/2,r=t.top+t.height*.25,i=t.top+t.height*.6;s.mouseDown(a,{clientX:n,clientY:r,bubbles:!0,view:window}),s.mouseMove(document,{clientX:n,clientY:i,bubbles:!0,view:window}),s.mouseUp(document,{clientX:n,clientY:i,bubbles:!0,view:window}),await b(300)}},g={name:"Brush Filtering on Canvas",render:c,args:{...o.args,useCanvas:!0},play:async({canvasElement:e})=>{const a=await C(()=>{const l=e.querySelector(".parallel-coordinates-axis-brush .overlay");if(!l)throw new Error("Brush overlay did not render in time");return l},{timeout:2e3}),t=a.getBoundingClientRect(),n=t.left+t.width/2,r=t.top+t.height*.25,i=t.top+t.height*.6;s.mouseDown(a,{clientX:n,clientY:r,bubbles:!0,view:window}),s.mouseMove(document,{clientX:n,clientY:i,bubbles:!0,view:window}),s.mouseUp(document,{clientX:n,clientY:i,bubbles:!0,view:window}),await b(300)}},w={name:"10,000 Rows on Canvas",render:c,parameters:{chromatic:{disableSnapshot:!0}},args:{...o.args,useCanvas:!0,data:ae,theme:oe},play:async({canvasElement:e})=>{const a=await C(()=>{const l=e.querySelector(".parallel-coordinates-axis-brush .overlay");if(!l)throw new Error("Brush overlay did not render in time");return l},{timeout:5e3}),t=a.getBoundingClientRect(),n=t.left+t.width/2,r=t.top+t.height*.35,i=t.top+t.height*.65;s.mouseDown(a,{clientX:n,clientY:r,bubbles:!0,view:window}),s.mouseMove(document,{clientX:n,clientY:i,bubbles:!0,view:window}),s.mouseUp(document,{clientX:n,clientY:i,bubbles:!0,view:window}),await b(1e3)}},v={name:"With a Context Menu",render:c,args:{...o.args},play:async({canvasElement:e})=>{const a=e.querySelector("svg");s.contextMenu(a,{clientX:350,clientY:250,bubbles:!0}),await b(300)}};var x,E,B;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: "Basic Plot",
  render: ParallelCoordinatesTemplate,
  args: {
    useCanvas: false,
    width: 700,
    height: 500,
    animationDuration: 250,
    theme: themes.light,
    leftMargin: 40,
    rightMargin: 40,
    topMargin: 40,
    bottomMargin: 40,
    dimensions,
    name: "food"
  }
}`,...(B=(E=o.parameters)==null?void 0:E.docs)==null?void 0:B.source}}};var S,R,D;m.parameters={...m.parameters,docs:{...(S=m.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: "Using Canvas",
  render: ParallelCoordinatesTemplate,
  args: {
    ...Basic.args,
    useCanvas: true
  }
}`,...(D=(R=m.parameters)==null?void 0:R.docs)==null?void 0:D.source}}};var P,X,Y;d.parameters={...d.parameters,docs:{...(P=d.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: "Colored by Category",
  render: ParallelCoordinatesTemplate,
  args: {
    ...Basic.args,
    color: "group",
    showInLegend: true
  }
}`,...(Y=(X=d.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var T,F,k;h.parameters={...h.parameters,docs:{...(T=h.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: "Without Brushing",
  render: ParallelCoordinatesTemplate,
  args: {
    ...Basic.args,
    brushable: false
  }
}`,...(k=(F=h.parameters)==null?void 0:F.docs)==null?void 0:k.source}}};var O,_,q;p.parameters={...p.parameters,docs:{...(O=p.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: "With a Brush Filter Applied",
  render: ParallelCoordinatesTemplate,
  args: {
    ...Basic.args
  },
  play: async ({
    canvasElement
  }) => {
    // Poll for the first axis' brush overlay rather than assuming a fixed render delay - waitFor
    // also surfaces a clear "never rendered" error instead of a null-dereference if it doesn't
    // appear in time
    const overlay = await waitFor(() => {
      const element = canvasElement.querySelector(".parallel-coordinates-axis-brush .overlay") as SVGRectElement | null;
      if (!element) throw new Error("Brush overlay did not render in time");
      return element;
    }, {
      timeout: 2000
    });

    // Drag a selection on the first axis' brush - reading its real on-screen position rather than
    // assuming fixed coordinates, so this doesn't depend on exactly how/where Storybook lays out
    // the canvas
    const rect = overlay.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y0 = rect.top + rect.height * 0.25;
    const y1 = rect.top + rect.height * 0.6;

    // d3-drag reads the mousedown event's \`view\` to know which window to attach the rest of the
    // drag's move/up listeners to - fireEvent's MouseEvent defaults that to null, which makes the
    // brush silently ignore the drag, so it must be passed explicitly here
    fireEvent.mouseDown(overlay, {
      clientX: x,
      clientY: y0,
      bubbles: true,
      view: window
    });
    fireEvent.mouseMove(document, {
      clientX: x,
      clientY: y1,
      bubbles: true,
      view: window
    });
    fireEvent.mouseUp(document, {
      clientX: x,
      clientY: y1,
      bubbles: true,
      view: window
    });
    await wait(300);
  }
}`,...(q=(_=p.parameters)==null?void 0:_.docs)==null?void 0:q.source}}};var G,L,U;g.parameters={...g.parameters,docs:{...(G=g.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: "Brush Filtering on Canvas",
  render: ParallelCoordinatesTemplate,
  args: {
    ...Basic.args,
    useCanvas: true
  },
  play: async ({
    canvasElement
  }) => {
    // Brushing is identical on Canvas - the <ParallelAxis> ticks/labels/brush are always SVG
    // regardless of \`useCanvas\` (only the lines themselves move to a <canvas>), so this is the
    // same drag as the \`BrushFiltering\` story above, just with \`useCanvas\` set
    const overlay = await waitFor(() => {
      const element = canvasElement.querySelector(".parallel-coordinates-axis-brush .overlay") as SVGRectElement | null;
      if (!element) throw new Error("Brush overlay did not render in time");
      return element;
    }, {
      timeout: 2000
    });
    const rect = overlay.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y0 = rect.top + rect.height * 0.25;
    const y1 = rect.top + rect.height * 0.6;
    fireEvent.mouseDown(overlay, {
      clientX: x,
      clientY: y0,
      bubbles: true,
      view: window
    });
    fireEvent.mouseMove(document, {
      clientX: x,
      clientY: y1,
      bubbles: true,
      view: window
    });
    fireEvent.mouseUp(document, {
      clientX: x,
      clientY: y1,
      bubbles: true,
      view: window
    });
    await wait(300);
  }
}`,...(U=(L=g.parameters)==null?void 0:L.docs)==null?void 0:U.source}}};var A,V,W;w.parameters={...w.parameters,docs:{...(A=w.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: "10,000 Rows on Canvas",
  render: ParallelCoordinatesTemplate,
  parameters: {
    // Excluded rather than snapshotted - 10,000 rows makes for a slow, progressively-rendered
    // Canvas capture (see PROGRESSIVE_RENDER_THRESHOLD) that adds little as a pixel-diff baseline,
    // the same call already made for Scatter's own large-dataset story
    chromatic: {
      disableSnapshot: true
    }
  },
  args: {
    ...Basic.args,
    useCanvas: true,
    data: largeDataset,
    theme: largeDatasetTheme
  },
  play: async ({
    canvasElement
  }) => {
    // Demonstrates that brushing keeps working once the dataset is big enough to fall into
    // progressive/batched Canvas rendering (PROGRESSIVE_RENDER_THRESHOLD, 5,000 rows) - the
    // 10,000 rows here render in batches to keep the browser responsive (see \`renderCanvas\`),
    // while the brush itself is unaffected since it's still plain SVG
    const overlay = await waitFor(() => {
      const element = canvasElement.querySelector(".parallel-coordinates-axis-brush .overlay") as SVGRectElement | null;
      if (!element) throw new Error("Brush overlay did not render in time");
      return element;
    }, {
      timeout: 5000
    });
    const rect = overlay.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y0 = rect.top + rect.height * 0.35;
    const y1 = rect.top + rect.height * 0.65;
    fireEvent.mouseDown(overlay, {
      clientX: x,
      clientY: y0,
      bubbles: true,
      view: window
    });
    fireEvent.mouseMove(document, {
      clientX: x,
      clientY: y1,
      bubbles: true,
      view: window
    });
    fireEvent.mouseUp(document, {
      clientX: x,
      clientY: y1,
      bubbles: true,
      view: window
    });
    await wait(1000);
  }
}`,...(W=(V=w.parameters)==null?void 0:V.docs)==null?void 0:W.source}}};var I,j,H;v.parameters={...v.parameters,docs:{...(I=v.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: "With a Context Menu",
  render: ParallelCoordinatesTemplate,
  args: {
    ...Basic.args
  },
  play: async ({
    canvasElement
  }) => {
    // Right-clicking the chart's background - not a line or an axis - opens a radial context
    // menu with a "Reset filters" action (disabled here, since nothing is brushed)
    const svg = canvasElement.querySelector("svg");
    fireEvent.contextMenu(svg, {
      clientX: 350,
      clientY: 250,
      bubbles: true
    });
    await wait(300);
  }
}`,...(H=(j=v.parameters)==null?void 0:j.docs)==null?void 0:H.source}}};const Ae=["Basic","Canvas","ColoredByCategory","WithoutBrushing","BrushFiltering","CanvasBrushFiltering","LargeDataset","ContextMenu"];export{o as Basic,p as BrushFiltering,m as Canvas,g as CanvasBrushFiltering,d as ColoredByCategory,v as ContextMenu,w as LargeDataset,h as WithoutBrushing,Ae as __namedExportsOrder,Ue as default};
//# sourceMappingURL=ParallelCoordinates.stories-bj4H3PQJ.js.map
