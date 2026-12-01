import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./Typography-BIJW7cqM.js";import{f as a,p as o}from"./iframe-BXYlcQxr.js";var s=t({Default:()=>f,OtherUser:()=>m,Owner:()=>p,__namedExportsOrder:()=>h,default:()=>u}),c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{r(),o(),c=n(),{expect:l}=__STORYBOOK_MODULE_TEST__,u={component:a,argTypes:{children:{control:!1}},args:{addLabel:`Add set`,addTo:`/sets/add`,children:(0,c.jsx)(i,{children:`Children`})}},d=`Import Brickset CSV`,f={play:async({canvas:e})=>{await l(e.getByRole(`link`,{name:`Add set`})).toHaveAttribute(`href`,`/sets/add`),await l(e.queryByRole(`button`,{name:d})).not.toBeInTheDocument()}},p={globals:{role:`owner`},tags:[`!autodocs`,`!dev`],play:async({canvas:e})=>{await l(e.getByRole(`link`,{name:`Add set`})).toBeVisible(),await l(e.getByRole(`button`,{name:d})).toBeVisible()}},m={globals:{role:`otherUser`},tags:[`!autodocs`,`!dev`,`!test`],play:async({canvas:e})=>{await l(e.getByRole(`link`,{name:`Add set`})).toBeVisible(),await l(e.queryByRole(`button`,{name:d})).not.toBeInTheDocument()}},h=[`Default`,`Owner`,`OtherUser`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('link', {
      name: 'Add set'
    })).toHaveAttribute('href', '/sets/add');
    await expect(canvas.queryByRole('button', {
      name: importName
    })).not.toBeInTheDocument();
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  globals: {
    role: 'owner'
  },
  tags: ['!autodocs', '!dev'],
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('link', {
      name: 'Add set'
    })).toBeVisible();
    await expect(canvas.getByRole('button', {
      name: importName
    })).toBeVisible();
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  globals: {
    role: 'otherUser'
  },
  tags: ['!autodocs', '!dev', '!test'],
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('link', {
      name: 'Add set'
    })).toBeVisible();
    await expect(canvas.queryByRole('button', {
      name: importName
    })).not.toBeInTheDocument();
  }
}`,...m.parameters?.docs?.source}}}})))()}export{g as n,s as t};