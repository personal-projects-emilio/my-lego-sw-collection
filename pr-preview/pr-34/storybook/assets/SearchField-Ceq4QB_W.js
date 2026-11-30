import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,d as n,i as r,l as i,s as a}from"./blocks-DuHbOixj.js";import{t as o}from"./jsx-runtime-MKhVqBIO.js";import{i as s,r as c}from"./react-DITjJg24.js";import{n as l,t as u}from"./SearchField.stories-BhLLIzb-.js";function d(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...s(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(a,{of:u}),`
`,(0,p.jsx)(n.h1,{id:`searchfield`,children:`SearchField`}),`
`,(0,p.jsx)(n.p,{children:`A small text field with a search icon and a clear button that appears once there is text.`}),`
`,(0,p.jsx)(t,{}),`
`,(0,p.jsx)(r,{}),`
`,(0,p.jsx)(n.h2,{id:`use-it-for`,children:`Use it for`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsx)(n.li,{children:`Filtering a list in place: the grid search, the column chooser, the tags drawer.`}),`
`]}),`
`,(0,p.jsx)(n.h2,{id:`rules`,children:`Rules`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsxs)(n.li,{children:[`It's controlled: pass `,(0,p.jsx)(n.code,{children:`value`}),` and store what `,(0,p.jsx)(n.code,{children:`onChange`}),` gives you.`]}),`
`,(0,p.jsxs)(n.li,{children:[`Put it in a `,(0,p.jsx)(n.code,{children:`<search>`}),` element, or a container with `,(0,p.jsx)(n.code,{children:`role="search"`}),`, owned by the caller. Keep other controls outside that element.`]}),`
`,(0,p.jsxs)(n.li,{children:[(0,p.jsx)(n.code,{children:`label`}),` also names the clear button (“Clear search columns”), so make it say what is searched.`]}),`
`,(0,p.jsx)(n.li,{children:`A long value ends in an ellipsis while the field isn't focused, and hovering shows the full value in a tooltip.`}),`
`,(0,p.jsx)(n.li,{children:`Escape and the clear button both empty it and put the focus back in the field.`}),`
`]}),`
`,(0,p.jsx)(n.h2,{id:`limits`,children:`Limits`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsxs)(n.li,{children:[`No debounce: `,(0,p.jsx)(n.code,{children:`onChange`}),` fires on every key.`]}),`
`,(0,p.jsx)(n.li,{children:`Always small and outlined.`}),`
`]}),`
`,(0,p.jsx)(i,{includePrimary:!1})]})}function f(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=o(),c(),n(),l()})))()}m();export{f as default};