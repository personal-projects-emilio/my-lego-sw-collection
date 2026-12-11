import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{a as n,i as r}from"./TagsDrawer-lnq-7R17.js";var i=t({Default:()=>h,__namedExportsOrder:()=>g,default:()=>d}),a,o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),{expect:a,fn:o,screen:s,userEvent:c,waitFor:l,within:u}=__STORYBOOK_MODULE_TEST__,d={component:r,parameters:{docs:{story:{height:`600px`}}},args:{onClose:o()}},f=async e=>{let t=await s.findByRole(`textbox`,{name:`Tag label`});await c.clear(t),await c.type(t,`${e}{Enter}`)},p=async({tag:e,action:t})=>{await c.click(s.getByRole(`button`,{name:`Actions for ${e}`})),await c.click(await s.findByRole(`menuitem`,{name:t}))},m=async e=>{let{left:t,top:n,width:r,height:i}=e.getBoundingClientRect(),a=t+r/2,o=n+i/2;await c.pointer([{keys:`[MouseLeft>]`,target:e,coords:{clientX:a,clientY:o}},{target:e,coords:{clientX:a+8,clientY:o}},{target:e,coords:{clientX:a+32,clientY:o}},{keys:`[/MouseLeft]`,target:e}])},h={play:async({step:e})=>{let t=u(await s.findByRole(`dialog`,{name:/Tags/})),n=e=>l(()=>a(t.getByText(e)).toBeVisible());await e(`Add a root tag`,async()=>{await c.click(t.getByRole(`button`,{name:`Add root`})),await f(`Mock Droids`),await n(`Added Mock Droids`)}),await e(`Rename it from its menu`,async()=>{await p({tag:`Mock Droids`,action:`Rename`}),await f(`Mock Ships`),await n(`Renamed Mock Droids to Mock Ships`)}),await e(`Undo the rename`,async()=>{await c.click(t.getByRole(`button`,{name:`Undo`})),await n(`Added Mock Droids`),await a(t.queryByText(`Mock Ships`)).not.toBeInTheDocument()}),await e(`Add a tag inside another`,async()=>{await c.click(t.getByRole(`button`,{name:`Add a tag inside Vehicles`})),await f(`Mock Speeder`),await n(`Added Mock Speeder`),await a(t.getByText(`Mock Speeder`)).toBeVisible()}),await e(`Delete it after confirming`,async()=>{await p({tag:`Mock Speeder`,action:`Delete`});let e=u(await s.findByRole(`dialog`,{name:/delete Mock Speeder/}));await c.click(e.getByRole(`button`,{name:`Delete`})),await n(`Deleted Mock Speeder`),await a(t.queryByText(`Mock Speeder`)).not.toBeInTheDocument()}),await e(`Drag a tag to the right to move it inside the one above`,async()=>{await m(t.getByRole(`button`,{name:`Move Exclusive`})),await n(`Moved Exclusive into Characters`)})}},g=[`Default`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  play: async ({
    step
  }) => {
    const drawer = within(await screen.findByRole('dialog', {
      name: /Tags/
    }));
    const assertLastEdit = (text: string) => waitFor(() => expect(drawer.getByText(text)).toBeVisible());
    await step('Add a root tag', async () => {
      await userEvent.click(drawer.getByRole('button', {
        name: 'Add root'
      }));
      await fillLabel('Mock Droids');
      await assertLastEdit('Added Mock Droids');
    });
    await step('Rename it from its menu', async () => {
      await pickAction({
        tag: 'Mock Droids',
        action: 'Rename'
      });
      await fillLabel('Mock Ships');
      await assertLastEdit('Renamed Mock Droids to Mock Ships');
    });
    await step('Undo the rename', async () => {
      await userEvent.click(drawer.getByRole('button', {
        name: 'Undo'
      }));
      await assertLastEdit('Added Mock Droids');
      await expect(drawer.queryByText('Mock Ships')).not.toBeInTheDocument();
    });
    await step('Add a tag inside another', async () => {
      await userEvent.click(drawer.getByRole('button', {
        name: 'Add a tag inside Vehicles'
      }));
      await fillLabel('Mock Speeder');
      await assertLastEdit('Added Mock Speeder');
      await expect(drawer.getByText('Mock Speeder')).toBeVisible();
    });
    await step('Delete it after confirming', async () => {
      await pickAction({
        tag: 'Mock Speeder',
        action: 'Delete'
      });
      const dialog = within(await screen.findByRole('dialog', {
        name: /delete Mock Speeder/
      }));
      await userEvent.click(dialog.getByRole('button', {
        name: 'Delete'
      }));
      await assertLastEdit('Deleted Mock Speeder');
      await expect(drawer.queryByText('Mock Speeder')).not.toBeInTheDocument();
    });
    await step('Drag a tag to the right to move it inside the one above', async () => {
      await moveHandleRight(drawer.getByRole('button', {
        name: 'Move Exclusive'
      }));
      await assertLastEdit('Moved Exclusive into Characters');
    });
  }
}`,...h.parameters?.docs?.source}}}})))()}export{_ as n,i as t};