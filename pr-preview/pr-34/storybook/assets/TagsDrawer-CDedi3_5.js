import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,d as n,i as r,l as i,s as a}from"./blocks-DuHbOixj.js";import{t as o}from"./jsx-runtime-MKhVqBIO.js";import{i as s,r as c}from"./react-DITjJg24.js";import{n as l,t as u}from"./TagsDrawer.stories-CycNdnRz.js";function d(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...s(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(a,{of:u}),`
`,(0,p.jsx)(n.h1,{id:`tagsdrawer`,children:`TagsDrawer`}),`
`,(0,p.jsx)(n.p,{children:`The editor for the tag vocabulary: a tree of tags that can be added, renamed, moved and deleted.`}),`
`,(0,p.jsx)(t,{}),`
`,(0,p.jsx)(r,{}),`
`,(0,p.jsx)(n.h2,{id:`use-it-for`,children:`Use it for`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsxs)(n.li,{children:[`Editing the tag vocabulary that `,(0,p.jsx)(n.code,{children:`TagsAutocomplete`}),`, the tags column and the tags filter all use.`]}),`
`]}),`
`,(0,p.jsx)(n.h2,{id:`rules`,children:`Rules`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsxs)(n.li,{children:[`Never render it yourself. `,(0,p.jsx)(n.code,{children:`TagsDrawerProvider`}),` in the layout renders it, and `,(0,p.jsx)(n.code,{children:`TagsDrawerButton`}),` or `,(0,p.jsx)(n.code,{children:`useOpenTagsDrawer()`}),` opens it.`]}),`
`,(0,p.jsx)(n.li,{children:`As the owner, every edit is saved at once. For anyone else, edits only change the data in memory, like the set and minifig forms, and are gone after a reload.`}),`
`,(0,p.jsx)(n.li,{children:`The last edit can be undone from the drawer.`}),`
`,(0,p.jsx)(n.li,{children:`Deleting a tag goes through a confirmation that says how many items use it.`}),`
`,(0,p.jsx)(n.li,{children:`Some tags are protected and can't be deleted, like the Other root and the seasonal tag.`}),`
`]}),`
`,(0,p.jsx)(i,{includePrimary:!1})]})}function f(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=o(),c(),n(),l()})))()}m();export{f as default};