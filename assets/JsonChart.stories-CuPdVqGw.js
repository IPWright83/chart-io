import{j as U}from"./jsx-runtime-BjG_zV1W.js";import{J as M}from"./JsonChart-D_ZGLRUO.js";import{s as w}from"./sales_records_dataset-WHK6HSqq.js";import"./index-DpTt3J-R.js";import"./index-Bk0V94ZZ.js";import"./Lines-B4XgK2Dz.js";import"./Scatters-BiU-zRnf.js";import"./index.es-Ctw2dEx5.js";import"./react-redux-BpWTAnya.js";import"./index-BDmzkLxD.js";import"./index-Dd3Z8kkC.js";import"./renderCanvas-TQNhtmDG.js";import"./index-CyL410Iy.js";import"./Columns-CXPOzPfs.js";import"./Areas-DQg7eWAt.js";import"./index-Cd1qetIN.js";import"./Bars-CQKbRlaA.js";import"./index-BRjlp36w.js";import"./interpolateArc-BeeJJFCD.js";import"./useTooltip-DhV4ewqv.js";import"./index-DTmXYqfW.js";import"./index-CKkowSeX.js";import"./Radar-CYSfAlxl.js";import"./interpolatePoints-DwMMV_8i.js";import"./index-24vgE2X7.js";import"./index-XiVz0ZZZ.js";import"./lodash-DOJiQ2Wu.js";import"./index-BDwKXy10.js";import"./Legend-BVMQ5lnH.js";import"./index-zCiTtDnp.js";import"./index-BmYvQTbQ.js";import"./Circle-Qf3Tu8hN.js";import"./Line-BjKan0E4.js";import"./Square-CZVurtTs.js";import"./index-CEIvxqPD.js";import"./Tooltip-B_MaFAYX.js";import"./index-DuojOxm2.js";import"./TooltipItem-DupFlbVo.js";import"./index-BMMsfHMD.js";import"./RadialAreas-CKBPm_xB.js";import"./index-FNU6uf6P.js";import"./index-RGo51v2q.js";import"./index-B-mOcigL.js";import"./index-BGCQquiY.js";import"./ContextMenu-B_kaMET0.js";import"./index-D5nvoAmD.js";import"./index-DblQex1T.js";import"./index-PWB626bD.js";import"./LabelsPlot-CLvjH70Q.js";import"./LinksPlot-D0E64N3g.js";import"./NodesPlot-MDzUZaRS.js";import"./index-DwjvuSBB.js";import"./index-DJk8oxtS.js";import"./index-BTQvvwPq.js";import"./index-Bw5er9pu.js";import"./index-au29IJ04.js";import"./calculateScale-CFosT0_9.js";import"./index-wQPFz04L.js";import"./RectsPlot-Ic8i2-gY.js";import"./index-qfLwLNR-.js";import"./index-DcC9Ru9r.js";import"./index-DryT-W8R.js";import"./index-qNh5LxrY.js";import"./index-C88yR9zs.js";import"./index-DreoyfSA.js";import"./index-JZ6guQkY.js";import"./index--GYoGPYr.js";import"./XAxis-BHTRLRiU.js";import"./index-Cv7usILb.js";import"./YAxis-BsRlIqTa.js";import"./usePivot-DntlFdlN.js";const Ft={title:"Components/JsonChart",component:M,parameters:{chromatic:{delay:300}}},t=P=>U.jsx(M,{config:P.config,data:w}),r={name:"Line",render:t,args:{config:{chart:{contextMenu:!1,width:800},axis:{x:{fields:"Order Date"}},series:{lines:{ys:["Total Cost","Total Profit"]}}}}},e={name:"Area",render:t,args:{config:{chart:{contextMenu:!1,width:800,zoomBrush:"inline"},axis:{x:{fields:"Order Date"}},series:{areas:{ys:["Total Cost","Total Profit"],stacked:!0}}}}},n={name:"Scatter",render:t,args:{config:{chart:{contextMenu:!1,width:800},axis:{x:{fields:"Order Date"}},series:{scatters:{ys:["Total Cost","Total Profit"],radius:10}}}}},o={name:"Columns",render:t,args:{config:{chart:{contextMenu:!1,width:800,plotMargin:{left:60,right:40,top:40,bottom:40}},axis:{x:{fields:"Item Type"}},series:{columns:{ys:["Unit Price","Unit Cost"],grouped:!0}}}}},s={name:"Bars",render:t,args:{config:{chart:{contextMenu:!1,width:800,plotMargin:{left:100,right:40,top:40,bottom:40}},axis:{y:{fields:"Item Type"},x:{fields:["Unit Price","Unit Cost"],aggregate:!0}},series:{bars:{xs:["Unit Price","Unit Cost"],stacked:!0}}}}};var i,a,m;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: "Line",
  render: JsonChartTemplate,
  args: {
    config: {
      chart: {
        contextMenu: false,
        width: 800
      },
      axis: {
        x: {
          fields: "Order Date"
        }
      },
      series: {
        lines: {
          ys: ["Total Cost", "Total Profit"]
        }
      }
    }
  }
}`,...(m=(a=r.parameters)==null?void 0:a.docs)==null?void 0:m.source}}};var p,c,d;e.parameters={...e.parameters,docs:{...(p=e.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: "Area",
  render: JsonChartTemplate,
  args: {
    config: {
      chart: {
        contextMenu: false,
        width: 800,
        zoomBrush: "inline"
      },
      axis: {
        x: {
          fields: "Order Date"
        }
      },
      series: {
        areas: {
          ys: ["Total Cost", "Total Profit"],
          stacked: true
        }
      }
    }
  }
}`,...(d=(c=e.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var l,f,u;n.parameters={...n.parameters,docs:{...(l=n.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: "Scatter",
  render: JsonChartTemplate,
  args: {
    config: {
      chart: {
        contextMenu: false,
        width: 800
      },
      axis: {
        x: {
          fields: "Order Date"
        }
      },
      series: {
        scatters: {
          ys: ["Total Cost", "Total Profit"],
          radius: 10
        }
      }
    }
  }
}`,...(u=(f=n.parameters)==null?void 0:f.docs)==null?void 0:u.source}}};var g,x,h;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: "Columns",
  render: JsonChartTemplate,
  args: {
    config: {
      chart: {
        contextMenu: false,
        width: 800,
        plotMargin: {
          left: 60,
          right: 40,
          top: 40,
          bottom: 40
        }
      },
      axis: {
        x: {
          fields: "Item Type"
        }
      },
      series: {
        columns: {
          ys: ["Unit Price", "Unit Cost"],
          grouped: true
        }
      }
    }
  }
}`,...(h=(x=o.parameters)==null?void 0:x.docs)==null?void 0:h.source}}};var C,T,y;s.parameters={...s.parameters,docs:{...(C=s.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: "Bars",
  render: JsonChartTemplate,
  args: {
    config: {
      chart: {
        contextMenu: false,
        width: 800,
        plotMargin: {
          left: 100,
          right: 40,
          top: 40,
          bottom: 40
        }
      },
      axis: {
        y: {
          fields: "Item Type"
        },
        x: {
          fields: ["Unit Price", "Unit Cost"],
          aggregate: true
        }
      },
      series: {
        bars: {
          xs: ["Unit Price", "Unit Cost"],
          stacked: true
        }
      }
    }
  }
}`,...(y=(T=s.parameters)==null?void 0:T.docs)==null?void 0:y.source}}};const Gt=["Line","Area","Scatter","Columns","Bars"];export{e as Area,s as Bars,o as Columns,r as Line,n as Scatter,Gt as __namedExportsOrder,Ft as default};
//# sourceMappingURL=JsonChart.stories-CuPdVqGw.js.map
