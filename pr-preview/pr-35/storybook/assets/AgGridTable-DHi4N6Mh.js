import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,d as n,l as r,s as i}from"./blocks-DuHbOixj.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{n as c,t as l}from"./AgGridTable.stories-BoCtOxG6.js";function u(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...o(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{of:l}),`
`,(0,f.jsx)(n.h1,{id:`aggridtable`,children:`AgGridTable`}),`
`,(0,f.jsx)(n.p,{children:`The data grid of every collection page, on AG Grid, with the app's theme, column header menus, a Columns panel and an optional total row.`}),`
`,(0,f.jsx)(t,{}),`
`,(0,f.jsx)(n.h2,{id:`use-it-for`,children:`Use it for`}),`
`,(0,f.jsxs)(n.ul,{children:[`
`,(0,f.jsx)(n.li,{children:`Any list of items the user sorts, filters or arranges: sets, minifigs, loose minifigs, resale sets.`}),`
`]}),`
`,(0,f.jsx)(n.h2,{id:`rules`,children:`Rules`}),`
`,(0,f.jsxs)(n.ul,{children:[`
`,(0,f.jsxs)(n.li,{children:[`Build columns with the helpers in `,(0,f.jsx)(n.code,{children:`column`}),` (`,(0,f.jsx)(n.code,{children:`numberColDef`}),`, `,(0,f.jsx)(n.code,{children:`buildTagsColDef`}),`, `,(0,f.jsx)(n.code,{children:`buildTimelineColDef`}),`, `,(0,f.jsx)(n.code,{children:`buildActionsColDef`}),` and the cell renderers) instead of writing cell renderers again.`]}),`
`,(0,f.jsxs)(n.li,{children:[`Give it a `,(0,f.jsx)(n.code,{children:`columnLayoutId`}),` so the user can arrange the columns. The grid then adds the Columns tab and its drawer: show or hide columns, search them, drag them into order, and reset.`]}),`
`,(0,f.jsxs)(n.li,{children:[`Signed in, the layout (order, visibility, widths, pinning, sorting, total row) is saved for that user and that `,(0,f.jsx)(n.code,{children:`columnLayoutId`}),`. Logged out, it lasts until the page reloads.`]}),`
`,(0,f.jsxs)(n.li,{children:[`Give it a `,(0,f.jsx)(n.code,{children:`label`}),` naming the list, like `,(0,f.jsx)(n.code,{children:`Sets`}),`. The grid and its Columns tab sit in a region with that name, so screen reader users can jump to it.`]}),`
`,(0,f.jsxs)(n.li,{children:[`Pass `,(0,f.jsx)(n.code,{children:`getItemRowId`}),` as `,(0,f.jsx)(n.code,{children:`getRowId`}),` when rows have an `,(0,f.jsx)(n.code,{children:`id`}),`, so edits update rows in place.`]}),`
`,(0,f.jsxs)(n.li,{children:[`Reset columns asks first with `,(0,f.jsx)(n.code,{children:`ConfirmDialog`}),`, then puts the layout back to the column definitions. If the reset can't be saved, nothing changes and the dialog stays open.`]}),`
`,(0,f.jsxs)(n.li,{children:[`Spread `,(0,f.jsx)(n.code,{children:`useItemsFilter`}),`'s `,(0,f.jsx)(n.code,{children:`gridProps`}),` into the grid so it shares its filter with the `,(0,f.jsx)(n.code,{children:`ItemsFilterBar`}),`, and column headers can open a field's filter.`]}),`
`,(0,f.jsxs)(n.li,{children:[`Pass `,(0,f.jsx)(n.code,{children:`getTotalRow`}),` for a total row. It gets the rows left after filtering and returns the pinned bottom row. The column header menu turns it on and off.`]}),`
`]}),`
`,(0,f.jsx)(n.h2,{id:`limits`,children:`Limits`}),`
`,(0,f.jsxs)(n.ul,{children:[`
`,(0,f.jsxs)(n.li,{children:[`On wide screens the Columns drawer sits beside the grid. Below the `,(0,f.jsx)(n.code,{children:`md`}),` breakpoint it opens over it.`]}),`
`,(0,f.jsx)(n.li,{children:`Columns with a locked position show a lock in the Columns drawer and can't be dragged.`}),`
`,(0,f.jsx)(n.li,{children:`Both stories use the Sets grid with the mock collection.`}),`
`]}),`
`,(0,f.jsx)(r,{includePrimary:!1})]})}function d(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=a(),s(),n(),c()})))()}p();export{d as default};