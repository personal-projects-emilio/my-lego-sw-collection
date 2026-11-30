import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,d as n,i as r,l as i,s as a}from"./blocks-DuHbOixj.js";import{t as o}from"./jsx-runtime-MKhVqBIO.js";import{i as s,r as c}from"./react-DITjJg24.js";import{n as l,t as u}from"./ConfirmDialog.stories-Cm2f2S5D.js";function d(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...s(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(a,{of:u}),`
`,(0,p.jsx)(n.h1,{id:`confirmdialog`,children:`ConfirmDialog`}),`
`,(0,p.jsx)(n.p,{children:`A small dialog that asks before a destructive action: a title, an optional message, Cancel and a red confirm button.`}),`
`,(0,p.jsx)(t,{}),`
`,(0,p.jsx)(r,{}),`
`,(0,p.jsx)(n.h2,{id:`use-it-for`,children:`Use it for`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsx)(n.li,{children:`Anything that deletes or resets data: resetting the columns, deleting a tag.`}),`
`]}),`
`,(0,p.jsx)(n.h2,{id:`rules`,children:`Rules`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsxs)(n.li,{children:[`Phrase the `,(0,p.jsx)(n.code,{children:`title`}),` as a question (“Reset the columns?”) and the `,(0,p.jsx)(n.code,{children:`confirmLabel`}),` as the action (“Reset”).`]}),`
`,(0,p.jsxs)(n.li,{children:[`Use `,(0,p.jsx)(n.code,{children:`message`}),` to say what will be lost.`]}),`
`,(0,p.jsxs)(n.li,{children:[`The caller owns `,(0,p.jsx)(n.code,{children:`open`}),`. `,(0,p.jsx)(n.code,{children:`onConfirm`}),` doesn't close the dialog: close it yourself once the action is done.`]}),`
`,(0,p.jsxs)(n.li,{children:[`Set `,(0,p.jsx)(n.code,{children:`isPending`}),` while the action runs. The confirm button shows a spinner, Cancel is disabled and the dialog can't be closed.`]}),`
`]}),`
`,(0,p.jsx)(n.h2,{id:`limits`,children:`Limits`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsxs)(n.li,{children:[`The confirm button is always red. For a choice that isn't destructive, use a plain MUI `,(0,p.jsx)(n.code,{children:`Dialog`}),`.`]}),`
`,(0,p.jsx)(n.li,{children:`No form fields inside. For input, build a form dialog.`}),`
`]}),`
`,(0,p.jsx)(i,{includePrimary:!1})]})}function f(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=o(),c(),n(),l()})))()}m();export{f as default};