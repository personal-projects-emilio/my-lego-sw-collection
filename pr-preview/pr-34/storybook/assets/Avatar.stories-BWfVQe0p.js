import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./Avatar-B66IBUJO.js";import{H as a,b as o}from"./md-DzC9NkpU.js";import{n as s,t as c}from"./getVariantRow-DVbxQr9N.js";import{n as l,t as u}from"./VariantsTable-DpPaU_tF.js";var d=t({Default:()=>_,Variants:()=>v,__namedExportsOrder:()=>y,default:()=>g}),f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{a(),s(),l(),r(),f=n(),{expect:p}=__STORYBOOK_MODULE_TEST__,m={Icon:(0,f.jsx)(o,{}),Empty:void 0,"One digit":`3`,"Two digits":`42`,Ratio:`12 / 40`,"Long ratio":`123 / 4567`},h={circular:[`Icon`,`Empty`,`One digit`,`Two digits`],rounded:[`One digit`,`Ratio`,`Long ratio`]},g={component:i,args:{children:`One digit`,variant:`circular`},argTypes:{children:{control:`select`,options:Object.keys(m),mapping:m},variant:{control:`inline-radio`,options:[`circular`,`rounded`]}}},_={},v={parameters:{controls:{disable:!0}},render:()=>(0,f.jsx)(u,{columns:[`Avatar`],rows:[`circular`,`rounded`].flatMap(e=>h[e].map(t=>({label:`${e}, ${t}`,cells:[(0,f.jsx)(i,{variant:e,children:m[t]},t)]})))}),play:async({canvas:e,step:t})=>{let n=t=>{let n=c({canvas:e,label:t}).getByRole(`cell`).querySelector(`.MuiAvatar-root`);if(!n)throw Error(`No avatar in ${t}`);let{width:r,height:i}=n.getBoundingClientRect();return{width:r,height:i}};await t(`Circular avatars stay a 24 px circle`,async()=>{for(let e of h.circular)await p(n(`circular, ${e}`)).toEqual({width:24,height:24})}),await t(`Rounded avatars grow with their content`,async()=>{let e=n(`rounded, Ratio`),t=n(`rounded, Long ratio`);await p(e.height).toBe(24),await p(t.height).toBe(24),await p(t.width).toBeGreaterThan(e.width)})}},y=[`Default`,`Variants`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <VariantsTable columns={['Avatar']} rows={(['circular', 'rounded'] as const).flatMap(variant => mapVariantsToContents[variant].map((content: Content) => ({
    label: \`\${variant}, \${content}\`,
    cells: [<Avatar key={content} variant={variant}>
              {mapContentsToChildren[content]}
            </Avatar>]
  })))} />,
  play: async ({
    canvas,
    step
  }) => {
    const getSize = (label: string) => {
      const avatar = getVariantRow({
        canvas,
        label
      }).getByRole('cell').querySelector('.MuiAvatar-root');
      if (!avatar) throw new Error(\`No avatar in \${label}\`);
      const {
        width,
        height
      } = avatar.getBoundingClientRect();
      return {
        width,
        height
      };
    };
    await step('Circular avatars stay a 24 px circle', async () => {
      for (const content of mapVariantsToContents.circular) await expect(getSize(\`circular, \${content}\`)).toEqual({
        width: 24,
        height: 24
      });
    });
    await step('Rounded avatars grow with their content', async () => {
      const ratio = getSize('rounded, Ratio');
      const longRatio = getSize('rounded, Long ratio');
      await expect(ratio.height).toBe(24);
      await expect(longRatio.height).toBe(24);
      await expect(longRatio.width).toBeGreaterThan(ratio.width);
    });
  }
}`,...v.parameters?.docs?.source}}}})))()}export{b as n,d as t};