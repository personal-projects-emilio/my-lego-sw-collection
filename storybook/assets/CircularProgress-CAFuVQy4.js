import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{U as i,V as a}from"./useTheme-pDuL12dd.js";import{F as o,I as s,M as c,N as l,P as u,T as d,d as f,f as p,g as m,i as h,j as g,l as _,m as v,o as y,p as b,t as x,u as S,v as C}from"./utils-CoD8Mc2f.js";import{n as w,t as T}from"./createSimplePaletteValueFilter-Crg5bbj5.js";function E(e){return l(`MuiCircularProgress`,e)}function D(){return(D=t((()=>{c(),u(),g(`MuiCircularProgress`,[`root`,`determinate`,`indeterminate`,`colorPrimary`,`colorSecondary`,`svg`,`track`,`circle`,`circleDisableShrink`])})))()}var O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=t((()=>{O=e(n(),1),s(),m(),b(),f(),S(),w(),y(),D(),k=r(),A=44,j=i`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`,M=i`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }

  100% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: -126px;
  }
`,N=typeof j==`string`?null:a`
        animation: ${j} 1.4s linear infinite;
      `,P=typeof M==`string`?null:a`
        animation: ${M} 1.4s ease-in-out infinite;
      `,F=e=>{let{classes:t,variant:n,color:r,disableShrink:i}=e,a={root:[`root`,n,`color${_(r)}`],svg:[`svg`],track:[`track`],circle:[`circle`,i&&`circleDisableShrink`]};return d(a,E,t)},I=C(`span`,{name:`MuiCircularProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],t[`color${_(n.color)}`]]}})(v(({theme:e})=>{let t=x(e,{animation:`none`});return{display:`inline-block`,variants:[{props:{variant:`determinate`},style:{...h(e,`transform`)}},{props:{variant:`indeterminate`},style:N||{animation:`${j} 1.4s linear infinite`}},...t?[{props:{variant:`indeterminate`},style:t}]:[],...Object.entries(e.palette).filter(T()).map(([t])=>({props:{color:t},style:{color:(e.vars||e).palette[t].main}}))]}})),L=C(`svg`,{name:`MuiCircularProgress`,slot:`Svg`})({display:`block`}),R=C(`circle`,{name:`MuiCircularProgress`,slot:`Circle`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.circle,n.disableShrink&&t.circleDisableShrink]}})(v(({theme:e})=>{let t=x(e,{animation:`none`});return{stroke:`currentColor`,variants:[{props:{variant:`determinate`},style:{...h(e,`stroke-dashoffset`)}},{props:{variant:`indeterminate`},style:{strokeDasharray:`80px, 200px`,strokeDashoffset:0}},{props:({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink,style:P||{animation:`${M} 1.4s ease-in-out infinite`}},...t?[{props:({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink,style:t}]:[]]}})),z=C(`circle`,{name:`MuiCircularProgress`,slot:`Track`})(v(({theme:e})=>({stroke:`currentColor`,opacity:(e.vars||e).palette.action.activatedOpacity}))),B=O.forwardRef(function(e,t){let n=p({props:e,name:`MuiCircularProgress`}),{className:r,color:i=`primary`,disableShrink:a=!1,enableTrackSlot:s=!1,min:c,max:l,size:u=40,style:d,thickness:f=3.6,value:m=n.min??0,variant:h=`indeterminate`,...g}=n,_=c??0,v=l??100,y={...n,color:i,disableShrink:a,size:u,thickness:f,value:m,variant:h,enableTrackSlot:s},b=F(y),x={},S={},C={};if(h===`determinate`){let e=2*Math.PI*((A-f)/2),t=v-_;x.strokeDasharray=e.toFixed(3),x.strokeDashoffset=t>0?`${((v-m)/t*e).toFixed(3)}px`:`${e.toFixed(3)}px`,S.transform=`rotate(-90deg)`,C[`aria-valuenow`]=m,C[`aria-valuemin`]=_,C[`aria-valuemax`]=v}return(0,k.jsx)(I,{className:o(b.root,r),style:{width:u,height:u,...S,...d},ownerState:y,ref:t,role:`progressbar`,...C,...g,children:(0,k.jsxs)(L,{className:b.svg,ownerState:y,viewBox:`${A/2} ${A/2} ${A} ${A}`,children:[s?(0,k.jsx)(z,{className:b.track,ownerState:y,cx:A,cy:A,r:(A-f)/2,fill:`none`,strokeWidth:f,"aria-hidden":`true`}):null,(0,k.jsx)(R,{className:b.circle,style:x,ownerState:y,cx:A,cy:A,r:(A-f)/2,fill:`none`,strokeWidth:f})]})})})})))()}export{V as n,B as t};