import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{p as i,r as a,t as o}from"./hooks-ZWZHBeSc.js";import{a as s,i as c,n as l,r as u}from"./iframe-BI3uhXVi.js";var d=t({Default:()=>y,__namedExportsOrder:()=>b,default:()=>v}),f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{f=n(),o(),s(),u(),p=r(),{expect:m,fn:h,waitFor:g}=__STORYBOOK_MODULE_TEST__,_=({onSelect:e})=>{let{setsList:t,minifigsList:n}=i(),r=a(),o=(0,f.useMemo)(()=>c({setsList:t,minifigsList:n}),[t,n]);return(0,p.jsx)(l,{counts:o,onSelect:e,timeline:r})},v={component:_,args:{onSelect:h()}},y={play:async({args:e,canvas:t,step:n,userEvent:r})=>{let i=e=>t.getByRole(`button`,{name:e}).getBoundingClientRect().top,a=()=>i(/Empire Strikes Back/)-i(/A New Hope/);await t.findAllByRole(`button`,{name:/\d+ sets? ·/}),await n(`Clicking a title selects it`,async()=>{await r.click(t.getByRole(`button`,{name:/A New Hope/})),await m(e.onSelect).toHaveBeenCalledWith(`a-new-hope`)}),await n(`Space by years moves titles, and turning it off moves them again`,async()=>{let e=t.getByRole(`switch`,{name:`Space by years`});await r.click(e),await m(e).toBeChecked();let n=a();await r.click(e),await m(e).not.toBeChecked(),await g(()=>m(a()).not.toBe(n))})}},b=[`Default`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  play: async ({
    args,
    canvas,
    step,
    userEvent
  }) => {
    const getTop = (name: RegExp) => canvas.getByRole('button', {
      name
    }).getBoundingClientRect().top;
    const getDistance = () => getTop(/Empire Strikes Back/) - getTop(/A New Hope/);
    await canvas.findAllByRole('button', {
      name: /\\d+ sets? ·/
    });
    await step('Clicking a title selects it', async () => {
      await userEvent.click(canvas.getByRole('button', {
        name: /A New Hope/
      }));
      await expect(args.onSelect).toHaveBeenCalledWith('a-new-hope');
    });
    await step('Space by years moves titles, and turning it off moves them again', async () => {
      const spacing = canvas.getByRole('switch', {
        name: 'Space by years'
      });
      await userEvent.click(spacing);
      await expect(spacing).toBeChecked();
      const proportionalDistance = getDistance();
      await userEvent.click(spacing);
      await expect(spacing).not.toBeChecked();
      await waitFor(() => expect(getDistance()).not.toBe(proportionalDistance));
    });
  }
}`,...y.parameters?.docs?.source}}}})))()}export{x as n,d as t};