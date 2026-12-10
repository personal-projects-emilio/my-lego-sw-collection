import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{_ as n,g as r}from"./iframe-D7PKAcWu.js";var i=t({Default:()=>m,OtherUser:()=>g,Owner:()=>h,SmallScreen:()=>v,SmallScreenLoggedOut:()=>y,SmallScreenOtherUser:()=>x,SmallScreenOwner:()=>b,__namedExportsOrder:()=>S,default:()=>u}),a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),{expect:a,screen:o,userEvent:s,waitFor:c,within:l}=__STORYBOOK_MODULE_TEST__,u={component:r,parameters:{layout:`fullscreen`,route:`/minifigs`}},d=[[`Minifigs`,`/minifigs`],[`Sets`,`/sets`],[`Timeline`,`/timeline`]],f=[[`Loose minifigs`,`/loose-minifigs`],[`Resale sets`,`/resale-sets`]],p=async e=>l(await e.findByRole(`tablist`,{name:`Application tab navigation`})),m={play:async({canvas:e,step:t})=>{let n=await p(e);await t(`Each public tab links to its page`,async()=>{for(let[e,t]of d)await a(n.getByRole(`tab`,{name:e})).toHaveAttribute(`href`,t)}),await t(`Logged out shows Login and no private tabs`,async()=>{await a(n.getByRole(`tab`,{name:`Login`})).toHaveAttribute(`href`,`/auth`);for(let[e]of f)await a(n.queryByRole(`tab`,{name:e})).not.toBeInTheDocument()})}},h={globals:{role:`owner`},tags:[`!autodocs`,`!dev`],play:async({canvas:e})=>{let t=await p(e);for(let[e,n]of f)await a(t.getByRole(`tab`,{name:e})).toHaveAttribute(`href`,n);await a(t.getByRole(`tab`,{name:`Logout`})).toBeVisible(),await a(t.queryByRole(`tab`,{name:`Login`})).not.toBeInTheDocument()}},g={globals:{role:`otherUser`},tags:[`!autodocs`,`!dev`],play:async({canvas:e})=>{let t=await p(e);await a(t.getByRole(`tab`,{name:`Logout`})).toBeVisible();for(let[e]of f)await a(t.queryByRole(`tab`,{name:e})).not.toBeInTheDocument()}},_=async e=>{await s.click(e.getByRole(`button`,{name:`Application burger menu`}));let t=await o.findByRole(`menu`);return await c(()=>a(t).toBeVisible()),l(t)},v={globals:{viewport:{value:`mobile1`}},parameters:{docs:{story:{autoplay:!0,height:`360px`}}},tags:[`!autodocs`,`!dev`],play:async({canvas:e})=>{let t=await _(e);for(let[e,n]of d)await a(t.getByRole(`menuitem`,{name:e})).toHaveAttribute(`href`,n)}},y={globals:{role:`anonymous`,viewport:{value:`mobile1`}},tags:[`!autodocs`,`!dev`],play:async({canvas:e})=>{let t=await _(e);await a(t.getByRole(`menuitem`,{name:`Login`})).toHaveAttribute(`href`,`/auth`);for(let[e]of f)await a(t.queryByRole(`menuitem`,{name:e})).not.toBeInTheDocument()}},b={globals:{role:`owner`,viewport:{value:`mobile1`}},tags:[`!autodocs`,`!dev`],play:async({canvas:e})=>{let t=await _(e);for(let[e,n]of f)await a(t.getByRole(`menuitem`,{name:e})).toHaveAttribute(`href`,n);await a(t.getByRole(`menuitem`,{name:`Logout`})).toBeVisible()}},x={globals:{role:`otherUser`,viewport:{value:`mobile1`}},tags:[`!autodocs`,`!dev`],play:async({canvas:e})=>{let t=await _(e);await a(t.getByRole(`menuitem`,{name:`Logout`})).toBeVisible(),await a(t.queryByRole(`menuitem`,{name:`Login`})).not.toBeInTheDocument();for(let[e]of f)await a(t.queryByRole(`menuitem`,{name:e})).not.toBeInTheDocument()}},S=[`Default`,`Owner`,`OtherUser`,`SmallScreen`,`SmallScreenLoggedOut`,`SmallScreenOwner`,`SmallScreenOtherUser`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'mobile1'
    }
  },
  parameters: {
    docs: {
      story: {
        autoplay: true,
        height: '360px'
      }
    }
  },
  tags: ['!autodocs', '!dev'],
  play: async ({
    canvas
  }) => {
    const menu = await openBurgerMenu(canvas);
    for (const [name, href] of publicTabs) await expect(menu.getByRole('menuitem', {
      name
    })).toHaveAttribute('href', href);
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  globals: {
    role: 'anonymous',
    viewport: {
      value: 'mobile1'
    }
  },
  tags: ['!autodocs', '!dev'],
  play: async ({
    canvas
  }) => {
    const menu = await openBurgerMenu(canvas);
    await expect(menu.getByRole('menuitem', {
      name: 'Login'
    })).toHaveAttribute('href', '/auth');
    for (const [name] of ownerTabs) await expect(menu.queryByRole('menuitem', {
      name
    })).not.toBeInTheDocument();
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  globals: {
    role: 'owner',
    viewport: {
      value: 'mobile1'
    }
  },
  tags: ['!autodocs', '!dev'],
  play: async ({
    canvas
  }) => {
    const menu = await openBurgerMenu(canvas);
    for (const [name, href] of ownerTabs) await expect(menu.getByRole('menuitem', {
      name
    })).toHaveAttribute('href', href);
    await expect(menu.getByRole('menuitem', {
      name: 'Logout'
    })).toBeVisible();
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  globals: {
    role: 'otherUser',
    viewport: {
      value: 'mobile1'
    }
  },
  tags: ['!autodocs', '!dev'],
  play: async ({
    canvas
  }) => {
    const menu = await openBurgerMenu(canvas);
    await expect(menu.getByRole('menuitem', {
      name: 'Logout'
    })).toBeVisible();
    await expect(menu.queryByRole('menuitem', {
      name: 'Login'
    })).not.toBeInTheDocument();
    for (const [name] of ownerTabs) await expect(menu.queryByRole('menuitem', {
      name
    })).not.toBeInTheDocument();
  }
}`,...x.parameters?.docs?.source}}}})))()}export{v as n,C as r,i as t};