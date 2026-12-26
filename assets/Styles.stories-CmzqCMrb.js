import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{q as N}from"./index.es-Ctw2dEx5.js";import{r as b}from"./index-DpTt3J-R.js";import{g as S}from"./gdp_dataset-DV7KFYC9.js";import{n as ye}from"./nutrients_dataset-BDPZSjLv.js";import{t as je}from"./trade_flows_dataset-CSfXkEaQ.js";import"./index-BUAuFyIg.js";import{R as ke}from"./Radar-CYSfAlxl.js";import{X as l}from"./index-DcC9Ru9r.js";import{Y as d}from"./YAxis-BsRlIqTa.js";import{X as m}from"./XAxis-BHTRLRiU.js";import{C as _}from"./Columns-CXPOzPfs.js";import{B as Ce}from"./Bars-CQKbRlaA.js";import{L as ve}from"./Lines-B4XgK2Dz.js";import{A as Re}from"./Areas-DQg7eWAt.js";import{S as Te}from"./Scatters-BiU-zRnf.js";import{R as P}from"./index-RGo51v2q.js";import{P as be,D as De}from"./index-BRjlp36w.js";import{A as Pe,R as Me}from"./index-DreoyfSA.js";import{T as Ae}from"./index-24vgE2X7.js";import{C as Ne}from"./index-DwjvuSBB.js";import{F as _e}from"./index-BMMsfHMD.js";import{S as we}from"./index-wQPFz04L.js";import{C as Fe}from"./index-DJk8oxtS.js";import{D as Ge}from"./index-FNU6uf6P.js";import{P as Ee}from"./index-Bw5er9pu.js";function ge(t){let a=t+1831565813;return()=>{a=a+1831565813|0;let r=Math.imul(a^a>>>15,1|a);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296}}const He=["Jan","Feb","Mar","Apr","May","Jun"];function Ie(t){const a=ge(t);return He.map((r,o)=>({month:r,date:new Date(2024,o,1),sales:Math.round(40+a()*60),costs:Math.round(20+a()*40),profit:Math.round(5+a()*30)}))}function Oe(t){const a=ge(t+1e3);return Array.from({length:30},()=>({x:Math.round(a()*100),y:Math.round(a()*100)}))}const w=Array.from(S.reduce((t,a)=>t.set(a.continent,(t.get(a.continent)??0)+a.gdp),new Map),([t,a])=>({continent:t,gdp:a})),We=[{stage:"Visits",count:12e3},{stage:"Product Views",count:6400},{stage:"Added to Cart",count:2300},{stage:"Checkout",count:1200},{stage:"Purchases",count:640}],M=["Speed","Power","Defense","Stamina","Agility"],ze=[{player:"Player A",Speed:80,Power:65,Defense:70,Stamina:85,Agility:60},{player:"Player B",Speed:60,Power:90,Defense:75,Stamina:55,Agility:80}],Be=["calories","protein","fat","carbs","fiber"],F=360,G=260,Xe={left:40,right:15,top:15,bottom:30},Ye={left:15,right:15,top:15,bottom:15};function s({title:t,children:a}){return e.jsxs("figure",{style:u.card,children:[e.jsx("figcaption",{style:u.caption,children:t}),a]})}function Le({shape:t,useCanvas:a,dark:r,fontFamily:o}){const[T,fe]=b.useState(1),xe=b.useMemo(()=>Ie(T),[T]),Se=b.useMemo(()=>Oe(T),[T]),A=b.useMemo(()=>{const c=r?N.dark:N.light;return{...c,font:o?{...c.font,family:o}:c.font,label:o?{...c.label,fontFamily:o}:c.label,shape:t}},[t,r,o]),i={data:xe,width:F,height:G,plotMargin:Xe,theme:A,useCanvas:a,contextMenu:!1},n={width:F,height:G,plotMargin:Ye,theme:A,useCanvas:a};return e.jsxs("div",{style:{...u.page,background:r?"#222":"#f5f5f5",color:r?"#eee":"#222"},children:[e.jsxs("div",{style:u.toolbar,children:[e.jsx("button",{onClick:()=>fe(c=>c+1),children:"Randomise data"}),e.jsx("span",{style:u.hint,children:"Updates the XY charts so you can see the style animating"})]}),e.jsxs("div",{style:u.grid,children:[e.jsx(s,{title:"Grouped Columns",children:e.jsxs(l,{...i,children:[e.jsx(d,{fields:["sales","costs"]}),e.jsx(m,{fields:["month"],scaleType:"band",showGridlines:!1}),e.jsx(_,{x:"month",ys:["sales","costs"],grouped:!0})]})}),e.jsx(s,{title:"Stacked Columns",children:e.jsxs(l,{...i,children:[e.jsx(d,{fields:["sales","costs","profit"],aggregate:!0}),e.jsx(m,{fields:["month"],scaleType:"band",showGridlines:!1}),e.jsx(_,{x:"month",ys:["sales","costs","profit"],stacked:!0})]})}),e.jsx(s,{title:"Bars",children:e.jsxs(l,{...i,children:[e.jsx(d,{fields:["month"],scaleType:"band",showGridlines:!1}),e.jsx(m,{fields:["sales"]}),e.jsx(Ce,{x:"sales",y:"month"})]})}),e.jsx(s,{title:"Lines",children:e.jsxs(l,{...i,children:[e.jsx(d,{fields:["sales","costs"]}),e.jsx(m,{fields:["date"],scaleType:"time",showGridlines:!1}),e.jsx(ve,{x:"date",ys:["sales","costs"]})]})}),e.jsx(s,{title:"Stacked Areas",children:e.jsxs(l,{...i,children:[e.jsx(d,{fields:["sales","costs"],aggregate:!0}),e.jsx(m,{fields:["date"],scaleType:"time",showGridlines:!1}),e.jsx(Re,{x:"date",ys:["sales","costs"],stacked:!0})]})}),e.jsx(s,{title:"Scatter",children:e.jsxs(l,{...i,data:Se,children:[e.jsx(d,{fields:["y"]}),e.jsx(m,{fields:["x"]}),e.jsx(Te,{x:"x",y:"y",radius:6})]})}),e.jsx(s,{title:"Pie",children:e.jsx(P,{...n,data:w,contextMenu:!1,children:e.jsx(be,{category:"continent",value:"gdp"})})}),e.jsx(s,{title:"Donut",children:e.jsx(P,{...n,data:w,contextMenu:!1,children:e.jsx(De,{category:"continent",value:"gdp",padAngle:.02})})}),e.jsx(s,{title:"Radar",children:e.jsxs(P,{...n,data:ze,contextMenu:!1,children:[e.jsx(Pe,{fields:"category",domain:M}),e.jsx(Me,{fields:M}),e.jsx(ke,{name:"player",ys:M,filled:!0})]})}),e.jsx(s,{title:"Treemap",children:e.jsx(Ae,{...n,data:S,categories:["continent","country"],value:"gdp"})}),e.jsx(s,{title:"Circle Packing",children:e.jsx(Ne,{...n,data:S,categories:["continent","country"],value:"gdp"})}),e.jsx(s,{title:"Funnel",children:e.jsx(_e,{...n,data:We,category:"stage",value:"count"})}),e.jsx(s,{title:"Sankey",children:e.jsx(we,{...n,data:S,categories:["continent","sector"],value:"gdp"})}),e.jsx(s,{title:"Chord",children:e.jsx(Fe,{...n,data:je,source:"from",target:"to",value:"trade"})}),e.jsx(s,{title:"Dendrogram",children:e.jsx(Ge,{...n,data:S,categories:["continent","country"],value:"gdp"})}),e.jsx(s,{title:"Parallel Coordinates",children:e.jsx(Ee,{...n,plotMargin:{left:30,right:30,top:25,bottom:25},data:ye,dimensions:Be,name:"food"})})]})]})}const u={page:{padding:16,fontFamily:"sans-serif"},toolbar:{display:"flex",alignItems:"center",gap:12,marginBottom:16},hint:{fontSize:12,opacity:.7},grid:{display:"flex",flexWrap:"wrap",gap:16},card:{margin:0,padding:8,background:"rgba(127, 127, 127, 0.08)",borderRadius:8},caption:{fontSize:13,fontWeight:600,marginBottom:6}},D='"Segoe Print", "Bradley Hand", "Comic Sans MS", "Chalkboard SE", cursive',Ve={title:"Styles",component:Le,parameters:{layout:"fullscreen",chromatic:{delay:1e3}},argTypes:{useCanvas:{control:"boolean",description:"Render every chart to a Canvas instead of SVG"},dark:{control:"boolean",description:"Use the dark theme as the base theme"},shape:{control:"object",description:"The `shape` style set on the theme"},fontFamily:{control:"text"}},args:{useCanvas:!1,dark:!1}},p={name:"Plain (Default)",args:{shape:void 0}},y={name:"Plain (Canvas)",args:{...p.args,useCanvas:!0}},h={args:{shape:{cornerRadius:6}}},j={name:"Rounded (Canvas)",args:{...h.args,useCanvas:!0}},g={args:{shape:{sketch:!0},fontFamily:D}},k={name:"Sketch (Canvas)",args:{...g.args,useCanvas:!0}},f={name:"Sketch Solid",args:{shape:{sketch:{fillStyle:"solid",roughness:1.5}},fontFamily:D}},C={name:"Sketch Solid (Canvas)",args:{...f.args,useCanvas:!0}},x={name:"Sketch + Rounded",args:{shape:{cornerRadius:8,sketch:{fillStyle:"cross-hatch"}},fontFamily:D}},v={name:"Sketch + Rounded (Canvas)",args:{...x.args,useCanvas:!0}},R={name:"Sketch (Dark)",args:{shape:{sketch:{fillStyle:"zigzag",roughness:1.2}},fontFamily:D,dark:!0}};var E,H,I;p.parameters={...p.parameters,docs:{...(E=p.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: "Plain (Default)",
  args: {
    shape: undefined
  }
}`,...(I=(H=p.parameters)==null?void 0:H.docs)==null?void 0:I.source}}};var O,W,z;y.parameters={...y.parameters,docs:{...(O=y.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: "Plain (Canvas)",
  args: {
    ...Plain.args,
    useCanvas: true
  }
}`,...(z=(W=y.parameters)==null?void 0:W.docs)==null?void 0:z.source}}};var B,X,Y;h.parameters={...h.parameters,docs:{...(B=h.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    shape: {
      cornerRadius: 6
    }
  }
}`,...(Y=(X=h.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var L,V,q;j.parameters={...j.parameters,docs:{...(L=j.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: "Rounded (Canvas)",
  args: {
    ...Rounded.args,
    useCanvas: true
  }
}`,...(q=(V=j.parameters)==null?void 0:V.docs)==null?void 0:q.source}}};var J,U,K;g.parameters={...g.parameters,docs:{...(J=g.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    shape: {
      sketch: true
    },
    fontFamily: HANDWRITTEN_FONT
  }
}`,...(K=(U=g.parameters)==null?void 0:U.docs)==null?void 0:K.source}}};var Q,Z,$;k.parameters={...k.parameters,docs:{...(Q=k.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  name: "Sketch (Canvas)",
  args: {
    ...Sketch.args,
    useCanvas: true
  }
}`,...($=(Z=k.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};var ee,ae,se;f.parameters={...f.parameters,docs:{...(ee=f.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  name: "Sketch Solid",
  args: {
    shape: {
      sketch: {
        fillStyle: "solid",
        roughness: 1.5
      }
    },
    fontFamily: HANDWRITTEN_FONT
  }
}`,...(se=(ae=f.parameters)==null?void 0:ae.docs)==null?void 0:se.source}}};var te,re,ne;C.parameters={...C.parameters,docs:{...(te=C.parameters)==null?void 0:te.docs,source:{originalSource:`{
  name: "Sketch Solid (Canvas)",
  args: {
    ...SketchSolid.args,
    useCanvas: true
  }
}`,...(ne=(re=C.parameters)==null?void 0:re.docs)==null?void 0:ne.source}}};var oe,ce,ie;x.parameters={...x.parameters,docs:{...(oe=x.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  name: "Sketch + Rounded",
  args: {
    shape: {
      cornerRadius: 8,
      sketch: {
        fillStyle: "cross-hatch"
      }
    },
    fontFamily: HANDWRITTEN_FONT
  }
}`,...(ie=(ce=x.parameters)==null?void 0:ce.docs)==null?void 0:ie.source}}};var le,de,me;v.parameters={...v.parameters,docs:{...(le=v.parameters)==null?void 0:le.docs,source:{originalSource:`{
  name: "Sketch + Rounded (Canvas)",
  args: {
    ...SketchRounded.args,
    useCanvas: true
  }
}`,...(me=(de=v.parameters)==null?void 0:de.docs)==null?void 0:me.source}}};var ue,pe,he;R.parameters={...R.parameters,docs:{...(ue=R.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  name: "Sketch (Dark)",
  args: {
    shape: {
      sketch: {
        fillStyle: "zigzag",
        roughness: 1.2
      }
    },
    fontFamily: HANDWRITTEN_FONT,
    dark: true
  }
}`,...(he=(pe=R.parameters)==null?void 0:pe.docs)==null?void 0:he.source}}};const qe=["Plain","PlainCanvas","Rounded","RoundedCanvas","Sketch","SketchCanvas","SketchSolid","SketchSolidCanvas","SketchRounded","SketchRoundedCanvas","SketchDark"],ja=Object.freeze(Object.defineProperty({__proto__:null,Plain:p,PlainCanvas:y,Rounded:h,RoundedCanvas:j,Sketch:g,SketchCanvas:k,SketchDark:R,SketchRounded:x,SketchRoundedCanvas:v,SketchSolid:f,SketchSolidCanvas:C,__namedExportsOrder:qe,default:Ve},Symbol.toStringTag,{value:"Module"}));export{p as P,h as R,ja as S,g as a,f as b,x as c,R as d};
//# sourceMappingURL=Styles.stories-CmzqCMrb.js.map
