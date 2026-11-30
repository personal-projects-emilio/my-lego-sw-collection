import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,d as n,i as r,l as i,s as a}from"./blocks-DuHbOixj.js";import{t as o}from"./jsx-runtime-MKhVqBIO.js";import{i as s,r as c}from"./react-DITjJg24.js";import{n as l,t as u}from"./TimelineField.stories-D2kl34Qo.js";function d(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...s(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(a,{of:u}),`
`,(0,p.jsx)(n.h1,{id:`timelinefield`,children:`TimelineField`}),`
`,(0,p.jsx)(n.p,{children:`Picks eras, trilogies and titles from the Star Wars timeline, in a panel that shows the whole timeline as a tree.`}),`
`,(0,p.jsx)(t,{}),`
`,(0,p.jsx)(r,{}),`
`,(0,p.jsx)(n.h2,{id:`use-it-for`,children:`Use it for`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsx)(n.li,{children:`The timeline of one set or minifig, in its form.`}),`
`]}),`
`,(0,p.jsx)(n.h2,{id:`rules`,children:`Rules`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsxs)(n.li,{children:[(0,p.jsx)(n.code,{children:`value`}),` is the picked timeline ids. `,(0,p.jsx)(n.code,{children:`onChange`}),` gets the new ids, keeping only the most specific entries.`]}),`
`,(0,p.jsxs)(n.li,{children:[`Pass `,(0,p.jsx)(n.code,{children:`inherited`}),` for entries an item gets from elsewhere, like a minifig from the sets it belongs to. They show as locked chips and locked buttons, with where they come from.`]}),`
`,(0,p.jsx)(n.li,{children:`A parent with only some children picked shows as partly picked.`}),`
`,(0,p.jsx)(n.li,{children:`The field opens on focus, click, Enter, Space or Arrow down. Arrow down moves into the panel, and Escape closes it and puts the focus back on the field.`}),`
`,(0,p.jsx)(n.li,{children:`Inside a dialog, the panel renders in the dialog so it stays above it.`}),`
`]}),`
`,(0,p.jsx)(n.h2,{id:`limits`,children:`Limits`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsx)(n.li,{children:`It reads the timeline from the query cache. Until it loads, there's nothing to pick.`}),`
`,(0,p.jsx)(n.li,{children:`It doesn't filter by typing; the field is read-only and the panel is the only way to pick.`}),`
`]}),`
`,(0,p.jsx)(i,{includePrimary:!1})]})}function f(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=o(),c(),n(),l()})))()}m();export{f as default};