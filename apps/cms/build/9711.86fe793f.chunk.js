"use strict";(self.webpackChunkcms=self.webpackChunkcms||[]).push([[9711],{39711:(I,D,_)=>{_.r(D),_.d(D,{LoginEE:()=>K});var E=_(65222),a=_(84629),O=_(21781),M=_(27077),P=_(96645),l=_(50274),i=_(78546),n=_(74321),d=_(99945),L=_(78702),B=_(38088),o=_(46221),h=_(83746),s=_(54172),A=_(89015),C=_(40801),t=_(85462),W=_(33304),m=_(7266),g=_(55170),x=_(47389),j=_(76011),f=_(36068),y=_(71721),c=_(74260),S=_(14512),$=_(81466),N=_(78828),F=_(55646),z=_(98796),G=_(44393),X=_(52053),Z=_(11670),H=_(24815),J=_(99592),Q=_(79064),V=_(96337),Y=_(60421),u=_(76008),p=_(49063),e=_(43962),w=_(31196),k=_(77488),b=_(20397),q=_(2989),__=_(69723),E_=_(41679),s_=_(69884),t_=_(70524),a_=_(60088),O_=_(92602),n_=_(92718),D_=_(28223),M_=_(7238),P_=_(97637),d_=_(16681);const r=(0,i.Ay)(O.c)`
  flex: 1;
`,K=R=>{const{formatMessage:T}=(0,l.A)(),{isLoading:U,data:v=[]}=(0,n.g)(void 0,{skip:!window.strapi.features.isEnabled(window.strapi.features.SSO)});return!window.strapi.features.isEnabled(window.strapi.features.SSO)||!U&&v.length===0?(0,E.jsx)(n.L,{...R}):(0,E.jsx)(n.L,{...R,children:(0,E.jsx)(a.a,{paddingTop:7,children:(0,E.jsxs)(M.s,{direction:"column",alignItems:"stretch",gap:7,children:[(0,E.jsxs)(M.s,{children:[(0,E.jsx)(r,{}),(0,E.jsx)(a.a,{paddingLeft:3,paddingRight:3,children:(0,E.jsx)(P.o,{variant:"sigma",textColor:"neutral600",children:T({id:"Auth.login.sso.divider"})})}),(0,E.jsx)(r,{})]}),(0,E.jsx)(d.S,{providers:v,displayAllProviders:!1})]})})})}},99945:(I,D,_)=>{_.d(D,{S:()=>L});var E=_(65222),a=_(9327),O=_(88274),M=_(27077),P=_(65698),l=_(96645),i=_(50274),n=_(9182),d=_(78546);const L=({providers:s,displayAllProviders:A})=>{const{formatMessage:C}=(0,i.A)();return A?(0,E.jsx)(a.x,{gap:4,children:s.map(t=>(0,E.jsx)(O.E,{col:4,children:(0,E.jsx)(o,{provider:t})},t.uid))}):s.length>2&&!A?(0,E.jsxs)(a.x,{gap:4,children:[s.slice(0,2).map(t=>(0,E.jsx)(O.E,{col:4,children:(0,E.jsx)(o,{provider:t})},t.uid)),(0,E.jsx)(O.E,{col:4,children:(0,E.jsx)(P.m,{label:C({id:"global.see-more"}),children:(0,E.jsx)(h,{as:n.N_,to:"/auth/providers",children:(0,E.jsx)("span",{"aria-hidden":!0,children:"\u2022\u2022\u2022"})})})})]}):(0,E.jsx)(B,{justifyContent:"center",children:s.map(t=>(0,E.jsx)(o,{provider:t},t.uid))})},B=(0,d.Ay)(M.s)`
  & a:not(:first-child):not(:last-child) {
    margin: 0 ${({theme:s})=>s.spaces[2]};
  }
  & a:first-child {
    margin-right: ${({theme:s})=>s.spaces[2]};
  }
  & a:last-child {
    margin-left: ${({theme:s})=>s.spaces[2]};
  }
`,o=({provider:s})=>(0,E.jsx)(P.m,{label:s.displayName,children:(0,E.jsx)(h,{href:`${window.strapi.backendURL}/admin/connect/${s.uid}`,children:s.icon?(0,E.jsx)("img",{src:s.icon,"aria-hidden":!0,alt:"",height:"32px"}):(0,E.jsx)(l.o,{children:s.displayName})})}),h=d.Ay.a`
  width: ${136/16}rem;
  display: flex;
  justify-content: center;
  align-items: center;
  height: ${48/16}rem;
  border: 1px solid ${({theme:s})=>s.colors.neutral150};
  border-radius: ${({theme:s})=>s.borderRadius};
  text-decoration: inherit;
  &:link {
    text-decoration: none;
  }
  color: ${({theme:s})=>s.colors.neutral600};
`}}]);
