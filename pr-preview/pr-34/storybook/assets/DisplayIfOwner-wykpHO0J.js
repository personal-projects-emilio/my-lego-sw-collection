import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,d as n,i as r,s as i}from"./blocks-DuHbOixj.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{n as c,t as l}from"./DisplayIfOwner.stories-Cpxx9_3k.js";function u(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...o(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{of:l}),`
`,(0,f.jsx)(n.h1,{id:`displayifowner`,children:`DisplayIfOwner`}),`
`,(0,f.jsx)(n.p,{children:`Renders its children only for the owner, and nothing for anyone else.`}),`
`,(0,f.jsx)(t,{}),`
`,(0,f.jsx)(r,{}),`
`,(0,f.jsx)(n.h2,{id:`use-it-for`,children:`Use it for`}),`
`,(0,f.jsxs)(n.ul,{children:[`
`,(0,f.jsx)(n.li,{children:`Owner-only parts of a page: the Brickset import, the prices of a set.`}),`
`]}),`
`,(0,f.jsx)(n.h2,{id:`rules`,children:`Rules`}),`
`,(0,f.jsxs)(n.ul,{children:[`
`,(0,f.jsx)(n.li,{children:`Wrap the owner-only part and nothing else. It adds no element of its own.`}),`
`,(0,f.jsxs)(n.li,{children:[`The owner is the account with the `,(0,f.jsx)(n.code,{children:`owner`}),` custom claim, read from its ID token. Switch the Role toolbar to see the other roles get nothing.`]}),`
`,(0,f.jsxs)(n.li,{children:[`For a whole page, return a `,(0,f.jsx)(n.code,{children:`Navigate`}),` on `,(0,f.jsx)(n.code,{children:`isOwner`}),` from `,(0,f.jsx)(n.code,{children:`useAuth`}),` instead: an empty page is no use.`]}),`
`]}),`
`,(0,f.jsx)(n.h2,{id:`limits`,children:`Limits`}),`
`,(0,f.jsxs)(n.ul,{children:[`
`,(0,f.jsx)(n.li,{children:`It only hides UI. The Firebase rules are what keep the owner's data safe.`}),`
`]})]})}function d(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=a(),s(),n(),c()})))()}p();export{d as default};