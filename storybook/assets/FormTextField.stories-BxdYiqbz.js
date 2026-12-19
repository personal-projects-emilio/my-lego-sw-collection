import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{c as i,n as a,o,t as s}from"./FormTextField-D5bUgpEp.js";import{n as c,t as l}from"./getVariantRow-DVbxQr9N.js";import{n as u,t as d}from"./VariantsTable-DpPaU_tF.js";var f=t({Default:()=>b,Variants:()=>x,__namedExportsOrder:()=>S,default:()=>y}),p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{p=n(),o(),c(),u(),a(),m=r(),{expect:h,userEvent:g}=__STORYBOOK_MODULE_TEST__,_=({defaultValue:e=``,isRequired:t,isValidated:n,type:r=`text`,...a})=>{let{control:o,trigger:c}=i({defaultValues:{value:e}});return(0,p.useEffect)(()=>{n&&c(`value`)},[n,t,c]),(0,m.jsx)(s,{...a,control:o,name:`value`,required:t,rules:{required:t&&`This field is required`},type:r})},v=[{label:`Filled`,props:{defaultValue:`Mock X-wing`}},{label:`Empty`,props:{placeholder:`Mock X-wing`}},{label:`Helper text`,props:{defaultValue:`474`,helperText:`Pieces in the box`}},{label:`Number`,props:{defaultValue:`474`,type:`number`}},{label:`Required`,props:{isRequired:!0}},{label:`Invalid`,props:{isRequired:!0,isValidated:!0}},{label:`Multiline`,props:{defaultValue:`Second copy still sealed
Box slightly dented`,multiline:!0}},{label:`Disabled`,props:{defaultValue:`Mock X-wing`,disabled:!0}}],y={component:_,args:{defaultValue:`Mock X-wing`,disabled:!1,helperText:``,isRequired:!1,isValidated:!1,label:`Name`,multiline:!1,placeholder:``,type:`text`},argTypes:{type:{control:`inline-radio`,options:[`text`,`number`]}}},b={play:async({canvas:e})=>{let t=e.getByRole(`textbox`,{name:`Name`});await g.clear(t),await g.type(t,`Mock Y-wing`),await h(t).toHaveValue(`Mock Y-wing`)}},x={parameters:{controls:{disable:!0}},render:()=>(0,m.jsx)(d,{columns:[`Form text field`],cellWidth:280,rows:v.map(({label:e,props:t})=>({label:e,cells:[(0,m.jsx)(_,{label:`Name`,...t},e)]}))}),play:async({canvas:e,step:t})=>{let n=t=>l({canvas:e,label:t}).getByLabelText(/Name/);await t(`The helper text describes the field`,async()=>{await h(n(`Helper text`)).toHaveAccessibleDescription(`Pieces in the box`)}),await t(`A failed rule replaces it with the error`,async()=>{let e=n(`Invalid`);await h(e).toBeInvalid(),await h(e).toHaveAccessibleDescription(`This field is required`)}),await t(`Required, number, multiline and disabled`,async()=>{await h(n(`Required`)).toBeRequired(),await h(n(`Number`)).toHaveAttribute(`type`,`number`),await h(n(`Multiline`).tagName).toBe(`TEXTAREA`),await h(n(`Disabled`)).toBeDisabled()})}},S=[`Default`,`Variants`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas
  }) => {
    const input = canvas.getByRole('textbox', {
      name: 'Name'
    });
    await userEvent.clear(input);
    await userEvent.type(input, 'Mock Y-wing');
    await expect(input).toHaveValue('Mock Y-wing');
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <VariantsTable columns={['Form text field']} cellWidth={280} rows={variants.map(({
    label,
    props
  }) => ({
    label,
    cells: [<FormTextFieldExample key={label} label="Name" {...props} />]
  }))} />,
  play: async ({
    canvas,
    step
  }) => {
    const getField = (label: string) => getVariantRow({
      canvas,
      label
    }).getByLabelText(/Name/);
    await step('The helper text describes the field', async () => {
      await expect(getField('Helper text')).toHaveAccessibleDescription('Pieces in the box');
    });
    await step('A failed rule replaces it with the error', async () => {
      const field = getField('Invalid');
      await expect(field).toBeInvalid();
      await expect(field).toHaveAccessibleDescription('This field is required');
    });
    await step('Required, number, multiline and disabled', async () => {
      await expect(getField('Required')).toBeRequired();
      await expect(getField('Number')).toHaveAttribute('type', 'number');
      await expect(getField('Multiline').tagName).toBe('TEXTAREA');
      await expect(getField('Disabled')).toBeDisabled();
    });
  }
}`,...x.parameters?.docs?.source}}}})))()}export{C as n,f as t};