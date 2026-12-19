import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,d as n,l as r,s as i}from"./blocks-DuHbOixj.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{n as c,t as l}from"./SnackbarProvider.stories-zFDFF6Vh.js";function u(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...o(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{of:l}),`
`,(0,f.jsx)(n.h1,{id:`snackbarprovider`,children:`SnackbarProvider`}),`
`,(0,f.jsxs)(n.p,{children:[`Shows messages one at a time at the bottom of the screen. Any component sends one with `,(0,f.jsx)(n.code,{children:`useSnackbar()`}),`.`]}),`
`,(0,f.jsx)(t,{}),`
`,(0,f.jsx)(n.h2,{id:`use-it-for`,children:`Use it for`}),`
`,(0,f.jsxs)(n.ul,{children:[`
`,(0,f.jsx)(n.li,{children:`Every message to the user that isn't part of a form: a save that failed, values removed from the filter.`}),`
`]}),`
`,(0,f.jsx)(n.h2,{id:`rules`,children:`Rules`}),`
`,(0,f.jsxs)(n.ul,{children:[`
`,(0,f.jsxs)(n.li,{children:[`Call `,(0,f.jsx)(n.code,{children:`useSnackbar()`}),` and pass `,(0,f.jsx)(n.code,{children:`{ message, severity, cause }`}),`. `,(0,f.jsx)(n.code,{children:`severity`}),` defaults to `,(0,f.jsx)(n.code,{children:`error`}),`.`]}),`
`,(0,f.jsxs)(n.li,{children:[`Pass the caught error as `,(0,f.jsx)(n.code,{children:`cause`}),`. It's logged to the console, and the user only sees the message.`]}),`
`,(0,f.jsx)(n.li,{children:`Messages queue and show one after the other. A message already in the queue isn't added twice.`}),`
`,(0,f.jsx)(n.li,{children:`Each message closes after six seconds or with its close button. Clicking elsewhere doesn't close it.`}),`
`,(0,f.jsx)(n.li,{children:`The message renders in a portal that stays readable when dialogs and menus open or close, so screen readers still reach it, like after a save that failed in a form.`}),`
`]}),`
`,(0,f.jsx)(n.h2,{id:`limits`,children:`Limits`}),`
`,(0,f.jsxs)(n.ul,{children:[`
`,(0,f.jsx)(n.li,{children:`One message on screen at a time.`}),`
`,(0,f.jsx)(n.li,{children:`Messages can't hold buttons, like Undo.`}),`
`]}),`
`,(0,f.jsx)(r,{includePrimary:!1})]})}function d(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=a(),s(),n(),c()})))()}p();export{d as default};