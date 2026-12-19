import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{U as i,V as a,g as o,h as s,n as c}from"./useTheme-pDuL12dd.js";import{A as l,C as u,E as d,G as f,J as p,K as m,O as h,T as g,X as _,Y as v,q as y,w as ee,z as b}from"./useSlot-DjqzyB4B.js";import{a as x,c as S,d as C,f as w,h as T,i as E,l as te,m as D,o as ne,p as O,s as k,u as re}from"./createSimplePaletteValueFilter-Cp3VEqr8.js";import{n as ie}from"./isFocusVisible-CqN4mfET.js";function ae(e){let{focusableWhenDisabled:t,disabled:n,composite:r=!1,tabIndex:i=0,isNativeButton:a}=e,o=r&&t!==!1,s=r&&t===!1;return A.useMemo(()=>{let e={onKeyDown(e){n&&t&&e.key!==`Tab`&&e.preventDefault()}};return r||(e.tabIndex=i,!a&&n&&(e.tabIndex=t?i:-1)),(a&&(t||o)||!a&&n)&&(e[`aria-disabled`]=n),a&&(!t||s)&&(e.disabled=n),e},[r,n,t,o,s,a,i])}var A;function oe(){return(oe=t((()=>{A=e(n(),1)})))()}function se(e){let{nativeButton:t,nativeButtonProp:n,internalNativeButton:r=t,allowInferredHostMismatch:i=!1,disabled:a,type:o,hasFormAction:s=!1,tabIndex:c=0,focusableWhenDisabled:l,stopEventPropagation:u=!1,onBeforeKeyDown:d,onBeforeKeyUp:f}=e,p=j.useRef(null),m=l===!0,h=ae({focusableWhenDisabled:m,disabled:a,isNativeButton:t,tabIndex:c}),g=j.useCallback(()=>{let e=p.current;return e==null?t:e.tagName===`BUTTON`||!!(e.tagName===`A`&&e.href)},[t]),_=j.useMemo(()=>{let e=m?{}:{tabIndex:a?-1:c};return t?(e.type=o===void 0&&!s?`button`:o,m||(e.disabled=a)):(e.role=`button`,!m&&a&&(e[`aria-disabled`]=a)),m?{...e,...h}:e},[a,m,h,s,t,c,o]);return{getButtonProps:j.useCallback((e=M)=>{let{onClick:t,onKeyDown:n,onKeyUp:r,...i}=e,o=e=>{u&&e.stopPropagation(),a?e.preventDefault():t?.(e)},s=e=>{m&&h.onKeyDown(e),a||(d?.(e),n?.(e),e.target!==e.currentTarget||g()||(e.key===` `?e.preventDefault():e.key===`Enter`&&(e.preventDefault(),e.currentTarget.click())))},c=e=>{a||(f?.(e),r?.(e),e.target===e.currentTarget&&!g()&&e.key===` `&&!e.defaultPrevented&&e.currentTarget.click())};return{..._,...i,onClick:o,onKeyDown:s,onKeyUp:c}},[_,a,m,h,g,d,f,u]),rootRef:p}}var j,M;function N(){return(N=t((()=>{j=e(n(),1),oe(),M={}})))()}function ce(){return I.use()}function P(){let e,t,n=new Promise((n,r)=>{e=n,t=r});return n.resolve=e,n.reject=t,n}var F,I;function le(){return(le=t((()=>{F=e(n(),1),re(),I=class e{ref={current:null};shouldMount=!1;mounted=null;didMount=!1;setShouldMount=null;static create(){return new e}static use(){let t=C(e.create).current,[n,r]=F.useState(!1);return t.shouldMount=n,t.setShouldMount=r,F.useEffect(t.mountEffect,[n]),t}mount(){return this.mounted||(this.mounted=P(),this.shouldMount=!0,this.setShouldMount(this.shouldMount)),this.mounted}mountEffect=()=>{this.shouldMount&&!this.didMount&&(this.ref.current!==null&&(this.didMount=!0),this.mounted.resolve())};start(...e){this.mount().then(()=>this.ref.current?.start(...e))}stop(...e){this.mount().then(()=>this.ref.current?.stop(...e))}pulsate(...e){this.mount().then(()=>this.ref.current?.pulsate(...e))}}})))()}function L(e){let{className:t,classes:n,pulsate:r=!1,rippleX:i,rippleY:a,rippleSize:o,in:s,onExited:c,timeout:l}=e,[u,d]=R.useState(!1),f=x(),p=R.useRef(!1),m=R.useRef(c);m.current=c;let h=c!=null,g=v(t,n.ripple,n.rippleVisible,r&&n.ripplePulsate),_={width:o,height:o,top:-(o/2)+a,left:-(o/2)+i},y=v(n.child,u&&n.childLeaving,r&&n.childPulsate);return!s&&!u&&d(!0),R.useEffect(()=>{!s&&h?p.current||(p.current=!0,f.start(l,()=>{p.current=!1,m.current?.()})):(p.current=!1,f.clear())},[f,h,s,l]),(0,z.jsx)(`span`,{className:g,style:_,children:(0,z.jsx)(`span`,{className:y})})}var R,z;function B(){return(B=t((()=>{R=e(n(),1),_(),E(),z=r()})))()}var V;function H(){return(H=t((()=>{m(),V=f(`MuiTouchRipple`,[`root`,`ripple`,`rippleVisible`,`ripplePulsate`,`child`,`childLeaving`,`childPulsate`])})))()}function U(e,t){let n=new Set(t),r=new Map,i=[];for(let t of e)n.has(t)?i.length>0&&(r.set(t,i),i=[]):i.push(t);let a=[];for(let e of t){let t=r.get(e);t&&a.push(...t),a.push(e)}return a.push(...i),a}function ue({event:e,element:t,center:n}){let r=t?t.getBoundingClientRect():{width:0,height:0,left:0,top:0},i,a;if(n||e===void 0||e.clientX===0&&e.clientY===0||!e.clientX&&!e.touches)i=Math.round(r.width/2),a=Math.round(r.height/2);else{let{clientX:t,clientY:n}=e.touches&&e.touches.length>0?e.touches[0]:e;i=Math.round(t-r.left),a=Math.round(n-r.top)}let o;if(n)o=Math.sqrt((2*r.width**2+r.height**2)/3),o%2==0&&(o+=1);else{let e=Math.max(Math.abs((t?t.clientWidth:0)-i),i)*2+2,n=Math.max(Math.abs((t?t.clientHeight:0)-a),a)*2+2;o=Math.sqrt(e**2+n**2)}return{rippleX:i,rippleY:a,rippleSize:o}}function de(e){if(e.motion.reducedMotion===`always`)return null;let t=a`
    &.${V.rippleVisible} {
      animation-name: ${pe};
      animation-duration: ${K}ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
    }

    &.${V.ripplePulsate} {
      animation-duration: ${e.transitions.duration.shorter}ms;
    }

    & .${V.childLeaving} {
      animation-name: ${me};
      animation-duration: ${K}ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
    }

    & .${V.childPulsate} {
      animation-name: ${he};
      animation-duration: 2500ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
      animation-iteration-count: infinite;
      animation-delay: 200ms;
    }
  `;return e.motion.reducedMotion===`system`?a`
      @media (prefers-reduced-motion: no-preference) {
        ${t}
      }
    `:t}var W,G,K,q,J,fe,pe,me,he,ge,_e,ve;function ye(){return(ye=t((()=>{W=e(n(),1),_(),ne(),E(),h(),u(),B(),H(),w(),S(),G=r(),K=550,q={},J=[],fe=()=>{},pe=i`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`,me=i`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`,he=i`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`,ge=l(`span`,{name:`MuiTouchRipple`,slot:`Root`})({overflow:`hidden`,pointerEvents:`none`,position:`absolute`,zIndex:0,top:0,right:0,bottom:0,left:0,borderRadius:`inherit`}),_e=l(L,{name:`MuiTouchRipple`,slot:`Ripple`})`
  opacity: 0;
  position: absolute;

  &.${V.rippleVisible} {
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
  & .${V.child} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${V.childLeaving} {
    opacity: 0;
  }

  & .${V.childPulsate} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
  }

  ${({theme:e})=>de(e)}
`,ve=W.forwardRef(function(e,t){let n=ee({props:e,name:`MuiTouchRipple`}),r=c(),i=te(r.motion.reducedMotion,!1),{center:a=!1,classes:o=q,className:s,...l}=n,[u,d]=W.useState({items:J,order:J}),f=u.items,p=W.useRef(0),m=W.useRef(null),h=W.useRef(!1);k(()=>(h.current=!0,()=>{h.current=!1})),W.useEffect(()=>{m.current&&=(m.current(),null)},[f]);let g=W.useRef(!1),_=x(),y=W.useRef(null),b=W.useRef(null),S=O(e=>{h.current&&d(t=>{let n=t.items.filter(t=>t.key!==e);return{items:n,order:U(t.order.filter(t=>t!==e),n.filter(e=>!e.exiting).map(e=>e.key))}})}),C=O(e=>{let{pulsate:t,rippleX:n,rippleY:r,rippleSize:i,cb:a}=e,o=p.current;p.current+=1,d(e=>{let a=[...e.items,{key:o,pulsate:t,rippleX:n,rippleY:r,rippleSize:i,exiting:!1}];return{items:a,order:U(e.order,a.filter(e=>!e.exiting).map(e=>e.key))}}),m.current=a}),w=O((e=q,t=q,n=fe)=>{let{pulsate:r=!1,center:i=a||t.pulsate,fakeElement:o=!1}=t;if(e?.type===`mousedown`&&g.current){g.current=!1;return}e?.type===`touchstart`&&(g.current=!0);let{rippleX:s,rippleY:c,rippleSize:l}=ue({event:e,element:o?null:b.current,center:i});e?.touches?y.current===null&&(y.current=()=>{C({pulsate:r,rippleX:s,rippleY:c,rippleSize:l,cb:n})},_.start(80,()=>{y.current&&=(y.current(),null)})):C({pulsate:r,rippleX:s,rippleY:c,rippleSize:l,cb:n})}),T=O(()=>{w(q,{pulsate:!0})}),E=O((e,t)=>{_.clear(),e?.type===`touchend`&&y.current?(y.current(),y.current=null,_.start(0,()=>{E(e,t)})):(y.current=null,d(e=>{let t=e.items.findIndex(e=>!e.exiting);if(t===-1)return e;let n=e.items.slice();return n[t]={...n[t],exiting:!0},{items:n,order:U(e.order,n.filter(e=>!e.exiting).map(e=>e.key))}}),m.current=t)});W.useImperativeHandle(t,()=>({pulsate:T,start:w,stop:E}),[T,w,E]);let D=new Map(f.map(e=>[e.key,e])),ne=u.order.map(e=>D.get(e)).filter(Boolean);return(0,G.jsx)(ge,{className:v(V.root,o.root,s),ref:b,...l,children:ne.map(e=>(0,G.jsx)(_e,{classes:{ripple:v(o.ripple,V.ripple),rippleVisible:v(o.rippleVisible,V.rippleVisible),ripplePulsate:v(o.ripplePulsate,V.ripplePulsate),child:v(o.child,V.child),childLeaving:v(o.childLeaving,V.childLeaving),childPulsate:v(o.childPulsate,V.childPulsate)},timeout:i.shouldReduceMotion?0:K,pulsate:e.pulsate,rippleX:e.rippleX,rippleY:e.rippleY,rippleSize:e.rippleSize,in:!e.exiting,onExited:()=>S(e.key)},e.key))})})})))()}function be(e){return y(`MuiButtonBase`,e)}var Y;function X(){return(X=t((()=>{m(),p(),Y=f(`MuiButtonBase`,[`root`,`disabled`,`focusVisible`])})))()}function Z(e,t,n,r=!1){return O(i=>(n&&n(i),r||e[t](i),!0))}var Q,xe,Se,Ce,we;function Te(){return(Te=t((()=>{Q=e(n(),1),_(),h(),g(),u(),D(),w(),N(),le(),ye(),X(),s(),xe=r(),Se=e=>{let{disabled:t,focusVisible:n,focusVisibleClassName:r,suppressFocusVisible:i,classes:a}=e,o=b({root:[`root`,t&&`disabled`,n&&!i&&`focusVisible`]},be,a);return n&&!i&&r&&(o.root+=` ${r}`),o},Ce=l(`button`,{name:`MuiButtonBase`,slot:`Root`})(d(({theme:e})=>({display:`inline-flex`,alignItems:`center`,justifyContent:`center`,position:`relative`,boxSizing:`border-box`,WebkitTapHighlightColor:`transparent`,backgroundColor:`transparent`,outline:0,border:0,margin:0,borderRadius:0,padding:0,cursor:`pointer`,userSelect:`none`,verticalAlign:`middle`,MozAppearance:`none`,WebkitAppearance:`none`,textDecoration:`none`,color:`inherit`,"&::-moz-focus-inner":{borderStyle:`none`},[`&.${Y.disabled}`]:{pointerEvents:`none`,cursor:`default`},"@media print":{colorAdjust:`exact`},variants:[{props:{internalDisabledThemeFocusVisible:!1},style:e.focusVisible&&{...o,[`&.${Y.focusVisible}`]:e.focusVisible}}]}))),we=Q.forwardRef(function(e,t){let n=ee({props:e,name:`MuiButtonBase`}),{action:r,centerRipple:i=!1,children:a,className:o,component:s=`button`,disabled:c=!1,disableRipple:l=!1,disableTouchRipple:u=!1,focusRipple:d=!1,focusVisibleClassName:f,focusableWhenDisabled:p,suppressFocusVisible:m=!1,internalNativeButton:h,internalDisabledThemeFocusVisible:g=!1,LinkComponent:_=`a`,nativeButton:y,onBlur:b,onClick:x,onContextMenu:S,onDragLeave:C,onFocus:w,onFocusVisible:E,onKeyDown:te,onKeyUp:D,onMouseDown:ne,onMouseLeave:k,onMouseUp:re,onTouchEnd:ae,onTouchMove:A,onTouchStart:oe,tabIndex:j=0,TouchRippleProps:M,touchRippleRef:N,type:P,...F}=n,I=!!(F.href||F.to),le=!!F.formAction,L=s;L===`button`&&I&&(L=_);let R=typeof L==`string`?L===`button`:h??!1,z=y??R,B=ce(),V=T(B.ref,N),[H,U]=Q.useState(!1);(c||m)&&H&&U(!1);let ue=O(e=>{d&&!e.repeat&&H&&e.key===` `&&B.stop(e,()=>{B.start(e)})}),de=O(e=>{d&&e.key===` `&&H&&!e.defaultPrevented&&B.stop(e,()=>{B.pulsate(e)})}),{getButtonProps:W,rootRef:G}=se({nativeButton:z,nativeButtonProp:y,internalNativeButton:R,allowInferredHostMismatch:I||typeof L==`string`,disabled:c,type:P,hasFormAction:le,tabIndex:j,onBeforeKeyDown:ue,onBeforeKeyUp:de}),{onClick:K,onKeyDown:q,onKeyUp:J,...fe}=W({onClick:x,onKeyDown:te,onKeyUp:D});Q.useImperativeHandle(r,()=>({focusVisible:()=>{U(!0),G.current.focus()}}),[G]);let pe=B.shouldMount&&!l&&!c;Q.useEffect(()=>{H&&d&&!l&&B.pulsate()},[l,d,H,B]);let me=Z(B,`start`,ne,u),he=Z(B,`stop`,S,u),ge=Z(B,`stop`,C,u),_e=Z(B,`stop`,re,u),ye=Z(B,`stop`,e=>{H&&e.preventDefault(),k&&k(e)},u),be=Z(B,`start`,oe,u),Y=Z(B,`stop`,ae,u),X=Z(B,`stop`,A,u),we=Z(B,`stop`,e=>{ie(e.target)||U(!1),b&&b(e)},!1),Te=O(e=>{G.current||=e.currentTarget,!m&&ie(e.target)&&(U(!0),E&&E(e)),w&&w(e)}),$={};I&&($.tabIndex=c?-1:j,c&&($[`aria-disabled`]=c),$.type=P);let Ee=T(t,G),De={...n,centerRipple:i,component:s,disabled:c,disableRipple:l,disableTouchRipple:u,focusRipple:d,suppressFocusVisible:m,tabIndex:j,focusVisible:H,internalDisabledThemeFocusVisible:g},Oe=Se(De);return(0,xe.jsxs)(Ce,{as:L,className:v(Oe.root,o),ownerState:De,onBlur:we,onClick:K,onContextMenu:he,onFocus:Te,onKeyDown:q,onKeyUp:J,onMouseDown:me,onMouseLeave:ye,onMouseUp:_e,onDragLeave:ge,onTouchEnd:Y,onTouchMove:X,onTouchStart:be,ref:Ee,...I?$:fe,...F,children:[a,pe?(0,xe.jsx)(ve,{ref:V,center:i,...M}):null]})})})))()}export{X as i,Te as n,Y as r,we as t};