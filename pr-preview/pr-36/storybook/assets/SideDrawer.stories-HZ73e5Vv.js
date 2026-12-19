import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./Typography-CTRKfiLz.js";import{n as a,t as o}from"./Button-C0QKjM2S.js";import{n as s,t as c}from"./SideDrawer-DnejwkTT.js";var l=t({Default:()=>g,__namedExportsOrder:()=>_,default:()=>h}),u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{a(),r(),s(),u=n(),{expect:d,fn:f,screen:p,userEvent:m}=__STORYBOOK_MODULE_TEST__,h={component:c,parameters:{docs:{story:{height:`480px`}}},args:{children:(0,u.jsx)(i,{children:`Drawer content`}),initialWidth:320,footer:`Reset button`,isCloseDisabled:!1,minWidth:240,onClose:f(),storageKey:`storybookSideDrawerWidth`,title:`Columns`},argTypes:{children:{table:{disable:!0}},initialWidth:{control:!1},storageKey:{control:!1},footer:{control:`inline-radio`,options:[`None`,`Reset button`],mapping:{None:void 0,"Reset button":(0,u.jsx)(o,{color:`error`,children:`Reset columns`})}}}},g={play:async({args:e})=>{await m.click(await p.findByRole(`button`,{name:`Close`})),await d(e.onClose).toHaveBeenCalledOnce()}},_=[`Default`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  play: async ({
    args
  }) => {
    await userEvent.click(await screen.findByRole('button', {
      name: 'Close'
    }));
    await expect(args.onClose).toHaveBeenCalledOnce();
  }
}`,...g.parameters?.docs?.source}}}})))()}export{v as n,l as t};