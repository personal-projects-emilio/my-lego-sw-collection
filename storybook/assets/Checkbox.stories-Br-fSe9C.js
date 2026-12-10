import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{n as i,t as a}from"./Checkbox-CE4FxCPI.js";import{n as o,t as s}from"./getVariantRow-DVbxQr9N.js";import{n as c,t as l}from"./VariantsTable-DpPaU_tF.js";var u=t({Default:()=>b,Variants:()=>x,__namedExportsOrder:()=>S,default:()=>y}),d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{d=n(),o(),c(),i(),f=r(),{expect:p,fn:m,waitFor:h}=__STORYBOOK_MODULE_TEST__,g={Unchecked:!1,Checked:!0,Indeterminate:null},_=({onChange:e,value:t,...n})=>{let[r,i]=(0,d.useState)(t);return(0,f.jsx)(a,{...n,onChange:t=>{i(t),e?.(t)},value:r})},v=[{label:`Unchecked`,value:!1},{label:`Checked`,value:!0},{label:`Indeterminate`,value:null,isIndeterminate:!0},{label:`Disabled unchecked`,value:!1,disabled:!0},{label:`Disabled checked`,value:!0,disabled:!0},{label:`Disabled indeterminate`,value:null,isIndeterminate:!0,disabled:!0}],y={component:a,render:e=>(0,f.jsx)(_,{...e},String(e.value)),args:{disabled:!1,isIndeterminate:!1,label:`Retired`,onChange:m(),value:!1},argTypes:{value:{control:`inline-radio`,options:Object.keys(g),mapping:g}}},b={play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`checkbox`,{name:`Retired`});await t.click(n),await h(()=>p(n).toBeChecked())}},x={parameters:{controls:{disable:!0}},render:()=>(0,f.jsx)(l,{columns:[`Checkbox`],rows:v.map(e=>({label:e.label,cells:[(0,f.jsx)(_,{...e},`checkbox`)]}))}),play:async({canvas:e,step:t,userEvent:n})=>{let r=t=>s({canvas:e,label:t}).getByRole(`checkbox`);await t(`Three states cycle: any, checked, unchecked`,async()=>{let e=r(`Indeterminate`);await p(e).toHaveAttribute(`data-indeterminate`,`true`),await n.click(e),await h(()=>p(e).toBeChecked()),await n.click(e),await h(()=>p(e).not.toBeChecked()),await p(e).toHaveAttribute(`data-indeterminate`,`false`),await n.click(e),await h(()=>p(e).toHaveAttribute(`data-indeterminate`,`true`))}),await t(`Disabled boxes are disabled`,async()=>{for(let e of[`Disabled unchecked`,`Disabled checked`,`Disabled indeterminate`])await p(r(e)).toBeDisabled()})}},S=[`Default`,`Variants`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    userEvent
  }) => {
    const checkbox = canvas.getByRole('checkbox', {
      name: 'Retired'
    });
    await userEvent.click(checkbox);
    await waitFor(() => expect(checkbox).toBeChecked());
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <VariantsTable columns={['Checkbox']} rows={variants.map(props => ({
    label: props.label,
    cells: [<CheckboxExample key="checkbox" {...props} />]
  }))} />,
  play: async ({
    canvas,
    step,
    userEvent
  }) => {
    const getBox = (label: string) => getVariantRow({
      canvas,
      label
    }).getByRole('checkbox');
    await step('Three states cycle: any, checked, unchecked', async () => {
      const box = getBox('Indeterminate');
      await expect(box).toHaveAttribute('data-indeterminate', 'true');
      await userEvent.click(box);
      await waitFor(() => expect(box).toBeChecked());
      await userEvent.click(box);
      await waitFor(() => expect(box).not.toBeChecked());
      await expect(box).toHaveAttribute('data-indeterminate', 'false');
      await userEvent.click(box);
      await waitFor(() => expect(box).toHaveAttribute('data-indeterminate', 'true'));
    });
    await step('Disabled boxes are disabled', async () => {
      for (const label of ['Disabled unchecked', 'Disabled checked', 'Disabled indeterminate']) await expect(getBox(label)).toBeDisabled();
    });
  }
}`,...x.parameters?.docs?.source}}}})))()}export{C as n,u as t};