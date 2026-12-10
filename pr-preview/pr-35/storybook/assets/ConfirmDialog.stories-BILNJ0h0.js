import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n,t as r}from"./ConfirmDialog-CFmNgpsg.js";var i=t({Default:()=>u,__namedExportsOrder:()=>d,default:()=>l}),a,o,s,c,l,u,d;function f(){return(f=e((()=>{n(),{expect:a,fn:o,screen:s,userEvent:c}=__STORYBOOK_MODULE_TEST__,l={component:r,parameters:{docs:{story:{height:`400px`}}},args:{open:!0,title:`Reset columns?`,message:`The default column layout replaces your saved one.`,confirmLabel:`Reset`,isPending:!1,onConfirm:o(),onClose:o()}},u={play:async({args:e})=>{await c.click(await s.findByRole(`button`,{name:`Reset`})),await a(e.onConfirm).toHaveBeenCalledOnce(),await c.click(s.getByRole(`button`,{name:`Cancel`})),await a(e.onClose).toHaveBeenCalledOnce()}},d=[`Default`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  play: async ({
    args
  }) => {
    await userEvent.click(await screen.findByRole('button', {
      name: 'Reset'
    }));
    await expect(args.onConfirm).toHaveBeenCalledOnce();
    await userEvent.click(screen.getByRole('button', {
      name: 'Cancel'
    }));
    await expect(args.onClose).toHaveBeenCalledOnce();
  }
}`,...u.parameters?.docs?.source}}}})))()}export{f as n,i as t};