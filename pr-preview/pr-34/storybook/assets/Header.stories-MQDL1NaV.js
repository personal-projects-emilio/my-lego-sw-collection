import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{g as n,h as r}from"./iframe-hymwY2lB.js";var i=t({Default:()=>p,OtherUser:()=>h,Owner:()=>m,SmallScreen:()=>g,__namedExportsOrder:()=>_,default:()=>l}),a,o,s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),{expect:a,screen:o,userEvent:s,within:c}=__STORYBOOK_MODULE_TEST__,l={component:r,parameters:{layout:`fullscreen`,route:`/minifigs`}},u=[[`Minifigs`,`/minifigs`],[`Sets`,`/sets`],[`Timeline`,`/timeline`]],d=[[`Loose minifigs`,`/loose-minifigs`],[`Resale sets`,`/resale-sets`]],f=async e=>c(await e.findByRole(`tablist`,{name:`Application tab navigation`})),p={play:async({canvas:e,step:t})=>{let n=await f(e);await t(`Each public tab links to its page`,async()=>{for(let[e,t]of u)await a(n.getByRole(`tab`,{name:e})).toHaveAttribute(`href`,t)}),await t(`Logged out shows Login and no private tabs`,async()=>{await a(n.getByRole(`tab`,{name:`Login`})).toHaveAttribute(`href`,`/auth`);for(let[e]of d)await a(n.queryByRole(`tab`,{name:e})).not.toBeInTheDocument()})}},m={globals:{role:`owner`},tags:[`!autodocs`,`!dev`],play:async({canvas:e})=>{let t=await f(e);for(let[e,n]of d)await a(t.getByRole(`tab`,{name:e})).toHaveAttribute(`href`,n);await a(t.getByRole(`tab`,{name:`Logout`})).toBeVisible(),await a(t.queryByRole(`tab`,{name:`Login`})).not.toBeInTheDocument()}},h={globals:{role:`otherUser`},tags:[`!autodocs`,`!dev`],play:async({canvas:e})=>{let t=await f(e);await a(t.getByRole(`tab`,{name:`Logout`})).toBeVisible();for(let[e]of d)await a(t.queryByRole(`tab`,{name:e})).not.toBeInTheDocument()}},g={globals:{viewport:{value:`mobile1`}},parameters:{docs:{story:{height:`360px`,inline:!1}}},tags:[`!autodocs`,`!dev`],play:async({canvas:e})=>{await s.click(e.getByRole(`button`,{name:`Application burger menu`}));let t=c(await o.findByRole(`menu`));for(let[e,n]of u)await a(t.getByRole(`menuitem`,{name:e})).toHaveAttribute(`href`,n)}},_=[`Default`,`Owner`,`OtherUser`,`SmallScreen`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    step
  }) => {
    const tabs = await findTabList(canvas);
    await step('Each public tab links to its page', async () => {
      for (const [name, href] of publicTabs) await expect(tabs.getByRole('tab', {
        name
      })).toHaveAttribute('href', href);
    });
    await step('Logged out shows Login and no private tabs', async () => {
      await expect(tabs.getByRole('tab', {
        name: 'Login'
      })).toHaveAttribute('href', '/auth');
      for (const [name] of ownerTabs) await expect(tabs.queryByRole('tab', {
        name
      })).not.toBeInTheDocument();
    });
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  globals: {
    role: 'owner'
  },
  tags: ['!autodocs', '!dev'],
  play: async ({
    canvas
  }) => {
    const tabs = await findTabList(canvas);
    for (const [name, href] of ownerTabs) await expect(tabs.getByRole('tab', {
      name
    })).toHaveAttribute('href', href);
    await expect(tabs.getByRole('tab', {
      name: 'Logout'
    })).toBeVisible();
    await expect(tabs.queryByRole('tab', {
      name: 'Login'
    })).not.toBeInTheDocument();
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  globals: {
    role: 'otherUser'
  },
  tags: ['!autodocs', '!dev'],
  play: async ({
    canvas
  }) => {
    const tabs = await findTabList(canvas);
    await expect(tabs.getByRole('tab', {
      name: 'Logout'
    })).toBeVisible();
    for (const [name] of ownerTabs) await expect(tabs.queryByRole('tab', {
      name
    })).not.toBeInTheDocument();
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'mobile1'
    }
  },
  parameters: {
    docs: {
      story: {
        height: '360px',
        inline: false
      }
    }
  },
  tags: ['!autodocs', '!dev'],
  play: async ({
    canvas
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'Application burger menu'
    }));
    const menu = within(await screen.findByRole('menu'));
    for (const [name, href] of publicTabs) await expect(menu.getByRole('menuitem', {
      name
    })).toHaveAttribute('href', href);
  }
}`,...g.parameters?.docs?.source}}}})))()}export{g as n,v as r,i as t};