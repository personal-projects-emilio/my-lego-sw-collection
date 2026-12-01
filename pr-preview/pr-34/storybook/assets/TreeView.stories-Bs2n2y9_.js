import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{i as n,t as r}from"./tree-COnysM3-.js";import{n as i,t as a}from"./TreeView-DECkXsAV.js";import{_ as o,y as s}from"./iframe-Zan9gUJz.js";var c=t({Default:()=>p,__namedExportsOrder:()=>m,default:()=>d}),l,u,d,f,p,m;function h(){return(h=e((()=>{o(),n(),i(),{expect:l,within:u}=__STORYBOOK_MODULE_TEST__,d={component:a,args:{ids:[`luke-skywalker`,`darth-vader`,`starfighter`],tree:r({nodes:s})},argTypes:{notes:{control:`inline-radio`,options:[`None`,`With notes`],mapping:{None:void 0,"With notes":{"darth-vader":`from 99002-2`,starfighter:`inherited`}}},tree:{table:{disable:!0}}}},f=({container:e,name:t})=>{let n=u(e).getByText(t).closest(`li`);if(!n)throw Error(`No item named ${t}`);return n},p={play:async({canvas:e,canvasElement:t,step:n})=>{await n(`Roots come in vocabulary order`,async()=>{let[t]=e.getAllByRole(`list`),n=[...t.children].map(e=>e.firstChild?.textContent);await l(n).toEqual([`Characters`,`Vehicles`])}),await n(`Each tag sits under its parents`,async()=>{let e=f({container:t,name:`Characters`}),n=f({container:e,name:`Jedi`});await l(u(n).getByText(`Luke Skywalker`)).toBeVisible(),await l(u(e).queryByText(`Starfighter`)).not.toBeInTheDocument()})}},m=[`Default`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    canvasElement,
    step
  }) => {
    await step('Roots come in vocabulary order', async () => {
      const [tree] = canvas.getAllByRole('list');
      const roots = [...tree.children].map(root => root.firstChild?.textContent);
      await expect(roots).toEqual(['Characters', 'Vehicles']);
    });
    await step('Each tag sits under its parents', async () => {
      const characters = getItem({
        container: canvasElement,
        name: 'Characters'
      });
      const jedi = getItem({
        container: characters,
        name: 'Jedi'
      });
      await expect(within(jedi).getByText('Luke Skywalker')).toBeVisible();
      await expect(within(characters).queryByText('Starfighter')).not.toBeInTheDocument();
    });
  }
}`,...p.parameters?.docs?.source}}}})))()}export{h as n,c as t};