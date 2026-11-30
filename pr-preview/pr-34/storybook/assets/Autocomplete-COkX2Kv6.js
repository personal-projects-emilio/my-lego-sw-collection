import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,d as n,i as r,l as i,s as a}from"./blocks-DuHbOixj.js";import{t as o}from"./jsx-runtime-MKhVqBIO.js";import{i as s,r as c}from"./react-DITjJg24.js";import{n as l,t as u}from"./Autocomplete.stories-IXoF19yJ.js";function d(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...s(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(a,{of:u}),`
`,(0,p.jsx)(n.h1,{id:`autocomplete`,children:`Autocomplete`}),`
`,(0,p.jsx)(n.p,{children:`An autocomplete over a list of strings, single or multiple, that can also take new values.`}),`
`,(0,p.jsx)(t,{}),`
`,(0,p.jsx)(r,{}),`
`,(0,p.jsx)(n.h2,{id:`use-it-for`,children:`Use it for`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsx)(n.li,{children:`Picking from a known list of strings, like a subtheme or a character name.`}),`
`,(0,p.jsxs)(n.li,{children:[`Lists that can grow, with `,(0,p.jsx)(n.code,{children:`freeSolo`}),`: typing a value that isn't there offers it as a new option.`]}),`
`]}),`
`,(0,p.jsx)(n.h2,{id:`rules`,children:`Rules`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsxs)(n.li,{children:[(0,p.jsx)(n.code,{children:`onChange`}),` gets the value, not an event: a string or `,(0,p.jsx)(n.code,{children:`null`}),` when single, a string array when `,(0,p.jsx)(n.code,{children:`multiple`}),`.`]}),`
`,(0,p.jsx)(n.li,{children:`Multiple values come back without duplicates and sorted, so don't rely on the order they were picked in.`}),`
`,(0,p.jsx)(n.li,{children:`Options already picked are disabled, so nothing is picked twice.`}),`
`,(0,p.jsxs)(n.li,{children:[`Use `,(0,p.jsx)(n.code,{children:`textFieldProps`}),` for the label, helper text, error and placeholder.`]}),`
`,(0,p.jsxs)(n.li,{children:[`For tags, use `,(0,p.jsx)(n.code,{children:`TagsAutocomplete`}),`, which knows the tag tree.`]}),`
`]}),`
`,(0,p.jsx)(n.h2,{id:`limits`,children:`Limits`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsxs)(n.li,{children:[`Options are plain strings. For objects, use MUI's `,(0,p.jsx)(n.code,{children:`Autocomplete`}),` directly.`]}),`
`,(0,p.jsx)(n.li,{children:`The list opens on focus and the first option is highlighted, so Enter always picks something when there is a match.`}),`
`]}),`
`,(0,p.jsx)(i,{includePrimary:!1})]})}function f(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=o(),c(),n(),l()})))()}m();export{f as default};