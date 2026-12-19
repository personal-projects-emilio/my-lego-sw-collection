import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,d as n,i as r,l as i,s as a}from"./blocks-DuHbOixj.js";import{t as o}from"./jsx-runtime-MKhVqBIO.js";import{i as s,r as c}from"./react-DITjJg24.js";import{n as l,t as u}from"./Menu.stories-DVKqRmAL.js";function d(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...s(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(a,{of:u}),`
`,(0,p.jsx)(n.h1,{id:`menu`,children:`Menu`}),`
`,(0,p.jsx)(n.p,{children:`A menu built from a list of item definitions: actions, radios, switches, links, submenus and dividers.`}),`
`,(0,p.jsx)(t,{}),`
`,(0,p.jsx)(r,{}),`
`,(0,p.jsx)(n.h2,{id:`use-it-for`,children:`Use it for`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsx)(n.li,{children:`Every menu in the app: the column header menu, a tag's menu in the tags drawer, the burger navigation.`}),`
`,(0,p.jsxs)(n.li,{children:[`Context menus at the pointer, with `,(0,p.jsx)(n.code,{children:`anchor`}),` set to `,(0,p.jsx)(n.code,{children:`{ top, left }`}),`.`]}),`
`]}),`
`,(0,p.jsx)(n.h2,{id:`rules`,children:`Rules`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsxs)(n.li,{children:[`Build menus from `,(0,p.jsx)(n.code,{children:`items`}),`, never from MUI `,(0,p.jsx)(n.code,{children:`MenuItem`}),`s, so every menu looks and behaves the same.`]}),`
`,(0,p.jsxs)(n.li,{children:[`The menu is open while `,(0,p.jsx)(n.code,{children:`anchor`}),` is set. Set it to the clicked element or a position, and back to `,(0,p.jsx)(n.code,{children:`undefined`}),` in `,(0,p.jsx)(n.code,{children:`onClose`}),`. The story opens it from a button, as the app does.`]}),`
`,(0,p.jsxs)(n.li,{children:[`Pass `,(0,p.jsx)(n.code,{children:`aria-labelledby`}),` with the id of the button that opens the menu; it labels the menu list.`]}),`
`,(0,p.jsxs)(n.li,{children:[`Give every item a unique `,(0,p.jsx)(n.code,{children:`key`}),`.`]}),`
`,(0,p.jsx)(n.li,{children:`Actions, radios and links close the menu when clicked. Switches keep it open, so several can be flipped in a row.`}),`
`,(0,p.jsxs)(n.li,{children:[`Mark delete and reset actions `,(0,p.jsx)(n.code,{children:`destructive`}),`, which shows them in red. Put them last, after a divider.`]}),`
`,(0,p.jsxs)(n.li,{children:[`Use a `,(0,p.jsx)(n.code,{children:`submenu`}),` for a group of choices, like the sort options. It opens on hover, on click or with ArrowRight. ArrowLeft or Escape closes it, and a second Escape closes the menu. Moving to another item of the menu closes it too.`]}),`
`,(0,p.jsxs)(n.li,{children:[(0,p.jsx)(n.code,{children:`link`}),` items take a route id (`,(0,p.jsx)(n.code,{children:`to: '/sets'`}),`) and an optional `,(0,p.jsx)(n.code,{children:`search`}),` update.`]}),`
`]}),`
`,(0,p.jsx)(n.h2,{id:`limits`,children:`Limits`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsxs)(n.li,{children:[(0,p.jsx)(n.code,{children:`shortcut`}),` is only a hint shown on the right. It doesn't bind a key.`]}),`
`,(0,p.jsxs)(n.li,{children:[`Switch items take no icon: the switch is the icon. It is only drawn: the item is the `,(0,p.jsx)(n.code,{children:`menuitemcheckbox`}),`, and a click on the switch goes to the item.`]}),`
`]}),`
`,(0,p.jsx)(i,{includePrimary:!1})]})}function f(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=o(),c(),n(),l()})))()}m();export{f as default};