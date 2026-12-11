import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{dt as i,ft as a}from"./TagsDrawer-lnq-7R17.js";import{n as o,t as s}from"./getVariantRow-DVbxQr9N.js";import{n as c,t as l}from"./VariantsTable-DpPaU_tF.js";var u=t({Default:()=>D,Variants:()=>O,__namedExportsOrder:()=>k,default:()=>y}),d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{d=n(),o(),c(),a(),f=r(),{expect:p,screen:m,userEvent:h,waitFor:g}=__STORYBOOK_MODULE_TEST__,_=({hasInheritedTags:e,initialValue:t=[],label:n,...r})=>{let[a,o]=(0,d.useState)(t);return(0,f.jsx)(i,{...r,inheritedTags:e?{"darth-vader":[`99002-2`]}:void 0,onChange:o,textFieldProps:{label:n},value:a})},v=[{label:`Empty`,props:{}},{label:`Stored tags`,props:{initialValue:[`luke-skywalker`,`exclusive`]}},{label:`Inherited tags`,props:{initialValue:[`exclusive`],hasInheritedTags:!0}},{label:`Many tags`,props:{initialValue:[`luke-skywalker`,`darth-vader`,`starfighter`,`exclusive`],itemType:`sets`}},{label:`Filter`,props:{initialValue:[`jedi`,`sith`],mode:`filter`}},{label:`Disabled`,props:{initialValue:[`luke-skywalker`],disabled:!0}}],y={component:_,args:{disabled:!1,hasInheritedTags:!0,initialValue:[`luke-skywalker`,`exclusive`],itemType:`minifigs`,label:`Tags`,mode:`store`},argTypes:{initialValue:{table:{disable:!0}},itemType:{control:`inline-radio`,options:[`minifigs`,`sets`]},mode:{control:`inline-radio`,options:[`store`,`filter`]}}},b=e=>[...e.querySelectorAll(`.MuiChip-root`)],x=e=>b(e).map(e=>e.textContent),S=({container:e,label:t})=>{let n=b(e).find(e=>e.textContent===t);if(!n)throw Error(`No chip named ${t}`);return n},C=async e=>{let t=e.querySelector(`.MuiChip-deleteIcon`);if(!t)throw Error(`${e.textContent} cannot be removed`);await h.click(t)},w=async e=>{await h.click(e),await h.keyboard(`{ArrowDown}`),await m.findByRole(`listbox`)},T=async({input:e,name:t})=>{await w(e),await h.click(m.getByRole(`option`,{name:t})),await h.keyboard(`{Escape}`)},E=async({input:e,name:t})=>{await w(e),await p(m.getByRole(`option`,{name:t})).toHaveAttribute(`aria-disabled`,`true`),await h.keyboard(`{Escape}`)},D={play:async({canvas:e,canvasElement:t,step:n})=>{let r=e.getByRole(`combobox`,{name:`Tags`});await n(`An inherited tag cannot be removed or picked`,async()=>{let e=S({container:t,label:`Sith › Darth Vader`});await p(e.querySelector(`.MuiChip-deleteIcon`)).not.toBeInTheDocument(),await E({input:r,name:/^Sith › Darth Vader,/})}),await n(`Removing a stored tag`,async()=>{await C(S({container:t,label:`Jedi › Luke Skywalker`})),await p(x(t)).toEqual([`Sith › Darth Vader`,`Exclusive`])}),await n(`Picking a tag adds it`,async()=>{await T({input:r,name:/^Jedi › Luke Skywalker/}),await p(x(t)).toContain(`Jedi › Luke Skywalker`)});let i=e.getByRole(`button`,{name:`Edit the tag vocabulary`});await n(`Keys on the pencil leave the tags alone`,async()=>{let e=x(t);i.focus(),await h.keyboard(`{Backspace}{ArrowLeft}{Delete}`),await p(x(t)).toEqual(e),await p(i).toHaveFocus()}),await n(`The pencil opens the tags drawer`,async()=>{await h.click(i),await g(()=>p(m.getByRole(`dialog`,{name:/Tags/})).toBeVisible())})}},O={parameters:{controls:{disable:!0}},render:()=>(0,f.jsx)(l,{columns:[`Tags autocomplete`],cellWidth:480,rows:v.map(({label:e,props:t})=>({label:e,cells:[(0,f.jsx)(_,{label:`Tags`,...t},e)]}))}),play:async({canvas:e,step:t})=>{let n=()=>s({canvas:e,label:`Filter`}),r=()=>n().getByRole(`combobox`),i=()=>{let e=r().closest(`tr`);if(!e)throw Error(`No filter row`);return e};await t(`In a filter, a picked tag covers its children`,async()=>{await E({input:r(),name:/^Jedi › Luke Skywalker, Included in Jedi/})}),await t(`Removing the parent frees its children`,async()=>{await C(S({container:i(),label:`Sith`})),await T({input:r(),name:/^Sith › Darth Vader/}),await p(x(i())).toEqual([`Jedi`,`Sith › Darth Vader`])}),await t(`Disabled cannot be edited`,async()=>{await p(s({canvas:e,label:`Disabled`}).getByRole(`combobox`)).toBeDisabled()})}},k=[`Default`,`Variants`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    canvasElement,
    step
  }) => {
    const input = canvas.getByRole('combobox', {
      name: 'Tags'
    });
    await step('An inherited tag cannot be removed or picked', async () => {
      const inherited = getChip({
        container: canvasElement,
        label: 'Sith › Darth Vader'
      });
      await expect(inherited.querySelector('.MuiChip-deleteIcon')).not.toBeInTheDocument();
      await assertOptionDisabled({
        input,
        name: /^Sith › Darth Vader,/
      });
    });
    await step('Removing a stored tag', async () => {
      await removeChip(getChip({
        container: canvasElement,
        label: 'Jedi › Luke Skywalker'
      }));
      await expect(getChipLabels(canvasElement)).toEqual(['Sith › Darth Vader', 'Exclusive']);
    });
    await step('Picking a tag adds it', async () => {
      await pickOption({
        input,
        name: /^Jedi › Luke Skywalker/
      });
      await expect(getChipLabels(canvasElement)).toContain('Jedi › Luke Skywalker');
    });
    const pencil = canvas.getByRole('button', {
      name: 'Edit the tag vocabulary'
    });
    await step('Keys on the pencil leave the tags alone', async () => {
      const chipLabels = getChipLabels(canvasElement);
      pencil.focus();
      await userEvent.keyboard('{Backspace}{ArrowLeft}{Delete}');
      await expect(getChipLabels(canvasElement)).toEqual(chipLabels);
      await expect(pencil).toHaveFocus();
    });
    await step('The pencil opens the tags drawer', async () => {
      await userEvent.click(pencil);
      await waitFor(() => expect(screen.getByRole('dialog', {
        name: /Tags/
      })).toBeVisible());
    });
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <VariantsTable columns={['Tags autocomplete']} cellWidth={480} rows={variants.map(({
    label,
    props
  }) => ({
    label,
    cells: [<TagsAutocompleteExample key={label} label="Tags" {...props} />]
  }))} />,
  play: async ({
    canvas,
    step
  }) => {
    const getFilterRow = () => getVariantRow({
      canvas,
      label: 'Filter'
    });
    const getFilterInput = () => getFilterRow().getByRole('combobox');
    const getFilterElement = () => {
      const row = getFilterInput().closest('tr');
      if (!row) throw new Error('No filter row');
      return row;
    };
    await step('In a filter, a picked tag covers its children', async () => {
      await assertOptionDisabled({
        input: getFilterInput(),
        name: /^Jedi › Luke Skywalker, Included in Jedi/
      });
    });
    await step('Removing the parent frees its children', async () => {
      await removeChip(getChip({
        container: getFilterElement(),
        label: 'Sith'
      }));
      await pickOption({
        input: getFilterInput(),
        name: /^Sith › Darth Vader/
      });
      await expect(getChipLabels(getFilterElement())).toEqual(['Jedi', 'Sith › Darth Vader']);
    });
    await step('Disabled cannot be edited', async () => {
      await expect(getVariantRow({
        canvas,
        label: 'Disabled'
      }).getByRole('combobox')).toBeDisabled();
    });
  }
}`,...O.parameters?.docs?.source}}}})))()}export{A as n,u as t};