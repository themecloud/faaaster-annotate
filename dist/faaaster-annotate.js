(()=>{var rt,F,Wn,Oa,ce,Fn,Bn,Vn,Vt,Ze,Oe,$n,Yt,$t,Xt,Ua,tt={},nt=[],Fa=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,at=Array.isArray;function ae(e,t){for(var n in t)e[n]=t[n];return e}function jt(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Na(e,t,n){var o,a,r,s={};for(r in t)r=="key"?o=t[r]:r=="ref"?a=t[r]:s[r]=t[r];if(arguments.length>2&&(s.children=arguments.length>3?rt.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(r in e.defaultProps)s[r]===void 0&&(s[r]=e.defaultProps[r]);return Qe(e,s,o,a,null)}function Qe(e,t,n,o,a){var r={type:e,props:t,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a==null?++Wn:a,__i:-1,__u:0};return a==null&&F.vnode!=null&&F.vnode(r),r}function te(e){return e.children}function et(e,t){this.props=e,this.context=t}function ve(e,t){if(t==null)return e.__?ve(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?ve(e):null}function Ha(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,o=[],a=[],r=ae({},t);r.__v=t.__v+1,F.vnode&&F.vnode(r),Kt(e.__P,r,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,o,n==null?ve(t):n,!!(32&t.__u),a),r.__v=t.__v,r.__.__k[r.__i]=r,jn(o,r,a),t.__e=t.__=null,r.__e!=n&&Xn(r)}}function Xn(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Xn(e)}function Nn(e){(!e.__d&&(e.__d=!0)&&ce.push(e)&&!ot.__r++||Fn!=F.debounceRendering)&&((Fn=F.debounceRendering)||Bn)(ot)}function ot(){try{for(var e,t=1;ce.length;)ce.length>t&&ce.sort(Vn),e=ce.shift(),t=ce.length,Ha(e)}finally{ce.length=ot.__r=0}}function qn(e,t,n,o,a,r,s,l,f,c,d){var u,m,g,_,x,R,v,k=o&&o.__k||nt,b=t.length;for(f=za(n,t,k,f,b),u=0;u<b;u++)(g=n.__k[u])!=null&&(m=g.__i!=-1&&k[g.__i]||tt,g.__i=u,R=Kt(e,g,m,a,r,s,l,f,c,d),_=g.__e,g.ref&&m.ref!=g.ref&&(m.ref&&Gt(m.ref,null,g),d.push(g.ref,g.__c||_,g)),x==null&&_!=null&&(x=_),(v=!!(4&g.__u))||m.__k===g.__k?(f=Yn(g,f,e,v),v&&m.__e&&(m.__e=null)):typeof g.type=="function"&&R!==void 0?f=R:_&&(f=_.nextSibling),g.__u&=-7);return n.__e=x,f}function za(e,t,n,o,a){var r,s,l,f,c,d=n.length,u=d,m=0;for(e.__k=new Array(a),r=0;r<a;r++)(s=t[r])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[r]=Qe(null,s,null,null,null):at(s)?s=e.__k[r]=Qe(te,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[r]=Qe(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[r]=s,f=r+m,s.__=e,s.__b=e.__b+1,l=null,(c=s.__i=Wa(s,n,f,u))!=-1&&(u--,(l=n[c])&&(l.__u|=2)),l==null||l.__v==null?(c==-1&&(a>d?m--:a<d&&m++),typeof s.type!="function"&&(s.__u|=4)):c!=f&&(c==f-1?m--:c==f+1?m++:(c>f?m--:m++,s.__u|=4))):e.__k[r]=null;if(u)for(r=0;r<d;r++)(l=n[r])!=null&&!(2&l.__u)&&(l.__e==o&&(o=ve(l)),Gn(l,l));return o}function Yn(e,t,n,o){var a,r;if(typeof e.type=="function"){for(a=e.__k,r=0;a&&r<a.length;r++)a[r]&&(a[r].__=e,t=Yn(a[r],t,n,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=ve(e)),n.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Wa(e,t,n,o){var a,r,s,l=e.key,f=e.type,c=t[n],d=c!=null&&(2&c.__u)==0;if(c===null&&l==null||d&&l==c.key&&f==c.type)return n;if(o>(d?1:0)){for(a=n-1,r=n+1;a>=0||r<t.length;)if((c=t[s=a>=0?a--:r++])!=null&&!(2&c.__u)&&l==c.key&&f==c.type)return s}return-1}function Hn(e,t,n){t[0]=="-"?e.setProperty(t,n==null?"":n):e[t]=n==null?"":typeof n!="number"||Fa.test(t)?n:n+"px"}function Je(e,t,n,o,a){var r,s;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)n&&t in n||Hn(e.style,t,"");if(n)for(t in n)o&&n[t]==o[t]||Hn(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")r=t!=(t=t.replace($n,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+r]=n,n?o?n[Oe]=o[Oe]:(n[Oe]=Yt,e.addEventListener(t,r?Xt:$t,r)):e.removeEventListener(t,r?Xt:$t,r);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n==null?"":n;break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function zn(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[Ze]==null)t[Ze]=Yt++;else if(t[Ze]<n[Oe])return;return n(F.event?F.event(t):t)}}}function Kt(e,t,n,o,a,r,s,l,f,c){var d,u,m,g,_,x,R,v,k,b,T,L,D,A,O,w=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(f=!!(32&n.__u),r=[l=t.__e=n.__e]),(d=F.__b)&&d(t);e:if(typeof w=="function")try{if(v=t.props,k=w.prototype&&w.prototype.render,b=(d=w.contextType)&&o[d.__c],T=d?b?b.props.value:d.__:o,n.__c?R=(u=t.__c=n.__c).__=u.__E:(k?t.__c=u=new w(v,T):(t.__c=u=new et(v,T),u.constructor=w,u.render=Va),b&&b.sub(u),u.state||(u.state={}),u.__n=o,m=u.__d=!0,u.__h=[],u._sb=[]),k&&u.__s==null&&(u.__s=u.state),k&&w.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=ae({},u.__s)),ae(u.__s,w.getDerivedStateFromProps(v,u.__s))),g=u.props,_=u.state,u.__v=t,m)k&&w.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),k&&u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(k&&w.getDerivedStateFromProps==null&&v!==g&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(v,T),t.__v==n.__v||!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(v,u.__s,T)===!1){t.__v!=n.__v&&(u.props=v,u.state=u.__s,u.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(S){S&&(S.__=t)}),nt.push.apply(u.__h,u._sb),u._sb=[],u.__h.length&&s.push(u);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(v,u.__s,T),k&&u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(g,_,x)})}if(u.context=T,u.props=v,u.__P=e,u.__e=!1,L=F.__r,D=0,k)u.state=u.__s,u.__d=!1,L&&L(t),d=u.render(u.props,u.state,u.context),nt.push.apply(u.__h,u._sb),u._sb=[];else do u.__d=!1,L&&L(t),d=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++D<25);u.state=u.__s,u.getChildContext!=null&&(o=ae(ae({},o),u.getChildContext())),k&&!m&&u.getSnapshotBeforeUpdate!=null&&(x=u.getSnapshotBeforeUpdate(g,_)),A=d!=null&&d.type===te&&d.key==null?Kn(d.props.children):d,l=qn(e,at(A)?A:[A],t,n,o,a,r,s,l,f,c),u.base=t.__e,t.__u&=-161,u.__h.length&&s.push(u),R&&(u.__E=u.__=null)}catch(S){if(t.__v=null,f||r!=null)if(S.then){for(t.__u|=f?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;r[r.indexOf(l)]=null,t.__e=l}else{for(O=r.length;O--;)jt(r[O]);qt(t)}else t.__e=n.__e,t.__k=n.__k,S.then||qt(t);F.__e(S,t,n)}else r==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):l=t.__e=Ba(n.__e,t,n,o,a,r,s,f,c);return(d=F.diffed)&&d(t),128&t.__u?void 0:l}function qt(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(qt))}function jn(e,t,n){for(var o=0;o<n.length;o++)Gt(n[o],n[++o],n[++o]);F.__c&&F.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(r){r.call(a)})}catch(r){F.__e(r,a.__v)}})}function Kn(e){return typeof e!="object"||e==null||e.__b>0?e:at(e)?e.map(Kn):e.constructor!==void 0?null:ae({},e)}function Ba(e,t,n,o,a,r,s,l,f){var c,d,u,m,g,_,x,R=n.props||tt,v=t.props,k=t.type;if(k=="svg"?a="http://www.w3.org/2000/svg":k=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),r!=null){for(c=0;c<r.length;c++)if((g=r[c])&&"setAttribute"in g==!!k&&(k?g.localName==k:g.nodeType==3)){e=g,r[c]=null;break}}if(e==null){if(k==null)return document.createTextNode(v);e=document.createElementNS(a,k,v.is&&v),l&&(F.__m&&F.__m(t,r),l=!1),r=null}if(k==null)R===v||l&&e.data==v||(e.data=v);else{if(r=k=="textarea"&&v.defaultValue!=null?null:r&&rt.call(e.childNodes),!l&&r!=null)for(R={},c=0;c<e.attributes.length;c++)R[(g=e.attributes[c]).name]=g.value;for(c in R)g=R[c],c=="dangerouslySetInnerHTML"?u=g:c=="children"||c in v||c=="value"&&"defaultValue"in v||c=="checked"&&"defaultChecked"in v||Je(e,c,null,g,a);for(c in v)g=v[c],c=="children"?m=g:c=="dangerouslySetInnerHTML"?d=g:c=="value"?_=g:c=="checked"?x=g:l&&typeof g!="function"||R[c]===g||Je(e,c,g,R[c],a);if(d)l||u&&(d.__html==u.__html||d.__html==e.innerHTML)||(e.innerHTML=d.__html),t.__k=[];else if(u&&(e.innerHTML=""),qn(t.type=="template"?e.content:e,at(m)?m:[m],t,n,o,k=="foreignObject"?"http://www.w3.org/1999/xhtml":a,r,s,r?r[0]:n.__k&&ve(n,0),l,f),r!=null)for(c=r.length;c--;)jt(r[c]);l&&k!="textarea"||(c="value",k=="progress"&&_==null?e.removeAttribute("value"):_!=null&&(_!==e[c]||k=="progress"&&!_||k=="option"&&_!=R[c])&&Je(e,c,_,R[c],a),c="checked",x!=null&&x!=e[c]&&Je(e,c,x,R[c],a))}return e}function Gt(e,t,n){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){F.__e(a,n)}}function Gn(e,t,n){var o,a;if(F.unmount&&F.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||Gt(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(r){F.__e(r,t)}o.base=o.__P=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&Gn(o[a],t,n||typeof e.type!="function");n||jt(e.__e),e.__c=e.__=e.__e=void 0}function Va(e,t,n){return this.constructor(e,n)}function Jn(e,t,n){var o,a,r,s;t==document&&(t=document.documentElement),F.__&&F.__(e,t),a=(o=typeof n=="function")?null:n&&n.__k||t.__k,r=[],s=[],Kt(t,e=(!o&&n||t).__k=Na(te,null,[e]),a||tt,tt,t.namespaceURI,!o&&n?[n]:a?null:t.firstChild?rt.call(t.childNodes):null,r,!o&&n?n:a?a.__e:t.firstChild,o,s),jn(r,e,s)}rt=nt.slice,F={__e:function(e,t,n,o){for(var a,r,s;t=t.__;)if((a=t.__c)&&!a.__)try{if((r=a.constructor)&&r.getDerivedStateFromError!=null&&(a.setState(r.getDerivedStateFromError(e)),s=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),s=a.__d),s)return a.__E=a}catch(l){e=l}throw e}},Wn=0,Oa=function(e){return e!=null&&e.constructor===void 0},et.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=ae({},this.state),typeof e=="function"&&(e=e(ae({},n),this.props)),e&&ae(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),Nn(this))},et.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Nn(this))},et.prototype.render=te,ce=[],Bn=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Vn=function(e,t){return e.__v.__b-t.__v.__b},ot.__r=0,Vt=Math.random().toString(8),Ze="__d"+Vt,Oe="__a"+Vt,$n=/(PointerCapture)$|Capture$/i,Yt=0,$t=zn(!1),Xt=zn(!0),Ua=0;var Ue,B,Jt,Zn,Fe=0,io=[],V=F,Qn=V.__b,eo=V.__r,to=V.diffed,no=V.__c,oo=V.unmount,ro=V.__;function Qt(e,t){V.__h&&V.__h(B,e,Fe||t),Fe=0;var n=B.__H||(B.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function E(e){return Fe=1,$a(lo,e)}function $a(e,t,n){var o=Qt(Ue++,2);if(o.t=e,!o.__c&&(o.__=[n?n(t):lo(void 0,t),function(l){var f=o.__N?o.__N[0]:o.__[0],c=o.t(f,l);f!==c&&(o.__N=[c,o.__[1]],o.__c.setState({}))}],o.__c=B,!B.__f)){var a=function(l,f,c){if(!o.__c.__H)return!0;var d=o.__c.__H.__.filter(function(m){return m.__c});if(d.every(function(m){return!m.__N}))return!r||r.call(this,l,f,c);var u=o.__c.props!==l;return d.some(function(m){if(m.__N){var g=m.__[0];m.__=m.__N,m.__N=void 0,g!==m.__[0]&&(u=!0)}}),r&&r.call(this,l,f,c)||u};B.__f=!0;var r=B.shouldComponentUpdate,s=B.componentWillUpdate;B.componentWillUpdate=function(l,f,c){if(this.__e){var d=r;r=void 0,a(l,f,c),r=d}s&&s.call(this,l,f,c)},B.shouldComponentUpdate=a}return o.__N||o.__}function H(e,t){var n=Qt(Ue++,3);!V.__s&&so(n.__H,t)&&(n.__=e,n.u=t,B.__H.__h.push(n))}function z(e){return Fe=5,Ne(function(){return{current:e}},[])}function Ne(e,t){var n=Qt(Ue++,7);return so(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function q(e,t){return Fe=8,Ne(function(){return e},t)}function Xa(){for(var e;e=io.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(it),t.__h.some(Zt),t.__h=[]}catch(n){t.__h=[],V.__e(n,e.__v)}}}V.__b=function(e){B=null,Qn&&Qn(e)},V.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),ro&&ro(e,t)},V.__r=function(e){eo&&eo(e),Ue=0;var t=(B=e.__c).__H;t&&(Jt===B?(t.__h=[],B.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(it),t.__h.some(Zt),t.__h=[],Ue=0)),Jt=B},V.diffed=function(e){to&&to(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(io.push(t)!==1&&Zn===V.requestAnimationFrame||((Zn=V.requestAnimationFrame)||qa)(Xa)),t.__H.__.some(function(n){n.u&&(n.__H=n.u),n.u=void 0})),Jt=B=null},V.__c=function(e,t){t.some(function(n){try{n.__h.some(it),n.__h=n.__h.filter(function(o){return!o.__||Zt(o)})}catch(o){t.some(function(a){a.__h&&(a.__h=[])}),t=[],V.__e(o,n.__v)}}),no&&no(e,t)},V.unmount=function(e){oo&&oo(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(o){try{it(o)}catch(a){t=a}}),n.__H=void 0,t&&V.__e(t,n.__v))};var ao=typeof requestAnimationFrame=="function";function qa(e){var t,n=function(){clearTimeout(o),ao&&cancelAnimationFrame(t),setTimeout(e)},o=setTimeout(n,35);ao&&(t=requestAnimationFrame(n))}function it(e){var t=B,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),B=t}function Zt(e){var t=B;e.__c=e.__(),B=t}function so(e,t){return!e||e.length!==t.length||t.some(function(n,o){return n!==e[o]})}function lo(e,t){return typeof t=="function"?t(e):t}var ne=typeof window!="undefined"&&window.appConfig?window.appConfig:{},$={locale:ne.locale||"en_US",lang:(ne.locale||"").toLowerCase().startsWith("fr")?"fr":"en",wpUser:ne.user||null,wpEmail:ne.email||null,forcedAnnotate:ne.annotate,disabled:ne.disabled,restBase:(ne.restBase||"/wp-json").replace(/\/$/,""),pollInterval:typeof ne.pollInterval=="number"?ne.pollInterval:15e3,agent:ne.agent||null},ie=window.location.pathname.replace(/\//g,"%%"),co=(window.location.host+window.location.pathname).replace(/\//g,"-").replace(/\./g,"-"),oe=[{value:"Nouveau",key:"new",color:"#d63125"},{value:"En cours",key:"progress",color:"#0b6bcb"},{value:"\xC0 valider",key:"review",color:"#d9820b"},{value:"Valid\xE9",key:"done",color:"#14a89c"}],en="Nouveau";function fe(e){return oe.find(t=>t.value===e)||oe[0]}var fo="faaaster-annotate";function st(e){let t=document.cookie.split("; ").find(n=>n.startsWith(e+"="));return t?t.slice(e.length+1):void 0}function Ya(e,t,n){let o="";if(n){let a=new Date;a.setTime(a.getTime()+n*24*60*60*1e3),o="; expires="+a.toUTCString()}document.cookie=e+"="+(t||"")+o+"; path=/"}function uo(){let e=st(fo),t={};if(e)try{t=JSON.parse(e)}catch{t={}}return{username:t.username||!1,email:t.email||!1,annotateMode:t.annotateMode===!0,showIntro:t.showIntro!==!1,disabled:t.disabled===!0}}function tn(e){Ya(fo,JSON.stringify(e),30)}var ue=$.restBase+"/annotate/v1";async function po(e){let t=await fetch(e,{headers:{"Content-Type":"application/json"}});if(!t.ok)throw new Error("HTTP "+t.status);return t.json()}async function nn(){let e=await po(ue+"/annotations/?url="+ie);return Array.isArray(e)&&e.length>0?e:(e=await po(ue+"/annotations/?url="+co),Array.isArray(e)?e:[])}async function on(){let e=await fetch(ue+"/annotations/?scope=site",{headers:{"Content-Type":"application/json"}});if(!e.ok)throw lt(e.status);let t=await e.json();return Array.isArray(t)?t:[]}function lt(e){let t=new Error("HTTP "+e);return t.unsupported=e===404||e===405||e===410||e===501,t}async function ho(e){let t=await fetch(ue+"/annotation/?url="+ie,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});if(!t.ok)throw lt(t.status);return t.json()}async function mo(e){let t=await fetch(ue+"/annotation/?url="+ie+"&id="+encodeURIComponent(e),{method:"DELETE"});if(!t.ok)throw lt(t.status);return t.json()}async function ct(e){let t=new FormData;t.append("file",e,e.name);let n=await fetch(ue+"/upload/?url="+ie,{method:"POST",body:t});if(!n.ok)throw lt(n.status);return n.json()}async function go(e){let t=await fetch(ue+"/proxy/?url="+ie,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});if(!t.ok)throw new Error("HTTP "+t.status);return t.json()}async function yo(e,t){try{await fetch(ue+"/users/",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:e,email:t})})}catch{}}function ja(){return window.crypto&&crypto.randomUUID?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,e=>{let t=Math.random()*16|0;return(e==="x"?t:t&3|8).toString(16)})}function wo(e,t,n,o){let a=new Date().toISOString(),r={type:"TextualBody",purpose:n,value:e,creator:{id:t.email||t.name,name:t.name},created:a,modified:a};return o&&o.length&&(r.attachments=o),r}function Ka(e){let t=n=>Math.max(0,n).toFixed(4);if(e.frag){let{x:n,y:o,w:a,h:r}=e.frag;return`xywh=percent:${t(n)},${t(o)},${t(a)},${t(r)}`}return`xywh=percent:${t(e.relX)},${t(e.relY)},0,0`}function xo({text:e,creator:t,anchor:n,attachments:o,context:a,shape:r}){let l={kind:n.kind||"pin",fixed:n.fixed,viewport:{w:window.innerWidth,h:window.innerHeight},ua:navigator.userAgent};return a&&(l.context=a),r&&(l.shape=r),{"@context":"http://www.w3.org/ns/anno.jsonld",type:"Annotation",id:"#"+ja(),body:[wo(e,t,"commenting",o),{type:"TextualBody",purpose:"tagging",value:en}],target:{source:window.location.href,selector:[{type:"CssSelector",value:n.selector},{type:"FragmentSelector",conformsTo:"http://www.w3.org/TR/media-frags/",value:Ka(n)},...n.text?[{type:"TextQuoteSelector",exact:n.text}]:[]]},meta:l}}function bo(e,t,n,o){let a=e.body.slice(),r=a.findIndex(l=>l.purpose==="tagging"),s=wo(t,n,"commenting",o);return r===-1?a.push(s):a.splice(r,0,s),{...e,body:Eo(a)}}function _o(e,t){let n=!1,o=e.body.map(a=>a.purpose==="tagging"&&!n?(n=!0,{...a,value:t,modified:new Date().toISOString()}):a);return n||o.push({type:"TextualBody",purpose:"tagging",value:t}),{...e,body:Eo(o)}}function vo(e,t){return{...e,meta:{...e.meta||{},screenshot:t}}}function de(e){let t=e.creator||{};return(t.id||t.name||"?")+"|"+(e.created||"")}function ko(e,t,n){return{...e,body:e.body.map(o=>o.purpose==="commenting"&&de(o)===t?{...o,value:n,modified:new Date().toISOString()}:o)}}function So(e,t){return{...e,body:e.body.filter(n=>!(n.purpose==="commenting"&&de(n)===t))}}function Co(e,t){return!t||!e.creator?!1:e.creator.id===t.email||!e.creator.id&&e.creator.name===t.name}function Eo(e){return e.length&&e[0].purpose==="commenting"&&(e=e.slice(),e[0]={...e[0],modified:new Date().toISOString()}),e}function ut(e){return(e.body||[]).filter(t=>t.purpose==="commenting")}function re(e){let t=(e.body||[]).find(n=>n.purpose==="tagging");return t?t.value:en}function To(e){let t=(e.body||[])[0];return t&&t.creator?t.creator:{name:"?"}}function dt(e){let t=(e.body||[])[0]||{};return t.modified||t.created||0}function ft(e){return((e.body||[])[0]||{}).created||0}function ke(e){let t=e.slice().sort((n,o)=>new Date(ft(n))-new Date(ft(o)));return t.forEach((n,o)=>{n.index=o+1}),t}function Io(e){return(e.body||[]).filter(t=>t.purpose==="commenting")}function Ao(e){return(e.body||[]).find(t=>t.purpose==="tagging")||null}function Ga(e,t,n,o){let a=new Map;for(let r of[...t,...n]){let s=de(r);if(o.has(e+"::"+s))continue;let l=a.get(s);(!l||new Date(r.modified||r.created||0)>new Date(l.modified||l.created||0))&&a.set(s,r)}return Array.from(a.values()).sort((r,s)=>new Date(r.created||0)-new Date(s.created||0))}function Ja(e,t,n){let o=Ao(e),a=Ao(t);if(!o)return a;if(!a)return o;if(o.value===a.value)return a;let r=o.modified||o.created,s=a.modified||a.created;return r&&s?new Date(r)>new Date(s)?o:a:n?a:o}function Za(e,t,n,o){let a=Ga(t.id,Io(e),Io(t),o),r=Ja(e,t,n),s={...e.meta||{},...t.meta||{},screenshot:t.meta&&t.meta.screenshot||e.meta&&e.meta.screenshot||void 0};s.screenshot||delete s.screenshot;let l=t.number!=null?t.number:e.number;return{...t,number:l,meta:s,body:r?[...a,r]:a}}function Ro(e,t,n,o,a){let r=a||new Set,s=new Map;for(let l of e)!l||!l.id||o.has(l.id)||s.set(l.id,l);for(let l of t){let f=s.get(l.id);f?s.set(l.id,Za(f,l,n.has(l.id),r)):n.has(l.id)&&s.set(l.id,l)}return ke(Array.from(s.values()))}function Mo(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i))return e;let n=document.implementation.createHTMLDocument(),o=n.createElement("base"),a=n.createElement("a");return n.head.appendChild(o),n.body.appendChild(a),t&&(o.href=t),a.href=e,a.href}var Po=(()=>{let e=0,t=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(e+=1,`u${t()}${e}`)})();function ee(e){let t=[];for(let n=0,o=e.length;n<o;n++)t.push(e[n]);return t}var Se=null;function ht(e={}){return Se||(e.includeStyleProperties?(Se=e.includeStyleProperties,Se):(Se=ee(window.getComputedStyle(document.documentElement)),Se))}function pt(e,t){let o=(e.ownerDocument.defaultView||window).getComputedStyle(e).getPropertyValue(t);return o?parseFloat(o.replace("px","")):0}function Qa(e){let t=pt(e,"border-left-width"),n=pt(e,"border-right-width");return e.clientWidth+t+n}function ei(e){let t=pt(e,"border-top-width"),n=pt(e,"border-bottom-width");return e.clientHeight+t+n}function Do(e,t={}){let n=t.width||Qa(e),o=t.height||ei(e);return{width:n,height:o}}function He(e){return new Promise((t,n)=>{let o=new Image;o.onload=()=>{o.decode().then(()=>{requestAnimationFrame(()=>t(o))})},o.onerror=n,o.crossOrigin="anonymous",o.decoding="async",o.src=e})}async function ti(e){return Promise.resolve().then(()=>new XMLSerializer().serializeToString(e)).then(encodeURIComponent).then(t=>`data:image/svg+xml;charset=utf-8,${t}`)}async function Lo(e,t,n){let o="http://www.w3.org/2000/svg",a=document.createElementNS(o,"svg"),r=document.createElementNS(o,"foreignObject");return a.setAttribute("width",`${t}`),a.setAttribute("height",`${n}`),a.setAttribute("viewBox",`0 0 ${t} ${n}`),r.setAttribute("width","100%"),r.setAttribute("height","100%"),r.setAttribute("x","0"),r.setAttribute("y","0"),r.setAttribute("externalResourcesRequired","true"),a.appendChild(r),r.appendChild(e),ti(a)}var Y=(e,t)=>{if(e instanceof t)return!0;let n=Object.getPrototypeOf(e);return n===null?!1:n.constructor.name===t.name||Y(n,t)};function ni(e){let t=e.getPropertyValue("content");return`${e.cssText} content: '${t.replace(/'|"/g,"")}';`}function oi(e,t){return ht(t).map(n=>{let o=e.getPropertyValue(n),a=e.getPropertyPriority(n);return`${n}: ${o}${a?" !important":""};`}).join(" ")}function ri(e,t,n,o){let a=`.${e}:${t}`,r=n.cssText?ni(n):oi(n,o);return document.createTextNode(`${a}{${r}}`)}function Oo(e,t,n,o){let a=window.getComputedStyle(e,n),r=a.getPropertyValue("content");if(r===""||r==="none")return;let s=Po();try{t.className=`${t.className} ${s}`}catch{return}let l=document.createElement("style");l.appendChild(ri(s,n,a,o)),t.appendChild(l)}function Uo(e,t,n){Oo(e,t,":before",n),Oo(e,t,":after",n)}var Fo="application/font-woff",No="image/jpeg",ai={woff:Fo,woff2:Fo,ttf:"application/font-truetype",eot:"application/vnd.ms-fontobject",png:"image/png",jpg:No,jpeg:No,gif:"image/gif",tiff:"image/tiff",svg:"image/svg+xml",webp:"image/webp"};function ii(e){let t=/\.([^./]*?)$/g.exec(e);return t?t[1]:""}function Ce(e){let t=ii(e).toLowerCase();return ai[t]||""}function si(e){return e.split(/,/)[1]}function ze(e){return e.search(/^(data:)/)!==-1}function an(e,t){return`data:${t};base64,${e}`}async function sn(e,t,n){let o=await fetch(e,t);if(o.status===404)throw new Error(`Resource "${o.url}" not found`);let a=await o.blob();return new Promise((r,s)=>{let l=new FileReader;l.onerror=s,l.onloadend=()=>{try{r(n({res:o,result:l.result}))}catch(f){s(f)}},l.readAsDataURL(a)})}var rn={};function li(e,t,n){let o=e.replace(/\?.*/,"");return n&&(o=e),/ttf|otf|eot|woff2?/i.test(o)&&(o=o.replace(/.*\//,"")),t?`[${t}]${o}`:o}async function Ee(e,t,n){let o=li(e,t,n.includeQueryParams);if(rn[o]!=null)return rn[o];n.cacheBust&&(e+=(/\?/.test(e)?"&":"?")+new Date().getTime());let a;try{let r=await sn(e,n.fetchRequestInit,({res:s,result:l})=>(t||(t=s.headers.get("Content-Type")||""),si(l)));a=an(r,t)}catch(r){a=n.imagePlaceholder||"";let s=`Failed to fetch resource: ${e}`;r&&(s=typeof r=="string"?r:r.message),s&&console.warn(s)}return rn[o]=a,a}async function ci(e){let t=e.toDataURL();return t==="data:,"?e.cloneNode(!1):He(t)}async function fi(e,t){if(e.currentSrc){let r=document.createElement("canvas"),s=r.getContext("2d");r.width=e.clientWidth,r.height=e.clientHeight,s==null||s.drawImage(e,0,0,r.width,r.height);let l=r.toDataURL();return He(l)}let n=e.poster,o=Ce(n),a=await Ee(n,o,t);return He(a)}async function ui(e,t){var n;try{if(!((n=e==null?void 0:e.contentDocument)===null||n===void 0)&&n.body)return await We(e.contentDocument.body,t,!0)}catch{}return e.cloneNode(!1)}async function di(e,t){return Y(e,HTMLCanvasElement)?ci(e):Y(e,HTMLVideoElement)?fi(e,t):Y(e,HTMLIFrameElement)?ui(e,t):e.cloneNode(Ho(e))}var pi=e=>e.tagName!=null&&e.tagName.toUpperCase()==="SLOT",Ho=e=>e.tagName!=null&&e.tagName.toUpperCase()==="SVG";async function hi(e,t,n){var o,a;if(Ho(t))return t;let r=[];return pi(e)&&e.assignedNodes?r=ee(e.assignedNodes()):Y(e,HTMLIFrameElement)&&(!((o=e.contentDocument)===null||o===void 0)&&o.body)?r=ee(e.contentDocument.body.childNodes):r=ee(((a=e.shadowRoot)!==null&&a!==void 0?a:e).childNodes),r.length===0||Y(e,HTMLVideoElement)||await r.reduce((s,l)=>s.then(()=>We(l,n)).then(f=>{f&&t.appendChild(f)}),Promise.resolve()),t}function mi(e,t,n){let o=t.style;if(!o)return;let a=window.getComputedStyle(e);a.cssText?(o.cssText=a.cssText,o.transformOrigin=a.transformOrigin):ht(n).forEach(r=>{let s=a.getPropertyValue(r);Y(e,HTMLIFrameElement)&&r==="display"&&s==="inline"&&(s="block"),r==="d"&&t.getAttribute("d")&&(s=`path(${t.getAttribute("d")})`),o.setProperty(r,s,a.getPropertyPriority(r))})}function gi(e,t){Y(e,HTMLTextAreaElement)&&(t.innerHTML=e.value),Y(e,HTMLInputElement)&&t.setAttribute("value",e.value)}function yi(e,t){if(Y(e,HTMLSelectElement)){let n=t,o=Array.from(n.children).find(a=>e.value===a.getAttribute("value"));o&&o.setAttribute("selected","")}}function wi(e,t,n){return Y(t,Element)&&(mi(e,t,n),Uo(e,t,n),gi(e,t),yi(e,t)),t}async function xi(e,t){let n=e.querySelectorAll?e.querySelectorAll("use"):[];if(n.length===0)return e;let o={};for(let r=0;r<n.length;r++){let l=n[r].getAttribute("xlink:href");if(l){let f=e.querySelector(l),c=document.querySelector(l);!f&&c&&!o[l]&&(o[l]=await We(c,t,!0))}}let a=Object.values(o);if(a.length){let r="http://www.w3.org/1999/xhtml",s=document.createElementNS(r,"svg");s.setAttribute("xmlns",r),s.style.position="absolute",s.style.width="0",s.style.height="0",s.style.overflow="hidden",s.style.display="none";let l=document.createElementNS(r,"defs");s.appendChild(l);for(let f=0;f<a.length;f++)l.appendChild(a[f]);e.appendChild(s)}return e}async function We(e,t,n){return!n&&t.filter&&!t.filter(e)?null:Promise.resolve(e).then(o=>di(o,t)).then(o=>hi(e,o,t)).then(o=>wi(e,o,t)).then(o=>xi(o,t))}var zo=/url\((['"]?)([^'"]+?)\1\)/g,bi=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,_i=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function vi(e){let t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}function ki(e){let t=[];return e.replace(zo,(n,o,a)=>(t.push(a),n)),t.filter(n=>!ze(n))}async function Si(e,t,n,o,a){try{let r=n?Mo(t,n):t,s=Ce(t),l;if(a){let f=await a(r);l=an(f,s)}else l=await Ee(r,s,o);return e.replace(vi(t),`$1${l}$3`)}catch{}return e}function Ci(e,{preferredFontFormat:t}){return t?e.replace(_i,n=>{for(;;){let[o,,a]=bi.exec(n)||[];if(!a)return"";if(a===t)return`src: ${o};`}}):e}function ln(e){return e.search(zo)!==-1}async function mt(e,t,n){if(!ln(e))return e;let o=Ci(e,n);return ki(o).reduce((r,s)=>r.then(l=>Si(l,s,t,n)),Promise.resolve(o))}async function Te(e,t,n){var o;let a=(o=t.style)===null||o===void 0?void 0:o.getPropertyValue(e);if(a){let r=await mt(a,null,n);return t.style.setProperty(e,r,t.style.getPropertyPriority(e)),!0}return!1}async function Ei(e,t){await Te("background",e,t)||await Te("background-image",e,t),await Te("mask",e,t)||await Te("-webkit-mask",e,t)||await Te("mask-image",e,t)||await Te("-webkit-mask-image",e,t)}async function Ti(e,t){let n=Y(e,HTMLImageElement);if(!(n&&!ze(e.src))&&!(Y(e,SVGImageElement)&&!ze(e.href.baseVal)))return;let o=n?e.src:e.href.baseVal,a=await Ee(o,Ce(o),t);await new Promise((r,s)=>{e.onload=r,e.onerror=t.onImageErrorHandler?(...f)=>{try{r(t.onImageErrorHandler(...f))}catch(c){s(c)}}:s;let l=e;l.decode&&(l.decode=r),l.loading==="lazy"&&(l.loading="eager"),n?(e.srcset="",e.src=a):e.href.baseVal=a})}async function Ii(e,t){let o=ee(e.childNodes).map(a=>cn(a,t));await Promise.all(o).then(()=>e)}async function cn(e,t){Y(e,Element)&&(await Ei(e,t),await Ti(e,t),await Ii(e,t))}function Wo(e,t){let{style:n}=e;t.backgroundColor&&(n.backgroundColor=t.backgroundColor),t.width&&(n.width=`${t.width}px`),t.height&&(n.height=`${t.height}px`);let o=t.style;return o!=null&&Object.keys(o).forEach(a=>{n[a]=o[a]}),e}var Bo={};async function Vo(e){let t=Bo[e];if(t!=null)return t;let o=await(await fetch(e)).text();return t={url:e,cssText:o},Bo[e]=t,t}async function $o(e,t){let n=e.cssText,o=/url\(["']?([^"')]+)["']?\)/g,r=(n.match(/url\([^)]+\)/g)||[]).map(async s=>{let l=s.replace(o,"$1");return l.startsWith("https://")||(l=new URL(l,e.url).href),sn(l,t.fetchRequestInit,({result:f})=>(n=n.replace(s,`url(${f})`),[s,f]))});return Promise.all(r).then(()=>n)}function Xo(e){if(e==null)return[];let t=[],n=/(\/\*[\s\S]*?\*\/)/gi,o=e.replace(n,""),a=new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})","gi");for(;;){let f=a.exec(o);if(f===null)break;t.push(f[0])}o=o.replace(a,"");let r=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,s="((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})",l=new RegExp(s,"gi");for(;;){let f=r.exec(o);if(f===null){if(f=l.exec(o),f===null)break;r.lastIndex=l.lastIndex}else l.lastIndex=r.lastIndex;t.push(f[0])}return t}async function Ai(e,t){let n=[],o=[];return e.forEach(a=>{if("cssRules"in a)try{ee(a.cssRules||[]).forEach((r,s)=>{if(r.type===CSSRule.IMPORT_RULE){let l=s+1,f=r.href,c=Vo(f).then(d=>$o(d,t)).then(d=>Xo(d).forEach(u=>{try{a.insertRule(u,u.startsWith("@import")?l+=1:a.cssRules.length)}catch(m){console.error("Error inserting rule from remote css",{rule:u,error:m})}})).catch(d=>{console.error("Error loading remote css",d.toString())});o.push(c)}})}catch(r){let s=e.find(l=>l.href==null)||document.styleSheets[0];a.href!=null&&o.push(Vo(a.href).then(l=>$o(l,t)).then(l=>Xo(l).forEach(f=>{s.insertRule(f,s.cssRules.length)})).catch(l=>{console.error("Error loading remote stylesheet",l)})),console.error("Error inlining remote css file",r)}}),Promise.all(o).then(()=>(e.forEach(a=>{if("cssRules"in a)try{ee(a.cssRules||[]).forEach(r=>{n.push(r)})}catch(r){console.error(`Error while reading CSS rules from ${a.href}`,r)}}),n))}function Ri(e){return e.filter(t=>t.type===CSSRule.FONT_FACE_RULE).filter(t=>ln(t.style.getPropertyValue("src")))}async function Mi(e,t){if(e.ownerDocument==null)throw new Error("Provided element is not within a Document");let n=ee(e.ownerDocument.styleSheets),o=await Ai(n,t);return Ri(o)}function qo(e){return e.trim().replace(/["']/g,"")}function Pi(e){let t=new Set;function n(o){(o.style.fontFamily||getComputedStyle(o).fontFamily).split(",").forEach(r=>{t.add(qo(r))}),Array.from(o.children).forEach(r=>{r instanceof HTMLElement&&n(r)})}return n(e),t}async function Yo(e,t){let n=await Mi(e,t),o=Pi(e);return(await Promise.all(n.filter(r=>o.has(qo(r.style.fontFamily))).map(r=>{let s=r.parentStyleSheet?r.parentStyleSheet.href:null;return mt(r.cssText,s,t)}))).join(`
`)}async function jo(e,t){let n=t.fontEmbedCSS!=null?t.fontEmbedCSS:t.skipFonts?null:await Yo(e,t);if(n){let o=document.createElement("style"),a=document.createTextNode(n);o.appendChild(a),e.firstChild?e.insertBefore(o,e.firstChild):e.appendChild(o)}}async function Ko(e,t={}){let{width:n,height:o}=Do(e,t),a=await We(e,t,!0);return await jo(a,t),await cn(a,t),Wo(a,t),await Lo(a,n,o)}var fn="data:image/svg+xml;charset=utf-8,",Be="http://www.w3.org/1999/xhtml",Di=3,Li=new Set(["HEAD","SCRIPT","STYLE","LINK"]),Oi=new Set(["IMG","IFRAME","VIDEO","CANVAS","SVG","OBJECT","EMBED","INPUT","TEXTAREA","SELECT"]),Go=/url\(\s*(["']?)([^"')]+)\1\s*\)/g;async function dn(e,t,n,{exclude:o,depth:a=0}={}){let r=e.defaultView,{body:s,documentElement:l}=e;if(!r||!s)throw new Error("The annotated page is unavailable.");let f=x=>{if(x.ownerDocument!==e)return!1;if(x.nodeType!==Node.ELEMENT_NODE)return!0;let R=x;return!(Li.has(R.tagName)||R.tagName==="SOURCE"&&R.parentElement&&R.parentElement.tagName==="PICTURE"||o&&o(R))},c=Ui(l,f),d=await Promise.all(c.map(x=>a<Di?Hi(x,t,n,{exclude:o,depth:a+1}):null)),m=[s,l].map(x=>r.getComputedStyle(x).backgroundColor).find($i)||(a?void 0:"#ffffff"),g=await Ko(l,{width:t.width,height:t.height,backgroundColor:m,filter:f,fontEmbedCSS:a?await Wi(e):void 0,style:{overflow:"visible"}}),_=Ni(g,{viewport:{left:r.scrollX-t.left,top:r.scrollY-t.top,width:l.clientWidth,height:l.clientHeight},scroll:{left:r.scrollX,top:r.scrollY},bodyOverflowLifted:r.getComputedStyle(l).overflow==="visible",live:l,keep:f,frames:c,pictures:d});return zi(_,t,n,m)}function Ui(e,t){let n=[],o=(a,r)=>{if(!r&&!t(a)||a.nodeType!==Node.ELEMENT_NODE)return;let s=a,l=s.tagName.toUpperCase();if(l==="IFRAME"){let f=!1;try{f=!!(s.contentDocument&&s.contentDocument.body)}catch{f=!1}f&&n.push(s);return}if(!(l==="SVG"||l==="VIDEO"))for(let f of Zo(s))o(f,!1)};return o(e,!0),n}function Zo(e){return Array.from(e.tagName.toUpperCase()==="SLOT"&&"assignedNodes"in e?e.assignedNodes():(e.shadowRoot||e).childNodes)}function Qo(e,t,n){if(Oi.has(e.tagName.toUpperCase()))return;let o=e.computedStyleMap?e.computedStyleMap():null;o&&String(o.get("height"))==="auto"&&un(t,"height: auto; block-size: auto;");let a=Zo(e).filter(s=>s.nodeType===Node.ELEMENT_NODE&&n(s)),r=Array.from(t.children).filter(s=>!(s.namespaceURI===Be&&s.localName==="style"));a.length===r.length&&a.forEach((s,l)=>Qo(s,r[l],n))}function un(e,t){e.setAttribute("style",(e.getAttribute("style")||"")+"; "+t)}function Fi(e){let t=e.ownerDocument.defaultView;if(!t||!e.offsetWidth||!e.offsetHeight)return null;let n=t.getComputedStyle(e),o=f=>parseFloat(n.getPropertyValue("padding-"+f))||0,a=e.clientWidth-o("left")-o("right"),r=e.clientHeight-o("top")-o("bottom");if(a<=0||r<=0)return null;let s=e.getBoundingClientRect(),l=s.width/e.offsetWidth;return{width:a,height:r,scale:l,box:{left:s.left+t.scrollX+(e.clientLeft+o("left"))*l,top:s.top+t.scrollY+(e.clientTop+o("top"))*l,width:a*l,height:r*l}}}function Ni(e,{viewport:t,scroll:n,bodyOverflowLifted:o,live:a,keep:r,frames:s,pictures:l}){let f=e.startsWith(fn)?new DOMParser().parseFromString(decodeURIComponent(e.slice(fn.length)),"image/svg+xml"):null,c=f?f.getElementsByTagNameNS(Be,"html")[0]:null;if(!f||!c||f.getElementsByTagName("parsererror").length)throw new Error("The annotation screenshot could not be drawn.");Qo(a,c,r);let[d,...u]=Array.from(f.getElementsByTagNameNS(Be,"body"));d&&o&&un(d,"overflow: visible;"),u.length===s.length?u.forEach((R,v)=>{let k=l[v];if(!k)return;let b=f.createElementNS(Be,"img");b.setAttribute("src",k),b.setAttribute("style",R.getAttribute("style")||"");let T=s[v],L=T.ownerDocument.defaultView;L&&L.getComputedStyle(T).display==="inline"&&un(b,"display: inline;"),R.replaceWith(b)}):console.warn("[faaaster-annotate] frames could not be placed in the capture");let m=R=>{let v=f.createElementNS(Be,"div");return v.setAttribute("style",R),v},g="width: "+t.width+"px; height: "+t.height+"px;",_=m(g+" display: flow-root; position: relative; left: "+-n.left+"px; top: "+-n.top+"px;"),x=m(g+" transform: translate("+t.left+"px, "+t.top+"px);");return c.replaceWith(x),_.append(c),x.append(_),fn+encodeURIComponent(new XMLSerializer().serializeToString(f))}async function Hi(e,t,n,o){let a=null;try{a=e.contentDocument}catch{a=null}let r=Fi(e);if(!a||!a.defaultView||!r||!Xi(r.box,t))return null;try{let{scrollX:s,scrollY:l}=a.defaultView;return(await dn(a,{left:s,top:l,width:r.width,height:r.height},n*r.scale,o)).toDataURL("image/png")}catch(s){return console.warn("[faaaster-annotate] a frame could not be drawn in the capture",s),null}}async function zi(e,t,n,o){let a=new Image;a.decoding="async",a.src=e,await a.decode(),await new Promise(l=>requestAnimationFrame(l));let r=document.createElement("canvas");r.width=Math.max(1,Math.round(t.width*n)),r.height=Math.max(1,Math.round(t.height*n));let s=r.getContext("2d");if(!s)throw new Error("The annotation screenshot is unavailable.");return o&&(s.fillStyle=o,s.fillRect(0,0,r.width,r.height)),s.drawImage(a,0,0,r.width,r.height),r}async function Wi(e){let t=new Set;e.fonts.forEach(r=>{r.status==="loaded"&&t.add(Jo(r.family))});let n=[],o=r=>{for(let s of Array.from(r||[])){let l=s.constructor.name;l==="CSSFontFaceRule"?t.has(Jo(s.style.getPropertyValue("font-family")))&&n.push(s):l==="CSSImportRule"?o(s.styleSheet&&s.styleSheet.cssRules):"cssRules"in s&&o(s.cssRules)}};for(let r of Array.from(e.styleSheets))try{o(r.cssRules)}catch{}return(await Promise.all(n.map(r=>Bi(r.cssText,r.parentStyleSheet&&r.parentStyleSheet.href||e.baseURI)))).join(`
`)}async function Bi(e,t){let n=Array.from(e.matchAll(Go),a=>a[2]).filter(a=>!a.startsWith("data:")),o=new Map(await Promise.all(n.map(async a=>{try{return[a,await Vi(new URL(a,t).href)]}catch(r){return console.warn("[faaaster-annotate] a font could not be loaded",a,r),[a,null]}})));return e.replace(Go,(a,r,s)=>{let l=o.get(s);return l?'url("'+l+'")':a})}async function Vi(e){let t=await fetch(e);if(!t.ok)throw new Error(t.status+" "+t.statusText);let n=await t.blob();return new Promise((o,a)=>{let r=new FileReader;r.onload=()=>o(r.result),r.onerror=()=>a(r.error),r.readAsDataURL(n)})}function Jo(e){return e.replace(/["']/g,"").trim().toLowerCase()}function $i(e){return!!e&&e!=="transparent"&&!/,\s*0\)$/.test(e)}function Xi(e,t){return e.left<t.left+t.width&&t.left<e.left+e.width&&e.top<t.top+t.height&&t.top<e.top+e.height}var er=(e,t)=>({x:(e.x+t.x)/2,y:(e.y+t.y)/2}),Ie=e=>Math.round(e.x*100)/100+" "+Math.round(e.y*100)/100;function Ae(e){if(!e.length)return"";if(e.length===1)return"M"+Ie(e[0])+"l0.01 0";if(e.length===2)return"M"+Ie(e[0])+"L"+Ie(e[1]);let t=e[0],n=e[e.length-1],o=t.x===n.x&&t.y===n.y,a=e.length-(o?1:0),r="M"+Ie(o?er(e[a-1],t):t);for(let s=o?0:1;s<a;s++){let l=o||s<a-1?er(e[s],e[(s+1)%a]):n;r+="Q"+Ie(e[s])+" "+Ie(l)}return r+(o?"Z":"")}function qi(e,t){let n=[0];for(let r=1;r<e.length;r++)n.push(n[r-1]+Math.hypot(e[r].x-e[r-1].x,e[r].y-e[r-1].y));let o=n[n.length-1];if(!o)return[];let a=1;return Array.from({length:t},(r,s)=>{let l=o*s/(t-1);for(;a<n.length-1&&n[a]<l;)a++;let f=e[a-1],c=e[a],d=(l-n[a-1])/(n[a]-n[a-1]||1);return{x:f.x+(c.x-f.x)*d,y:f.y+(c.y-f.y)*d}})}function tr(e){if(e.length<12)return null;let t=qi(e,65);if(!t.length)return null;let n=t.slice(0,-1).reduce((S,P)=>({x:S.x+P.x/64,y:S.y+P.y/64}),{x:0,y:0}),o=0,a=0,r=0;for(let S of t){let P=S.x-n.x,W=S.y-n.y;o+=P*P,a+=W*W,r+=P*W}let s=Math.atan2(2*r,o-a)/2,l=Math.cos(s),f=Math.sin(s),c=t.map(S=>({x:(S.x-n.x)*l+(S.y-n.y)*f,y:-(S.x-n.x)*f+(S.y-n.y)*l})),d=Math.min(...c.map(S=>S.x)),u=Math.max(...c.map(S=>S.x)),m=Math.min(...c.map(S=>S.y)),g=Math.max(...c.map(S=>S.y)),_=(u-d)/2,x=(g-m)/2;if(Math.min(_,x)<10||Math.max(_,x)/Math.min(_,x)>8)return null;let R=e[0],v=e[e.length-1];if(Math.hypot(R.x-v.x,R.y-v.y)>Math.min(_,x)*.75)return null;let k=(d+u)/2,b=(m+g)/2,T=0,L=0,D=0,A;for(let S of c){let P=(S.x-k)/_,W=(S.y-b)/x,K=Math.abs(Math.hypot(P,W)-1);if(K>.27)return null;T+=K*K/c.length;let j=Math.atan2(W,P);if(A!==void 0){let M=Math.atan2(Math.sin(j-A),Math.cos(j-A));L+=M,D+=Math.abs(M)}A=j}if(T>.0121||Math.abs(L)<5.4||Math.abs(L)>7.1||D>Math.abs(L)*1.15)return null;Math.max(_,x)/Math.min(_,x)<1.12&&(_=x=(_+x)/2);let O=Math.atan2((c[0].y-b)/x,(c[0].x-k)/_),w=Array.from({length:64},(S,P)=>{let W=O+Math.sign(L)*(P/64)*Math.PI*2,K=k+Math.cos(W)*_,j=b+Math.sin(W)*x;return{x:n.x+K*l-j*f,y:n.y+K*f+j*l}});return w.push({...w[0]}),w}function Yi(e,t,n){let o=n.x-t.x,a=n.y-t.y,r=o*o+a*a;if(!r)return Math.hypot(e.x-t.x,e.y-t.y);let s=Math.max(0,Math.min(1,((e.x-t.x)*o+(e.y-t.y)*a)/r));return Math.hypot(e.x-(t.x+s*o),e.y-(t.y+s*a))}function pn(e,t=1){if(e.length<3)return e.slice();let n=new Uint8Array(e.length);n[0]=n[e.length-1]=1;let o=[[0,e.length-1]];for(;o.length;){let[a,r]=o.pop(),s=-1,l=t;for(let f=a+1;f<r;f++){let c=Yi(e[f],e[a],e[r]);c>l&&(l=c,s=f)}s!==-1&&(n[s]=1,o.push([a,s],[s,r]))}return e.filter((a,r)=>n[r])}function nr(e,t=0,n=0){return e.map(o=>Math.round(o.x-t)+","+Math.round(o.y-n)).join(" ")}function or(e){if(typeof e!="string")return[];let t=[];for(let n of e.trim().split(/\s+/)){let[o,a]=n.split(",").map(Number);Number.isFinite(o)&&Number.isFinite(a)&&t.push({x:o,y:a})}return t}function rr(e){let t=1/0,n=1/0,o=-1/0,a=-1/0;for(let r of e)for(let s of r)s.x<t&&(t=s.x),s.y<n&&(n=s.y),s.x>o&&(o=s.x),s.y>a&&(a=s.y);return t===1/0?null:{left:t,top:n,width:o-t,height:a-n}}var ji="faaaster-annotate-root",Ki=800,Gi=1200,ar=.7,Ji=15e3;function Zi(e,t){return Promise.race([e,new Promise((n,o)=>setTimeout(()=>o(new Error("capture timeout")),t))])}function ir(e){return new Promise((t,n)=>{e.toBlob(o=>{if(o&&o.type==="image/webp")return t(o);e.toBlob(a=>a?t(a):n(new Error("encode failed")),"image/jpeg",ar)},"image/webp",ar)})}function Qi(e,t,n){let o=Math.max(9,e.canvas.width*.014);e.save(),e.beginPath(),e.arc(t,n,o+2,0,Math.PI*2),e.fillStyle="rgba(0, 0, 0, 0.28)",e.fill(),e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fillStyle="#ffffff",e.fill(),e.beginPath(),e.arc(t,n,o-Math.max(2,o*.3),0,Math.PI*2),e.fillStyle="#f43f5e",e.fill(),e.restore()}function es(e,t,n,o){e.save(),e.scale(n,n),e.translate(-t.left,-t.top),e.strokeStyle=o.color,e.lineWidth=o.width,e.lineCap="round",e.lineJoin="round";for(let a of o.strokes)e.stroke(new Path2D(Ae(a)));e.restore()}function sr(e,t){return Zi(dn(document,e,t,{exclude:n=>n.id===ji||n.id==="wpadminbar"}),Ji)}async function hn(e){let t=document.documentElement;if(e.kind==="region"||e.kind==="drawing"){let c=e.area,d=Math.min(2,Math.max(1,window.devicePixelRatio||1)),u=Math.min(d,Gi/Math.max(c.width,c.height,1)),m=await sr(c,u);return e.kind==="drawing"&&e.drawing&&es(m.getContext("2d"),c,u,e.drawing),{blob:await ir(m),width:m.width,height:m.height}}let n=t.clientWidth||window.innerWidth,o=t.clientHeight||window.innerHeight,a={left:window.scrollX,top:window.scrollY,width:n,height:o},r=Math.min(1,Ki/n),s=null;if(e.el&&e.el.getBoundingClientRect){let c=e.el.getBoundingClientRect();(c.width||c.height)&&(s={x:c.left+c.width*(e.relX==null?.5:e.relX),y:c.top+c.height*(e.relY==null?.5:e.relY)})}let l=await sr(a,r);return s&&Qi(l.getContext("2d"),s.x*r,s.y*r),{blob:await ir(l),width:l.width,height:l.height}}var mn="faaaster-annotate-root";function fr(e){return window.CSS&&CSS.escape?CSS.escape(e):e.replace(/([^a-zA-Z0-9_-])/g,"\\$1")}function ts(e){try{return document.querySelectorAll("#"+fr(e)).length===1}catch{return!1}}function ns(e){return!(!e||e.length>64||/\d{4,}/.test(e)||/^(ember|react|radix|aria)-/.test(e))}function os(e){let t=e.tagName.toLowerCase(),n=e.parentElement;if(!n)return t;let o=Array.from(n.children).filter(a=>a.tagName===e.tagName);return o.length===1?t:`${t}:nth-of-type(${o.indexOf(e)+1})`}function wt(e){let t=[],n=e;for(;n&&n.nodeType===Node.ELEMENT_NODE&&n!==document.documentElement;){if(n.id&&ns(n.id)&&ts(n.id))return t.unshift("#"+fr(n.id)),t.join(" > ");if(n===document.body)return t.unshift("body"),t.join(" > ");t.unshift(os(n)),n=n.parentElement}return t.unshift("html"),t.join(" > ")}function yt(e){let t=e;for(;t&&t.nodeType===Node.ELEMENT_NODE;){let n=window.getComputedStyle(t).position;if(n==="fixed"||n==="sticky")return!0;t=t.parentElement}return!1}function ur(e){return((e.innerText||e.textContent||"").trim()||e.getAttribute("aria-label")||e.getAttribute("alt")||e.getAttribute("title")||"").replace(/\s+/g," ").trim().slice(0,80)}function dr(e,t,n){let o=e.getBoundingClientRect();return{kind:"pin",selector:wt(e),relX:o.width?(t-o.left)/o.width:.5,relY:o.height?(n-o.top)/o.height:.5,fixed:yt(e),text:ur(e)}}function xe(e,t){let n=document.elementsFromPoint(e,t);for(let o of n)if(!(o.id===mn||o.closest("#"+mn))&&o!==document.documentElement)return o;return null}function lr(e,t){return e.left<=t.left+1&&e.top<=t.top+1&&e.right>=t.left+t.width-1&&e.bottom>=t.top+t.height-1}function rs(e,t){let n=(s,l)=>s>=0&&l>=0&&s<window.innerWidth&&l<window.innerHeight,o=e.left+e.width/2,a=e.top+e.height/2,r=n(o,a)?xe(o,a):null;for(!r&&t&&n(t.x,t.y)&&(r=xe(t.x,t.y));r&&r!==document.documentElement;){if(lr(r.getBoundingClientRect(),e))return r;r=r.parentElement}return document.body&&lr(document.body.getBoundingClientRect(),e)?document.body:document.documentElement}var gt=e=>Math.max(0,Math.min(1,e));function xt(e,t,n){let o=rs(e,n),a=o.getBoundingClientRect(),r={x:a.width?gt((e.left-a.left)/a.width):0,y:a.height?gt((e.top-a.top)/a.height):0,w:a.width?gt(e.width/a.width):1,h:a.height?gt(e.height/a.height):1},s=o===document.body||o===document.documentElement;return{kind:t,el:o,selector:wt(o),frag:r,fixed:yt(o),text:s?"":ur(o)}}function cr(e){let t=/percent:([\d.]+),([\d.]+)(?:,([\d.]+),([\d.]+))?/.exec(e||"");return t?{relX:parseFloat(t[1]),relY:parseFloat(t[2]),relW:t[3]?parseFloat(t[3]):0,relH:t[4]?parseFloat(t[4]):0}:null}function pe(e){let t=e&&e.meta&&e.meta.kind;return t==="region"||t==="drawing"?t:"pin"}function as(e){let n=(e.target||{}).selector;return n?Array.isArray(n)?n:[n]:[]}function is(e){let t=(e||"").replace(/\s+/g," ").trim();if(!t)return null;let o=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(a){return a.parentElement&&a.parentElement.closest("#"+mn)?NodeFilter.FILTER_REJECT:(a.textContent||"").replace(/\s+/g," ").includes(t)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}).nextNode();return o?o.parentElement:null}function gn(e){let t=as(e),n=t.find(r=>r.type==="CssSelector"),o=t.find(r=>r.type==="FragmentSelector");if(n&&o){let r=cr(o.value),s=null;try{s=document.querySelector(n.value)}catch{s=null}if(s&&r)return{el:s,...r,fixed:yt(s),legacy:!1}}let a=t.find(r=>r.type==="TextQuoteSelector");if(a&&a.exact){let r=is(a.exact.trim());if(r){let s=o?cr(o.value):null;return{el:r,relX:s?s.relX:.5,relY:s?s.relY:.5,relW:s?s.relW:0,relH:s?s.relH:0,fixed:yt(r),legacy:!0}}}return null}function yn(e){if(!e.relW&&!e.relH)return null;let t=e.el.getBoundingClientRect();return!t.width&&!t.height?null:{left:t.left+t.width*e.relX,top:t.top+t.height*e.relY,width:t.width*e.relW,height:t.height*e.relH}}function wn(e){let t=e.el.getBoundingClientRect();if(!t.width&&!t.height)return null;let n=yn(e);return n?{x:n.left+n.width,y:n.top,box:n}:{x:t.left+t.width*e.relX,y:t.top+t.height*e.relY}}var ss="faaaster-annotate-root",bt=200,ls=80,cs=6,fs=4e3,us=["color","background-color","font-size","font-weight","font-family","line-height","padding","margin","border","display","width","height"],be=e=>String(e||"").replace(/\s+/g," ").trim();function _t(e,t){let n=be(e);if(n.length<=t)return n;let o=n.slice(0,t),a=o.lastIndexOf(" ");return(a>t*.6?o.slice(0,a):o)+"\u2026"}var he=e=>Math.round(e);function pr(e){return{x:he(e.left+window.scrollX),y:he(e.top+window.scrollY),w:he(e.width),h:he(e.height)}}function Ve(e){let t={};for(let[n,o]of Object.entries(e))o==null||o===""||Array.isArray(o)&&!o.length||typeof o=="object"&&!Array.isArray(o)&&!Object.keys(o).length||(t[n]=o);return t}function hr(e){let t={tag:e.tagName.toLowerCase()};e.id&&e.id.length<=80&&(t.id=e.id),t.classes=Array.from(e.classList).filter(a=>a.length<=80).slice(0,10);let n=window.getComputedStyle(e),o={};for(let a of us){let r=n.getPropertyValue(a).trim();r&&r.length<=300&&(o[a]=r)}return t.styles=o,t}function bn(e){return be(e.innerText||e.textContent)||be(e.getAttribute("aria-label"))||be(e.getAttribute("alt"))||be(e.getAttribute("title"))}function ds(e,t){return e.width>0&&e.height>0&&e.left<t.left+t.width&&t.left<e.right&&e.top<t.top+t.height&&t.top<e.bottom}function mr(e,t){let n=document.createTreeWalker(t||document.body,NodeFilter.SHOW_TEXT,{acceptNode(l){let f=l.parentElement;return!f||/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(f.tagName)||f.closest("#"+ss)?NodeFilter.FILTER_REJECT:be(l.textContent)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}),o=document.createRange(),a="",r=0,s;for(;(s=n.nextNode())&&r++<fs&&(o.selectNodeContents(s),!(!!Array.from(o.getClientRects()).some(f=>ds(f,e))&&(a+=(a?" ":"")+be(s.textContent),a.length>bt))););return o.detach(),_t(a,bt)}function ps(e,t,n){if(e===document.body||e===document.documentElement)return mr({left:t-160,top:n-60,width:320,height:120});let o=e;for(let a=0;o&&a<4&&o!==document.body;a++){let r=bn(o);if(r.length>=20||a===3&&r)return _t(r,bt);o=o.parentElement}return _t(bn(e),bt)}function xn(e,t){return t.left>=e.left-4&&t.top>=e.top-4&&t.right<=e.left+e.width+4&&t.bottom<=e.top+e.height+4}function hs(e){let t=new Set;for(let r of[.2,.5,.8])for(let s of[.2,.5,.8]){let l=e.left+e.width*r,f=e.top+e.height*s;if(l<0||f<0||l>=window.innerWidth||f>=window.innerHeight)continue;let c=xe(l,f);if(!(!c||c===document.body)){if(xn(e,c.getBoundingClientRect())){let d=c.parentElement;for(;d&&d!==document.body&&xn(e,d.getBoundingClientRect());)c=d,d=d.parentElement}t.add(c)}}let n=Array.from(t),o=r=>xn(e,r.getBoundingClientRect()),a=n.filter(r=>{let s=n.filter(l=>l!==r);return!o(r)&&s.some(l=>r.contains(l))?!1:!s.some(l=>l.contains(r)&&o(l))});return a.sort((r,s)=>r.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1),a.slice(0,cs).map(r=>Ve({selector:wt(r),tag:r.tagName.toLowerCase(),classes:Array.from(r.classList).filter(s=>s.length<=80).slice(0,5),text:_t(bn(r),ls)}))}function gr(){return{scroll:{x:he(window.scrollX),y:he(window.scrollY)},dpr:window.devicePixelRatio||1}}function _n(e,t,n){let o=hr(e);return Ve({v:1,...o,styles:Ve(o.styles),nearbyText:ps(e,t,n),rect:pr(e.getBoundingClientRect()),point:{x:he(t+window.scrollX),y:he(n+window.scrollY)},...gr()})}function vt(e,t){let n=hr(e);return Ve({v:1,...n,styles:Ve(n.styles),nearbyText:mr(t,e),rect:pr(t),elements:hs(t),...gr()})}var yr={fr:{annotate:"Commenter",navigate:"Naviguer",tasks:"Annotations",hidePins:"Masquer les \xE9pingles",showPins:"Afficher les \xE9pingles",quit:"D\xE9sactiver l'outil",introTitle:"Feedback visuel",introText:"Activez le mode Commenter, puis cliquez sur un \xE9l\xE9ment, encadrez une zone ou dessinez directement sur la page.",gotIt:"Compris",loginTitle:"Identifiez-vous",loginText:"Votre nom et votre email seront associ\xE9s \xE0 vos annotations.",username:"Nom",email:"Email",validate:"Valider",invalidEmail:"Veuillez saisir une adresse email valide",placeholderComment:"D\xE9crivez votre retour\u2026",placeholderReply:"R\xE9pondre\u2026",send:"Envoyer",cancel:"Annuler",delete:"Supprimer",deleteConfirm:"Supprimer cette annotation et ses r\xE9ponses ?",resolve:"Marquer comme valid\xE9",reopen:"Rouvrir",empty:"Aucune annotation sur cette page.",emptyFiltered:"Aucune annotation pour ce filtre.",all:"Toutes",reply:"r\xE9ponse",replies:"r\xE9ponses",notLocated:"Annotation non localisable sur la page",legacyText:"Texte annot\xE9",attach:"Joindre un fichier",uploading:"Envoi en cours\u2026",fileTooBig:"Fichier trop volumineux (5 Mo max)",fileType:"Type de fichier non autoris\xE9",uploadUnavailable:"L'envoi de fichiers n'est pas encore disponible sur cette instance",uploadFailed:"\xC9chec de l'envoi du fichier",removeFile:"Retirer",screenshot:"Contexte \xE0 la cr\xE9ation",copyLink:"Copier le lien",linkCopied:"Lien copi\xE9 !",details:"D\xE9tails techniques",edit:"Modifier",save:"Enregistrer",deleteComment:"Supprimer ce commentaire ?",thisPage:"Cette page",wholeSite:"Tout le site",agent:"Agent",agentShow:"Montrer \xE0 l'agent :",agentShowElement:"Un \xE9l\xE9ment",agentShowRegion:"Une zone",agentPickPin:"Cliquez sur l'\xE9l\xE9ment \xE0 montrer \xE0 l'agent. \xC9chap pour annuler.",agentPickRegion:"Encadrez la zone \xE0 montrer \xE0 l'agent. \xC9chap pour annuler.",agentContextSent:"Envoy\xE9 \xE0 l'agent : il le recevra avec votre prochain message.",agentContextFailed:"L'agent n'a pas pu le recevoir. Rouvrez l'onglet Agent, puis r\xE9essayez.",agentLeaveConfirm:"L'agent est en train de r\xE9pondre. Si vous quittez la page, sa r\xE9ponse sera interrompue. Quitter quand m\xEAme ?",agentBlocked:"Ce site ne permet pas d'afficher l'agent dans la page. Ouvrez-le dans une fen\xEAtre \xE0 c\xF4t\xE9 : ce que vous lui montrez sur la page lui parviendra quand m\xEAme.",agentWindowOpenButton:"Ouvrir l'agent dans une fen\xEAtre",agentWindowFocus:"Afficher la fen\xEAtre de l'agent",agentWindowOpen:"L'agent est ouvert dans une fen\xEAtre \xE0 c\xF4t\xE9 du site.",agentWindowClosed:"La fen\xEAtre de l'agent est ferm\xE9e.",close:"Fermer",agentWindowRefused:"Votre navigateur a bloqu\xE9 la fen\xEAtre de l'agent. Autorisez les fen\xEAtres pour ce site, puis r\xE9essayez.",otherPage:"Voir sur la page",above:"au-dessus",below:"en dessous",edited:"modifi\xE9",toolPin:"\xC9pingle \u2014 cliquez sur un \xE9l\xE9ment",toolRegion:"Zone \u2014 glissez pour encadrer",toolDraw:"Dessin \u2014 tracez \xE0 main lev\xE9e",undoStroke:"Annuler le dernier trait",drawHint:"Vous pouvez continuer \xE0 dessiner. Un cercle devient une ellipse.",kindRegion:"Zone",kindDrawing:"Dessin",status:{new:"\xC0 traiter",progress:"En cours",review:"\xC0 valider",done:"Valid\xE9"},timeAgo:{now:"\xE0 l'instant",m:"min",h:"h",d:"j",w:"sem",mo:"mois"}},en:{annotate:"Comment",navigate:"Browse",tasks:"Annotations",hidePins:"Hide pins",showPins:"Show pins",quit:"Disable the tool",introTitle:"Visual feedback",introText:"Switch to Comment mode, then click an element, frame an area or draw right on the page.",gotIt:"Got it",loginTitle:"Identify yourself",loginText:"Your name and email will be attached to your annotations.",username:"Name",email:"Email",validate:"Confirm",invalidEmail:"Please enter a valid email address",placeholderComment:"Describe your feedback\u2026",placeholderReply:"Reply\u2026",send:"Send",cancel:"Cancel",delete:"Delete",deleteConfirm:"Delete this annotation and its replies?",resolve:"Mark as resolved",reopen:"Reopen",empty:"No annotations on this page yet.",emptyFiltered:"No annotations match this filter.",all:"All",reply:"reply",replies:"replies",notLocated:"Annotation could not be located on the page",legacyText:"Annotated text",attach:"Attach a file",uploading:"Uploading\u2026",fileTooBig:"File too large (5 MB max)",fileType:"File type not allowed",uploadUnavailable:"File upload is not available on this instance yet",uploadFailed:"File upload failed",removeFile:"Remove",screenshot:"Context at creation",copyLink:"Copy link",linkCopied:"Link copied!",details:"Technical details",edit:"Edit",save:"Save",deleteComment:"Delete this comment?",thisPage:"This page",wholeSite:"Whole site",agent:"Agent",agentShow:"Show the agent:",agentShowElement:"An element",agentShowRegion:"A zone",agentPickPin:"Click the element to show the agent. Esc to cancel.",agentPickRegion:"Frame the zone to show the agent. Esc to cancel.",agentContextSent:"Sent to the agent: it will get it with your next message.",agentContextFailed:"The agent could not receive it. Reopen the Agent tab, then try again.",agentLeaveConfirm:"The agent is answering. Leaving the page will cut its answer short. Leave anyway?",agentBlocked:"This site does not allow the agent inside the page. Open it in a window beside it: what you show it on the page still reaches it.",agentWindowOpenButton:"Open the agent in a window",agentWindowFocus:"Show the agent's window",agentWindowOpen:"The agent is open in a window beside the site.",agentWindowClosed:"The agent's window is closed.",close:"Close",agentWindowRefused:"Your browser blocked the agent's window. Allow windows for this site, then try again.",otherPage:"Open on page",above:"above",below:"below",edited:"edited",toolPin:"Pin \u2014 click an element",toolRegion:"Area \u2014 drag to frame",toolDraw:"Drawing \u2014 draw freehand",undoStroke:"Undo last stroke",drawHint:"You can keep drawing. A circle becomes an ellipse.",kindRegion:"Area",kindDrawing:"Drawing",status:{new:"To do",progress:"In progress",review:"To review",done:"Resolved"},timeAgo:{now:"just now",m:"min",h:"h",d:"d",w:"wk",mo:"mo"}}},h=yr[$.lang]||yr.en;function Re(e){let t=oe.find(n=>n.value===e);return t?h.status[t.key]:e}var ms=0,Kl=Array.isArray;function i(e,t,n,o,a,r){t||(t={});var s,l,f=t;if("ref"in f)for(l in f={},t)l=="ref"?s=t[l]:f[l]=t[l];var c={type:e,props:f,key:n,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--ms,__i:-1,__u:0,__source:a,__self:r};if(typeof e=="function"&&(s=e.defaultProps))for(l in s)f[l]===void 0&&(f[l]=s[l]);return F.vnode&&F.vnode(c),c}var N={width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"},Me=()=>i("svg",{...N,children:i("path",{d:"M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 8.5-8.5 8.38 8.38 0 0 1 8.5 8.5z"})}),wr=()=>i("svg",{...N,children:i("path",{d:"m4 4 7.07 17 2.51-7.39L21 11.07z"})}),xr=()=>i("svg",{...N,children:[i("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),i("circle",{cx:"12",cy:"12",r:"3"})]}),br=()=>i("svg",{...N,children:[i("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"}),i("path",{d:"M6.61 6.61A13.53 13.53 0 0 0 2 12s3.5 8 10 8a9.74 9.74 0 0 0 5.39-1.61"}),i("line",{x1:"2",y1:"2",x2:"22",y2:"22"})]}),_r=()=>i("svg",{...N,children:[i("line",{x1:"8",y1:"6",x2:"21",y2:"6"}),i("line",{x1:"8",y1:"12",x2:"21",y2:"12"}),i("line",{x1:"8",y1:"18",x2:"21",y2:"18"}),i("line",{x1:"3",y1:"6",x2:"3.01",y2:"6"}),i("line",{x1:"3",y1:"12",x2:"3.01",y2:"12"}),i("line",{x1:"3",y1:"18",x2:"3.01",y2:"18"})]}),vr=()=>i("svg",{...N,children:[i("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"}),i("line",{x1:"12",y1:"2",x2:"12",y2:"12"})]}),me=()=>i("svg",{...N,children:[i("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),i("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]}),kt=()=>i("svg",{...N,width:"16",height:"16",children:[i("polyline",{points:"3 6 5 6 21 6"}),i("path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"})]}),Pe=()=>i("svg",{...N,width:"16",height:"16",children:[i("line",{x1:"22",y1:"2",x2:"11",y2:"13"}),i("polygon",{points:"22 2 15 22 11 13 2 9 22 2"})]}),kr=()=>i("svg",{...N,width:"15",height:"15",children:[i("path",{d:"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"}),i("path",{d:"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"})]}),Sr=()=>i("svg",{...N,width:"15",height:"15",children:[i("circle",{cx:"12",cy:"12",r:"10"}),i("line",{x1:"12",y1:"16",x2:"12",y2:"12"}),i("line",{x1:"12",y1:"8",x2:"12.01",y2:"8"})]}),Cr=()=>i("svg",{...N,width:"13",height:"13",children:i("path",{d:"M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"})}),St=()=>i("svg",{...N,width:"15",height:"15",children:i("polyline",{points:"20 6 9 17 4 12"})}),Er=()=>i("svg",{...N,width:"15",height:"15",children:i("polyline",{points:"6 9 12 15 18 9"})}),Tr=()=>i("svg",{...N,width:"14",height:"14",children:[i("line",{x1:"12",y1:"19",x2:"12",y2:"5"}),i("polyline",{points:"5 12 12 5 19 12"})]}),Ir=()=>i("svg",{...N,width:"14",height:"14",children:[i("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),i("polyline",{points:"19 12 12 19 5 12"})]}),Ct=()=>i("svg",{...N,width:"13",height:"13",children:[i("path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}),i("polyline",{points:"15 3 21 3 21 9"}),i("line",{x1:"10",y1:"14",x2:"21",y2:"3"})]}),Ar=()=>i("svg",{...N,width:"13",height:"13",children:[i("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2",ry:"2"}),i("line",{x1:"8",y1:"21",x2:"16",y2:"21"}),i("line",{x1:"12",y1:"17",x2:"12",y2:"21"})]}),Rr=()=>i("svg",{...N,width:"13",height:"13",children:[i("rect",{x:"4",y:"2",width:"16",height:"20",rx:"2",ry:"2"}),i("line",{x1:"12",y1:"18",x2:"12.01",y2:"18"})]}),Mr=()=>i("svg",{...N,width:"13",height:"13",children:[i("rect",{x:"5",y:"2",width:"14",height:"20",rx:"2",ry:"2"}),i("line",{x1:"12",y1:"18",x2:"12.01",y2:"18"})]}),Pr=()=>i("svg",{...N,width:"14",height:"14",children:[i("circle",{cx:"12",cy:"12",r:"10"}),i("line",{x1:"4.93",y1:"4.93",x2:"19.07",y2:"19.07"})]}),Et=()=>i("svg",{...N,children:[i("path",{d:"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"}),i("circle",{cx:"12",cy:"10",r:"3"})]}),De=()=>i("svg",{...N,children:[i("path",{d:"M5 3a2 2 0 0 0-2 2"}),i("path",{d:"M19 3a2 2 0 0 1 2 2"}),i("path",{d:"M21 19a2 2 0 0 1-2 2"}),i("path",{d:"M5 21a2 2 0 0 1-2-2"}),i("path",{d:"M9 3h1"}),i("path",{d:"M9 21h1"}),i("path",{d:"M14 3h1"}),i("path",{d:"M14 21h1"}),i("path",{d:"M3 9v1"}),i("path",{d:"M21 9v1"}),i("path",{d:"M3 14v1"}),i("path",{d:"M21 14v1"})]}),Tt=()=>i("svg",{...N,children:i("path",{d:"M3 17c2.5-5 4.5-8.5 6.5-6.5S10 17 13 15s3.5-8.5 8-9"})}),Dr=()=>i("svg",{...N,children:[i("path",{d:"M9 14 4 9l5-5"}),i("path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"})]}),Lr=()=>i("svg",{...N,children:[i("path",{d:"M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"}),i("path",{d:"M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"})]});var gs=[{value:"pin",Icon:Et,label:"toolPin"},{value:"region",Icon:De,label:"toolRegion"},{value:"draw",Icon:Tt,label:"toolDraw"}];function Or({mode:e,onMode:t,tool:n,onTool:o,pinsVisible:a,onTogglePins:r,sidebarOpen:s,onToggleSidebar:l,count:f,loading:c,onDisable:d,agent:u=!1,agentOpen:m=!1,agentBusy:g=!1,onToggleAgent:_}){return i("div",{class:"fa-toolbar",role:"toolbar","aria-label":"Faaaster annotate",children:[i("div",{class:"fa-toolbar-modes",children:[i("button",{type:"button",class:"fa-mode-btn"+(e==="comment"?" fa-active":""),onClick:()=>t("comment"),title:h.annotate,children:[i(Me,{}),i("span",{children:h.annotate})]}),i("button",{type:"button",class:"fa-mode-btn"+(e==="browse"?" fa-active":""),onClick:()=>t("browse"),title:h.navigate,children:[i(wr,{}),i("span",{children:h.navigate})]})]}),e==="comment"&&i("div",{class:"fa-tools",role:"radiogroup",children:gs.map(({value:x,Icon:R,label:v})=>i("button",{type:"button",role:"radio","aria-checked":n===x,"aria-label":h[v],class:"fa-icon-btn"+(n===x?" fa-active":""),onClick:()=>o(x),title:h[v],children:i(R,{})},x))}),i("div",{class:"fa-toolbar-sep"}),i("button",{type:"button",class:"fa-icon-btn",onClick:r,title:a?h.hidePins:h.showPins,children:a?i(xr,{}):i(br,{})}),i("button",{type:"button",class:"fa-icon-btn"+(s?" fa-active":""),onClick:l,title:h.tasks,children:[i(_r,{}),c?i("span",{class:"fa-badge fa-badge-loading"}):f>0&&i("span",{class:"fa-badge",children:f})]}),u&&i("button",{type:"button",class:"fa-icon-btn"+(m?" fa-active":""),onClick:_,title:h.agent,children:[i(Lr,{}),g&&i("span",{class:"fa-badge fa-badge-loading"})]}),i("div",{class:"fa-toolbar-sep"}),i("button",{type:"button",class:"fa-icon-btn fa-quit",onClick:d,title:h.quit,children:i(vr,{})})]})}var Ur=8,ys=2048;function It(e){return{x:Math.max(0,Math.min(window.innerWidth,e.clientX)),y:Math.max(0,Math.min(window.innerHeight,e.clientY))}}function Fr(e,t){let n=Math.floor(Math.min(e.x,t.x)),o=Math.floor(Math.min(e.y,t.y));return{left:n,top:o,width:Math.ceil(Math.max(e.x,t.x))-n,height:Math.ceil(Math.max(e.y,t.y))-o}}function Nr({active:e,tool:t,onPick:n,onRegion:o,onStroke:a}){let[r,s]=E(null),[l,f]=E(null),[c,d]=E(null),u=z(null),m=z(0);if(H(()=>{e||(s(null),f(null),d(null),u.current=null)},[e]),H(()=>{s(null),f(null),d(null),u.current=null},[t]),H(()=>()=>m.current&&cancelAnimationFrame(m.current),[]),!e)return null;let g=()=>{m.current||(m.current=requestAnimationFrame(()=>{m.current=0;let b=u.current;b&&b.kind==="draw"&&d(b.points.slice())}))},_=b=>{if(t==="pin"||b.button!==0||b.isPrimary===!1)return;b.preventDefault();try{b.currentTarget.setPointerCapture(b.pointerId)}catch{}let T=It(b);if(t==="region"){u.current={kind:"region",pointerId:b.pointerId,start:T},f(null);return}let L=[{x:T.x+window.scrollX,y:T.y+window.scrollY}];u.current={kind:"draw",pointerId:b.pointerId,points:L},d(L.slice())},x=b=>{if(t==="pin"){let D=xe(b.clientX,b.clientY);if(!D||D===document.body){s(null);return}let A=D.getBoundingClientRect();s({left:A.left,top:A.top,width:A.width,height:A.height});return}let T=u.current;if(!T||T.pointerId!==b.pointerId)return;if(T.kind==="region"){f(Fr(T.start,It(b)));return}let L=b.getCoalescedEvents?b.getCoalescedEvents():[];for(let D of L.length?L:[b]){if(T.points.length>=ys)break;let A=It(D),O={x:A.x+window.scrollX,y:A.y+window.scrollY},w=T.points[T.points.length-1];Math.hypot(O.x-w.x,O.y-w.y)<1.5||T.points.push(O)}g()},R=b=>{let T=u.current;if(!T||T.pointerId!==b.pointerId)return;if(b.preventDefault(),u.current=null,T.kind==="region"){let D=Fr(T.start,It(b));f(null),D.width>=Ur&&D.height>=Ur&&o(D);return}d(null);let L=tr(T.points);a(L||T.points,L?T.points:null)},v=()=>{u.current=null,f(null),d(null)},k=b=>{if(b.preventDefault(),b.stopPropagation(),t!=="pin")return;let T=xe(b.clientX,b.clientY)||document.body;n(T,b.clientX,b.clientY,dr(T,b.clientX,b.clientY))};return i("div",{class:"fa-capture fa-tool-"+t,onPointerDown:_,onPointerMove:x,onPointerUp:R,onPointerCancel:v,onMouseLeave:()=>s(null),onClick:k,children:[t==="pin"&&r&&r.width>0&&i("div",{class:"fa-highlight",style:{left:r.left+"px",top:r.top+"px",width:r.width+"px",height:r.height+"px"}}),l&&i("div",{class:"fa-region-live",style:{left:l.left+"px",top:l.top+"px",width:l.width+"px",height:l.height+"px"}}),c&&i("svg",{class:"fa-live-stroke",children:i("path",{d:Ae(c),transform:`translate(${-window.scrollX} ${-window.scrollY})`})})]})}function Hr({annotations:e,positions:t,openId:n,onOpen:o,draftPos:a}){return i("div",{class:"fa-pins",children:[e.map(r=>{var c,d;let s=t[r.id];if(!s)return null;let l=fe(re(r)),f=l.key==="done";return i("button",{type:"button",class:"fa-pin"+(r.id===n?" fa-pin-open":"")+(f?" fa-pin-done":""),style:{left:s.x+"px",top:s.y+"px","--fa-pin-color":l.color},onClick:u=>{u.stopPropagation(),o(r.id)},title:"#"+((c=r.number)!=null?c:r.index),children:i("span",{children:(d=r.number)!=null?d:r.index})},r.id)}),a&&i("div",{class:"fa-pin fa-pin-draft",style:{left:a.x+"px",top:a.y+"px"},children:i("span",{children:"+"})})]})}function ws({shape:e,box:t}){let n=e.w||t.width||1,o=e.h||t.height||1;return i("svg",{x:t.left,y:t.top,width:Math.max(1,t.width),height:Math.max(1,t.height),viewBox:`0 0 ${n} ${o}`,preserveAspectRatio:"none",overflow:"visible",children:e.strokes.map((a,r)=>i("path",{d:Ae(or(a)),"stroke-width":e.width||3,"vector-effect":"non-scaling-stroke"},r))})}function zr({kind:e,shape:t,box:n}){return e==="drawing"&&t&&Array.isArray(t.strokes)?i(ws,{shape:t,box:n}):i("rect",{class:"fa-shape-rect",x:n.left,y:n.top,width:Math.max(1,n.width),height:Math.max(1,n.height),rx:"4"})}function Wr({annotations:e,positions:t,openId:n,draft:o,draftPos:a}){let r=e.filter(l=>{let f=t[l.id];return pe(l)!=="pin"&&f&&f.box}),s=o&&o.kind!=="pin"&&a&&a.box;return!r.length&&!s?null:i("svg",{class:"fa-shapes",children:[r.map(l=>{let f=fe(re(l)),c="fa-shape"+(l.id===n?" fa-shape-open":"")+(f.key==="done"?" fa-shape-done":"");return i("g",{class:c,style:{"--fa-pin-color":f.color},children:i(zr,{kind:pe(l),shape:l.meta&&l.meta.shape,box:t[l.id].box})},l.id)}),s&&i("g",{class:"fa-shape fa-shape-open fa-shape-draft",children:i(zr,{kind:o.kind,shape:o.shape,box:a.box})})]})}function Br(e){if(!e)return null;let t="?";/edg\//i.test(e)?t="Edge":/opr\//i.test(e)?t="Opera":/chrome|crios/i.test(e)?t="Chrome":/firefox|fxios/i.test(e)?t="Firefox":/safari/i.test(e)&&(t="Safari");let n="?";return/windows/i.test(e)?n="Windows":/iphone|ipad|ipod/i.test(e)?n="iOS":/mac os/i.test(e)?n="macOS":/android/i.test(e)?n="Android":/linux/i.test(e)&&(n="Linux"),{browser:t,os:n}}function Vr(e){let t=e&&e.viewport&&e.viewport.w;return t?t<640?"mobile":t<1024?"tablet":"desktop":null}function At(e){let t=new Date(e);if(isNaN(t))return"";let n=Math.max(0,Date.now()-t.getTime()),o=Math.floor(n/6e4);if(o<1)return h.timeAgo.now;if(o<60)return o+" "+h.timeAgo.m;let a=Math.floor(o/60);if(a<24)return a+" "+h.timeAgo.h;let r=Math.floor(a/24);if(r<7)return r+" "+h.timeAgo.d;let s=Math.floor(r/7);return s<5?s+" "+h.timeAgo.w:Math.floor(r/30)+" "+h.timeAgo.mo}function Rt(e,t){let n=new Date(e);return isNaN(n)?"":n.toLocaleString(t.replace("_","-"))}function Mt(e){let t=window.innerWidth,n=window.innerHeight;if(t<640)return null;let o=e.x+20;o+320>t-12&&(o=e.x-20-320),o<12&&(o=12);let a=Math.max(12,Math.min(e.y-24,n-400));return{left:o+"px",top:a+"px"}}var xs=5*1024*1024,bs="image/*,.pdf,.zip",_s=/^(image\/|application\/pdf$|application\/(x-)?zip)/;function vs(e){return e>=1024*1024?(e/(1024*1024)).toFixed(1)+" Mo":Math.max(1,Math.round(e/1024))+" Ko"}function Pt(e){let[t,n]=E([]),[o,a]=E(!1),[r,s]=E(null),l=z(null);return{files:t,busy:o,error:r,pick:()=>l.current&&l.current.click(),remove:g=>n(_=>_.filter(x=>x!==g)),reset:()=>{n([]),s(null)},input:i("input",{ref:l,type:"file",multiple:!0,accept:bs,style:{display:"none"},onChange:async g=>{let _=Array.from(g.target.files||[]);g.target.value="",s(null);for(let x of _){if(x.size>xs){s(h.fileTooBig);continue}if(!_s.test(x.type)){s(h.fileType);continue}a(!0);try{let R=await ct(x);n(v=>[...v,R])}catch(R){R.unsupported?(s(h.uploadUnavailable),e&&e()):s(h.uploadFailed)}a(!1)}}})}}var $e=()=>i("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:i("path",{d:"m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"})});function Dt({files:e,onRemove:t}){return e.length?i("div",{class:"fa-attach-chips",children:e.map(n=>i("span",{class:"fa-attach-chip",title:n.name,children:[n.type&&n.type.startsWith("image/")&&i("img",{src:n.url,alt:""}),i("span",{class:"fa-attach-name",children:n.name}),i("button",{type:"button",onClick:()=>t(n),title:h.removeFile,children:i(me,{})})]},n.url))}):null}function $r({attachments:e}){if(!e||!e.length)return null;let t=e.filter(o=>o.type&&o.type.startsWith("image/")),n=e.filter(o=>!o.type||!o.type.startsWith("image/"));return i("div",{class:"fa-attachments",children:[t.length>0&&i("div",{class:"fa-attach-thumbs",children:t.map(o=>i("a",{href:o.url,target:"_blank",rel:"noopener",title:o.name,children:i("img",{src:o.url,alt:o.name,loading:"lazy"})},o.url))}),n.map(o=>i("a",{class:"fa-attach-file",href:o.url,target:"_blank",rel:"noopener",children:[i($e,{}),i("span",{class:"fa-attach-name",children:o.name}),o.size>0&&i("span",{class:"fa-attach-size",children:vs(o.size)})]},o.url))]})}function ks(e){return(e||"?").split(/\s+/).map(t=>t[0]).slice(0,2).join("").toUpperCase()}function Lt({comments:e,identity:t,onEdit:n,onDeleteComment:o}){let[a,r]=E(null),[s,l]=E(""),f=d=>{r(de(d)),l(d.value)},c=d=>{let u=s.trim();u&&u!==d.value&&n(de(d),u),r(null)};return i("div",{class:"fa-thread-comments",children:e.map((d,u)=>{let m=de(d),g=Co(d,t),_=d.modified&&d.created&&d.modified!==d.created;return i("div",{class:"fa-comment",children:[i("span",{class:"fa-avatar",children:ks(d.creator&&d.creator.name)}),i("div",{class:"fa-comment-main",children:[i("div",{class:"fa-comment-meta",children:[i("span",{class:"fa-comment-author",children:d.creator&&d.creator.name||"?"}),i("time",{title:Rt(d.modified||d.created,$.locale),children:[At(d.modified||d.created),_&&a!==m?" \xB7 "+h.edited:""]}),g&&a!==m&&i("span",{class:"fa-comment-tools",children:[i("button",{type:"button",title:h.edit,onClick:()=>f(d),children:i(Cr,{})}),u>0&&i("button",{type:"button",title:h.delete,onClick:()=>{window.confirm(h.deleteComment)&&o(m)},children:i(kt,{})})]})]}),a===m?i("div",{class:"fa-comment-edit",children:[i("textarea",{class:"fa-textarea",rows:2,value:s,onInput:x=>l(x.target.value),onKeyDown:x=>{x.key==="Enter"&&!x.shiftKey&&(x.preventDefault(),c(d)),x.key==="Escape"&&r(null)}}),i("div",{class:"fa-comment-edit-actions",children:[i("button",{type:"button",title:h.cancel,onClick:()=>r(null),children:i(me,{})}),i("button",{type:"button",class:"fa-edit-save",title:h.save,onClick:()=>c(d),children:i(St,{})})]})]}):i("div",{class:"fa-comment-text",children:d.value}),i($r,{attachments:d.attachments})]})]},m)})})}function vn({meta:e}){let t=Vr(e);if(!t)return null;let n=e.viewport.w+"\xD7"+e.viewport.h;return i("span",{class:"fa-device",title:n,children:t==="mobile"?i(Mr,{}):t==="tablet"?i(Rr,{}):i(Ar,{})})}function Ss(e){return window.location.origin+window.location.pathname+window.location.search+"#fa="+encodeURIComponent(e.id)}function Cs({annotation:e}){let t=e.meta||{},n=Br(t.ua),o=[];n&&o.push([h.details,n.browser+" \xB7 "+n.os]),t.viewport&&o.push(["Viewport",t.viewport.w+"\xD7"+t.viewport.h]);let a=ft(e);return a&&o.push(["\u{1F4C5}",Rt(a,$.locale)]),o.length?i("div",{class:"fa-info-panel",children:[i(vn,{meta:t}),o.map(([r,s])=>i("span",{title:r,children:s},r))]}):null}function Xr({annotation:e,pos:t,identity:n,onReply:o,onStatus:a,onDelete:r,onEditComment:s,onDeleteComment:l,onClose:f,uploadsEnabled:c,onUploadUnsupported:d}){var O;let[u,m]=E(""),[g,_]=E(!1),[x,R]=E(!1),v=Pt(d),k=ut(e),b=re(e),T=e.meta&&e.meta.screenshot,L=Mt(t),D=()=>{let w=u.trim();!w||v.busy||(o(w,v.files),m(""),v.reset())},A=()=>{navigator.clipboard.writeText(Ss(e)).then(()=>{R(!0),setTimeout(()=>R(!1),1500)}).catch(()=>{})};return i("div",{class:(L?"fa-popover":"fa-popover fa-sheet")+" fa-thread",style:L||void 0,children:[i("div",{class:"fa-thread-header",children:[i("span",{class:"fa-thread-index",style:{"--fa-pin-color":fe(b).color},children:(O=e.number)!=null?O:e.index}),i("select",{class:"fa-status-select",value:b,onChange:w=>a(w.target.value),children:oe.map(w=>i("option",{value:w.value,children:Re(w.value)},w.value))}),i("button",{type:"button",class:"fa-icon-btn fa-small"+(x?" fa-copied":""),onClick:A,title:x?h.linkCopied:h.copyLink,children:x?i(St,{}):i(kr,{})}),i("button",{type:"button",class:"fa-icon-btn fa-small"+(g?" fa-active":""),onClick:()=>_(!g),title:h.details,children:i(Sr,{})}),i("button",{type:"button",class:"fa-icon-btn fa-small",onClick:r,title:h.delete,children:i(kt,{})}),i("button",{type:"button",class:"fa-icon-btn fa-small",onClick:f,title:"\u2715",children:i(me,{})})]}),g&&i(Cs,{annotation:e}),T&&i("a",{class:"fa-screenshot"+(pe(e)==="pin"?"":" fa-screenshot-area"),href:T.url,target:"_blank",rel:"noopener",title:h.screenshot,children:i("img",{src:T.url,alt:h.screenshot,loading:"lazy"})}),i(Lt,{comments:k,identity:n,onEdit:s,onDeleteComment:l}),i(Dt,{files:v.files,onRemove:v.remove}),v.error&&i("p",{class:"fa-error",children:v.error}),i("div",{class:"fa-thread-reply",children:[c&&i("button",{type:"button",class:"fa-icon-btn fa-small"+(v.busy?" fa-busy":""),onClick:v.pick,disabled:v.busy,title:v.busy?h.uploading:h.attach,children:i($e,{})}),v.input,i("textarea",{class:"fa-textarea",rows:1,placeholder:h.placeholderReply,value:u,onInput:w=>m(w.target.value),onKeyDown:w=>{w.key==="Enter"&&!w.shiftKey&&(w.preventDefault(),D())}}),i("button",{type:"button",class:"fa-btn fa-btn-primary fa-btn-round",disabled:!u.trim()||v.busy,onClick:D,title:h.send,children:i(Pe,{})})]})]})}function qr({pos:e,onSubmit:t,onCancel:n,uploadsEnabled:o,onUploadUnsupported:a,drawing:r,onUndo:s}){let[l,f]=E(""),c=z(null),d=Pt(a),u=Mt(e);H(()=>{c.current&&c.current.focus()},[]);let m=()=>{let g=l.trim();g&&!d.busy&&t(g,d.files)};return i("div",{class:u?"fa-popover":"fa-popover fa-sheet",style:u||void 0,children:[i("textarea",{ref:c,class:"fa-textarea",rows:3,placeholder:h.placeholderComment,value:l,onInput:g=>f(g.target.value),onKeyDown:g=>{g.key==="Enter"&&(g.metaKey||g.ctrlKey)&&m()}}),r&&i("p",{class:"fa-composer-hint",children:h.drawHint}),i(Dt,{files:d.files,onRemove:d.remove}),d.error&&i("p",{class:"fa-error",children:d.error}),i("div",{class:"fa-popover-actions",children:[o&&i("button",{type:"button",class:"fa-icon-btn fa-small"+(d.busy?" fa-busy":""),onClick:d.pick,disabled:d.busy,title:d.busy?h.uploading:h.attach,children:i($e,{})}),d.input,r&&i("button",{type:"button",class:"fa-icon-btn fa-small",onClick:s,title:h.undoStroke,"aria-label":h.undoStroke,children:i(Dr,{})}),i("span",{class:"fa-actions-spacer"}),i("button",{type:"button",class:"fa-btn fa-btn-ghost",onClick:n,children:h.cancel}),i("button",{type:"button",class:"fa-btn fa-btn-primary",disabled:!l.trim()||d.busy,onClick:m,children:[i(Pe,{}),h.send]})]})]})}function kn(e){return e?e.replace(/%%/g,"/"):""}function Es({annotation:e}){let t=pe(e);if(t==="pin")return null;let n=t==="region"?h.kindRegion:h.kindDrawing;return i("span",{class:"fa-kind",title:n,"aria-label":n,children:t==="region"?i(De,{}):i(Tt,{})})}function Ts({onReply:e}){let[t,n]=E(""),o=()=>{let a=t.trim();a&&(e(a),n(""))};return i("div",{class:"fa-thread-reply",children:[i("textarea",{class:"fa-textarea",rows:1,placeholder:h.placeholderReply,value:t,onInput:a=>n(a.target.value),onKeyDown:a=>{a.key==="Enter"&&!a.shiftKey&&(a.preventDefault(),o())}}),i("button",{type:"button",class:"fa-btn fa-btn-primary fa-btn-round",disabled:!t.trim(),onClick:o,title:h.send,children:i(Pe,{})})]})}function Yr({open:e,tab:t="tasks",agent:n=null,agentFramed:o=!1,annotations:a,positions:r,activeId:s,identity:l,onSelect:f,onReply:c,onStatus:d,onEditComment:u,onDeleteComment:m,onClose:g}){let[_,x]=E("all"),[R,v]=E(null),[k,b]=E("page"),[T,L]=E(!1),[D,A]=E(null),O=z(!1);H(()=>{!e||O.current||(O.current=!0,on().then(M=>{A(M),L(!0)}).catch(()=>L(!1)))},[e]),H(()=>{k!=="site"||!T||on().then(A).catch(()=>b("page"))},[k,T]);let w=k==="site"&&Array.isArray(D),S=w?D:a,P=S.slice().sort((M,Q)=>new Date(dt(Q))-new Date(dt(M))),W=_==="all"?P:P.filter(M=>re(M)===_),K={all:S.length};for(let M of oe)K[M.value]=S.filter(Q=>re(Q)===M.value).length;let j=!!n&&t==="agent";return i("aside",{class:"fa-sidebar"+(e?" fa-sidebar-open":"")+(j?" fa-sidebar-agent":""),children:[!(j&&o)&&i("div",{class:"fa-sidebar-header",children:[i("h2",{children:j?h.agent:h.tasks}),!j&&T&&i("div",{class:"fa-seg fa-scope",children:[i("button",{type:"button",class:k==="page"?"fa-seg-active":"","aria-pressed":k==="page",onClick:()=>b("page"),children:h.thisPage}),i("button",{type:"button",class:k==="site"?"fa-seg-active":"","aria-pressed":k==="site",onClick:()=>b("site"),children:h.wholeSite})]}),i("button",{type:"button",class:"fa-icon-btn fa-small",onClick:g,title:h.close,"aria-label":h.close,children:i(me,{})})]}),n&&i("div",{class:"fa-agent"+(j?"":" fa-agent-hidden"),children:n}),!j&&i(te,{children:[i("div",{class:"fa-filters",children:[i("button",{type:"button",class:"fa-chip"+(_==="all"?" fa-chip-active":""),onClick:()=>x("all"),children:[h.all," ",i("b",{children:K.all})]}),oe.map(M=>i("button",{type:"button",class:"fa-chip"+(_===M.value?" fa-chip-active":""),style:{"--fa-chip-color":M.color},onClick:()=>x(M.value),children:[i("span",{class:"fa-chip-dot"}),Re(M.value)," ",i("b",{children:K[M.value]})]},M.value))]}),i("ul",{class:"fa-list",children:[W.length===0&&i("li",{class:"fa-empty",children:S.length===0?h.empty:h.emptyFiltered}),W.map(M=>{var Le;let Q=ut(M),_e=Math.max(0,Q.length-1),ge=fe(re(M)),Z=w&&M.url&&kn(M.url)!==window.location.pathname,se=!Z&&!!r[M.id],X=R===M.id,G=M.meta&&M.meta.screenshot;return i("li",{class:X?"fa-expanded":"",children:[i("div",{class:"fa-item"+(M.id===s?" fa-item-active":"")+(se||Z?"":" fa-item-unlocated"),children:[i("button",{type:"button",class:"fa-item-main",title:se||Z?"":h.notLocated,onClick:()=>{Z?window.location.href=kn(M.url)+"#fa="+encodeURIComponent(M.id):se?f(M.id):v(X?null:M.id)},children:[i("span",{class:"fa-item-pin",style:{"--fa-pin-color":ge.color},children:(Le=M.number)!=null?Le:M.index}),i("span",{class:"fa-item-body",children:[i("span",{class:"fa-item-text",children:(Q[0]||{}).value||""}),Z&&i("span",{class:"fa-item-page",children:[i(Ct,{})," ",kn(M.url)||"/"]}),i("span",{class:"fa-item-meta",children:[i("b",{children:To(M).name}),i("span",{children:"\xB7"}),i("time",{children:At(dt(M))}),_e>0&&i("span",{class:"fa-item-replies",children:[i(Me,{})," ",_e]}),i(Es,{annotation:M}),i(vn,{meta:M.meta}),!se&&!Z&&i(Pr,{})]})]}),i("span",{class:"fa-item-status",style:{"--fa-chip-color":ge.color},children:Re(ge.value)})]}),i("button",{type:"button",class:"fa-item-chevron"+(X?" fa-open":""),onClick:()=>v(X?null:M.id),title:X?"\u2212":"+",children:i(Er,{})})]}),X&&i("div",{class:"fa-item-detail",children:[!Z&&i("select",{class:"fa-status-select",value:ge.value,onChange:J=>d(M.id,J.target.value),children:oe.map(J=>i("option",{value:J.value,children:Re(J.value)},J.value))}),G&&i("a",{class:"fa-screenshot"+(pe(M)==="pin"?"":" fa-screenshot-area"),href:G.url,target:"_blank",rel:"noopener",title:h.screenshot,children:i("img",{src:G.url,alt:h.screenshot,loading:"lazy"})}),i(Lt,{comments:Q,identity:Z?null:l,onEdit:(J,Ye)=>u(M.id,J,Ye),onDeleteComment:J=>m(M.id,J)}),!Z&&i(Ts,{onReply:J=>c(M.id,J,[])})]})]},M.id)})]})]})]})}var Is=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function jr({onLogin:e,onCancel:t}){let[n,o]=E(""),[a,r]=E(""),[s,l]=E(null);return i("div",{class:"fa-modal-backdrop",onClick:t,children:i("form",{class:"fa-modal",onClick:c=>c.stopPropagation(),onSubmit:c=>{if(c.preventDefault(),!Is.test(a)){l(h.invalidEmail);return}e(n.trim(),a.trim())},children:[i("h3",{children:h.loginTitle}),i("p",{children:h.loginText}),i("label",{children:[h.username,i("input",{type:"text",required:!0,value:n,onInput:c=>o(c.target.value)})]}),i("label",{children:[h.email,i("input",{type:"email",required:!0,value:a,onInput:c=>r(c.target.value)})]}),s&&i("p",{class:"fa-error",children:s}),i("div",{class:"fa-popover-actions",children:[i("button",{type:"button",class:"fa-btn fa-btn-ghost",onClick:t,children:h.cancel}),i("button",{type:"submit",class:"fa-btn fa-btn-primary",disabled:!n.trim()||!a.trim(),children:h.validate})]})]})})}function Kr({onDismiss:e}){return i("div",{class:"fa-intro",children:[i("span",{class:"fa-intro-icon",children:i(Me,{})}),i("div",{class:"fa-intro-body",children:[i("b",{children:h.introTitle}),i("p",{children:h.introText})]}),i("button",{type:"button",class:"fa-btn fa-btn-primary",onClick:e,children:h.gotIt})]})}function Gr({positions:e}){let t=Object.entries(e).filter(([r,s])=>r!=="__draft"&&s),n=t.filter(([,r])=>r.y<0),o=t.filter(([,r])=>r.y>window.innerHeight),a=(r,s)=>{if(!r.length)return;let l=r.reduce((f,c)=>s==="up"?c[1].y>f[1].y?c:f:c[1].y<f[1].y?c:f);window.scrollBy({top:l[1].y-window.innerHeight/2,behavior:"smooth"})};return!n.length&&!o.length?null:i(te,{children:[n.length>0&&i("button",{type:"button",class:"fa-offscreen fa-offscreen-top",onClick:()=>a(n,"up"),title:n.length+" "+h.above,children:[i(Tr,{}),n.length]}),o.length>0&&i("button",{type:"button",class:"fa-offscreen fa-offscreen-bottom",onClick:()=>a(o,"down"),title:o.length+" "+h.below,children:[i(Ir,{}),o.length]})]})}var Zr="faaaster-agent-panel",Qr=1,Ut="fa_panel",As=30,ea=4*1024*1024,Rs=2e4,Ms=1e3,Ps=/^[A-Za-z0-9_-]{1,64}$/,Ds=new Set(["ready","connected","disconnected","turn-state","highlight","preview-css","reload","annotation-saved","close"]);function Ot(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function ta(){let e=$.agent;if(!e||!e.applicationId||!e.instanceName||!e.host)return null;let t;try{let n=new URL(e.host);if(n.protocol!=="https:"&&n.protocol!=="http:")return null;t=n.origin}catch(n){return console.warn("[faaaster-annotate] agent host invalid",n),null}return{origin:t,applicationId:String(e.applicationId),instanceName:String(e.instanceName)}}function Ft(){return new URLSearchParams(window.location.search).get(Ut)==="1"}function na(){return Ft()||st(Ut)!==void 0}function oa(e,t){let n=window.location.protocol==="https:"?"; Secure":"";document.cookie=Ut+"="+e+"; path=/; max-age="+t+"; SameSite=Lax"+n}function ra(){oa("1",As*24*60*60)}function aa(){st(Ut)!==void 0&&oa("",0)}function Sn(e){let t=new URLSearchParams({applicationId:e.applicationId,instanceName:e.instanceName,close:"1"});return e.origin+"/embed/agent?"+t.toString()}function ia(e,t){return{source:Zr,version:Qr,type:e,payload:t}}function Xe(e){return typeof e=="number"&&Number.isFinite(e)}function sa(e,t){if(e.origin!==t.origin||!e.source||!t.sources.includes(e.source))return null;let n=e.data;if(!Ot(n)||n.source!==Zr||n.version!==Qr||!Ds.has(n.type)||!Ot(n.payload))return null;let o=n.payload;switch(n.type){case"turn-state":return typeof o.busy=="boolean"?{type:n.type,payload:{busy:o.busy}}:null;case"highlight":{let a=typeof o.selector=="string"&&o.selector&&o.selector.length<=Ms?o.selector:null,r=o.rect,s=Ot(r)&&Xe(r.x)&&Xe(r.y)&&Xe(r.width)&&Xe(r.height)&&r.width>0&&r.height>0?{x:r.x,y:r.y,width:r.width,height:r.height}:null;return a||s?{type:n.type,payload:{selector:a,rect:s}}:null}case"preview-css":return typeof o.css=="string"&&o.css.length<=Rs?{type:n.type,payload:{css:o.css}}:null;case"connected":{let a=o.identity,r=Ot(a)&&typeof a.name=="string"&&a.name&&a.name.length<=200&&typeof a.email=="string"&&a.email&&a.email.length<=320?{name:a.name,email:a.email}:null;return{type:n.type,payload:{identity:r}}}case"annotation-saved":return typeof o.requestId=="string"&&Ps.test(o.requestId)&&typeof o.ok=="boolean"?{type:n.type,payload:{requestId:o.requestId,ok:o.ok,number:Xe(o.number)?o.number:null,error:typeof o.error=="string"&&o.error.length<=200?o.error:null}}:null;default:return{type:n.type,payload:{}}}}function la(e){if(e.selector)try{let t=document.querySelector(e.selector);if(t&&!t.closest("#faaaster-annotate-root"))return{el:t}}catch(t){console.warn("[faaaster-annotate] agent highlight selector refused",t)}return e.rect?{rect:e.rect}:null}var Jr="faaaster-agent-preview-css";function ca(e){let t=document.getElementById(Jr);if(!e){t&&t.remove();return}t||(t=document.createElement("style"),t.id=Jr,document.head.appendChild(t)),t.textContent=e}function fa(e){return new Promise((t,n)=>{let o=new FileReader;o.onload=()=>t(String(o.result)),o.onerror=()=>n(o.error||new Error("read failed")),o.readAsDataURL(e)})}function Ls(e){for(let t of e.composedPath())if(t instanceof Element&&t.matches("a[href], area[href]"))return t;return null}function ua(e){let t=!1,n=0,o=r=>{t||(r.preventDefault(),r.returnValue="")},a=r=>{if(r.defaultPrevented||r.button!==0||r.metaKey||r.ctrlKey||r.shiftKey||r.altKey)return;let s=Ls(r);if(!s||s.hasAttribute("download"))return;let l=(s.getAttribute("target")||"").toLowerCase();if(l&&l!=="_self"&&l!=="_top"&&l!=="_parent")return;let f;try{f=new URL(s.getAttribute("href"),document.baseURI)}catch{return}if(f.protocol!=="https:"&&f.protocol!=="http:")return;let c=window.location;if(!(f.origin===c.origin&&f.pathname===c.pathname&&f.search===c.search&&f.hash)){if(window.confirm(e)){t=!0,window.clearTimeout(n),n=window.setTimeout(()=>{t=!1},1e3);return}r.preventDefault(),r.stopImmediatePropagation()}};return window.addEventListener("beforeunload",o),document.addEventListener("click",a,!0),()=>{window.clearTimeout(n),window.removeEventListener("beforeunload",o),document.removeEventListener("click",a,!0)}}var Os=4e3,da=440,Us=2e4;function Fs(){return Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}function Ns(e,t){let n=String(e.effectiveDirective||e.violatedDirective||"");return/^(frame-src|child-src|default-src)\b/.test(n)&&String(e.blockedURI||"").startsWith(t)}function pa(e,t){let n=z(null),o=z(t);o.current=t;let a=z(null),[r,s]=E("frame"),[l,f]=E(null),[c,d]=E(!1),[u,m]=E(null),[g,_]=E(!1),[x,R]=E(null),v=z(!1);v.current=c;let k=z(new Map),b=q(A=>{for(let[O,w]of k.current)window.clearTimeout(w.timer),w.reject(new Error(A)),k.current.delete(O)},[]),T=q((A,O)=>{if(!e)return!1;let w=a.current,S=w&&!w.closed?w:n.current&&n.current.contentWindow;return S?(S.postMessage(ia(A,O),e.origin),!0):!1},[e]);H(()=>{if(!e)return;let A=O=>{let w=sa(O,{origin:e.origin,sources:[n.current&&n.current.contentWindow,a.current].filter(Boolean)});if(w)switch(w.type){case"connected":ra(),d(!0),m(w.payload.identity);break;case"disconnected":aa(),d(!1),m(null),_(!1),b("disconnected");break;case"annotation-saved":{let S=k.current.get(w.payload.requestId);if(!S)break;k.current.delete(w.payload.requestId),window.clearTimeout(S.timer),w.payload.ok?S.resolve({number:w.payload.number}):S.reject(new Error(w.payload.error||"refused"));break}case"turn-state":_(w.payload.busy);break;case"highlight":R(la(w.payload));break;case"preview-css":ca(w.payload.css);break;case"reload":window.location.reload();break;case"close":o.current&&o.current();break;default:break}};return window.addEventListener("message",A),()=>window.removeEventListener("message",A)},[e,b]),H(()=>{if(!e)return;let A=O=>{Ns(O,e.origin)&&(console.warn("[faaaster-annotate] the site's policy refuses the agent frame",{directive:O.effectiveDirective||O.violatedDirective}),s("blocked"))};return document.addEventListener("securitypolicyviolation",A),()=>document.removeEventListener("securitypolicyviolation",A)},[e]),H(()=>{if(l!=="open")return;let A=window.setInterval(()=>{let O=a.current;O&&!O.closed||(f("closed"),d(!1),m(null),_(!1),b("window closed"))},1e3);return()=>window.clearInterval(A)},[l,b]);let L=q(A=>new Promise((O,w)=>{if(!v.current){w(new Error("not connected"));return}let S=Fs();if(!T("annotation",{...A,requestId:S})){w(new Error("no agent window"));return}let P=window.setTimeout(()=>{k.current.delete(S),w(new Error("no answer"))},Us);k.current.set(S,{resolve:O,reject:w,timer:P})}),[T]),D=q(()=>{if(!e)return;let A=a.current;if(A&&!A.closed){A.focus();return}let O=Math.min(820,(window.screen.availHeight||860)-40),w=Math.max(0,(window.screenX||0)+window.outerWidth-da-24),S=Math.max(0,(window.screenY||0)+24),P=window.open(Sn(e),"faaaster-agent","popup,width="+da+",height="+O+",left="+w+",top="+S);if(!P){console.warn("[faaaster-annotate] the browser refused the agent window"),f("refused");return}a.current=P,f("open")},[e]);return{frameRef:n,mode:r,detached:l,connected:c,identity:c?u:null,busy:g,highlight:x,clearHighlight:()=>R(null),post:T,openWindow:D,writeAnnotation:L}}function ha(e){H(()=>{if(e)return ua(h.agentLeaveConfirm)},[e])}function Hs(e){if(e.el){if(!e.el.isConnected)return null;let r=e.el.getBoundingClientRect();return{left:r.left,top:r.top,width:r.width,height:r.height}}let{x:t,y:n,width:o,height:a}=e.rect;return{left:t-window.scrollX,top:n-window.scrollY,width:o,height:a}}function ma({target:e,onDone:t}){let[n,o]=E(null);return H(()=>{if(!e)return;if(e.el)e.el.scrollIntoView({behavior:"smooth",block:"center"});else{let{x:l,y:f,width:c,height:d}=e.rect;window.scrollTo({left:Math.max(0,l+c/2-window.innerWidth/2),top:Math.max(0,f+d/2-window.innerHeight/2),behavior:"smooth"})}let a=0,r=()=>{o(Hs(e)),a=requestAnimationFrame(r)};r();let s=window.setTimeout(t,Os);return()=>{cancelAnimationFrame(a),window.clearTimeout(s)}},[e]),!e||!n?null:i("div",{class:"fa-agent-highlight",style:{left:n.left+"px",top:n.top+"px",width:n.width+"px",height:n.height+"px"}})}function ga({site:e,channel:t,load:n,picking:o,onPick:a,notice:r}){let s=t.connected,l=o?o==="pin"?h.agentPickPin:h.agentPickRegion:r;return i("div",{class:"fa-agent-body",children:[t.mode==="frame"&&n&&i("iframe",{ref:t.frameRef,class:"fa-agent-frame",src:Sn(e),title:h.agent}),t.mode==="blocked"&&i("div",{class:"fa-agent-detached",children:[i("p",{children:t.detached==="open"?h.agentWindowOpen:t.detached==="closed"?h.agentWindowClosed:t.detached==="refused"?h.agentWindowRefused:h.agentBlocked}),i("button",{type:"button",class:"fa-btn fa-btn-primary",onClick:t.openWindow,children:[i(Ct,{})," ",t.detached==="open"?h.agentWindowFocus:h.agentWindowOpenButton]})]}),(s||l)&&i("div",{class:"fa-agent-foot",children:[l&&i("p",{class:"fa-agent-note",role:"status",children:l}),s&&i("div",{class:"fa-agent-show",children:[i("span",{children:h.agentShow}),i("button",{type:"button",class:"fa-chip"+(o==="pin"?" fa-chip-active":""),onClick:()=>a(o==="pin"?null:"pin"),children:[i(Et,{})," ",h.agentShowElement]}),i("button",{type:"button",class:"fa-chip"+(o==="region"?" fa-chip-active":""),onClick:()=>a(o==="region"?null:"region"),children:[i(De,{})," ",h.agentShowRegion]})]})]})]})}function zs(){let e=uo(),t=$.wpUser&&$.wpEmail?{name:$.wpUser,email:$.wpEmail}:e.username&&e.email?{name:e.username,email:e.email}:null,n=$.forcedAnnotate==="true"?"comment":$.forcedAnnotate==="false"?"browse":e.annotateMode?"comment":"browse";return{cookie:e,identity:t,mode:n}}var Ht={color:"#f43f5e",width:3},Nt=24,Ws=64,Bs=1200;function qe(e){try{return e()}catch(t){console.warn("[faaaster-annotate] context skipped",t);return}}function Vs(e){let t=1,n=e.map(a=>pn(a,t)),o=()=>n.reduce((a,r)=>a+r.length,0);for(;o()>Bs&&t<64;)t*=2,n=e.map(a=>pn(a,t));return n}function Cn(e,t,n){let o=rr(e),a=document.documentElement,r=Math.max(0,Math.floor(o.left-Nt)),s=Math.max(0,Math.floor(o.top-Nt)),l=Math.min(a.scrollWidth,Math.ceil(o.left+o.width+Nt)),f=Math.min(a.scrollHeight,Math.ceil(o.top+o.height+Nt)),c={left:r,top:s,width:Math.max(1,l-r),height:Math.max(1,f-s)},d={left:r-window.scrollX,top:s-window.scrollY,width:c.width,height:c.height},u=e[e.length-1][0],m={x:u.x-window.scrollX,y:u.y-window.scrollY},g=xt(d,"drawing",m);return{kind:"drawing",el:g.el,anchor:g,area:c,strokes:e,forms:t,originals:n,shape:{w:c.width,h:c.height,color:Ht.color,width:Ht.width,strokes:Vs(e).map(_=>nr(_,r,s)),forms:t},context:qe(()=>vt(g.el,d))}}function $s(e){return e instanceof Element&&!!e.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')}function Xs(e,t){let[n,o]=E({}),a=z(new Map),r=z(0),s=q(()=>{r.current=0;let f=a.current,c={};for(let d of e){let u=f.get(d.id);(u===void 0||u&&!u.el.isConnected)&&(u=gn(d),f.set(d.id,u));let m=u?wn(u):null;c[d.id]=m?{...m,legacy:u.legacy}:null}if(t&&t.kind==="pin"){let d=t.el.isConnected?t.el.getBoundingClientRect():null;c.__draft=d?{x:d.left+d.width*t.anchor.relX,y:d.top+d.height*t.anchor.relY}:null}else if(t){let{frag:d}=t.anchor;c.__draft=t.el.isConnected?wn({el:t.el,relX:d.x,relY:d.y,relW:d.w,relH:d.h}):null}o(c)},[e,t]),l=q(()=>{r.current||(r.current=requestAnimationFrame(s))},[s]);return H(()=>{a.current=new Map,s()},[s]),H(()=>{window.addEventListener("scroll",l,{capture:!0,passive:!0}),window.addEventListener("resize",l);let f=new MutationObserver(l);f.observe(document.body,{subtree:!0,childList:!0,attributes:!0});let c=new ResizeObserver(l);return c.observe(document.body),()=>{window.removeEventListener("scroll",l,{capture:!0}),window.removeEventListener("resize",l),f.disconnect(),c.disconnect(),r.current&&cancelAnimationFrame(r.current)}},[l]),n}function ya(){let e=Ne(zs,[]),[t,n]=E([]),[o,a]=E(!0),[r,s]=E(e.mode),[l,f]=E(e.identity),[c,d]=E(!0),u=Ne(()=>na()?ta():null,[]),[m,g]=E(()=>!!u&&Ft()),[_,x]=E(()=>u&&Ft()?"agent":"tasks"),[R,v]=E(!1),[k,b]=E(null),[T,L]=E(null),D=pa(u,()=>g(!1));ha(D.busy);let A=D.identity||l,O=z(null);O.current=D.connected?D.writeAnnotation:null;let[w,S]=E(null),[P,W]=E(null),[K,j]=E("pin"),[M,Q]=E(!1),[_e,ge]=E(e.cookie.showIntro),[Z,se]=E(!0),X=Xs(t,P);H(()=>{u&&m&&_==="agent"&&v(!0)},[u,m,_]),H(()=>{if(!T)return;let p=window.setTimeout(()=>L(null),5e3);return()=>window.clearTimeout(p)},[T]),H(()=>{tn({username:l?l.name:!1,email:l?l.email:!1,annotateMode:r==="comment",showIntro:_e,disabled:!1})},[l,r,_e]),H(()=>{nn().then(p=>n(ke(p))).catch(p=>console.error("[faaaster-annotate] load failed",p)).finally(()=>a(!1))},[]),H(()=>{let p=y=>{if(P&&P.kind==="drawing"&&(y.metaKey||y.ctrlKey)&&!y.shiftKey&&y.key.toLowerCase()==="z"&&!$s(y.composedPath()[0])){y.preventDefault(),Rn();return}y.key==="Escape"&&(k?b(null):P?W(null):w?S(null):m&&g(!1))};return document.addEventListener("keydown",p),()=>document.removeEventListener("keydown",p)},[k,P,w,m]);let G=z(t);G.current=t;let Le=z(new Set),J=z(new Set),Ye=z(new Set),je=z(Promise.resolve()),En=z(!0),Ke=q(p=>{let y=p(G.current);G.current=y,n(y)},[]),Ge=q(async()=>{let p=await nn(),y=Ro(p,G.current,Le.current,J.current,Ye.current);JSON.stringify(y)!==JSON.stringify(G.current)&&(G.current=y,n(y))},[]),Tn=q(async()=>{try{await Ge()}catch{}await go(G.current)},[Ge]),zt=q((p,y)=>{y!=null&&Ke(C=>C.map(I=>I.id===p&&I.number!==y?{...I,number:y}:I))},[Ke]),In=q(async p=>{let y=O.current;if(y)try{if(p.type==="delete")await y({op:"delete",url:ie,id:p.id});else{let C=G.current.find(U=>U.id===p.id);if(!C)return;let I=await y({op:"upsert",url:ie,annotation:C});zt(p.id,I.number)}return}catch(C){console.warn("[faaaster-annotate] the agent did not write the note, the site's relay does",C)}if(En.current)try{if(p.type==="delete")await mo(p.id);else{let C=G.current.find(I=>I.id===p.id);if(C){let I=await ho(C);I&&zt(p.id,I.number)}}return}catch(C){if(!C.unsupported)throw C;En.current=!1}await Tn()},[Tn,zt]),le=q((p,y)=>{Ke(p),y.type==="delete"?J.current.add(y.id):Le.current.add(y.id),je.current=je.current.then(()=>In(y)).catch(C=>console.error("[faaaster-annotate] save failed",C))},[Ke,In]);H(()=>{if(!$.pollInterval)return;let p=setInterval(()=>{document.visibilityState==="visible"&&(je.current=je.current.then(()=>Ge().catch(()=>{})))},$.pollInterval);return()=>clearInterval(p)},[Ge]);let Wt=q(()=>A?!0:(Q(!0),!1),[A]),_a=p=>{s(p),W(null),p==="comment"?(ge(!1),A||Q(!0)):S(null)},va=p=>{j(p),W(null)},ka=p=>{b(p),L(null),p&&(W(null),S(null),window.innerWidth<640&&g(!1))},An=async(p,y)=>{b(null),x("agent"),g(!0);let C=null;try{let{blob:U}=await hn(p),we=await fa(U);we.length<=ea?C=we:console.warn("[faaaster-annotate] agent capture too large",{length:we.length})}catch(U){console.warn("[faaaster-annotate] agent capture skipped",U)}let I=D.post("context",{url:window.location.href,title:document.title||null,context:y||{v:1},capture:C});I||console.warn("[faaaster-annotate] the agent is not reachable"),L(I?h.agentContextSent:h.agentContextFailed)},Sa=(p,y,C,I)=>{if(k){An({kind:"pin",el:p,relX:I.relX,relY:I.relY},qe(()=>_n(p,y,C)));return}Wt()&&(S(null),W({kind:"pin",el:p,anchor:I,context:qe(()=>_n(p,y,C))}))},Ca=p=>{if(k){let C=xt(p,"region");An({kind:"region",area:{left:p.left+window.scrollX,top:p.top+window.scrollY,width:p.width,height:p.height}},qe(()=>vt(C.el,p)));return}if(!Wt())return;S(null);let y=xt(p,"region");W({kind:"region",el:y.el,anchor:y,context:qe(()=>vt(y.el,p))})},Ea=(p,y)=>{Wt()&&(S(null),W(C=>{let I=C&&C.kind==="drawing"?C:{strokes:[],forms:[],originals:[]};return I.strokes.length>=Ws?C:Cn([...I.strokes,p],[...I.forms,y?"ellipse":"stroke"],[...I.originals,y])}))},Rn=()=>{W(p=>{if(!p||p.kind!=="drawing")return p;let y=p.strokes.length-1;if(p.originals[y]){let C=p.strokes.slice(),I=p.forms.slice(),U=p.originals.slice();return C[y]=U[y],I[y]="stroke",U[y]=null,Cn(C,I,U)}return y<=0?null:Cn(p.strokes.slice(0,-1),p.forms.slice(0,-1),p.originals.slice(0,-1))})},Ta=q((p,y)=>{hn(y).then(({blob:C,width:I,height:U})=>{let we=C.type==="image/webp"?"webp":"jpg",Pa=new File([C],"capture-"+p.replace("#","")+"."+we,{type:C.type});return ct(Pa).then(Da=>{le(La=>La.map(Bt=>Bt.id===p?vo(Bt,{url:Da.url,w:I,h:U}):Bt),{type:"upsert",id:p})})}).catch(C=>{C&&C.unsupported?se(!1):console.warn("[faaaster-annotate] screenshot skipped",C)})},[le]),Ia=(p,y)=>{if(!P||!A)return;let C=xo({text:p,creator:A,anchor:P.anchor,attachments:y,context:P.context,shape:P.kind==="drawing"?P.shape:void 0}),I={kind:"pin",el:P.el,relX:P.anchor.relX,relY:P.anchor.relY};if(P.kind==="region"){let U=X.__draft&&X.__draft.box;U&&(I={kind:"region",area:{left:U.left+window.scrollX,top:U.top+window.scrollY,width:U.width,height:U.height}})}else P.kind==="drawing"&&(I={kind:"drawing",area:P.area,drawing:{strokes:P.strokes,color:Ht.color,width:Ht.width}});W(null),le(U=>ke([...U,C]),{type:"upsert",id:C.id}),S(C.id),Z&&Ta(C.id,I)},Mn=(p,y,C)=>{A&&le(I=>I.map(U=>U.id===p?bo(U,y,A,C):U),{type:"upsert",id:p})},Pn=(p,y)=>{le(C=>C.map(I=>I.id===p?_o(I,y):I),{type:"upsert",id:p})},Aa=p=>{window.confirm(h.deleteConfirm)&&(S(null),le(y=>ke(y.filter(C=>C.id!==p)),{type:"delete",id:p}))},Dn=(p,y,C)=>{le(I=>I.map(U=>U.id===p?ko(U,y,C):U),{type:"upsert",id:p})},Ln=(p,y)=>{Ye.current.add(p+"::"+y),le(C=>C.map(I=>I.id===p?So(I,y):I),{type:"upsert",id:p})},Ra=(p,y)=>{f({name:p,email:y}),Q(!1),yo(p,y)},On=p=>{window.innerWidth<640&&g(!1);let y=t.find(U=>U.id===p);if(!y)return;let C=gn(y);if(!C)return;let I=yn(C);if(I&&!C.fixed){let we=I.height<window.innerHeight-160?I.top+I.height/2-window.innerHeight/2:I.top-80;window.scrollBy({top:we,behavior:"smooth"})}else I||C.el.scrollIntoView({behavior:"smooth",block:"center"});d(!0),window.setTimeout(()=>S(p),350)};H(()=>{if(o)return;let p=/#fa=([^&]+)/.exec(window.location.hash);if(!p)return;let y=decodeURIComponent(p[1]);G.current.find(C=>C.id===y)&&On(y)},[o]);let Ma=()=>{tn({username:l?l.name:!1,email:l?l.email:!1,annotateMode:!1,showIntro:!1,disabled:!0});let p=new URL(window.location.href);p.searchParams.delete("t"),window.location.href=p.href},ye=t.find(p=>p.id===w),Un=w?X[w]:null;return i("div",{class:"fa-root"+(m?" fa-root-sidebar":""),children:[i(Nr,{active:!!k||r==="comment"&&!M&&(!P||K==="draw"&&P.kind==="drawing"),tool:k||K,onPick:Sa,onRegion:Ca,onStroke:Ea}),c&&i(Wr,{annotations:t,positions:X,openId:w,draft:P,draftPos:P?X.__draft:null}),c&&i(Hr,{annotations:t,positions:X,openId:w,onOpen:p=>{W(null),S(p===w?null:p)},draftPos:P?X.__draft:null}),P&&X.__draft&&i(qr,{pos:X.__draft,onSubmit:Ia,onCancel:()=>W(null),uploadsEnabled:Z,onUploadUnsupported:()=>se(!1),drawing:P.kind==="drawing",onUndo:Rn}),ye&&Un&&i(Xr,{annotation:ye,pos:Un,identity:A,onReply:(p,y)=>Mn(ye.id,p,y),onStatus:p=>Pn(ye.id,p),onDelete:()=>Aa(ye.id),onEditComment:(p,y)=>Dn(ye.id,p,y),onDeleteComment:p=>Ln(ye.id,p),onClose:()=>S(null),uploadsEnabled:Z,onUploadUnsupported:()=>se(!1)}),c&&i(Gr,{positions:X}),D.highlight&&i(ma,{target:D.highlight,onDone:D.clearHighlight}),i(Yr,{open:m,tab:_,agentFramed:D.mode==="frame",agent:u?i(ga,{site:u,channel:D,load:R,picking:k,onPick:ka,notice:T}):null,annotations:t,positions:X,activeId:w,identity:A,onSelect:On,onReply:Mn,onStatus:Pn,onEditComment:Dn,onDeleteComment:Ln,onClose:()=>g(!1)}),_e&&r!=="comment"&&i(Kr,{onDismiss:()=>ge(!1)}),M&&i(jr,{onLogin:Ra,onCancel:()=>{Q(!1),s("browse")}}),i(Or,{mode:r,onMode:_a,tool:K,onTool:va,pinsVisible:c,onTogglePins:()=>d(!c),sidebarOpen:m&&_==="tasks",onToggleSidebar:()=>{m&&_==="tasks"?g(!1):(x("tasks"),g(!0))},agent:!!u,agentOpen:m&&_==="agent",agentBusy:D.busy,onToggleAgent:()=>{m&&_==="agent"?g(!1):(x("agent"),g(!0))},count:t.length,loading:o,onDisable:Ma})]})}var wa=`/* All styles live inside the shadow root \u2014 they cannot leak into the page,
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
  color: #0f1722;
  /* Faaaster's design system (\xAB Calm Grid \xBB): navy + teal, flat greys */
  --fa-text: #0f1722;
  --fa-text-2: #46525f;
  --fa-muted: #7e8995;
  --fa-accent: #00458b;
  --fa-accent-dark: #005cb3;
  --fa-accent-soft: #e7f0f9;
  --fa-teal: #3fd2c7;
  --fa-teal-deep: #14a89c;
  --fa-surface: #ffffff;
  --fa-surface-2: #f4f6f9;
  --fa-surface-3: #e9edf2;
  --fa-border: #dee3ea;
  --fa-border-strong: #c3cbd6;
  --fa-hairline: #ebeef3;
  --fa-shadow: 0 4px 16px rgba(15, 23, 34, 0.1), 0 1px 2px rgba(15, 23, 34, 0.05);
  --fa-radius: 10px;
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
  background: rgba(0, 69, 139, 0.08);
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
  background: rgba(0, 69, 139, 0.08);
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
  background: var(--fa-surface-2);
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
  background: var(--fa-surface-2);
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
  color: #d63125;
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
  background: var(--fa-surface-2);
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
  background: var(--fa-accent-soft);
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
  color: var(--fa-text-2);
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
  background: var(--fa-surface-2);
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
  color: #14a89c !important;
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
  background: var(--fa-accent-soft);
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
  background: var(--fa-surface-2);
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
  background: var(--fa-accent-soft);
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
  background: var(--fa-surface-2);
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
  background: var(--fa-surface-2);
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
  background: var(--fa-surface-2);
  color: var(--fa-text);
}

.fa-icon-btn.fa-active {
  color: var(--fa-accent);
  background: var(--fa-accent-soft);
}

.fa-icon-btn.fa-small {
  width: 28px;
  height: 28px;
}

.fa-quit:hover {
  color: #d63125;
  background: #fcefee;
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
  width: 400px;
  max-width: 100vw;
  background: var(--fa-surface);
  border-left: 1px solid var(--fa-border);
  box-shadow: -8px 0 24px rgba(15, 23, 34, 0.08);
  display: flex;
  flex-direction: column;
  transform: translateX(105%);
  transition: transform 200ms ease;
}

.fa-sidebar-open {
  transform: none;
}

/* The same height and title as the agent frame's header (.agent-embed-h). */
.fa-sidebar-header {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 6px 0 16px;
  border-bottom: 1px solid var(--fa-hairline);
}

.fa-sidebar-header h2 {
  flex: 1;
  min-width: 0;
  font-size: 14px;
  font-weight: 600;
}

/* Segmented control, as the dashboard's \`.seg\`. */
.fa-seg {
  display: inline-flex;
  gap: 1px;
  padding: 2px;
  background: var(--fa-surface);
  border: 1px solid var(--fa-border);
  border-radius: 8px;
}

.fa-seg button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  color: var(--fa-text-2);
  white-space: nowrap;
}

.fa-seg button:hover {
  color: var(--fa-text);
}

.fa-seg .fa-seg-active {
  background: var(--fa-surface-3);
  color: var(--fa-text);
  font-weight: 600;
}

/* One row that scrolls sideways; the right edge fades out, and the padding
   lets the last chip clear the fade once scrolled to the end. */
.fa-filters {
  display: flex;
  gap: 6px;
  padding: 10px 32px 12px 16px;
  overflow-x: auto;
  scrollbar-width: none;
  -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 32px), transparent);
  mask-image: linear-gradient(to right, #000 calc(100% - 32px), transparent);
}

.fa-filters::-webkit-scrollbar {
  display: none;
}

/* the line under the filters: on the list, out of the fade */
.fa-filters + .fa-list {
  border-top: 1px solid var(--fa-hairline);
}

.fa-chip {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 1px solid var(--fa-border);
  border-radius: 999px;
  padding: 3px 10px;
  background: var(--fa-surface);
  font-size: 12px;
  font-weight: 550;
  color: var(--fa-text-2);
  white-space: nowrap;
}

.fa-chip:hover {
  border-color: var(--fa-border-strong);
  color: var(--fa-text);
}

.fa-chip b {
  font-weight: 600;
  color: var(--fa-muted);
  font-variant-numeric: tabular-nums;
}

.fa-chip-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--fa-chip-color, var(--fa-accent));
}

.fa-chip-active,
.fa-chip-active:hover {
  border-color: var(--fa-surface-3);
  background: var(--fa-surface-3);
  color: var(--fa-text);
}

.fa-chip-active b {
  color: var(--fa-text-2);
}

.fa-list {
  flex: 1;
  overflow-y: auto;
  list-style: none;
}

.fa-empty {
  padding: 48px 24px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--fa-muted);
  text-align: center;
}

.fa-item {
  display: flex;
  align-items: stretch;
  border-bottom: 1px solid var(--fa-hairline);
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
  border-bottom: 1px solid var(--fa-hairline);
  background: var(--fa-surface-2);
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

/* The scope, in the header: smaller than the title, beside the close. */
.fa-scope {
  flex: none;
}

.fa-scope button {
  padding: 3px 9px;
  border-radius: 5px;
  font-size: 12px;
}

/* ---------- agent panel ---------- */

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

/* Under the frame's composer, as its toolbar: no line between them. */
.fa-agent-foot {
  flex: none;
  padding: 0 12px 12px;
}

.fa-agent-show {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 0 4px;
  font-size: 12px;
  color: var(--fa-text-2);
}

.fa-agent-show > span {
  margin-right: 2px;
}

.fa-agent-show svg {
  width: 14px;
  height: 14px;
}

.fa-agent-note {
  margin-bottom: 8px;
  padding: 8px 10px;
  border-radius: 8px;
  font-size: 12px;
  color: var(--fa-text-2);
  background: var(--fa-accent-soft);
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
  background: var(--fa-surface-2);
}

.fa-item-active {
  background: var(--fa-accent-soft);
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

/* With the sidebar open, the toolbar and the intro centre on the part of the
   page left visible: never over the sidebar, where they would cover the
   agent's frame (its approvals check that nothing covers them). */
@media (min-width: 640px) {
  .fa-root-sidebar .fa-toolbar,
  .fa-root-sidebar .fa-intro {
    left: calc((100% - 400px) / 2);
  }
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
  color: #d63125;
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
  background: var(--fa-accent-soft);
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
`;var xa="faaaster-annotate-root";function ba(){if(document.getElementById(xa)||window!==window.top)return;let e=document.createElement("div");e.id=xa,document.body.appendChild(e);let t=e.attachShadow({mode:"open"}),n=document.createElement("style");n.textContent=wa,t.appendChild(n);let o=document.createElement("div");o.className="fa-app",t.appendChild(o),Jn(i(ya,{}),o)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ba):ba();})();
