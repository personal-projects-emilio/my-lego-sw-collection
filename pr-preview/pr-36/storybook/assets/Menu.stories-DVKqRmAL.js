import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{n as i,t as a}from"./Menu-DapDcTVq.js";import{n as o,t as s}from"./Button-C0QKjM2S.js";import{D as c,H as l,p as u}from"./md-DzC9NkpU.js";var d=t({Default:()=>w,__namedExportsOrder:()=>T,default:()=>x}),f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{f=n(),l(),o(),i(),p=r(),{expect:m,fn:h,screen:g,userEvent:_,waitFor:v,within:y}=__STORYBOOK_MODULE_TEST__,b=({onClose:e,...t})=>{let[n,r]=(0,f.useState)();return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(s,{"aria-expanded":!!n,"aria-haspopup":`menu`,onClick:e=>r(e.currentTarget),variant:`outlined`,children:`Open menu`}),(0,p.jsx)(a,{...t,anchor:n,onClose:()=>{r(void 0),e()}})]})},x={component:a,parameters:{docs:{story:{height:`400px`,inline:!1}}},render:e=>(0,p.jsx)(b,{...e}),argTypes:{anchor:{control:!1},items:{control:!1}},args:{onClose:h(),items:[{kind:`submenu`,key:`sort`,label:`Submenu with shortcut`,shortcut:`Click`,items:[{kind:`radio`,key:`asc`,label:`Radio checked`,checked:!0,onClick:h()},{kind:`radio`,key:`desc`,label:`Radio unchecked`,checked:!1,onClick:h()}]},{kind:`action`,key:`clear`,label:`Disabled action`,disabled:!0,onClick:h()},{kind:`action`,key:`standard`,label:`Standard action`,onClick:h()},{kind:`divider`,key:`divider`},{kind:`action`,key:`pin`,label:`Action with icon`,icon:(0,p.jsx)(c,{}),onClick:h()},{kind:`switch`,key:`total`,label:`Switch`,checked:!0,onClick:h()},{kind:`link`,key:`sets`,label:`Link`,to:`/sets`},{kind:`action`,key:`reset`,label:`Destructive action`,icon:(0,p.jsx)(u,{}),destructive:!0,onClick:h()}]}},S=({items:e,key:t})=>{let n=e.flatMap(e=>e.kind===`submenu`?[e,...e.items]:[e]).find(e=>e.key===t);if(!n||!(`onClick`in n))throw Error(`No onClick for ${t}`);return n.onClick},C=()=>v(()=>m(g.queryByRole(`menu`)).not.toBeInTheDocument()),w={play:async({args:e,canvas:t,step:n})=>{let r=async()=>{await _.click(t.getByRole(`button`,{name:`Open menu`}));let e=await g.findByRole(`menu`);return await v(()=>m(e).toBeVisible()),y(e)};await n(`An action calls its onClick and closes the menu`,async()=>{let t=await r();await _.click(t.getByRole(`menuitem`,{name:`Standard action`})),await m(S({items:e.items,key:`standard`})).toHaveBeenCalledOnce(),await C()}),await n(`A disabled action is marked disabled`,async()=>{let e=await r();await m(e.getByRole(`menuitem`,{name:`Disabled action`})).toHaveAttribute(`aria-disabled`,`true`)}),await n(`A switch calls its onClick and keeps the menu open`,async()=>{let t=y(g.getByRole(`menu`)).getByRole(`menuitemcheckbox`,{name:`Switch`});await m(t).toHaveAttribute(`aria-checked`,`true`),await _.click(t),await m(S({items:e.items,key:`total`})).toHaveBeenCalledOnce(),await m(g.getByRole(`menu`)).toBeVisible()}),await n(`Clicking the switch itself reaches the item`,async()=>{let t=y(g.getByRole(`menu`)).getByRole(`menuitemcheckbox`,{name:`Switch`}),n=t.querySelector(`.MuiSwitch-root`)?.getBoundingClientRect();if(!n)throw Error(`No switch in the item`);let r=document.elementFromPoint(n.x+n.width/2,n.y+n.height/2);if(!(r instanceof HTMLElement))throw Error(`Nothing to click`);await m(t).toContainElement(r),await m(r).not.toBeInstanceOf(HTMLInputElement),await _.click(r),await m(S({items:e.items,key:`total`})).toHaveBeenCalledTimes(2)}),await n(`The menu stays open after a switch`,async()=>{await m(g.getByRole(`menu`)).toBeVisible()}),await n(`A link points to its route`,async()=>{let e=y(g.getByRole(`menu`));await m(e.getByRole(`menuitem`,{name:`Link`})).toHaveAttribute(`href`,`/sets`)}),await n(`A submenu opens on hover`,async()=>{let e=y(g.getByRole(`menu`));await _.hover(e.getByRole(`menuitem`,{name:/Submenu with shortcut/})),await m(await g.findByRole(`menuitemradio`,{name:`Radio checked`})).toHaveAttribute(`aria-checked`,`true`)}),await n(`A radio calls its onClick and closes the menu`,async()=>{await _.click(g.getByRole(`menuitemradio`,{name:`Radio unchecked`})),await m(S({items:e.items,key:`desc`})).toHaveBeenCalledOnce(),await C()}),await n(`ArrowRight opens a submenu and ArrowLeft closes it`,async()=>{let e=(await r()).getByRole(`menuitem`,{name:/Submenu with shortcut/});e.focus(),await _.keyboard(`{ArrowRight}`);let t=await g.findByRole(`menuitemradio`,{name:`Radio checked`});await v(()=>m(t).toHaveFocus()),await _.keyboard(`{ArrowLeft}`),await v(()=>m(e).toHaveFocus()),await v(()=>m(g.queryByRole(`menuitemradio`)).not.toBeInTheDocument())}),await n(`Escape or ArrowLeft closes a hovered submenu, whatever had focus`,async()=>{let e=y(g.getByRole(`menu`)),t=e.getByRole(`menuitem`,{name:/Submenu with shortcut/}),n=e.getByRole(`menuitem`,{name:`Standard action`});for(let e of[`{Escape}`,`{ArrowLeft}`])await _.hover(n),n.focus(),await _.hover(t),await g.findByRole(`menuitemradio`,{name:`Radio checked`}),await _.keyboard(e),await v(()=>m(g.queryByRole(`menuitemradio`)).not.toBeInTheDocument()),await m(t).toHaveFocus()}),await n(`Escape closes a clicked submenu, then the menu`,async()=>{let e=y(g.getByRole(`menu`)).getByRole(`menuitem`,{name:/Submenu with shortcut/});await _.click(e),await g.findByRole(`menuitemradio`,{name:`Radio checked`}),await _.keyboard(`{Escape}`),await v(()=>m(g.queryByRole(`menuitemradio`)).not.toBeInTheDocument()),await m(e).toHaveFocus(),await _.keyboard(`{Escape}`),await C()}),await n(`Arrowing off a hovered submenu closes it, then Escape closes the menu`,async()=>{let e=await r();await _.hover(e.getByRole(`menuitem`,{name:/Submenu with shortcut/})),await g.findByRole(`menuitemradio`,{name:`Radio checked`}),await _.keyboard(`{ArrowDown}`),await v(()=>m(g.queryByRole(`menuitemradio`)).not.toBeInTheDocument()),await _.keyboard(`{Escape}`),await C()}),await n(`Typing in a submenu keeps the focus in it`,async()=>{(await r()).getByRole(`menuitem`,{name:/Submenu with shortcut/}).focus(),await _.keyboard(`{ArrowRight}`);let e=await g.findByRole(`menuitemradio`,{name:`Radio checked`});await v(()=>m(e).toHaveFocus()),await _.keyboard(`s`),await m(e).toHaveFocus(),await _.keyboard(`{Escape}`),await v(()=>m(g.queryByRole(`menuitemradio`)).not.toBeInTheDocument()),await _.keyboard(`{Escape}`),await C()}),await r()}},T=[`Default`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  play: async ({
    args,
    canvas,
    step
  }) => {
    const openMenu = async () => {
      await userEvent.click(canvas.getByRole('button', {
        name: 'Open menu'
      }));
      const menu = await screen.findByRole('menu');
      await waitFor(() => expect(menu).toBeVisible());
      return within(menu);
    };
    await step('An action calls its onClick and closes the menu', async () => {
      const menu = await openMenu();
      await userEvent.click(menu.getByRole('menuitem', {
        name: 'Standard action'
      }));
      await expect(getOnClick({
        items: args.items,
        key: 'standard'
      })).toHaveBeenCalledOnce();
      await assertMenuClosed();
    });
    await step('A disabled action is marked disabled', async () => {
      const menu = await openMenu();
      await expect(menu.getByRole('menuitem', {
        name: 'Disabled action'
      })).toHaveAttribute('aria-disabled', 'true');
    });
    await step('A switch calls its onClick and keeps the menu open', async () => {
      const menu = within(screen.getByRole('menu'));
      const toggle = menu.getByRole('menuitemcheckbox', {
        name: 'Switch'
      });
      await expect(toggle).toHaveAttribute('aria-checked', 'true');
      await userEvent.click(toggle);
      await expect(getOnClick({
        items: args.items,
        key: 'total'
      })).toHaveBeenCalledOnce();
      await expect(screen.getByRole('menu')).toBeVisible();
    });
    await step('Clicking the switch itself reaches the item', async () => {
      const toggle = within(screen.getByRole('menu')).getByRole('menuitemcheckbox', {
        name: 'Switch'
      });
      const switchBounds = toggle.querySelector('.MuiSwitch-root')?.getBoundingClientRect();
      if (!switchBounds) throw new Error('No switch in the item');
      const target = document.elementFromPoint(switchBounds.x + switchBounds.width / 2, switchBounds.y + switchBounds.height / 2);
      if (!(target instanceof HTMLElement)) throw new Error('Nothing to click');
      await expect(toggle).toContainElement(target);
      await expect(target).not.toBeInstanceOf(HTMLInputElement);
      await userEvent.click(target);
      await expect(getOnClick({
        items: args.items,
        key: 'total'
      })).toHaveBeenCalledTimes(2);
    });
    await step('The menu stays open after a switch', async () => {
      await expect(screen.getByRole('menu')).toBeVisible();
    });
    await step('A link points to its route', async () => {
      const menu = within(screen.getByRole('menu'));
      await expect(menu.getByRole('menuitem', {
        name: 'Link'
      })).toHaveAttribute('href', '/sets');
    });
    await step('A submenu opens on hover', async () => {
      const menu = within(screen.getByRole('menu'));
      await userEvent.hover(menu.getByRole('menuitem', {
        name: /Submenu with shortcut/
      }));
      await expect(await screen.findByRole('menuitemradio', {
        name: 'Radio checked'
      })).toHaveAttribute('aria-checked', 'true');
    });
    await step('A radio calls its onClick and closes the menu', async () => {
      await userEvent.click(screen.getByRole('menuitemradio', {
        name: 'Radio unchecked'
      }));
      await expect(getOnClick({
        items: args.items,
        key: 'desc'
      })).toHaveBeenCalledOnce();
      await assertMenuClosed();
    });
    await step('ArrowRight opens a submenu and ArrowLeft closes it', async () => {
      const menu = await openMenu();
      const submenuItem = menu.getByRole('menuitem', {
        name: /Submenu with shortcut/
      });
      submenuItem.focus();
      await userEvent.keyboard('{ArrowRight}');
      const radio = await screen.findByRole('menuitemradio', {
        name: 'Radio checked'
      });
      await waitFor(() => expect(radio).toHaveFocus());
      await userEvent.keyboard('{ArrowLeft}');
      await waitFor(() => expect(submenuItem).toHaveFocus());
      await waitFor(() => expect(screen.queryByRole('menuitemradio')).not.toBeInTheDocument());
    });
    await step('Escape or ArrowLeft closes a hovered submenu, whatever had focus', async () => {
      const menu = within(screen.getByRole('menu'));
      const submenuItem = menu.getByRole('menuitem', {
        name: /Submenu with shortcut/
      });
      const standardAction = menu.getByRole('menuitem', {
        name: 'Standard action'
      });
      for (const key of ['{Escape}', '{ArrowLeft}']) {
        await userEvent.hover(standardAction);
        standardAction.focus();
        await userEvent.hover(submenuItem);
        await screen.findByRole('menuitemradio', {
          name: 'Radio checked'
        });
        await userEvent.keyboard(key);
        await waitFor(() => expect(screen.queryByRole('menuitemradio')).not.toBeInTheDocument());
        await expect(submenuItem).toHaveFocus();
      }
    });
    await step('Escape closes a clicked submenu, then the menu', async () => {
      const submenuItem = within(screen.getByRole('menu')).getByRole('menuitem', {
        name: /Submenu with shortcut/
      });
      await userEvent.click(submenuItem);
      await screen.findByRole('menuitemradio', {
        name: 'Radio checked'
      });
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(screen.queryByRole('menuitemradio')).not.toBeInTheDocument());
      await expect(submenuItem).toHaveFocus();
      await userEvent.keyboard('{Escape}');
      await assertMenuClosed();
    });
    await step('Arrowing off a hovered submenu closes it, then Escape closes the menu', async () => {
      const menu = await openMenu();
      await userEvent.hover(menu.getByRole('menuitem', {
        name: /Submenu with shortcut/
      }));
      await screen.findByRole('menuitemradio', {
        name: 'Radio checked'
      });
      await userEvent.keyboard('{ArrowDown}');
      await waitFor(() => expect(screen.queryByRole('menuitemradio')).not.toBeInTheDocument());
      await userEvent.keyboard('{Escape}');
      await assertMenuClosed();
    });
    await step('Typing in a submenu keeps the focus in it', async () => {
      const menu = await openMenu();
      menu.getByRole('menuitem', {
        name: /Submenu with shortcut/
      }).focus();
      await userEvent.keyboard('{ArrowRight}');
      const radio = await screen.findByRole('menuitemradio', {
        name: 'Radio checked'
      });
      await waitFor(() => expect(radio).toHaveFocus());
      await userEvent.keyboard('s');
      await expect(radio).toHaveFocus();
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(screen.queryByRole('menuitemradio')).not.toBeInTheDocument());
      await userEvent.keyboard('{Escape}');
      await assertMenuClosed();
    });
    await openMenu();
  }
}`,...w.parameters?.docs?.source}}}})))()}export{E as n,d as t};