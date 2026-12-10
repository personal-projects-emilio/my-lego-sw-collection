import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n,t as r}from"./DisplayIfOwner-DGzeXDCP.js";var i=t({Default:()=>c,LoggedOut:()=>u,OtherUser:()=>l,__namedExportsOrder:()=>d,default:()=>s}),a,o,s,c,l,u,d;function f(){return(f=e((()=>{n(),{expect:a}=__STORYBOOK_MODULE_TEST__,o=`Only the owner sees this`,s={component:r,args:{children:o},argTypes:{children:{control:`text`}}},c={globals:{role:`owner`},play:async({canvas:e})=>{await a(e.getByText(o)).toBeVisible()}},l={globals:{role:`otherUser`},tags:[`!autodocs`,`!dev`],play:async({canvas:e})=>{await a(e.queryByText(o)).not.toBeInTheDocument()}},u={globals:{role:`anonymous`},tags:[`!autodocs`,`!dev`],play:async({canvas:e})=>{await a(e.queryByText(o)).not.toBeInTheDocument()}},d=[`Default`,`OtherUser`,`LoggedOut`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  globals: {
    role: 'owner'
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText(ownerContent)).toBeVisible();
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  globals: {
    role: 'otherUser'
  },
  tags: ['!autodocs', '!dev'],
  play: async ({
    canvas
  }) => {
    await expect(canvas.queryByText(ownerContent)).not.toBeInTheDocument();
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  globals: {
    role: 'anonymous'
  },
  tags: ['!autodocs', '!dev'],
  play: async ({
    canvas
  }) => {
    await expect(canvas.queryByText(ownerContent)).not.toBeInTheDocument();
  }
}`,...u.parameters?.docs?.source}}}})))()}export{f as n,i as t};