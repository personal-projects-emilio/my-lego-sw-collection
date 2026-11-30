import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{r,t as i}from"./mui-CrSN5G1p.js";import{n as a,t as o}from"./OverflowTypography-BiK7nLCq.js";import{n as s,t as c}from"./getVariantRow-DVbxQr9N.js";import{n as l,t as u}from"./VariantsTable-DpPaU_tF.js";var d=t({Default:()=>b,Variants:()=>x,__namedExportsOrder:()=>S,default:()=>y}),f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{i(),s(),l(),a(),f=n(),{expect:p,screen:m,waitFor:h}=__STORYBOOK_MODULE_TEST__,g=`Mock Din Djarin with a long name that does not fit in a narrow column`,_=r({name:`OverflowTypographyExample`})((e,{width:t})=>({box:{width:t}})),v=({lines:e,text:t,tooltipTitle:n,width:r})=>{let{classes:i}=_({width:r});return(0,f.jsx)(`div`,{className:i.box,children:(0,f.jsx)(o,{lines:e,tooltipTitle:n||void 0,children:t})})},y={component:v,args:{lines:1,text:g,tooltipTitle:``,width:200},argTypes:{lines:{control:{type:`number`,min:1,max:5}},width:{control:{type:`range`,min:80,max:600,step:10}}}},b={play:async({step:e,userEvent:t})=>{await e(`Keyboard focus shows the full text`,async()=>{await t.tab(),await p(await m.findByRole(`tooltip`)).toHaveTextContent(g)})}},x={parameters:{controls:{disable:!0}},render:()=>(0,f.jsx)(u,{columns:[`Overflow typography`],rows:[{label:`Fitting`,cells:[(0,f.jsx)(v,{text:`Mock Darth Vader`,width:200},`fitting`)]},{label:`Overflowing`,cells:[(0,f.jsx)(v,{text:g,width:200},`overflowing`)]},{label:`Two lines, fitting`,cells:[(0,f.jsx)(v,{lines:2,text:`Mock Darth Vader`,width:200},`two-fitting`)]},{label:`Two lines, overflowing`,cells:[(0,f.jsx)(v,{lines:2,text:`${g} and a second sentence`,width:200},`two-overflowing`)]}]}),play:async({canvas:e,step:t,userEvent:n})=>{let r=t=>{let n=c({canvas:e,label:t}).getByRole(`cell`).querySelector(`.MuiTypography-root`);if(!n)throw Error(`No text in ${t}`);return n},i=async({label:e,text:t})=>{await n.hover(r(e)),t?await p(await m.findByRole(`tooltip`)).toHaveTextContent(t):(await new Promise(e=>setTimeout(e,700)),await p(m.queryByRole(`tooltip`)).not.toBeInTheDocument()),await n.unhover(r(e)),await h(()=>p(m.queryByRole(`tooltip`)).not.toBeInTheDocument())};await t(`Text that fits has no tooltip`,async()=>{await i({label:`Fitting`,text:null}),await i({label:`Two lines, fitting`,text:null})}),await t(`Cut text shows in full on hover`,async()=>{await i({label:`Overflowing`,text:g}),await i({label:`Two lines, overflowing`,text:`${g} and a second sentence`})})}},S=[`Default`,`Variants`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  play: async ({
    step,
    userEvent
  }) => {
    await step('Keyboard focus shows the full text', async () => {
      await userEvent.tab();
      await expect(await screen.findByRole('tooltip')).toHaveTextContent(longText);
    });
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <VariantsTable columns={['Overflow typography']} rows={[{
    label: 'Fitting',
    cells: [<OverflowTypographyExample key="fitting" text="Mock Darth Vader" width={200} />]
  }, {
    label: 'Overflowing',
    cells: [<OverflowTypographyExample key="overflowing" text={longText} width={200} />]
  }, {
    label: 'Two lines, fitting',
    cells: [<OverflowTypographyExample key="two-fitting" lines={2} text="Mock Darth Vader" width={200} />]
  }, {
    label: 'Two lines, overflowing',
    cells: [<OverflowTypographyExample key="two-overflowing" lines={2} text={\`\${longText} and a second sentence\`} width={200} />]
  }]} />,
  play: async ({
    canvas,
    step,
    userEvent
  }) => {
    const getText = (label: string) => {
      const cell = getVariantRow({
        canvas,
        label
      }).getByRole('cell');
      const text = cell.querySelector<HTMLElement>('.MuiTypography-root');
      if (!text) throw new Error(\`No text in \${label}\`);
      return text;
    };
    const assertTooltip = async ({
      label,
      text
    }: {
      label: string;
      text: string | null;
    }) => {
      await userEvent.hover(getText(label));
      if (text) await expect(await screen.findByRole('tooltip')).toHaveTextContent(text);else {
        await new Promise(resolve => setTimeout(resolve, 700));
        await expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
      }
      await userEvent.unhover(getText(label));
      await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());
    };
    await step('Text that fits has no tooltip', async () => {
      await assertTooltip({
        label: 'Fitting',
        text: null
      });
      await assertTooltip({
        label: 'Two lines, fitting',
        text: null
      });
    });
    await step('Cut text shows in full on hover', async () => {
      await assertTooltip({
        label: 'Overflowing',
        text: longText
      });
      await assertTooltip({
        label: 'Two lines, overflowing',
        text: \`\${longText} and a second sentence\`
      });
    });
  }
}`,...x.parameters?.docs?.source}}}})))()}export{C as n,d as t};