import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{n as i,t as a}from"./Button-C0QKjM2S.js";import{a as o,i as s,n as c,o as l,r as u,t as d}from"./DialogTitle-BV4tgouG.js";import{i as f,r as p}from"./SnackbarProvider.constants-DIRtGwYu.js";var m=t({Default:()=>E,InsideDialog:()=>D,__namedExportsOrder:()=>O,default:()=>T}),h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{h=n(),i(),l(),s(),c(),p(),g=r(),{expect:_,screen:v,userEvent:y,waitFor:b}=__STORYBOOK_MODULE_TEST__,x=({requests:e})=>{let t=f();return(0,g.jsx)(a,{onClick:()=>e.forEach(t),variant:`contained`,children:`Show messages`})},S=({requests:e})=>{let[t,n]=(0,h.useState)(!1);return(0,g.jsxs)(o,{open:!0,children:[(0,g.jsx)(d,{children:`Add a set`}),(0,g.jsxs)(u,{children:[(0,g.jsx)(x,{requests:e}),(0,g.jsx)(a,{onClick:()=>n(!0),children:`Open details`}),(0,g.jsxs)(o,{open:t,children:[(0,g.jsx)(d,{children:`Details`}),(0,g.jsx)(u,{children:(0,g.jsx)(a,{onClick:()=>n(!1),children:`Hide details`})})]})]})]})},C=()=>y.click(v.getByRole(`button`,{name:`Show messages`})),w=()=>y.click(v.getByRole(`button`,{name:`Close`})),T={component:x,parameters:{docs:{story:{height:`240px`}}},argTypes:{requests:{control:!1}}},E={args:{requests:[{message:`Unable to save the set`},{message:`Unable to save the set`},{message:`Unable to save the minifig`}]},play:async()=>{await C();let e=await v.findAllByRole(`alert`);await _(e).toHaveLength(1),await _(e[0]).toHaveTextContent(`Unable to save the set`),await w();let t=await v.findByText(`Unable to save the minifig`);await b(()=>_(t).toBeVisible()),await _(v.queryByText(`Unable to save the set`)).toBeNull(),await w(),await b(()=>_(v.queryByRole(`alert`)).toBeNull())}},D={tags:[`!autodocs`,`!dev`],args:{requests:[{message:`Unable to add the set`}]},render:e=>(0,g.jsx)(S,{...e}),play:async()=>{await C(),await _(await v.findByRole(`alert`)).toHaveTextContent(`Unable to add the set`),await y.click(v.getByRole(`button`,{name:`Open details`}));let e=await v.findByRole(`button`,{name:`Hide details`});await _(await v.findByRole(`alert`)).toBeVisible(),await y.click(e),await b(()=>_(e).not.toBeInTheDocument()),await _(await v.findByRole(`alert`)).toBeVisible()}},O=[`Default`,`InsideDialog`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs', '!dev'],
  args: {
    requests: [{
      message: 'Unable to add the set'
    }]
  },
  render: args => <NestedDialogs {...args} />,
  play: async () => {
    await showMessages();
    await expect(await screen.findByRole('alert')).toHaveTextContent('Unable to add the set');
    await userEvent.click(screen.getByRole('button', {
      name: 'Open details'
    }));
    const hideDetails = await screen.findByRole('button', {
      name: 'Hide details'
    });
    await expect(await screen.findByRole('alert')).toBeVisible();
    await userEvent.click(hideDetails);
    await waitFor(() => expect(hideDetails).not.toBeInTheDocument());
    await expect(await screen.findByRole('alert')).toBeVisible();
  }
}`,...D.parameters?.docs?.source}}}})))()}export{k as n,m as t};