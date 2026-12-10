import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{p as r,t as i}from"./hooks-ZWZHBeSc.js";import{n as a,o}from"./useItemsFilter-_M4_rxXW.js";import{n as s,t as c}from"./table-CtdqyMFs.js";import{_ as l,h as u}from"./TagsDrawer-BxSOiGwD.js";import{c as d,f,l as p,o as m,s as h}from"./iframe-BI3uhXVi.js";var g=t({Default:()=>E,TotalRow:()=>O,__namedExportsOrder:()=>k,default:()=>w}),_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{f(),i(),u(),p(),m(),c(),_=n(),{expect:v,screen:y,userEvent:b,waitFor:x,within:S}=__STORYBOOK_MODULE_TEST__,C=()=>{let{setsList:e}=r(),t=l(),n=a({config:h,items:e});return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(o,{...n.barProps}),(0,_.jsx)(s,{columnLayoutId:`sets`,columnDefs:t,defaultColDef:d,...n.gridProps,rowData:e})]})},w={component:C,parameters:{docs:{story:{autoplay:!0,height:`600px`}},layout:`fullscreen`}},T=e=>y.queryByRole(`button`,{name:`${e} column menu`}),E={play:async({canvas:e,step:t})=>{await t(`The Columns tab opens the drawer`,async()=>{await b.click(await e.findByRole(`button`,{name:`Columns`})),await v(await y.findByRole(`checkbox`,{name:`Show all columns`})).toBeChecked()});let n=e=>y.getByRole(`checkbox`,{name:e});await t(`Unchecking a column hides it`,async()=>{await b.click(n(`Subtheme`)),await x(()=>v(T(`Subtheme`)).not.toBeInTheDocument()),await v(n(`Show all columns`)).toHaveAttribute(`data-indeterminate`,`true`)}),await t(`Search narrows the list`,async()=>{let e=y.getByRole(`textbox`,{name:`Search columns`});await b.type(e,`tag`),await v(n(`Tags`)).toBeInTheDocument(),await v(y.queryByRole(`checkbox`,{name:`Name`})).not.toBeInTheDocument(),await b.click(y.getByRole(`button`,{name:`Clear search columns`}))}),await t(`Show all brings every column back`,async()=>{await b.click(n(`Show all columns`)),await x(()=>v(T(`Subtheme`)).toBeVisible())}),await t(`Reset columns asks first, then restores the layout`,async()=>{await b.click(n(`Name`)),await x(()=>v(T(`Name`)).not.toBeInTheDocument()),await b.click(y.getByRole(`button`,{name:`Reset columns`}));let e=S(await y.findByRole(`dialog`));await b.click(e.getByRole(`button`,{name:`Reset`})),await x(()=>v(T(`Name`)).toBeVisible())})}},D=({container:e,colId:t})=>e.querySelector(`.ag-row-pinned [col-id="${t}"]`),O={play:async({canvas:e,canvasElement:t,step:n})=>{let r=e=>D({container:t,colId:e})?.textContent?.replace(/\s/g,` `);await n(`The total row sums every row`,async()=>{await x(()=>v(r(`content.partsQuantity`)).toBe(`1 674`)),await v(r(`id`)).toBe(`6`)}),await n(`It follows the filter`,async()=>{await b.type(e.getByRole(`textbox`,{name:`Search`}),`X-wing`),await x(()=>v(r(`content.partsQuantity`)).toBe(`474`)),await v(r(`id`)).toBe(`1`),await b.click(e.getByRole(`button`,{name:`Clear search`})),await x(()=>v(r(`content.partsQuantity`)).toBe(`1 674`))}),await n(`The column menu turns it off and on`,async()=>{let e=async()=>{let e=T(`Parts Qty`);if(!e)throw Error(`No Parts Qty column menu`);await b.click(e),await b.click(await y.findByRole(`menuitemcheckbox`,{name:`Show total row`})),await b.keyboard(`{Escape}`)};await e(),await x(()=>v(D({container:t,colId:`content.partsQuantity`})).not.toBeInTheDocument()),await e(),await x(()=>v(r(`content.partsQuantity`)).toBe(`1 674`))})}},k=[`Default`,`TotalRow`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}}})))()}export{A as n,g as t};