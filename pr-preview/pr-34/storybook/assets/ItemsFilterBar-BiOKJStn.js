import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,d as n,i as r,l as i,s as a}from"./blocks-DuHbOixj.js";import{t as o}from"./jsx-runtime-MKhVqBIO.js";import{i as s,r as c}from"./react-DITjJg24.js";import{n as l,t as u}from"./ItemsFilterBar.stories-BTwLyFC2.js";function d(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...s(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(a,{of:u}),`
`,(0,p.jsx)(n.h1,{id:`itemsfilterbar`,children:`ItemsFilterBar`}),`
`,(0,p.jsx)(n.p,{children:`The filter row above a grid: a search field, a Filters button that opens the filter drawer, and a chip for each active filter.`}),`
`,(0,p.jsx)(t,{}),`
`,(0,p.jsx)(r,{}),`
`,(0,p.jsx)(n.h2,{id:`use-it-for`,children:`Use it for`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsx)(n.li,{children:`The filter of every collection page: minifigs, loose minifigs, sets, resale sets.`}),`
`]}),`
`,(0,p.jsx)(n.h2,{id:`rules`,children:`Rules`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsxs)(n.li,{children:[`Don't wire it by hand. Call `,(0,p.jsx)(n.code,{children:`useItemsFilter`}),` in the page and spread its `,(0,p.jsx)(n.code,{children:`barProps`}),` into the bar and its `,(0,p.jsx)(n.code,{children:`gridProps`}),` into `,(0,p.jsx)(n.code,{children:`AgGridTable`}),`. The bar and the grid then share one filter.`]}),`
`,(0,p.jsx)(n.li,{children:`The filter lives in the URL search, so a filtered page can be shared or bookmarked.`}),`
`,(0,p.jsx)(n.li,{children:`Signed in, the filter is also saved for the user and restored when they sign in again.`}),`
`,(0,p.jsx)(n.li,{children:`Values that no longer exist, like a deleted tag, are removed from the filter with a warning snackbar. The Removed values story shows it.`}),`
`,(0,p.jsx)(n.li,{children:`A chip can be edited, turned off without losing its value, or removed. The clear button removes them all.`}),`
`,(0,p.jsxs)(n.li,{children:[`Column headers open a field's editor through `,(0,p.jsx)(n.code,{children:`request`}),`, which `,(0,p.jsx)(n.code,{children:`useItemsFilter`}),` provides.`]}),`
`]}),`
`,(0,p.jsx)(n.h2,{id:`limits`,children:`Limits`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsxs)(n.li,{children:[`Only the fields in `,(0,p.jsx)(n.code,{children:`fields`}),` can be filtered, and each needs its options in `,(0,p.jsx)(n.code,{children:`mapFieldsToOptions`}),` unless it's tags, timeline or yes or no.`]}),`
`]}),`
`,(0,p.jsx)(i,{includePrimary:!1})]})}function f(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=o(),c(),n(),l()})))()}m();export{f as default};