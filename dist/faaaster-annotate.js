(()=>{var rt,F,Wn,Oi,fe,Fn,Bn,Vn,Vt,Ze,Fe,$n,Yt,$t,Xt,Ui,tt={},nt=[],Fi=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,it=Array.isArray;function ae(e,t){for(var n in t)e[n]=t[n];return e}function jt(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Ni(e,t,n){var o,i,r,s={};for(r in t)r=="key"?o=t[r]:r=="ref"?i=t[r]:s[r]=t[r];if(arguments.length>2&&(s.children=arguments.length>3?rt.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(r in e.defaultProps)s[r]===void 0&&(s[r]=e.defaultProps[r]);return Qe(e,s,o,i,null)}function Qe(e,t,n,o,i){var r={type:e,props:t,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i==null?++Wn:i,__i:-1,__u:0};return i==null&&F.vnode!=null&&F.vnode(r),r}function ne(e){return e.children}function et(e,t){this.props=e,this.context=t}function ke(e,t){if(t==null)return e.__?ke(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?ke(e):null}function Hi(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,o=[],i=[],r=ae({},t);r.__v=t.__v+1,F.vnode&&F.vnode(r),Kt(e.__P,r,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,o,n==null?ke(t):n,!!(32&t.__u),i),r.__v=t.__v,r.__.__k[r.__i]=r,jn(o,r,i),t.__e=t.__=null,r.__e!=n&&Xn(r)}}function Xn(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Xn(e)}function Nn(e){(!e.__d&&(e.__d=!0)&&fe.push(e)&&!ot.__r++||Fn!=F.debounceRendering)&&((Fn=F.debounceRendering)||Bn)(ot)}function ot(){try{for(var e,t=1;fe.length;)fe.length>t&&fe.sort(Vn),e=fe.shift(),t=fe.length,Hi(e)}finally{fe.length=ot.__r=0}}function qn(e,t,n,o,i,r,s,l,f,c,d){var u,m,g,_,w,S,x,C=o&&o.__k||nt,b=t.length;for(f=zi(n,t,C,f,b),u=0;u<b;u++)(g=n.__k[u])!=null&&(m=g.__i!=-1&&C[g.__i]||tt,g.__i=u,S=Kt(e,g,m,i,r,s,l,f,c,d),_=g.__e,g.ref&&m.ref!=g.ref&&(m.ref&&Gt(m.ref,null,g),d.push(g.ref,g.__c||_,g)),w==null&&_!=null&&(w=_),(x=!!(4&g.__u))||m.__k===g.__k?(f=Yn(g,f,e,x),x&&m.__e&&(m.__e=null)):typeof g.type=="function"&&S!==void 0?f=S:_&&(f=_.nextSibling),g.__u&=-7);return n.__e=w,f}function zi(e,t,n,o,i){var r,s,l,f,c,d=n.length,u=d,m=0;for(e.__k=new Array(i),r=0;r<i;r++)(s=t[r])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[r]=Qe(null,s,null,null,null):it(s)?s=e.__k[r]=Qe(ne,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[r]=Qe(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[r]=s,f=r+m,s.__=e,s.__b=e.__b+1,l=null,(c=s.__i=Wi(s,n,f,u))!=-1&&(u--,(l=n[c])&&(l.__u|=2)),l==null||l.__v==null?(c==-1&&(i>d?m--:i<d&&m++),typeof s.type!="function"&&(s.__u|=4)):c!=f&&(c==f-1?m--:c==f+1?m++:(c>f?m--:m++,s.__u|=4))):e.__k[r]=null;if(u)for(r=0;r<d;r++)(l=n[r])!=null&&!(2&l.__u)&&(l.__e==o&&(o=ke(l)),Gn(l,l));return o}function Yn(e,t,n,o){var i,r;if(typeof e.type=="function"){for(i=e.__k,r=0;i&&r<i.length;r++)i[r]&&(i[r].__=e,t=Yn(i[r],t,n,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=ke(e)),n.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Wi(e,t,n,o){var i,r,s,l=e.key,f=e.type,c=t[n],d=c!=null&&(2&c.__u)==0;if(c===null&&l==null||d&&l==c.key&&f==c.type)return n;if(o>(d?1:0)){for(i=n-1,r=n+1;i>=0||r<t.length;)if((c=t[s=i>=0?i--:r++])!=null&&!(2&c.__u)&&l==c.key&&f==c.type)return s}return-1}function Hn(e,t,n){t[0]=="-"?e.setProperty(t,n==null?"":n):e[t]=n==null?"":typeof n!="number"||Fi.test(t)?n:n+"px"}function Je(e,t,n,o,i){var r,s;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)n&&t in n||Hn(e.style,t,"");if(n)for(t in n)o&&n[t]==o[t]||Hn(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")r=t!=(t=t.replace($n,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+r]=n,n?o?n[Fe]=o[Fe]:(n[Fe]=Yt,e.addEventListener(t,r?Xt:$t,r)):e.removeEventListener(t,r?Xt:$t,r);else{if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n==null?"":n;break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function zn(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[Ze]==null)t[Ze]=Yt++;else if(t[Ze]<n[Fe])return;return n(F.event?F.event(t):t)}}}function Kt(e,t,n,o,i,r,s,l,f,c){var d,u,m,g,_,w,S,x,C,b,I,T,A,k,O,M=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(f=!!(32&n.__u),r=[l=t.__e=n.__e]),(d=F.__b)&&d(t);e:if(typeof M=="function")try{if(x=t.props,C=M.prototype&&M.prototype.render,b=(d=M.contextType)&&o[d.__c],I=d?b?b.props.value:d.__:o,n.__c?S=(u=t.__c=n.__c).__=u.__E:(C?t.__c=u=new M(x,I):(t.__c=u=new et(x,I),u.constructor=M,u.render=Vi),b&&b.sub(u),u.state||(u.state={}),u.__n=o,m=u.__d=!0,u.__h=[],u._sb=[]),C&&u.__s==null&&(u.__s=u.state),C&&M.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=ae({},u.__s)),ae(u.__s,M.getDerivedStateFromProps(x,u.__s))),g=u.props,_=u.state,u.__v=t,m)C&&M.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),C&&u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(C&&M.getDerivedStateFromProps==null&&x!==g&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(x,I),t.__v==n.__v||!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(x,u.__s,I)===!1){t.__v!=n.__v&&(u.props=x,u.state=u.__s,u.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(D){D&&(D.__=t)}),nt.push.apply(u.__h,u._sb),u._sb=[],u.__h.length&&s.push(u);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(x,u.__s,I),C&&u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(g,_,w)})}if(u.context=I,u.props=x,u.__P=e,u.__e=!1,T=F.__r,A=0,C)u.state=u.__s,u.__d=!1,T&&T(t),d=u.render(u.props,u.state,u.context),nt.push.apply(u.__h,u._sb),u._sb=[];else do u.__d=!1,T&&T(t),d=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++A<25);u.state=u.__s,u.getChildContext!=null&&(o=ae(ae({},o),u.getChildContext())),C&&!m&&u.getSnapshotBeforeUpdate!=null&&(w=u.getSnapshotBeforeUpdate(g,_)),k=d!=null&&d.type===ne&&d.key==null?Kn(d.props.children):d,l=qn(e,it(k)?k:[k],t,n,o,i,r,s,l,f,c),u.base=t.__e,t.__u&=-161,u.__h.length&&s.push(u),S&&(u.__E=u.__=null)}catch(D){if(t.__v=null,f||r!=null)if(D.then){for(t.__u|=f?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;r[r.indexOf(l)]=null,t.__e=l}else{for(O=r.length;O--;)jt(r[O]);qt(t)}else t.__e=n.__e,t.__k=n.__k,D.then||qt(t);F.__e(D,t,n)}else r==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):l=t.__e=Bi(n.__e,t,n,o,i,r,s,f,c);return(d=F.diffed)&&d(t),128&t.__u?void 0:l}function qt(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(qt))}function jn(e,t,n){for(var o=0;o<n.length;o++)Gt(n[o],n[++o],n[++o]);F.__c&&F.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(r){r.call(i)})}catch(r){F.__e(r,i.__v)}})}function Kn(e){return typeof e!="object"||e==null||e.__b>0?e:it(e)?e.map(Kn):e.constructor!==void 0?null:ae({},e)}function Bi(e,t,n,o,i,r,s,l,f){var c,d,u,m,g,_,w,S=n.props||tt,x=t.props,C=t.type;if(C=="svg"?i="http://www.w3.org/2000/svg":C=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),r!=null){for(c=0;c<r.length;c++)if((g=r[c])&&"setAttribute"in g==!!C&&(C?g.localName==C:g.nodeType==3)){e=g,r[c]=null;break}}if(e==null){if(C==null)return document.createTextNode(x);e=document.createElementNS(i,C,x.is&&x),l&&(F.__m&&F.__m(t,r),l=!1),r=null}if(C==null)S===x||l&&e.data==x||(e.data=x);else{if(r=C=="textarea"&&x.defaultValue!=null?null:r&&rt.call(e.childNodes),!l&&r!=null)for(S={},c=0;c<e.attributes.length;c++)S[(g=e.attributes[c]).name]=g.value;for(c in S)g=S[c],c=="dangerouslySetInnerHTML"?u=g:c=="children"||c in x||c=="value"&&"defaultValue"in x||c=="checked"&&"defaultChecked"in x||Je(e,c,null,g,i);for(c in x)g=x[c],c=="children"?m=g:c=="dangerouslySetInnerHTML"?d=g:c=="value"?_=g:c=="checked"?w=g:l&&typeof g!="function"||S[c]===g||Je(e,c,g,S[c],i);if(d)l||u&&(d.__html==u.__html||d.__html==e.innerHTML)||(e.innerHTML=d.__html),t.__k=[];else if(u&&(e.innerHTML=""),qn(t.type=="template"?e.content:e,it(m)?m:[m],t,n,o,C=="foreignObject"?"http://www.w3.org/1999/xhtml":i,r,s,r?r[0]:n.__k&&ke(n,0),l,f),r!=null)for(c=r.length;c--;)jt(r[c]);l&&C!="textarea"||(c="value",C=="progress"&&_==null?e.removeAttribute("value"):_!=null&&(_!==e[c]||C=="progress"&&!_||C=="option"&&_!=S[c])&&Je(e,c,_,S[c],i),c="checked",w!=null&&w!=e[c]&&Je(e,c,w,S[c],i))}return e}function Gt(e,t,n){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(i){F.__e(i,n)}}function Gn(e,t,n){var o,i;if(F.unmount&&F.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||Gt(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(r){F.__e(r,t)}o.base=o.__P=null}if(o=e.__k)for(i=0;i<o.length;i++)o[i]&&Gn(o[i],t,n||typeof e.type!="function");n||jt(e.__e),e.__c=e.__=e.__e=void 0}function Vi(e,t,n){return this.constructor(e,n)}function Jn(e,t,n){var o,i,r,s;t==document&&(t=document.documentElement),F.__&&F.__(e,t),i=(o=typeof n=="function")?null:n&&n.__k||t.__k,r=[],s=[],Kt(t,e=(!o&&n||t).__k=Ni(ne,null,[e]),i||tt,tt,t.namespaceURI,!o&&n?[n]:i?null:t.firstChild?rt.call(t.childNodes):null,r,!o&&n?n:i?i.__e:t.firstChild,o,s),jn(r,e,s)}rt=nt.slice,F={__e:function(e,t,n,o){for(var i,r,s;t=t.__;)if((i=t.__c)&&!i.__)try{if((r=i.constructor)&&r.getDerivedStateFromError!=null&&(i.setState(r.getDerivedStateFromError(e)),s=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,o||{}),s=i.__d),s)return i.__E=i}catch(l){e=l}throw e}},Wn=0,Oi=function(e){return e!=null&&e.constructor===void 0},et.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=ae({},this.state),typeof e=="function"&&(e=e(ae({},n),this.props)),e&&ae(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),Nn(this))},et.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Nn(this))},et.prototype.render=ne,fe=[],Bn=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Vn=function(e,t){return e.__v.__b-t.__v.__b},ot.__r=0,Vt=Math.random().toString(8),Ze="__d"+Vt,Fe="__a"+Vt,$n=/(PointerCapture)$|Capture$/i,Yt=0,$t=zn(!1),Xt=zn(!0),Ui=0;var Ne,B,Jt,Zn,He=0,ao=[],V=F,Qn=V.__b,eo=V.__r,to=V.diffed,no=V.__c,oo=V.unmount,ro=V.__;function Qt(e,t){V.__h&&V.__h(B,e,He||t),He=0;var n=B.__H||(B.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function E(e){return He=1,$i(lo,e)}function $i(e,t,n){var o=Qt(Ne++,2);if(o.t=e,!o.__c&&(o.__=[n?n(t):lo(void 0,t),function(l){var f=o.__N?o.__N[0]:o.__[0],c=o.t(f,l);f!==c&&(o.__N=[c,o.__[1]],o.__c.setState({}))}],o.__c=B,!B.__f)){var i=function(l,f,c){if(!o.__c.__H)return!0;var d=o.__c.__H.__.filter(function(m){return m.__c});if(d.every(function(m){return!m.__N}))return!r||r.call(this,l,f,c);var u=o.__c.props!==l;return d.some(function(m){if(m.__N){var g=m.__[0];m.__=m.__N,m.__N=void 0,g!==m.__[0]&&(u=!0)}}),r&&r.call(this,l,f,c)||u};B.__f=!0;var r=B.shouldComponentUpdate,s=B.componentWillUpdate;B.componentWillUpdate=function(l,f,c){if(this.__e){var d=r;r=void 0,i(l,f,c),r=d}s&&s.call(this,l,f,c)},B.shouldComponentUpdate=i}return o.__N||o.__}function H(e,t){var n=Qt(Ne++,3);!V.__s&&so(n.__H,t)&&(n.__=e,n.u=t,B.__H.__h.push(n))}function W(e){return He=5,ze(function(){return{current:e}},[])}function ze(e,t){var n=Qt(Ne++,7);return so(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function Y(e,t){return He=8,ze(function(){return e},t)}function Xi(){for(var e;e=ao.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(at),t.__h.some(Zt),t.__h=[]}catch(n){t.__h=[],V.__e(n,e.__v)}}}V.__b=function(e){B=null,Qn&&Qn(e)},V.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),ro&&ro(e,t)},V.__r=function(e){eo&&eo(e),Ne=0;var t=(B=e.__c).__H;t&&(Jt===B?(t.__h=[],B.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(at),t.__h.some(Zt),t.__h=[],Ne=0)),Jt=B},V.diffed=function(e){to&&to(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(ao.push(t)!==1&&Zn===V.requestAnimationFrame||((Zn=V.requestAnimationFrame)||qi)(Xi)),t.__H.__.some(function(n){n.u&&(n.__H=n.u),n.u=void 0})),Jt=B=null},V.__c=function(e,t){t.some(function(n){try{n.__h.some(at),n.__h=n.__h.filter(function(o){return!o.__||Zt(o)})}catch(o){t.some(function(i){i.__h&&(i.__h=[])}),t=[],V.__e(o,n.__v)}}),no&&no(e,t)},V.unmount=function(e){oo&&oo(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(o){try{at(o)}catch(i){t=i}}),n.__H=void 0,t&&V.__e(t,n.__v))};var io=typeof requestAnimationFrame=="function";function qi(e){var t,n=function(){clearTimeout(o),io&&cancelAnimationFrame(t),setTimeout(e)},o=setTimeout(n,35);io&&(t=requestAnimationFrame(n))}function at(e){var t=B,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),B=t}function Zt(e){var t=B;e.__c=e.__(),B=t}function so(e,t){return!e||e.length!==t.length||t.some(function(n,o){return n!==e[o]})}function lo(e,t){return typeof t=="function"?t(e):t}var oe=typeof window!="undefined"&&window.appConfig?window.appConfig:{},$={locale:oe.locale||"en_US",lang:(oe.locale||"").toLowerCase().startsWith("fr")?"fr":"en",wpUser:oe.user||null,wpEmail:oe.email||null,forcedAnnotate:oe.annotate,disabled:oe.disabled,restBase:(oe.restBase||"/wp-json").replace(/\/$/,""),pollInterval:typeof oe.pollInterval=="number"?oe.pollInterval:15e3,agent:oe.agent||null},se=window.location.pathname.replace(/\//g,"%%"),co=(window.location.host+window.location.pathname).replace(/\//g,"-").replace(/\./g,"-"),re=[{value:"Nouveau",key:"new",color:"#f43f5e"},{value:"En cours",key:"progress",color:"#3b82f6"},{value:"\xC0 valider",key:"review",color:"#f59e0b"},{value:"Valid\xE9",key:"done",color:"#10b981"}],en="Nouveau";function ue(e){return re.find(t=>t.value===e)||re[0]}var fo="faaaster-annotate";function st(e){let t=document.cookie.split("; ").find(n=>n.startsWith(e+"="));return t?t.slice(e.length+1):void 0}function Yi(e,t,n){let o="";if(n){let i=new Date;i.setTime(i.getTime()+n*24*60*60*1e3),o="; expires="+i.toUTCString()}document.cookie=e+"="+(t||"")+o+"; path=/"}function uo(){let e=st(fo),t={};if(e)try{t=JSON.parse(e)}catch{t={}}return{username:t.username||!1,email:t.email||!1,annotateMode:t.annotateMode===!0,showIntro:t.showIntro!==!1,disabled:t.disabled===!0}}function tn(e){Yi(fo,JSON.stringify(e),30)}var de=$.restBase+"/annotate/v1";async function po(e){let t=await fetch(e,{headers:{"Content-Type":"application/json"}});if(!t.ok)throw new Error("HTTP "+t.status);return t.json()}async function nn(){let e=await po(de+"/annotations/?url="+se);return Array.isArray(e)&&e.length>0?e:(e=await po(de+"/annotations/?url="+co),Array.isArray(e)?e:[])}async function on(){let e=await fetch(de+"/annotations/?scope=site",{headers:{"Content-Type":"application/json"}});if(!e.ok)throw lt(e.status);let t=await e.json();return Array.isArray(t)?t:[]}function lt(e){let t=new Error("HTTP "+e);return t.unsupported=e===404||e===405||e===410||e===501,t}async function ho(e){let t=await fetch(de+"/annotation/?url="+se,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});if(!t.ok)throw lt(t.status);return t.json()}async function mo(e){let t=await fetch(de+"/annotation/?url="+se+"&id="+encodeURIComponent(e),{method:"DELETE"});if(!t.ok)throw lt(t.status);return t.json()}async function ct(e){let t=new FormData;t.append("file",e,e.name);let n=await fetch(de+"/upload/?url="+se,{method:"POST",body:t});if(!n.ok)throw lt(n.status);return n.json()}async function go(e){let t=await fetch(de+"/proxy/?url="+se,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});if(!t.ok)throw new Error("HTTP "+t.status);return t.json()}async function yo(e,t){try{await fetch(de+"/users/",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:e,email:t})})}catch{}}function ji(){return window.crypto&&crypto.randomUUID?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,e=>{let t=Math.random()*16|0;return(e==="x"?t:t&3|8).toString(16)})}function wo(e,t,n,o){let i=new Date().toISOString(),r={type:"TextualBody",purpose:n,value:e,creator:{id:t.email||t.name,name:t.name},created:i,modified:i};return o&&o.length&&(r.attachments=o),r}function Ki(e){let t=n=>Math.max(0,n).toFixed(4);if(e.frag){let{x:n,y:o,w:i,h:r}=e.frag;return`xywh=percent:${t(n)},${t(o)},${t(i)},${t(r)}`}return`xywh=percent:${t(e.relX)},${t(e.relY)},0,0`}function xo({text:e,creator:t,anchor:n,attachments:o,context:i,shape:r}){let l={kind:n.kind||"pin",fixed:n.fixed,viewport:{w:window.innerWidth,h:window.innerHeight},ua:navigator.userAgent};return i&&(l.context=i),r&&(l.shape=r),{"@context":"http://www.w3.org/ns/anno.jsonld",type:"Annotation",id:"#"+ji(),body:[wo(e,t,"commenting",o),{type:"TextualBody",purpose:"tagging",value:en}],target:{source:window.location.href,selector:[{type:"CssSelector",value:n.selector},{type:"FragmentSelector",conformsTo:"http://www.w3.org/TR/media-frags/",value:Ki(n)},...n.text?[{type:"TextQuoteSelector",exact:n.text}]:[]]},meta:l}}function bo(e,t,n,o){let i=e.body.slice(),r=i.findIndex(l=>l.purpose==="tagging"),s=wo(t,n,"commenting",o);return r===-1?i.push(s):i.splice(r,0,s),{...e,body:Eo(i)}}function _o(e,t){let n=!1,o=e.body.map(i=>i.purpose==="tagging"&&!n?(n=!0,{...i,value:t,modified:new Date().toISOString()}):i);return n||o.push({type:"TextualBody",purpose:"tagging",value:t}),{...e,body:Eo(o)}}function vo(e,t){return{...e,meta:{...e.meta||{},screenshot:t}}}function pe(e){let t=e.creator||{};return(t.id||t.name||"?")+"|"+(e.created||"")}function ko(e,t,n){return{...e,body:e.body.map(o=>o.purpose==="commenting"&&pe(o)===t?{...o,value:n,modified:new Date().toISOString()}:o)}}function So(e,t){return{...e,body:e.body.filter(n=>!(n.purpose==="commenting"&&pe(n)===t))}}function Co(e,t){return!t||!e.creator?!1:e.creator.id===t.email||!e.creator.id&&e.creator.name===t.name}function Eo(e){return e.length&&e[0].purpose==="commenting"&&(e=e.slice(),e[0]={...e[0],modified:new Date().toISOString()}),e}function ut(e){return(e.body||[]).filter(t=>t.purpose==="commenting")}function ie(e){let t=(e.body||[]).find(n=>n.purpose==="tagging");return t?t.value:en}function To(e){let t=(e.body||[])[0];return t&&t.creator?t.creator:{name:"?"}}function dt(e){let t=(e.body||[])[0]||{};return t.modified||t.created||0}function ft(e){return((e.body||[])[0]||{}).created||0}function Se(e){let t=e.slice().sort((n,o)=>new Date(ft(n))-new Date(ft(o)));return t.forEach((n,o)=>{n.index=o+1}),t}function Io(e){return(e.body||[]).filter(t=>t.purpose==="commenting")}function Ao(e){return(e.body||[]).find(t=>t.purpose==="tagging")||null}function Gi(e,t,n,o){let i=new Map;for(let r of[...t,...n]){let s=pe(r);if(o.has(e+"::"+s))continue;let l=i.get(s);(!l||new Date(r.modified||r.created||0)>new Date(l.modified||l.created||0))&&i.set(s,r)}return Array.from(i.values()).sort((r,s)=>new Date(r.created||0)-new Date(s.created||0))}function Ji(e,t,n){let o=Ao(e),i=Ao(t);if(!o)return i;if(!i)return o;if(o.value===i.value)return i;let r=o.modified||o.created,s=i.modified||i.created;return r&&s?new Date(r)>new Date(s)?o:i:n?i:o}function Zi(e,t,n,o){let i=Gi(t.id,Io(e),Io(t),o),r=Ji(e,t,n),s={...e.meta||{},...t.meta||{},screenshot:t.meta&&t.meta.screenshot||e.meta&&e.meta.screenshot||void 0};s.screenshot||delete s.screenshot;let l=t.number!=null?t.number:e.number;return{...t,number:l,meta:s,body:r?[...i,r]:i}}function Ro(e,t,n,o,i){let r=i||new Set,s=new Map;for(let l of e)!l||!l.id||o.has(l.id)||s.set(l.id,l);for(let l of t){let f=s.get(l.id);f?s.set(l.id,Zi(f,l,n.has(l.id),r)):n.has(l.id)&&s.set(l.id,l)}return Se(Array.from(s.values()))}function Mo(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i))return e;let n=document.implementation.createHTMLDocument(),o=n.createElement("base"),i=n.createElement("a");return n.head.appendChild(o),n.body.appendChild(i),t&&(o.href=t),i.href=e,i.href}var Po=(()=>{let e=0,t=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(e+=1,`u${t()}${e}`)})();function te(e){let t=[];for(let n=0,o=e.length;n<o;n++)t.push(e[n]);return t}var Ce=null;function ht(e={}){return Ce||(e.includeStyleProperties?(Ce=e.includeStyleProperties,Ce):(Ce=te(window.getComputedStyle(document.documentElement)),Ce))}function pt(e,t){let o=(e.ownerDocument.defaultView||window).getComputedStyle(e).getPropertyValue(t);return o?parseFloat(o.replace("px","")):0}function Qi(e){let t=pt(e,"border-left-width"),n=pt(e,"border-right-width");return e.clientWidth+t+n}function ea(e){let t=pt(e,"border-top-width"),n=pt(e,"border-bottom-width");return e.clientHeight+t+n}function Do(e,t={}){let n=t.width||Qi(e),o=t.height||ea(e);return{width:n,height:o}}function We(e){return new Promise((t,n)=>{let o=new Image;o.onload=()=>{o.decode().then(()=>{requestAnimationFrame(()=>t(o))})},o.onerror=n,o.crossOrigin="anonymous",o.decoding="async",o.src=e})}async function ta(e){return Promise.resolve().then(()=>new XMLSerializer().serializeToString(e)).then(encodeURIComponent).then(t=>`data:image/svg+xml;charset=utf-8,${t}`)}async function Lo(e,t,n){let o="http://www.w3.org/2000/svg",i=document.createElementNS(o,"svg"),r=document.createElementNS(o,"foreignObject");return i.setAttribute("width",`${t}`),i.setAttribute("height",`${n}`),i.setAttribute("viewBox",`0 0 ${t} ${n}`),r.setAttribute("width","100%"),r.setAttribute("height","100%"),r.setAttribute("x","0"),r.setAttribute("y","0"),r.setAttribute("externalResourcesRequired","true"),i.appendChild(r),r.appendChild(e),ta(i)}var j=(e,t)=>{if(e instanceof t)return!0;let n=Object.getPrototypeOf(e);return n===null?!1:n.constructor.name===t.name||j(n,t)};function na(e){let t=e.getPropertyValue("content");return`${e.cssText} content: '${t.replace(/'|"/g,"")}';`}function oa(e,t){return ht(t).map(n=>{let o=e.getPropertyValue(n),i=e.getPropertyPriority(n);return`${n}: ${o}${i?" !important":""};`}).join(" ")}function ra(e,t,n,o){let i=`.${e}:${t}`,r=n.cssText?na(n):oa(n,o);return document.createTextNode(`${i}{${r}}`)}function Oo(e,t,n,o){let i=window.getComputedStyle(e,n),r=i.getPropertyValue("content");if(r===""||r==="none")return;let s=Po();try{t.className=`${t.className} ${s}`}catch{return}let l=document.createElement("style");l.appendChild(ra(s,n,i,o)),t.appendChild(l)}function Uo(e,t,n){Oo(e,t,":before",n),Oo(e,t,":after",n)}var Fo="application/font-woff",No="image/jpeg",ia={woff:Fo,woff2:Fo,ttf:"application/font-truetype",eot:"application/vnd.ms-fontobject",png:"image/png",jpg:No,jpeg:No,gif:"image/gif",tiff:"image/tiff",svg:"image/svg+xml",webp:"image/webp"};function aa(e){let t=/\.([^./]*?)$/g.exec(e);return t?t[1]:""}function Ee(e){let t=aa(e).toLowerCase();return ia[t]||""}function sa(e){return e.split(/,/)[1]}function Be(e){return e.search(/^(data:)/)!==-1}function an(e,t){return`data:${t};base64,${e}`}async function sn(e,t,n){let o=await fetch(e,t);if(o.status===404)throw new Error(`Resource "${o.url}" not found`);let i=await o.blob();return new Promise((r,s)=>{let l=new FileReader;l.onerror=s,l.onloadend=()=>{try{r(n({res:o,result:l.result}))}catch(f){s(f)}},l.readAsDataURL(i)})}var rn={};function la(e,t,n){let o=e.replace(/\?.*/,"");return n&&(o=e),/ttf|otf|eot|woff2?/i.test(o)&&(o=o.replace(/.*\//,"")),t?`[${t}]${o}`:o}async function Te(e,t,n){let o=la(e,t,n.includeQueryParams);if(rn[o]!=null)return rn[o];n.cacheBust&&(e+=(/\?/.test(e)?"&":"?")+new Date().getTime());let i;try{let r=await sn(e,n.fetchRequestInit,({res:s,result:l})=>(t||(t=s.headers.get("Content-Type")||""),sa(l)));i=an(r,t)}catch(r){i=n.imagePlaceholder||"";let s=`Failed to fetch resource: ${e}`;r&&(s=typeof r=="string"?r:r.message),s&&console.warn(s)}return rn[o]=i,i}async function ca(e){let t=e.toDataURL();return t==="data:,"?e.cloneNode(!1):We(t)}async function fa(e,t){if(e.currentSrc){let r=document.createElement("canvas"),s=r.getContext("2d");r.width=e.clientWidth,r.height=e.clientHeight,s==null||s.drawImage(e,0,0,r.width,r.height);let l=r.toDataURL();return We(l)}let n=e.poster,o=Ee(n),i=await Te(n,o,t);return We(i)}async function ua(e,t){var n;try{if(!((n=e==null?void 0:e.contentDocument)===null||n===void 0)&&n.body)return await Ve(e.contentDocument.body,t,!0)}catch{}return e.cloneNode(!1)}async function da(e,t){return j(e,HTMLCanvasElement)?ca(e):j(e,HTMLVideoElement)?fa(e,t):j(e,HTMLIFrameElement)?ua(e,t):e.cloneNode(Ho(e))}var pa=e=>e.tagName!=null&&e.tagName.toUpperCase()==="SLOT",Ho=e=>e.tagName!=null&&e.tagName.toUpperCase()==="SVG";async function ha(e,t,n){var o,i;if(Ho(t))return t;let r=[];return pa(e)&&e.assignedNodes?r=te(e.assignedNodes()):j(e,HTMLIFrameElement)&&(!((o=e.contentDocument)===null||o===void 0)&&o.body)?r=te(e.contentDocument.body.childNodes):r=te(((i=e.shadowRoot)!==null&&i!==void 0?i:e).childNodes),r.length===0||j(e,HTMLVideoElement)||await r.reduce((s,l)=>s.then(()=>Ve(l,n)).then(f=>{f&&t.appendChild(f)}),Promise.resolve()),t}function ma(e,t,n){let o=t.style;if(!o)return;let i=window.getComputedStyle(e);i.cssText?(o.cssText=i.cssText,o.transformOrigin=i.transformOrigin):ht(n).forEach(r=>{let s=i.getPropertyValue(r);j(e,HTMLIFrameElement)&&r==="display"&&s==="inline"&&(s="block"),r==="d"&&t.getAttribute("d")&&(s=`path(${t.getAttribute("d")})`),o.setProperty(r,s,i.getPropertyPriority(r))})}function ga(e,t){j(e,HTMLTextAreaElement)&&(t.innerHTML=e.value),j(e,HTMLInputElement)&&t.setAttribute("value",e.value)}function ya(e,t){if(j(e,HTMLSelectElement)){let n=t,o=Array.from(n.children).find(i=>e.value===i.getAttribute("value"));o&&o.setAttribute("selected","")}}function wa(e,t,n){return j(t,Element)&&(ma(e,t,n),Uo(e,t,n),ga(e,t),ya(e,t)),t}async function xa(e,t){let n=e.querySelectorAll?e.querySelectorAll("use"):[];if(n.length===0)return e;let o={};for(let r=0;r<n.length;r++){let l=n[r].getAttribute("xlink:href");if(l){let f=e.querySelector(l),c=document.querySelector(l);!f&&c&&!o[l]&&(o[l]=await Ve(c,t,!0))}}let i=Object.values(o);if(i.length){let r="http://www.w3.org/1999/xhtml",s=document.createElementNS(r,"svg");s.setAttribute("xmlns",r),s.style.position="absolute",s.style.width="0",s.style.height="0",s.style.overflow="hidden",s.style.display="none";let l=document.createElementNS(r,"defs");s.appendChild(l);for(let f=0;f<i.length;f++)l.appendChild(i[f]);e.appendChild(s)}return e}async function Ve(e,t,n){return!n&&t.filter&&!t.filter(e)?null:Promise.resolve(e).then(o=>da(o,t)).then(o=>ha(e,o,t)).then(o=>wa(e,o,t)).then(o=>xa(o,t))}var zo=/url\((['"]?)([^'"]+?)\1\)/g,ba=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,_a=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function va(e){let t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}function ka(e){let t=[];return e.replace(zo,(n,o,i)=>(t.push(i),n)),t.filter(n=>!Be(n))}async function Sa(e,t,n,o,i){try{let r=n?Mo(t,n):t,s=Ee(t),l;if(i){let f=await i(r);l=an(f,s)}else l=await Te(r,s,o);return e.replace(va(t),`$1${l}$3`)}catch{}return e}function Ca(e,{preferredFontFormat:t}){return t?e.replace(_a,n=>{for(;;){let[o,,i]=ba.exec(n)||[];if(!i)return"";if(i===t)return`src: ${o};`}}):e}function ln(e){return e.search(zo)!==-1}async function mt(e,t,n){if(!ln(e))return e;let o=Ca(e,n);return ka(o).reduce((r,s)=>r.then(l=>Sa(l,s,t,n)),Promise.resolve(o))}async function Ie(e,t,n){var o;let i=(o=t.style)===null||o===void 0?void 0:o.getPropertyValue(e);if(i){let r=await mt(i,null,n);return t.style.setProperty(e,r,t.style.getPropertyPriority(e)),!0}return!1}async function Ea(e,t){await Ie("background",e,t)||await Ie("background-image",e,t),await Ie("mask",e,t)||await Ie("-webkit-mask",e,t)||await Ie("mask-image",e,t)||await Ie("-webkit-mask-image",e,t)}async function Ta(e,t){let n=j(e,HTMLImageElement);if(!(n&&!Be(e.src))&&!(j(e,SVGImageElement)&&!Be(e.href.baseVal)))return;let o=n?e.src:e.href.baseVal,i=await Te(o,Ee(o),t);await new Promise((r,s)=>{e.onload=r,e.onerror=t.onImageErrorHandler?(...f)=>{try{r(t.onImageErrorHandler(...f))}catch(c){s(c)}}:s;let l=e;l.decode&&(l.decode=r),l.loading==="lazy"&&(l.loading="eager"),n?(e.srcset="",e.src=i):e.href.baseVal=i})}async function Ia(e,t){let o=te(e.childNodes).map(i=>cn(i,t));await Promise.all(o).then(()=>e)}async function cn(e,t){j(e,Element)&&(await Ea(e,t),await Ta(e,t),await Ia(e,t))}function Wo(e,t){let{style:n}=e;t.backgroundColor&&(n.backgroundColor=t.backgroundColor),t.width&&(n.width=`${t.width}px`),t.height&&(n.height=`${t.height}px`);let o=t.style;return o!=null&&Object.keys(o).forEach(i=>{n[i]=o[i]}),e}var Bo={};async function Vo(e){let t=Bo[e];if(t!=null)return t;let o=await(await fetch(e)).text();return t={url:e,cssText:o},Bo[e]=t,t}async function $o(e,t){let n=e.cssText,o=/url\(["']?([^"')]+)["']?\)/g,r=(n.match(/url\([^)]+\)/g)||[]).map(async s=>{let l=s.replace(o,"$1");return l.startsWith("https://")||(l=new URL(l,e.url).href),sn(l,t.fetchRequestInit,({result:f})=>(n=n.replace(s,`url(${f})`),[s,f]))});return Promise.all(r).then(()=>n)}function Xo(e){if(e==null)return[];let t=[],n=/(\/\*[\s\S]*?\*\/)/gi,o=e.replace(n,""),i=new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})","gi");for(;;){let f=i.exec(o);if(f===null)break;t.push(f[0])}o=o.replace(i,"");let r=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,s="((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})",l=new RegExp(s,"gi");for(;;){let f=r.exec(o);if(f===null){if(f=l.exec(o),f===null)break;r.lastIndex=l.lastIndex}else l.lastIndex=r.lastIndex;t.push(f[0])}return t}async function Aa(e,t){let n=[],o=[];return e.forEach(i=>{if("cssRules"in i)try{te(i.cssRules||[]).forEach((r,s)=>{if(r.type===CSSRule.IMPORT_RULE){let l=s+1,f=r.href,c=Vo(f).then(d=>$o(d,t)).then(d=>Xo(d).forEach(u=>{try{i.insertRule(u,u.startsWith("@import")?l+=1:i.cssRules.length)}catch(m){console.error("Error inserting rule from remote css",{rule:u,error:m})}})).catch(d=>{console.error("Error loading remote css",d.toString())});o.push(c)}})}catch(r){let s=e.find(l=>l.href==null)||document.styleSheets[0];i.href!=null&&o.push(Vo(i.href).then(l=>$o(l,t)).then(l=>Xo(l).forEach(f=>{s.insertRule(f,s.cssRules.length)})).catch(l=>{console.error("Error loading remote stylesheet",l)})),console.error("Error inlining remote css file",r)}}),Promise.all(o).then(()=>(e.forEach(i=>{if("cssRules"in i)try{te(i.cssRules||[]).forEach(r=>{n.push(r)})}catch(r){console.error(`Error while reading CSS rules from ${i.href}`,r)}}),n))}function Ra(e){return e.filter(t=>t.type===CSSRule.FONT_FACE_RULE).filter(t=>ln(t.style.getPropertyValue("src")))}async function Ma(e,t){if(e.ownerDocument==null)throw new Error("Provided element is not within a Document");let n=te(e.ownerDocument.styleSheets),o=await Aa(n,t);return Ra(o)}function qo(e){return e.trim().replace(/["']/g,"")}function Pa(e){let t=new Set;function n(o){(o.style.fontFamily||getComputedStyle(o).fontFamily).split(",").forEach(r=>{t.add(qo(r))}),Array.from(o.children).forEach(r=>{r instanceof HTMLElement&&n(r)})}return n(e),t}async function Yo(e,t){let n=await Ma(e,t),o=Pa(e);return(await Promise.all(n.filter(r=>o.has(qo(r.style.fontFamily))).map(r=>{let s=r.parentStyleSheet?r.parentStyleSheet.href:null;return mt(r.cssText,s,t)}))).join(`
`)}async function jo(e,t){let n=t.fontEmbedCSS!=null?t.fontEmbedCSS:t.skipFonts?null:await Yo(e,t);if(n){let o=document.createElement("style"),i=document.createTextNode(n);o.appendChild(i),e.firstChild?e.insertBefore(o,e.firstChild):e.appendChild(o)}}async function Ko(e,t={}){let{width:n,height:o}=Do(e,t),i=await Ve(e,t,!0);return await jo(i,t),await cn(i,t),Wo(i,t),await Lo(i,n,o)}var fn="data:image/svg+xml;charset=utf-8,",$e="http://www.w3.org/1999/xhtml",Da=3,La=new Set(["HEAD","SCRIPT","STYLE","LINK"]),Oa=new Set(["IMG","IFRAME","VIDEO","CANVAS","SVG","OBJECT","EMBED","INPUT","TEXTAREA","SELECT"]),Go=/url\(\s*(["']?)([^"')]+)\1\s*\)/g;async function dn(e,t,n,{exclude:o,depth:i=0}={}){let r=e.defaultView,{body:s,documentElement:l}=e;if(!r||!s)throw new Error("The annotated page is unavailable.");let f=w=>{if(w.ownerDocument!==e)return!1;if(w.nodeType!==Node.ELEMENT_NODE)return!0;let S=w;return!(La.has(S.tagName)||S.tagName==="SOURCE"&&S.parentElement&&S.parentElement.tagName==="PICTURE"||o&&o(S))},c=Ua(l,f),d=await Promise.all(c.map(w=>i<Da?Ha(w,t,n,{exclude:o,depth:i+1}):null)),m=[s,l].map(w=>r.getComputedStyle(w).backgroundColor).find($a)||(i?void 0:"#ffffff"),g=await Ko(l,{width:t.width,height:t.height,backgroundColor:m,filter:f,fontEmbedCSS:i?await Wa(e):void 0,style:{overflow:"visible"}}),_=Na(g,{viewport:{left:r.scrollX-t.left,top:r.scrollY-t.top,width:l.clientWidth,height:l.clientHeight},scroll:{left:r.scrollX,top:r.scrollY},bodyOverflowLifted:r.getComputedStyle(l).overflow==="visible",live:l,keep:f,frames:c,pictures:d});return za(_,t,n,m)}function Ua(e,t){let n=[],o=(i,r)=>{if(!r&&!t(i)||i.nodeType!==Node.ELEMENT_NODE)return;let s=i,l=s.tagName.toUpperCase();if(l==="IFRAME"){let f=!1;try{f=!!(s.contentDocument&&s.contentDocument.body)}catch{f=!1}f&&n.push(s);return}if(!(l==="SVG"||l==="VIDEO"))for(let f of Zo(s))o(f,!1)};return o(e,!0),n}function Zo(e){return Array.from(e.tagName.toUpperCase()==="SLOT"&&"assignedNodes"in e?e.assignedNodes():(e.shadowRoot||e).childNodes)}function Qo(e,t,n){if(Oa.has(e.tagName.toUpperCase()))return;let o=e.computedStyleMap?e.computedStyleMap():null;o&&String(o.get("height"))==="auto"&&un(t,"height: auto; block-size: auto;");let i=Zo(e).filter(s=>s.nodeType===Node.ELEMENT_NODE&&n(s)),r=Array.from(t.children).filter(s=>!(s.namespaceURI===$e&&s.localName==="style"));i.length===r.length&&i.forEach((s,l)=>Qo(s,r[l],n))}function un(e,t){e.setAttribute("style",(e.getAttribute("style")||"")+"; "+t)}function Fa(e){let t=e.ownerDocument.defaultView;if(!t||!e.offsetWidth||!e.offsetHeight)return null;let n=t.getComputedStyle(e),o=f=>parseFloat(n.getPropertyValue("padding-"+f))||0,i=e.clientWidth-o("left")-o("right"),r=e.clientHeight-o("top")-o("bottom");if(i<=0||r<=0)return null;let s=e.getBoundingClientRect(),l=s.width/e.offsetWidth;return{width:i,height:r,scale:l,box:{left:s.left+t.scrollX+(e.clientLeft+o("left"))*l,top:s.top+t.scrollY+(e.clientTop+o("top"))*l,width:i*l,height:r*l}}}function Na(e,{viewport:t,scroll:n,bodyOverflowLifted:o,live:i,keep:r,frames:s,pictures:l}){let f=e.startsWith(fn)?new DOMParser().parseFromString(decodeURIComponent(e.slice(fn.length)),"image/svg+xml"):null,c=f?f.getElementsByTagNameNS($e,"html")[0]:null;if(!f||!c||f.getElementsByTagName("parsererror").length)throw new Error("The annotation screenshot could not be drawn.");Qo(i,c,r);let[d,...u]=Array.from(f.getElementsByTagNameNS($e,"body"));d&&o&&un(d,"overflow: visible;"),u.length===s.length?u.forEach((S,x)=>{let C=l[x];if(!C)return;let b=f.createElementNS($e,"img");b.setAttribute("src",C),b.setAttribute("style",S.getAttribute("style")||"");let I=s[x],T=I.ownerDocument.defaultView;T&&T.getComputedStyle(I).display==="inline"&&un(b,"display: inline;"),S.replaceWith(b)}):console.warn("[faaaster-annotate] frames could not be placed in the capture");let m=S=>{let x=f.createElementNS($e,"div");return x.setAttribute("style",S),x},g="width: "+t.width+"px; height: "+t.height+"px;",_=m(g+" display: flow-root; position: relative; left: "+-n.left+"px; top: "+-n.top+"px;"),w=m(g+" transform: translate("+t.left+"px, "+t.top+"px);");return c.replaceWith(w),_.append(c),w.append(_),fn+encodeURIComponent(new XMLSerializer().serializeToString(f))}async function Ha(e,t,n,o){let i=null;try{i=e.contentDocument}catch{i=null}let r=Fa(e);if(!i||!i.defaultView||!r||!Xa(r.box,t))return null;try{let{scrollX:s,scrollY:l}=i.defaultView;return(await dn(i,{left:s,top:l,width:r.width,height:r.height},n*r.scale,o)).toDataURL("image/png")}catch(s){return console.warn("[faaaster-annotate] a frame could not be drawn in the capture",s),null}}async function za(e,t,n,o){let i=new Image;i.decoding="async",i.src=e,await i.decode(),await new Promise(l=>requestAnimationFrame(l));let r=document.createElement("canvas");r.width=Math.max(1,Math.round(t.width*n)),r.height=Math.max(1,Math.round(t.height*n));let s=r.getContext("2d");if(!s)throw new Error("The annotation screenshot is unavailable.");return o&&(s.fillStyle=o,s.fillRect(0,0,r.width,r.height)),s.drawImage(i,0,0,r.width,r.height),r}async function Wa(e){let t=new Set;e.fonts.forEach(r=>{r.status==="loaded"&&t.add(Jo(r.family))});let n=[],o=r=>{for(let s of Array.from(r||[])){let l=s.constructor.name;l==="CSSFontFaceRule"?t.has(Jo(s.style.getPropertyValue("font-family")))&&n.push(s):l==="CSSImportRule"?o(s.styleSheet&&s.styleSheet.cssRules):"cssRules"in s&&o(s.cssRules)}};for(let r of Array.from(e.styleSheets))try{o(r.cssRules)}catch{}return(await Promise.all(n.map(r=>Ba(r.cssText,r.parentStyleSheet&&r.parentStyleSheet.href||e.baseURI)))).join(`
`)}async function Ba(e,t){let n=Array.from(e.matchAll(Go),i=>i[2]).filter(i=>!i.startsWith("data:")),o=new Map(await Promise.all(n.map(async i=>{try{return[i,await Va(new URL(i,t).href)]}catch(r){return console.warn("[faaaster-annotate] a font could not be loaded",i,r),[i,null]}})));return e.replace(Go,(i,r,s)=>{let l=o.get(s);return l?'url("'+l+'")':i})}async function Va(e){let t=await fetch(e);if(!t.ok)throw new Error(t.status+" "+t.statusText);let n=await t.blob();return new Promise((o,i)=>{let r=new FileReader;r.onload=()=>o(r.result),r.onerror=()=>i(r.error),r.readAsDataURL(n)})}function Jo(e){return e.replace(/["']/g,"").trim().toLowerCase()}function $a(e){return!!e&&e!=="transparent"&&!/,\s*0\)$/.test(e)}function Xa(e,t){return e.left<t.left+t.width&&t.left<e.left+e.width&&e.top<t.top+t.height&&t.top<e.top+e.height}var er=(e,t)=>({x:(e.x+t.x)/2,y:(e.y+t.y)/2}),Ae=e=>Math.round(e.x*100)/100+" "+Math.round(e.y*100)/100;function Re(e){if(!e.length)return"";if(e.length===1)return"M"+Ae(e[0])+"l0.01 0";if(e.length===2)return"M"+Ae(e[0])+"L"+Ae(e[1]);let t=e[0],n=e[e.length-1],o=t.x===n.x&&t.y===n.y,i=e.length-(o?1:0),r="M"+Ae(o?er(e[i-1],t):t);for(let s=o?0:1;s<i;s++){let l=o||s<i-1?er(e[s],e[(s+1)%i]):n;r+="Q"+Ae(e[s])+" "+Ae(l)}return r+(o?"Z":"")}function qa(e,t){let n=[0];for(let r=1;r<e.length;r++)n.push(n[r-1]+Math.hypot(e[r].x-e[r-1].x,e[r].y-e[r-1].y));let o=n[n.length-1];if(!o)return[];let i=1;return Array.from({length:t},(r,s)=>{let l=o*s/(t-1);for(;i<n.length-1&&n[i]<l;)i++;let f=e[i-1],c=e[i],d=(l-n[i-1])/(n[i]-n[i-1]||1);return{x:f.x+(c.x-f.x)*d,y:f.y+(c.y-f.y)*d}})}function tr(e){if(e.length<12)return null;let t=qa(e,65);if(!t.length)return null;let n=t.slice(0,-1).reduce((D,L)=>({x:D.x+L.x/64,y:D.y+L.y/64}),{x:0,y:0}),o=0,i=0,r=0;for(let D of t){let L=D.x-n.x,z=D.y-n.y;o+=L*L,i+=z*z,r+=L*z}let s=Math.atan2(2*r,o-i)/2,l=Math.cos(s),f=Math.sin(s),c=t.map(D=>({x:(D.x-n.x)*l+(D.y-n.y)*f,y:-(D.x-n.x)*f+(D.y-n.y)*l})),d=Math.min(...c.map(D=>D.x)),u=Math.max(...c.map(D=>D.x)),m=Math.min(...c.map(D=>D.y)),g=Math.max(...c.map(D=>D.y)),_=(u-d)/2,w=(g-m)/2;if(Math.min(_,w)<10||Math.max(_,w)/Math.min(_,w)>8)return null;let S=e[0],x=e[e.length-1];if(Math.hypot(S.x-x.x,S.y-x.y)>Math.min(_,w)*.75)return null;let C=(d+u)/2,b=(m+g)/2,I=0,T=0,A=0,k;for(let D of c){let L=(D.x-C)/_,z=(D.y-b)/w,J=Math.abs(Math.hypot(L,z)-1);if(J>.27)return null;I+=J*J/c.length;let Q=Math.atan2(z,L);if(k!==void 0){let K=Math.atan2(Math.sin(Q-k),Math.cos(Q-k));T+=K,A+=Math.abs(K)}k=Q}if(I>.0121||Math.abs(T)<5.4||Math.abs(T)>7.1||A>Math.abs(T)*1.15)return null;Math.max(_,w)/Math.min(_,w)<1.12&&(_=w=(_+w)/2);let O=Math.atan2((c[0].y-b)/w,(c[0].x-C)/_),M=Array.from({length:64},(D,L)=>{let z=O+Math.sign(T)*(L/64)*Math.PI*2,J=C+Math.cos(z)*_,Q=b+Math.sin(z)*w;return{x:n.x+J*l-Q*f,y:n.y+J*f+Q*l}});return M.push({...M[0]}),M}function Ya(e,t,n){let o=n.x-t.x,i=n.y-t.y,r=o*o+i*i;if(!r)return Math.hypot(e.x-t.x,e.y-t.y);let s=Math.max(0,Math.min(1,((e.x-t.x)*o+(e.y-t.y)*i)/r));return Math.hypot(e.x-(t.x+s*o),e.y-(t.y+s*i))}function pn(e,t=1){if(e.length<3)return e.slice();let n=new Uint8Array(e.length);n[0]=n[e.length-1]=1;let o=[[0,e.length-1]];for(;o.length;){let[i,r]=o.pop(),s=-1,l=t;for(let f=i+1;f<r;f++){let c=Ya(e[f],e[i],e[r]);c>l&&(l=c,s=f)}s!==-1&&(n[s]=1,o.push([i,s],[s,r]))}return e.filter((i,r)=>n[r])}function nr(e,t=0,n=0){return e.map(o=>Math.round(o.x-t)+","+Math.round(o.y-n)).join(" ")}function or(e){if(typeof e!="string")return[];let t=[];for(let n of e.trim().split(/\s+/)){let[o,i]=n.split(",").map(Number);Number.isFinite(o)&&Number.isFinite(i)&&t.push({x:o,y:i})}return t}function rr(e){let t=1/0,n=1/0,o=-1/0,i=-1/0;for(let r of e)for(let s of r)s.x<t&&(t=s.x),s.y<n&&(n=s.y),s.x>o&&(o=s.x),s.y>i&&(i=s.y);return t===1/0?null:{left:t,top:n,width:o-t,height:i-n}}var ja="faaaster-annotate-root",Ka=800,Ga=1200,ir=.7,Ja=15e3;function Za(e,t){return Promise.race([e,new Promise((n,o)=>setTimeout(()=>o(new Error("capture timeout")),t))])}function ar(e){return new Promise((t,n)=>{e.toBlob(o=>{if(o&&o.type==="image/webp")return t(o);e.toBlob(i=>i?t(i):n(new Error("encode failed")),"image/jpeg",ir)},"image/webp",ir)})}function Qa(e,t,n){let o=Math.max(9,e.canvas.width*.014);e.save(),e.beginPath(),e.arc(t,n,o+2,0,Math.PI*2),e.fillStyle="rgba(0, 0, 0, 0.28)",e.fill(),e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fillStyle="#ffffff",e.fill(),e.beginPath(),e.arc(t,n,o-Math.max(2,o*.3),0,Math.PI*2),e.fillStyle="#f43f5e",e.fill(),e.restore()}function es(e,t,n,o){e.save(),e.scale(n,n),e.translate(-t.left,-t.top),e.strokeStyle=o.color,e.lineWidth=o.width,e.lineCap="round",e.lineJoin="round";for(let i of o.strokes)e.stroke(new Path2D(Re(i)));e.restore()}function sr(e,t){return Za(dn(document,e,t,{exclude:n=>n.id===ja||n.id==="wpadminbar"}),Ja)}async function hn(e){let t=document.documentElement;if(e.kind==="region"||e.kind==="drawing"){let c=e.area,d=Math.min(2,Math.max(1,window.devicePixelRatio||1)),u=Math.min(d,Ga/Math.max(c.width,c.height,1)),m=await sr(c,u);return e.kind==="drawing"&&e.drawing&&es(m.getContext("2d"),c,u,e.drawing),{blob:await ar(m),width:m.width,height:m.height}}let n=t.clientWidth||window.innerWidth,o=t.clientHeight||window.innerHeight,i={left:window.scrollX,top:window.scrollY,width:n,height:o},r=Math.min(1,Ka/n),s=null;if(e.el&&e.el.getBoundingClientRect){let c=e.el.getBoundingClientRect();(c.width||c.height)&&(s={x:c.left+c.width*(e.relX==null?.5:e.relX),y:c.top+c.height*(e.relY==null?.5:e.relY)})}let l=await sr(i,r);return s&&Qa(l.getContext("2d"),s.x*r,s.y*r),{blob:await ar(l),width:l.width,height:l.height}}var mn="faaaster-annotate-root";function fr(e){return window.CSS&&CSS.escape?CSS.escape(e):e.replace(/([^a-zA-Z0-9_-])/g,"\\$1")}function ts(e){try{return document.querySelectorAll("#"+fr(e)).length===1}catch{return!1}}function ns(e){return!(!e||e.length>64||/\d{4,}/.test(e)||/^(ember|react|radix|aria)-/.test(e))}function os(e){let t=e.tagName.toLowerCase(),n=e.parentElement;if(!n)return t;let o=Array.from(n.children).filter(i=>i.tagName===e.tagName);return o.length===1?t:`${t}:nth-of-type(${o.indexOf(e)+1})`}function wt(e){let t=[],n=e;for(;n&&n.nodeType===Node.ELEMENT_NODE&&n!==document.documentElement;){if(n.id&&ns(n.id)&&ts(n.id))return t.unshift("#"+fr(n.id)),t.join(" > ");if(n===document.body)return t.unshift("body"),t.join(" > ");t.unshift(os(n)),n=n.parentElement}return t.unshift("html"),t.join(" > ")}function yt(e){let t=e;for(;t&&t.nodeType===Node.ELEMENT_NODE;){let n=window.getComputedStyle(t).position;if(n==="fixed"||n==="sticky")return!0;t=t.parentElement}return!1}function ur(e){return((e.innerText||e.textContent||"").trim()||e.getAttribute("aria-label")||e.getAttribute("alt")||e.getAttribute("title")||"").replace(/\s+/g," ").trim().slice(0,80)}function dr(e,t,n){let o=e.getBoundingClientRect();return{kind:"pin",selector:wt(e),relX:o.width?(t-o.left)/o.width:.5,relY:o.height?(n-o.top)/o.height:.5,fixed:yt(e),text:ur(e)}}function xe(e,t){let n=document.elementsFromPoint(e,t);for(let o of n)if(!(o.id===mn||o.closest("#"+mn))&&o!==document.documentElement)return o;return null}function lr(e,t){return e.left<=t.left+1&&e.top<=t.top+1&&e.right>=t.left+t.width-1&&e.bottom>=t.top+t.height-1}function rs(e,t){let n=(s,l)=>s>=0&&l>=0&&s<window.innerWidth&&l<window.innerHeight,o=e.left+e.width/2,i=e.top+e.height/2,r=n(o,i)?xe(o,i):null;for(!r&&t&&n(t.x,t.y)&&(r=xe(t.x,t.y));r&&r!==document.documentElement;){if(lr(r.getBoundingClientRect(),e))return r;r=r.parentElement}return document.body&&lr(document.body.getBoundingClientRect(),e)?document.body:document.documentElement}var gt=e=>Math.max(0,Math.min(1,e));function xt(e,t,n){let o=rs(e,n),i=o.getBoundingClientRect(),r={x:i.width?gt((e.left-i.left)/i.width):0,y:i.height?gt((e.top-i.top)/i.height):0,w:i.width?gt(e.width/i.width):1,h:i.height?gt(e.height/i.height):1},s=o===document.body||o===document.documentElement;return{kind:t,el:o,selector:wt(o),frag:r,fixed:yt(o),text:s?"":ur(o)}}function cr(e){let t=/percent:([\d.]+),([\d.]+)(?:,([\d.]+),([\d.]+))?/.exec(e||"");return t?{relX:parseFloat(t[1]),relY:parseFloat(t[2]),relW:t[3]?parseFloat(t[3]):0,relH:t[4]?parseFloat(t[4]):0}:null}function he(e){let t=e&&e.meta&&e.meta.kind;return t==="region"||t==="drawing"?t:"pin"}function is(e){let n=(e.target||{}).selector;return n?Array.isArray(n)?n:[n]:[]}function as(e){let t=(e||"").replace(/\s+/g," ").trim();if(!t)return null;let o=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(i){return i.parentElement&&i.parentElement.closest("#"+mn)?NodeFilter.FILTER_REJECT:(i.textContent||"").replace(/\s+/g," ").includes(t)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}).nextNode();return o?o.parentElement:null}function gn(e){let t=is(e),n=t.find(r=>r.type==="CssSelector"),o=t.find(r=>r.type==="FragmentSelector");if(n&&o){let r=cr(o.value),s=null;try{s=document.querySelector(n.value)}catch{s=null}if(s&&r)return{el:s,...r,fixed:yt(s),legacy:!1}}let i=t.find(r=>r.type==="TextQuoteSelector");if(i&&i.exact){let r=as(i.exact.trim());if(r){let s=o?cr(o.value):null;return{el:r,relX:s?s.relX:.5,relY:s?s.relY:.5,relW:s?s.relW:0,relH:s?s.relH:0,fixed:yt(r),legacy:!0}}}return null}function yn(e){if(!e.relW&&!e.relH)return null;let t=e.el.getBoundingClientRect();return!t.width&&!t.height?null:{left:t.left+t.width*e.relX,top:t.top+t.height*e.relY,width:t.width*e.relW,height:t.height*e.relH}}function wn(e){let t=e.el.getBoundingClientRect();if(!t.width&&!t.height)return null;let n=yn(e);return n?{x:n.left+n.width,y:n.top,box:n}:{x:t.left+t.width*e.relX,y:t.top+t.height*e.relY}}var ss="faaaster-annotate-root",bt=200,ls=80,cs=6,fs=4e3,us=["color","background-color","font-size","font-weight","font-family","line-height","padding","margin","border","display","width","height"],be=e=>String(e||"").replace(/\s+/g," ").trim();function _t(e,t){let n=be(e);if(n.length<=t)return n;let o=n.slice(0,t),i=o.lastIndexOf(" ");return(i>t*.6?o.slice(0,i):o)+"\u2026"}var me=e=>Math.round(e);function pr(e){return{x:me(e.left+window.scrollX),y:me(e.top+window.scrollY),w:me(e.width),h:me(e.height)}}function Xe(e){let t={};for(let[n,o]of Object.entries(e))o==null||o===""||Array.isArray(o)&&!o.length||typeof o=="object"&&!Array.isArray(o)&&!Object.keys(o).length||(t[n]=o);return t}function hr(e){let t={tag:e.tagName.toLowerCase()};e.id&&e.id.length<=80&&(t.id=e.id),t.classes=Array.from(e.classList).filter(i=>i.length<=80).slice(0,10);let n=window.getComputedStyle(e),o={};for(let i of us){let r=n.getPropertyValue(i).trim();r&&r.length<=300&&(o[i]=r)}return t.styles=o,t}function bn(e){return be(e.innerText||e.textContent)||be(e.getAttribute("aria-label"))||be(e.getAttribute("alt"))||be(e.getAttribute("title"))}function ds(e,t){return e.width>0&&e.height>0&&e.left<t.left+t.width&&t.left<e.right&&e.top<t.top+t.height&&t.top<e.bottom}function mr(e,t){let n=document.createTreeWalker(t||document.body,NodeFilter.SHOW_TEXT,{acceptNode(l){let f=l.parentElement;return!f||/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(f.tagName)||f.closest("#"+ss)?NodeFilter.FILTER_REJECT:be(l.textContent)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}),o=document.createRange(),i="",r=0,s;for(;(s=n.nextNode())&&r++<fs&&(o.selectNodeContents(s),!(!!Array.from(o.getClientRects()).some(f=>ds(f,e))&&(i+=(i?" ":"")+be(s.textContent),i.length>bt))););return o.detach(),_t(i,bt)}function ps(e,t,n){if(e===document.body||e===document.documentElement)return mr({left:t-160,top:n-60,width:320,height:120});let o=e;for(let i=0;o&&i<4&&o!==document.body;i++){let r=bn(o);if(r.length>=20||i===3&&r)return _t(r,bt);o=o.parentElement}return _t(bn(e),bt)}function xn(e,t){return t.left>=e.left-4&&t.top>=e.top-4&&t.right<=e.left+e.width+4&&t.bottom<=e.top+e.height+4}function hs(e){let t=new Set;for(let r of[.2,.5,.8])for(let s of[.2,.5,.8]){let l=e.left+e.width*r,f=e.top+e.height*s;if(l<0||f<0||l>=window.innerWidth||f>=window.innerHeight)continue;let c=xe(l,f);if(!(!c||c===document.body)){if(xn(e,c.getBoundingClientRect())){let d=c.parentElement;for(;d&&d!==document.body&&xn(e,d.getBoundingClientRect());)c=d,d=d.parentElement}t.add(c)}}let n=Array.from(t),o=r=>xn(e,r.getBoundingClientRect()),i=n.filter(r=>{let s=n.filter(l=>l!==r);return!o(r)&&s.some(l=>r.contains(l))?!1:!s.some(l=>l.contains(r)&&o(l))});return i.sort((r,s)=>r.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1),i.slice(0,cs).map(r=>Xe({selector:wt(r),tag:r.tagName.toLowerCase(),classes:Array.from(r.classList).filter(s=>s.length<=80).slice(0,5),text:_t(bn(r),ls)}))}function gr(){return{scroll:{x:me(window.scrollX),y:me(window.scrollY)},dpr:window.devicePixelRatio||1}}function _n(e,t,n){let o=hr(e);return Xe({v:1,...o,styles:Xe(o.styles),nearbyText:ps(e,t,n),rect:pr(e.getBoundingClientRect()),point:{x:me(t+window.scrollX),y:me(n+window.scrollY)},...gr()})}function vt(e,t){let n=hr(e);return Xe({v:1,...n,styles:Xe(n.styles),nearbyText:mr(t,e),rect:pr(t),elements:hs(t),...gr()})}var yr={fr:{annotate:"Commenter",navigate:"Naviguer",tasks:"Annotations",hidePins:"Masquer les \xE9pingles",showPins:"Afficher les \xE9pingles",quit:"D\xE9sactiver l'outil",introTitle:"Feedback visuel",introText:"Activez le mode Commenter, puis cliquez sur un \xE9l\xE9ment, encadrez une zone ou dessinez directement sur la page.",gotIt:"Compris",loginTitle:"Identifiez-vous",loginText:"Votre nom et votre email seront associ\xE9s \xE0 vos annotations.",username:"Nom",email:"Email",validate:"Valider",invalidEmail:"Veuillez saisir une adresse email valide",placeholderComment:"D\xE9crivez votre retour\u2026",placeholderReply:"R\xE9pondre\u2026",send:"Envoyer",cancel:"Annuler",delete:"Supprimer",deleteConfirm:"Supprimer cette annotation et ses r\xE9ponses ?",resolve:"Marquer comme valid\xE9",reopen:"Rouvrir",empty:"Aucune annotation sur cette page.",emptyFiltered:"Aucune annotation pour ce filtre.",all:"Toutes",reply:"r\xE9ponse",replies:"r\xE9ponses",notLocated:"Annotation non localisable sur la page",legacyText:"Texte annot\xE9",attach:"Joindre un fichier",uploading:"Envoi en cours\u2026",fileTooBig:"Fichier trop volumineux (5 Mo max)",fileType:"Type de fichier non autoris\xE9",uploadUnavailable:"L'envoi de fichiers n'est pas encore disponible sur cette instance",uploadFailed:"\xC9chec de l'envoi du fichier",removeFile:"Retirer",screenshot:"Contexte \xE0 la cr\xE9ation",copyLink:"Copier le lien",linkCopied:"Lien copi\xE9 !",details:"D\xE9tails techniques",edit:"Modifier",save:"Enregistrer",deleteComment:"Supprimer ce commentaire ?",thisPage:"Cette page",wholeSite:"Tout le site",agent:"Agent",agentBusy:"L'agent r\xE9pond",agentShow:"Montrer \xE0 l'agent :",agentShowElement:"Un \xE9l\xE9ment",agentShowRegion:"Une zone",agentPickPin:"Cliquez sur l'\xE9l\xE9ment \xE0 montrer \xE0 l'agent. \xC9chap pour annuler.",agentPickRegion:"Encadrez la zone \xE0 montrer \xE0 l'agent. \xC9chap pour annuler.",agentContextSent:"Envoy\xE9 \xE0 l'agent : il le recevra avec votre prochain message.",agentContextFailed:"L'agent n'a pas pu le recevoir. Rouvrez l'onglet Agent, puis r\xE9essayez.",agentLeaveConfirm:"L'agent est en train de r\xE9pondre. Si vous quittez la page, sa r\xE9ponse sera interrompue. Quitter quand m\xEAme ?",agentBlocked:"Ce site ne permet pas d'afficher l'agent dans la page. Ouvrez-le dans une fen\xEAtre \xE0 c\xF4t\xE9 : ce que vous lui montrez sur la page lui parviendra quand m\xEAme.",agentWindowOpenButton:"Ouvrir l'agent dans une fen\xEAtre",agentWindowFocus:"Afficher la fen\xEAtre de l'agent",agentWindowOpen:"L'agent est ouvert dans une fen\xEAtre \xE0 c\xF4t\xE9 du site.",agentWindowClosed:"La fen\xEAtre de l'agent est ferm\xE9e.",agentWindowRefused:"Votre navigateur a bloqu\xE9 la fen\xEAtre de l'agent. Autorisez les fen\xEAtres pour ce site, puis r\xE9essayez.",otherPage:"Voir sur la page",above:"au-dessus",below:"en dessous",edited:"modifi\xE9",toolPin:"\xC9pingle \u2014 cliquez sur un \xE9l\xE9ment",toolRegion:"Zone \u2014 glissez pour encadrer",toolDraw:"Dessin \u2014 tracez \xE0 main lev\xE9e",undoStroke:"Annuler le dernier trait",drawHint:"Vous pouvez continuer \xE0 dessiner. Un cercle devient une ellipse.",kindRegion:"Zone",kindDrawing:"Dessin",status:{new:"\xC0 traiter",progress:"En cours",review:"\xC0 valider",done:"Valid\xE9"},timeAgo:{now:"\xE0 l'instant",m:"min",h:"h",d:"j",w:"sem",mo:"mois"}},en:{annotate:"Comment",navigate:"Browse",tasks:"Annotations",hidePins:"Hide pins",showPins:"Show pins",quit:"Disable the tool",introTitle:"Visual feedback",introText:"Switch to Comment mode, then click an element, frame an area or draw right on the page.",gotIt:"Got it",loginTitle:"Identify yourself",loginText:"Your name and email will be attached to your annotations.",username:"Name",email:"Email",validate:"Confirm",invalidEmail:"Please enter a valid email address",placeholderComment:"Describe your feedback\u2026",placeholderReply:"Reply\u2026",send:"Send",cancel:"Cancel",delete:"Delete",deleteConfirm:"Delete this annotation and its replies?",resolve:"Mark as resolved",reopen:"Reopen",empty:"No annotations on this page yet.",emptyFiltered:"No annotations match this filter.",all:"All",reply:"reply",replies:"replies",notLocated:"Annotation could not be located on the page",legacyText:"Annotated text",attach:"Attach a file",uploading:"Uploading\u2026",fileTooBig:"File too large (5 MB max)",fileType:"File type not allowed",uploadUnavailable:"File upload is not available on this instance yet",uploadFailed:"File upload failed",removeFile:"Remove",screenshot:"Context at creation",copyLink:"Copy link",linkCopied:"Link copied!",details:"Technical details",edit:"Edit",save:"Save",deleteComment:"Delete this comment?",thisPage:"This page",wholeSite:"Whole site",agent:"Agent",agentBusy:"The agent is answering",agentShow:"Show the agent:",agentShowElement:"An element",agentShowRegion:"A zone",agentPickPin:"Click the element to show the agent. Esc to cancel.",agentPickRegion:"Frame the zone to show the agent. Esc to cancel.",agentContextSent:"Sent to the agent: it will get it with your next message.",agentContextFailed:"The agent could not receive it. Reopen the Agent tab, then try again.",agentLeaveConfirm:"The agent is answering. Leaving the page will cut its answer short. Leave anyway?",agentBlocked:"This site does not allow the agent inside the page. Open it in a window beside it: what you show it on the page still reaches it.",agentWindowOpenButton:"Open the agent in a window",agentWindowFocus:"Show the agent's window",agentWindowOpen:"The agent is open in a window beside the site.",agentWindowClosed:"The agent's window is closed.",agentWindowRefused:"Your browser blocked the agent's window. Allow windows for this site, then try again.",otherPage:"Open on page",above:"above",below:"below",edited:"edited",toolPin:"Pin \u2014 click an element",toolRegion:"Area \u2014 drag to frame",toolDraw:"Drawing \u2014 draw freehand",undoStroke:"Undo last stroke",drawHint:"You can keep drawing. A circle becomes an ellipse.",kindRegion:"Area",kindDrawing:"Drawing",status:{new:"To do",progress:"In progress",review:"To review",done:"Resolved"},timeAgo:{now:"just now",m:"min",h:"h",d:"d",w:"wk",mo:"mo"}}},h=yr[$.lang]||yr.en;function Me(e){let t=re.find(n=>n.value===e);return t?h.status[t.key]:e}var ms=0,Kl=Array.isArray;function a(e,t,n,o,i,r){t||(t={});var s,l,f=t;if("ref"in f)for(l in f={},t)l=="ref"?s=t[l]:f[l]=t[l];var c={type:e,props:f,key:n,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--ms,__i:-1,__u:0,__source:i,__self:r};if(typeof e=="function"&&(s=e.defaultProps))for(l in s)f[l]===void 0&&(f[l]=s[l]);return F.vnode&&F.vnode(c),c}var N={width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"},Pe=()=>a("svg",{...N,children:a("path",{d:"M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 8.5-8.5 8.38 8.38 0 0 1 8.5 8.5z"})}),wr=()=>a("svg",{...N,children:a("path",{d:"m4 4 7.07 17 2.51-7.39L21 11.07z"})}),xr=()=>a("svg",{...N,children:[a("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),a("circle",{cx:"12",cy:"12",r:"3"})]}),br=()=>a("svg",{...N,children:[a("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"}),a("path",{d:"M6.61 6.61A13.53 13.53 0 0 0 2 12s3.5 8 10 8a9.74 9.74 0 0 0 5.39-1.61"}),a("line",{x1:"2",y1:"2",x2:"22",y2:"22"})]}),_r=()=>a("svg",{...N,children:[a("line",{x1:"8",y1:"6",x2:"21",y2:"6"}),a("line",{x1:"8",y1:"12",x2:"21",y2:"12"}),a("line",{x1:"8",y1:"18",x2:"21",y2:"18"}),a("line",{x1:"3",y1:"6",x2:"3.01",y2:"6"}),a("line",{x1:"3",y1:"12",x2:"3.01",y2:"12"}),a("line",{x1:"3",y1:"18",x2:"3.01",y2:"18"})]}),vr=()=>a("svg",{...N,children:[a("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"}),a("line",{x1:"12",y1:"2",x2:"12",y2:"12"})]}),ge=()=>a("svg",{...N,children:[a("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),a("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]}),kt=()=>a("svg",{...N,width:"16",height:"16",children:[a("polyline",{points:"3 6 5 6 21 6"}),a("path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"})]}),De=()=>a("svg",{...N,width:"16",height:"16",children:[a("line",{x1:"22",y1:"2",x2:"11",y2:"13"}),a("polygon",{points:"22 2 15 22 11 13 2 9 22 2"})]}),kr=()=>a("svg",{...N,width:"15",height:"15",children:[a("path",{d:"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"}),a("path",{d:"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"})]}),Sr=()=>a("svg",{...N,width:"15",height:"15",children:[a("circle",{cx:"12",cy:"12",r:"10"}),a("line",{x1:"12",y1:"16",x2:"12",y2:"12"}),a("line",{x1:"12",y1:"8",x2:"12.01",y2:"8"})]}),Cr=()=>a("svg",{...N,width:"13",height:"13",children:a("path",{d:"M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"})}),St=()=>a("svg",{...N,width:"15",height:"15",children:a("polyline",{points:"20 6 9 17 4 12"})}),Er=()=>a("svg",{...N,width:"15",height:"15",children:a("polyline",{points:"6 9 12 15 18 9"})}),Tr=()=>a("svg",{...N,width:"14",height:"14",children:[a("line",{x1:"12",y1:"19",x2:"12",y2:"5"}),a("polyline",{points:"5 12 12 5 19 12"})]}),Ir=()=>a("svg",{...N,width:"14",height:"14",children:[a("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),a("polyline",{points:"19 12 12 19 5 12"})]}),Ct=()=>a("svg",{...N,width:"13",height:"13",children:[a("path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}),a("polyline",{points:"15 3 21 3 21 9"}),a("line",{x1:"10",y1:"14",x2:"21",y2:"3"})]}),Ar=()=>a("svg",{...N,width:"13",height:"13",children:[a("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2",ry:"2"}),a("line",{x1:"8",y1:"21",x2:"16",y2:"21"}),a("line",{x1:"12",y1:"17",x2:"12",y2:"21"})]}),Rr=()=>a("svg",{...N,width:"13",height:"13",children:[a("rect",{x:"4",y:"2",width:"16",height:"20",rx:"2",ry:"2"}),a("line",{x1:"12",y1:"18",x2:"12.01",y2:"18"})]}),Mr=()=>a("svg",{...N,width:"13",height:"13",children:[a("rect",{x:"5",y:"2",width:"14",height:"20",rx:"2",ry:"2"}),a("line",{x1:"12",y1:"18",x2:"12.01",y2:"18"})]}),Pr=()=>a("svg",{...N,width:"14",height:"14",children:[a("circle",{cx:"12",cy:"12",r:"10"}),a("line",{x1:"4.93",y1:"4.93",x2:"19.07",y2:"19.07"})]}),Et=()=>a("svg",{...N,children:[a("path",{d:"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"}),a("circle",{cx:"12",cy:"10",r:"3"})]}),Le=()=>a("svg",{...N,children:[a("path",{d:"M5 3a2 2 0 0 0-2 2"}),a("path",{d:"M19 3a2 2 0 0 1 2 2"}),a("path",{d:"M21 19a2 2 0 0 1-2 2"}),a("path",{d:"M5 21a2 2 0 0 1-2-2"}),a("path",{d:"M9 3h1"}),a("path",{d:"M9 21h1"}),a("path",{d:"M14 3h1"}),a("path",{d:"M14 21h1"}),a("path",{d:"M3 9v1"}),a("path",{d:"M21 9v1"}),a("path",{d:"M3 14v1"}),a("path",{d:"M21 14v1"})]}),Tt=()=>a("svg",{...N,children:a("path",{d:"M3 17c2.5-5 4.5-8.5 6.5-6.5S10 17 13 15s3.5-8.5 8-9"})}),Dr=()=>a("svg",{...N,children:[a("path",{d:"M9 14 4 9l5-5"}),a("path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"})]}),Lr=()=>a("svg",{...N,children:[a("path",{d:"M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"}),a("path",{d:"M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"})]});var gs=[{value:"pin",Icon:Et,label:"toolPin"},{value:"region",Icon:Le,label:"toolRegion"},{value:"draw",Icon:Tt,label:"toolDraw"}];function Or({mode:e,onMode:t,tool:n,onTool:o,pinsVisible:i,onTogglePins:r,sidebarOpen:s,onToggleSidebar:l,count:f,loading:c,onDisable:d,agent:u=!1,agentOpen:m=!1,agentBusy:g=!1,onToggleAgent:_}){return a("div",{class:"fa-toolbar",role:"toolbar","aria-label":"Faaaster annotate",children:[a("div",{class:"fa-toolbar-modes",children:[a("button",{type:"button",class:"fa-mode-btn"+(e==="comment"?" fa-active":""),onClick:()=>t("comment"),title:h.annotate,children:[a(Pe,{}),a("span",{children:h.annotate})]}),a("button",{type:"button",class:"fa-mode-btn"+(e==="browse"?" fa-active":""),onClick:()=>t("browse"),title:h.navigate,children:[a(wr,{}),a("span",{children:h.navigate})]})]}),e==="comment"&&a("div",{class:"fa-tools",role:"radiogroup",children:gs.map(({value:w,Icon:S,label:x})=>a("button",{type:"button",role:"radio","aria-checked":n===w,"aria-label":h[x],class:"fa-icon-btn"+(n===w?" fa-active":""),onClick:()=>o(w),title:h[x],children:a(S,{})},w))}),a("div",{class:"fa-toolbar-sep"}),a("button",{type:"button",class:"fa-icon-btn",onClick:r,title:i?h.hidePins:h.showPins,children:i?a(xr,{}):a(br,{})}),a("button",{type:"button",class:"fa-icon-btn"+(s?" fa-active":""),onClick:l,title:h.tasks,children:[a(_r,{}),c?a("span",{class:"fa-badge fa-badge-loading"}):f>0&&a("span",{class:"fa-badge",children:f})]}),u&&a("button",{type:"button",class:"fa-icon-btn"+(m?" fa-active":""),onClick:_,title:h.agent,children:[a(Lr,{}),g&&a("span",{class:"fa-badge fa-badge-loading"})]}),a("div",{class:"fa-toolbar-sep"}),a("button",{type:"button",class:"fa-icon-btn fa-quit",onClick:d,title:h.quit,children:a(vr,{})})]})}var Ur=8,ys=2048;function It(e){return{x:Math.max(0,Math.min(window.innerWidth,e.clientX)),y:Math.max(0,Math.min(window.innerHeight,e.clientY))}}function Fr(e,t){let n=Math.floor(Math.min(e.x,t.x)),o=Math.floor(Math.min(e.y,t.y));return{left:n,top:o,width:Math.ceil(Math.max(e.x,t.x))-n,height:Math.ceil(Math.max(e.y,t.y))-o}}function Nr({active:e,tool:t,onPick:n,onRegion:o,onStroke:i}){let[r,s]=E(null),[l,f]=E(null),[c,d]=E(null),u=W(null),m=W(0);if(H(()=>{e||(s(null),f(null),d(null),u.current=null)},[e]),H(()=>{s(null),f(null),d(null),u.current=null},[t]),H(()=>()=>m.current&&cancelAnimationFrame(m.current),[]),!e)return null;let g=()=>{m.current||(m.current=requestAnimationFrame(()=>{m.current=0;let b=u.current;b&&b.kind==="draw"&&d(b.points.slice())}))},_=b=>{if(t==="pin"||b.button!==0||b.isPrimary===!1)return;b.preventDefault();try{b.currentTarget.setPointerCapture(b.pointerId)}catch{}let I=It(b);if(t==="region"){u.current={kind:"region",pointerId:b.pointerId,start:I},f(null);return}let T=[{x:I.x+window.scrollX,y:I.y+window.scrollY}];u.current={kind:"draw",pointerId:b.pointerId,points:T},d(T.slice())},w=b=>{if(t==="pin"){let A=xe(b.clientX,b.clientY);if(!A||A===document.body){s(null);return}let k=A.getBoundingClientRect();s({left:k.left,top:k.top,width:k.width,height:k.height});return}let I=u.current;if(!I||I.pointerId!==b.pointerId)return;if(I.kind==="region"){f(Fr(I.start,It(b)));return}let T=b.getCoalescedEvents?b.getCoalescedEvents():[];for(let A of T.length?T:[b]){if(I.points.length>=ys)break;let k=It(A),O={x:k.x+window.scrollX,y:k.y+window.scrollY},M=I.points[I.points.length-1];Math.hypot(O.x-M.x,O.y-M.y)<1.5||I.points.push(O)}g()},S=b=>{let I=u.current;if(!I||I.pointerId!==b.pointerId)return;if(b.preventDefault(),u.current=null,I.kind==="region"){let A=Fr(I.start,It(b));f(null),A.width>=Ur&&A.height>=Ur&&o(A);return}d(null);let T=tr(I.points);i(T||I.points,T?I.points:null)},x=()=>{u.current=null,f(null),d(null)},C=b=>{if(b.preventDefault(),b.stopPropagation(),t!=="pin")return;let I=xe(b.clientX,b.clientY)||document.body;n(I,b.clientX,b.clientY,dr(I,b.clientX,b.clientY))};return a("div",{class:"fa-capture fa-tool-"+t,onPointerDown:_,onPointerMove:w,onPointerUp:S,onPointerCancel:x,onMouseLeave:()=>s(null),onClick:C,children:[t==="pin"&&r&&r.width>0&&a("div",{class:"fa-highlight",style:{left:r.left+"px",top:r.top+"px",width:r.width+"px",height:r.height+"px"}}),l&&a("div",{class:"fa-region-live",style:{left:l.left+"px",top:l.top+"px",width:l.width+"px",height:l.height+"px"}}),c&&a("svg",{class:"fa-live-stroke",children:a("path",{d:Re(c),transform:`translate(${-window.scrollX} ${-window.scrollY})`})})]})}function Hr({annotations:e,positions:t,openId:n,onOpen:o,draftPos:i}){return a("div",{class:"fa-pins",children:[e.map(r=>{var c,d;let s=t[r.id];if(!s)return null;let l=ue(ie(r)),f=l.key==="done";return a("button",{type:"button",class:"fa-pin"+(r.id===n?" fa-pin-open":"")+(f?" fa-pin-done":""),style:{left:s.x+"px",top:s.y+"px","--fa-pin-color":l.color},onClick:u=>{u.stopPropagation(),o(r.id)},title:"#"+((c=r.number)!=null?c:r.index),children:a("span",{children:(d=r.number)!=null?d:r.index})},r.id)}),i&&a("div",{class:"fa-pin fa-pin-draft",style:{left:i.x+"px",top:i.y+"px"},children:a("span",{children:"+"})})]})}function ws({shape:e,box:t}){let n=e.w||t.width||1,o=e.h||t.height||1;return a("svg",{x:t.left,y:t.top,width:Math.max(1,t.width),height:Math.max(1,t.height),viewBox:`0 0 ${n} ${o}`,preserveAspectRatio:"none",overflow:"visible",children:e.strokes.map((i,r)=>a("path",{d:Re(or(i)),"stroke-width":e.width||3,"vector-effect":"non-scaling-stroke"},r))})}function zr({kind:e,shape:t,box:n}){return e==="drawing"&&t&&Array.isArray(t.strokes)?a(ws,{shape:t,box:n}):a("rect",{class:"fa-shape-rect",x:n.left,y:n.top,width:Math.max(1,n.width),height:Math.max(1,n.height),rx:"4"})}function Wr({annotations:e,positions:t,openId:n,draft:o,draftPos:i}){let r=e.filter(l=>{let f=t[l.id];return he(l)!=="pin"&&f&&f.box}),s=o&&o.kind!=="pin"&&i&&i.box;return!r.length&&!s?null:a("svg",{class:"fa-shapes",children:[r.map(l=>{let f=ue(ie(l)),c="fa-shape"+(l.id===n?" fa-shape-open":"")+(f.key==="done"?" fa-shape-done":"");return a("g",{class:c,style:{"--fa-pin-color":f.color},children:a(zr,{kind:he(l),shape:l.meta&&l.meta.shape,box:t[l.id].box})},l.id)}),s&&a("g",{class:"fa-shape fa-shape-open fa-shape-draft",children:a(zr,{kind:o.kind,shape:o.shape,box:i.box})})]})}function Br(e){if(!e)return null;let t="?";/edg\//i.test(e)?t="Edge":/opr\//i.test(e)?t="Opera":/chrome|crios/i.test(e)?t="Chrome":/firefox|fxios/i.test(e)?t="Firefox":/safari/i.test(e)&&(t="Safari");let n="?";return/windows/i.test(e)?n="Windows":/iphone|ipad|ipod/i.test(e)?n="iOS":/mac os/i.test(e)?n="macOS":/android/i.test(e)?n="Android":/linux/i.test(e)&&(n="Linux"),{browser:t,os:n}}function Vr(e){let t=e&&e.viewport&&e.viewport.w;return t?t<640?"mobile":t<1024?"tablet":"desktop":null}function At(e){let t=new Date(e);if(isNaN(t))return"";let n=Math.max(0,Date.now()-t.getTime()),o=Math.floor(n/6e4);if(o<1)return h.timeAgo.now;if(o<60)return o+" "+h.timeAgo.m;let i=Math.floor(o/60);if(i<24)return i+" "+h.timeAgo.h;let r=Math.floor(i/24);if(r<7)return r+" "+h.timeAgo.d;let s=Math.floor(r/7);return s<5?s+" "+h.timeAgo.w:Math.floor(r/30)+" "+h.timeAgo.mo}function Rt(e,t){let n=new Date(e);return isNaN(n)?"":n.toLocaleString(t.replace("_","-"))}function Mt(e){let t=window.innerWidth,n=window.innerHeight;if(t<640)return null;let o=e.x+20;o+320>t-12&&(o=e.x-20-320),o<12&&(o=12);let i=Math.max(12,Math.min(e.y-24,n-400));return{left:o+"px",top:i+"px"}}var xs=5*1024*1024,bs="image/*,.pdf,.zip",_s=/^(image\/|application\/pdf$|application\/(x-)?zip)/;function vs(e){return e>=1024*1024?(e/(1024*1024)).toFixed(1)+" Mo":Math.max(1,Math.round(e/1024))+" Ko"}function Pt(e){let[t,n]=E([]),[o,i]=E(!1),[r,s]=E(null),l=W(null);return{files:t,busy:o,error:r,pick:()=>l.current&&l.current.click(),remove:g=>n(_=>_.filter(w=>w!==g)),reset:()=>{n([]),s(null)},input:a("input",{ref:l,type:"file",multiple:!0,accept:bs,style:{display:"none"},onChange:async g=>{let _=Array.from(g.target.files||[]);g.target.value="",s(null);for(let w of _){if(w.size>xs){s(h.fileTooBig);continue}if(!_s.test(w.type)){s(h.fileType);continue}i(!0);try{let S=await ct(w);n(x=>[...x,S])}catch(S){S.unsupported?(s(h.uploadUnavailable),e&&e()):s(h.uploadFailed)}i(!1)}}})}}var qe=()=>a("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:a("path",{d:"m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"})});function Dt({files:e,onRemove:t}){return e.length?a("div",{class:"fa-attach-chips",children:e.map(n=>a("span",{class:"fa-attach-chip",title:n.name,children:[n.type&&n.type.startsWith("image/")&&a("img",{src:n.url,alt:""}),a("span",{class:"fa-attach-name",children:n.name}),a("button",{type:"button",onClick:()=>t(n),title:h.removeFile,children:a(ge,{})})]},n.url))}):null}function $r({attachments:e}){if(!e||!e.length)return null;let t=e.filter(o=>o.type&&o.type.startsWith("image/")),n=e.filter(o=>!o.type||!o.type.startsWith("image/"));return a("div",{class:"fa-attachments",children:[t.length>0&&a("div",{class:"fa-attach-thumbs",children:t.map(o=>a("a",{href:o.url,target:"_blank",rel:"noopener",title:o.name,children:a("img",{src:o.url,alt:o.name,loading:"lazy"})},o.url))}),n.map(o=>a("a",{class:"fa-attach-file",href:o.url,target:"_blank",rel:"noopener",children:[a(qe,{}),a("span",{class:"fa-attach-name",children:o.name}),o.size>0&&a("span",{class:"fa-attach-size",children:vs(o.size)})]},o.url))]})}function ks(e){return(e||"?").split(/\s+/).map(t=>t[0]).slice(0,2).join("").toUpperCase()}function Lt({comments:e,identity:t,onEdit:n,onDeleteComment:o}){let[i,r]=E(null),[s,l]=E(""),f=d=>{r(pe(d)),l(d.value)},c=d=>{let u=s.trim();u&&u!==d.value&&n(pe(d),u),r(null)};return a("div",{class:"fa-thread-comments",children:e.map((d,u)=>{let m=pe(d),g=Co(d,t),_=d.modified&&d.created&&d.modified!==d.created;return a("div",{class:"fa-comment",children:[a("span",{class:"fa-avatar",children:ks(d.creator&&d.creator.name)}),a("div",{class:"fa-comment-main",children:[a("div",{class:"fa-comment-meta",children:[a("span",{class:"fa-comment-author",children:d.creator&&d.creator.name||"?"}),a("time",{title:Rt(d.modified||d.created,$.locale),children:[At(d.modified||d.created),_&&i!==m?" \xB7 "+h.edited:""]}),g&&i!==m&&a("span",{class:"fa-comment-tools",children:[a("button",{type:"button",title:h.edit,onClick:()=>f(d),children:a(Cr,{})}),u>0&&a("button",{type:"button",title:h.delete,onClick:()=>{window.confirm(h.deleteComment)&&o(m)},children:a(kt,{})})]})]}),i===m?a("div",{class:"fa-comment-edit",children:[a("textarea",{class:"fa-textarea",rows:2,value:s,onInput:w=>l(w.target.value),onKeyDown:w=>{w.key==="Enter"&&!w.shiftKey&&(w.preventDefault(),c(d)),w.key==="Escape"&&r(null)}}),a("div",{class:"fa-comment-edit-actions",children:[a("button",{type:"button",title:h.cancel,onClick:()=>r(null),children:a(ge,{})}),a("button",{type:"button",class:"fa-edit-save",title:h.save,onClick:()=>c(d),children:a(St,{})})]})]}):a("div",{class:"fa-comment-text",children:d.value}),a($r,{attachments:d.attachments})]})]},m)})})}function vn({meta:e}){let t=Vr(e);if(!t)return null;let n=e.viewport.w+"\xD7"+e.viewport.h;return a("span",{class:"fa-device",title:n,children:t==="mobile"?a(Mr,{}):t==="tablet"?a(Rr,{}):a(Ar,{})})}function Ss(e){return window.location.origin+window.location.pathname+window.location.search+"#fa="+encodeURIComponent(e.id)}function Cs({annotation:e}){let t=e.meta||{},n=Br(t.ua),o=[];n&&o.push([h.details,n.browser+" \xB7 "+n.os]),t.viewport&&o.push(["Viewport",t.viewport.w+"\xD7"+t.viewport.h]);let i=ft(e);return i&&o.push(["\u{1F4C5}",Rt(i,$.locale)]),o.length?a("div",{class:"fa-info-panel",children:[a(vn,{meta:t}),o.map(([r,s])=>a("span",{title:r,children:s},r))]}):null}function Xr({annotation:e,pos:t,identity:n,onReply:o,onStatus:i,onDelete:r,onEditComment:s,onDeleteComment:l,onClose:f,uploadsEnabled:c,onUploadUnsupported:d}){var O;let[u,m]=E(""),[g,_]=E(!1),[w,S]=E(!1),x=Pt(d),C=ut(e),b=ie(e),I=e.meta&&e.meta.screenshot,T=Mt(t),A=()=>{let M=u.trim();!M||x.busy||(o(M,x.files),m(""),x.reset())},k=()=>{navigator.clipboard.writeText(Ss(e)).then(()=>{S(!0),setTimeout(()=>S(!1),1500)}).catch(()=>{})};return a("div",{class:(T?"fa-popover":"fa-popover fa-sheet")+" fa-thread",style:T||void 0,children:[a("div",{class:"fa-thread-header",children:[a("span",{class:"fa-thread-index",style:{"--fa-pin-color":ue(b).color},children:(O=e.number)!=null?O:e.index}),a("select",{class:"fa-status-select",value:b,onChange:M=>i(M.target.value),children:re.map(M=>a("option",{value:M.value,children:Me(M.value)},M.value))}),a("button",{type:"button",class:"fa-icon-btn fa-small"+(w?" fa-copied":""),onClick:k,title:w?h.linkCopied:h.copyLink,children:w?a(St,{}):a(kr,{})}),a("button",{type:"button",class:"fa-icon-btn fa-small"+(g?" fa-active":""),onClick:()=>_(!g),title:h.details,children:a(Sr,{})}),a("button",{type:"button",class:"fa-icon-btn fa-small",onClick:r,title:h.delete,children:a(kt,{})}),a("button",{type:"button",class:"fa-icon-btn fa-small",onClick:f,title:"\u2715",children:a(ge,{})})]}),g&&a(Cs,{annotation:e}),I&&a("a",{class:"fa-screenshot"+(he(e)==="pin"?"":" fa-screenshot-area"),href:I.url,target:"_blank",rel:"noopener",title:h.screenshot,children:a("img",{src:I.url,alt:h.screenshot,loading:"lazy"})}),a(Lt,{comments:C,identity:n,onEdit:s,onDeleteComment:l}),a(Dt,{files:x.files,onRemove:x.remove}),x.error&&a("p",{class:"fa-error",children:x.error}),a("div",{class:"fa-thread-reply",children:[c&&a("button",{type:"button",class:"fa-icon-btn fa-small"+(x.busy?" fa-busy":""),onClick:x.pick,disabled:x.busy,title:x.busy?h.uploading:h.attach,children:a(qe,{})}),x.input,a("textarea",{class:"fa-textarea",rows:1,placeholder:h.placeholderReply,value:u,onInput:M=>m(M.target.value),onKeyDown:M=>{M.key==="Enter"&&!M.shiftKey&&(M.preventDefault(),A())}}),a("button",{type:"button",class:"fa-btn fa-btn-primary fa-btn-round",disabled:!u.trim()||x.busy,onClick:A,title:h.send,children:a(De,{})})]})]})}function qr({pos:e,onSubmit:t,onCancel:n,uploadsEnabled:o,onUploadUnsupported:i,drawing:r,onUndo:s}){let[l,f]=E(""),c=W(null),d=Pt(i),u=Mt(e);H(()=>{c.current&&c.current.focus()},[]);let m=()=>{let g=l.trim();g&&!d.busy&&t(g,d.files)};return a("div",{class:u?"fa-popover":"fa-popover fa-sheet",style:u||void 0,children:[a("textarea",{ref:c,class:"fa-textarea",rows:3,placeholder:h.placeholderComment,value:l,onInput:g=>f(g.target.value),onKeyDown:g=>{g.key==="Enter"&&(g.metaKey||g.ctrlKey)&&m()}}),r&&a("p",{class:"fa-composer-hint",children:h.drawHint}),a(Dt,{files:d.files,onRemove:d.remove}),d.error&&a("p",{class:"fa-error",children:d.error}),a("div",{class:"fa-popover-actions",children:[o&&a("button",{type:"button",class:"fa-icon-btn fa-small"+(d.busy?" fa-busy":""),onClick:d.pick,disabled:d.busy,title:d.busy?h.uploading:h.attach,children:a(qe,{})}),d.input,r&&a("button",{type:"button",class:"fa-icon-btn fa-small",onClick:s,title:h.undoStroke,"aria-label":h.undoStroke,children:a(Dr,{})}),a("span",{class:"fa-actions-spacer"}),a("button",{type:"button",class:"fa-btn fa-btn-ghost",onClick:n,children:h.cancel}),a("button",{type:"button",class:"fa-btn fa-btn-primary",disabled:!l.trim()||d.busy,onClick:m,children:[a(De,{}),h.send]})]})]})}function kn(e){return e?e.replace(/%%/g,"/"):""}function Es({annotation:e}){let t=he(e);if(t==="pin")return null;let n=t==="region"?h.kindRegion:h.kindDrawing;return a("span",{class:"fa-kind",title:n,"aria-label":n,children:t==="region"?a(Le,{}):a(Tt,{})})}function Ts({onReply:e}){let[t,n]=E(""),o=()=>{let i=t.trim();i&&(e(i),n(""))};return a("div",{class:"fa-thread-reply",children:[a("textarea",{class:"fa-textarea",rows:1,placeholder:h.placeholderReply,value:t,onInput:i=>n(i.target.value),onKeyDown:i=>{i.key==="Enter"&&!i.shiftKey&&(i.preventDefault(),o())}}),a("button",{type:"button",class:"fa-btn fa-btn-primary fa-btn-round",disabled:!t.trim(),onClick:o,title:h.send,children:a(De,{})})]})}function Yr({open:e,tab:t="tasks",onTab:n,agent:o=null,agentBusy:i=!1,annotations:r,positions:s,activeId:l,identity:f,onSelect:c,onReply:d,onStatus:u,onEditComment:m,onDeleteComment:g,onClose:_}){let[w,S]=E("all"),[x,C]=E(null),[b,I]=E("page"),[T,A]=E(!1),[k,O]=E(null),M=W(!1);H(()=>{!e||M.current||(M.current=!0,on().then(P=>{O(P),A(!0)}).catch(()=>A(!1)))},[e]),H(()=>{b!=="site"||!T||on().then(O).catch(()=>I("page"))},[b,T]);let D=b==="site"&&Array.isArray(k),L=D?k:r,z=L.slice().sort((P,ee)=>new Date(dt(ee))-new Date(dt(P))),J=w==="all"?z:z.filter(P=>ie(P)===w),Q={all:L.length};for(let P of re)Q[P.value]=L.filter(ee=>ie(ee)===P.value).length;let K=!!o&&t==="agent";return a("aside",{class:"fa-sidebar"+(e?" fa-sidebar-open":"")+(K?" fa-sidebar-agent":""),children:[a("div",{class:"fa-sidebar-header",children:[o?a("div",{class:"fa-tabs",role:"tablist",children:[a("button",{type:"button",role:"tab","aria-selected":!K,class:K?"":"fa-tab-active",onClick:()=>n("tasks"),children:h.tasks}),a("button",{type:"button",role:"tab","aria-selected":K,class:K?"fa-tab-active":"",onClick:()=>n("agent"),children:[h.agent,i&&a("span",{class:"fa-tab-busy","aria-label":h.agentBusy})]})]}):a("h2",{children:h.tasks}),T&&!K&&a("div",{class:"fa-scope",children:[a("button",{type:"button",class:b==="page"?"fa-scope-active":"",onClick:()=>I("page"),children:h.thisPage}),a("button",{type:"button",class:b==="site"?"fa-scope-active":"",onClick:()=>I("site"),children:h.wholeSite})]}),a("button",{type:"button",class:"fa-icon-btn fa-small",onClick:_,children:a(ge,{})})]}),o&&a("div",{class:"fa-agent"+(K?"":" fa-agent-hidden"),children:o}),!K&&a(ne,{children:[a("div",{class:"fa-filters",children:[a("button",{type:"button",class:"fa-chip"+(w==="all"?" fa-chip-active":""),onClick:()=>S("all"),children:[h.all," ",a("b",{children:Q.all})]}),re.map(P=>a("button",{type:"button",class:"fa-chip"+(w===P.value?" fa-chip-active":""),style:{"--fa-chip-color":P.color},onClick:()=>S(P.value),children:[Me(P.value)," ",a("b",{children:Q[P.value]})]},P.value))]}),a("ul",{class:"fa-list",children:[J.length===0&&a("li",{class:"fa-empty",children:L.length===0?h.empty:h.emptyFiltered}),J.map(P=>{var Ue;let ee=ut(P),Oe=Math.max(0,ee.length-1),le=ue(ie(P)),Z=D&&P.url&&kn(P.url)!==window.location.pathname,q=!Z&&!!s[P.id],X=x===P.id,_e=P.meta&&P.meta.screenshot;return a("li",{class:X?"fa-expanded":"",children:[a("div",{class:"fa-item"+(P.id===l?" fa-item-active":"")+(q||Z?"":" fa-item-unlocated"),children:[a("button",{type:"button",class:"fa-item-main",title:q||Z?"":h.notLocated,onClick:()=>{Z?window.location.href=kn(P.url)+"#fa="+encodeURIComponent(P.id):q?c(P.id):C(X?null:P.id)},children:[a("span",{class:"fa-item-pin",style:{"--fa-pin-color":le.color},children:(Ue=P.number)!=null?Ue:P.index}),a("span",{class:"fa-item-body",children:[a("span",{class:"fa-item-text",children:(ee[0]||{}).value||""}),Z&&a("span",{class:"fa-item-page",children:[a(Ct,{})," ",kn(P.url)||"/"]}),a("span",{class:"fa-item-meta",children:[a("b",{children:To(P).name}),a("span",{children:"\xB7"}),a("time",{children:At(dt(P))}),Oe>0&&a("span",{class:"fa-item-replies",children:[a(Pe,{})," ",Oe]}),a(Es,{annotation:P}),a(vn,{meta:P.meta}),!q&&!Z&&a(Pr,{})]})]}),a("span",{class:"fa-item-status",style:{"--fa-chip-color":le.color},children:Me(le.value)})]}),a("button",{type:"button",class:"fa-item-chevron"+(X?" fa-open":""),onClick:()=>C(X?null:P.id),title:X?"\u2212":"+",children:a(Er,{})})]}),X&&a("div",{class:"fa-item-detail",children:[!Z&&a("select",{class:"fa-status-select",value:le.value,onChange:G=>u(P.id,G.target.value),children:re.map(G=>a("option",{value:G.value,children:Me(G.value)},G.value))}),_e&&a("a",{class:"fa-screenshot"+(he(P)==="pin"?"":" fa-screenshot-area"),href:_e.url,target:"_blank",rel:"noopener",title:h.screenshot,children:a("img",{src:_e.url,alt:h.screenshot,loading:"lazy"})}),a(Lt,{comments:ee,identity:Z?null:f,onEdit:(G,ve)=>m(P.id,G,ve),onDeleteComment:G=>g(P.id,G)}),!Z&&a(Ts,{onReply:G=>d(P.id,G,[])})]})]},P.id)})]})]})]})}var Is=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function jr({onLogin:e,onCancel:t}){let[n,o]=E(""),[i,r]=E(""),[s,l]=E(null);return a("div",{class:"fa-modal-backdrop",onClick:t,children:a("form",{class:"fa-modal",onClick:c=>c.stopPropagation(),onSubmit:c=>{if(c.preventDefault(),!Is.test(i)){l(h.invalidEmail);return}e(n.trim(),i.trim())},children:[a("h3",{children:h.loginTitle}),a("p",{children:h.loginText}),a("label",{children:[h.username,a("input",{type:"text",required:!0,value:n,onInput:c=>o(c.target.value)})]}),a("label",{children:[h.email,a("input",{type:"email",required:!0,value:i,onInput:c=>r(c.target.value)})]}),s&&a("p",{class:"fa-error",children:s}),a("div",{class:"fa-popover-actions",children:[a("button",{type:"button",class:"fa-btn fa-btn-ghost",onClick:t,children:h.cancel}),a("button",{type:"submit",class:"fa-btn fa-btn-primary",disabled:!n.trim()||!i.trim(),children:h.validate})]})]})})}function Kr({onDismiss:e}){return a("div",{class:"fa-intro",children:[a("span",{class:"fa-intro-icon",children:a(Pe,{})}),a("div",{class:"fa-intro-body",children:[a("b",{children:h.introTitle}),a("p",{children:h.introText})]}),a("button",{type:"button",class:"fa-btn fa-btn-primary",onClick:e,children:h.gotIt})]})}function Gr({positions:e}){let t=Object.entries(e).filter(([r,s])=>r!=="__draft"&&s),n=t.filter(([,r])=>r.y<0),o=t.filter(([,r])=>r.y>window.innerHeight),i=(r,s)=>{if(!r.length)return;let l=r.reduce((f,c)=>s==="up"?c[1].y>f[1].y?c:f:c[1].y<f[1].y?c:f);window.scrollBy({top:l[1].y-window.innerHeight/2,behavior:"smooth"})};return!n.length&&!o.length?null:a(ne,{children:[n.length>0&&a("button",{type:"button",class:"fa-offscreen fa-offscreen-top",onClick:()=>i(n,"up"),title:n.length+" "+h.above,children:[a(Tr,{}),n.length]}),o.length>0&&a("button",{type:"button",class:"fa-offscreen fa-offscreen-bottom",onClick:()=>i(o,"down"),title:o.length+" "+h.below,children:[a(Ir,{}),o.length]})]})}var Zr="faaaster-agent-panel",Qr=1,Ut="fa_panel",As=30,ei=4*1024*1024,Rs=2e4,Ms=1e3,Ps=/^[A-Za-z0-9_-]{1,64}$/,Ds=new Set(["ready","connected","disconnected","turn-state","highlight","preview-css","reload","annotation-saved"]);function Ot(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function ti(){let e=$.agent;if(!e||!e.applicationId||!e.instanceName||!e.host)return null;let t;try{let n=new URL(e.host);if(n.protocol!=="https:"&&n.protocol!=="http:")return null;t=n.origin}catch(n){return console.warn("[faaaster-annotate] agent host invalid",n),null}return{origin:t,applicationId:String(e.applicationId),instanceName:String(e.instanceName)}}function Ft(){return new URLSearchParams(window.location.search).get(Ut)==="1"}function ni(){return Ft()||st(Ut)!==void 0}function oi(e,t){let n=window.location.protocol==="https:"?"; Secure":"";document.cookie=Ut+"="+e+"; path=/; max-age="+t+"; SameSite=Lax"+n}function ri(){oi("1",As*24*60*60)}function ii(){st(Ut)!==void 0&&oi("",0)}function Sn(e){let t=new URLSearchParams({applicationId:e.applicationId,instanceName:e.instanceName});return e.origin+"/embed/agent?"+t.toString()}function ai(e,t){return{source:Zr,version:Qr,type:e,payload:t}}function Ye(e){return typeof e=="number"&&Number.isFinite(e)}function si(e,t){if(e.origin!==t.origin||!e.source||!t.sources.includes(e.source))return null;let n=e.data;if(!Ot(n)||n.source!==Zr||n.version!==Qr||!Ds.has(n.type)||!Ot(n.payload))return null;let o=n.payload;switch(n.type){case"turn-state":return typeof o.busy=="boolean"?{type:n.type,payload:{busy:o.busy}}:null;case"highlight":{let i=typeof o.selector=="string"&&o.selector&&o.selector.length<=Ms?o.selector:null,r=o.rect,s=Ot(r)&&Ye(r.x)&&Ye(r.y)&&Ye(r.width)&&Ye(r.height)&&r.width>0&&r.height>0?{x:r.x,y:r.y,width:r.width,height:r.height}:null;return i||s?{type:n.type,payload:{selector:i,rect:s}}:null}case"preview-css":return typeof o.css=="string"&&o.css.length<=Rs?{type:n.type,payload:{css:o.css}}:null;case"connected":{let i=o.identity,r=Ot(i)&&typeof i.name=="string"&&i.name&&i.name.length<=200&&typeof i.email=="string"&&i.email&&i.email.length<=320?{name:i.name,email:i.email}:null;return{type:n.type,payload:{identity:r}}}case"annotation-saved":return typeof o.requestId=="string"&&Ps.test(o.requestId)&&typeof o.ok=="boolean"?{type:n.type,payload:{requestId:o.requestId,ok:o.ok,number:Ye(o.number)?o.number:null,error:typeof o.error=="string"&&o.error.length<=200?o.error:null}}:null;default:return{type:n.type,payload:{}}}}function li(e){if(e.selector)try{let t=document.querySelector(e.selector);if(t&&!t.closest("#faaaster-annotate-root"))return{el:t}}catch(t){console.warn("[faaaster-annotate] agent highlight selector refused",t)}return e.rect?{rect:e.rect}:null}var Jr="faaaster-agent-preview-css";function ci(e){let t=document.getElementById(Jr);if(!e){t&&t.remove();return}t||(t=document.createElement("style"),t.id=Jr,document.head.appendChild(t)),t.textContent=e}function fi(e){return new Promise((t,n)=>{let o=new FileReader;o.onload=()=>t(String(o.result)),o.onerror=()=>n(o.error||new Error("read failed")),o.readAsDataURL(e)})}function Ls(e){for(let t of e.composedPath())if(t instanceof Element&&t.matches("a[href], area[href]"))return t;return null}function ui(e){let t=!1,n=0,o=r=>{t||(r.preventDefault(),r.returnValue="")},i=r=>{if(r.defaultPrevented||r.button!==0||r.metaKey||r.ctrlKey||r.shiftKey||r.altKey)return;let s=Ls(r);if(!s||s.hasAttribute("download"))return;let l=(s.getAttribute("target")||"").toLowerCase();if(l&&l!=="_self"&&l!=="_top"&&l!=="_parent")return;let f;try{f=new URL(s.getAttribute("href"),document.baseURI)}catch{return}if(f.protocol!=="https:"&&f.protocol!=="http:")return;let c=window.location;if(!(f.origin===c.origin&&f.pathname===c.pathname&&f.search===c.search&&f.hash)){if(window.confirm(e)){t=!0,window.clearTimeout(n),n=window.setTimeout(()=>{t=!1},1e3);return}r.preventDefault(),r.stopImmediatePropagation()}};return window.addEventListener("beforeunload",o),document.addEventListener("click",i,!0),()=>{window.clearTimeout(n),window.removeEventListener("beforeunload",o),document.removeEventListener("click",i,!0)}}var Os=4e3,di=440,Us=2e4;function Fs(){return Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}function Ns(e,t){let n=String(e.effectiveDirective||e.violatedDirective||"");return/^(frame-src|child-src|default-src)\b/.test(n)&&String(e.blockedURI||"").startsWith(t)}function pi(e){let t=W(null),n=W(null),[o,i]=E("frame"),[r,s]=E(null),[l,f]=E(!1),[c,d]=E(null),[u,m]=E(!1),[g,_]=E(null),w=W(!1);w.current=l;let S=W(new Map),x=Y(T=>{for(let[A,k]of S.current)window.clearTimeout(k.timer),k.reject(new Error(T)),S.current.delete(A)},[]),C=Y((T,A)=>{if(!e)return!1;let k=n.current,O=k&&!k.closed?k:t.current&&t.current.contentWindow;return O?(O.postMessage(ai(T,A),e.origin),!0):!1},[e]);H(()=>{if(!e)return;let T=A=>{let k=si(A,{origin:e.origin,sources:[t.current&&t.current.contentWindow,n.current].filter(Boolean)});if(k)switch(k.type){case"connected":ri(),f(!0),d(k.payload.identity);break;case"disconnected":ii(),f(!1),d(null),m(!1),x("disconnected");break;case"annotation-saved":{let O=S.current.get(k.payload.requestId);if(!O)break;S.current.delete(k.payload.requestId),window.clearTimeout(O.timer),k.payload.ok?O.resolve({number:k.payload.number}):O.reject(new Error(k.payload.error||"refused"));break}case"turn-state":m(k.payload.busy);break;case"highlight":_(li(k.payload));break;case"preview-css":ci(k.payload.css);break;case"reload":window.location.reload();break;default:break}};return window.addEventListener("message",T),()=>window.removeEventListener("message",T)},[e,x]),H(()=>{if(!e)return;let T=A=>{Ns(A,e.origin)&&(console.warn("[faaaster-annotate] the site's policy refuses the agent frame",{directive:A.effectiveDirective||A.violatedDirective}),i("blocked"))};return document.addEventListener("securitypolicyviolation",T),()=>document.removeEventListener("securitypolicyviolation",T)},[e]),H(()=>{if(r!=="open")return;let T=window.setInterval(()=>{let A=n.current;A&&!A.closed||(s("closed"),f(!1),d(null),m(!1),x("window closed"))},1e3);return()=>window.clearInterval(T)},[r,x]);let b=Y(T=>new Promise((A,k)=>{if(!w.current){k(new Error("not connected"));return}let O=Fs();if(!C("annotation",{...T,requestId:O})){k(new Error("no agent window"));return}let M=window.setTimeout(()=>{S.current.delete(O),k(new Error("no answer"))},Us);S.current.set(O,{resolve:A,reject:k,timer:M})}),[C]),I=Y(()=>{if(!e)return;let T=n.current;if(T&&!T.closed){T.focus();return}let A=Math.min(820,(window.screen.availHeight||860)-40),k=Math.max(0,(window.screenX||0)+window.outerWidth-di-24),O=Math.max(0,(window.screenY||0)+24),M=window.open(Sn(e),"faaaster-agent","popup,width="+di+",height="+A+",left="+k+",top="+O);if(!M){console.warn("[faaaster-annotate] the browser refused the agent window"),s("refused");return}n.current=M,s("open")},[e]);return{frameRef:t,mode:o,detached:r,connected:l,identity:l?c:null,busy:u,highlight:g,clearHighlight:()=>_(null),post:C,openWindow:I,writeAnnotation:b}}function hi(e){H(()=>{if(e)return ui(h.agentLeaveConfirm)},[e])}function Hs(e){if(e.el){if(!e.el.isConnected)return null;let r=e.el.getBoundingClientRect();return{left:r.left,top:r.top,width:r.width,height:r.height}}let{x:t,y:n,width:o,height:i}=e.rect;return{left:t-window.scrollX,top:n-window.scrollY,width:o,height:i}}function mi({target:e,onDone:t}){let[n,o]=E(null);return H(()=>{if(!e)return;if(e.el)e.el.scrollIntoView({behavior:"smooth",block:"center"});else{let{x:l,y:f,width:c,height:d}=e.rect;window.scrollTo({left:Math.max(0,l+c/2-window.innerWidth/2),top:Math.max(0,f+d/2-window.innerHeight/2),behavior:"smooth"})}let i=0,r=()=>{o(Hs(e)),i=requestAnimationFrame(r)};r();let s=window.setTimeout(t,Os);return()=>{cancelAnimationFrame(i),window.clearTimeout(s)}},[e]),!e||!n?null:a("div",{class:"fa-agent-highlight",style:{left:n.left+"px",top:n.top+"px",width:n.width+"px",height:n.height+"px"}})}function gi({site:e,channel:t,load:n,picking:o,onPick:i,notice:r}){let s=t.connected;return a("div",{class:"fa-agent-body",children:[s&&a("div",{class:"fa-agent-show",children:[a("span",{children:h.agentShow}),a("button",{type:"button",class:"fa-chip"+(o==="pin"?" fa-chip-active":""),onClick:()=>i(o==="pin"?null:"pin"),children:[a(Et,{})," ",h.agentShowElement]}),a("button",{type:"button",class:"fa-chip"+(o==="region"?" fa-chip-active":""),onClick:()=>i(o==="region"?null:"region"),children:[a(Le,{})," ",h.agentShowRegion]})]}),o&&a("p",{class:"fa-agent-note",role:"status",children:o==="pin"?h.agentPickPin:h.agentPickRegion}),r&&!o&&a("p",{class:"fa-agent-note",role:"status",children:r}),t.mode==="frame"&&n&&a("iframe",{ref:t.frameRef,class:"fa-agent-frame",src:Sn(e),title:h.agent}),t.mode==="blocked"&&a("div",{class:"fa-agent-detached",children:[a("p",{children:t.detached==="open"?h.agentWindowOpen:t.detached==="closed"?h.agentWindowClosed:t.detached==="refused"?h.agentWindowRefused:h.agentBlocked}),a("button",{type:"button",class:"fa-btn fa-btn-primary",onClick:t.openWindow,children:[a(Ct,{})," ",t.detached==="open"?h.agentWindowFocus:h.agentWindowOpenButton]})]})]})}function zs(){let e=uo(),t=$.wpUser&&$.wpEmail?{name:$.wpUser,email:$.wpEmail}:e.username&&e.email?{name:e.username,email:e.email}:null,n=$.forcedAnnotate==="true"?"comment":$.forcedAnnotate==="false"?"browse":e.annotateMode?"comment":"browse";return{cookie:e,identity:t,mode:n}}var Ht={color:"#f43f5e",width:3},Nt=24,Ws=64,Bs=1200;function je(e){try{return e()}catch(t){console.warn("[faaaster-annotate] context skipped",t);return}}function Vs(e){let t=1,n=e.map(i=>pn(i,t)),o=()=>n.reduce((i,r)=>i+r.length,0);for(;o()>Bs&&t<64;)t*=2,n=e.map(i=>pn(i,t));return n}function Cn(e,t,n){let o=rr(e),i=document.documentElement,r=Math.max(0,Math.floor(o.left-Nt)),s=Math.max(0,Math.floor(o.top-Nt)),l=Math.min(i.scrollWidth,Math.ceil(o.left+o.width+Nt)),f=Math.min(i.scrollHeight,Math.ceil(o.top+o.height+Nt)),c={left:r,top:s,width:Math.max(1,l-r),height:Math.max(1,f-s)},d={left:r-window.scrollX,top:s-window.scrollY,width:c.width,height:c.height},u=e[e.length-1][0],m={x:u.x-window.scrollX,y:u.y-window.scrollY},g=xt(d,"drawing",m);return{kind:"drawing",el:g.el,anchor:g,area:c,strokes:e,forms:t,originals:n,shape:{w:c.width,h:c.height,color:Ht.color,width:Ht.width,strokes:Vs(e).map(_=>nr(_,r,s)),forms:t},context:je(()=>vt(g.el,d))}}function $s(e){return e instanceof Element&&!!e.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')}function Xs(e,t){let[n,o]=E({}),i=W(new Map),r=W(0),s=Y(()=>{r.current=0;let f=i.current,c={};for(let d of e){let u=f.get(d.id);(u===void 0||u&&!u.el.isConnected)&&(u=gn(d),f.set(d.id,u));let m=u?wn(u):null;c[d.id]=m?{...m,legacy:u.legacy}:null}if(t&&t.kind==="pin"){let d=t.el.isConnected?t.el.getBoundingClientRect():null;c.__draft=d?{x:d.left+d.width*t.anchor.relX,y:d.top+d.height*t.anchor.relY}:null}else if(t){let{frag:d}=t.anchor;c.__draft=t.el.isConnected?wn({el:t.el,relX:d.x,relY:d.y,relW:d.w,relH:d.h}):null}o(c)},[e,t]),l=Y(()=>{r.current||(r.current=requestAnimationFrame(s))},[s]);return H(()=>{i.current=new Map,s()},[s]),H(()=>{window.addEventListener("scroll",l,{capture:!0,passive:!0}),window.addEventListener("resize",l);let f=new MutationObserver(l);f.observe(document.body,{subtree:!0,childList:!0,attributes:!0});let c=new ResizeObserver(l);return c.observe(document.body),()=>{window.removeEventListener("scroll",l,{capture:!0}),window.removeEventListener("resize",l),f.disconnect(),c.disconnect(),r.current&&cancelAnimationFrame(r.current)}},[l]),n}function yi(){let e=ze(zs,[]),[t,n]=E([]),[o,i]=E(!0),[r,s]=E(e.mode),[l,f]=E(e.identity),[c,d]=E(!0),u=ze(()=>ni()?ti():null,[]),[m,g]=E(()=>!!u&&Ft()),[_,w]=E(()=>u&&Ft()?"agent":"tasks"),[S,x]=E(!1),[C,b]=E(null),[I,T]=E(null),A=pi(u);hi(A.busy);let k=A.identity||l,O=W(null);O.current=A.connected?A.writeAnnotation:null;let[M,D]=E(null),[L,z]=E(null),[J,Q]=E("pin"),[K,P]=E(!1),[ee,Oe]=E(e.cookie.showIntro),[le,Z]=E(!0),q=Xs(t,L);H(()=>{u&&m&&_==="agent"&&x(!0)},[u,m,_]),H(()=>{if(!I)return;let p=window.setTimeout(()=>T(null),5e3);return()=>window.clearTimeout(p)},[I]),H(()=>{tn({username:l?l.name:!1,email:l?l.email:!1,annotateMode:r==="comment",showIntro:ee,disabled:!1})},[l,r,ee]),H(()=>{nn().then(p=>n(Se(p))).catch(p=>console.error("[faaaster-annotate] load failed",p)).finally(()=>i(!1))},[]),H(()=>{let p=y=>{if(L&&L.kind==="drawing"&&(y.metaKey||y.ctrlKey)&&!y.shiftKey&&y.key.toLowerCase()==="z"&&!$s(y.composedPath()[0])){y.preventDefault(),Rn();return}y.key==="Escape"&&(C?b(null):L?z(null):M?D(null):m&&g(!1))};return document.addEventListener("keydown",p),()=>document.removeEventListener("keydown",p)},[C,L,M,m]);let X=W(t);X.current=t;let _e=W(new Set),Ue=W(new Set),G=W(new Set),ve=W(Promise.resolve()),En=W(!0),Ke=Y(p=>{let y=p(X.current);X.current=y,n(y)},[]),Ge=Y(async()=>{let p=await nn(),y=Ro(p,X.current,_e.current,Ue.current,G.current);JSON.stringify(y)!==JSON.stringify(X.current)&&(X.current=y,n(y))},[]),Tn=Y(async()=>{try{await Ge()}catch{}await go(X.current)},[Ge]),zt=Y((p,y)=>{y!=null&&Ke(v=>v.map(R=>R.id===p&&R.number!==y?{...R,number:y}:R))},[Ke]),In=Y(async p=>{let y=O.current;if(y)try{if(p.type==="delete")await y({op:"delete",url:se,id:p.id});else{let v=X.current.find(U=>U.id===p.id);if(!v)return;let R=await y({op:"upsert",url:se,annotation:v});zt(p.id,R.number)}return}catch(v){console.warn("[faaaster-annotate] the agent did not write the note, the site's relay does",v)}if(En.current)try{if(p.type==="delete")await mo(p.id);else{let v=X.current.find(R=>R.id===p.id);if(v){let R=await ho(v);R&&zt(p.id,R.number)}}return}catch(v){if(!v.unsupported)throw v;En.current=!1}await Tn()},[Tn,zt]),ce=Y((p,y)=>{Ke(p),y.type==="delete"?Ue.current.add(y.id):_e.current.add(y.id),ve.current=ve.current.then(()=>In(y)).catch(v=>console.error("[faaaster-annotate] save failed",v))},[Ke,In]);H(()=>{if(!$.pollInterval)return;let p=setInterval(()=>{document.visibilityState==="visible"&&(ve.current=ve.current.then(()=>Ge().catch(()=>{})))},$.pollInterval);return()=>clearInterval(p)},[Ge]);let Wt=Y(()=>k?!0:(P(!0),!1),[k]),_i=p=>{s(p),z(null),p==="comment"?(Oe(!1),k||P(!0)):D(null)},vi=p=>{Q(p),z(null)},ki=p=>{b(p),T(null),p&&(z(null),D(null),window.innerWidth<640&&g(!1))},An=async(p,y)=>{b(null),w("agent"),g(!0);let v=null;try{let{blob:U}=await hn(p),we=await fi(U);we.length<=ei?v=we:console.warn("[faaaster-annotate] agent capture too large",{length:we.length})}catch(U){console.warn("[faaaster-annotate] agent capture skipped",U)}let R=A.post("context",{url:window.location.href,title:document.title||null,context:y||{v:1},capture:v});R||console.warn("[faaaster-annotate] the agent is not reachable"),T(R?h.agentContextSent:h.agentContextFailed)},Si=(p,y,v,R)=>{if(C){An({kind:"pin",el:p,relX:R.relX,relY:R.relY},je(()=>_n(p,y,v)));return}Wt()&&(D(null),z({kind:"pin",el:p,anchor:R,context:je(()=>_n(p,y,v))}))},Ci=p=>{if(C){let v=xt(p,"region");An({kind:"region",area:{left:p.left+window.scrollX,top:p.top+window.scrollY,width:p.width,height:p.height}},je(()=>vt(v.el,p)));return}if(!Wt())return;D(null);let y=xt(p,"region");z({kind:"region",el:y.el,anchor:y,context:je(()=>vt(y.el,p))})},Ei=(p,y)=>{Wt()&&(D(null),z(v=>{let R=v&&v.kind==="drawing"?v:{strokes:[],forms:[],originals:[]};return R.strokes.length>=Ws?v:Cn([...R.strokes,p],[...R.forms,y?"ellipse":"stroke"],[...R.originals,y])}))},Rn=()=>{z(p=>{if(!p||p.kind!=="drawing")return p;let y=p.strokes.length-1;if(p.originals[y]){let v=p.strokes.slice(),R=p.forms.slice(),U=p.originals.slice();return v[y]=U[y],R[y]="stroke",U[y]=null,Cn(v,R,U)}return y<=0?null:Cn(p.strokes.slice(0,-1),p.forms.slice(0,-1),p.originals.slice(0,-1))})},Ti=Y((p,y)=>{hn(y).then(({blob:v,width:R,height:U})=>{let we=v.type==="image/webp"?"webp":"jpg",Pi=new File([v],"capture-"+p.replace("#","")+"."+we,{type:v.type});return ct(Pi).then(Di=>{ce(Li=>Li.map(Bt=>Bt.id===p?vo(Bt,{url:Di.url,w:R,h:U}):Bt),{type:"upsert",id:p})})}).catch(v=>{v&&v.unsupported?Z(!1):console.warn("[faaaster-annotate] screenshot skipped",v)})},[ce]),Ii=(p,y)=>{if(!L||!k)return;let v=xo({text:p,creator:k,anchor:L.anchor,attachments:y,context:L.context,shape:L.kind==="drawing"?L.shape:void 0}),R={kind:"pin",el:L.el,relX:L.anchor.relX,relY:L.anchor.relY};if(L.kind==="region"){let U=q.__draft&&q.__draft.box;U&&(R={kind:"region",area:{left:U.left+window.scrollX,top:U.top+window.scrollY,width:U.width,height:U.height}})}else L.kind==="drawing"&&(R={kind:"drawing",area:L.area,drawing:{strokes:L.strokes,color:Ht.color,width:Ht.width}});z(null),ce(U=>Se([...U,v]),{type:"upsert",id:v.id}),D(v.id),le&&Ti(v.id,R)},Mn=(p,y,v)=>{k&&ce(R=>R.map(U=>U.id===p?bo(U,y,k,v):U),{type:"upsert",id:p})},Pn=(p,y)=>{ce(v=>v.map(R=>R.id===p?_o(R,y):R),{type:"upsert",id:p})},Ai=p=>{window.confirm(h.deleteConfirm)&&(D(null),ce(y=>Se(y.filter(v=>v.id!==p)),{type:"delete",id:p}))},Dn=(p,y,v)=>{ce(R=>R.map(U=>U.id===p?ko(U,y,v):U),{type:"upsert",id:p})},Ln=(p,y)=>{G.current.add(p+"::"+y),ce(v=>v.map(R=>R.id===p?So(R,y):R),{type:"upsert",id:p})},Ri=(p,y)=>{f({name:p,email:y}),P(!1),yo(p,y)},On=p=>{window.innerWidth<640&&g(!1);let y=t.find(U=>U.id===p);if(!y)return;let v=gn(y);if(!v)return;let R=yn(v);if(R&&!v.fixed){let we=R.height<window.innerHeight-160?R.top+R.height/2-window.innerHeight/2:R.top-80;window.scrollBy({top:we,behavior:"smooth"})}else R||v.el.scrollIntoView({behavior:"smooth",block:"center"});d(!0),window.setTimeout(()=>D(p),350)};H(()=>{if(o)return;let p=/#fa=([^&]+)/.exec(window.location.hash);if(!p)return;let y=decodeURIComponent(p[1]);X.current.find(v=>v.id===y)&&On(y)},[o]);let Mi=()=>{tn({username:l?l.name:!1,email:l?l.email:!1,annotateMode:!1,showIntro:!1,disabled:!0});let p=new URL(window.location.href);p.searchParams.delete("t"),window.location.href=p.href},ye=t.find(p=>p.id===M),Un=M?q[M]:null;return a("div",{class:"fa-root",children:[a(Nr,{active:!!C||r==="comment"&&!K&&(!L||J==="draw"&&L.kind==="drawing"),tool:C||J,onPick:Si,onRegion:Ci,onStroke:Ei}),c&&a(Wr,{annotations:t,positions:q,openId:M,draft:L,draftPos:L?q.__draft:null}),c&&a(Hr,{annotations:t,positions:q,openId:M,onOpen:p=>{z(null),D(p===M?null:p)},draftPos:L?q.__draft:null}),L&&q.__draft&&a(qr,{pos:q.__draft,onSubmit:Ii,onCancel:()=>z(null),uploadsEnabled:le,onUploadUnsupported:()=>Z(!1),drawing:L.kind==="drawing",onUndo:Rn}),ye&&Un&&a(Xr,{annotation:ye,pos:Un,identity:k,onReply:(p,y)=>Mn(ye.id,p,y),onStatus:p=>Pn(ye.id,p),onDelete:()=>Ai(ye.id),onEditComment:(p,y)=>Dn(ye.id,p,y),onDeleteComment:p=>Ln(ye.id,p),onClose:()=>D(null),uploadsEnabled:le,onUploadUnsupported:()=>Z(!1)}),c&&a(Gr,{positions:q}),A.highlight&&a(mi,{target:A.highlight,onDone:A.clearHighlight}),a(Yr,{open:m,tab:_,onTab:w,agentBusy:A.busy,agent:u?a(gi,{site:u,channel:A,load:S,picking:C,onPick:ki,notice:I}):null,annotations:t,positions:q,activeId:M,identity:k,onSelect:On,onReply:Mn,onStatus:Pn,onEditComment:Dn,onDeleteComment:Ln,onClose:()=>g(!1)}),ee&&r!=="comment"&&a(Kr,{onDismiss:()=>Oe(!1)}),K&&a(jr,{onLogin:Ri,onCancel:()=>{P(!1),s("browse")}}),a(Or,{mode:r,onMode:_i,tool:J,onTool:vi,pinsVisible:c,onTogglePins:()=>d(!c),sidebarOpen:m&&_==="tasks",onToggleSidebar:()=>{m&&_==="tasks"?g(!1):(w("tasks"),g(!0))},agent:!!u,agentOpen:m&&_==="agent",agentBusy:A.busy,onToggleAgent:()=>{m&&_==="agent"?g(!1):(w("agent"),g(!0))},count:t.length,loading:o,onDisable:Mi})]})}var wi=`/* All styles live inside the shadow root \u2014 they cannot leak into the page,
   and the page theme cannot leak in. */

:host {
  all: initial;
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  pointer-events: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter,
    "Helvetica Neue", Arial, sans-serif;
  font-size: 14px;
  line-height: 1.45;
  color: #1f2330;
  --fa-accent: #4f46e5;
  --fa-accent-dark: #4338ca;
  --fa-surface: #ffffff;
  --fa-border: #e5e7eb;
  --fa-muted: #6b7280;
  --fa-shadow: 0 10px 30px rgba(17, 24, 39, 0.18), 0 2px 8px rgba(17, 24, 39, 0.1);
  --fa-radius: 12px;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

button {
  font: inherit;
  background: none;
  border: none;
  cursor: pointer;
  color: inherit;
}

/* ---------- capture overlay ---------- */

.fa-capture {
  position: fixed;
  inset: 0;
  pointer-events: auto;
  cursor: crosshair;
}

.fa-highlight {
  position: fixed;
  pointer-events: none;
  border: 2px solid var(--fa-accent);
  border-radius: 4px;
  background: rgba(79, 70, 229, 0.08);
  transition: all 60ms linear;
}

.fa-capture.fa-tool-region,
.fa-capture.fa-tool-draw {
  touch-action: none;
}

.fa-region-live {
  position: fixed;
  pointer-events: none;
  border: 2px dashed var(--fa-accent);
  border-radius: 4px;
  background: rgba(79, 70, 229, 0.08);
}

.fa-live-stroke {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.fa-live-stroke path {
  fill: none;
  stroke: var(--fa-accent);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* ---------- zones & drawings ---------- */

.fa-shapes {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
}

.fa-shape {
  opacity: 0.75;
}

.fa-shape-rect {
  fill: var(--fa-pin-color, var(--fa-accent));
  fill-opacity: 0.05;
  stroke: var(--fa-pin-color, var(--fa-accent));
  stroke-width: 2;
  stroke-dasharray: 6 4;
}

.fa-shape path {
  fill: none;
  stroke: var(--fa-pin-color, var(--fa-accent));
  stroke-linecap: round;
  stroke-linejoin: round;
}

.fa-shape-open {
  opacity: 1;
}

.fa-shape-open .fa-shape-rect {
  fill-opacity: 0.1;
}

.fa-shape-done {
  opacity: 0.4;
}

.fa-shape-draft {
  --fa-pin-color: var(--fa-accent);
}

/* ---------- pins ---------- */

.fa-pins {
  position: fixed;
  inset: 0;
  pointer-events: none;
}

.fa-pin {
  position: fixed;
  pointer-events: auto;
  width: 30px;
  height: 30px;
  transform: translate(-50%, -100%);
  background: var(--fa-pin-color, var(--fa-accent));
  color: #fff;
  font-weight: 700;
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #fff;
  border-radius: 50% 50% 50% 0;
  box-shadow: 0 3px 10px rgba(17, 24, 39, 0.35);
  transition: transform 120ms ease;
}

.fa-pin:hover,
.fa-pin-open {
  transform: translate(-50%, -100%) scale(1.18);
  z-index: 2;
}

.fa-pin-done {
  opacity: 0.55;
}

.fa-pin-draft {
  background: var(--fa-accent);
  animation: fa-pop 160ms ease;
}

@keyframes fa-pop {
  from {
    transform: translate(-50%, -100%) scale(0.4);
  }
  to {
    transform: translate(-50%, -100%) scale(1);
  }
}

/* ---------- popover (composer & thread) ---------- */

.fa-popover {
  position: fixed;
  pointer-events: auto;
  width: 320px;
  background: var(--fa-surface);
  border-radius: var(--fa-radius);
  box-shadow: var(--fa-shadow);
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  animation: fa-fade 140ms ease;
}

@keyframes fa-fade {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.fa-sheet {
  left: 12px !important;
  right: 12px;
  bottom: 84px;
  width: auto;
  max-height: 60vh;
}

.fa-textarea {
  width: 100%;
  resize: vertical;
  border: 1px solid var(--fa-border);
  border-radius: 8px;
  padding: 8px 10px;
  font: inherit;
  color: inherit;
  background: #fff;
  min-height: 38px;
}

.fa-textarea:focus {
  outline: 2px solid var(--fa-accent);
  outline-offset: -1px;
  border-color: transparent;
}

.fa-popover-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.fa-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border-radius: 8px;
  padding: 7px 14px;
  font-weight: 600;
  font-size: 13px;
}

.fa-btn-primary {
  background: var(--fa-accent);
  color: #fff;
}

.fa-btn-primary:hover {
  background: var(--fa-accent-dark);
}

.fa-btn-primary:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.fa-btn-ghost {
  color: var(--fa-muted);
}

.fa-btn-ghost:hover {
  background: #f3f4f6;
}

.fa-btn-round {
  padding: 8px;
  border-radius: 50%;
}

.fa-actions-spacer {
  flex: 1;
}

/* ---------- attachments ---------- */

.fa-attach-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.fa-attach-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  border: 1px solid var(--fa-border);
  border-radius: 8px;
  padding: 3px 6px;
  font-size: 12px;
  color: var(--fa-muted);
  background: #f9fafb;
}

.fa-attach-chip img {
  width: 22px;
  height: 22px;
  object-fit: cover;
  border-radius: 4px;
}

.fa-attach-chip button {
  display: flex;
  color: var(--fa-muted);
}

.fa-attach-chip button:hover {
  color: #ef4444;
}

.fa-attach-chip button svg {
  width: 12px;
  height: 12px;
}

.fa-attach-name {
  max-width: 140px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fa-attachments {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 6px;
}

.fa-attach-thumbs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.fa-attach-thumbs img {
  width: 64px;
  height: 64px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid var(--fa-border);
  display: block;
}

.fa-attach-thumbs a:hover img {
  border-color: var(--fa-accent);
}

.fa-attach-file {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--fa-accent);
  text-decoration: none;
  border: 1px solid var(--fa-border);
  border-radius: 8px;
  padding: 4px 8px;
  background: #f9fafb;
}

.fa-attach-file:hover {
  border-color: var(--fa-accent);
}

.fa-attach-size {
  color: var(--fa-muted);
}

.fa-busy {
  opacity: 0.5;
  animation: fa-pulse 0.8s infinite alternate;
}

/* ---------- screenshot ---------- */

.fa-screenshot {
  display: block;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--fa-border);
  line-height: 0;
}

.fa-screenshot img {
  width: 100%;
  max-height: 110px;
  object-fit: cover;
  object-position: top;
  display: block;
}

.fa-screenshot:hover {
  border-color: var(--fa-accent);
}

/* ---------- thread ---------- */

.fa-thread-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.fa-thread-index {
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 50% 50% 50% 0;
  background: var(--fa-pin-color, var(--fa-accent));
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fa-status-select {
  flex: 1;
  border: 1px solid var(--fa-border);
  border-radius: 8px;
  padding: 5px 8px;
  font: inherit;
  font-size: 13px;
  background: #fff;
  color: inherit;
  cursor: pointer;
}

.fa-thread-comments {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 40vh;
  overflow-y: auto;
  padding: 2px 0;
}

.fa-comment {
  display: flex;
  gap: 8px;
}

.fa-avatar {
  flex: none;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #eef2ff;
  color: var(--fa-accent);
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fa-comment-main {
  flex: 1;
  min-width: 0;
}

.fa-comment-meta {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.fa-comment-author {
  font-weight: 600;
  font-size: 13px;
}

.fa-comment-meta time {
  color: var(--fa-muted);
  font-size: 12px;
}

.fa-comment-text {
  white-space: pre-wrap;
  word-wrap: break-word;
  font-size: 13px;
  color: #374151;
}

.fa-thread-reply {
  display: flex;
  align-items: flex-end;
  gap: 8px;
}

.fa-thread-reply .fa-textarea {
  flex: 1;
}

.fa-info-panel {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--fa-muted);
  background: #f9fafb;
  border: 1px solid var(--fa-border);
  border-radius: 8px;
  padding: 6px 8px;
}

.fa-device {
  display: inline-flex;
  align-items: center;
  color: var(--fa-muted);
}

.fa-copied {
  color: #10b981 !important;
}

.fa-comment-tools {
  display: none;
  gap: 2px;
  margin-left: auto;
}

.fa-comment:hover .fa-comment-tools {
  display: inline-flex;
}

.fa-comment-tools button {
  display: flex;
  padding: 2px;
  color: var(--fa-muted);
  border-radius: 4px;
}

.fa-comment-tools button:hover {
  color: var(--fa-accent);
  background: #eef2ff;
}

.fa-comment-edit {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  margin-top: 2px;
}

.fa-comment-edit .fa-textarea {
  flex: 1;
  font-size: 13px;
}

.fa-comment-edit-actions {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.fa-comment-edit-actions button {
  display: flex;
  padding: 4px;
  border-radius: 6px;
  color: var(--fa-muted);
}

.fa-comment-edit-actions button:hover {
  background: #f3f4f6;
}

.fa-comment-edit-actions .fa-edit-save {
  color: #fff;
  background: var(--fa-accent);
}

.fa-comment-edit-actions .fa-edit-save:hover {
  background: var(--fa-accent-dark);
}

/* ---------- offscreen indicators ---------- */

.fa-offscreen {
  position: fixed;
  pointer-events: auto;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 4px;
  background: var(--fa-surface);
  color: var(--fa-accent);
  font-size: 12px;
  font-weight: 700;
  border-radius: 999px;
  box-shadow: var(--fa-shadow);
  padding: 5px 10px;
}

.fa-offscreen:hover {
  background: #eef2ff;
}

.fa-offscreen-top {
  top: 12px;
}

.fa-offscreen-bottom {
  bottom: 72px;
}

/* ---------- toolbar ---------- */

.fa-toolbar {
  position: fixed;
  pointer-events: auto;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--fa-surface);
  border-radius: 999px;
  box-shadow: var(--fa-shadow);
  padding: 6px;
}

.fa-toolbar-modes {
  display: flex;
  background: #f3f4f6;
  border-radius: 999px;
  padding: 3px;
}

.fa-mode-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 13px;
  color: var(--fa-muted);
}

.fa-mode-btn.fa-active {
  background: var(--fa-accent);
  color: #fff;
  box-shadow: 0 1px 4px rgba(17, 24, 39, 0.25);
}

.fa-tools {
  display: flex;
  gap: 2px;
}

.fa-composer-hint {
  font-size: 12px;
  color: var(--fa-muted);
}

.fa-kind {
  display: inline-flex;
  color: var(--fa-muted);
}

.fa-kind svg {
  width: 13px;
  height: 13px;
}

.fa-screenshot-area img {
  max-height: 180px;
  object-fit: contain;
  object-position: center;
  background: #f9fafb;
}

.fa-toolbar-sep {
  width: 1px;
  height: 22px;
  background: var(--fa-border);
}

.fa-icon-btn {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  color: var(--fa-muted);
}

.fa-icon-btn:hover {
  background: #f3f4f6;
  color: #1f2330;
}

.fa-icon-btn.fa-active {
  color: var(--fa-accent);
  background: #eef2ff;
}

.fa-icon-btn.fa-small {
  width: 28px;
  height: 28px;
}

.fa-quit:hover {
  color: #ef4444;
  background: #fef2f2;
}

.fa-badge {
  position: absolute;
  top: -2px;
  right: -2px;
  min-width: 16px;
  height: 16px;
  border-radius: 8px;
  background: var(--fa-accent);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
}

.fa-badge-loading {
  background: var(--fa-muted);
  animation: fa-pulse 1s infinite alternate;
}

@keyframes fa-pulse {
  from {
    opacity: 0.4;
  }
  to {
    opacity: 1;
  }
}

/* ---------- sidebar ---------- */

.fa-sidebar {
  position: fixed;
  pointer-events: auto;
  top: 0;
  right: 0;
  bottom: 0;
  width: 340px;
  max-width: 100vw;
  background: var(--fa-surface);
  box-shadow: var(--fa-shadow);
  display: flex;
  flex-direction: column;
  transform: translateX(105%);
  transition: transform 200ms ease;
}

.fa-sidebar-open {
  transform: none;
}

.fa-sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid var(--fa-border);
}

.fa-sidebar-header h2 {
  font-size: 16px;
  font-weight: 700;
}

.fa-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--fa-border);
}

.fa-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: 1px solid var(--fa-border);
  border-radius: 999px;
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 600;
  color: var(--fa-muted);
}

.fa-chip b {
  color: var(--fa-chip-color, var(--fa-accent));
}

.fa-chip-active {
  border-color: var(--fa-chip-color, var(--fa-accent));
  color: var(--fa-chip-color, var(--fa-accent));
  background: color-mix(in srgb, var(--fa-chip-color, var(--fa-accent)) 8%, white);
}

.fa-list {
  flex: 1;
  overflow-y: auto;
  list-style: none;
}

.fa-empty {
  padding: 24px 16px;
  color: var(--fa-muted);
  text-align: center;
}

.fa-item {
  display: flex;
  align-items: stretch;
  border-bottom: 1px solid #f3f4f6;
}

.fa-item-main {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  text-align: left;
  padding: 12px 0 12px 16px;
}

.fa-item-chevron {
  flex: none;
  display: flex;
  align-items: center;
  padding: 0 10px;
  color: var(--fa-muted);
}

.fa-item-chevron svg {
  transition: transform 150ms ease;
}

.fa-item-chevron.fa-open svg {
  transform: rotate(180deg);
}

.fa-item-chevron:hover {
  color: var(--fa-accent);
}

.fa-item-detail {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 0 16px 14px;
  border-bottom: 1px solid #f3f4f6;
  background: #fcfcfd;
}

.fa-item-detail .fa-thread-comments {
  max-height: none;
}

.fa-item-page {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: var(--fa-accent);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fa-scope {
  display: flex;
  background: #f3f4f6;
  border-radius: 999px;
  padding: 2px;
  font-size: 11px;
}

.fa-scope button {
  padding: 4px 10px;
  border-radius: 999px;
  font-weight: 600;
  color: var(--fa-muted);
}

.fa-scope .fa-scope-active {
  background: #fff;
  color: var(--fa-accent);
  box-shadow: 0 1px 3px rgba(17, 24, 39, 0.15);
}

/* ---------- agent panel ---------- */

.fa-sidebar-agent {
  width: 420px;
}

.fa-tabs {
  display: flex;
  gap: 4px;
}

.fa-tabs button {
  padding: 6px 10px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 700;
  color: var(--fa-muted);
}

.fa-tabs .fa-tab-active {
  color: #1f2330;
  background: #f3f4f6;
}

.fa-tab-busy {
  display: inline-block;
  width: 7px;
  height: 7px;
  margin-left: 6px;
  vertical-align: middle;
  border-radius: 50%;
  background: var(--fa-accent);
  animation: fa-pulse 1s infinite alternate;
}

.fa-agent,
.fa-agent-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.fa-agent-hidden {
  display: none;
}

.fa-agent-show {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  border-bottom: 1px solid var(--fa-border);
  font-size: 12px;
  color: var(--fa-muted);
}

.fa-agent-show svg {
  width: 14px;
  height: 14px;
}

.fa-agent-note {
  padding: 8px 16px;
  font-size: 12px;
  color: var(--fa-muted);
  background: #f9fafb;
  border-bottom: 1px solid var(--fa-border);
}

.fa-agent-frame {
  display: block;
  flex: 1;
  min-height: 0;
  width: 100%;
  border: 0;
}

.fa-agent-detached {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px 16px;
  color: var(--fa-muted);
}

.fa-agent-detached .fa-btn {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.fa-agent-highlight {
  position: fixed;
  pointer-events: none;
  border: 2px solid var(--fa-accent);
  border-radius: 6px;
  background: color-mix(in srgb, var(--fa-accent) 10%, transparent);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--fa-accent) 20%, transparent);
  animation: fa-fade 200ms ease;
}

.fa-item:hover {
  background: #f9fafb;
}

.fa-item-active {
  background: #eef2ff;
}

.fa-item-unlocated {
  opacity: 0.55;
  cursor: default;
}

.fa-item-pin {
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 50% 50% 50% 0;
  background: var(--fa-pin-color, var(--fa-accent));
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fa-item-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.fa-item-text {
  font-size: 13px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.fa-item-meta {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: var(--fa-muted);
}

.fa-item-replies {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.fa-item-replies svg {
  width: 12px;
  height: 12px;
}

.fa-item-status {
  flex: none;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: var(--fa-chip-color);
  border: 1px solid color-mix(in srgb, var(--fa-chip-color) 40%, white);
  background: color-mix(in srgb, var(--fa-chip-color) 8%, white);
  border-radius: 6px;
  padding: 2px 6px;
  margin-top: 2px;
}

/* ---------- modal ---------- */

.fa-modal-backdrop {
  position: fixed;
  inset: 0;
  pointer-events: auto;
  background: rgba(17, 24, 39, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.fa-modal {
  width: 360px;
  max-width: 100%;
  background: var(--fa-surface);
  border-radius: var(--fa-radius);
  box-shadow: var(--fa-shadow);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.fa-modal h3 {
  font-size: 16px;
}

.fa-modal p {
  color: var(--fa-muted);
  font-size: 13px;
}

.fa-modal label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
  font-weight: 600;
}

.fa-modal input {
  border: 1px solid var(--fa-border);
  border-radius: 8px;
  padding: 8px 10px;
  font: inherit;
}

.fa-modal input:focus {
  outline: 2px solid var(--fa-accent);
  outline-offset: -1px;
}

.fa-error {
  color: #ef4444;
  font-size: 12px;
}

/* ---------- intro ---------- */

.fa-intro {
  position: fixed;
  pointer-events: auto;
  bottom: 84px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 12px;
  width: 420px;
  max-width: calc(100vw - 24px);
  background: var(--fa-surface);
  border-radius: var(--fa-radius);
  box-shadow: var(--fa-shadow);
  padding: 14px;
}

.fa-intro-icon {
  flex: none;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #eef2ff;
  color: var(--fa-accent);
  display: flex;
  align-items: center;
  justify-content: center;
}

.fa-intro-body {
  flex: 1;
}

.fa-intro-body p {
  color: var(--fa-muted);
  font-size: 12px;
}

/* ---------- mobile ---------- */

@media (max-width: 639px) {
  .fa-mode-btn span {
    display: none;
  }

  .fa-mode-btn {
    padding: 6px 10px;
  }

  /* Comment mode adds the three tools: keep the bar inside a 320 px screen. */
  .fa-toolbar {
    gap: 3px;
    padding: 5px;
  }

  .fa-toolbar .fa-icon-btn {
    width: 32px;
    height: 32px;
  }

  .fa-sidebar {
    width: 100vw;
  }

  .fa-pin {
    width: 32px;
    height: 32px;
  }
}
`;var xi="faaaster-annotate-root";function bi(){if(document.getElementById(xi)||window!==window.top)return;let e=document.createElement("div");e.id=xi,document.body.appendChild(e);let t=e.attachShadow({mode:"open"}),n=document.createElement("style");n.textContent=wi,t.appendChild(n);let o=document.createElement("div");o.className="fa-app",t.appendChild(o),Jn(a(yi,{}),o)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",bi):bi();})();
