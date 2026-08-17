import{r as c}from"./index.CVf8TyFT.js";var u={exports:{}},i={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m=c,y=Symbol.for("react.element"),d=Symbol.for("react.fragment"),p=Object.prototype.hasOwnProperty,l=m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,_={key:!0,ref:!0,__self:!0,__source:!0};function f(t,r,o){var e,n={},s=null,a=null;o!==void 0&&(s=""+o),r.key!==void 0&&(s=""+r.key),r.ref!==void 0&&(a=r.ref);for(e in r)p.call(r,e)&&!_.hasOwnProperty(e)&&(n[e]=r[e]);if(t&&t.defaultProps)for(e in r=t.defaultProps,r)n[e]===void 0&&(n[e]=r[e]);return{$$typeof:y,type:t,key:s,ref:a,props:n,_owner:l.current}}i.Fragment=d;i.jsx=f;i.jsxs=f;u.exports=i;var h=u.exports;async function x(t,r={}){const o=await fetch(t,{method:r.method||"GET",headers:r.body!==void 0?{"Content-Type":"application/json"}:void 0,body:r.body!==void 0?JSON.stringify(r.body):void 0,credentials:"same-origin"});if(!o.ok){let e=`Error ${o.status}`;try{const n=await o.json();n.error&&(e=n.error)}catch{}throw new Error(e)}return o.json()}function E(t){return"C$ "+(t??0).toLocaleString("es-NI",{minimumFractionDigits:2,maximumFractionDigits:2})}function j(){return new Date().toISOString().slice(0,10)}function O(t){return t?t.slice(0,10):""}export{x as a,O as f,j as h,h as j,E as m};
