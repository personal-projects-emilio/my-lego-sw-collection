import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./SnackbarAlert-CJBpFhMV.js";import{n as a,t as o}from"./VariantsTable-DpPaU_tF.js";var s=t({Default:()=>h,Variants:()=>g,__namedExportsOrder:()=>_,default:()=>p}),c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{a(),r(),c=n(),{expect:l,fn:u}=__STORYBOOK_MODULE_TEST__,d=[`error`,`warning`,`info`,`success`],f={Short:`Unable to save the set`,Long:`Removed from the filter because they no longer exist: Minifig ID: sw9999zz, sw9998zz, sw9997zz; Tags: gone-tag, another-gone-tag`},p={component:i,args:{children:f.Short,onClose:u(),severity:`error`},argTypes:{children:{control:`text`},severity:{control:`select`,options:d}}},m=e=>{let t=document.createElement(`div`);t.style.backgroundColor=`var(${e})`,document.body.append(t);let n=getComputedStyle(t).backgroundColor;return t.remove(),n},h={play:async({args:e,canvas:t,userEvent:n})=>{await l(t.getByRole(`alert`)).toHaveTextContent(f.Short),await n.click(t.getByRole(`button`,{name:`Close`})),await l(e.onClose).toHaveBeenCalledOnce()}},g={parameters:{controls:{disable:!0}},render:()=>(0,c.jsx)(o,{cellWidth:360,columns:Object.keys(f),rows:d.map(e=>({label:e,cells:Object.entries(f).map(([t,n])=>(0,c.jsx)(i,{onClose:u(),severity:e,children:n},t))}))}),play:async({canvas:e,step:t})=>{let n=e.getAllByRole(`alert`),r=Object.keys(f).length,i=e=>e.querySelector(`.MuiAlert-icon svg`)?.innerHTML;for(let[e,a]of d.entries())await t(`${a} uses its colour and icon`,async()=>{let t=n.slice(e*r,(e+1)*r),o=m(`--mui-palette-Alert-${a}FilledBg`);for(let e of t)await l(getComputedStyle(e).backgroundColor).toBe(o),await l(i(e)).toBe(i(t[0]))});await t(`each severity has its own colour and icon`,async()=>{let e=d.map((e,t)=>n[t*r]);await l(new Set(e.map(e=>getComputedStyle(e).backgroundColor)).size).toBe(d.length),await l(new Set(e.map(i)).size).toBe(d.length)})}},_=[`Default`,`Variants`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent(messages.Short);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Close'
    }));
    await expect(args.onClose).toHaveBeenCalledOnce();
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <VariantsTable cellWidth={360} columns={Object.keys(messages)} rows={severities.map(severity => ({
    label: severity,
    cells: Object.entries(messages).map(([length, message]) => <SnackbarAlert key={length} onClose={fn()} severity={severity}>
            {message}
          </SnackbarAlert>)
  }))} />,
  play: async ({
    canvas,
    step
  }) => {
    const alerts = canvas.getAllByRole('alert');
    const lengths = Object.keys(messages).length;
    const getIcon = (alert: HTMLElement) => alert.querySelector('.MuiAlert-icon svg')?.innerHTML;
    for (const [index, severity] of severities.entries()) {
      await step(\`\${severity} uses its colour and icon\`, async () => {
        const row = alerts.slice(index * lengths, (index + 1) * lengths);
        const color = getVariableColor(\`--mui-palette-Alert-\${severity}FilledBg\`);
        for (const alert of row) {
          await expect(getComputedStyle(alert).backgroundColor).toBe(color);
          await expect(getIcon(alert)).toBe(getIcon(row[0]));
        }
      });
    }
    await step('each severity has its own colour and icon', async () => {
      const firsts = severities.map((_, index) => alerts[index * lengths]);
      await expect(new Set(firsts.map(alert => getComputedStyle(alert).backgroundColor)).size).toBe(severities.length);
      await expect(new Set(firsts.map(getIcon)).size).toBe(severities.length);
    });
  }
}`,...g.parameters?.docs?.source}}}})))()}export{v as n,s as t};