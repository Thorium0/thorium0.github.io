import{A as e,E as t,S as n,x as r}from"./index-BI1j0MlJ.js";var i=e([]),a=``,o=0,s=()=>i.reduce((e,t)=>!e||t.priority>e.priority||t.priority===e.priority&&t.order>e.order?t:e,void 0);function c(e,c=0){let l={title:e,priority:c,order:++o},u;r(()=>{i.length===0&&(a=document.title),i.push(l),u=t(()=>{s()===l&&(document.title=l.title())})}),n(()=>{u?.(),i.splice(i.indexOf(l),1);let e=s();document.title=e?e.title():a})}async function l(e,t,n){if(!e.startViewTransition||n.reducedMotion){await t();return}let r,i=!1;if(await e.startViewTransition(async()=>{try{await t()}catch(e){throw i=!0,r=e,e}}).finished.catch(()=>void 0),i)throw r}function u(e,t){let n=[e,...e.querySelectorAll(`[data-vt]`)];for(let e of n){let n=e.dataset.vt;n&&(t?e.style.setProperty(`view-transition-name`,n):e.style.removeProperty(`view-transition-name`))}}var d=`[data-vt-root="panel"]`,f=(e,t)=>{let n=e.ownerDocument.documentElement;return n.setAttribute(`data-vt-dir`,t),()=>n.removeAttribute(`data-vt-dir`)},p=e=>e.querySelector(d);async function ee(e,t,n,r,i){u(e,!0);let a=f(e,`open`);try{await l(n,async()=>{u(e,!1),await t(),await i();let r=p(n);r&&u(r,!0)},{reducedMotion:r})}finally{a(),u(e,!1);let t=p(n);t&&u(t,!1)}}async function te(e,t,n,r,i){if(!e){await t();return}let a=p(n);a&&u(a,!0);let o=f(e,`close`);try{await l(n,async()=>{a&&u(a,!1),await t(),await i(),u(e,!0)},{reducedMotion:r})}finally{o(),a&&u(a,!1),u(e,!1)}}var m=(e,t)=>{let n=e.dataset.vt;n&&(t?e.style.setProperty(`view-transition-name`,n):e.style.removeProperty(`view-transition-name`))};async function h(e,t,n,r,i){let a=e?p(n):null;e&&a&&m(a,!0);let o=e?f(e,`fade`):()=>void 0;try{await l(n,async()=>{a&&m(a,!1),await t(),await i(),e&&m(e,!0)},{reducedMotion:r})}finally{o(),a&&m(a,!1),e&&m(e,!1)}}var g=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`];function _(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(!t)return!1;let[n,r,i]=[Number(t[1]),Number(t[2]),Number(t[3])],a=new Date(Date.UTC(n,r-1,i));return a.getUTCFullYear()===n&&a.getUTCMonth()===r-1&&a.getUTCDate()===i}function ne(e){if(!_(e))return e;let[t,n,r]=e.split(`-`);return`${Number(r)} ${g[Number(n)-1]} ${t}`}function re(e){if(!e||!_(e))return``;let[,t,n]=e.split(`-`);return`${n}.${t}`}var ie=e=>{let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0};function v(e){return 25+ie(e)%211}function y(e){let t=v(e);return`linear-gradient(135deg, hsl(${t} 45% 32%), hsl(${(t+35)%360} 55% 10%))`}function b(e){e instanceof HTMLImageElement&&e.naturalWidth&&e.naturalHeight&&e.style.setProperty(`--ar`,String(e.naturalWidth/e.naturalHeight))}function x(e){b(e.target)}var S=e=>e!==``&&!/^(?:[a-z][a-z0-9+.-]*:|[/#?])/i.test(e);function C(e,t){let n=[e];try{n.push(decodeURI(e))}catch{}let r=n.map(e=>e.replace(/^\.\//,``));for(let e of r)if(t[e])return t[e];for(let e of r)if(t[`assets/${e}`])return t[`assets/${e}`]}var ae=/^---\r?\n(?:([\s\S]*?)\r?\n)?---[ \t]*(?:\r?\n|$)([\s\S]*)$/,w=e=>{let t=e[0],n=e[e.length-1];return e.length>=2&&(t===`"`||t===`'`)&&t===n?e.slice(1,-1):e},oe=e=>{let t=e[0];if(t===`"`||t===`'`){let n=e.indexOf(t,1);if(n!==-1)return e.slice(0,n+1)}return e.startsWith(`#`)?``:e.replace(/\s+#.*$/,``)},se=e=>{let t=oe(e.trim()).trim();return t.startsWith(`[`)&&t.endsWith(`]`)?t.slice(1,-1).split(`,`).map(e=>w(e.trim())).filter(e=>e!==``):/^true$/i.test(t)?!0:!/^false$/i.test(t)&&w(t)},T=e=>e.length-e.trimStart().length,E=e=>{let t=e.indexOf(`:`);return t<=0?null:[e.slice(0,t).trim(),se(e.slice(t+1))]},D=e=>{let t=e.trim();return t===``||t.startsWith(`#`)};function O(e){let t=e.split(/\r?\n/),n={};for(let e=0;e<t.length;e++){let r=t[e];if(D(r))continue;let i=E(r.trim());if(!i)continue;let[a,o]=i;if(o!==``){n[a]=o;continue}let s=T(r),c=[],l=e+1;for(;l<t.length;l++){let e=t[l];if(D(e)){c.push(e);continue}if(T(e)<=s)break;c.push(e)}let u=c.filter(e=>!D(e));if(u.length===0){n[a]=``;continue}let d=T(u[0]),f={};for(let e of u){if(T(e)>d)continue;let t=E(e.trim());(t&&typeof t[1]!=`object`||t&&Array.isArray(t[1]))&&(f[t[0]]=t[1])}n[a]=f,e=l-1}return n}function k(e){let t=ae.exec(e);return t?{data:O(t[1]??``),body:t[2]??``}:{data:{},body:e}}var A=[`B`,`KB`,`MB`,`GB`,`TB`];function j(e){if(e<1024)return`${e} B`;let t=e,n=0;for(;t>=1024&&n<A.length-1;)t/=1024,n++;return`${t<10?t.toFixed(1):Math.round(t)} ${A[n]}`}var M=e=>typeof e==`string`?e.trim():``;function N(e,t){let n=O(e),r=M(n.url);if(!/^https?:\/\//i.test(r))return null;let i=(t.split(`/`).pop()??t).replace(/\.ref$/i,``),a=M(n.size),o=M(n.updated);return{url:r,name:M(n.name)||i,size:/^\d+$/.test(a)?Number(a):null,hash:M(n.hash),path:M(n.path),..._(o)?{updated:o}:{}}}var P=e=>e.size===null?e.name:`${e.name} (${j(e.size)})`,F=e=>e.size===null?`Download`:`Download (${j(e.size)})`,I=`---
title: Example gallery
summary: A post with an image carousel. Swipe, use the arrows, or click a picture to enlarge it.
date: 2026-12-03
category: Software
tags: [example, gallery]
cover: ./assets/slide-1.svg
---
This is a placeholder post that shows an image carousel. Use the arrows, swipe, or focus it and
press the arrow keys. Click any picture to enlarge it.

\`\`\`carousel loop
![Slide one](./assets/slide-1.svg "The first picture, with a caption")
![Slide two](./assets/slide-2.svg "The second one")
![Slide three](./assets/slide-3.svg)
![Slide four](./assets/slide-4.svg "Pictures without a caption work too")
\`\`\`

That one loops: after the last picture, next goes back to the first. This one stops at the ends:

\`\`\`carousel
![Slide one](./assets/slide-1.svg "Previous is greyed out here")
![Slide two](./assets/slide-2.svg)
![Slide three](./assets/slide-3.svg "And so is next, on the last one")
\`\`\`

## How to write one

Put the pictures in the project's \`assets/\` folder, then list them one per line in a fenced block
tagged \`carousel\`. The text in quotes after a picture is its optional caption.

\`\`\`\`md
\`\`\`carousel
![Alt text](./assets/first.png "Optional caption")
![Alt text](./assets/second.png)
\`\`\`
\`\`\`\`

Add the word \`loop\` after \`carousel\` to make it go round instead of stopping at the ends.

\`\`\`\`md
\`\`\`carousel loop
![Alt text](./assets/first.png)
![Alt text](./assets/second.png)
\`\`\`
\`\`\`\`

A carousel with a single picture has no arrows. Delete this example project once you have real ones.
`,L=`---
title: Example modpack
summary: Everything in one zip, with install steps. A placeholder for a page you would send to friends.
date: 2026-12-02
category: Minecraft
tags: [minecraft, modpack]
file:
  src: ./assets/pack.zip.ref
  show_updated: true
---

A placeholder for a modpack page. The button above comes from the \`file:\` block in the front matter, pointing at the file reference
\`assets/pack.zip.ref\` (a placeholder), so its label and size come from there.

## Install

1. Install the launcher.
2. Import the zip as a new instance.
3. Start it and join the server.

## Changelog

- First version.
`,R=`---
title: Hello, projects
summary: A placeholder that shows what a project page can hold. Delete it once you have real ones.
date: 2026-12-03
category: Software
tags: [example, markdown]
cover: ./assets/diagram.svg
---

This is a placeholder project. It lives in \`content/projects/welcome/\`, its image is in the
\`assets/\` folder inside it, and everything on this page comes from one markdown file.

Single line breaks
become line breaks, like in the old blog.

![How a project gets onto the site](./assets/diagram.svg 'A markdown file goes in, a page comes out')

## Code

\`\`\`ts
const projects = import.meta.glob('/content/projects/*/index.md')
console.log(Object.keys(projects).length, 'projects')
\`\`\`

## Downloads

Anything small can sit in the project's \`assets/\` folder. Anything big lives on Nextcloud, and
\`bun run upload --project welcome <file>\` writes a small reference file for it. A link with no
text shows the file's name and size by itself (this one is a placeholder, it goes nowhere):

[](./assets/example-file.zip.ref)
`,z=`/assets/slide-1-Cues8ypF.svg`,B=`/assets/slide-2-Bd2vq03b.svg`,V=`/assets/slide-3-Cjl_ziss.svg`,H=`/assets/slide-4-BgYTI9TU.svg`,U=`/assets/diagram-BsYPX8ud.svg`,W=`# A file kept on Nextcloud. Written by \`bun run upload\`; safe to edit by hand.
version: 1
url: https://nextcloud.thoriumserver.dk/s/kRHrYWr54bKWJPR/download
name: pack.zip
size: 121
hash: 4628f682
path: bucket/portfolio/example-modpack/pack-4628f682.zip
updated: 2026-12-03`,G=`# A file kept on Nextcloud. Written by \`bun run upload\`; safe to edit by hand.
# This one is a placeholder that goes nowhere: delete it with the example project.
version: 1
url: https://nextcloud.thoriumserver.dk/s/EXAMPLE/download
name: example-file.zip
size: 432013312
hash:
path:
`,K={"example-carousel":`#a298eb`,welcome:`#a397eb`},ce=e=>e<=.0031308?e*12.92:1.055*Math.abs(e)**(1/2.4)-.055;function le(e,t,n){let r=(e+.3963377774*t+.2158037573*n)**3,i=(e-.1055613458*t-.0638541728*n)**3,a=(e-.0894841775*t-1.291485548*n)**3;return[4.0767416621*r-3.3077115913*i+.2309699292*a,-1.2684380046*r+2.6097574011*i-.3413193965*a,-.0041960863*r-.7034186147*i+1.707614701*a]}var q=([e,t,n])=>[e,t,n].every(e=>e>=-5e-4&&e<=1.0005);function ue(e,t,n){let r=n*Math.PI/180,i=t=>le(e,t*Math.cos(r),t*Math.sin(r)),a=i(t);if(!q(a)){let e=0,n=t;for(let t=0;t<20;t++){let t=(e+n)/2;q(i(t))?e=t:n=t}a=i(e)}return`#`+a.map(e=>Math.round(Math.min(1,Math.max(0,ce(Math.min(1,Math.max(0,e)))))*255).toString(16).padStart(2,`0`)).join(``)}function J(e){let t=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e.trim());if(!t?.[1])return null;let n=t[1].toLowerCase();return`#`+(n.length===3?[...n].map(e=>e+e).join(``):n)}function de(e){return ue(.8,.14,v(e))}function Y(e){let t=e.normalize(`NFC`).match(/[\p{L}\p{N}]+/gu)??[],n=t[0]?Array.from(t[0]):[],r=t[1]?Array.from(t[1]):n.slice(1);return n[0]?n[0].toUpperCase()+(r[0]?r[0].toLowerCase():``):``}var fe=/^\/content\/projects\/([^/]+)\/index\.md$/,pe=/^\/content\/projects\/([^/]+)\/(.+)$/,me=/^\/content\/projects\/([^/]+)\/(.+\.ref)$/i,X=e=>typeof e==`string`?e.trim():``,he=e=>{let t=X(e);return/^\d{4}-\d{2}-\d{2}$/.test(t)?Number.isNaN(Date.parse(`${t}T00:00:00Z`))?null:t:null},ge=e=>{let t=X(e),n=Array.from(t).length;return n>=1&&n<=3&&!/[<>&]/.test(t)?t:``},_e=(e,t)=>e?S(e)?C(e,t)||(console.warn(`[projects] download file not found in the project folder: ${e}`),e):e:null,ve=e=>{if(Array.isArray(e))return e;let t=X(e);return t?[t]:[]};function ye(e){let t=typeof e.file==`object`&&!Array.isArray(e.file)?e.file:typeof e.file==`string`&&e.file.trim()?{src:e.file}:{},n=e=>{let n=t[e];return typeof n==`string`?n.trim():``},r=t.show_updated,i=e.show_updated;return{src:n(`src`)||X(e.download),label:n(`label`)||X(e.download_label),showUpdated:typeof r==`boolean`?r:typeof i==`boolean`?i:void 0}}function be(e,t,n={},r={}){let i=new Map;for(let[e,n]of Object.entries(t)){let t=pe.exec(e);if(!t||!t[1]||!t[2])continue;let r=i.get(t[1])??{};r[t[2]]=n,i.set(t[1],r)}let a=new Map;for(let[e,t]of Object.entries(n)){let n=me.exec(e),r=n?.[1],o=n?.[2];if(!r||!o||t.trim()===``)continue;let s=N(t,o);if(!s){console.warn(`[projects] ${r}/${o} is not a valid file reference (it needs an http(s) url)`);continue}let c=a.get(r)??{};c[o]=s,a.set(r,c);let l=i.get(r)??{};l[o]=s.url,i.set(r,l)}let o=[];for(let[t,n]of Object.entries(e)){let e=fe.exec(t)?.[1];if(!e)continue;let{data:s,body:c}=k(n),l=i.get(e)??{},u=a.get(e)??{},d=X(s.cover),f=ye(s),p=f.src&&S(f.src)?C(f.src,u):void 0;o.push({slug:e,title:X(s.title)||e,summary:X(s.summary),date:he(s.date),category:X(s.category)||`Other`,tags:ve(s.tags),cover:d?C(d,l)??null:null,body:c,download:_e(f.src,l),downloadLabel:f.label||(p?F(p):`Download`),downloadUpdated:f.showUpdated===!1?null:p?.updated??null,listed:s.listed!==!1,draft:s.draft===!0,symbol:ge(s.symbol)||Y(X(s.title))||Y(e),number:null,accent:J(X(s.color))??J(r[e]??``)??de(e),assets:l,refs:u})}return xe(o),o}function xe(e){e.filter(e=>e.listed&&!e.draft).sort((e,t)=>{let n=(e.date??``).localeCompare(t.date??``);return n===0?e.slug.localeCompare(t.slug):n}).forEach((e,t)=>{e.number=t+1})}function Z(e){return[...e].sort((e,t)=>e.date===t.date?e.title.localeCompare(t.title):e.date===null?1:t.date===null?-1:e.date<t.date?1:-1)}function Q(e,t){return Z(e.filter(e=>t||!e.draft&&e.listed))}function Se(e,t,n){return e.find(e=>e.slug===t&&(n||!e.draft))}function Ce(e,t){let n=new Set(e.map(e=>e.category)),r=t.filter((e,r)=>n.has(e)&&t.indexOf(e)===r),i=[...n].filter(e=>!r.includes(e)).sort((e,t)=>e.localeCompare(t,void 0,{sensitivity:`base`}));return[...r,...i]}function we(e,t){return e&&t.includes(e)?e:null}var Te=Object.assign({"/content/projects/example-carousel/index.md":I,"/content/projects/example-modpack/index.md":L,"/content/projects/welcome/index.md":R}),Ee=Object.assign({"/content/projects/example-carousel/assets/slide-1.svg":z,"/content/projects/example-carousel/assets/slide-2.svg":B,"/content/projects/example-carousel/assets/slide-3.svg":V,"/content/projects/example-carousel/assets/slide-4.svg":H,"/content/projects/welcome/assets/diagram.svg":U}),De=Object.assign({"/content/projects/example-modpack/assets/pack.zip.ref":W,"/content/projects/welcome/assets/example-file.zip.ref":G}),Oe=Object.assign({}),$=be(Te,Ee,De,K),ke=(Object.values(Oe)[0]??[]).filter(e=>typeof e==`string`),Ae=()=>Q($,!1),je=e=>Se($,e,!1);export{ee as _,we as a,C as c,b as d,y as f,te as g,h,Ce as i,S as l,re as m,je as n,Z as o,ne as p,Ae as r,P as s,ke as t,x as u,l as v,c as y};