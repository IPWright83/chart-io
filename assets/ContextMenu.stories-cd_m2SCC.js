import{j as d}from"./jsx-runtime-BjG_zV1W.js";import{c as T,f as _,d as A,h as B,_ as L,q as P}from"./index.es-Ctw2dEx5.js";import{f as u}from"./index-CFMwmiIJ.js";import{C as j}from"./ContextMenu-B_kaMET0.js";import"./index-DpTt3J-R.js";import"./index-D5nvoAmD.js";const W={title:"Components/ContextMenu",component:j,parameters:{chromatic:{delay:300}},args:{onSelect:u(),onClose:u()}},s={chart:{zoom:{path:[]},scales:{},legend:{items:[],hidden:!1},pivotable:!1,pivot:void 0}},m={chart:{zoom:{path:["Europe"]},scales:{},legend:{items:[],hidden:!1},pivotable:!0,pivot:void 0}},c=[T(m),_(m),A(),B(s)],z=L(m),e=y=>d.jsx("svg",{width:"400px",height:"400px",style:{background:P.light.background.toString()},children:d.jsx(j,{...y,x:200,y:200})}),r={name:"Background Menu",render:e,args:{open:!0,items:c}},t={name:"Datum Menu",render:e,args:{open:!0,items:z}},n={name:"With a Disabled Item",render:e,args:{open:!0,items:[T(s),_(s),A()]}},o={name:"Closed",render:e,args:{open:!1,items:c}},a={name:"Custom Colors",render:e,args:{open:!0,items:c,colors:{background:"#7c3aed",backgroundHover:"#9d5cf5",backgroundDisabled:"#c4b5fd",text:"#ffffff",border:"#ffffff"}}};var i,p,l;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: "Background Menu",
  render: ContextMenuTemplate,
  args: {
    open: true,
    items: backgroundItems
  }
}`,...(l=(p=r.parameters)==null?void 0:p.docs)==null?void 0:l.source}}};var f,g,b;t.parameters={...t.parameters,docs:{...(f=t.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: "Datum Menu",
  render: ContextMenuTemplate,
  args: {
    open: true,
    items: datumItems
  }
}`,...(b=(g=t.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};var C,x,k;n.parameters={...n.parameters,docs:{...(C=n.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: "With a Disabled Item",
  render: ContextMenuTemplate,
  args: {
    open: true,
    items: [createResetZoomAction(backgroundState), createPivotAction(backgroundState), createDrawPolygonAction()]
  }
}`,...(k=(x=n.parameters)==null?void 0:x.docs)==null?void 0:k.source}}};var h,M,D;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: "Closed",
  render: ContextMenuTemplate,
  args: {
    open: false,
    items: backgroundItems
  }
}`,...(D=(M=o.parameters)==null?void 0:M.docs)==null?void 0:D.source}}};var S,v,I;a.parameters={...a.parameters,docs:{...(S=a.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: "Custom Colors",
  render: ContextMenuTemplate,
  args: {
    open: true,
    items: backgroundItems,
    colors: {
      background: "#7c3aed",
      backgroundHover: "#9d5cf5",
      backgroundDisabled: "#c4b5fd",
      text: "#ffffff",
      border: "#ffffff"
    }
  }
}`,...(I=(v=a.parameters)==null?void 0:v.docs)==null?void 0:I.source}}};const Z=["Background","OnADataPoint","DisabledItem","Closed","CustomTheme"];export{r as Background,o as Closed,a as CustomTheme,n as DisabledItem,t as OnADataPoint,Z as __namedExportsOrder,W as default};
//# sourceMappingURL=ContextMenu.stories-cd_m2SCC.js.map
