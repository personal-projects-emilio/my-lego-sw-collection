import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./Button-C0QKjM2S.js";import{a,i as o,n as s,o as c,r as l,t as u}from"./DialogTitle-BV4tgouG.js";import{i as d,r as f}from"./SnackbarProvider.constants-DIRtGwYu.js";var p=t({Default:()=>C,InsideDialog:()=>w,__namedExportsOrder:()=>T,default:()=>S}),m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{r(),c(),o(),s(),f(),m=n(),{expect:h,screen:g,userEvent:_,waitFor:v}=__STORYBOOK_MODULE_TEST__,y=({requests:e})=>{let t=d();return(0,m.jsx)(i,{onClick:()=>e.forEach(t),variant:`contained`,children:`Show messages`})},b=()=>_.click(g.getByRole(`button`,{name:`Show messages`})),x=()=>_.click(g.getByRole(`button`,{name:`Close`})),S={component:y,parameters:{docs:{story:{height:`240px`}}},argTypes:{requests:{control:!1}}},C={args:{requests:[{message:`Unable to save the set`},{message:`Unable to save the set`},{message:`Unable to save the minifig`}]},play:async()=>{await b();let e=await g.findAllByRole(`alert`);await h(e).toHaveLength(1),await h(e[0]).toHaveTextContent(`Unable to save the set`),await x();let t=await g.findByText(`Unable to save the minifig`);await v(()=>h(t).toBeVisible()),await h(g.queryByText(`Unable to save the set`)).toBeNull(),await x(),await v(()=>h(g.queryByRole(`alert`)).toBeNull())}},w={tags:[`!autodocs`,`!dev`],args:{requests:[{message:`Unable to add the set`}]},render:e=>(0,m.jsxs)(a,{open:!0,children:[(0,m.jsx)(u,{children:`Add a set`}),(0,m.jsx)(l,{children:(0,m.jsx)(y,{...e})})]}),play:async()=>{await b(),await h(await g.findByRole(`alert`)).toHaveTextContent(`Unable to add the set`)}},T=[`Default`,`InsideDialog`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs', '!dev'],
  args: {
    requests: [{
      message: 'Unable to add the set'
    }]
  },
  render: args => <Dialog open>
      <DialogTitle>Add a set</DialogTitle>
      <DialogContent>
        <SnackbarTrigger {...args} />
      </DialogContent>
    </Dialog>,
  play: async () => {
    await showMessages();
    await expect(await screen.findByRole('alert')).toHaveTextContent('Unable to add the set');
  }
}`,...w.parameters?.docs?.source}}}})))()}export{E as n,p as t};