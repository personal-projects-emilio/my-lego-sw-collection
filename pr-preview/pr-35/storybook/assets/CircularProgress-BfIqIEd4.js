import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{U as i,V as a}from"./useTheme-pDuL12dd.js";import{A as o,C as s,E as c,G as l,J as u,K as d,O as f,S as p,T as m,X as h,Y as g,g as _,p as v,q as y,v as b,w as x,x as S,z as C}from"./useSlot-DjqzyB4B.js";import{n as w,t as T}from"./createSimplePaletteValueFilter-Cp3VEqr8.js";function E(e){return y(`MuiCircularProgress`,e)}function D(){return(D=t((()=>{d(),u(),l(`MuiCircularProgress`,[`root`,`determinate`,`indeterminate`,`colorPrimary`,`colorSecondary`,`svg`,`track`,`circle`,`circleDisableShrink`])})))()}var O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=t((()=>{O=e(n(),1),h(),f(),m(),s(),p(),w(),b(),D(),k=r(),A=44,j=i`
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
      `,F=e=>{let{classes:t,variant:n,color:r,disableShrink:i}=e,a={root:[`root`,n,`color${S(r)}`],svg:[`svg`],track:[`track`],circle:[`circle`,i&&`circleDisableShrink`]};return C(a,E,t)},I=o(`span`,{name:`MuiCircularProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],t[`color${S(n.color)}`]]}})(c(({theme:e})=>{let t=v(e,{animation:`none`});return{display:`inline-block`,variants:[{props:{variant:`determinate`},style:{..._(e,`transform`)}},{props:{variant:`indeterminate`},style:N||{animation:`${j} 1.4s linear infinite`}},...t?[{props:{variant:`indeterminate`},style:t}]:[],...Object.entries(e.palette).filter(T()).map(([t])=>({props:{color:t},style:{color:(e.vars||e).palette[t].main}}))]}})),L=o(`svg`,{name:`MuiCircularProgress`,slot:`Svg`})({display:`block`}),R=o(`circle`,{name:`MuiCircularProgress`,slot:`Circle`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.circle,n.disableShrink&&t.circleDisableShrink]}})(c(({theme:e})=>{let t=v(e,{animation:`none`});return{stroke:`currentColor`,variants:[{props:{variant:`determinate`},style:{..._(e,`stroke-dashoffset`)}},{props:{variant:`indeterminate`},style:{strokeDasharray:`80px, 200px`,strokeDashoffset:0}},{props:({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink,style:P||{animation:`${M} 1.4s ease-in-out infinite`}},...t?[{props:({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink,style:t}]:[]]}})),z=o(`circle`,{name:`MuiCircularProgress`,slot:`Track`})(c(({theme:e})=>({stroke:`currentColor`,opacity:(e.vars||e).palette.action.activatedOpacity}))),B=O.forwardRef(function(e,t){let n=x({props:e,name:`MuiCircularProgress`}),{className:r,color:i=`primary`,disableShrink:a=!1,enableTrackSlot:o=!1,min:s,max:c,size:l=40,style:u,thickness:d=3.6,value:f=n.min??0,variant:p=`indeterminate`,...m}=n,h=s??0,_=c??100,v={...n,color:i,disableShrink:a,size:l,thickness:d,value:f,variant:p,enableTrackSlot:o},y=F(v),b={},S={},C={};if(p===`determinate`){let e=2*Math.PI*((A-d)/2),t=_-h;b.strokeDasharray=e.toFixed(3),b.strokeDashoffset=t>0?`${((_-f)/t*e).toFixed(3)}px`:`${e.toFixed(3)}px`,S.transform=`rotate(-90deg)`,C[`aria-valuenow`]=f,C[`aria-valuemin`]=h,C[`aria-valuemax`]=_}return(0,k.jsx)(I,{className:g(y.root,r),style:{width:l,height:l,...S,...u},ownerState:v,ref:t,role:`progressbar`,...C,...m,children:(0,k.jsxs)(L,{className:y.svg,ownerState:v,viewBox:`${A/2} ${A/2} ${A} ${A}`,children:[o?(0,k.jsx)(z,{className:y.track,ownerState:v,cx:A,cy:A,r:(A-d)/2,fill:`none`,strokeWidth:d,"aria-hidden":`true`}):null,(0,k.jsx)(R,{className:y.circle,style:b,ownerState:v,cx:A,cy:A,r:(A-d)/2,fill:`none`,strokeWidth:d})]})})})})))()}export{V as n,B as t};