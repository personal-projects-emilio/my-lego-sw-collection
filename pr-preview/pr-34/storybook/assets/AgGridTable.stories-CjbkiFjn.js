import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{g as i,h as a,m as o,p as s,t as c}from"./hooks-C5E9ckJa.js";import{n as l,o as u}from"./useItemsFilter-DyJlWygi.js";import{n as d,t as f}from"./table-DLYFs9iD.js";import{_ as p,h as m}from"./TagsDrawer-BPnGsQb5.js";import{c as h,d as g,l as _,m as v,o as y,s as b,u as x}from"./iframe-BXYlcQxr.js";var S=t({Default:()=>F,TotalRow:()=>L,__namedExportsOrder:()=>R,default:()=>N}),C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{C=n(),v(),c(),h(),y(),m(),g(),i(),f(),w=r(),{expect:T,screen:E,userEvent:D,waitFor:O,within:k}=__STORYBOOK_MODULE_TEST__,A=[[`Mock X-wing`,60,45,70,4,2],[`Mock TIE Fighter`,40,30,50,5,5],[`Mock Slave I`,80,65,95,2,1],[`Mock AT-AT`,160,120,180,1,0],[`Mock Snowspeeder`,50,38,60,3,1],[`Mock A-wing`,35,25,45,6,3],[`Mock Razor Crest`,130,100,150,2,2],[`Mock Naboo Starfighter`,30,22,40,4,1]].map(([e,t,n,r,i,a],o)=>({id:99100+o,name:e,frenchName:e,officialPrice:t,retired:!1,exitDate:null,quantityBought:i,unitBoughtPrice:n,unitSellingPrice:r,quantitySold:a,setCondition:`sealed`,boxCondition:`good`,location:`Storage`})),j=()=>{let{setsList:e}=s(),t=p();return(0,w.jsx)(d,{columnLayoutId:`sets`,columnDefs:t,defaultColDef:x,rowData:e})},M=()=>{let e=b(),t=(0,C.useMemo)(()=>A.map(e=>({...e,...a(e)})),[]),n=l({config:_,items:t});return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(u,{...n.barProps}),(0,w.jsx)(d,{columnLayoutId:`resaleSets`,columnDefs:e,defaultColDef:x,getRowId:({data:e})=>String(e.id),getTotalRow:({rows:e})=>({id:`Total`,...o(e)}),...n.gridProps,rowData:t})]})},N={component:j,parameters:{docs:{story:{autoplay:!0,height:`600px`}},layout:`fullscreen`}},P=e=>E.queryByRole(`button`,{name:`${e} column menu`}),F={play:async({canvas:e,step:t})=>{await t(`The Columns tab opens the drawer`,async()=>{await D.click(await e.findByRole(`button`,{name:`Columns`})),await T(await E.findByRole(`checkbox`,{name:`Show all columns`})).toBeChecked()});let n=e=>E.getByRole(`checkbox`,{name:e});await t(`Unchecking a column hides it`,async()=>{await D.click(n(`Subtheme`)),await O(()=>T(P(`Subtheme`)).not.toBeInTheDocument()),await T(n(`Show all columns`)).toHaveAttribute(`data-indeterminate`,`true`)}),await t(`Search narrows the list`,async()=>{let e=E.getByRole(`textbox`,{name:`Search columns`});await D.type(e,`tag`),await T(n(`Tags`)).toBeInTheDocument(),await T(E.queryByRole(`checkbox`,{name:`Name`})).not.toBeInTheDocument(),await D.click(E.getByRole(`button`,{name:`Clear search columns`}))}),await t(`Show all brings every column back`,async()=>{await D.click(n(`Show all columns`)),await O(()=>T(P(`Subtheme`)).toBeVisible())}),await t(`Reset columns asks first, then restores the layout`,async()=>{await D.click(n(`Name`)),await O(()=>T(P(`Name`)).not.toBeInTheDocument()),await D.click(E.getByRole(`button`,{name:`Reset columns`}));let e=k(await E.findByRole(`dialog`));await D.click(e.getByRole(`button`,{name:`Reset`})),await O(()=>T(P(`Name`)).toBeVisible())})}},I=({container:e,colId:t})=>e.querySelector(`[row-id="total"] [col-id="${t}"]`),L={render:()=>(0,w.jsx)(M,{}),play:async({canvas:e,canvasElement:t,step:n})=>{let r=e=>I({container:t,colId:e})?.textContent?.replace(/\s/g,` `);await n(`The total row sums every row`,async()=>{await O(()=>T(r(`quantityBought`)).toBe(`27`)),await T(r(`totalBought`)).toBe(`1 132 €`)}),await n(`It follows the filter`,async()=>{await D.type(e.getByRole(`textbox`,{name:`Search`}),`X-wing`),await O(()=>T(r(`quantityBought`)).toBe(`4`)),await T(r(`totalBought`)).toBe(`180 €`),await D.click(e.getByRole(`button`,{name:`Clear search`})),await O(()=>T(r(`quantityBought`)).toBe(`27`))}),await n(`The column menu turns it off and on`,async()=>{let e=async()=>{let e=P(`Qty bought`);if(!e)throw Error(`No Qty bought column menu`);await D.click(e),await D.click(await E.findByRole(`menuitemcheckbox`,{name:`Show total row`})),await D.keyboard(`{Escape}`)};await e(),await O(()=>T(I({container:t,colId:`quantityBought`})).not.toBeInTheDocument()),await e(),await O(()=>T(r(`quantityBought`)).toBe(`27`))})}},R=[`Default`,`TotalRow`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => <ResaleSetsGrid />,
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
      await waitFor(() => expect(getTotal('quantityBought')).toBe('27'));
      await expect(getTotal('totalBought')).toBe('1 132 €');
    });
    await step('It follows the filter', async () => {
      await userEvent.type(canvas.getByRole('textbox', {
        name: 'Search'
      }), 'X-wing');
      await waitFor(() => expect(getTotal('quantityBought')).toBe('4'));
      await expect(getTotal('totalBought')).toBe('180 €');
      await userEvent.click(canvas.getByRole('button', {
        name: 'Clear search'
      }));
      await waitFor(() => expect(getTotal('quantityBought')).toBe('27'));
    });
    await step('The column menu turns it off and on', async () => {
      const toggleTotalRow = async () => {
        const menuButton = getColumnMenu('Qty bought');
        if (!menuButton) throw new Error('No Qty bought column menu');
        await userEvent.click(menuButton);
        await userEvent.click(await screen.findByRole('menuitemcheckbox', {
          name: 'Show total row'
        }));
        await userEvent.keyboard('{Escape}');
      };
      await toggleTotalRow();
      await waitFor(() => expect(getTotalCell({
        container: canvasElement,
        colId: 'quantityBought'
      })).not.toBeInTheDocument());
      await toggleTotalRow();
      await waitFor(() => expect(getTotal('quantityBought')).toBe('27'));
    });
  }
}`,...L.parameters?.docs?.source}}}})))()}export{z as n,S as t};