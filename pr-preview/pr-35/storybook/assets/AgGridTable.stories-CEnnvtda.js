import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{p as r,t as i}from"./hooks-BQcfqQis.js";import{n as a,o}from"./useItemsFilter-L7v2CMgd.js";import{_ as s,h as c}from"./TagsDrawer-CrrqJyUL.js";import{c as l,d as u,f as d,l as f,m as p,o as m,p as h,s as g,u as _}from"./iframe-CqEnJ6Wd.js";function v(){return(v=e((()=>{u()})))()}var y=t({Default:()=>k,TotalRow:()=>j,__namedExportsOrder:()=>M,default:()=>D}),b,x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{d(),v(),i(),c(),f(),m(),h(),b=n(),{expect:x,screen:S,userEvent:C,waitFor:w,within:T}=__STORYBOOK_MODULE_TEST__,E=()=>{let{setsList:e}=r(),t=s(),n=a({config:g,items:e});return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(_,{addLabel:`Add set`,addTo:`/sets/add`,children:(0,b.jsx)(o,{...n.barProps})}),(0,b.jsx)(p,{columnLayoutId:`sets`,label:`Sets`,columnDefs:t,defaultColDef:l,...n.gridProps,rowData:e})]})},D={component:E,parameters:{docs:{story:{height:`600px`}},layout:`fullscreen`}},O=e=>S.queryByRole(`button`,{name:`${e} column menu`}),k={play:async({canvas:e,step:t})=>{await t(`The Columns tab opens the drawer`,async()=>{await C.click(await e.findByRole(`button`,{name:`Columns`})),await x(await S.findByRole(`checkbox`,{name:`Show all columns`})).toBeChecked()});let n=e=>S.getByRole(`checkbox`,{name:e});await t(`Unchecking a column hides it`,async()=>{await C.click(n(`Subtheme`)),await w(()=>x(O(`Subtheme`)).not.toBeInTheDocument()),await x(n(`Show all columns`)).toHaveAttribute(`data-indeterminate`,`true`)}),await t(`Search narrows the list`,async()=>{let e=S.getByRole(`textbox`,{name:`Search columns`});await C.type(e,`tag`),await x(n(`Tags`)).toBeInTheDocument(),await x(S.queryByRole(`checkbox`,{name:`Name`})).not.toBeInTheDocument(),await C.click(S.getByRole(`button`,{name:`Clear search columns`}))}),await t(`Show all brings every column back`,async()=>{await C.click(n(`Show all columns`)),await w(()=>x(O(`Subtheme`)).toBeVisible())}),await t(`Reset columns asks first, then restores the layout`,async()=>{await C.click(n(`Name`)),await w(()=>x(O(`Name`)).not.toBeInTheDocument()),await C.click(S.getByRole(`button`,{name:`Reset columns`}));let e=T(await S.findByRole(`dialog`));await C.click(e.getByRole(`button`,{name:`Reset`})),await w(()=>x(O(`Name`)).toBeVisible())})}},A=({container:e,colId:t})=>e.querySelector(`.ag-row-pinned [col-id="${t}"]`),j={play:async({canvas:e,canvasElement:t,step:n})=>{let r=e=>A({container:t,colId:e})?.textContent?.replace(/\s/g,` `);await n(`The total row sums every row`,async()=>{await w(()=>x(r(`content.partsQuantity`)).toBe(`1 674`)),await x(r(`id`)).toBe(`6`)}),await n(`It follows the filter`,async()=>{await C.type(e.getByRole(`textbox`,{name:`Search`}),`X-wing`),await w(()=>x(r(`content.partsQuantity`)).toBe(`474`)),await x(r(`id`)).toBe(`1`),await C.click(e.getByRole(`button`,{name:`Clear search`})),await w(()=>x(r(`content.partsQuantity`)).toBe(`1 674`))}),await n(`The column menu turns it off and on`,async()=>{let e=async()=>{let e=O(`Parts Qty`);if(!e)throw Error(`No Parts Qty column menu`);await C.click(e),await C.click(await S.findByRole(`menuitemcheckbox`,{name:`Show total row`})),await C.keyboard(`{Escape}`)};await e(),await w(()=>x(A({container:t,colId:`content.partsQuantity`})).not.toBeInTheDocument()),await e(),await w(()=>x(r(`content.partsQuantity`)).toBe(`1 674`))})}},M=[`Default`,`TotalRow`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    step
  }) => {
    await step('The Columns tab opens the drawer', async () => {
      await userEvent.click(await canvas.findByRole('button', {
        name: 'Columns'
      }));
      await expect(await screen.findByRole('checkbox', {
        name: 'Show all columns'
      })).toBeChecked();
    });
    const getCheckbox = (name: string) => screen.getByRole('checkbox', {
      name
    });
    await step('Unchecking a column hides it', async () => {
      await userEvent.click(getCheckbox('Subtheme'));
      await waitFor(() => expect(getColumnMenu('Subtheme')).not.toBeInTheDocument());
      await expect(getCheckbox('Show all columns')).toHaveAttribute('data-indeterminate', 'true');
    });
    await step('Search narrows the list', async () => {
      const search = screen.getByRole('textbox', {
        name: 'Search columns'
      });
      await userEvent.type(search, 'tag');
      await expect(getCheckbox('Tags')).toBeInTheDocument();
      await expect(screen.queryByRole('checkbox', {
        name: 'Name'
      })).not.toBeInTheDocument();
      await userEvent.click(screen.getByRole('button', {
        name: 'Clear search columns'
      }));
    });
    await step('Show all brings every column back', async () => {
      await userEvent.click(getCheckbox('Show all columns'));
      await waitFor(() => expect(getColumnMenu('Subtheme')).toBeVisible());
    });
    await step('Reset columns asks first, then restores the layout', async () => {
      await userEvent.click(getCheckbox('Name'));
      await waitFor(() => expect(getColumnMenu('Name')).not.toBeInTheDocument());
      await userEvent.click(screen.getByRole('button', {
        name: 'Reset columns'
      }));
      const dialog = within(await screen.findByRole('dialog'));
      await userEvent.click(dialog.getByRole('button', {
        name: 'Reset'
      }));
      await waitFor(() => expect(getColumnMenu('Name')).toBeVisible());
    });
  }
}`,...k.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    canvasElement,
    step
  }) => {
    const getTotal = (colId: string) => getTotalCell({
      container: canvasElement,
      colId
    })?.textContent?.replace(/\\s/g, ' ');
    await step('The total row sums every row', async () => {
      await waitFor(() => expect(getTotal('content.partsQuantity')).toBe('1 674'));
      await expect(getTotal('id')).toBe('6');
    });
    await step('It follows the filter', async () => {
      await userEvent.type(canvas.getByRole('textbox', {
        name: 'Search'
      }), 'X-wing');
      await waitFor(() => expect(getTotal('content.partsQuantity')).toBe('474'));
      await expect(getTotal('id')).toBe('1');
      await userEvent.click(canvas.getByRole('button', {
        name: 'Clear search'
      }));
      await waitFor(() => expect(getTotal('content.partsQuantity')).toBe('1 674'));
    });
    await step('The column menu turns it off and on', async () => {
      const toggleTotalRow = async () => {
        const menuButton = getColumnMenu('Parts Qty');
        if (!menuButton) throw new Error('No Parts Qty column menu');
        await userEvent.click(menuButton);
        await userEvent.click(await screen.findByRole('menuitemcheckbox', {
          name: 'Show total row'
        }));
        await userEvent.keyboard('{Escape}');
      };
      await toggleTotalRow();
      await waitFor(() => expect(getTotalCell({
        container: canvasElement,
        colId: 'content.partsQuantity'
      })).not.toBeInTheDocument());
      await toggleTotalRow();
      await waitFor(() => expect(getTotal('content.partsQuantity')).toBe('1 674'));
    });
  }
}`,...j.parameters?.docs?.source}}}})))()}export{N as n,y as t};