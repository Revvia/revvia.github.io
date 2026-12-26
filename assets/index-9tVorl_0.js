(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function r(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(o){if(o.ep)return;o.ep=!0;const i=r(o);fetch(o.href,i)}})();function ft(t){"@babel/helpers - typeof";return ft=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},ft(t)}function Kr(t,e){if(ft(t)!="object"||!t)return t;var r;if(typeof Symbol!="undefined"&&(r=t[Symbol.toPrimitive])!==void 0){var n=r.call(t,e||"default");if(ft(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function Yr(t){var e=Kr(t,"string");return ft(e)=="symbol"?e:e+""}function Jr(t,e,r){return(e=Yr(e))in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}function ke(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter(function(o){return Object.getOwnPropertyDescriptor(t,o).enumerable})),r.push.apply(r,n)}return r}function X(t){for(var e=1;e<arguments.length;e++){var r=arguments[e]!=null?arguments[e]:{};e%2?ke(Object(r),!0).forEach(function(n){Jr(t,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):ke(Object(r)).forEach(function(n){Object.defineProperty(t,n,Object.getOwnPropertyDescriptor(r,n))})}return t}var E=(...t)=>new Set([].concat(...t.map(e=>[...e]))),Xr=E(),xe=E(),T=Symbol(),or=class{constructor(){this.A=new Map}emit(t,...e){var r;for(const n of[...(r=this.A.get(t))!==null&&r!==void 0?r:[]])n(...e)}off(t,e){const r=this.A.get(t);r&&(r.delete(e),r.size||this.A.delete(t))}on(t,e){var r;return((r=this.A.get(t))!==null&&r!==void 0?r:this.A.set(t,E()).get(t)).add(e),()=>this.off(t,e)}},ir=new or,nt=(t,e,...r)=>{var n,o;ir.emit(e,t,...r),(n=t[T])===null||n===void 0||n.events.emit(e,...r),(o=t[`on${e[0].toUpperCase()}${e.slice(1)}`])===null||o===void 0||o.call(t,...r)},Zr=(t,e,r,n={})=>{var o;const i=t instanceof Element?t:(o=t[T])===null||o===void 0?void 0:o.host;i&&i.dispatchEvent(new CustomEvent(e,X({bubbles:!0,cancelable:!1,composed:!0,detail:r},n)))},R=Object,Qr=t=>JSON.stringify(t),mt=t=>t.replace(new RegExp("-(\\p{Ll})","gu"),e=>e[1].toUpperCase()),bt=t=>t.replace(new RegExp("\\p{Lu}","gu"),e=>`-${e[0]}`.toLowerCase()),tn=t=>bt(t.replace(new RegExp("^\\p{Lu}","gu"),e=>e.toLowerCase())),sr=t=>`${t!=null?t:""}`,oe=t=>typeof t=="string",Kt=t=>typeof t=="function",Y=(t,e)=>t.getAttribute(e),xt=(t,e)=>R.prototype.hasOwnProperty.call(t,e),_=(t,e,r)=>{r===!0&&(r=""),oe(r)?t.setAttribute(e,r):t.removeAttribute(e)},It=t=>Kt(t==null?void 0:t[Symbol.iterator])?(Kt(t.entries)?t:[...t]).entries():R.entries(t||{}),ie=t=>t.nodeName=="TEMPLATE",A=typeof window!="undefined"?window:globalThis,D=A.document,Lt=t=>t.cloneNode(!0),se=t=>D.createElement(t),en=t=>D.createTextNode(t),rn=t=>D.createComment(t),ae=()=>D.createDocumentFragment(),Ce=()=>se("template"),ar=(t,e)=>D.createTreeWalker(t,e),lr=t=>{const e=new CSSStyleSheet;return e.replaceSync(t),e},nn=t=>{const e=D.implementation.createHTMLDocument(""),r=e.createElement("style");return r.textContent=t,e.body.append(r),(r.sheet||lr(t)).cssRules},Yt=(t,e,r)=>t.classList.toggle(e,r),At=()=>{const t=new WeakMap;return(r,n)=>(n?t.set(r,n):t).get(r)},Jt=At(),Pe=t=>{for(const e of R.values(Jt(t)||{}))e.clear()},wt=(t,e,r)=>{const n=Jt(t)||Jt(t,R.create(null));let o=n[e];if(!o){o=n[e]=E();let i=t,s;for(;i&&!(s=R.getOwnPropertyDescriptor(i,e));)i=R.getPrototypeOf(i);const a=s==null?void 0:s.get,l=s==null?void 0:s.set;let c=a?void 0:t[e];const d=function(){return a?a.call(this):c};R.defineProperty(t,e,{configurable:!0,get:d,set(m){const b=d.call(this);if(!R.is(m,b)){l?l.call(this,m):a||(c=m);for(const u of[...o])o.has(u)&&u(m,b)}}})}return o.add(r),()=>o.delete(r)},cr=(t,e,r)=>{var n;const o=(n=t[T])===null||n===void 0?void 0:n.events,i=()=>{r();for(const a of s)a==null||a()},s=[o==null?void 0:o.on("unlink",a=>{a.contains(e)&&i()}),o==null?void 0:o.on("destroy",i)]},Q=(t,e,r,n,o)=>{var i;for(const s of n){const a=ur(t,o,s);if(!(s in a)&&s in A)continue;const l=wt(a,s,r),c=(i=t[T])===null||i===void 0?void 0:i.events.on("update",r);cr(t,e,()=>{l(),c==null||c()})}},ur=(t,e,r)=>xt(e,r)?e:xt(e,T)?t:ur(t,R.getPrototypeOf(e),r),dt=At(),H=t=>{let e=dt(t);if(t){let r=t.parentNode;for(;!e&&r;)e=dt(r),r=r.parentNode}return e||dt(D.body)||dt(D.body,{__proto__:null,[T]:!0})},le=(t,e)=>dt(e,R.create(t)),ce=t=>{const e=new Error(t);throw console.error(e),e},G="",j=0,v=0,q=!1,on={b:"\b",f:"\f",n:`
`,r:"\r",t:"	",v:"\v"},sn={"-":t=>e=>[-t(e)[0]],"!":t=>e=>[!t(e)[0]],"~":t=>e=>[~t(e)[0]],"+":t=>e=>[+t(e)[0]],typeof:t=>e=>[typeof t(e)[0]]},Te={"||":[3,(t,e)=>r=>[t(r)[0]||e(r)[0]]],"??":[3,(t,e)=>r=>{var n;return[(n=t(r)[0])!==null&&n!==void 0?n:e(r)[0]]}],"&&":[4,(t,e)=>r=>[t(r)[0]&&e(r)[0]]],"|":[5,(t,e)=>r=>[t(r)[0]|e(r)[0]]],"^":[6,(t,e)=>r=>[t(r)[0]^e(r)[0]]],"&":[7,(t,e)=>r=>[t(r)[0]&e(r)[0]]],"===":[8,(t,e)=>r=>[t(r)[0]===e(r)[0]]],"==":[8,(t,e)=>r=>[t(r)[0]==e(r)[0]]],"!==":[8,(t,e)=>r=>[t(r)[0]!==e(r)[0]]],"!=":[8,(t,e)=>r=>[t(r)[0]!=e(r)[0]]],"<<":[10,(t,e)=>r=>[t(r)[0]<<e(r)[0]]],">>>":[10,(t,e)=>r=>[t(r)[0]>>>e(r)[0]]],">>":[10,(t,e)=>r=>[t(r)[0]>>e(r)[0]]],"<=":[9,(t,e)=>r=>[t(r)[0]<=e(r)[0]]],"<":[9,(t,e)=>r=>[t(r)[0]<e(r)[0]]],">=":[9,(t,e)=>r=>[t(r)[0]>=e(r)[0]]],">":[9,(t,e)=>r=>[t(r)[0]>e(r)[0]]],instanceof:[9,(t,e)=>r=>[t(r)[0]instanceof e(r)[0]]],in:[9,(t,e)=>r=>[t(r)[0]in e(r)[0]]],"+":[11,(t,e)=>r=>[t(r)[0]+e(r)[0]]],"-":[11,(t,e)=>r=>[t(r)[0]-e(r)[0]]],"**":[13,(t,e)=>r=>[Math.pow(t(r)[0],e(r)[0])],1],"*":[12,(t,e)=>r=>[t(r)[0]*e(r)[0]]],"/":[12,(t,e)=>r=>[t(r)[0]/e(r)[0]]],"%":[12,(t,e)=>r=>[t(r)[0]%e(r)[0]]]},Oe={true:!0,false:!1,null:null,undefined:void 0},Xt=()=>[()=>[],E()],an=t=>{G=t,j=-1,x(1);let e=Xt();try{q&&(e=K()||P()),q&&(e=Xt(),P())}catch(r){}return[(...r)=>e[0](new Proxy({},{get(n,o){for(const i of r)if(o in i)return[i[o],i];return[A[o],A]}}))[0],e[1]]},N=(t=1)=>{j+=t,v=G.charCodeAt(j),q=v>=0},J=()=>G.charAt(j),W=(t=v)=>t>47&&t<58,Nt=(t=v)=>t>64&&t<91||t>96&&t<123||t>127||t==36||t==95,hr=t=>Nt(t)||W(t),P=()=>{ce(`Parse error at index ${j}: ${G}`)},x=(t=0)=>{for(t&&N(t);v==32||v==9||v==10||v==13;)N()},K=()=>{const t=ln();if(t&&v==63){x(1);const e=K()||P();v!=58&&P(),x(1);const r=K()||P();return[n=>t[0](n)[0]?e[0](n):r[0](n),E(t[1],e[1],r[1])]}return t},ln=()=>{const t=()=>{const i=n.pop(),s=n.pop(),a=n.pop();n.push([s[1](a[0],i[0]),E(a[1],i[1])])},e=St();if(!e)return e;let r=Zt(Te);if(!r)return e;const n=[e,r,St()||P()],o=i=>r[0]+(r[2]||0)<=i[0];for(;r=Zt(Te);){for(;n.length>2&&o(n[n.length-2]);)t();n.push(r,St()||P())}for(;n.length>1;)t();return n[0]},Zt=t=>{for(const e of R.keys(t))if(G.substr(j,e.length)==e&&(!Nt()||!hr(G.charCodeAt(j+e.length))))return x(e.length),t[e]},St=()=>{let t;if(W()||v==46)return dr();if(v==40)x(1),t=K()||P(),v!=41&&P(),x(1);else if(v==34||v==39){const e=pr();t=[()=>[e],E()]}else if(v===91)x(1),t=fr(93,!0);else if(v===123)t=un();else{const e=Zt(sn);if(e){const n=St()||P();return[e(n[0]),n[1]]}const r=ue();t=xt(Oe,r)?[()=>[Oe[r]],E()]:[n=>n[r],E([r])]}return cn(t)},cn=t=>{const e=[];let r=t[1];for(;v==46||v==91||v==40||v==63;){let n;if(v==63){if(G[j+1]!="."||W(G.charCodeAt(j+2)))break;e.push(0),n=!0,x(2)}if(v==91){x(1);const o=K()||P();e.push((i,s)=>[i[0][o[0](s)[0]],i[0]]),r=E(r,o[1]),v!==93&&P(),x(1)}else if(v==40){x(1);const o=fr(41);e.push((i,s)=>[i[0].apply(i[1],o[0](s)[0])]),r=E(r,o[1])}else{n||x(1);const o=ue();e.push(i=>[i[0][o],i[0]])}x()}return[n=>{let o=t[0](n);for(const i of e)if(i)o=i(o,n);else if(o[0]==null)return[];return o},r]},dr=()=>{let t="";for(;W();)t+=J(),N();if(v==46)for(t+=".",N();W();)t+=J(),N();if(v==101||v==69){t+=J(),N(),(v==43||v==45)&&(t+=J(),N()),W()||P();do t+=J(),N();while(W())}(Nt()||v==46||t==".")&&P(),x();const e=parseFloat(t);return[()=>[e],E()]},pr=()=>{let t="";const e=v;for(N();q&&v!=e;){if(v==92){N();const r=J();t+=on[r]||r}else t+=J();N()}return q||P(),x(1),t},ue=()=>{let t=j;for(Nt()||P(),N();q&&hr();)N();const e=G.slice(t,j);return x(),e},fr=(t,e)=>{const r=[];for(;v!==t;)q||P(),r.push(e&&v==44?Xt():K()),v==44?x(1):v!==t&&P();return x(1),[n=>[r.map(o=>o[0](n)[0])],E(...r.map(n=>n[1]))]},un=()=>{x(1);const t=[];for(;v!==125;){let e,r;q||P(),W()||v==46?r=dr():v==34||v==39?e=pr():v==91?(x(1),r=K(),v!=93&&P(),x(1)):e=ue(),e&&(r=[()=>[e],E()]),v==58?(x(1),t.push([r,K()])):e?t.push([r,[n=>[n[e][0]],E([e])]]):P(),v==44?x(1):v!==125&&P()}return x(1),[e=>{const r={};for(const[n,o]of t)r[n[0](e)[0]]=o[0](e)[0];return[r]},E(...t.map(e=>e[0][1]),...t.map(e=>e[1][1]))]},$t=t=>{const e=new Map;return r=>e.has(r)?e.get(r):e.set(r,t(r)).get(r)},mr=t=>{const e=t.split(new RegExp("{{(.*?)}}","s"));if(e.length<2)return null;const r=[];let n=!1,o=E();for(const i of e){if(n){const s=V.js(i);r.push(s[0]),o=E(o,s[1])}else r.push(i);n=!n}return[r,o]},br=t=>t?[(...e)=>t[0].map(r=>sr(Kt(r)?r(...e):r)).join(""),t[1]]:null,hn=t=>{const e=mr(t),r=e==null?void 0:e[0];return(r==null?void 0:r.length)==3&&r[0]==""&&r[2]==""?[(...n)=>{var o;const i=(o=r[1](...n))!==null&&o!==void 0?o:!1;return i===!!i?i:sr(i)},e[1]]:br(e)},dn=t=>br(mr(t)),V={attr:$t(hn),js:$t(an),text:$t(dn)},pn=(t,e,r,n)=>{const o=V.attr(r);if(o){const i=H(e),s=()=>{_(e,n,o[0](i,t))};Q(t,e,s,o[1],i),s()}},fn={stop:t=>t.stopPropagation(),prevent:t=>t.preventDefault(),self:(t,e)=>t.target!==e,outside:(t,e)=>t.composedPath().includes(e),ctrl:t=>!t.ctrlKey,shift:t=>!t.shiftKey,alt:t=>!t.altKey,meta:t=>!t.metaKey,left:t=>t.button!==0,middle:t=>t.button!==1,right:t=>t.button!==2,exact:(t,e,r)=>["ctrl","shift","alt","meta"].some(n=>t[`${n}Key`]&&!r.has(n))},mn=(t,e,r,n)=>{const[o,...i]=n.slice(1).split("."),s=mt(o),a=R.create(H(e)),l=V.js(r),c=p=>{a.$event=p,l[0](a,t)},d={},m=E(i),b=p=>m.has(p)&&(m.delete(p),1);let u=e;for(const p of["passive","capture","once"])b(p)&&(d[p]=!0);b("window")&&(u=A),(b("document")||m.has("outside"))&&(u=D);const h=p=>{[...m].some(y=>(fn[y]||(k=>{const C=k.key||"",L=y.match(/^code-(\d+)$/);return L?C!=String.fromCodePoint(+L[1]):(C==" "?"space":tn(C))!=y}))(p,e,m))||c(p)},f=E([s,o]);for(const p of f)u.addEventListener(p,h,d);cr(t,e,()=>{for(const p of f)u.removeEventListener(p,h,d)}),_(e,n)},bn=(t,e,r,n)=>{const o=V.js(r),i=H(e),s=()=>{for(const[a,l]of It(o[0](i,t)))Yt(e,a,!!l)};Q(t,e,s,o[1],i),s(),_(e,n)},pt=(t,e,r)=>{if(t!=null&&t[T]){const n=t[e];n!==r&&(t[e]=r,nt(t,"change",e,n,r))}},vn=(t,e,r,n)=>{const o=mt(r);pt(t,o,e),_(e,n)},yn=(t,e,r,n)=>{const o=V.js(r),i=mt(n.slice(1)),s=H(e),a=()=>{const l=o[0](s,t);e[i]=l};Q(t,e,a,o[1],s),a(),_(e,n)},gn=(t,e,r,n)=>{let o="key",i="value",s;const a=n.match(/^\s*(?:(?:(\S+)\s*,\s*)?(\S+)\s+of\s+)?(.+?)(?:\s+track\s+(.+?))?\s*$/);a&&(o=a[1]||o,i=a[2]||i,n=a[3],s=a[4]);const l=V.js(n),c=s&&V.js(s),d=H(e);let m=new Map;const b=()=>{const u=l[0](d,t)||[];let h=m;m=new Map;let f=e;for(const[y,k]of It(u)){const C=c?c[0]({[o]:y,[i]:k},d,t):y;let L=h.get(C);if(h.delete(C),L){const ut=H(L);ut[o]=y,ut[i]=k,L!==f.nextSibling&&f.after(L)}else{L=Lt(r);const ut=le(d,L);ut[o]=y,ut[i]=k,he(t,L),f.after(L)}f=L,m.set(m.has(C)?L:C,L)}const p=ae();for(const y of h.values())p.appendChild(y);pe(t,p)};Q(t,e,b,l[1],d),b()},wn=(t,e,r,n)=>{const o=V.js(n),i=H(e);let s=null;const a=()=>{o[0](i,t)?s||(s=Lt(r),le(i,s),he(t,s),e.after(s)):s&&(pe(t,s),s.remove(),s=null)};Q(t,e,a,o[1],i),a()},Sn=(t,e,r,n)=>{let o="index";const i=n.match(/^(.*\S+)\s+as\s+(\S+)$/);i&&(n=i[1],o=i[2]);const s=V.js(n),a=H(e);let l=[];const c=()=>{let d=s[0](a,t);for(d>0||(d=0);l.length>d;){const u=l.pop();pe(t,u),u.remove()}let m=l.length,b=l[l.length-1]||e;for(;l.length<d;){let u=Lt(r);const h=le(a,u);h[o]=m++,he(t,u),l.push(u),b.after(u),b=u}};Q(t,e,c,s[1],a),c()},vr={"*for":gn,"*if":wn,"*repeat":Sn},Et={"":pn,"@":mn,"#class":bn,"#ref":vn,".":yn},En=(t,e)=>(t.charAt(0)=="*"?vr:Et)[t]=e,kn=(t,e)=>{for(const r of[...e.attributes]){const n=r.nodeName,o=n.charAt(0),i=Et[n]||Et[o]||Et[""];i==null||i(t,e,r.nodeValue||"",n)}},xn=(t,e,r)=>{const n=r.attributes;if(n){let o;for(const[i,s]of It(vr)){const a=n.getNamedItem(i);a&&(o&&ce(`${o[0]} breaks ${i}`),o=[i,s,a.nodeValue||""])}if(o){const i=rn(`${o[0]}=${Qr(o[2])}`);r.before(i),e.previousNode(),r.remove();const s=e.nextNode();return _(r,o[0]),o[1](t,i,r,o[2],o[0]),s?(e.previousNode(),1):2}}},Cn=(t,e)=>{const r=V.text(e.textContent||"");if(r){const n=H(e),o=()=>{e.nodeValue=r[0](n,t)};return Q(t,e,o,r[1],n),o(),1}},he=(t,e)=>{const r=ae();r.append(e),de(t,r)},de=(t,e)=>{const r=ar(e,133);let n;for(;n=r.nextNode();){ie(n)&&de(t,n.content);const o=n.nodeType;if(o==3)Cn(t,n);else if(o==1){const i=xn(t,r,n);if(i==2)return;i||kn(t,n)}}},pe=(t,e)=>{nt(t,"unlink",e)},Ie=At(),Le="DOMContentLoaded",Pn=(t,e,r)=>{const n=t.ownerDocument,o=()=>{let i=t;do if(i.nextSibling)return!0;while(i=i.parentNode)};if(e!=t||n.readyState!="loading"||o())Promise.resolve().then(r);else{const i=Tn(n,t,s=>{(s||o())&&(i(),r())})}},Tn=(t,e,r)=>{const n=()=>{r(!0)};t.addEventListener(Le,n);const o=e.getRootNode(),i=Ie(o)||Ie(o,{s:E()}),s=()=>{r(!1)};return i.s.add(s),i.o||(i.o=new MutationObserver(()=>{for(const a of[...i.s])a()}),i.o.observe(o,{childList:!0,subtree:!0})),()=>{i.s.delete(s),t.removeEventListener(Le,n),i.s.size||(i.o.disconnect(),delete i.o)}},U=(t,e)=>r=>{$(t,e,r)},$=(t,e,r)=>{const n=`fudgel_${t}`,o=On(e.style||"",t,n,e.useShadow);r=r||class{};const i=Ce(),s=b=>{const u=ar(b.content,1);let h;for(;h=u.nextNode();){ie(h)&&s(h);const f=Y(h,"class");_(h,"class",f?f+" "+n:n)}};i.innerHTML=e.template,s(i);const a=b=>E([...b||[]].map(mt)),l=X(X({},e),{},{attr:a(e.attr),cssClassName:n,prop:a(e.prop),style:o,tag:t,template:i.innerHTML});let c;class d extends HTMLElement{attributeChangedCallback(u,h,f){pt(this[T],mt(u),f)}connectedCallback(){const u=l.useShadow?this.shadowRoot||this.attachShadow({mode:"open"}):this,h=X(X({},l),{},{events:new or,host:this,root:u,tagName:t}),f=new r(h);this[T]=f,f[T]=h,xe.add(f),Yt(this,n,!0);for(const p of l.attr){const y=bt(p),k=Y(this,y);k!==null&&pt(f,p,k),wt(f,p,C=>{(oe(C)||C==null||C===!!C)&&f[T]&&_(this,y,C)})}for(const p of l.prop)xt(this,p)&&pt(f,p,this[p]),wt(this,p,y=>pt(f,p,y)),wt(f,p,y=>this[p]=y),this[p]=f[p];nt(f,"init"),Pn(this,u,()=>{if(f[T]){nt(f,"parse");const p=Ce();p.innerHTML=l.template,de(f,p.content),u.innerHTML="";const y=u.getRootNode();if(l.style&&!y.querySelector("style."+n)){const k=se("style");Yt(k,n,!0),k.prepend(en(l.style)),(y.body||y).prepend(k),k.sheet||(c=c||lr(l.style),y.adoptedStyleSheets=[...E(y.adoptedStyleSheets,[c])])}u.append(p.content),nt(f,"viewInit")}})}disconnectedCallback(){const u=this[T];u&&(nt(u,"destroy"),xe.delete(u),Pe(this),Pe(u),delete u[T],delete this[T])}}d.observedAttributes=[...l.attr].map(bt);const m=[d,r,l];return ir.emit("component",...m),customElements.get(t)||(customElements.define(t,d),Xr.add(m)),d},yr=(t,e,r,n)=>{var o;const i=t,s=i.selectorText;if(s){const a=(s.match(/(?:\([^)]*\)|\[[^\]]*\]|[^,])+/g)||[]).map(l=>{const[,c,d=""]=l.trim().match(/^(.*?)(::[\w-]+(?:\([^)]*\))?)?$/),[,m,b="",u]=c.match(/^:host(-context)?(?:\(([^)]*)\))?(.*)$/)||[],h=f=>`${f}.${r}${d}`;return u==null?n?h(c):`${e} ${h(c)}`:n?u.trim()?h(c):c+d:(m?`${b} ${e}`:e+b)+(u.trim()?h(u):d)}).join(",");i.selectorText=a,a!=s&&i.selectorText==s&&console.error(`Unable to scope selector: ${a}`),e=""}for(const a of(o=t.cssRules)!==null&&o!==void 0?o:[])yr(a,e,r,n);return t.cssText},On=(t,e,r,n)=>[...nn(t)].map(o=>yr(o,e,r,n)).join(""),Ae=new Map,ht=[],S=t=>{if(ht.includes(t)){const e=[...ht,t].map(r=>`${r.name}`).join(" -> ");ht.length=0,ce(`Circular dependency: ${e}`)}ht.push(t);try{return Ae.get(t)||Ae.set(t,new t).get(t)}finally{ht.pop()}},In=A.HTMLElement||Object,Ct=E(),Ne,Re=()=>{for(const t of[...Ct])Ct.has(t)&&t.kt()},Ln=t=>{const e=t.composedPath().filter(r=>r.tagName=="A")[0];e&&!t.defaultPrevented&&!t.button&&!(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey)&&(!e.target||e.target=="_self")&&!e.hasAttribute("download")&&!/\bexternal\b/.test(e.rel)&&e.href&&e.origin==A.location.origin&&!e.href.startsWith("blob:")&&!(e.hash&&e.pathname==A.location.pathname&&e.search==A.location.search)&&(t.preventDefault(),A.history.pushState(null,"",`${e.pathname}${e.search}${e.hash}`))},An=()=>{A.addEventListener("popstate",Re),D.body.addEventListener("click",Ln);for(const t of["pushState","replaceState"]){const e=A.history[t];A.history[t]=function(...r){e.apply(this,r),Re()}}},Nn=class extends In{constructor(){super(),this.Ht=ae(),this.rt=[],this.routes=[];let t=this.children,e=t[0];if(ie(e))this.routes=Array.from(e.content.children);else for(;t.length>0;){const r=t[0];this.routes.push(r),this.Ht.append(r)}}connectedCallback(){Ne||(Ne=!0,An()),Ct.add(this),this.kt()}disconnectedCallback(){Ct.delete(this)}go(t){A.history.pushState(null,"",t)}Gt(t){let e=!1;if(t.e!==this.rt[0]){const o=Y(t.e,"title"),i=Y(t.e,"component");this.innerHTML="",o&&(D.title=o),this.rt=[t.e,i?se(i):Lt(t.e)],e=!0}const r=this.rt[1];for(const[o,i]of t.g)_(r,bt(o),i);const n=new URLSearchParams(A.location.search);for(const o of t.q)_(r,bt(o),n.get(o));e&&this.append(r)}Ft(t){var e;for(const r of this.routes){const n=Y(r,"path")||"**",o=Y(r,"regexp");let i=n;oe(o)||(i=n.replace(/\*+/g,l=>l.length>1?".*":"[^/]*").replace(/:[^:\/]+/g,l=>`(?<${l.slice(1)}>[^/]+)`));const s=new RegExp(`^${i}(/.*)?$`),a=t.match(s);if(a)return{e:r,g:It(a.groups||{}),q:((e=Y(r,"query"))===null||e===void 0?void 0:e.split(","))||[]}}}kt(){const t=A.location.pathname,e=this.Ft(t);e&&this.Gt(e),Zr(D.body,"routeChange",t)}},Rn=(t="router-outlet")=>{customElements.define(t,Nn)},Ko=At(),I=(t,...e)=>String.raw({raw:t},...e),w=I;$("app-about",{style:I`
            :host {
                box-sizing: border-box;
                display: block;
                padding: 0.5em;
                width: 100%;
            }
        `,template:w`
            <page-title id="about.title"></page-title>
            <i18n-html id="about.html"></i18n-html>
            <i18n-label id="about.buildInformation"></i18n-label>
            <ul>
                <li>{{buildDate}}</li>
                <li>
                    <a
                        href="https://github.com/Revvia/revvia.github.io/commit/{{version}}"
                        target="_blank"
                        >{{shortVersion}}</a
                    >
                </li>
                <li>Node.js {{nodeVersion}} ({{hostPlatform}} {{hostArch}})</li>
            </ul>
        `},class{constructor(){this.buildDate="2026-12-26T21:00:09.347Z",this.hostPlatform="linux",this.hostArch="x64",this.nodeVersion="v26.15.0",this.shortVersion="998518eba74bc0cfb863d27627f4967e9779db02".substr(0,7),this.version="998518eba74bc0cfb863d27627f4967e9779db02",this.website="https://revvia.github.io/"}});var Qt=function(t,e){return Qt=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,n){r.__proto__=n}||function(r,n){for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(r[o]=n[o])},Qt(t,e)};function at(t,e){if(typeof e!="function"&&e!==null)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");Qt(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(e):(r.prototype=e.prototype,new r)}function Dn(t,e,r,n){function o(i){return i instanceof r?i:new r(function(s){s(i)})}return new(r||(r=Promise))(function(i,s){function a(d){try{c(n.next(d))}catch(m){s(m)}}function l(d){try{c(n.throw(d))}catch(m){s(m)}}function c(d){d.done?i(d.value):o(d.value).then(a,l)}c((n=n.apply(t,e||[])).next())})}function gr(t,e){var r={label:0,sent:function(){if(i[0]&1)throw i[1];return i[1]},trys:[],ops:[]},n,o,i,s=Object.create((typeof Iterator=="function"?Iterator:Object).prototype);return s.next=a(0),s.throw=a(1),s.return=a(2),typeof Symbol=="function"&&(s[Symbol.iterator]=function(){return this}),s;function a(c){return function(d){return l([c,d])}}function l(c){if(n)throw new TypeError("Generator is already executing.");for(;s&&(s=0,c[0]&&(r=0)),r;)try{if(n=1,o&&(i=c[0]&2?o.return:c[0]?o.throw||((i=o.return)&&i.call(o),0):o.next)&&!(i=i.call(o,c[1])).done)return i;switch(o=0,i&&(c=[c[0]&2,i.value]),c[0]){case 0:case 1:i=c;break;case 4:return r.label++,{value:c[1],done:!1};case 5:r.label++,o=c[1],c=[0];continue;case 7:c=r.ops.pop(),r.trys.pop();continue;default:if(i=r.trys,!(i=i.length>0&&i[i.length-1])&&(c[0]===6||c[0]===2)){r=0;continue}if(c[0]===3&&(!i||c[1]>i[0]&&c[1]<i[3])){r.label=c[1];break}if(c[0]===6&&r.label<i[1]){r.label=i[1],i=c;break}if(i&&r.label<i[2]){r.label=i[2],r.ops.push(c);break}i[2]&&r.ops.pop(),r.trys.pop();continue}c=e.call(t,r)}catch(d){c=[6,d],o=0}finally{n=i=0}if(c[0]&5)throw c[1];return{value:c[0]?c[1]:void 0,done:!0}}}function it(t){var e=typeof Symbol=="function"&&Symbol.iterator,r=e&&t[e],n=0;if(r)return r.call(t);if(t&&typeof t.length=="number")return{next:function(){return t&&n>=t.length&&(t=void 0),{value:t&&t[n++],done:!t}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}function Pt(t,e){var r=typeof Symbol=="function"&&t[Symbol.iterator];if(!r)return t;var n=r.call(t),o,i=[],s;try{for(;(e===void 0||e-- >0)&&!(o=n.next()).done;)i.push(o.value)}catch(a){s={error:a}}finally{try{o&&!o.done&&(r=n.return)&&r.call(n)}finally{if(s)throw s.error}}return i}function Tt(t,e,r){if(r||arguments.length===2)for(var n=0,o=e.length,i;n<o;n++)(i||!(n in e))&&(i||(i=Array.prototype.slice.call(e,0,n)),i[n]=e[n]);return t.concat(i||Array.prototype.slice.call(e))}function ot(t){return this instanceof ot?(this.v=t,this):new ot(t)}function Mn(t,e,r){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var n=r.apply(t,e||[]),o,i=[];return o=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),a("next"),a("throw"),a("return",s),o[Symbol.asyncIterator]=function(){return this},o;function s(u){return function(h){return Promise.resolve(h).then(u,m)}}function a(u,h){n[u]&&(o[u]=function(f){return new Promise(function(p,y){i.push([u,f,p,y])>1||l(u,f)})},h&&(o[u]=h(o[u])))}function l(u,h){try{c(n[u](h))}catch(f){b(i[0][3],f)}}function c(u){u.value instanceof ot?Promise.resolve(u.value.v).then(d,m):b(i[0][2],u)}function d(u){l("next",u)}function m(u){l("throw",u)}function b(u,h){u(h),i.shift(),i.length&&l(i[0][0],i[0][1])}}function $n(t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var e=t[Symbol.asyncIterator],r;return e?e.call(t):(t=typeof it=="function"?it(t):t[Symbol.iterator](),r={},n("next"),n("throw"),n("return"),r[Symbol.asyncIterator]=function(){return this},r);function n(i){r[i]=t[i]&&function(s){return new Promise(function(a,l){s=t[i](s),o(a,l,s.done,s.value)})}}function o(i,s,a,l){Promise.resolve(l).then(function(c){i({value:c,done:a})},s)}}function O(t){return typeof t=="function"}function wr(t){var e=function(n){Error.call(n),n.stack=new Error().stack},r=t(e);return r.prototype=Object.create(Error.prototype),r.prototype.constructor=r,r}var _t=wr(function(t){return function(r){t(this),this.message=r?r.length+` errors occurred during unsubscription:
`+r.map(function(n,o){return o+1+") "+n.toString()}).join(`
  `):"",this.name="UnsubscriptionError",this.errors=r}});function te(t,e){if(t){var r=t.indexOf(e);0<=r&&t.splice(r,1)}}var lt=(function(){function t(e){this.initialTeardown=e,this.closed=!1,this.S=null,this.N=null}return t.prototype.unsubscribe=function(){var e,r,n,o,i;if(!this.closed){this.closed=!0;var s=this.S;if(s)if(this.S=null,Array.isArray(s))try{for(var a=it(s),l=a.next();!l.done;l=a.next())l.value.remove(this)}catch(h){e={error:h}}finally{try{l&&!l.done&&(r=a.return)&&r.call(a)}finally{if(e)throw e.error}}else s.remove(this);var c=this.initialTeardown;if(O(c))try{c()}catch(h){i=h instanceof _t?h.errors:[h]}var d=this.N;if(d){this.N=null;try{for(var m=it(d),b=m.next();!b.done;b=m.next()){var u=b.value;try{De(u)}catch(h){i=i!=null?i:[],h instanceof _t?i=Tt(Tt([],Pt(i)),Pt(h.errors)):i.push(h)}}}catch(h){n={error:h}}finally{try{b&&!b.done&&(o=m.return)&&o.call(m)}finally{if(n)throw n.error}}}if(i)throw new _t(i)}},t.prototype.add=function(e){var r;if(e&&e!==this)if(this.closed)De(e);else{if(e instanceof t){if(e.closed||e.Wt(this))return;e.zt(this)}(this.N=(r=this.N)!==null&&r!==void 0?r:[]).push(e)}},t.prototype.Wt=function(e){var r=this.S;return r===e||Array.isArray(r)&&r.includes(e)},t.prototype.zt=function(e){var r=this.S;this.S=Array.isArray(r)?(r.push(e),r):r?[r,e]:e},t.prototype.qt=function(e){var r=this.S;r===e?this.S=null:Array.isArray(r)&&te(r,e)},t.prototype.remove=function(e){var r=this.N;r&&te(r,e),e instanceof t&&e.qt(this)},t.EMPTY=(function(){var e=new t;return e.closed=!0,e})(),t})(),Sr=lt.EMPTY;function Er(t){return t instanceof lt||t&&"closed"in t&&O(t.remove)&&O(t.add)&&O(t.unsubscribe)}function De(t){O(t)?t():t.unsubscribe()}var tt={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1},Ot={setTimeout:function(t,e){for(var r=[],n=2;n<arguments.length;n++)r[n-2]=arguments[n];var o=Ot.delegate;return o!=null&&o.setTimeout?o.setTimeout.apply(o,Tt([t,e],Pt(r))):setTimeout.apply(void 0,Tt([t,e],Pt(r)))},clearTimeout:function(t){var e=Ot.delegate;return((e==null?void 0:e.clearTimeout)||clearTimeout)(t)},delegate:void 0};function kr(t){Ot.setTimeout(function(){var e=tt.onUnhandledError;if(e)e(t);else throw t})}function ee(){}var _n=(function(){return fe("C",void 0,void 0)})();function jn(t){return fe("E",void 0,t)}function Vn(t){return fe("N",t,void 0)}function fe(t,e,r){return{kind:t,value:e,error:r}}var Z=null;function kt(t){if(tt.useDeprecatedSynchronousErrorHandling){var e=!Z;if(e&&(Z={errorThrown:!1,error:null}),t(),e){var r=Z,n=r.errorThrown,o=r.error;if(Z=null,n)throw o}}else t()}function Un(t){tt.useDeprecatedSynchronousErrorHandling&&Z&&(Z.errorThrown=!0,Z.error=t)}var me=(function(t){at(e,t);function e(r){var n=t.call(this)||this;return n.isStopped=!1,r?(n.destination=r,Er(r)&&r.add(n)):n.destination=Fn,n}return e.create=function(r,n,o){return new re(r,n,o)},e.prototype.next=function(r){this.isStopped?Vt(Vn(r),this):this.nt(r)},e.prototype.error=function(r){this.isStopped?Vt(jn(r),this):(this.isStopped=!0,this.ot(r))},e.prototype.complete=function(){this.isStopped?Vt(_n,this):(this.isStopped=!0,this.it())},e.prototype.unsubscribe=function(){this.closed||(this.isStopped=!0,t.prototype.unsubscribe.call(this),this.destination=null)},e.prototype.nt=function(r){this.destination.next(r)},e.prototype.ot=function(r){try{this.destination.error(r)}finally{this.unsubscribe()}},e.prototype.it=function(){try{this.destination.complete()}finally{this.unsubscribe()}},e})(lt),Bn=Function.prototype.bind;function jt(t,e){return Bn.call(t,e)}var Hn=(function(){function t(e){this.partialObserver=e}return t.prototype.next=function(e){var r=this.partialObserver;if(r.next)try{r.next(e)}catch(n){gt(n)}},t.prototype.error=function(e){var r=this.partialObserver;if(r.error)try{r.error(e)}catch(n){gt(n)}else gt(e)},t.prototype.complete=function(){var e=this.partialObserver;if(e.complete)try{e.complete()}catch(r){gt(r)}},t})(),re=(function(t){at(e,t);function e(r,n,o){var i=t.call(this)||this,s;if(O(r)||!r)s={next:r!=null?r:void 0,error:n!=null?n:void 0,complete:o!=null?o:void 0};else{var a;i&&tt.useDeprecatedNextContext?(a=Object.create(r),a.unsubscribe=function(){return i.unsubscribe()},s={next:r.next&&jt(r.next,a),error:r.error&&jt(r.error,a),complete:r.complete&&jt(r.complete,a)}):s=r}return i.destination=new Hn(s),i}return e})(me);function gt(t){tt.useDeprecatedSynchronousErrorHandling?Un(t):kr(t)}function Gn(t){throw t}function Vt(t,e){var r=tt.onStoppedNotification;r&&Ot.setTimeout(function(){return r(t,e)})}var Fn={closed:!0,next:ee,error:Gn,complete:ee},be=(function(){return typeof Symbol=="function"&&Symbol.observable||"@@observable"})();function xr(t){return t}function Wn(t){return t.length===0?xr:t.length===1?t[0]:function(r){return t.reduce(function(n,o){return o(n)},r)}}var M=(function(){function t(e){e&&(this.E=e)}return t.prototype.lift=function(e){var r=new t;return r.source=this,r.operator=e,r},t.prototype.subscribe=function(e,r,n){var o=this,i=qn(e)?e:new re(e,r,n);return kt(function(){var s=o,a=s.operator,l=s.source;i.add(a?a.call(i,l):l?o.E(i):o.st(i))}),i},t.prototype.st=function(e){try{return this.E(e)}catch(r){e.error(r)}},t.prototype.forEach=function(e,r){var n=this;return r=Me(r),new r(function(o,i){var s=new re({next:function(a){try{e(a)}catch(l){i(l),s.unsubscribe()}},error:i,complete:o});n.subscribe(s)})},t.prototype.E=function(e){var r;return(r=this.source)===null||r===void 0?void 0:r.subscribe(e)},t.prototype[be]=function(){return this},t.prototype.pipe=function(){for(var e=[],r=0;r<arguments.length;r++)e[r]=arguments[r];return Wn(e)(this)},t.prototype.toPromise=function(e){var r=this;return e=Me(e),new e(function(n,o){var i;r.subscribe(function(s){return i=s},function(s){return o(s)},function(){return n(i)})})},t.create=function(e){return new t(e)},t})();function Me(t){var e;return(e=t!=null?t:tt.Promise)!==null&&e!==void 0?e:Promise}function zn(t){return t&&O(t.next)&&O(t.error)&&O(t.complete)}function qn(t){return t&&t instanceof me||zn(t)&&Er(t)}function Kn(t){return O(t==null?void 0:t.lift)}function ct(t){return function(e){if(Kn(e))return e.lift(function(r){try{return t(r,this)}catch(n){this.error(n)}});throw new TypeError("Unable to lift unknown Observable type")}}function st(t,e,r,n,o){return new Yn(t,e,r,n,o)}var Yn=(function(t){at(e,t);function e(r,n,o,i,s,a){var l=t.call(this,r)||this;return l.onFinalize=s,l.shouldUnsubscribe=a,l.nt=n?function(c){try{n(c)}catch(d){r.error(d)}}:t.prototype.nt,l.ot=i?function(c){try{i(c)}catch(d){r.error(d)}finally{this.unsubscribe()}}:t.prototype.ot,l.it=o?function(){try{o()}catch(c){r.error(c)}finally{this.unsubscribe()}}:t.prototype.it,l}return e.prototype.unsubscribe=function(){var r;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){var n=this.closed;t.prototype.unsubscribe.call(this),!n&&((r=this.onFinalize)===null||r===void 0||r.call(this))}},e})(me),Jn=wr(function(t){return function(){t(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"}}),F=(function(t){at(e,t);function e(){var r=t.call(this)||this;return r.closed=!1,r.currentObservers=null,r.observers=[],r.isStopped=!1,r.hasError=!1,r.thrownError=null,r}return e.prototype.lift=function(r){var n=new $e(this,this);return n.operator=r,n},e.prototype.C=function(){if(this.closed)throw new Jn},e.prototype.next=function(r){var n=this;kt(function(){var o,i;if(n.C(),!n.isStopped){n.currentObservers||(n.currentObservers=Array.from(n.observers));try{for(var s=it(n.currentObservers),a=s.next();!a.done;a=s.next())a.value.next(r)}catch(l){o={error:l}}finally{try{a&&!a.done&&(i=s.return)&&i.call(s)}finally{if(o)throw o.error}}}})},e.prototype.error=function(r){var n=this;kt(function(){if(n.C(),!n.isStopped){n.hasError=n.isStopped=!0,n.thrownError=r;for(var o=n.observers;o.length;)o.shift().error(r)}})},e.prototype.complete=function(){var r=this;kt(function(){if(r.C(),!r.isStopped){r.isStopped=!0;for(var n=r.observers;n.length;)n.shift().complete()}})},e.prototype.unsubscribe=function(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null},Object.defineProperty(e.prototype,"observed",{get:function(){var r;return((r=this.observers)===null||r===void 0?void 0:r.length)>0},enumerable:!1,configurable:!0}),e.prototype.st=function(r){return this.C(),t.prototype.st.call(this,r)},e.prototype.E=function(r){return this.C(),this.Kt(r),this.Yt(r)},e.prototype.Yt=function(r){var n=this,o=this,i=o.hasError,s=o.isStopped,a=o.observers;return i||s?Sr:(this.currentObservers=null,a.push(r),new lt(function(){n.currentObservers=null,te(a,r)}))},e.prototype.Kt=function(r){var n=this,o=n.hasError,i=n.thrownError,s=n.isStopped;o?r.error(i):s&&r.complete()},e.prototype.asObservable=function(){var r=new M;return r.source=this,r},e.create=function(r,n){return new $e(r,n)},e})(M),$e=(function(t){at(e,t);function e(r,n){var o=t.call(this)||this;return o.destination=r,o.source=n,o}return e.prototype.next=function(r){var n,o;(o=(n=this.destination)===null||n===void 0?void 0:n.next)===null||o===void 0||o.call(n,r)},e.prototype.error=function(r){var n,o;(o=(n=this.destination)===null||n===void 0?void 0:n.error)===null||o===void 0||o.call(n,r)},e.prototype.complete=function(){var r,n;(n=(r=this.destination)===null||r===void 0?void 0:r.complete)===null||n===void 0||n.call(r)},e.prototype.E=function(r){var n,o;return(o=(n=this.source)===null||n===void 0?void 0:n.subscribe(r))!==null&&o!==void 0?o:Sr},e})(F),Rt=(function(t){at(e,t);function e(r){var n=t.call(this)||this;return n.at=r,n}return Object.defineProperty(e.prototype,"value",{get:function(){return this.getValue()},enumerable:!1,configurable:!0}),e.prototype.E=function(r){var n=t.prototype.E.call(this,r);return!n.closed&&r.next(this.at),n},e.prototype.getValue=function(){var r=this,n=r.hasError,o=r.thrownError,i=r.at;if(n)throw o;return this.C(),i},e.prototype.next=function(r){t.prototype.next.call(this,this.at=r)},e})(F),Xn=new M(function(t){return t.complete()});function Zn(t){return t&&O(t.schedule)}function Cr(t){return t[t.length-1]}function ve(t){return Zn(Cr(t))?t.pop():void 0}function Qn(t,e){return typeof Cr(t)=="number"?t.pop():e}var Pr=(function(t){return t&&typeof t.length=="number"&&typeof t!="function"});function Tr(t){return O(t==null?void 0:t.then)}function Or(t){return O(t[be])}function Ir(t){return Symbol.asyncIterator&&O(t==null?void 0:t[Symbol.asyncIterator])}function Lr(t){return new TypeError("You provided "+(t!==null&&typeof t=="object"?"an invalid object":"'"+t+"'")+" where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.")}function to(){return typeof Symbol!="function"||!Symbol.iterator?"@@iterator":Symbol.iterator}var Ar=to();function Nr(t){return O(t==null?void 0:t[Ar])}function Rr(t){return Mn(this,arguments,function(){var r,n,o,i;return gr(this,function(s){switch(s.label){case 0:r=t.getReader(),s.label=1;case 1:s.trys.push([1,,9,10]),s.label=2;case 2:return[4,ot(r.read())];case 3:return n=s.sent(),o=n.value,i=n.done,i?[4,ot(void 0)]:[3,5];case 4:return[2,s.sent()];case 5:return[4,ot(o)];case 6:return[4,s.sent()];case 7:return s.sent(),[3,2];case 8:return[3,10];case 9:return r.releaseLock(),[7];case 10:return[2]}})})}function Dr(t){return O(t==null?void 0:t.getReader)}function et(t){if(t instanceof M)return t;if(t!=null){if(Or(t))return eo(t);if(Pr(t))return ro(t);if(Tr(t))return no(t);if(Ir(t))return Mr(t);if(Nr(t))return oo(t);if(Dr(t))return io(t)}throw Lr(t)}function eo(t){return new M(function(e){var r=t[be]();if(O(r.subscribe))return r.subscribe(e);throw new TypeError("Provided object does not correctly implement Symbol.observable")})}function ro(t){return new M(function(e){for(var r=0;r<t.length&&!e.closed;r++)e.next(t[r]);e.complete()})}function no(t){return new M(function(e){t.then(function(r){e.closed||(e.next(r),e.complete())},function(r){return e.error(r)}).then(null,kr)})}function oo(t){return new M(function(e){var r,n;try{for(var o=it(t),i=o.next();!i.done;i=o.next()){var s=i.value;if(e.next(s),e.closed)return}}catch(a){r={error:a}}finally{try{i&&!i.done&&(n=o.return)&&n.call(o)}finally{if(r)throw r.error}}e.complete()})}function Mr(t){return new M(function(e){so(t,e).catch(function(r){return e.error(r)})})}function io(t){return Mr(Rr(t))}function so(t,e){var r,n,o,i;return Dn(this,void 0,void 0,function(){var s,a;return gr(this,function(l){switch(l.label){case 0:l.trys.push([0,5,6,11]),r=$n(t),l.label=1;case 1:return[4,r.next()];case 2:if(n=l.sent(),!!n.done)return[3,4];if(s=n.value,e.next(s),e.closed)return[2];l.label=3;case 3:return[3,1];case 4:return[3,11];case 5:return a=l.sent(),o={error:a},[3,11];case 6:return l.trys.push([6,,9,10]),n&&!n.done&&(i=r.return)?[4,i.call(r)]:[3,8];case 7:l.sent(),l.label=8;case 8:return[3,10];case 9:if(o)throw o.error;return[7];case 10:return[7];case 11:return e.complete(),[2]}})})}function z(t,e,r,n,o){n===void 0&&(n=0),o===void 0&&(o=!1);var i=e.schedule(function(){r(),o?t.add(this.schedule(null,n)):this.unsubscribe()},n);if(t.add(i),!o)return i}function $r(t,e){return e===void 0&&(e=0),ct(function(r,n){r.subscribe(st(n,function(o){return z(n,t,function(){return n.next(o)},e)},function(){return z(n,t,function(){return n.complete()},e)},function(o){return z(n,t,function(){return n.error(o)},e)}))})}function _r(t,e){return e===void 0&&(e=0),ct(function(r,n){n.add(t.schedule(function(){return r.subscribe(n)},e))})}function ao(t,e){return et(t).pipe(_r(e),$r(e))}function lo(t,e){return et(t).pipe(_r(e),$r(e))}function co(t,e){return new M(function(r){var n=0;return e.schedule(function(){n===t.length?r.complete():(r.next(t[n++]),r.closed||this.schedule())})})}function uo(t,e){return new M(function(r){var n;return z(r,e,function(){n=t[Ar](),z(r,e,function(){var o,i,s;try{o=n.next(),i=o.value,s=o.done}catch(a){r.error(a);return}s?r.complete():r.next(i)},0,!0)}),function(){return O(n==null?void 0:n.return)&&n.return()}})}function jr(t,e){if(!t)throw new Error("Iterable cannot be null");return new M(function(r){z(r,e,function(){var n=t[Symbol.asyncIterator]();z(r,e,function(){n.next().then(function(o){o.done?r.complete():r.next(o.value)})},0,!0)})})}function ho(t,e){return jr(Rr(t),e)}function po(t,e){if(t!=null){if(Or(t))return ao(t,e);if(Pr(t))return co(t,e);if(Tr(t))return lo(t,e);if(Ir(t))return jr(t,e);if(Nr(t))return uo(t,e);if(Dr(t))return ho(t,e)}throw Lr(t)}function ye(t,e){return e?po(t,e):et(t)}function fo(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];var r=ve(t);return ye(t,r)}function Dt(t,e){return ct(function(r,n){var o=0;r.subscribe(st(n,function(i){n.next(t.call(e,i,o++))}))})}function mo(t,e,r,n,o,i,s,a){var l=[],c=0,d=0,m=!1,b=function(){m&&!l.length&&!c&&e.complete()},u=function(f){return c<n?h(f):l.push(f)},h=function(f){i&&e.next(f),c++;var p=!1;et(r(f,d++)).subscribe(st(e,function(y){o==null||o(y),i?u(y):e.next(y)},function(){p=!0},void 0,function(){if(p)try{c--;for(var y=function(){var k=l.shift();s?z(e,s,function(){return h(k)}):h(k)};l.length&&c<n;)y();b()}catch(k){e.error(k)}}))};return t.subscribe(st(e,u,function(){m=!0,b()})),function(){a==null||a()}}function Vr(t,e,r){return r===void 0&&(r=1/0),O(e)?Vr(function(n,o){return Dt(function(i,s){return e(n,i,o,s)})(et(t(n,o)))},r):(typeof e=="number"&&(r=e),ct(function(n,o){return mo(n,o,t,r)}))}function Ur(t){return t===void 0&&(t=1/0),Vr(xr,t)}function bo(){return Ur(1)}function vo(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];return bo()(ye(t,ve(t)))}function yo(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];var r=ve(t),n=Qn(t,1/0),o=t;return o.length?o.length===1?et(o[0]):Ur(n)(ye(o,r)):Xn}function go(t,e){return ct(function(r,n){var o=0;r.subscribe(st(n,function(i){return t.call(e,i,o++)&&n.next(i)}))})}function ne(t){return ct(function(e,r){et(t).subscribe(st(r,function(){return r.complete()},ee)),!r.closed&&e.subscribe(r)})}var Mt=class{constructor(){this.xt=new F,this.G=[],this.F=Date.now(),this.xt.subscribe(t=>{console.log(t),this.G.push(t),this.G.length>5e3&&this.G.shift()})}log(t){const e=((Date.now()-this.F)/1e3).toFixed(3);this.xt.next(`${e} ${t}`)}logSend(t){this.log(`SEND: ${this.Ct(t)}`)}logReceive(t){this.log(`RECV: ${this.Ct(t)}`)}recentLogs(){return[...this.G]}Ct(t){return Array.from(t).map(e=>e.toString(16).padStart(2,"0")).join(" ")}};function _e(t,e,r,n,o,i,s){try{var a=t[i](s),l=a.value}catch(c){r(c);return}a.done?e(l):Promise.resolve(l).then(n,o)}function g(t){return function(){var e=this,r=arguments;return new Promise(function(n,o){var i=t.apply(e,r);function s(l){_e(i,n,o,s,a,"next",l)}function a(l){_e(i,n,o,s,a,"throw",l)}s(void 0)})}}var Ut=(function(t){return t.CLOSED="CLOSED",t.CONNECTED="CONNECTED",t.CONNECTING="CONNECTING",t.PENDING="PENDING",t.RECONNECTING="RECONNECTING",t})({}),je=65504,wo=[65505],So=[65505,65506],Eo=[65280,65509,65520,"6e400001-b5a3-f393-e0a9-e50e24dcca9e"],ge=t=>t.replace(/^0000([0-9a-f]{4})-0000-1000-8000-00805f9b34fb$/,"$1"),ko=t=>t.properties.notify||t.properties.indicate,xo=t=>t.properties.write||t.properties.writeWithoutResponse,Bt=t=>{const{properties:e}=t,r=["read","write","writeWithoutResponse","notify","indicate"].filter(n=>e[n]);return`${ge(t.uuid)} (${r.join(", ")||"none"})`},Ve=(t,e,r)=>e.map(n=>t.find(o=>ge(o.uuid)===n.toString(16)&&r(o))).find(n=>n),we=class{constructor(){if(this.W=null,this.lt=[],this.l=null,this.R=null,this.i=S(Mt),this.z=null,this.D=new F,this.p=Promise.resolve(),this.a=new Rt("CLOSED"),this.K=null,!this.supported()){this.i.log("Bluetooth not supported");return}}connect(){var t=this;return g(function*(){if(t.l||t.a.getValue()!=="CLOSED")throw new Error("REV_5970 Already using a Bluetooth device");t.a.next("PENDING"),t.lt=[];try{t.i.log("Requesting Bluetooth device"),t.l=yield navigator.bluetooth.requestDevice({acceptAllDevices:!0,optionalServices:[je,...Eo]}),t.i.log(`Device selected: ${t.l.name}`),t.a.next("CONNECTING"),yield t.Pt(),t.a.next("CONNECTED")}catch(e){throw t.i.log(`Error connecting to Bluetooth device: ${e}`),t.disconnect(),t.a.next("CLOSED"),t.Jt(e)}})()}describe(){return[...this.lt]}disconnect(){var t=this;return g(function*(){t.l&&(t.ct(),t.Tt(),t.l.gatt.connected?(t.i.log("Disconnecting from GATT server"),t.l.gatt.disconnect()):t.i.log("Device already disconnected"),t.W=null,t.K=null,t.l=null,t.a.next("CLOSED"))})()}ready(){return this.a.asObservable().pipe(Dt((t=>t==="CONNECTED")))}receive(){return this.D.asObservable()}sendBytes(t){var e=this;return g(function*(){if(!e.K)throw new Error("REV_3159 Not connected to a device");for(let r=0;r<t.length;r+=20){const n=t.slice(r,r+20);e.p=e.p.then(()=>e.P(n))}return e.p})()}state(){return this.a.asObservable()}supported(){return"bluetooth"in navigator}Pt(){var t=this;return g(function*(){const e=t.l;t.i.log("Connecting to GATT server");const r=yield e.gatt.connect();t.i.log("Getting service");let n;try{yield t.Xt(e,r);const s=yield r.getPrimaryService(je);t.i.log("Getting characteristics"),n=yield s.getCharacteristics()}catch(s){throw t.i.log(`Could not reach the serial service: ${s}`),e.gatt.disconnect(),t.l!==e?new Error("REV_4418 Disconnected while connecting"):(s==null?void 0:s.name)==="NotFoundError"?new Error("REV_1005 That device does not have the Bluetooth serial service. Disconnect and pick the serial adapter instead."):s}const o=Ve(n,wo,ko),i=Ve(n,So,xo);if(!o||!i)throw e.gatt.disconnect(),new Error(`REV_1006 This adapter is not supported yet, it can't ${o?"send":"receive"} in a known way: ${n.map(Bt).join(", ")}`);if(t.i.log("Starting notifications"),yield o.startNotifications(),t.l!==e)throw e.gatt.disconnect(),new Error("REV_4418 Disconnected while connecting");t.Tt(),t.W=o,t.K=i,t.p=Promise.resolve(),t.Zt(),t.Qt()})()}Xt(t,e){var r=this;return g(function*(){const n=[`Adapter ${t.name}`];try{for(const o of yield e.getPrimaryServices()){const i=yield o.getCharacteristics();n.push(`Service ${ge(o.uuid)}: ${i.map(Bt).join(", ")}`)}}catch(o){n.push(`Listing services failed: ${o}`)}r.lt=n,n.forEach(o=>r.i.log(o))})()}Jt(t){const e=t==null?void 0:t.name;return e==="NotFoundError"?new Error("REV_1002 No Bluetooth device was selected. Pick the adapter from the list; if it is missing, make sure it is powered and in range."):e==="SecurityError"?new Error("REV_1003 The browser blocked access to the adapter. Reload the page over HTTPS and try again."):e==="NetworkError"?new Error("REV_1004 Could not open a connection to the adapter. Move closer, power-cycle the adapter, then try again."):t instanceof Error?t:new Error(String(t))}ct(){this.R&&(this.i.log("Removing disconnect listener"),this.l.removeEventListener("gattserverdisconnected",this.R),this.R=null)}Tt(){this.z&&(this.i.log("Removing notifications listener"),this.W.removeEventListener("characteristicvaluechanged",this.z),this.z=null)}P(t){var e=this;return g(function*(){const r=e.K;if(!r)throw new Error("REV_8291 Incomplete send - no longer connected");try{yield r.writeValue(t)}catch(n){throw new Error(`REV_1007 Sending ${t.length} bytes to ${Bt(r)} failed: ${n}`)}})()}Qt(){var t=this;this.ct(),this.i.log("Setting up disconnect listener"),this.R=g(function*(){t.ct();try{t.i.log("Bluetooth device disconnected, trying to reconnect"),t.a.next("RECONNECTING"),yield t.Pt(),t.a.next("CONNECTED")}catch(e){t.i.log(`Error reconnecting to Bluetooth device: ${e}`),t.disconnect()}}),this.l.addEventListener("gattserverdisconnected",this.R)}Zt(){this.i.log("Setting up notifications listener");const t=e=>{const r=e.target.value;r&&this.D.next(new Uint8Array(r.buffer,r.byteOffset,r.byteLength))};this.z=t,this.W.addEventListener("characteristicvaluechanged",t)}},Co=(function(t){return t.CLOSED="CLOSED",t.OPEN="OPEN",t})({}),Po=Date.now(),Se=class{constructor(){this.T=null,this.i=S(Mt),this.Y=[],this.h=[],this.a=new Rt("CLOSED"),this.M=new F,this.J=null}close(){if(!this.T)throw new Error("REV_7636 Interface already closed");this.T.disconnect()}listen(){return this.M.asObservable()}logs(){return[...this.Y]}open(t){var e;if(this.T!==t&&this.a.getValue()==="OPEN")throw new Error("REV_1140 Interface already open");(e=this.J)===null||e===void 0||e.unsubscribe(),this.Ot(),this.T=t,this.J=new lt,this.J.add(t.receive().subscribe(r=>this.te(r))),this.J.add(t.ready().subscribe(r=>{this.Ot(),this.a.next(r?"OPEN":"CLOSED")}))}sendMessage(t){var e=this;return g(function*(){if(!e.T||e.a.getValue()!=="OPEN")throw new Error("REV_9082 Interface not open");if(t.length!==20)throw new Error("REV_2548 Message must be 20 bytes");const r=new Uint8Array(24);r[0]=201,r[1]=20,r.set(t,2);let n=0;for(let o=0;o<22;o+=1)n^=r[o];r[22]=n,r[23]=13,e.It("SEND",r),e.Lt("SEND",r),yield e.T.sendBytes(r)})()}state(){return this.a.asObservable()}$(t){return Array.from(t).map(e=>e.toString(16).padStart(2,"0")).join(" ")}At(){const t=this.h.indexOf(192),e=this.h.splice(0,t<0?this.h.length:t);e.length&&this.i.log(`Discarding bytes: ${this.$(e)}`)}Ot(){this.h.length=0}It(t,e){this.i.log(`${t}: ${this.$(e)}`)}Lt(t,e){for(this.Y.push(`${Date.now()-Po},${t},${this.$(e)}`);this.Y.length>5e3;)this.Y.shift()}ee(t){if(t[1]!==20)return"Length mismatch";if(t[23]!==13)return"End byte mismatch";let e=0;for(let r=0;r<22;r+=1)e^=t[r];return e!==t[22]?`Checksum ${this.$([e])} mismatch`:!1}te(t){for(this.It("RECV",t),this.h.push(...t),this.At();this.h.length>=24;){const e=this.h.slice(0,24),r=this.ee(e);r?(this.i.log(`Skipping only first byte - ${r}: ${this.$(this.h.slice(0,24))}`),this.h.shift()):(this.h.splice(0,24),this.re(e)),this.At()}}re(t){this.Lt("RECV",t);const e=t.slice(2,22);this.M.next(e)}},Ht=(function(t){return t.CLOSED="CLOSED",t.CONNECTED="CONNECTED",t.OPEN="OPEN",t.PENDING="PENDING",t})({}),Ee=class{constructor(){this.i=S(Mt),this.m=null,this.ut=null,this.Nt=Promise.resolve(),this.D=new F,this.p=Promise.resolve(),this.a=new Rt("CLOSED"),this.k=null,this.supported()?(navigator.serial.addEventListener("connect",()=>{this.i.log("Serial port plugged in")}),navigator.serial.addEventListener("disconnect",t=>{this.i.log("Serial port unplugged"),this.m&&t.target===this.m&&this.disconnect()})):this.i.log("Serial not supported")}connect(){var t=this;return g(function*(){if(t.m||t.a.getValue()!=="CLOSED")throw new Error("REV_8514 Already using a serial port");t.a.next("PENDING");try{t.i.log("Requesting serial port");const e=yield navigator.serial.requestPort();t.i.log("Opening serial port"),yield e.open({baudRate:115200}),t.i.log("Serial port opened"),t.m=e,t.p=Promise.resolve(),t.ne(e),t.Nt=t.oe(e),t.a.next("CONNECTED")}catch(e){throw t.i.log(`Error connecting to serial port: ${e}`),yield t.disconnect(),e}})()}disconnect(){var t=this;return g(function*(){const e=t.m;if(e){t.m=null,t.k&&(t.i.log("Releasing writer lock"),t.k.releaseLock(),t.k=null);try{var r;yield(r=t.ut)===null||r===void 0?void 0:r.cancel().catch(()=>{}),yield t.Nt,t.i.log("Closing serial port"),yield e.close()}catch(n){t.i.log(`Error closing serial port: ${n}`)}}else if(t.a.getValue()==="CONNECTED")return;t.a.next("CLOSED")})()}ready(){return this.a.asObservable().pipe(Dt((t=>t==="CONNECTED")))}receive(){return this.D.asObservable()}sendBytes(t){var e=this;return g(function*(){var r;if(!(!((r=e.m)===null||r===void 0)&&r.writable))throw new Error("REV_6127 Serial port is not open");return e.p=e.p.then(()=>e.P(t)),e.p})()}state(){return this.a.asObservable()}supported(){return"serial"in navigator}P(t){var e=this;return g(function*(){if(!e.k)throw new Error("REV_8446 Writer is not available");yield e.k.write(t)})()}oe(t){var e=this;return g(function*(){for(e.i.log("Setting up reader");e.m===t&&t.readable;){const r=t.readable.getReader();e.ut=r;try{for(;e.m===t;){const{value:n,done:o}=yield r.read();if(o)break;e.D.next(n)}}catch(n){e.i.log(`Error reading from port: ${n}`)}finally{r.releaseLock(),e.ut=null}}})()}ne(t){if(this.i.log("Setting up writer"),!t.writable)throw new Error("REV_4072 Port is not writable");if(this.k){this.i.log("Writer already exists");return}this.k=t.writable.getWriter()}};function B(t,e,r,n){var o=arguments.length,i=o<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,r):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(t,e,r,n);else for(var a=t.length-1;a>=0;a--)(s=t[a])&&(i=(o<3?s(i):o>3?s(e,r,i):s(e,r))||i);return o>3&&i&&Object.defineProperty(e,r,i),i}var Ue=class{constructor(){this.BluetoothState=Ut,this.bluetoothState=Ut.CLOSED,this.bluetoothSupported=!1,this.SerialState=Ht,this.serialState=Ht.CLOSED,this.serialSupported=!1,this.showConnect=!0,this.c=S(we),this.i=S(Mt),this.d=S(Se),this.u=S(Ee),this.w=new F,this.bluetoothSupported=this.c.supported(),this.c.state().pipe(ne(this.w)).subscribe(e=>{this.bluetoothState=e,this.Rt()}),this.serialSupported=this.u.supported(),this.u.state().pipe(ne(this.w)).subscribe(e=>{this.serialState=e,this.Rt()})}onDestroy(){this.w.next(),this.w.complete()}bluetoothConnect(){var e=this;return g(function*(){e.showConnect=!1;try{yield e.c.connect(),e.i.log("Connected to Bluetooth"),e.d.open(e.c)}catch(r){e.showConnect=!0,e.i.log(`Failed to connect to Bluetooth: ${r}`)}})()}bluetoothDisconnect(){this.c.disconnect(),this.i.log("Manually disconnected from Bluetooth")}serialConnect(){var e=this;return g(function*(){e.showConnect=!1;try{yield e.u.connect(),e.i.log("Connected to serial port"),e.d.open(e.u)}catch(r){e.showConnect=!0,e.i.log(`Failed to connect to serial port: ${r}`)}})()}serialDisconnect(){this.u.disconnect(),this.i.log("Manually disconnected from serial port")}Rt(){this.showConnect=this.bluetoothState===Ut.CLOSED&&this.serialState===Ht.CLOSED}};Ue=B([U("app-connect",{style:I`
        :host {
            box-sizing: border-box;
            display: block;
            height: 100%;
            max-height: 100%;
            overflow: auto;
            padding: 0.5em;
        }

        .option {
            display: flex;
            gap: 1em;
            margin-bottom: 1em;
        }

        .option img {
            max-width: 20%;
            width: 8em;
            overflow: hidden;
            box-sizing: border-box;
            object-fit: contain;
            flex: none;
        }

        .centered {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100%;
        }

        .state {
            font-size: 2rem;
        }
    `,template:w`
        <page-title id="connect.title"></page-title>
        <div *if="showConnect">
            <p><i18n-label id="connect.selectConnection"></i18n-label></p>

            <div class="option">
                <img
                    src="/votol-bluetooth-serial.png"
                    #i18n-alt="connect.bluetoothImageAlt"
                />

                <div>
                    <button @click="bluetoothConnect()">
                        <i18n-label id="connect.bluetoothConnect"></i18n-label>
                    </button>

                    <div class="unsupported" *if="!bluetoothSupported">
                        <i18n-label
                            id="connect.bluetoothUnsupported"
                        ></i18n-label>
                    </div>

                    <i18n-html
                        id="connect.bluetoothDescriptionHtml"
                    ></i18n-html>
                </div>
            </div>
            <div class="option">
                <img
                    src="/votol-usb-serial-can.png"
                    #i18n-alt="connect.serialImageAlt"
                />

                <div>
                    <button *if="serialSupported" @click="serialConnect()">
                        <i18n-label id="connect.serialConnect"></i18n-label>
                    </button>

                    <div class="unsupported" *if="!serialSupported">
                        <i18n-label id="connect.serialUnsupported"></i18n-label>
                    </div>

                    <i18n-html id="connect.serialDescriptionHtml"></i18n-html>
                </div>
            </div>
            <div class="option">
                <img
                    src="/votol-usb-serial-blue.png"
                    #i18n-alt="connect.oldBlueSerialImageAlt"
                />

                <div>
                    <button *if="serialSupported" @click="serialConnect()">
                        <i18n-label id="connect.serialConnectTry"></i18n-label>
                    </button>

                    <div class="unsupported" *if="!serialSupported">
                        <i18n-label id="connect.serialUnsupported"></i18n-label>
                    </div>

                    <i18n-html
                        id="connect.oldBlueSerialDescriptionHtml"
                    ></i18n-html>
                </div>
            </div>
            <div class="option">
                <img
                    src="/votol-usb-serial-black.png"
                    #i18n-alt="connect.oldBlackSerialImageAlt"
                />

                <div>
                    <button *if="serialSupported" @click="serialConnect()">
                        <i18n-label id="connect.serialConnectTry"></i18n-label>
                    </button>

                    <div class="unsupported" *if="!serialSupported">
                        <i18n-label id="connect.serialUnsupported"></i18n-label>
                    </div>

                    <i18n-html
                        id="connect.oldBlackSerialDescriptionHtml"
                    ></i18n-html>
                </div>
            </div>
        </div>
        <div *if="bluetoothState !== BluetoothState.CLOSED" class="centered">
            <i18n-label
                class="state"
                id="connect.bluetoothState.{{bluetoothState}}"
            ></i18n-label>
            <connection-operations
                *if="bluetoothState === BluetoothState.CONNECTED"
            ></connection-operations>
        </div>
        <div *if="serialState !== SerialState.CLOSED" class="centered">
            <i18n-label
                class="state"
                id="connect.serialState.{{serialState}}"
            ></i18n-label>
            <connection-operations
                *if="serialState === SerialState.CONNECTED"
            ></connection-operations>
        </div>
    `})],Ue);var To=class{constructor(){this.state=new Rt(null)}clearState(){this.state.next(null)}fromHex(t){const e=[];if(t.length%2)throw new Error("REV_5203 Hex data has an odd number of digits");for(let r=0;r<t.length;r+=2){const n=t.substr(r,2);if(!/^[0-9a-f]{2}$/i.test(n))throw new Error(`REV_9762 Invalid hex byte: ${n}`);e.push(parseInt(n,16))}this.Dt(e)}fromIni(t){const e=t.split(`
`).map(r=>r.trim()).filter(r=>r.length>0).map(r=>{if(!/^\d+$/.test(r))throw new Error(`REV_7315 Invalid number: ${r}`);return parseInt(r,10)});this.Dt(e)}getField(t){const e=this.X();let r=e[t.byte],n=255;return t.word&&(r<<=8,r|=e[t.byte+1],n=65535),t.shift&&(r>>=t.shift),t.mask&&(r&=t.mask,n=t.mask),t.signed&&r>n>>1&&(r-=n+1),t.decimals&&(r/=Math.pow(10,t.decimals)),r}getObservable(){return this.state.asObservable()}setField(t,e){const r=this.X();let n=e;if(t.decimals&&(n*=Math.pow(10,t.decimals)),t.signed&&(n=65536+n),t.word)r[t.byte]=n>>8&255,r[t.byte+1]=n&255;else if(!t.mask)r[t.byte]=n&255;else{let o=t.mask;t.shift&&(n<<=t.shift,o<<=t.shift),r[t.byte]=r[t.byte]&~o|n}this.state.next(r)}toHex(){return this.X().map(t=>t.toString(16).padStart(2,"0")).join("")}toIni(){return this.X().map(t=>t.toString(10)).join(`
`).trim()}X(){const t=this.state.getValue();if(!t)throw new Error("REV_4641 No loaded state");return t}Dt(t){if(t.length!==119)throw new Error(`REV_3229 Expected 119 numbers, but got ${t.length}`);for(let e=0;e<t.length;e++){if(isNaN(t[e]))throw new Error(`REV_3645 Number #${e+1} failed validation: NaN`);if(t[e]<0||t[e]>255)throw new Error(`REV_1793 Number #${e+1} failed validation: ${t[e]} is not in range 0-255`)}this.state.next(t)}};var Be="controllerCapture",He=7,Oo=3,Br=t=>[...t].map(e=>e.charCodeAt(0)),Ge=t=>new Promise(e=>setTimeout(e,t)),rt=t=>Array.from(t,e=>e.toString(16).padStart(2,"0")).join(" "),Io=()=>{const t=new Uint8Array(20);return t.set([2,...Br("LDGET")]),t},Lo=(t,e)=>Uint8Array.from([2,...Br("SHOW"),0,0,0,0,0,170,0,0,e,t[33],170,...t.slice(13,17)]),Ao=class{constructor(){this.timing={replyTimeout:3e3,showCount:12,showInterval:250,controlsCount:120},this.O=[],this.ht=null,this.F=Date.now();try{const t=localStorage.getItem(Be);this.O=t?t.split(`
`):[]}catch(t){}}clear(){this.O=[],this.ht=null,this.dt()}note(t){this.pt("NOTE",t),this.dt()}text(){return this.O.join(`
`)}captureAll(t,e){var r=this;return g(function*(){return r.Mt(t,g(function*(){e("Reading settings (1 of 2)");const n=yield r.$t(t);e("Reading settings (2 of 2)");const o=yield r.$t(t);r.ht=o,r.note(`SETTINGS ${rt(o)}`),r.note(rt(n)===rt(o)?"Both reads are the same":"THE TWO READS ARE DIFFERENT");const i=[["battery",0],["axis current",8],["axis voltage",16]];for(const[s,a]of i){e(`Reading live data: ${s}`);const l=yield r.Z(t,o,a,r.timing.showCount);if(r.note(`SHOW ${s}: ${l} replies`),!l)throw new Error(`No reply to SHOW (${s})`)}return o}))})()}captureControls(t,e){var r=this;return g(function*(){const n=r.ht;if(!n)throw new Error("Read the settings first");yield r.Mt(t,g(function*(){r.note("Recording while the controls are used");const o=yield r.Z(t,n,0,r.timing.controlsCount,i=>e(`Recording controls: ${i} seconds left`));if(r.note(`Controls: ${o} replies`),!o)throw new Error("No reply to SHOW")}))})()}pt(t,e){this.O.length||(this.F=Date.now(),this.O.push(`# Revvia capture, times in ms since ${new Date().toISOString()}`)),this.O.push(`${Date.now()-this.F} ${t} ${e}`)}$t(t){var e=this;return g(function*(){for(let r=1;r<=Oo;r+=1){const n=new Map;let o=()=>{};const i=new Promise(l=>o=l),s=t.messages.subscribe(l=>{l[0]===5&&l[1]===82&&(n.set(l[2],l.slice(3)),n.size===He&&o())});try{yield e.P(t,Io()),yield Promise.race([i,Ge(e.timing.replyTimeout)])}finally{s.unsubscribe()}const a=Array.from({length:He},(l,c)=>{var d;return(d=n.get(c+1))!==null&&d!==void 0?d:[]}).flat();if(a.length===119)return a;e.note(`Read ${r}: got pages ${[...n.keys()].join(", ")||"none"}`)}throw new Error("The controller did not send its settings")})()}Mt(t,e){var r=this;return g(function*(){const n=new lt;n.add(t.raw.subscribe(o=>r.pt("RX",rt(o))));try{return yield e()}catch(o){throw r.note(`FAILED ${o}`),o}finally{n.unsubscribe(),r.dt()}})()}dt(){try{localStorage.setItem(Be,this.text())}catch(t){}}P(t,e){var r=this;return g(function*(){r.pt("TX",rt(e)),yield t.send(e)})()}Z(t,e,r,n,o=()=>{}){var i=this;return g(function*(){let s=0;const a=t.messages.subscribe(l=>{l[0]===13&&l[1]===89&&(s+=1)});try{for(let l=0;l<n;l+=1)o(Math.ceil((n-l)*i.timing.showInterval/1e3)),yield i.P(t,Lo(e,r)),yield Ge(i.timing.showInterval)}finally{a.unsubscribe()}return s})()}},No=t=>{const e=new To;return e.fromHex(rt(t).replace(/ /g,"")),e},Fe={model:{byte:0,type:"list"},voltage:{byte:1,shift:0,mask:15,type:"list"},brand:{byte:1,shift:4,mask:15,type:"list"},overvoltage:{byte:2,word:!0,decimals:1,type:"number",unit:"V"},softUndervoltage:{byte:4,word:!0,decimals:1,type:"number",unit:"V"},undervoltageVariation:{byte:6,decimals:1,type:"number",unit:"V"},regenCurrent:{byte:7,word:!0,type:"number",unit:"A"},phaseCurrentMax:{byte:9,word:!0,type:"number",unit:"A"},underVoltage:{byte:11,word:!0,decimals:1,type:"number",unit:"V"},voltageCalibration:{byte:13,word:!0,signed:!0,type:"number",unit:"V"},currentCalibration:{byte:15,word:!0,signed:!0,type:"number",unit:"A"},busCurrentLimitMax:{byte:17,word:!0,type:"number",unit:"A"},maxRpmGear1:{byte:19,type:"number",unit:"%",max:100},maxRpmGear2:{byte:20,type:"number",unit:"%",max:100},maxRpmGear3:{byte:21,type:"number",unit:"%",max:100},fluxWeakeningKP:{byte:22,word:!0,type:"number",unit:"A"},highFluxWeakening:{byte:24,word:!0,type:"number",unit:"A"},midFluxWeaking:{byte:26,word:!0,type:"number",unit:"A"},speedLimiter:{byte:28,shift:0,mask:1,type:"boolean"},defaultGear:{byte:28,shift:1,mask:7,type:"list"},motorVType:{byte:28,shift:4,mask:1,type:"boolean"},gearChangingSwitch:{byte:28,shift:5,mask:1,type:"boolean"},lowBrake:{byte:28,shift:6,mask:1,type:"boolean"},softStart:{byte:28,shift:7,mask:1,type:"boolean"},speedLimit:{byte:29,type:"number",unit:"%",max:100},softStartGrade:{byte:30,type:"number",max:16,min:1},sportModeAutoDisableTime:{byte:31,type:"number",unit:"s"},sportModeRecoveryTime:{byte:32,type:"number",unit:"s"},fluxCompensationMTPA:{byte:33,type:"number",unit:"Nm/A"},hallShiftAngle:{byte:34,word:!0,type:"number",signed:!0,unit:"°",min:-180,max:180},controllerHighTemp:{byte:36,type:"number",unit:"°C"},controllerOverTemp:{byte:37,type:"number",unit:"°C"},controllerMaxTemp:{byte:38,type:"number",unit:"°C"},externalTempLimitTC1:{byte:39,word:!0,type:"number",unit:"°C"},dampeningTractionControlTC2:{byte:41,word:!0,type:"number"},displaySpeedAdjustmentTC3:{byte:43,word:!0,type:"number"},reverseSpeedMax:{byte:45,type:"number",unit:"%",max:100},hillHoldControlHHC:{byte:46,shift:3,mask:1,type:"boolean"},exchangePhaseBlueGreen:{byte:46,shift:4,mask:1,type:"boolean"},exchangeHallYellowBlue:{byte:46,shift:5,mask:1,type:"boolean"},autoDisableSportMode:{byte:46,shift:6,mask:1,type:"boolean"},motorRotationReversed:{byte:46,shift:7,mask:1,type:"boolean"},polePairs:{byte:47,type:"number"},regenerativeBrakingEBS:{byte:48,type:"number",unit:"%",max:100},softwareVersion:{byte:49,type:"number",decimals:2},hardwareVersion:{byte:50,type:"number",decimals:2},movingVehicleBooster:{byte:51,mask:1,type:"boolean"},hillDescentControlHDC:{byte:51,shift:1,mask:1,type:"boolean"},speedometerOutputOneLin:{byte:51,shift:2,mask:1,type:"boolean"},cruiseControl:{byte:51,shift:3,mask:1,type:"boolean"},doubleVoltageDetection:{byte:51,shift:4,mask:1,type:"boolean"},doubleVoltageDetectHigh:{byte:51,shift:5,mask:1,type:"boolean"},secureBoot:{byte:51,shift:6,mask:1,type:"boolean"},movingVehicleBoosterSpeed:{byte:52,word:!0,type:"number",unit:"rpm"},movingVehicleBoosterTorque:{byte:54,word:!0,type:"number",unit:"Nm"},hillDescentControlMaxSpeed:{byte:56,word:!0,type:"number",unit:"rpm"},gear1AmpMax:{byte:58,type:"number",unit:"%",max:100},gear2AmpMax:{byte:59,type:"number",unit:"%",max:100},gear3OverCurrent:{byte:60,type:"number",unit:"%"},fluxWeakeningValueKI:{byte:61,word:!0,type:"number",unit:"A"},phaseLimitCurrent:{byte:63,word:!0,type:"number",unit:"A"},phaseLimitTime:{byte:65,word:!0,type:"number",unit:"s"},weakFluxCalibration:{byte:67,type:"number"},portPd0Sw:{byte:68,mask:1,type:"boolean"},portPd0Fud:{byte:68,shift:1,mask:3,type:"list"},portPd0La:{byte:68,shift:3,mask:1,type:"boolean"},portPd0Program:{byte:69,mask:127,type:"list"},portPd0Io:{byte:69,shift:7,mask:1,type:"boolean"},portJtckSw:{byte:70,mask:1,type:"boolean"},portJtckFud:{byte:70,shift:1,mask:3,type:"list"},portJtckLa:{byte:70,shift:3,mask:1,type:"boolean"},portJtckProgram:{byte:71,mask:127,type:"list"},portJtckIo:{byte:71,shift:7,mask:1,type:"boolean"},portSwdSw:{byte:72,mask:1,type:"boolean"},portSwdFud:{byte:72,shift:1,mask:3,type:"list"},portSwdLa:{byte:72,shift:3,mask:1,type:"boolean"},portSwdProgram:{byte:73,mask:127,type:"list"},portSwdIo:{byte:73,shift:7,mask:1,type:"boolean"},portPa11Sw:{byte:74,mask:1,type:"boolean"},portPa11Fud:{byte:74,shift:1,mask:3,type:"list"},portPa11La:{byte:74,shift:3,mask:1,type:"boolean"},portPa11Program:{byte:75,mask:127,type:"list"},portPa11Io:{byte:75,shift:7,mask:1,type:"boolean"},portPb3Sw:{byte:76,mask:1,type:"boolean"},portPb3Fud:{byte:76,shift:1,mask:3,type:"list"},portPb3La:{byte:76,shift:3,mask:1,type:"boolean"},portPb3Program:{byte:77,mask:127,type:"list"},portPb3Io:{byte:77,shift:7,mask:1,type:"boolean"},portPd1Sw:{byte:78,mask:1,type:"boolean"},portPd1Fud:{byte:78,shift:1,mask:3,type:"list"},portPd1La:{byte:78,shift:3,mask:1,type:"boolean"},portPd1Program:{byte:79,mask:127,type:"list"},portPd1Io:{byte:79,shift:7,mask:1,type:"boolean"},portPa12Sw:{byte:80,mask:1,type:"boolean"},portPa12Fud:{byte:80,shift:1,mask:3,type:"list"},portPa12La:{byte:80,shift:3,mask:1,type:"boolean"},portPa12Program:{byte:81,mask:127,type:"list"},portPa12Io:{byte:81,shift:7,mask:1,type:"boolean"},portPc15Sw:{byte:82,mask:1,type:"boolean"},portPc15Fud:{byte:82,shift:1,mask:3,type:"list"},portPc15La:{byte:82,shift:3,mask:1,type:"boolean"},portPc15Program:{byte:83,mask:127,type:"list"},portPc15Io:{byte:83,shift:7,mask:1,type:"boolean"},portPa0Sw:{byte:85,mask:1,type:"boolean"},portPa0Fud:{byte:85,shift:1,mask:3,type:"list"},portPa0La:{byte:85,shift:3,mask:1,type:"boolean"},portPa0Program:{byte:86,mask:127,type:"list"},portPa0Io:{byte:86,shift:7,mask:1,type:"boolean"},portPb9Sw:{byte:87,mask:1,type:"boolean"},portPb9Fud:{byte:87,shift:1,mask:3,type:"list"},portPb9La:{byte:87,shift:3,mask:1,type:"boolean"},portPb9Program:{byte:88,mask:127,type:"list"},portPb9Io:{byte:88,shift:7,mask:1,type:"boolean"},portPb4Sw:{byte:89,mask:1,type:"boolean"},portPb4Fud:{byte:89,shift:1,mask:3,type:"list"},portPb4La:{byte:89,shift:3,mask:1,type:"boolean"},portPb4Program:{byte:90,mask:127,type:"list"},portPb4Io:{byte:90,shift:7,mask:1,type:"boolean"},portPa15Sw:{byte:91,mask:1,type:"boolean"},portPa15Fud:{byte:91,shift:1,mask:3,type:"list"},portPa15La:{byte:91,shift:3,mask:1,type:"boolean"},portPa15Program:{byte:92,mask:127,type:"list"},portPa15Io:{byte:92,shift:7,mask:1,type:"boolean"},portPb2Sw:{byte:93,mask:1,type:"boolean"},portPb2Fud:{byte:93,shift:1,mask:3,type:"list"},portPb2La:{byte:93,shift:3,mask:1,type:"boolean"},portPb2Program:{byte:94,mask:127,type:"list"},portPb2Io:{byte:94,shift:7,mask:1,type:"boolean"},portPc14Sw:{byte:95,mask:1,type:"boolean"},portPc14Fud:{byte:95,shift:1,mask:3,type:"list"},portPc14La:{byte:95,shift:3,mask:1,type:"boolean"},portPc14Program:{byte:96,mask:127,type:"list"},portPc14Io:{byte:96,shift:7,mask:1,type:"boolean"},portPb5Sw:{byte:97,mask:1,type:"boolean"},portPb5Fud:{byte:97,shift:1,mask:3,type:"list"},portPb5La:{byte:97,shift:3,mask:1,type:"boolean"},portPb5Program:{byte:98,mask:127,type:"list"},portPb5Io:{byte:98,shift:7,mask:1,type:"boolean"},portPd15Sw:{byte:99,mask:1,type:"boolean"},portPd15Fud:{byte:99,shift:1,mask:3,type:"list"},portPd15La:{byte:99,shift:3,mask:1,type:"boolean"},portPd15Program:{byte:100,mask:127,type:"list"},portPd15Io:{byte:100,shift:7,mask:1,type:"boolean"},throttleStart:{byte:102,type:"number",unit:"V"},throttleEnd:{byte:103,type:"number",unit:"V"},throttleLowProtect:{byte:104,type:"number",unit:"V"},throttleHighProtect:{byte:105,type:"number",unit:"V"},rateOfDecline:{byte:106,type:"number"},rateOfRise:{byte:107,type:"number"},startingTorque:{byte:108,word:!0,type:"number",unit:"Nm"},torqueSmoothingFactor:{byte:110,word:!0,type:"number"}},Ro=["model","voltage","overvoltage","softUndervoltage","underVoltage","voltageCalibration","currentCalibration","hallShiftAngle","polePairs","softwareVersion","hardwareVersion"],We=class{constructor(){this.bluetoothSupported=!1,this.busy=!1,this.captured=!1,this.clearLabel="Erase capture",this.connected=!1,this.hasText=!1,this.rows=[],this.serialSupported=!1,this.status="Not connected",this.statusClass="",this.text="",this.c=S(we),this.y=S(Ao),this.d=S(Se),this.u=S(Ee),this.w=new F,this._t={messages:this.d.listen(),raw:yo(this.c.receive(),this.u.receive()),send:e=>this.d.sendMessage(e)},this.bluetoothSupported=this.c.supported(),this.serialSupported=this.u.supported(),this.d.state().pipe(ne(this.w)).subscribe(e=>{const r=e===Co.OPEN;r!==this.connected&&(this.connected=r,this.I(r?"Connected":"Not connected"))}),this.ft()}onDestroy(){this.w.next(),this.w.complete()}capture(){var e=this;return this.mt("DONE. The settings and live data are saved.",g(function*(){const r=yield e.y.captureAll(e._t,o=>e.I(o)),n=No(r);e.rows=Ro.map(o=>`${o}: ${n.getField(Fe[o])} ${Fe[o].unit||""}`),e.captured=!0}))}clear(){if(this.clearLabel==="Erase capture"){this.clearLabel="Tap again to erase";return}this.y.clear(),this.captured=!1,this.rows=[],this.ft()}connectBluetooth(){return this.jt("Bluetooth",this.c,()=>this.c.describe())}connectSerial(){return this.jt("USB",this.u)}controls(){return this.mt("DONE. The controls are saved.",()=>this.y.captureControls(this._t,e=>this.I(e)))}disconnect(){this.d.close()}download(){const e=URL.createObjectURL(new Blob([this.y.text()],{type:"text/plain"})),r=document.createElement("a");r.href=e,r.download=`revvia-capture-${new Date().toISOString().replace(/[:.]/g,"-")}.txt`,r.click(),setTimeout(()=>URL.revokeObjectURL(e),1e4)}jt(e,r,n=()=>[]){var o=this;return this.mt("Connected",g(function*(){o.I(`Connecting to ${e}`),o.y.note(`Connecting with ${e}, app ${"998518eba74bc0cfb863d27627f4967e9779db02".substr(0,7)}, ${navigator.userAgent}`);try{yield r.connect(),o.d.open(r),o.y.note("Connected")}catch(i){throw o.y.note(`FAILED ${i}`),i}finally{n().forEach(i=>o.y.note(i))}}))}mt(e,r){var n=this;return g(function*(){n.busy=!0;try{yield r(),n.I(e,"good")}catch(o){n.I(`Problem: ${o.message}`,"bad")}n.busy=!1,n.ft()})()}I(e,r=""){this.status=e,this.statusClass=r}ft(){this.clearLabel="Erase capture",this.text=this.y.text(),this.hasText=!!this.text}};We=B([U("app-controller-test",{style:I`
        :host {
            box-sizing: border-box;
            display: block;
            height: 100%;
            overflow: auto;
            padding: 0.5em;
        }

        button {
            display: block;
            font-size: 1.3em;
            margin: 0.4em 0;
            padding: 0.6em;
            width: 100%;
            max-width: 24em;
        }

        .status {
            border: 2px solid;
            font-size: 1.4em;
            font-weight: bold;
            max-width: 24em;
            box-sizing: border-box;
            padding: 0.5em;
        }

        .good {
            background-color: #00800060;
        }

        .bad {
            background-color: #ff000060;
        }

        pre {
            font-size: 0.8em;
            white-space: pre-wrap;
            word-break: break-all;
        }
    `,template:w`
        <h2>Controller test</h2>
        <p>
            This only reads from the controller. It never changes settings.
        </p>
        <div class="status {{statusClass}}">{{status}}</div>
        <div *if="!connected">
            <button *if="serialSupported" .disabled="busy" @click="connectSerial()">
                1. Connect USB
            </button>
            <button *if="bluetoothSupported" .disabled="busy" @click="connectBluetooth()">
                1. Connect Bluetooth
            </button>
            <p *if="!serialSupported && !bluetoothSupported">
                This browser can't connect. Use Chrome or Edge.
            </p>
        </div>
        <div *if="connected">
            <button .disabled="busy" @click="capture()">
                2. Capture (15 seconds)
            </button>
            <button .disabled="busy || !captured" @click="controls()">
                3. Record controls (30 seconds)
            </button>
            <button .disabled="busy" @click="disconnect()">Disconnect</button>
        </div>
        <button .disabled="busy || !hasText" @click="download()">
            Save capture file
        </button>
        <ul>
            <li *for="row of rows">{{row}}</li>
        </ul>
        <button *if="hasText" .disabled="busy" @click="clear()">
            {{clearLabel}}
        </button>
        <pre>{{text}}</pre>
    `})],We);$("app-redirect",{template:""},class{constructor(){setTimeout(()=>{history.pushState({},document.title,"/connect")})}});var Hr="termsAccepted",Gr=class{constructor(){this.M=new F}observe(t){let e=sessionStorage.getItem(t);try{var r;e=JSON.parse((r=e)!==null&&r!==void 0?r:"")}catch(n){e=null}return vo(fo(e),this.M.asObservable().pipe(go(n=>n.key===t),Dt(n=>n.newValue)))}set(t,e){sessionStorage.setItem(t,JSON.stringify(e)),this.M.next({key:t,newValue:e})}};$("app-root",{style:I`
            :host {
                display: flex;
                flex-direction: column;
                max-height: 100%;
                height: 100%;
                width: 100%;
            }

            header {
                flex: none;
                background-color: var(--active-background-color);
                display: flex;
                justify-content: center;
                align-items: center;
            }

            .title {
                font-size: 1.6em;
            }

            color-scheme {
                position: absolute;
                top: 0;
                right: 0;
            }

            app-welcome {
                flex-grow: 1;
                flex-shrink: 1;
                overflow: hidden;
            }

            .content {
                flex: 1;
                overflow: hidden;
                display: flex;
                width: 100%;
            }

            .menu {
                width: var(--menu-width);
                flex: none;
            }

            @media (max-width: 600px) {
                .extended {
                    display: none;
                }

                .menu {
                    display: none;
                }
            }

            app-router {
                flex-grow: 1;
            }
        `,template:w`
            <header>
                <span class="title" title="{{hover}}"
                    >Revvia<span class="extended">
                        - Votol Controller Programmer</span
                    ></span
                >
                <color-scheme></color-scheme>
            </header>
            <app-welcome *if="!termsAccepted"></app-welcome>
            <div class="content" *if="termsAccepted">
                <menu-items class="menu"></menu-items>
                <app-router>
                    <div path="/about" component="app-about"></div>
                    <div path="/connect" component="app-connect"></div>
                    <div
                        path="/controller-test"
                        component="app-controller-test"
                    ></div>
                    <div path="/settings" component="app-settings"></div>
                    <div path="**" component="app-redirect"></div>
                </app-router>
            </div>
            <flyout-menu></flyout-menu>
        `},class{constructor(){this.hover="",this.termsAccepted=!1,this.bt=S(Gr);const t=[];t.push(`Last Update: ${"2026-12-26T21:00:09.347Z".substr(0,16).replace("T"," ")}`),this.hover=t.join(`
`),this.bt.observe(Hr).subscribe(e=>{this.termsAccepted=!!e})}});$("app-settings",{style:I`
        :host {
            box-sizing: border-box;
            display: block;
            padding: 0.5em;
            width: 100%;
        }

        .option {
            display: flex;
            align-items: top;
            gap: 1em;
        }

        .setting {
            width: 100px;
            flex-shrink: 0
        }

        .description {
            flex: 1;
        }
    `,template:w`
    <page-title id="settings.title"></page-title>
    <div class="option">
        <div class="setting">
            <color-scheme></color-scheme>
        </div>
        <div class="description"><i18n-label id="settings.colorScheme"></i18n-label></div>
    </div>
    `});var ze=class{constructor(){this.supported=!1,this.supportsBluetooth=!1,this.supportsSerial=!1,this.c=S(we),this.u=S(Ee),this.bt=S(Gr),this.supportsBluetooth=this.c.supported(),this.supportsSerial=this.u.supported(),this.supported=this.supportsBluetooth||this.supportsSerial}accept(){this.bt.set(Hr,!0)}};ze=B([U("app-welcome",{style:I`
        :host {
            display: flex;
            flex-direction: column;
            max-height: 100%;
            height: 100%;
        }

        .fit {
            flex-grow: 1;
            flex-shrink: 1;
            overflow: auto;
            padding: 1rem;
            margin: 1rem;
            border: 2px solid var(--active-background-color);
            border-radius: 0.5rem;
        }

        h1 {
            margin-top: 0;
        }

        .accept {
            font-size: 2rem;
            display: flex;
            align-items: center;
            flex-direction: column;
            flex: none;
            margin: 0 1rem 1rem 1rem;
        }

        button {
            font: inherit;
            border-radius: 0.5rem;
            box-sizing: border-box;
        }

        .supported,
        .unsupported {
            font-size: 1.5rem;
            font-weight: bold;
            padding: 1rem;
            border-radius: 0.5rem;
        }

        .supported {
            background-color: #00af00;
        }

        .unsupported {
            background-color: red;
        }
    `,template:w`
        <div class="fit">
            <h1><i18n-label id="welcome.title"></i18n-label></h1>

            <i18n-html id="welcome.overviewHtml"></i18n-html>

            <p>
                <check-or-x checked="{{supportsBluetooth}}"></check-or-x>
                <i18n-label id="welcome.supportsBluetooth"></i18n-label>
                <br />
                <check-or-x checked="{{supportsSerial}}"></check-or-x>
                <i18n-label id="welcome.supportsSerial"></i18n-label>
            </p>

            <p *if="supported" class="supported">
                <i18n-label id="welcome.browserSupported"></i18n-label>
            </p>

            <p *if="!supported" class="unsupported">
                <i18n-label id="welcome.browserUnsupported"></i18n-label>
            </p>

            <i18n-html id="welcome.pleaseHelpHtml"></i18n-html>

            <i18n-html id="welcome.termsOfUseHtml"></i18n-html>
        </div>
        <div class="accept">
            <button disabled="{{!supported}}" @click="accept()">
                <i18n-label id="welcome.acceptTerms"></i18n-label>
            </button>
        </div>
        <div></div>
    `})],ze);$("check-or-x",{attr:["checked"],style:I`
        :host {
            display: inline-flex;
            width: 1em;
            height: 1em;
            text-align: center;
            justify-content: center;
            align-items: center;
            font-size: 1.5em;
            font-weight: bold;
        }
        .checkmark {
            color: green;
        }
        .xmark {
            color: red;
        }
    `,template:w`
        <span *if="checkedValue" class="checkmark">&#10003;</span>
        <span *if="!checkedValue" class="xmark">&#10006;</span>
    `},class{constructor(){this.checkedValue=!1}onChange(t){t==="checked"&&(this.checkedValue=typeof this.checked=="string")}});var vt=(function(t){return t.DARK="DARK",t.LIGHT="LIGHT",t})({}),Do=(function(t){return t.IMPERIAL="IMPERIAL",t.METRIC="METRIC",t})({}),Gt=class{static boolean(t,e=1){return{getItem:()=>this._(t,e,r=>typeof r=="boolean"),reset:()=>localStorage.removeItem(t),setItem:r=>this.j(t,r,e)}}static enum(t,e,r=1){return this.list(t,[...Object.values(e)],r)}static json(t,e=1,r){return{getItem:()=>this._(t,e,r),reset:()=>localStorage.removeItem(t),setItem:n=>this.j(t,n,e)}}static list(t,e,r=1){return{getItem:()=>{const n=this._(t,r,o=>e.includes(o));return e.includes(n)?n:null},reset:()=>localStorage.removeItem(t),setItem:n=>e.includes(n)?this.j(t,n,r):localStorage.removeItem(t)}}static number(t,e=1){return{getItem:()=>this._(t,e,r=>typeof r=="number"),reset:()=>localStorage.removeItem(t),setItem:r=>this.j(t,r,e)}}static string(t,e=1){return{getItem:()=>this._(t,e,r=>typeof r=="string"),reset:()=>localStorage.removeItem(t),setItem:r=>this.j(t,r,e)}}static _(t,e,r){const n=localStorage.getItem(t);if(!n)return null;try{const o=JSON.parse(n);if(o[0]===e&&r(o[1]))return o[1]}catch(o){}return null}static j(t,e,r){try{localStorage.setItem(t,JSON.stringify([r,e]))}catch(n){localStorage.clear()}}},Fr=class{constructor(){const t=Gt.number("preferenceVersion");t.getItem()!==1&&t.setItem(1),this.distanceSystem=Gt.enum("distanceSystem",Do),this.lightDarkMode=Gt.enum("lightDarkMode",vt)}};$("color-scheme",{style:I`
            @media (prefers-color-scheme: light) {
                .light {
                    display: none;
                }
            }
            @media (prefers-color-scheme: dark) {
                .dark {
                    display: none;
                }
            }
        `,template:w`
            <button *if="isAuto" class="light toggle" @click="light()">
                <i18n-label id="colorScheme.light"></i18n-label>
            </button>
            <button *if="!isAuto" class="auto toggle" @click="auto()">
                <i18n-label id="colorScheme.auto"></i18n-label>
            </button>
            <button *if="isAuto" class="dark toggle" @click="dark()">
                <i18n-label id="colorScheme.dark"></i18n-label>
            </button>
        `},class{constructor(){this.isAuto=!0,this.Q=null,this.vt=S(Fr),this.x()}onViewInit(){this.Q=new MutationObserver(()=>{this.x()}),this.Q.observe(document.body,{attributes:!0,attributeFilter:["class"]})}onDestroy(){var t;(t=this.Q)===null||t===void 0||t.disconnect(),this.Q=null}auto(){this.vt.lightDarkMode.reset(),document.body.classList.remove("dark"),document.body.classList.remove("light"),this.x()}light(){this.vt.lightDarkMode.setItem(vt.LIGHT),document.body.classList.remove("dark"),document.body.classList.add("light"),this.x()}dark(){this.vt.lightDarkMode.setItem(vt.DARK),document.body.classList.remove("light"),document.body.classList.add("dark"),this.x()}x(){this.isAuto=!document.body.classList.contains("dark")&&!document.body.classList.contains("light")}});$("connection-operations",{style:I`
    `,template:w`
        <button
            @click="close()"
        >
            Disconnect
        </button>
    `},class{constructor(){this.d=S(Se)}close(){this.d.close()}});var qe=class{constructor(){this.V=()=>this.ie()}onInit(){document.body.addEventListener("routeChange",this.V)}onDestroy(){document.body.removeEventListener("routeChange",this.V)}toggle(){this[T].host.classList.toggle("open")}ie(){this[T].host.classList.remove("open")}};qe=B([U("flyout-menu",{style:I`
        :host {
            background: var(--menu-bg-color);
            color: var(--fg-color);
            display: none;
            left: 0;
            padding: 8px;
            position: fixed;
            top: 0;
            /* Slide with a transform for a smoother, GPU-friendly animation. */
            transform: translateX(
                calc(-1 * (var(--menu-width) + var(--menu-handle-size)))
            );
            transition: transform 0.3s cubic-bezier(0.77, 0.2, 0.05, 1);
            width: calc(var(--menu-width) + var(--menu-handle-size));
            border-right: var(--menu-border);
            border-bottom: var(--menu-border);
            border-bottom-right-radius: 10px;
            box-sizing: border-box;
        }

        :host.open {
            transform: translateX(0);
        }

        .toggle {
            background: var(--menu-bg-color);
            border-bottom: var(--menu-border);
            border-right: var(--menu-border);
            border-bottom-right-radius: 10px;
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            gap: 5.5px;
            height: var(--menu-handle-size);
            left: 100%;
            padding: 12px 8px;
            position: absolute;
            top: 0;
            width: var(--menu-handle-size);
        }

        /* Hamburger bars that morph into an X while the drawer is open. */
        .bar {
            background: var(--fg-color);
            border-radius: 3px;
            height: 100%;
            transition: all 0.2s ease-in-out;
        }

        :host.open .bar-top {
            transform: translateY(10.3px) rotate(135deg);
        }

        :host.open .bar-mid {
            transform: scale(0);
        }

        :host.open .bar-bot {
            transform: translateY(-10.3px) rotate(-135deg);
        }

        @media (max-width: 600px) {
            :host {
                display: block;
            }
        }
    `,template:w`
        <a href="#" class="toggle" @click.stop.prevent="toggle()">
            <span class="bar bar-top"></span>
            <span class="bar bar-mid"></span>
            <span class="bar bar-bot"></span>
        </a>
        <menu-items class="menu"></menu-items>
    `})],qe);var Ft={"about.buildInformation":"Build information:","about.html":w`
        <p>
            Revvia is an open-source, web-based app for programming Votol
            controllers. Built as a Progressive Web App (PWA), it can used with
            or without installing as a standalone app. Once loaded, it works
            offline as well.
        </p>
        <p>
            Have a suggestion, bug report, or other way that this software can
            be better? Go to the project page on
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a> and
            create an issue. You can also contact the author directly
            <a href="mailto:fidian@rumkin.com">through email</a>.
        </p>
    `,"about.title":"About","app.title":"Revvia","connect.bluetoothConnect":"Connect to Bluetooth Serial Port","connect.bluetoothDescriptionHtml":w`
        <ul>
            <li>
                Requires the Bluetooth adapter, which can come in a black or a
                white case.
            </li>
            <li>
                Should work with EM50-4, EM80GTSP (with CAN), EM100SP,
                EM150-2SP, EM200-2SP, EM260SP, SV120 (with CAN).
            </li>
        </ul>
    `,"connect.bluetoothImageAlt":"Bluetooth Serial Adapter","connect.bluetoothState.CONNECTED":"Bluetooth Connected","connect.bluetoothState.CONNECTING":"Bluetooth Connecting ...","connect.bluetoothState.RECONNECTING":"Bluetooth Reconnecting ...","connect.bluetoothState.PENDING":"Bluetooth Request Pending ...","connect.bluetoothUnsupported":"Unsupported","connect.oldBlackSerialDescriptionHtml":w`
        <p>
            Unsupported controllers because they require the older serial
            adapter that's coated in black tape. Support for this cable could be
            added in the future, or it might work right now as-is. This cable
            should support CAN.
        </p>
        <ul>
            <li>
                EM50 (EM50S), EM100 (EM100S), EM100-4P, EM150 (EM150SP), EM200
                (EM200SP).
            </li>
        </ul>
    `,"connect.oldBlackSerialImageAlt":"USB to Serial Adapter (Black)","connect.oldBlueSerialDescriptionHtml":w`
        <p>
            Unsupported controllers that use the blue USB to serial adapter,
            which does not support CAN bus. These could also be added in the
            future.
        </p>
        <ul>
            <li>
                EM25P, EM30SP, EM50SP LIN, EM50-4 (without CAN), EM50-6,
                EM80GTSP (without CAN), SV120 (without CAN).
            </li>
        </ul>
    `,"connect.oldBlueSerialImageAlt":"USB to Serial Adapter (Blue)","connect.selectConnection":"Select the type of connection you want to use:","connect.serialConnect":"Connect to Serial Port","connect.serialConnectTry":"Try to Connect to Serial Port","connect.serialDescriptionHtml":w`
        <ul>
            <li>
                Requires the USB to CAN adapter. It is translucent blue with a
                band of black electrical tape.
            </li>
            <li>Confirmed with EM200-2SP.</li>
            <li>
                Should work with EM50-4, EM80GTSP (with CAN), EM100SP,
                EM150-2SP, EM260SP, SV120 (with CAN).
            </li>
        </ul>
    `,"connect.serialImageAlt":"USB to CAN Adapter","connect.serialState.CONNECTED":"Serial Connected","connect.serialState.OPEN":"Serial Open ...","connect.serialState.PENDING":"Serial Request Pending ...","connect.serialUnsupported":"Unsupported","connect.title":"Connection","colorScheme.auto":"System Colors","colorScheme.dark":"Dark Mode","colorScheme.light":"Light Mode","installPwa.action":"Install","installPwa.message":"Install to Home Screen","menu.about":"About","menu.connect":"Connection","menu.controllerTest":"Controller Test","menu.settings":"Settings","shared.permissionDenied.heading":"Denied or Unavailable","shared.permissionDenied.message":"Because the necessary permission was denied or the hardware is unavailable, the button in the menu will be removed.","shared.permissionError.heading":"Error","shared.permissionError.message":"There was an error obtaining the necessary permission or information. Perhaps the device is already in use. This may be temporary.","shared.permissionPrompt.goBack":"Not Right Now","shared.permissionPrompt.grantPermission":"Grant Permission","shared.permissionPrompt.heading":"Permission Required","shared.prettyInput.close":"Close Help","settings.colorScheme":"Toggle between light and dark mode. The system's color scheme is detected and used as the default, but can be overridden here.","settings.title":"Settings","service.wakeLock.released":"Letting Screen Turn Off","service.wakeLock.obtained":"Keeping Screen On","updatePwa.message":"Update Available!","updatePwa.reload":"Reload Now","updatePwa.skip":"Next Launch","welcome.acceptTerms":"I Agree To These Terms","welcome.browserSupported":"Revvia supports this browser.","welcome.browserUnsupported":"Revvia is not supported on this browser.","welcome.overviewHtml":w`
        <p>
            This is a web-based Votol controller programmer. It's not sponsored
            nor endorsed by Votol. It's able to program Votol ES200-2SP and
            other CAN bus controllers. Built as a Progressive Web App (PWA), it
            can be installed on your computer or mobile device.
        </p>

        <p>
            To use this, you must have Web Serial API or Web Bluetooth API
            support in your browser. Chrome, Edge, and Chromium-based browsers
            are required. You will also need an adapter cable or a Bluetooth
            adapter for communication to the controller.
        </p>
    `,"welcome.pleaseHelpHtml":w`
        <p>
            Please send your bug reports, feature suggestions, and improvements
            to the
            <a href="https://github.com/Revvia/revvia.github.io/"
                >GitHub page</a
            >
            or by contacting
            <a href="mailto:fidian@rumkin.com">the author directly</a>.
        </p>
    `,"welcome.supportsBluetooth":"Browser has Bluetooth support.","welcome.supportsSerial":"Browser has serial support.","welcome.termsOfUseHtml":w`
        <p>
            By using this software, the individual or entity ("the user") agrees
            to the following terms:
        </p>
        <ul>
            <li>
                <b>RISK:</b> This software is provided "as is", without
                warranties of any kind. The author and contributors are not
                liable for any damages or losses. Use of the software is at the
                user's own risk.
            </li>
            <li>
                <b>LEGALITY:</b> This software must only be used for lawful and
                ethical purposes. It may not be used in any jurisdiction where
                such use is unlawful or imposes obligations on the author or
                contributors.
            </li>
            <li>
                <b>SCOPE:</b> If used on behalf of an organization, company, or
                other legal entity, the user affirms that they have the
                authority to bind that entity to these terms, which shall then
                apply to both the individual user and the entity.
            </li>
        </ul>
        <p>
            Please also consider performing an unprompted act of kindness for
            someone else, without expecting anything in return. Together, we can
            make the world a kinder place.
        </p>
    `,"welcome.title":"Revvia"},Ke={"":Ft,en:Ft,"en-US":Ft},yt=class{constructor(){this.Vt=Ke.enUS}get(t){return this.Vt[t]||t}set(t){for(const e of[t,t.split("-")[0],""]){const r=Ke[e];if(r){this.Vt=r;const n=document.getElementsByTagName("html")[0];n&&n.setAttribute("lang",t);const o=document.getElementsByTagName("title")[0];o&&(o.textContent=this.get("app.title"));return}}}update(t){for(const e of Object.keys(t))t[e]=this.get(e)}},Mo=()=>{const t=S(yt);En("#i18n-alt",(e,r,n)=>{_(r,"alt",t.get(n))})},Ye=class{constructor(){this.U=S(yt),this.id=""}onViewInit(){const e=this[T].root;e&&(e.innerHTML=this.U.get(this.id))}};Ye=B([U("i18n-html",{attr:["id"],template:""})],Ye);var Je=class{constructor(){this.U=S(yt),this.id="",this.ws=" ",this.value=""}onInit(){typeof this.ws!="string"&&(this.ws=" ")}onChange(){this.value=this.U.get(this.id)}};Je=B([U("i18n-label",{attr:["id","ws"],template:w`{{ws}}{{value}}{{ws}}`})],Je);$("menu-item",{attr:["href","id"],prop:["active"],style:I`
            :host {
                box-sizing: border-box;
                display: block;
                padding: 0.25em;
                user-select: none;
            }

            a {
                border-radius: 0.5em;
                display: block;
                font-size: 1.2em;
                padding: 0.25em 0.5em;
            }

            a:hover {
                background-color: var(--hover-background-color);
            }

            .active {
                background-color: var(--active-background-color);
            }
        `,template:w`<a href="{{href}}" class="{{classList}}"
            ><i18n-label id="{{id}}"></i18n-label
        ></a>`},class{constructor(){this.active=!1,this.classList=""}onChange(t){t==="active"&&(this.classList=this.active?"active":"")}});$("menu-items",{style:I`
        :host {
            background-color: var(--menu-bg-color);
        }
    `,template:w`
        <menu-item *for="item of items"
            id="{{item.id}}"
            href="{{item.href}}"
            .active="item.active"
        ></menu-item>
    `},class{constructor(){this.items=[{id:"menu.connect",href:"/connect",active:!1},{id:"menu.controllerTest",href:"/controller-test",active:!1},{id:"menu.settings",href:"/settings",active:!1},{id:"menu.about",href:"/about",active:!1}],this.V=t=>this.x(t.detail)}onInit(){document.body.addEventListener("routeChange",this.V)}onDestroy(){document.body.removeEventListener("routeChange",this.V)}x(t){this.items=this.items.map(e=>X(X({},e),{},{active:e.href===t}))}});$("page-title",{attr:["id"],style:I`
        h2 {
            margin-top: 0;
        }
    `,template:w`
        <h2>{{title}}</h2>
    `},class{constructor(){this.U=S(yt),this.id="",this.title=""}onChange(t){t==="id"&&(this.title=this.U.get(this.id))}});var Wr=class{constructor(){this.tt=null}listenForEvents(){window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),this.tt=t,this.yt()})}triggerSavedEvent(){this.tt&&(this.tt.prompt(),this.tt=null)}yt(){document.body.appendChild(document.createElement("install-pwa"))}},Xe=class{constructor(){this.se=S(Wr)}logoLoaded(){setTimeout(()=>this.B("show"),400)}install(){this.se.triggerSavedEvent(),this.B("hide")}B(e){this.drawer&&this.drawer[e]()}};Xe=B([U("install-pwa",{style:I`
        .load-svg-wrapper {
            padding: 0 3%;
            width: 5em;
            background-color: var(--bg-color);
        }

        .install-text {
            padding: 0 0.3em;
        }

        .space {
            flex-grow: 1;
        }

        @media (max-width: 60em) {
            .load-svg-wrapper {
                width: 4em;
            }
        }

        @media (max-width: 30em) {
            .load-svg-wrapper {
                width: 16%;
            }
        }

        @media (max-width: 20em) {
            .load-svg-wrapper {
                width: 25%;
            }
        }

        @media (max-width: 10em) {
            .load-svg-wrapper {
                width: 50%;
            }
        }
    `,template:w`
        <bottom-drawer #ref="drawer">
            <div class="load-svg-wrapper">
                <load-svg
                    href="/toolbox.svg"
                    @loadsvg.stop.prevent="logoLoaded()"
                ></load-svg>
            </div>
            <div class="install-text">
                <i18n-label id="installPwa.message"></i18n-label>
            </div>
            <div class="space"></div>
            <div class="install-button">
                <styled-link @click.stop.prevent="install()"
                    ><i18n-label id="installPwa.action"></i18n-label
                ></styled-link>
            </div>
        </bottom-drawer>
    `})],Xe);var $o="modulepreload",_o=function(t){return"/"+t},jo={},Wt={},Vo=function(e){return e.pathname.endsWith(".css")},Uo=function(e,r,n){if(r in e)return e[r];const o=n();if(!o){e[r]=void 0;return}const i=o.then(()=>{e[r]=void 0},s=>{throw delete e[r],s});return e[r]=i,i},Bo=function(e,r,n){let o=Promise.resolve();if(r&&r.length>0){let c=function(m){return Promise.all(m.map(b=>Promise.resolve(b).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))},d=function(m){return import.meta.resolve?new URL(import.meta.resolve(m)):new URL(m,import.meta.url)},s;const a=document.querySelector("meta[property=csp-nonce]"),l=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));o=c(r.map(m=>{m=_o(m,n);const b=d(m),u=Vo(b);return Uo(jo,b.href,()=>{if(s===void 0){s={all:new Set,styles:new Set};const y=document.getElementsByTagName("link");for(let k=y.length-1;k>=0;k--){const C=y[k];s.all.add(C.href),C.rel==="stylesheet"&&s.styles.add(C.href)}}const h=u?s.styles:s.all,f=u?Wt[b.href]:void 0;if(!f&&h.has(b.href))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":$o,u||(p.as="script"),p.crossOrigin="",p.href=b.href,l&&p.setAttribute("nonce",l),f&&delete Wt[b.href],f!=null&&f.isConnected?f.replaceWith(p):document.head.appendChild(p),u)return new Promise((y,k)=>{const C=L=>{p.removeEventListener("load",C),p.removeEventListener("error",C),L.type==="error"?(Wt[b.href]=p,k(new Error(`Unable to preload CSS for ${b}`))):y(L)};p.addEventListener("load",C),p.addEventListener("error",C)})})}).filter(m=>m!==void 0))}function i(s){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=s,window.dispatchEvent(a),!a.defaultPrevented)throw s}return o.then(s=>{for(const a of s||[])a.status==="rejected"&&i(a.reason);return e().catch(i)})},Ze=!1,Ho=!1;function Go(t={}){const{immediate:e=!1,onNeedReload:r,onNeedRefresh:n,onOfflineReady:o,onRegistered:i,onRegisteredSW:s,onRegisterError:a}=t;let l,c,d;const m=(function(){var h=g(function*(f=!0){yield c,Ze||d==null||d()});return function(){return h.apply(this,arguments)}})();function b(){return u.apply(this,arguments)}function u(){return u=g(function*(){if("serviceWorker"in navigator){if(l=yield Bo(g(function*(){const{Workbox:h}=yield import("./workbox-window.prod.es5-UqFm1oTM.js");return{Workbox:h}}),[]).then(({Workbox:h})=>new h("/sw.js",{scope:"/",type:"classic"})).catch(h=>{a==null||a(h)}),!l)return;if(d=()=>{l==null||l.messageSkipWaiting()},!Ho)if(Ze)l.addEventListener("activated",h=>{(h.isUpdate||h.isExternal)&&(r?r():window.location.reload())}),l.addEventListener("installed",h=>{h.isUpdate||o==null||o()});else{let h=!1;const f=()=>{h=!0,l==null||l.addEventListener("controlling",p=>{p.isUpdate&&(r?r():window.location.reload())}),n==null||n()};l.addEventListener("installed",p=>{typeof p.isUpdate=="undefined"?typeof p.isExternal!="undefined"&&p.isExternal?f():!h&&(o==null||o()):p.isUpdate||o==null||o()}),l.addEventListener("waiting",f)}l.register({immediate:e}).then(h=>{s?s("/sw.js",h):i==null||i(h)}).catch(h=>{a==null||a(h)})}}),u.apply(this,arguments)}return c=b(),m}var Fo=36e5,Wo=9e5;function zo(t,e={}){var r,n,o;const i=(r=e.intervalMs)!==null&&r!==void 0?r:Fo,s=(n=e.minimumGapMs)!==null&&n!==void 0?n:Wo,a=(o=e.document)!==null&&o!==void 0?o:document;let l=Date.now();const c=()=>{const b=typeof navigator!="undefined"&&navigator.onLine===!1;t.installing||b||(l=Date.now(),t.update().catch(()=>{}))},d=()=>{a.visibilityState==="visible"&&Date.now()-l>=s&&c()},m=setInterval(c,i);return a.addEventListener("visibilitychange",d),()=>{clearInterval(m),a.removeEventListener("visibilitychange",d)}}var zr=class{constructor(){this.gt=null}listenForEvents(){window.location.hostname==="localhost"||window.location.protocol==="http:"||(this.gt=Go({onNeedRefresh:()=>{this.yt()},onRegisteredSW:(t,e)=>{e&&zo(e)}}))}performUpdate(){this.gt&&this.gt()}yt(){document.body.appendChild(document.createElement("update-pwa"))}},Qe=class{constructor(){this.ae=S(zr)}onViewInit(){this.drawer&&this.drawer.show()}reload(){this.ae.performUpdate(),this.B("hide")}skip(){this.B("hide")}B(e){this.drawer&&this.drawer[e]()}};Qe=B([U("update-pwa",{style:I`
        .update-text {
            display: flex;
            justify-content: center;
            padding: 0 0.3em;
        }

        .space {
            min-width: 2em;
            flex-grow: 1;
        }

        .buttons {
            display: flex;
            justify-content: space-between;
        }

        .button {
            text-align: center;
        }

        .drawer {
            width: 100%;
            flex-direction: column;
            align-items: center;
            justify-content: center;
        }
    `,template:w`
        <bottom-drawer #ref="drawer">
            <div class="drawer">
                <div class="update-text">
                    <i18n-label id="updatePwa.message"></i18n-label>
                </div>
                <div class="buttons">
                    <div class="button">
                        <styled-link @click.stop.prevent="reload()"
                            ><i18n-label id="updatePwa.reload"></i18n-label
                        ></styled-link>
                    </div>
                    <div class="space"></div>
                    <div class="button">
                        <styled-link @click.stop.prevent="skip()"
                            ><i18n-label id="updatePwa.skip"></i18n-label
                        ></styled-link>
                    </div>
                </div>
            </div>
        </bottom-drawer>
    `})],Qe);var tr=Promise.resolve(),er=class{constructor(){this.et=()=>{}}onInit(){const e=this.H();e.show=()=>this.Z(),e.hide=()=>this.Ut()}onDestroy(){this.L&&clearTimeout(this.L),this.et&&this.et()}Ut(){this.L&&clearTimeout(this.L),this.H().style.bottom=`-${this.Bt()}px`,this.L=setTimeout(()=>this.le(),2e3)}Z(){tr=tr.then(()=>new Promise(e=>{this.et=e;const r=this.H().style;r.top="auto",r.bottom=`-${this.Bt()}px`,this.L=setTimeout(()=>{r.bottom="0",this.L=setTimeout(()=>{this.Ut()},15e3)},400)}))}le(){this.et(),this.H().remove()}H(){return this[T].host}Bt(){const e=this.H().getBoundingClientRect();return Math.ceil(e.height+1)}};er=B([U("bottom-drawer",{style:I`
        :host {
            top: 200vh;
            position: fixed;
            display: flex;
            transition: bottom 0.5s ease-in-out 0s;
            z-index: 10;
            left: 50%;
            transform: translate(-50%);
        }

        .tab {
            border-top-left-radius: var(--radius-l);
            border-top-right-radius: var(--radius-l);
            /* Each side is separate. Overriding one side of a shorthand that
               uses var() loses the other sides when Fudgel scopes the CSS. */
            border-top: 1px solid var(--border);
            border-left: 1px solid var(--border);
            border-right: 1px solid var(--border);
            padding-top: var(--space-3);
            padding-left: var(--space-4);
            padding-right: var(--space-4);
            padding-bottom: calc(var(--space-3) + env(safe-area-inset-bottom));
            background-color: var(--surface);
            box-shadow: 0 -4px 24px rgba(0, 0, 0, 0.25);
            display: flex;
            align-items: center;
            gap: var(--space-3);
            min-width: min(22rem, 92vw);
            box-sizing: border-box;
        }
    `,template:w`
        <div class="tab">
            <slot></slot>
        </div>
    `,useShadow:!0})],er);var rr=class{onViewInit(){this.wt(),this.ce()}onDestroy(){this.St&&this.St.disconnect(),this.Et&&this.Et.disconnect()}wt(){const e=this.wrapper,r=this.content;let n=1,o=16;const i=()=>r.style.fontSize=`${n}px`,s=e.clientWidth,a=e.clientHeight;i();const l=r.clientHeight;if(n=o,i(),r.clientHeight!==l){for(;r.clientHeight<=a;)n+=o,i();for(;o>=.1;)r.clientHeight>a||r.clientWidth>s?n-=o:(o-=o/2,n+=o),i();(r.clientHeight>a||r.clientWidth>s)&&(n-=o,i())}}ce(){this.St=new ResizeObserver(()=>this.wt()),this.St.observe(this.wrapper),this.Et=new MutationObserver(()=>this.wt()),this.Et.observe(this.slot,{attributes:!0,childList:!0,characterData:!0,subtree:!0})}};rr=B([U("grow-to-fit-font-size",{style:I`
        :host {
            box-sizing: border-box;
            height: 100%;
            width: 100%;
        }

        .wrapper {
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
        }
    `,template:w`
        <div class="wrapper" #ref="wrapper">
            <div #ref="content"><slot #ref="slot"></slot></div>
        </div>
    `,useShadow:!0})],rr);$("styled-link",{attr:["href","target"],style:I`
            :host {
                display: inline;
            }

            a {
                color: var(--link-color);
                text-decoration: none;
            }
        `,template:w`
            {{ws}}<a href="{{href}}" target="{{target}}"><slot></slot></a
            >{{ws}}
        `,useShadow:!0},class{constructor(){this.href="#",this.target="",this.ws=" "}});var qo=()=>{Mo();const t=S(Fr).lightDarkMode.getItem();t===vt.DARK?document.body.classList.add("dark"):t===vt.LIGHT&&document.body.classList.add("light"),setTimeout(()=>{document.body.classList.add("transition")}),S(yt).set(navigator.language||""),S(Wr).listenForEvents(),S(zr).listenForEvents()};Rn("app-router");var qr="redirect",zt=sessionStorage.getItem(qr);sessionStorage.removeItem(qr);zt&&zt!==location.href&&history.pushState(null,null,zt);var nr=()=>{qo(),document.body.append(document.createElement("app-root"))},qt="eruda";if(window.location.toString().indexOf(qt)>=0||localStorage.getItem(qt)){try{sessionStorage.setItem(qt,"1")}catch(e){sessionStorage.clear()}const t=document.createElement("script");t.src="//cdn.jsdelivr.net/npm/eruda",t.onload=()=>{window.eruda.init(),nr()},document.body.append(t)}else nr();
