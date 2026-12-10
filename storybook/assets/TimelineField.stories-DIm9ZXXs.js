import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{n as i,t as a}from"./TimelineField-CfQ7yEkd.js";import{n as o,t as s}from"./VariantsTable-DpPaU_tF.js";var c=t({Default:()=>y,Variants:()=>b,__namedExportsOrder:()=>x,default:()=>v}),l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{l=n(),o(),i(),u=r(),{expect:d,screen:f,userEvent:p,waitFor:m,within:h}=__STORYBOOK_MODULE_TEST__,g=({hasInherited:e,initialValue:t=[],...n})=>{let[r,i]=(0,l.useState)(t);return(0,u.jsx)(a,{...n,inherited:e?{"empire-strikes-back":[`75192-1`]}:void 0,onChange:i,value:r})},_=[{label:`Empty`,props:{placeholder:`Pick eras, trilogies or titles`}},{label:`Picked`,props:{initialValue:[`a-new-hope`]}},{label:`Inherited`,props:{initialValue:[`the-mandalorian`],hasInherited:!0}},{label:`Small`,props:{initialValue:[`a-new-hope`],size:`small`}}],v={component:g,parameters:{docs:{story:{height:`420px`}}},args:{hasInherited:!0,initialValue:[`a-new-hope`],label:`Timeline`,placeholder:`Pick eras, trilogies or titles`,size:`medium`},argTypes:{initialValue:{table:{disable:!0}},size:{control:`inline-radio`,options:[`medium`,`small`]}}},y={play:async({canvas:e,canvasElement:t,step:n})=>{let r=e.getByRole(`combobox`,{name:`Timeline`}),i=()=>h(f.getByRole(`group`,{name:`Timeline options`})),a=e=>i().getByRole(`button`,{name:e});await n(`Clicking the field opens the picker`,async()=>{await p.click(r),await d(r).toHaveAttribute(`aria-expanded`,`true`)}),await n(`A picked title marks its trilogy as partly picked`,async()=>{await d(a(/A New Hope/)).toHaveAttribute(`aria-pressed`,`true`),await d(a(/^Original Trilogy$/)).toHaveAttribute(`aria-pressed`,`mixed`)}),await n(`An inherited title is locked`,async()=>{let e=a(/The Empire Strikes Back, Inherited from 75192-1/);await d(e).toHaveAttribute(`aria-disabled`,`true`)}),await n(`Picking and unpicking titles`,async()=>{await p.click(a(/The Mandalorian/)),await d(a(/The Mandalorian/)).toHaveAttribute(`aria-pressed`,`true`),await p.click(a(/A New Hope/)),await d(a(/A New Hope/)).toHaveAttribute(`aria-pressed`,`false`),await d(t).toHaveTextContent(`The Mandalorian`)}),await n(`Escape closes the picker and keeps the focus`,async()=>{await p.keyboard(`{Escape}`),await m(()=>d(r).toHaveAttribute(`aria-expanded`,`false`)),await d(r).toHaveFocus()})}},b={parameters:{controls:{disable:!0}},render:()=>(0,u.jsx)(s,{columns:[`Timeline field`],cellWidth:480,rows:_.map(({label:e,props:t})=>({label:e,cells:[(0,u.jsx)(g,{...t},e)]}))})},x=[`Default`,`Variants`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    canvasElement,
    step
  }) => {
    const input = canvas.getByRole('combobox', {
      name: 'Timeline'
    });
    const getPicker = () => within(screen.getByRole('group', {
      name: 'Timeline options'
    }));
    const getPick = (name: RegExp) => getPicker().getByRole('button', {
      name
    });
    await step('Clicking the field opens the picker', async () => {
      await userEvent.click(input);
      await expect(input).toHaveAttribute('aria-expanded', 'true');
    });
    await step('A picked title marks its trilogy as partly picked', async () => {
      await expect(getPick(/A New Hope/)).toHaveAttribute('aria-pressed', 'true');
      await expect(getPick(/^Original Trilogy$/)).toHaveAttribute('aria-pressed', 'mixed');
    });
    await step('An inherited title is locked', async () => {
      const inherited = getPick(/The Empire Strikes Back, Inherited from 75192-1/);
      await expect(inherited).toHaveAttribute('aria-disabled', 'true');
    });
    await step('Picking and unpicking titles', async () => {
      await userEvent.click(getPick(/The Mandalorian/));
      await expect(getPick(/The Mandalorian/)).toHaveAttribute('aria-pressed', 'true');
      await userEvent.click(getPick(/A New Hope/));
      await expect(getPick(/A New Hope/)).toHaveAttribute('aria-pressed', 'false');
      await expect(canvasElement).toHaveTextContent('The Mandalorian');
    });
    await step('Escape closes the picker and keeps the focus', async () => {
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(input).toHaveAttribute('aria-expanded', 'false'));
      await expect(input).toHaveFocus();
    });
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <VariantsTable columns={['Timeline field']} cellWidth={480} rows={variants.map(({
    label,
    props
  }) => ({
    label,
    cells: [<TimelineFieldExample key={label} {...props} />]
  }))} />
}`,...b.parameters?.docs?.source}}}})))()}export{S as n,c as t};