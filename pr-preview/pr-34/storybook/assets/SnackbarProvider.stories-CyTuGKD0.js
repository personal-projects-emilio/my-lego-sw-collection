import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./Button-BZpDL4l0.js";import{i as a,r as o}from"./SnackbarProvider.constants-DIRtGwYu.js";var s=t({Default:()=>_,__namedExportsOrder:()=>v,default:()=>g}),c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{r(),o(),c=n(),{expect:l,screen:u,userEvent:d,waitFor:f}=__STORYBOOK_MODULE_TEST__,p=({requests:e})=>{let t=a();return(0,c.jsx)(i,{onClick:()=>e.forEach(t),variant:`contained`,children:`Show messages`})},m=()=>d.click(u.getByRole(`button`,{name:`Show messages`})),h=()=>d.click(u.getByRole(`button`,{name:`Close`})),g={component:p,parameters:{docs:{story:{height:`240px`}}},argTypes:{requests:{control:!1}}},_={args:{requests:[{message:`Unable to save the set`},{message:`Unable to save the set`},{message:`Unable to save the minifig`}]},play:async()=>{await m();let e=await u.findAllByRole(`alert`);await l(e).toHaveLength(1),await l(e[0]).toHaveTextContent(`Unable to save the set`),await h();let t=await u.findByText(`Unable to save the minifig`);await f(()=>l(t).toBeVisible()),await l(u.queryByText(`Unable to save the set`)).toBeNull(),await h(),await f(()=>l(u.queryByRole(`alert`)).toBeNull())}},v=[`Default`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    requests: [{
      message: 'Unable to save the set'
    }, {
      message: 'Unable to save the set'
    }, {
      message: 'Unable to save the minifig'
    }]
  },
  play: async () => {
    await showMessages();
    const alerts = await screen.findAllByRole('alert');
    await expect(alerts).toHaveLength(1);
    await expect(alerts[0]).toHaveTextContent('Unable to save the set');
    await closeAlert();
    const next = await screen.findByText('Unable to save the minifig');
    await waitFor(() => expect(next).toBeVisible());
    await expect(screen.queryByText('Unable to save the set')).toBeNull();
    await closeAlert();
    await waitFor(() => expect(screen.queryByRole('alert')).toBeNull());
  }
}`,..._.parameters?.docs?.source}}}})))()}export{y as n,s as t};