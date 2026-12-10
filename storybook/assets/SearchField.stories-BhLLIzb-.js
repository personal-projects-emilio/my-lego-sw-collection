import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{n as i,t as a}from"./SearchField-B2EJUUEt.js";import{n as o,t as s}from"./getVariantRow-DVbxQr9N.js";import{n as c,t as l}from"./VariantsTable-DpPaU_tF.js";var u=t({Default:()=>v,Variants:()=>y,__namedExportsOrder:()=>b,default:()=>_}),d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{d=n(),o(),c(),i(),f=r(),{expect:p,screen:m,waitFor:h}=__STORYBOOK_MODULE_TEST__,g=({initialValue:e=``,label:t})=>{let[n,r]=(0,d.useState)(e);return(0,f.jsx)(a,{label:t,onChange:r,value:n})},_={component:g,args:{initialValue:``,label:`Search columns`}},v={play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`textbox`,{name:`Search columns`});await t.type(n,`price`),await p(n).toHaveValue(`price`),await t.click(e.getByRole(`button`,{name:/clear/i})),await p(n).toHaveValue(``),await p(n).toHaveFocus()}},y={parameters:{controls:{disable:!0}},render:()=>(0,f.jsx)(l,{columns:[`Search field`],cellWidth:240,rows:[{label:`Empty`,cells:[(0,f.jsx)(g,{},`empty`)]},{label:`Filled`,cells:[(0,f.jsx)(g,{initialValue:`price`},`filled`)]},{label:`Long value`,cells:[(0,f.jsx)(g,{initialValue:`a search longer than the field is wide`},`long`)]},{label:`Custom label`,cells:[(0,f.jsx)(g,{label:`Search tags`},`label`)]}]}),play:async({canvas:e,step:t,userEvent:n})=>{let r=t=>s({canvas:e,label:t}).getByRole(`textbox`);await t(`A cut value shows in full in a tooltip`,async()=>{await n.hover(r(`Long value`)),await p(await m.findByRole(`tooltip`)).toHaveTextContent(`a search longer than the field is wide`),await n.unhover(r(`Long value`)),await h(()=>p(m.queryByRole(`tooltip`)).not.toBeInTheDocument())}),await t(`A value that fits has no tooltip`,async()=>{await n.hover(r(`Filled`)),await new Promise(e=>setTimeout(e,700)),await p(m.queryByRole(`tooltip`)).not.toBeInTheDocument()})}},b=[`Default`,`Variants`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    userEvent
  }) => {
    const input = canvas.getByRole('textbox', {
      name: 'Search columns'
    });
    await userEvent.type(input, 'price');
    await expect(input).toHaveValue('price');
    await userEvent.click(canvas.getByRole('button', {
      name: /clear/i
    }));
    await expect(input).toHaveValue('');
    await expect(input).toHaveFocus();
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <VariantsTable columns={['Search field']} cellWidth={240} rows={[{
    label: 'Empty',
    cells: [<SearchFieldExample key="empty" />]
  }, {
    label: 'Filled',
    cells: [<SearchFieldExample key="filled" initialValue="price" />]
  }, {
    label: 'Long value',
    cells: [<SearchFieldExample key="long" initialValue="a search longer than the field is wide" />]
  }, {
    label: 'Custom label',
    cells: [<SearchFieldExample key="label" label="Search tags" />]
  }]} />,
  play: async ({
    canvas,
    step,
    userEvent
  }) => {
    const getInput = (label: string) => getVariantRow({
      canvas,
      label
    }).getByRole('textbox');
    await step('A cut value shows in full in a tooltip', async () => {
      await userEvent.hover(getInput('Long value'));
      await expect(await screen.findByRole('tooltip')).toHaveTextContent('a search longer than the field is wide');
      await userEvent.unhover(getInput('Long value'));
      await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());
    });
    await step('A value that fits has no tooltip', async () => {
      await userEvent.hover(getInput('Filled'));
      await new Promise(resolve => setTimeout(resolve, 700));
      await expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });
  }
}`,...y.parameters?.docs?.source}}}})))()}export{x as n,u as t};