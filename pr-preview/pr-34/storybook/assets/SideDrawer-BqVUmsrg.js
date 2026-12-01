import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,d as n,i as r,l as i,s as a}from"./blocks-DuHbOixj.js";import{t as o}from"./jsx-runtime-MKhVqBIO.js";import{i as s,r as c}from"./react-DITjJg24.js";import{n as l,t as u}from"./SideDrawer.stories-rkhfhcwS.js";function d(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...s(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(a,{of:u}),`
`,(0,p.jsx)(n.h1,{id:`sidedrawer`,children:`SideDrawer`}),`
`,(0,p.jsx)(n.p,{children:`A side panel with a title, a close button, a scrolling body and an optional footer. Its width can be dragged and is remembered.`}),`
`,(0,p.jsx)(t,{}),`
`,(0,p.jsx)(r,{}),`
`,(0,p.jsx)(n.h2,{id:`use-it-for`,children:`Use it for`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsx)(n.li,{children:`Every side panel: the column chooser, the filters, the tags drawer.`}),`
`]}),`
`,(0,p.jsx)(n.h2,{id:`rules`,children:`Rules`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsx)(n.li,{children:`Use it for any panel that opens from the side, so they all share the header, the resize handle and the close behaviour.`}),`
`,(0,p.jsxs)(n.li,{children:[`Give each drawer its own `,(0,p.jsx)(n.code,{children:`storageKey`}),`. The width the user drags to is saved under it in local storage, and wins over `,(0,p.jsx)(n.code,{children:`initialWidth`}),` from then on. Double-clicking the handle goes back to `,(0,p.jsx)(n.code,{children:`initialWidth`}),`.`]}),`
`,(0,p.jsxs)(n.li,{children:[(0,p.jsx)(n.code,{children:`title`}),` names the panel for screen readers. Put buttons next to it in `,(0,p.jsx)(n.code,{children:`actions`}),`, and a search or toolbar under it in `,(0,p.jsx)(n.code,{children:`subheader`}),`.`]}),`
`,(0,p.jsxs)(n.li,{children:[`Put the panel's main action, like Reset, in `,(0,p.jsx)(n.code,{children:`footer`}),`.`]}),`
`,(0,p.jsxs)(n.li,{children:[`Set `,(0,p.jsx)(n.code,{children:`isCloseDisabled`}),` while a save is running, so the panel can't close halfway.`]}),`
`,(0,p.jsxs)(n.li,{children:[`Set `,(0,p.jsx)(n.code,{children:`isDocked`}),` to show it beside the page instead of over it, like the column chooser on wide screens.`]}),`
`,(0,p.jsxs)(n.li,{children:[(0,p.jsx)(n.code,{children:`anchor`}),` puts it on the `,(0,p.jsx)(n.code,{children:`right`}),` (the default) or the `,(0,p.jsx)(n.code,{children:`left`}),`. The resize handle and the border follow.`]}),`
`]}),`
`,(0,p.jsx)(n.h2,{id:`limits`,children:`Limits`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsx)(n.li,{children:`Docked, it has no backdrop and Escape doesn't close it.`}),`
`]}),`
`,(0,p.jsx)(i,{includePrimary:!1})]})}function f(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=o(),c(),n(),l()})))()}m();export{f as default};