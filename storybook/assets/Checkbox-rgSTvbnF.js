import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,d as n,i as r,l as i,s as a}from"./blocks-DuHbOixj.js";import{t as o}from"./jsx-runtime-MKhVqBIO.js";import{i as s,r as c}from"./react-DITjJg24.js";import{n as l,t as u}from"./Checkbox.stories-Br-fSe9C.js";function d(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...s(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(a,{of:u}),`
`,(0,p.jsx)(n.h1,{id:`checkbox`,children:`Checkbox`}),`
`,(0,p.jsxs)(n.p,{children:[`A labelled checkbox with an optional third state, `,(0,p.jsx)(n.code,{children:`null`}),`, for “any”.`]}),`
`,(0,p.jsx)(t,{}),`
`,(0,p.jsx)(r,{}),`
`,(0,p.jsx)(n.h2,{id:`use-it-for`,children:`Use it for`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsxs)(n.li,{children:[`On and off fields in react-hook-form forms, like Retired in the resale set form. Spread the controller `,(0,p.jsx)(n.code,{children:`field`}),` into it.`]}),`
`,(0,p.jsxs)(n.li,{children:[`Yes, no or any choices, with `,(0,p.jsx)(n.code,{children:`isIndeterminate`}),`. No screen uses that yet.`]}),`
`]}),`
`,(0,p.jsx)(n.h2,{id:`rules`,children:`Rules`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsxs)(n.li,{children:[(0,p.jsx)(n.code,{children:`onChange`}),` gets the new value, not an event.`]}),`
`,(0,p.jsxs)(n.li,{children:[`With `,(0,p.jsx)(n.code,{children:`isIndeterminate`}),`, a click cycles `,(0,p.jsx)(n.code,{children:`false`}),` → `,(0,p.jsx)(n.code,{children:`null`}),` (dash) → `,(0,p.jsx)(n.code,{children:`true`}),` → `,(0,p.jsx)(n.code,{children:`false`}),`. Without it, `,(0,p.jsx)(n.code,{children:`null`}),` reads as unchecked.`]}),`
`,(0,p.jsxs)(n.li,{children:[`Always give a `,(0,p.jsx)(n.code,{children:`label`}),`. It's the accessible name and the click target.`]}),`
`]}),`
`,(0,p.jsx)(n.h2,{id:`limits`,children:`Limits`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsx)(n.li,{children:`No helper text or error state. In a form, show the error next to it yourself.`}),`
`,(0,p.jsxs)(n.li,{children:[(0,p.jsx)(n.code,{children:`isIndeterminate`}),` is a third value the user can pick, “any”. A “some are checked” state that the user can't pick, like Show all columns in the column chooser, is a different thing: use MUI's `,(0,p.jsx)(n.code,{children:`Checkbox`}),` with its `,(0,p.jsx)(n.code,{children:`indeterminate`}),` prop there.`]}),`
`,(0,p.jsxs)(n.li,{children:[`No bare checkbox: a checkbox without a visible label, like the rows of the column chooser, is MUI's `,(0,p.jsx)(n.code,{children:`Checkbox`}),` with an `,(0,p.jsx)(n.code,{children:`aria-label`}),`.`]}),`
`]}),`
`,(0,p.jsx)(i,{includePrimary:!1})]})}function f(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=o(),c(),n(),l()})))()}m();export{f as default};