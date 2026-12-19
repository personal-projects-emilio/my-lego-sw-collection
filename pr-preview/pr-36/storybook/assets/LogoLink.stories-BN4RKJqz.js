import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./LogoLink-DR_O4WgC.js";import{n as a,t as o}from"./VariantsTable-DpPaU_tF.js";var s=t({Default:()=>p,Variants:()=>m,__namedExportsOrder:()=>h,default:()=>f}),c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{a(),r(),c=n(),{expect:l}=__STORYBOOK_MODULE_TEST__,u=[`small`,`medium`,`large`],d=[{target:`brickset`,variant:`minifig`,id:`sw0001a`,href:`https://brickset.com/minifigs/sw0001a`},{target:`brickset`,variant:`set`,id:`75192-1`,href:`https://brickset.com/sets/75192-1`},{target:`bricklink`,variant:`minifig`,id:`sw0001a`,href:`https://www.bricklink.com/v2/catalog/catalogitem.page?M=sw0001a`},{target:`bricklink`,variant:`set`,id:`75192-1`,href:`https://www.bricklink.com/v2/catalog/catalogitem.page?S=75192-1`}],f={component:i,args:{id:`sw0001a`,size:`medium`,target:`brickset`,variant:`minifig`},argTypes:{id:{control:`text`},size:{control:`inline-radio`,options:u},target:{control:`inline-radio`,options:[`brickset`,`bricklink`]},variant:{control:`inline-radio`,options:[`minifig`,`set`]}}},p={play:async({canvas:e})=>{await l(e.getByRole(`link`)).toHaveAttribute(`href`,`https://brickset.com/minifigs/sw0001a`)}},m={parameters:{controls:{disable:!0}},render:()=>(0,c.jsx)(o,{columns:[...u],rows:d.map(({target:e,variant:t,id:n})=>({label:`${e}, ${t}`,cells:u.map(r=>(0,c.jsx)(i,{id:n,size:r,target:e,variant:t},r))}))}),play:async({canvas:e})=>{for(let{target:t,variant:n,id:r,href:i}of d){let a=`Link to the ${t} page of the ${n} ${r}`,o=e.getAllByRole(`link`,{name:a});await l(o).toHaveLength(u.length);for(let e of o)await l(e).toHaveAttribute(`href`,i)}}},h=[`Default`,`Variants`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('link')).toHaveAttribute('href', 'https://brickset.com/minifigs/sw0001a');
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <VariantsTable columns={[...sizes]} rows={links.map(({
    target,
    variant,
    id
  }) => ({
    label: \`\${target}, \${variant}\`,
    cells: sizes.map(size => <LogoLink key={size} id={id} size={size} target={target} variant={variant} />)
  }))} />,
  play: async ({
    canvas
  }) => {
    for (const {
      target,
      variant,
      id,
      href
    } of links) {
      const name = \`Link to the \${target} page of the \${variant} \${id}\`;
      const anchors = canvas.getAllByRole('link', {
        name
      });
      await expect(anchors).toHaveLength(sizes.length);
      for (const anchor of anchors) await expect(anchor).toHaveAttribute('href', href);
    }
  }
}`,...m.parameters?.docs?.source}}}})))()}export{g as n,s as t};