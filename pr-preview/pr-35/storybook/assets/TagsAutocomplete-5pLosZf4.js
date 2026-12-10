import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,d as n,i as r,l as i,s as a}from"./blocks-DuHbOixj.js";import{t as o}from"./jsx-runtime-MKhVqBIO.js";import{i as s,r as c}from"./react-DITjJg24.js";import{n as l,t as u}from"./TagsAutocomplete.stories-D02B5vFA.js";function d(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...s(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(a,{of:u}),`
`,(0,p.jsx)(n.h1,{id:`tagsautocomplete`,children:`TagsAutocomplete`}),`
`,(0,p.jsx)(n.p,{children:`Picks tags from the tag vocabulary, shown as a tree grouped by root tag, with a button that opens the tags drawer.`}),`
`,(0,p.jsx)(t,{}),`
`,(0,p.jsx)(r,{}),`
`,(0,p.jsx)(n.h2,{id:`use-it-for`,children:`Use it for`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsxs)(n.li,{children:[(0,p.jsx)(n.code,{children:`store`}),` mode: the tags of one set or minifig, in its form.`]}),`
`,(0,p.jsxs)(n.li,{children:[(0,p.jsx)(n.code,{children:`filter`}),` mode: the tags filter, where a parent tag matches all its children.`]}),`
`]}),`
`,(0,p.jsx)(n.h2,{id:`rules`,children:`Rules`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsxs)(n.li,{children:[(0,p.jsx)(n.code,{children:`value`}),` is the stored tag ids. `,(0,p.jsx)(n.code,{children:`onChange`}),` gets the new ids, already cleaned up: only the most specific tags are kept, so picking a child drops its parent.`]}),`
`,(0,p.jsxs)(n.li,{children:[`Set `,(0,p.jsx)(n.code,{children:`itemType`}),` to `,(0,p.jsx)(n.code,{children:`sets`}),` or `,(0,p.jsx)(n.code,{children:`minifigs`}),` so only tags meant for that kind of item can be picked.`]}),`
`,(0,p.jsxs)(n.li,{children:[`Pass `,(0,p.jsx)(n.code,{children:`inheritedTags`}),` for tags an item gets from elsewhere, like a minifig from the sets it belongs to. They show as chips that can't be removed, with the reason in a tooltip.`]}),`
`,(0,p.jsx)(n.li,{children:`Options implied by a tag already picked are disabled, with the reason next to them.`}),`
`,(0,p.jsxs)(n.li,{children:[`In `,(0,p.jsx)(n.code,{children:`store`}),` mode the edit button sits at the start of the field and opens the tags drawer, so the field must sit inside `,(0,p.jsx)(n.code,{children:`TagsDrawerProvider`}),`. The app root already has it.`]}),`
`]}),`
`,(0,p.jsx)(n.h2,{id:`limits`,children:`Limits`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsx)(n.li,{children:`It reads the tags from the query cache. Until they load, there are no options.`}),`
`,(0,p.jsxs)(n.li,{children:[`It removes ids that aren't in the vocabulary any more, by calling `,(0,p.jsx)(n.code,{children:`onChange`}),` on its own.`]}),`
`,(0,p.jsx)(n.li,{children:`After three chips, the rest collapse into a “+N” chip with the full list in a tooltip.`}),`
`]}),`
`,(0,p.jsx)(i,{includePrimary:!1})]})}function f(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=o(),c(),n(),l()})))()}m();export{f as default};