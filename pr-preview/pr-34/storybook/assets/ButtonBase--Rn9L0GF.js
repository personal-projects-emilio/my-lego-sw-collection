import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{U as i,V as a,g as o,h as s,n as c}from"./useTheme-pDuL12dd.js";import{F as l,I as u,M as d,N as f,P as p,T as m,d as h,f as g,g as _,j as v,m as y,p as b,v as x}from"./utils-CoD8Mc2f.js";import{a as ee,c as te,d as S,f as C,h as w,i as T,l as ne,m as re,o as E,p as D,s as ie,u as ae}from"./createSimplePaletteValueFilter-Crg5bbj5.js";import{n as oe}from"./isFocusVisible-CqN4mfET.js";function se(e){let{focusableWhenDisabled:t,disabled:n,composite:r=!1,tabIndex:i=0,isNativeButton:a}=e,o=r&&t!==!1,s=r&&t===!1;return O.useMemo(()=>{let e={onKeyDown(e){n&&t&&e.key!==`Tab`&&e.preventDefault()}};return r||(e.tabIndex=i,!a&&n&&(e.tabIndex=t?i:-1)),(a&&(t||o)||!a&&n)&&(e[`aria-disabled`]=n),a&&(!t||s)&&(e.disabled=n),e},[r,n,t,o,s,a,i])}var O;function k(){return(k=t((()=>{O=e(n(),1)})))()}function ce(e){let{nativeButton:t,nativeButtonProp:n,internalNativeButton:r=t,allowInferredHostMismatch:i=!1,disabled:a,type:o,hasFormAction:s=!1,tabIndex:c=0,focusableWhenDisabled:l,stopEventPropagation:u=!1,onBeforeKeyDown:d,onBeforeKeyUp:f}=e,p=A.useRef(null),m=l===!0,h=se({focusableWhenDisabled:m,disabled:a,isNativeButton:t,tabIndex:c}),g=A.useCallback(()=>{let e=p.current;return e==null?t:e.tagName===`BUTTON`||!!(e.tagName===`A`&&e.href)},[t]),_=A.useMemo(()=>{let e=m?{}:{tabIndex:a?-1:c};return t?(e.type=o===void 0&&!s?`button`:o,m||(e.disabled=a)):(e.role=`button`,!m&&a&&(e[`aria-disabled`]=a)),m?{...e,...h}:e},[a,m,h,s,t,c,o]);return{getButtonProps:A.useCallback((e=le)=>{let{onClick:t,onKeyDown:n,onKeyUp:r,...i}=e,o=e=>{u&&e.stopPropagation(),a?e.preventDefault():t?.(e)},s=e=>{m&&h.onKeyDown(e),a||(d?.(e),n?.(e),e.target!==e.currentTarget||g()||(e.key===` `?e.preventDefault():e.key===`Enter`&&(e.preventDefault(),e.currentTarget.click())))},c=e=>{a||(f?.(e),r?.(e),e.target===e.currentTarget&&!g()&&e.key===` `&&!e.defaultPrevented&&e.currentTarget.click())};return{..._,...i,onClick:o,onKeyDown:s,onKeyUp:c}},[_,a,m,h,g,d,f,u]),rootRef:p}}var A,le;function ue(){return(ue=t((()=>{A=e(n(),1),k(),le={}})))()}function de(){return N.use()}function j(){let e,t,n=new Promise((n,r)=>{e=n,t=r});return n.resolve=e,n.reject=t,n}var M,N;function fe(){return(fe=t((()=>{M=e(n(),1),ae(),N=class e{ref={current:null};shouldMount=!1;mounted=null;didMount=!1;setShouldMount=null;static create(){return new e}static use(){let t=S(e.create).current,[n,r]=M.useState(!1);return t.shouldMount=n,t.setShouldMount=r,M.useEffect(t.mountEffect,[n]),t}mount(){return this.mounted||(this.mounted=j(),this.shouldMount=!0,this.setShouldMount(this.shouldMount)),this.mounted}mountEffect=()=>{this.shouldMount&&!this.didMount&&(this.ref.current!==null&&(this.didMount=!0),this.mounted.resolve())};start(...e){this.mount().then(()=>this.ref.current?.start(...e))}stop(...e){this.mount().then(()=>this.ref.current?.stop(...e))}pulsate(...e){this.mount().then(()=>this.ref.current?.pulsate(...e))}}})))()}function P(e){let{className:t,classes:n,pulsate:r=!1,rippleX:i,rippleY:a,rippleSize:o,in:s,onExited:c,timeout:u}=e,[d,f]=F.useState(!1),p=ee(),m=F.useRef(!1),h=F.useRef(c);h.current=c;let g=c!=null,_=l(t,n.ripple,n.rippleVisible,r&&n.ripplePulsate),v={width:o,height:o,top:-(o/2)+a,left:-(o/2)+i},y=l(n.child,d&&n.childLeaving,r&&n.childPulsate);return!s&&!d&&f(!0),F.useEffect(()=>{!s&&g?m.current||(m.current=!0,p.start(u,()=>{m.current=!1,h.current?.()})):(m.current=!1,p.clear())},[p,g,s,u]),(0,I.jsx)(`span`,{className:_,style:v,children:(0,I.jsx)(`span`,{className:y})})}var F,I;function L(){return(L=t((()=>{F=e(n(),1),u(),T(),I=r()})))()}var R;function z(){return(z=t((()=>{d(),R=v(`MuiTouchRipple`,[`root`,`ripple`,`rippleVisible`,`ripplePulsate`,`child`,`childLeaving`,`childPulsate`])})))()}function B(e,t){let n=new Set(t),r=new Map,i=[];for(let t of e)n.has(t)?i.length>0&&(r.set(t,i),i=[]):i.push(t);let a=[];for(let e of t){let t=r.get(e);t&&a.push(...t),a.push(e)}return a.push(...i),a}function pe({event:e,element:t,center:n}){let r=t?t.getBoundingClientRect():{width:0,height:0,left:0,top:0},i,a;if(n||e===void 0||e.clientX===0&&e.clientY===0||!e.clientX&&!e.touches)i=Math.round(r.width/2),a=Math.round(r.height/2);else{let{clientX:t,clientY:n}=e.touches&&e.touches.length>0?e.touches[0]:e;i=Math.round(t-r.left),a=Math.round(n-r.top)}let o;if(n)o=Math.sqrt((2*r.width**2+r.height**2)/3),o%2==0&&(o+=1);else{let e=Math.max(Math.abs((t?t.clientWidth:0)-i),i)*2+2,n=Math.max(Math.abs((t?t.clientHeight:0)-a),a)*2+2;o=Math.sqrt(e**2+n**2)}return{rippleX:i,rippleY:a,rippleSize:o}}function me(e){if(e.motion.reducedMotion===`always`)return null;let t=a`
    &.${R.rippleVisible} {
      animation-name: ${q};
      animation-duration: ${U}ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
    }

    &.${R.ripplePulsate} {
      animation-duration: ${e.transitions.duration.shorter}ms;
    }

    & .${R.childLeaving} {
      animation-name: ${he};
      animation-duration: ${U}ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
    }

    & .${R.childPulsate} {
      animation-name: ${ge};
      animation-duration: 2500ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
      animation-iteration-count: infinite;
      animation-delay: 200ms;
    }
  `;return e.motion.reducedMotion===`system`?a`
      @media (prefers-reduced-motion: no-preference) {
        ${t}
      }
    `:t}var V,H,U,W,G,K,q,he,ge,_e,ve,ye;function be(){return(be=t((()=>{V=e(n(),1),u(),E(),T(),_(),h(),L(),z(),C(),te(),H=r(),U=550,W={},G=[],K=()=>{},q=i`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`,he=i`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`,ge=i`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`,_e=x(`span`,{name:`MuiTouchRipple`,slot:`Root`})({overflow:`hidden`,pointerEvents:`none`,position:`absolute`,zIndex:0,top:0,right:0,bottom:0,left:0,borderRadius:`inherit`}),ve=x(P,{name:`MuiTouchRipple`,slot:`Ripple`})`
  opacity: 0;
  position: absolute;

  &.${R.rippleVisible} {
    opacity: 0.3;
    transform: scale(1);
  }

  /*
   * Order matters: 'child', 'childLeaving' and 'childPulsate' apply to the same
   * element with equal specificity, so the later rule wins. 'child' must come
   * before 'childLeaving' so the leaving 'opacity: 0' takes precedence. A focus
   * (pulsate) ripple keeps 'pulsateKeyframe' (no opacity animation) on exit, so
   * it relies on this static 'opacity: 0' to disappear on blur instead of
   * lingering until removal.
   */
  & .${R.child} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${R.childLeaving} {
    opacity: 0;
  }

  & .${R.childPulsate} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
  }

  ${({theme:e})=>me(e)}
`,ye=V.forwardRef(function(e,t){let n=g({props:e,name:`MuiTouchRipple`}),r=c(),i=ne(r.motion.reducedMotion,!1),{center:a=!1,classes:o=W,className:s,...u}=n,[d,f]=V.useState({items:G,order:G}),p=d.items,m=V.useRef(0),h=V.useRef(null),_=V.useRef(!1);ie(()=>(_.current=!0,()=>{_.current=!1})),V.useEffect(()=>{h.current&&=(h.current(),null)},[p]);let v=V.useRef(!1),y=ee(),b=V.useRef(null),x=V.useRef(null),te=D(e=>{_.current&&f(t=>{let n=t.items.filter(t=>t.key!==e);return{items:n,order:B(t.order.filter(t=>t!==e),n.filter(e=>!e.exiting).map(e=>e.key))}})}),S=D(e=>{let{pulsate:t,rippleX:n,rippleY:r,rippleSize:i,cb:a}=e,o=m.current;m.current+=1,f(e=>{let a=[...e.items,{key:o,pulsate:t,rippleX:n,rippleY:r,rippleSize:i,exiting:!1}];return{items:a,order:B(e.order,a.filter(e=>!e.exiting).map(e=>e.key))}}),h.current=a}),C=D((e=W,t=W,n=K)=>{let{pulsate:r=!1,center:i=a||t.pulsate,fakeElement:o=!1}=t;if(e?.type===`mousedown`&&v.current){v.current=!1;return}e?.type===`touchstart`&&(v.current=!0);let{rippleX:s,rippleY:c,rippleSize:l}=pe({event:e,element:o?null:x.current,center:i});e?.touches?b.current===null&&(b.current=()=>{S({pulsate:r,rippleX:s,rippleY:c,rippleSize:l,cb:n})},y.start(80,()=>{b.current&&=(b.current(),null)})):S({pulsate:r,rippleX:s,rippleY:c,rippleSize:l,cb:n})}),w=D(()=>{C(W,{pulsate:!0})}),T=D((e,t)=>{y.clear(),e?.type===`touchend`&&b.current?(b.current(),b.current=null,y.start(0,()=>{T(e,t)})):(b.current=null,f(e=>{let t=e.items.findIndex(e=>!e.exiting);if(t===-1)return e;let n=e.items.slice();return n[t]={...n[t],exiting:!0},{items:n,order:B(e.order,n.filter(e=>!e.exiting).map(e=>e.key))}}),h.current=t)});V.useImperativeHandle(t,()=>({pulsate:w,start:C,stop:T}),[w,C,T]);let re=new Map(p.map(e=>[e.key,e])),E=d.order.map(e=>re.get(e)).filter(Boolean);return(0,H.jsx)(_e,{className:l(R.root,o.root,s),ref:x,...u,children:E.map(e=>(0,H.jsx)(ve,{classes:{ripple:l(o.ripple,R.ripple),rippleVisible:l(o.rippleVisible,R.rippleVisible),ripplePulsate:l(o.ripplePulsate,R.ripplePulsate),child:l(o.child,R.child),childLeaving:l(o.childLeaving,R.childLeaving),childPulsate:l(o.childPulsate,R.childPulsate)},timeout:i.shouldReduceMotion?0:U,pulsate:e.pulsate,rippleX:e.rippleX,rippleY:e.rippleY,rippleSize:e.rippleSize,in:!e.exiting,onExited:()=>te(e.key)},e.key))})})})))()}function xe(e){return f(`MuiButtonBase`,e)}var J;function Y(){return(Y=t((()=>{d(),p(),J=v(`MuiButtonBase`,[`root`,`disabled`,`focusVisible`])})))()}function X(e,t,n,r=!1){return D(i=>(n&&n(i),r||e[t](i),!0))}var Z,Q,Se,Ce,we;function Te(){return(Te=t((()=>{Z=e(n(),1),u(),_(),b(),h(),re(),C(),ue(),fe(),be(),Y(),s(),Q=r(),Se=e=>{let{disabled:t,focusVisible:n,focusVisibleClassName:r,suppressFocusVisible:i,classes:a}=e,o=m({root:[`root`,t&&`disabled`,n&&!i&&`focusVisible`]},xe,a);return n&&!i&&r&&(o.root+=` ${r}`),o},Ce=x(`button`,{name:`MuiButtonBase`,slot:`Root`})(y(({theme:e})=>({display:`inline-flex`,alignItems:`center`,justifyContent:`center`,position:`relative`,boxSizing:`border-box`,WebkitTapHighlightColor:`transparent`,backgroundColor:`transparent`,outline:0,border:0,margin:0,borderRadius:0,padding:0,cursor:`pointer`,userSelect:`none`,verticalAlign:`middle`,MozAppearance:`none`,WebkitAppearance:`none`,textDecoration:`none`,color:`inherit`,"&::-moz-focus-inner":{borderStyle:`none`},[`&.${J.disabled}`]:{pointerEvents:`none`,cursor:`default`},"@media print":{colorAdjust:`exact`},variants:[{props:{internalDisabledThemeFocusVisible:!1},style:e.focusVisible&&{...o,[`&.${J.focusVisible}`]:e.focusVisible}}]}))),we=Z.forwardRef(function(e,t){let n=g({props:e,name:`MuiButtonBase`}),{action:r,centerRipple:i=!1,children:a,className:o,component:s=`button`,disabled:c=!1,disableRipple:u=!1,disableTouchRipple:d=!1,focusRipple:f=!1,focusVisibleClassName:p,focusableWhenDisabled:m,suppressFocusVisible:h=!1,internalNativeButton:_,internalDisabledThemeFocusVisible:v=!1,LinkComponent:y=`a`,nativeButton:b,onBlur:x,onClick:ee,onContextMenu:te,onDragLeave:S,onFocus:C,onFocusVisible:T,onKeyDown:ne,onKeyUp:re,onMouseDown:E,onMouseLeave:ie,onMouseUp:ae,onTouchEnd:se,onTouchMove:O,onTouchStart:k,tabIndex:A=0,TouchRippleProps:le,touchRippleRef:ue,type:j,...M}=n,N=!!(M.href||M.to),fe=!!M.formAction,P=s;P===`button`&&N&&(P=y);let F=typeof P==`string`?P===`button`:_??!1,I=b??F,L=de(),R=w(L.ref,ue),[z,B]=Z.useState(!1);(c||h)&&z&&B(!1);let pe=D(e=>{f&&!e.repeat&&z&&e.key===` `&&L.stop(e,()=>{L.start(e)})}),me=D(e=>{f&&e.key===` `&&z&&!e.defaultPrevented&&L.stop(e,()=>{L.pulsate(e)})}),{getButtonProps:V,rootRef:H}=ce({nativeButton:I,nativeButtonProp:b,internalNativeButton:F,allowInferredHostMismatch:N||typeof P==`string`,disabled:c,type:j,hasFormAction:fe,tabIndex:A,onBeforeKeyDown:pe,onBeforeKeyUp:me}),{onClick:U,onKeyDown:W,onKeyUp:G,...K}=V({onClick:ee,onKeyDown:ne,onKeyUp:re});Z.useImperativeHandle(r,()=>({focusVisible:()=>{B(!0),H.current.focus()}}),[H]);let q=L.shouldMount&&!u&&!c;Z.useEffect(()=>{z&&f&&!u&&L.pulsate()},[u,f,z,L]);let he=X(L,`start`,E,d),ge=X(L,`stop`,te,d),_e=X(L,`stop`,S,d),ve=X(L,`stop`,ae,d),be=X(L,`stop`,e=>{z&&e.preventDefault(),ie&&ie(e)},d),xe=X(L,`start`,k,d),J=X(L,`stop`,se,d),Y=X(L,`stop`,O,d),we=X(L,`stop`,e=>{oe(e.target)||B(!1),x&&x(e)},!1),Te=D(e=>{H.current||=e.currentTarget,!h&&oe(e.target)&&(B(!0),T&&T(e)),C&&C(e)}),$={};N&&($.tabIndex=c?-1:A,c&&($[`aria-disabled`]=c),$.type=j);let Ee=w(t,H),De={...n,centerRipple:i,component:s,disabled:c,disableRipple:u,disableTouchRipple:d,focusRipple:f,suppressFocusVisible:h,tabIndex:A,focusVisible:z,internalDisabledThemeFocusVisible:v},Oe=Se(De);return(0,Q.jsxs)(Ce,{as:P,className:l(Oe.root,o),ownerState:De,onBlur:we,onClick:U,onContextMenu:ge,onFocus:Te,onKeyDown:W,onKeyUp:G,onMouseDown:he,onMouseLeave:be,onMouseUp:ve,onDragLeave:_e,onTouchEnd:J,onTouchMove:Y,onTouchStart:xe,ref:Ee,...N?$:K,...M,children:[a,q?(0,Q.jsx)(ye,{ref:R,center:i,...le}):null]})})})))()}export{Y as i,Te as n,J as r,we as t};