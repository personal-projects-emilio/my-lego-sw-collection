import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{n as i,t as a}from"./Autocomplete-CwkdV3lj.js";import{n as o,t as s}from"./getVariantRow-DVbxQr9N.js";import{n as c,t as l}from"./VariantsTable-DpPaU_tF.js";var u=t({Default:()=>x,Variants:()=>S,__namedExportsOrder:()=>C,default:()=>y}),d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{d=n(),o(),c(),i(),f=r(),{expect:p,screen:m,userEvent:h}=__STORYBOOK_MODULE_TEST__,g=[`Original Trilogy`,`Prequel Trilogy`,`Sequel Trilogy`,`The Mandalorian`,`The Clone Wars`],_=({error:e,helperText:t,initialValue:n,label:r,multiple:i,placeholder:o,...s})=>{let[c,l]=(0,d.useState)(n??(i?[]:null));return(0,d.createElement)(a,{...s,key:String(i),multiple:i,onChange:l,options:g,textFieldProps:{error:e,helperText:t,label:r,placeholder:o},value:c})},v=[{label:`Empty`,props:{placeholder:`Pick a subtheme`}},{label:`Single value`,props:{initialValue:`Original Trilogy`}},{label:`Multiple values`,props:{multiple:!0,initialValue:[`Original Trilogy`,`The Mandalorian`]}},{label:`Many values`,props:{multiple:!0,initialValue:g}},{label:`Free solo`,props:{freeSolo:!0,initialValue:`Mock`}},{label:`Error`,props:{error:!0,helperText:`Subtheme is required`}},{label:`Disabled`,props:{disabled:!0,initialValue:`Original Trilogy`}}],y={component:_,args:{disabled:!1,error:!1,freeSolo:!1,helperText:``,label:`Subtheme`,multiple:!1,placeholder:``},argTypes:{initialValue:{table:{disable:!0}}}},b=e=>[...e.getByRole(`combobox`).closest(`td`)?.querySelectorAll(`.MuiChip-root`)??[]].map(e=>e.textContent),x={play:async({canvas:e,step:t})=>{let n=e.getByRole(`combobox`,{name:`Subtheme`});await t(`Clicking opens the options and picks one`,async()=>{await h.click(n),await h.click(await m.findByRole(`option`,{name:`Prequel Trilogy`})),await p(n).toHaveValue(`Prequel Trilogy`)}),await t(`Enter picks the first option that matches`,async()=>{await h.clear(n),await h.type(n,`mand{Enter}`),await p(n).toHaveValue(`The Mandalorian`)}),await t(`The selected option is disabled in the list`,async()=>{await h.click(n),await p(await m.findByRole(`option`,{name:`The Mandalorian`})).toHaveAttribute(`aria-disabled`,`true`),await h.keyboard(`{Escape}`)}),await t(`Clear empties it`,async()=>{await h.click(e.getByRole(`button`,{name:`Clear`})),await p(n).toHaveValue(``)})}},S={parameters:{controls:{disable:!0}},render:()=>(0,f.jsx)(l,{columns:[`Autocomplete`],cellWidth:600,rows:v.map(({label:e,props:t})=>({label:e,cells:[(0,f.jsx)(_,{label:`Subtheme`,...t},e)]}))}),play:async({canvas:e,step:t})=>{await t(`Multiple values stay sorted`,async()=>{let t=s({canvas:e,label:`Multiple values`});await h.click(t.getByRole(`combobox`)),await h.click(await m.findByRole(`option`,{name:`Prequel Trilogy`})),await p(b(t)).toEqual([`Original Trilogy`,`Prequel Trilogy`,`The Mandalorian`])}),await t(`Backspace removes the last value`,async()=>{let t=s({canvas:e,label:`Multiple values`});await h.type(t.getByRole(`combobox`),`{Backspace}`),await p(b(t)).toEqual([`Original Trilogy`,`Prequel Trilogy`])}),await t(`Free solo keeps a new value`,async()=>{let t=s({canvas:e,label:`Free solo`}).getByRole(`combobox`);await h.clear(t),await h.type(t,`Mock Saga{Enter}`),await p(t).toHaveValue(`Mock Saga`)}),await t(`Free solo still picks a matching option on Enter`,async()=>{let t=s({canvas:e,label:`Free solo`}).getByRole(`combobox`);await h.clear(t),await h.type(t,`clone{Enter}`),await p(t).toHaveValue(`The Clone Wars`)}),await t(`Disabled cannot be edited`,async()=>{await p(s({canvas:e,label:`Disabled`}).getByRole(`combobox`)).toBeDisabled()})}},C=[`Default`,`Variants`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    step
  }) => {
    const input = canvas.getByRole('combobox', {
      name: 'Subtheme'
    });
    await step('Clicking opens the options and picks one', async () => {
      await userEvent.click(input);
      await userEvent.click(await screen.findByRole('option', {
        name: 'Prequel Trilogy'
      }));
      await expect(input).toHaveValue('Prequel Trilogy');
    });
    await step('Enter picks the first option that matches', async () => {
      await userEvent.clear(input);
      await userEvent.type(input, 'mand{Enter}');
      await expect(input).toHaveValue('The Mandalorian');
    });
    await step('The selected option is disabled in the list', async () => {
      await userEvent.click(input);
      await expect(await screen.findByRole('option', {
        name: 'The Mandalorian'
      })).toHaveAttribute('aria-disabled', 'true');
      await userEvent.keyboard('{Escape}');
    });
    await step('Clear empties it', async () => {
      await userEvent.click(canvas.getByRole('button', {
        name: 'Clear'
      }));
      await expect(input).toHaveValue('');
    });
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <VariantsTable columns={['Autocomplete']} cellWidth={600} rows={variants.map(({
    label,
    props
  }) => ({
    label,
    cells: [<AutocompleteExample key={label} label="Subtheme" {...props} />]
  }))} />,
  play: async ({
    canvas,
    step
  }) => {
    await step('Multiple values stay sorted', async () => {
      const row = getVariantRow({
        canvas,
        label: 'Multiple values'
      });
      await userEvent.click(row.getByRole('combobox'));
      await userEvent.click(await screen.findByRole('option', {
        name: 'Prequel Trilogy'
      }));
      await expect(getChipLabels(row)).toEqual(['Original Trilogy', 'Prequel Trilogy', 'The Mandalorian']);
    });
    await step('Backspace removes the last value', async () => {
      const row = getVariantRow({
        canvas,
        label: 'Multiple values'
      });
      await userEvent.type(row.getByRole('combobox'), '{Backspace}');
      await expect(getChipLabels(row)).toEqual(['Original Trilogy', 'Prequel Trilogy']);
    });
    await step('Free solo keeps a new value', async () => {
      const input = getVariantRow({
        canvas,
        label: 'Free solo'
      }).getByRole('combobox');
      await userEvent.clear(input);
      await userEvent.type(input, 'Mock Saga{Enter}');
      await expect(input).toHaveValue('Mock Saga');
    });
    await step('Free solo still picks a matching option on Enter', async () => {
      const input = getVariantRow({
        canvas,
        label: 'Free solo'
      }).getByRole('combobox');
      await userEvent.clear(input);
      await userEvent.type(input, 'clone{Enter}');
      await expect(input).toHaveValue('The Clone Wars');
    });
    await step('Disabled cannot be edited', async () => {
      await expect(getVariantRow({
        canvas,
        label: 'Disabled'
      }).getByRole('combobox')).toBeDisabled();
    });
  }
}`,...S.parameters?.docs?.source}}}})))()}export{w as n,u as t};