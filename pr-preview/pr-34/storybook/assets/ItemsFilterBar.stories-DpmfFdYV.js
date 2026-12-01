import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{p as r,t as i}from"./hooks-C5E9ckJa.js";import{n as a,o,s,t as c}from"./useItemsFilter-DyJlWygi.js";import{f as l,u}from"./TagsDrawer-BPnGsQb5.js";import{_ as d,v as f}from"./iframe-BXYlcQxr.js";var p=t({Default:()=>S,RemovedValues:()=>C,__namedExportsOrder:()=>w,default:()=>x}),m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{i(),d(),u(),s(),c(),m=n(),{expect:h,screen:g,userEvent:_,waitFor:v,within:y}=__STORYBOOK_MODULE_TEST__,b=()=>{let{minifigsList:e}=r(),t=l(),{barProps:n}=a({config:t,items:e});return(0,m.jsx)(o,{...n})},x={component:b,parameters:{docs:{story:{height:`360px`,inline:!1}}}},S={play:async({canvas:e,step:t})=>{let n=e.getByRole(`button`,{name:`Filters`}),r=``;await t(`The Filters button opens the drawer`,async()=>{await _.click(n),await h(n).toHaveAttribute(`aria-expanded`,`true`)}),await t(`Picking a value in the drawer adds a chip`,async()=>{let t=y(await g.findByRole(`dialog`));await _.click(t.getByRole(`combobox`,{name:`Character`}));let[i]=await g.findAllByRole(`option`);r=i.textContent??``,await _.click(i),await _.keyboard(`{Escape}`),await _.click(t.getByRole(`button`,{name:`Close`})),await v(()=>h(e.getByRole(`button`,{name:`Character ${r}`})).toBeVisible()),await h(n).toHaveTextContent(`Filters (1)`)}),await t(`A chip can be turned off and on`,async()=>{let t=e.getByRole(`button`,{name:`Apply Character filter`});await _.click(t),await h(t).toHaveAttribute(`aria-pressed`,`false`),await _.click(t),await h(t).toHaveAttribute(`aria-pressed`,`true`)}),await t(`Clicking a chip opens its editor`,async()=>{let t=e.getByRole(`button`,{name:`Character ${r}`});await _.click(t),await h(t).toHaveAttribute(`aria-expanded`,`true`),await v(()=>h(g.getByRole(`dialog`)).toBeVisible()),await _.keyboard(`{Escape}`),await v(()=>h(t).toHaveAttribute(`aria-expanded`,`false`))}),await t(`Clear all removes every chip`,async()=>{await _.click(e.getByRole(`button`,{name:`Clear all filters`})),await h(n).toHaveTextContent(/^Filters$/),await h(e.queryByRole(`button`,{name:`Apply Character filter`})).not.toBeInTheDocument()})}},C={tags:[`!autodocs`,`!dev`],parameters:{route:f},play:async()=>{let e=await g.findByText(/no longer exist: .*sw9999zz.*gone-tag/);await v(()=>h(e).toBeVisible())}},w=[`Default`,`RemovedValues`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    step
  }) => {
    const filtersButton = canvas.getByRole('button', {
      name: 'Filters'
    });
    let value = '';
    await step('The Filters button opens the drawer', async () => {
      await userEvent.click(filtersButton);
      await expect(filtersButton).toHaveAttribute('aria-expanded', 'true');
    });
    await step('Picking a value in the drawer adds a chip', async () => {
      const drawer = within(await screen.findByRole('dialog'));
      await userEvent.click(drawer.getByRole('combobox', {
        name: 'Character'
      }));
      const [option] = await screen.findAllByRole('option');
      value = option.textContent ?? '';
      await userEvent.click(option);
      await userEvent.keyboard('{Escape}');
      await userEvent.click(drawer.getByRole('button', {
        name: 'Close'
      }));
      await waitFor(() => expect(canvas.getByRole('button', {
        name: \`Character \${value}\`
      })).toBeVisible());
      await expect(filtersButton).toHaveTextContent('Filters (1)');
    });
    await step('A chip can be turned off and on', async () => {
      const toggle = canvas.getByRole('button', {
        name: 'Apply Character filter'
      });
      await userEvent.click(toggle);
      await expect(toggle).toHaveAttribute('aria-pressed', 'false');
      await userEvent.click(toggle);
      await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    });
    await step('Clicking a chip opens its editor', async () => {
      const chip = canvas.getByRole('button', {
        name: \`Character \${value}\`
      });
      await userEvent.click(chip);
      await expect(chip).toHaveAttribute('aria-expanded', 'true');
      await waitFor(() => expect(screen.getByRole('dialog')).toBeVisible());
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(chip).toHaveAttribute('aria-expanded', 'false'));
    });
    await step('Clear all removes every chip', async () => {
      await userEvent.click(canvas.getByRole('button', {
        name: 'Clear all filters'
      }));
      await expect(filtersButton).toHaveTextContent(/^Filters$/);
      await expect(canvas.queryByRole('button', {
        name: 'Apply Character filter'
      })).not.toBeInTheDocument();
    });
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs', '!dev'],
  parameters: {
    route: mockRemovedFilterSearch
  },
  play: async () => {
    const notice = await screen.findByText(/no longer exist: .*sw9999zz.*gone-tag/);
    await waitFor(() => expect(notice).toBeVisible());
  }
}`,...C.parameters?.docs?.source}}}})))()}export{T as n,p as t};