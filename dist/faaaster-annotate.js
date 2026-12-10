(()=>{var ht,z,xo,ui,me,mo,bo,_o,wn,lt,Ve,vo,_n,yn,xn,di,ut={},dt=[],pi=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,mt=Array.isArray;function ue(e,t){for(var n in t)e[n]=t[n];return e}function vn(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function hi(e,t,n){var o,a,r,s={};for(r in t)r=="key"?o=t[r]:r=="ref"?a=t[r]:s[r]=t[r];if(arguments.length>2&&(s.children=arguments.length>3?ht.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(r in e.defaultProps)s[r]===void 0&&(s[r]=e.defaultProps[r]);return ct(e,s,o,a,null)}function ct(e,t,n,o,a){var r={type:e,props:t,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a==null?++xo:a,__i:-1,__u:0};return a==null&&z.vnode!=null&&z.vnode(r),r}function le(e){return e.children}function ft(e,t){this.props=e,this.context=t}function Te(e,t){if(t==null)return e.__?Te(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?Te(e):null}function mi(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,o=[],a=[],r=ue({},t);r.__v=t.__v+1,z.vnode&&z.vnode(r),kn(e.__P,r,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,o,n==null?Te(t):n,!!(32&t.__u),a),r.__v=t.__v,r.__.__k[r.__i]=r,Co(o,r,a),t.__e=t.__=null,r.__e!=n&&ko(r)}}function ko(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),ko(e)}function go(e){(!e.__d&&(e.__d=!0)&&me.push(e)&&!pt.__r++||mo!=z.debounceRendering)&&((mo=z.debounceRendering)||bo)(pt)}function pt(){try{for(var e,t=1;me.length;)me.length>t&&me.sort(_o),e=me.shift(),t=me.length,mi(e)}finally{me.length=pt.__r=0}}function So(e,t,n,o,a,r,s,l,c,f,d){var u,m,w,k,_,A,x,T=o&&o.__k||dt,v=t.length;for(c=gi(n,t,T,c,v),u=0;u<v;u++)(w=n.__k[u])!=null&&(m=w.__i!=-1&&T[w.__i]||ut,w.__i=u,A=kn(e,w,m,a,r,s,l,c,f,d),k=w.__e,w.ref&&m.ref!=w.ref&&(m.ref&&Sn(m.ref,null,w),d.push(w.ref,w.__c||k,w)),_==null&&k!=null&&(_=k),(x=!!(4&w.__u))||m.__k===w.__k?(c=Eo(w,c,e,x),x&&m.__e&&(m.__e=null)):typeof w.type=="function"&&A!==void 0?c=A:k&&(c=k.nextSibling),w.__u&=-7);return n.__e=_,c}function gi(e,t,n,o,a){var r,s,l,c,f,d=n.length,u=d,m=0;for(e.__k=new Array(a),r=0;r<a;r++)(s=t[r])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[r]=ct(null,s,null,null,null):mt(s)?s=e.__k[r]=ct(le,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[r]=ct(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[r]=s,c=r+m,s.__=e,s.__b=e.__b+1,l=null,(f=s.__i=wi(s,n,c,u))!=-1&&(u--,(l=n[f])&&(l.__u|=2)),l==null||l.__v==null?(f==-1&&(a>d?m--:a<d&&m++),typeof s.type!="function"&&(s.__u|=4)):f!=c&&(f==c-1?m--:f==c+1?m++:(f>c?m--:m++,s.__u|=4))):e.__k[r]=null;if(u)for(r=0;r<d;r++)(l=n[r])!=null&&!(2&l.__u)&&(l.__e==o&&(o=Te(l)),To(l,l));return o}function Eo(e,t,n,o){var a,r;if(typeof e.type=="function"){for(a=e.__k,r=0;a&&r<a.length;r++)a[r]&&(a[r].__=e,t=Eo(a[r],t,n,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=Te(e)),n.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function wi(e,t,n,o){var a,r,s,l=e.key,c=e.type,f=t[n],d=f!=null&&(2&f.__u)==0;if(f===null&&l==null||d&&l==f.key&&c==f.type)return n;if(o>(d?1:0)){for(a=n-1,r=n+1;a>=0||r<t.length;)if((f=t[s=a>=0?a--:r++])!=null&&!(2&f.__u)&&l==f.key&&c==f.type)return s}return-1}function wo(e,t,n){t[0]=="-"?e.setProperty(t,n==null?"":n):e[t]=n==null?"":typeof n!="number"||pi.test(t)?n:n+"px"}function st(e,t,n,o,a){var r,s;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)n&&t in n||wo(e.style,t,"");if(n)for(t in n)o&&n[t]==o[t]||wo(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")r=t!=(t=t.replace(vo,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+r]=n,n?o?n[Ve]=o[Ve]:(n[Ve]=_n,e.addEventListener(t,r?xn:yn,r)):e.removeEventListener(t,r?xn:yn,r);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n==null?"":n;break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function yo(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[lt]==null)t[lt]=_n++;else if(t[lt]<n[Ve])return;return n(z.event?z.event(t):t)}}}function kn(e,t,n,o,a,r,s,l,c,f){var d,u,m,w,k,_,A,x,T,v,S,P,U,R,L,g=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(c=!!(32&n.__u),r=[l=t.__e=n.__e]),(d=z.__b)&&d(t);e:if(typeof g=="function")try{if(x=t.props,T=g.prototype&&g.prototype.render,v=(d=g.contextType)&&o[d.__c],S=d?v?v.props.value:d.__:o,n.__c?A=(u=t.__c=n.__c).__=u.__E:(T?t.__c=u=new g(x,S):(t.__c=u=new ft(x,S),u.constructor=g,u.render=xi),v&&v.sub(u),u.state||(u.state={}),u.__n=o,m=u.__d=!0,u.__h=[],u._sb=[]),T&&u.__s==null&&(u.__s=u.state),T&&g.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=ue({},u.__s)),ue(u.__s,g.getDerivedStateFromProps(x,u.__s))),w=u.props,k=u.state,u.__v=t,m)T&&g.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),T&&u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(T&&g.getDerivedStateFromProps==null&&x!==w&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(x,S),t.__v==n.__v||!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(x,u.__s,S)===!1){t.__v!=n.__v&&(u.props=x,u.state=u.__s,u.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(y){y&&(y.__=t)}),dt.push.apply(u.__h,u._sb),u._sb=[],u.__h.length&&s.push(u);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(x,u.__s,S),T&&u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(w,k,_)})}if(u.context=S,u.props=x,u.__P=e,u.__e=!1,P=z.__r,U=0,T)u.state=u.__s,u.__d=!1,P&&P(t),d=u.render(u.props,u.state,u.context),dt.push.apply(u.__h,u._sb),u._sb=[];else do u.__d=!1,P&&P(t),d=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++U<25);u.state=u.__s,u.getChildContext!=null&&(o=ue(ue({},o),u.getChildContext())),T&&!m&&u.getSnapshotBeforeUpdate!=null&&(_=u.getSnapshotBeforeUpdate(w,k)),R=d!=null&&d.type===le&&d.key==null?Ao(d.props.children):d,l=So(e,mt(R)?R:[R],t,n,o,a,r,s,l,c,f),u.base=t.__e,t.__u&=-161,u.__h.length&&s.push(u),A&&(u.__E=u.__=null)}catch(y){if(t.__v=null,c||r!=null)if(y.then){for(t.__u|=c?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;r[r.indexOf(l)]=null,t.__e=l}else{for(L=r.length;L--;)vn(r[L]);bn(t)}else t.__e=n.__e,t.__k=n.__k,y.then||bn(t);z.__e(y,t,n)}else r==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):l=t.__e=yi(n.__e,t,n,o,a,r,s,c,f);return(d=z.diffed)&&d(t),128&t.__u?void 0:l}function bn(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(bn))}function Co(e,t,n){for(var o=0;o<n.length;o++)Sn(n[o],n[++o],n[++o]);z.__c&&z.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(r){r.call(a)})}catch(r){z.__e(r,a.__v)}})}function Ao(e){return typeof e!="object"||e==null||e.__b>0?e:mt(e)?e.map(Ao):e.constructor!==void 0?null:ue({},e)}function yi(e,t,n,o,a,r,s,l,c){var f,d,u,m,w,k,_,A=n.props||ut,x=t.props,T=t.type;if(T=="svg"?a="http://www.w3.org/2000/svg":T=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),r!=null){for(f=0;f<r.length;f++)if((w=r[f])&&"setAttribute"in w==!!T&&(T?w.localName==T:w.nodeType==3)){e=w,r[f]=null;break}}if(e==null){if(T==null)return document.createTextNode(x);e=document.createElementNS(a,T,x.is&&x),l&&(z.__m&&z.__m(t,r),l=!1),r=null}if(T==null)A===x||l&&e.data==x||(e.data=x);else{if(r=T=="textarea"&&x.defaultValue!=null?null:r&&ht.call(e.childNodes),!l&&r!=null)for(A={},f=0;f<e.attributes.length;f++)A[(w=e.attributes[f]).name]=w.value;for(f in A)w=A[f],f=="dangerouslySetInnerHTML"?u=w:f=="children"||f in x||f=="value"&&"defaultValue"in x||f=="checked"&&"defaultChecked"in x||st(e,f,null,w,a);for(f in x)w=x[f],f=="children"?m=w:f=="dangerouslySetInnerHTML"?d=w:f=="value"?k=w:f=="checked"?_=w:l&&typeof w!="function"||A[f]===w||st(e,f,w,A[f],a);if(d)l||u&&(d.__html==u.__html||d.__html==e.innerHTML)||(e.innerHTML=d.__html),t.__k=[];else if(u&&(e.innerHTML=""),So(t.type=="template"?e.content:e,mt(m)?m:[m],t,n,o,T=="foreignObject"?"http://www.w3.org/1999/xhtml":a,r,s,r?r[0]:n.__k&&Te(n,0),l,c),r!=null)for(f=r.length;f--;)vn(r[f]);l&&T!="textarea"||(f="value",T=="progress"&&k==null?e.removeAttribute("value"):k!=null&&(k!==e[f]||T=="progress"&&!k||T=="option"&&k!=A[f])&&st(e,f,k,A[f],a),f="checked",_!=null&&_!=e[f]&&st(e,f,_,A[f],a))}return e}function Sn(e,t,n){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){z.__e(a,n)}}function To(e,t,n){var o,a;if(z.unmount&&z.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||Sn(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(r){z.__e(r,t)}o.base=o.__P=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&To(o[a],t,n||typeof e.type!="function");n||vn(e.__e),e.__c=e.__=e.__e=void 0}function xi(e,t,n){return this.constructor(e,n)}function Io(e,t,n){var o,a,r,s;t==document&&(t=document.documentElement),z.__&&z.__(e,t),a=(o=typeof n=="function")?null:n&&n.__k||t.__k,r=[],s=[],kn(t,e=(!o&&n||t).__k=hi(le,null,[e]),a||ut,ut,t.namespaceURI,!o&&n?[n]:a?null:t.firstChild?ht.call(t.childNodes):null,r,!o&&n?n:a?a.__e:t.firstChild,o,s),Co(r,e,s)}ht=dt.slice,z={__e:function(e,t,n,o){for(var a,r,s;t=t.__;)if((a=t.__c)&&!a.__)try{if((r=a.constructor)&&r.getDerivedStateFromError!=null&&(a.setState(r.getDerivedStateFromError(e)),s=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),s=a.__d),s)return a.__E=a}catch(l){e=l}throw e}},xo=0,ui=function(e){return e!=null&&e.constructor===void 0},ft.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=ue({},this.state),typeof e=="function"&&(e=e(ue({},n),this.props)),e&&ue(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),go(this))},ft.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),go(this))},ft.prototype.render=le,me=[],bo=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,_o=function(e,t){return e.__v.__b-t.__v.__b},pt.__r=0,wn=Math.random().toString(8),lt="__d"+wn,Ve="__a"+wn,vo=/(PointerCapture)$|Capture$/i,_n=0,yn=yo(!1),xn=yo(!0),di=0;var Xe,q,En,Ro,$e=0,No=[],Y=z,Mo=Y.__b,Po=Y.__r,Lo=Y.diffed,Do=Y.__c,Oo=Y.unmount,Uo=Y.__;function An(e,t){Y.__h&&Y.__h(q,e,$e||t),$e=0;var n=q.__H||(q.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function E(e){return $e=1,bi(zo,e)}function bi(e,t,n){var o=An(Xe++,2);if(o.t=e,!o.__c&&(o.__=[n?n(t):zo(void 0,t),function(l){var c=o.__N?o.__N[0]:o.__[0],f=o.t(c,l);c!==f&&(o.__N=[f,o.__[1]],o.__c.setState({}))}],o.__c=q,!q.__f)){var a=function(l,c,f){if(!o.__c.__H)return!0;var d=o.__c.__H.__.filter(function(m){return m.__c});if(d.every(function(m){return!m.__N}))return!r||r.call(this,l,c,f);var u=o.__c.props!==l;return d.some(function(m){if(m.__N){var w=m.__[0];m.__=m.__N,m.__N=void 0,w!==m.__[0]&&(u=!0)}}),r&&r.call(this,l,c,f)||u};q.__f=!0;var r=q.shouldComponentUpdate,s=q.componentWillUpdate;q.componentWillUpdate=function(l,c,f){if(this.__e){var d=r;r=void 0,a(l,c,f),r=d}s&&s.call(this,l,c,f)},q.shouldComponentUpdate=a}return o.__N||o.__}function O(e,t){var n=An(Xe++,3);!Y.__s&&Ho(n.__H,t)&&(n.__=e,n.u=t,q.__H.__h.push(n))}function F(e){return $e=5,re(function(){return{current:e}},[])}function re(e,t){var n=An(Xe++,7);return Ho(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function J(e,t){return $e=8,re(function(){return e},t)}function _i(){for(var e;e=No.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(gt),t.__h.some(Cn),t.__h=[]}catch(n){t.__h=[],Y.__e(n,e.__v)}}}Y.__b=function(e){q=null,Mo&&Mo(e)},Y.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Uo&&Uo(e,t)},Y.__r=function(e){Po&&Po(e),Xe=0;var t=(q=e.__c).__H;t&&(En===q?(t.__h=[],q.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(gt),t.__h.some(Cn),t.__h=[],Xe=0)),En=q},Y.diffed=function(e){Lo&&Lo(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(No.push(t)!==1&&Ro===Y.requestAnimationFrame||((Ro=Y.requestAnimationFrame)||vi)(_i)),t.__H.__.some(function(n){n.u&&(n.__H=n.u),n.u=void 0})),En=q=null},Y.__c=function(e,t){t.some(function(n){try{n.__h.some(gt),n.__h=n.__h.filter(function(o){return!o.__||Cn(o)})}catch(o){t.some(function(a){a.__h&&(a.__h=[])}),t=[],Y.__e(o,n.__v)}}),Do&&Do(e,t)},Y.unmount=function(e){Oo&&Oo(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(o){try{gt(o)}catch(a){t=a}}),n.__H=void 0,t&&Y.__e(t,n.__v))};var Fo=typeof requestAnimationFrame=="function";function vi(e){var t,n=function(){clearTimeout(o),Fo&&cancelAnimationFrame(t),setTimeout(e)},o=setTimeout(n,35);Fo&&(t=requestAnimationFrame(n))}function gt(e){var t=q,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),q=t}function Cn(e){var t=q;e.__c=e.__(),q=t}function Ho(e,t){return!e||e.length!==t.length||t.some(function(n,o){return n!==e[o]})}function zo(e,t){return typeof t=="function"?t(e):t}var ne=typeof window!="undefined"&&window.appConfig?window.appConfig:{},V={locale:ne.locale||"en_US",lang:(ne.locale||"").toLowerCase().startsWith("fr")?"fr":"en",wpUser:ne.user||null,wpEmail:ne.email||null,forcedAnnotate:ne.annotate,disabled:ne.disabled,restBase:(ne.restBase||"/wp-json").replace(/\/$/,""),pollInterval:typeof ne.pollInterval=="number"?ne.pollInterval:15e3,agent:ne.agent||null,shell:ne.shell===!0,retouches:typeof ne.retouches=="string"?ne.retouches:null},de=window.location.pathname.replace(/\//g,"%%"),Wo=(window.location.host+window.location.pathname).replace(/\//g,"-").replace(/\./g,"-"),ce=[{value:"Nouveau",key:"new",color:"#d63125"},{value:"En cours",key:"progress",color:"#0b6bcb"},{value:"\xC0 valider",key:"review",color:"#d9820b"},{value:"Valid\xE9",key:"done",color:"#14a89c"}],Tn="Nouveau";function ge(e){return ce.find(t=>t.value===e)||ce[0]}var Bo="faaaster-annotate";function wt(e){let t=document.cookie.split("; ").find(n=>n.startsWith(e+"="));return t?t.slice(e.length+1):void 0}function ki(e,t,n){let o="";if(n){let a=new Date;a.setTime(a.getTime()+n*24*60*60*1e3),o="; expires="+a.toUTCString()}document.cookie=e+"="+(t||"")+o+"; path=/"}function Vo(){let e=wt(Bo),t={};if(e)try{t=JSON.parse(e)}catch{t={}}return{username:t.username||!1,email:t.email||!1,annotateMode:t.annotateMode===!0,showIntro:t.showIntro!==!1,disabled:t.disabled===!0}}function In(e){ki(Bo,JSON.stringify(e),30)}var we=V.restBase+"/annotate/v1";async function Xo(e){let t=await fetch(e,{headers:{"Content-Type":"application/json"}});if(!t.ok)throw new Error("HTTP "+t.status);return t.json()}async function Rn(){let e=await Xo(we+"/annotations/?url="+de);return Array.isArray(e)&&e.length>0?e:(e=await Xo(we+"/annotations/?url="+Wo),Array.isArray(e)?e:[])}async function Mn(){let e=await fetch(we+"/annotations/?scope=site",{headers:{"Content-Type":"application/json"}});if(!e.ok)throw yt(e.status);let t=await e.json();return Array.isArray(t)?t:[]}function yt(e){let t=new Error("HTTP "+e);return t.unsupported=e===404||e===405||e===410||e===501,t}async function $o(e){let t=await fetch(we+"/annotation/?url="+de,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});if(!t.ok)throw yt(t.status);return t.json()}async function qo(e){let t=await fetch(we+"/annotation/?url="+de+"&id="+encodeURIComponent(e),{method:"DELETE"});if(!t.ok)throw yt(t.status);return t.json()}async function xt(e){let t=new FormData;t.append("file",e,e.name);let n=await fetch(we+"/upload/?url="+de,{method:"POST",body:t});if(!n.ok)throw yt(n.status);return n.json()}async function Yo(e){let t=await fetch(we+"/proxy/?url="+de,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});if(!t.ok)throw new Error("HTTP "+t.status);return t.json()}async function jo(e,t){try{await fetch(we+"/users/",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:e,email:t})})}catch{}}function Si(){return window.crypto&&crypto.randomUUID?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,e=>{let t=Math.random()*16|0;return(e==="x"?t:t&3|8).toString(16)})}function Ko(e,t,n,o){let a=new Date().toISOString(),r={type:"TextualBody",purpose:n,value:e,creator:{id:t.email||t.name,name:t.name},created:a,modified:a};return o&&o.length&&(r.attachments=o),r}function Ei(e){let t=n=>Math.max(0,n).toFixed(4);if(e.frag){let{x:n,y:o,w:a,h:r}=e.frag;return`xywh=percent:${t(n)},${t(o)},${t(a)},${t(r)}`}return`xywh=percent:${t(e.relX)},${t(e.relY)},0,0`}function Go({text:e,creator:t,anchor:n,attachments:o,context:a,shape:r}){let l={kind:n.kind||"pin",fixed:n.fixed,viewport:{w:window.innerWidth,h:window.innerHeight},ua:navigator.userAgent};return a&&(l.context=a),r&&(l.shape=r),{"@context":"http://www.w3.org/ns/anno.jsonld",type:"Annotation",id:"#"+Si(),body:[Ko(e,t,"commenting",o),{type:"TextualBody",purpose:"tagging",value:Tn}],target:{source:window.location.href,selector:[{type:"CssSelector",value:n.selector},{type:"FragmentSelector",conformsTo:"http://www.w3.org/TR/media-frags/",value:Ei(n)},...n.text?[{type:"TextQuoteSelector",exact:n.text}]:[]]},meta:l}}function Jo(e,t,n,o){let a=e.body.slice(),r=a.findIndex(l=>l.purpose==="tagging"),s=Ko(t,n,"commenting",o);return r===-1?a.push(s):a.splice(r,0,s),{...e,body:or(a)}}function Zo(e,t){let n=!1,o=e.body.map(a=>a.purpose==="tagging"&&!n?(n=!0,{...a,value:t,modified:new Date().toISOString()}):a);return n||o.push({type:"TextualBody",purpose:"tagging",value:t}),{...e,body:or(o)}}function Qo(e,t){return{...e,meta:{...e.meta||{},screenshot:t}}}function ye(e){let t=e.creator||{};return(t.id||t.name||"?")+"|"+(e.created||"")}function er(e,t,n){return{...e,body:e.body.map(o=>o.purpose==="commenting"&&ye(o)===t?{...o,value:n,modified:new Date().toISOString()}:o)}}function tr(e,t){return{...e,body:e.body.filter(n=>!(n.purpose==="commenting"&&ye(n)===t))}}function nr(e,t){return!t||!e.creator?!1:e.creator.id===t.email||!e.creator.id&&e.creator.name===t.name}function or(e){return e.length&&e[0].purpose==="commenting"&&(e=e.slice(),e[0]={...e[0],modified:new Date().toISOString()}),e}function _t(e){return(e.body||[]).filter(t=>t.purpose==="commenting")}function fe(e){let t=(e.body||[]).find(n=>n.purpose==="tagging");return t?t.value:Tn}function rr(e){let t=(e.body||[])[0];return t&&t.creator?t.creator:{name:"?"}}function vt(e){let t=(e.body||[])[0]||{};return t.modified||t.created||0}function bt(e){return((e.body||[])[0]||{}).created||0}function Ie(e){let t=e.slice().sort((n,o)=>new Date(bt(n))-new Date(bt(o)));return t.forEach((n,o)=>{n.index=o+1}),t}function ar(e){return(e.body||[]).filter(t=>t.purpose==="commenting")}function ir(e){return(e.body||[]).find(t=>t.purpose==="tagging")||null}function Ci(e,t,n,o){let a=new Map;for(let r of[...t,...n]){let s=ye(r);if(o.has(e+"::"+s))continue;let l=a.get(s);(!l||new Date(r.modified||r.created||0)>new Date(l.modified||l.created||0))&&a.set(s,r)}return Array.from(a.values()).sort((r,s)=>new Date(r.created||0)-new Date(s.created||0))}function Ai(e,t,n){let o=ir(e),a=ir(t);if(!o)return a;if(!a)return o;if(o.value===a.value)return a;let r=o.modified||o.created,s=a.modified||a.created;return r&&s?new Date(r)>new Date(s)?o:a:n?a:o}function Ti(e,t,n,o){let a=Ci(t.id,ar(e),ar(t),o),r=Ai(e,t,n),s={...e.meta||{},...t.meta||{},screenshot:t.meta&&t.meta.screenshot||e.meta&&e.meta.screenshot||void 0};s.screenshot||delete s.screenshot;let l=t.number!=null?t.number:e.number;return{...t,number:l,meta:s,body:r?[...a,r]:a}}function sr(e,t,n,o,a){let r=a||new Set,s=new Map;for(let l of e)!l||!l.id||o.has(l.id)||s.set(l.id,l);for(let l of t){let c=s.get(l.id);c?s.set(l.id,Ti(c,l,n.has(l.id),r)):n.has(l.id)&&s.set(l.id,l)}return Ie(Array.from(s.values()))}function lr(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i))return e;let n=document.implementation.createHTMLDocument(),o=n.createElement("base"),a=n.createElement("a");return n.head.appendChild(o),n.body.appendChild(a),t&&(o.href=t),a.href=e,a.href}var cr=(()=>{let e=0,t=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(e+=1,`u${t()}${e}`)})();function ae(e){let t=[];for(let n=0,o=e.length;n<o;n++)t.push(e[n]);return t}var Re=null;function St(e={}){return Re||(e.includeStyleProperties?(Re=e.includeStyleProperties,Re):(Re=ae(window.getComputedStyle(document.documentElement)),Re))}function kt(e,t){let o=(e.ownerDocument.defaultView||window).getComputedStyle(e).getPropertyValue(t);return o?parseFloat(o.replace("px","")):0}function Ii(e){let t=kt(e,"border-left-width"),n=kt(e,"border-right-width");return e.clientWidth+t+n}function Ri(e){let t=kt(e,"border-top-width"),n=kt(e,"border-bottom-width");return e.clientHeight+t+n}function fr(e,t={}){let n=t.width||Ii(e),o=t.height||Ri(e);return{width:n,height:o}}function qe(e){return new Promise((t,n)=>{let o=new Image;o.onload=()=>{o.decode().then(()=>{requestAnimationFrame(()=>t(o))})},o.onerror=n,o.crossOrigin="anonymous",o.decoding="async",o.src=e})}async function Mi(e){return Promise.resolve().then(()=>new XMLSerializer().serializeToString(e)).then(encodeURIComponent).then(t=>`data:image/svg+xml;charset=utf-8,${t}`)}async function ur(e,t,n){let o="http://www.w3.org/2000/svg",a=document.createElementNS(o,"svg"),r=document.createElementNS(o,"foreignObject");return a.setAttribute("width",`${t}`),a.setAttribute("height",`${n}`),a.setAttribute("viewBox",`0 0 ${t} ${n}`),r.setAttribute("width","100%"),r.setAttribute("height","100%"),r.setAttribute("x","0"),r.setAttribute("y","0"),r.setAttribute("externalResourcesRequired","true"),a.appendChild(r),r.appendChild(e),Mi(a)}var Z=(e,t)=>{if(e instanceof t)return!0;let n=Object.getPrototypeOf(e);return n===null?!1:n.constructor.name===t.name||Z(n,t)};function Pi(e){let t=e.getPropertyValue("content");return`${e.cssText} content: '${t.replace(/'|"/g,"")}';`}function Li(e,t){return St(t).map(n=>{let o=e.getPropertyValue(n),a=e.getPropertyPriority(n);return`${n}: ${o}${a?" !important":""};`}).join(" ")}function Di(e,t,n,o){let a=`.${e}:${t}`,r=n.cssText?Pi(n):Li(n,o);return document.createTextNode(`${a}{${r}}`)}function dr(e,t,n,o){let a=window.getComputedStyle(e,n),r=a.getPropertyValue("content");if(r===""||r==="none")return;let s=cr();try{t.className=`${t.className} ${s}`}catch{return}let l=document.createElement("style");l.appendChild(Di(s,n,a,o)),t.appendChild(l)}function pr(e,t,n){dr(e,t,":before",n),dr(e,t,":after",n)}var hr="application/font-woff",mr="image/jpeg",Oi={woff:hr,woff2:hr,ttf:"application/font-truetype",eot:"application/vnd.ms-fontobject",png:"image/png",jpg:mr,jpeg:mr,gif:"image/gif",tiff:"image/tiff",svg:"image/svg+xml",webp:"image/webp"};function Ui(e){let t=/\.([^./]*?)$/g.exec(e);return t?t[1]:""}function Me(e){let t=Ui(e).toLowerCase();return Oi[t]||""}function Fi(e){return e.split(/,/)[1]}function Ye(e){return e.search(/^(data:)/)!==-1}function Ln(e,t){return`data:${t};base64,${e}`}async function Dn(e,t,n){let o=await fetch(e,t);if(o.status===404)throw new Error(`Resource "${o.url}" not found`);let a=await o.blob();return new Promise((r,s)=>{let l=new FileReader;l.onerror=s,l.onloadend=()=>{try{r(n({res:o,result:l.result}))}catch(c){s(c)}},l.readAsDataURL(a)})}var Pn={};function Ni(e,t,n){let o=e.replace(/\?.*/,"");return n&&(o=e),/ttf|otf|eot|woff2?/i.test(o)&&(o=o.replace(/.*\//,"")),t?`[${t}]${o}`:o}async function Pe(e,t,n){let o=Ni(e,t,n.includeQueryParams);if(Pn[o]!=null)return Pn[o];n.cacheBust&&(e+=(/\?/.test(e)?"&":"?")+new Date().getTime());let a;try{let r=await Dn(e,n.fetchRequestInit,({res:s,result:l})=>(t||(t=s.headers.get("Content-Type")||""),Fi(l)));a=Ln(r,t)}catch(r){a=n.imagePlaceholder||"";let s=`Failed to fetch resource: ${e}`;r&&(s=typeof r=="string"?r:r.message),s&&console.warn(s)}return Pn[o]=a,a}async function Hi(e){let t=e.toDataURL();return t==="data:,"?e.cloneNode(!1):qe(t)}async function zi(e,t){if(e.currentSrc){let r=document.createElement("canvas"),s=r.getContext("2d");r.width=e.clientWidth,r.height=e.clientHeight,s==null||s.drawImage(e,0,0,r.width,r.height);let l=r.toDataURL();return qe(l)}let n=e.poster,o=Me(n),a=await Pe(n,o,t);return qe(a)}async function Wi(e,t){var n;try{if(!((n=e==null?void 0:e.contentDocument)===null||n===void 0)&&n.body)return await je(e.contentDocument.body,t,!0)}catch{}return e.cloneNode(!1)}async function Bi(e,t){return Z(e,HTMLCanvasElement)?Hi(e):Z(e,HTMLVideoElement)?zi(e,t):Z(e,HTMLIFrameElement)?Wi(e,t):e.cloneNode(gr(e))}var Vi=e=>e.tagName!=null&&e.tagName.toUpperCase()==="SLOT",gr=e=>e.tagName!=null&&e.tagName.toUpperCase()==="SVG";async function Xi(e,t,n){var o,a;if(gr(t))return t;let r=[];return Vi(e)&&e.assignedNodes?r=ae(e.assignedNodes()):Z(e,HTMLIFrameElement)&&(!((o=e.contentDocument)===null||o===void 0)&&o.body)?r=ae(e.contentDocument.body.childNodes):r=ae(((a=e.shadowRoot)!==null&&a!==void 0?a:e).childNodes),r.length===0||Z(e,HTMLVideoElement)||await r.reduce((s,l)=>s.then(()=>je(l,n)).then(c=>{c&&t.appendChild(c)}),Promise.resolve()),t}function $i(e,t,n){let o=t.style;if(!o)return;let a=window.getComputedStyle(e);a.cssText?(o.cssText=a.cssText,o.transformOrigin=a.transformOrigin):St(n).forEach(r=>{let s=a.getPropertyValue(r);Z(e,HTMLIFrameElement)&&r==="display"&&s==="inline"&&(s="block"),r==="d"&&t.getAttribute("d")&&(s=`path(${t.getAttribute("d")})`),o.setProperty(r,s,a.getPropertyPriority(r))})}function qi(e,t){Z(e,HTMLTextAreaElement)&&(t.innerHTML=e.value),Z(e,HTMLInputElement)&&t.setAttribute("value",e.value)}function Yi(e,t){if(Z(e,HTMLSelectElement)){let n=t,o=Array.from(n.children).find(a=>e.value===a.getAttribute("value"));o&&o.setAttribute("selected","")}}function ji(e,t,n){return Z(t,Element)&&($i(e,t,n),pr(e,t,n),qi(e,t),Yi(e,t)),t}async function Ki(e,t){let n=e.querySelectorAll?e.querySelectorAll("use"):[];if(n.length===0)return e;let o={};for(let r=0;r<n.length;r++){let l=n[r].getAttribute("xlink:href");if(l){let c=e.querySelector(l),f=document.querySelector(l);!c&&f&&!o[l]&&(o[l]=await je(f,t,!0))}}let a=Object.values(o);if(a.length){let r="http://www.w3.org/1999/xhtml",s=document.createElementNS(r,"svg");s.setAttribute("xmlns",r),s.style.position="absolute",s.style.width="0",s.style.height="0",s.style.overflow="hidden",s.style.display="none";let l=document.createElementNS(r,"defs");s.appendChild(l);for(let c=0;c<a.length;c++)l.appendChild(a[c]);e.appendChild(s)}return e}async function je(e,t,n){return!n&&t.filter&&!t.filter(e)?null:Promise.resolve(e).then(o=>Bi(o,t)).then(o=>Xi(e,o,t)).then(o=>ji(e,o,t)).then(o=>Ki(o,t))}var wr=/url\((['"]?)([^'"]+?)\1\)/g,Gi=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,Ji=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function Zi(e){let t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}function Qi(e){let t=[];return e.replace(wr,(n,o,a)=>(t.push(a),n)),t.filter(n=>!Ye(n))}async function es(e,t,n,o,a){try{let r=n?lr(t,n):t,s=Me(t),l;if(a){let c=await a(r);l=Ln(c,s)}else l=await Pe(r,s,o);return e.replace(Zi(t),`$1${l}$3`)}catch{}return e}function ts(e,{preferredFontFormat:t}){return t?e.replace(Ji,n=>{for(;;){let[o,,a]=Gi.exec(n)||[];if(!a)return"";if(a===t)return`src: ${o};`}}):e}function On(e){return e.search(wr)!==-1}async function Et(e,t,n){if(!On(e))return e;let o=ts(e,n);return Qi(o).reduce((r,s)=>r.then(l=>es(l,s,t,n)),Promise.resolve(o))}async function Le(e,t,n){var o;let a=(o=t.style)===null||o===void 0?void 0:o.getPropertyValue(e);if(a){let r=await Et(a,null,n);return t.style.setProperty(e,r,t.style.getPropertyPriority(e)),!0}return!1}async function ns(e,t){await Le("background",e,t)||await Le("background-image",e,t),await Le("mask",e,t)||await Le("-webkit-mask",e,t)||await Le("mask-image",e,t)||await Le("-webkit-mask-image",e,t)}async function os(e,t){let n=Z(e,HTMLImageElement);if(!(n&&!Ye(e.src))&&!(Z(e,SVGImageElement)&&!Ye(e.href.baseVal)))return;let o=n?e.src:e.href.baseVal,a=await Pe(o,Me(o),t);await new Promise((r,s)=>{e.onload=r,e.onerror=t.onImageErrorHandler?(...c)=>{try{r(t.onImageErrorHandler(...c))}catch(f){s(f)}}:s;let l=e;l.decode&&(l.decode=r),l.loading==="lazy"&&(l.loading="eager"),n?(e.srcset="",e.src=a):e.href.baseVal=a})}async function rs(e,t){let o=ae(e.childNodes).map(a=>Un(a,t));await Promise.all(o).then(()=>e)}async function Un(e,t){Z(e,Element)&&(await ns(e,t),await os(e,t),await rs(e,t))}function yr(e,t){let{style:n}=e;t.backgroundColor&&(n.backgroundColor=t.backgroundColor),t.width&&(n.width=`${t.width}px`),t.height&&(n.height=`${t.height}px`);let o=t.style;return o!=null&&Object.keys(o).forEach(a=>{n[a]=o[a]}),e}var xr={};async function br(e){let t=xr[e];if(t!=null)return t;let o=await(await fetch(e)).text();return t={url:e,cssText:o},xr[e]=t,t}async function _r(e,t){let n=e.cssText,o=/url\(["']?([^"')]+)["']?\)/g,r=(n.match(/url\([^)]+\)/g)||[]).map(async s=>{let l=s.replace(o,"$1");return l.startsWith("https://")||(l=new URL(l,e.url).href),Dn(l,t.fetchRequestInit,({result:c})=>(n=n.replace(s,`url(${c})`),[s,c]))});return Promise.all(r).then(()=>n)}function vr(e){if(e==null)return[];let t=[],n=/(\/\*[\s\S]*?\*\/)/gi,o=e.replace(n,""),a=new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})","gi");for(;;){let c=a.exec(o);if(c===null)break;t.push(c[0])}o=o.replace(a,"");let r=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,s="((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})",l=new RegExp(s,"gi");for(;;){let c=r.exec(o);if(c===null){if(c=l.exec(o),c===null)break;r.lastIndex=l.lastIndex}else l.lastIndex=r.lastIndex;t.push(c[0])}return t}async function as(e,t){let n=[],o=[];return e.forEach(a=>{if("cssRules"in a)try{ae(a.cssRules||[]).forEach((r,s)=>{if(r.type===CSSRule.IMPORT_RULE){let l=s+1,c=r.href,f=br(c).then(d=>_r(d,t)).then(d=>vr(d).forEach(u=>{try{a.insertRule(u,u.startsWith("@import")?l+=1:a.cssRules.length)}catch(m){console.error("Error inserting rule from remote css",{rule:u,error:m})}})).catch(d=>{console.error("Error loading remote css",d.toString())});o.push(f)}})}catch(r){let s=e.find(l=>l.href==null)||document.styleSheets[0];a.href!=null&&o.push(br(a.href).then(l=>_r(l,t)).then(l=>vr(l).forEach(c=>{s.insertRule(c,s.cssRules.length)})).catch(l=>{console.error("Error loading remote stylesheet",l)})),console.error("Error inlining remote css file",r)}}),Promise.all(o).then(()=>(e.forEach(a=>{if("cssRules"in a)try{ae(a.cssRules||[]).forEach(r=>{n.push(r)})}catch(r){console.error(`Error while reading CSS rules from ${a.href}`,r)}}),n))}function is(e){return e.filter(t=>t.type===CSSRule.FONT_FACE_RULE).filter(t=>On(t.style.getPropertyValue("src")))}async function ss(e,t){if(e.ownerDocument==null)throw new Error("Provided element is not within a Document");let n=ae(e.ownerDocument.styleSheets),o=await as(n,t);return is(o)}function kr(e){return e.trim().replace(/["']/g,"")}function ls(e){let t=new Set;function n(o){(o.style.fontFamily||getComputedStyle(o).fontFamily).split(",").forEach(r=>{t.add(kr(r))}),Array.from(o.children).forEach(r=>{r instanceof HTMLElement&&n(r)})}return n(e),t}async function Sr(e,t){let n=await ss(e,t),o=ls(e);return(await Promise.all(n.filter(r=>o.has(kr(r.style.fontFamily))).map(r=>{let s=r.parentStyleSheet?r.parentStyleSheet.href:null;return Et(r.cssText,s,t)}))).join(`
`)}async function Er(e,t){let n=t.fontEmbedCSS!=null?t.fontEmbedCSS:t.skipFonts?null:await Sr(e,t);if(n){let o=document.createElement("style"),a=document.createTextNode(n);o.appendChild(a),e.firstChild?e.insertBefore(o,e.firstChild):e.appendChild(o)}}async function Cr(e,t={}){let{width:n,height:o}=fr(e,t),a=await je(e,t,!0);return await Er(a,t),await Un(a,t),yr(a,t),await ur(a,n,o)}var Fn="data:image/svg+xml;charset=utf-8,",Ke="http://www.w3.org/1999/xhtml",cs=3,fs=new Set(["HEAD","SCRIPT","STYLE","LINK"]),us=new Set(["IMG","IFRAME","VIDEO","CANVAS","SVG","OBJECT","EMBED","INPUT","TEXTAREA","SELECT"]),Ar=/url\(\s*(["']?)([^"')]+)\1\s*\)/g;async function Hn(e,t,n,{exclude:o,depth:a=0}={}){let r=e.defaultView,{body:s,documentElement:l}=e;if(!r||!s)throw new Error("The annotated page is unavailable.");let c=_=>{if(_.ownerDocument!==e)return!1;if(_.nodeType!==Node.ELEMENT_NODE)return!0;let A=_;return!(fs.has(A.tagName)||A.tagName==="SOURCE"&&A.parentElement&&A.parentElement.tagName==="PICTURE"||o&&o(A))},f=ds(l,c),d=await Promise.all(f.map(_=>a<cs?ms(_,t,n,{exclude:o,depth:a+1}):null)),m=[s,l].map(_=>r.getComputedStyle(_).backgroundColor).find(bs)||(a?void 0:"#ffffff"),w=await Cr(l,{width:t.width,height:t.height,backgroundColor:m,filter:c,fontEmbedCSS:a?await ws(e):void 0,style:{overflow:"visible"}}),k=hs(w,{viewport:{left:r.scrollX-t.left,top:r.scrollY-t.top,width:l.clientWidth,height:l.clientHeight},scroll:{left:r.scrollX,top:r.scrollY},bodyOverflowLifted:r.getComputedStyle(l).overflow==="visible",live:l,keep:c,frames:f,pictures:d});return gs(k,t,n,m)}function ds(e,t){let n=[],o=(a,r)=>{if(!r&&!t(a)||a.nodeType!==Node.ELEMENT_NODE)return;let s=a,l=s.tagName.toUpperCase();if(l==="IFRAME"){let c=!1;try{c=!!(s.contentDocument&&s.contentDocument.body)}catch{c=!1}c&&n.push(s);return}if(!(l==="SVG"||l==="VIDEO"))for(let c of Ir(s))o(c,!1)};return o(e,!0),n}function Ir(e){return Array.from(e.tagName.toUpperCase()==="SLOT"&&"assignedNodes"in e?e.assignedNodes():(e.shadowRoot||e).childNodes)}function Rr(e,t,n){if(us.has(e.tagName.toUpperCase()))return;let o=e.computedStyleMap?e.computedStyleMap():null;o&&String(o.get("height"))==="auto"&&Nn(t,"height: auto; block-size: auto;");let a=Ir(e).filter(s=>s.nodeType===Node.ELEMENT_NODE&&n(s)),r=Array.from(t.children).filter(s=>!(s.namespaceURI===Ke&&s.localName==="style"));a.length===r.length&&a.forEach((s,l)=>Rr(s,r[l],n))}function Nn(e,t){e.setAttribute("style",(e.getAttribute("style")||"")+"; "+t)}function ps(e){let t=e.ownerDocument.defaultView;if(!t||!e.offsetWidth||!e.offsetHeight)return null;let n=t.getComputedStyle(e),o=c=>parseFloat(n.getPropertyValue("padding-"+c))||0,a=e.clientWidth-o("left")-o("right"),r=e.clientHeight-o("top")-o("bottom");if(a<=0||r<=0)return null;let s=e.getBoundingClientRect(),l=s.width/e.offsetWidth;return{width:a,height:r,scale:l,box:{left:s.left+t.scrollX+(e.clientLeft+o("left"))*l,top:s.top+t.scrollY+(e.clientTop+o("top"))*l,width:a*l,height:r*l}}}function hs(e,{viewport:t,scroll:n,bodyOverflowLifted:o,live:a,keep:r,frames:s,pictures:l}){let c=e.startsWith(Fn)?new DOMParser().parseFromString(decodeURIComponent(e.slice(Fn.length)),"image/svg+xml"):null,f=c?c.getElementsByTagNameNS(Ke,"html")[0]:null;if(!c||!f||c.getElementsByTagName("parsererror").length)throw new Error("The annotation screenshot could not be drawn.");Rr(a,f,r);let[d,...u]=Array.from(c.getElementsByTagNameNS(Ke,"body"));d&&o&&Nn(d,"overflow: visible;"),u.length===s.length?u.forEach((A,x)=>{let T=l[x];if(!T)return;let v=c.createElementNS(Ke,"img");v.setAttribute("src",T),v.setAttribute("style",A.getAttribute("style")||"");let S=s[x],P=S.ownerDocument.defaultView;P&&P.getComputedStyle(S).display==="inline"&&Nn(v,"display: inline;"),A.replaceWith(v)}):console.warn("[faaaster-annotate] frames could not be placed in the capture");let m=A=>{let x=c.createElementNS(Ke,"div");return x.setAttribute("style",A),x},w="width: "+t.width+"px; height: "+t.height+"px;",k=m(w+" display: flow-root; position: relative; left: "+-n.left+"px; top: "+-n.top+"px;"),_=m(w+" transform: translate("+t.left+"px, "+t.top+"px);");return f.replaceWith(_),k.append(f),_.append(k),Fn+encodeURIComponent(new XMLSerializer().serializeToString(c))}async function ms(e,t,n,o){let a=null;try{a=e.contentDocument}catch{a=null}let r=ps(e);if(!a||!a.defaultView||!r||!_s(r.box,t))return null;try{let{scrollX:s,scrollY:l}=a.defaultView;return(await Hn(a,{left:s,top:l,width:r.width,height:r.height},n*r.scale,o)).toDataURL("image/png")}catch(s){return console.warn("[faaaster-annotate] a frame could not be drawn in the capture",s),null}}async function gs(e,t,n,o){let a=new Image;a.decoding="async",a.src=e,await a.decode(),await new Promise(l=>requestAnimationFrame(l));let r=document.createElement("canvas");r.width=Math.max(1,Math.round(t.width*n)),r.height=Math.max(1,Math.round(t.height*n));let s=r.getContext("2d");if(!s)throw new Error("The annotation screenshot is unavailable.");return o&&(s.fillStyle=o,s.fillRect(0,0,r.width,r.height)),s.drawImage(a,0,0,r.width,r.height),r}async function ws(e){let t=new Set;e.fonts.forEach(r=>{r.status==="loaded"&&t.add(Tr(r.family))});let n=[],o=r=>{for(let s of Array.from(r||[])){let l=s.constructor.name;l==="CSSFontFaceRule"?t.has(Tr(s.style.getPropertyValue("font-family")))&&n.push(s):l==="CSSImportRule"?o(s.styleSheet&&s.styleSheet.cssRules):"cssRules"in s&&o(s.cssRules)}};for(let r of Array.from(e.styleSheets))try{o(r.cssRules)}catch{}return(await Promise.all(n.map(r=>ys(r.cssText,r.parentStyleSheet&&r.parentStyleSheet.href||e.baseURI)))).join(`
`)}async function ys(e,t){let n=Array.from(e.matchAll(Ar),a=>a[2]).filter(a=>!a.startsWith("data:")),o=new Map(await Promise.all(n.map(async a=>{try{return[a,await xs(new URL(a,t).href)]}catch(r){return console.warn("[faaaster-annotate] a font could not be loaded",a,r),[a,null]}})));return e.replace(Ar,(a,r,s)=>{let l=o.get(s);return l?'url("'+l+'")':a})}async function xs(e){let t=await fetch(e);if(!t.ok)throw new Error(t.status+" "+t.statusText);let n=await t.blob();return new Promise((o,a)=>{let r=new FileReader;r.onload=()=>o(r.result),r.onerror=()=>a(r.error),r.readAsDataURL(n)})}function Tr(e){return e.replace(/["']/g,"").trim().toLowerCase()}function bs(e){return!!e&&e!=="transparent"&&!/,\s*0\)$/.test(e)}function _s(e,t){return e.left<t.left+t.width&&t.left<e.left+e.width&&e.top<t.top+t.height&&t.top<e.top+e.height}var Mr=(e,t)=>({x:(e.x+t.x)/2,y:(e.y+t.y)/2}),De=e=>Math.round(e.x*100)/100+" "+Math.round(e.y*100)/100;function Oe(e){if(!e.length)return"";if(e.length===1)return"M"+De(e[0])+"l0.01 0";if(e.length===2)return"M"+De(e[0])+"L"+De(e[1]);let t=e[0],n=e[e.length-1],o=t.x===n.x&&t.y===n.y,a=e.length-(o?1:0),r="M"+De(o?Mr(e[a-1],t):t);for(let s=o?0:1;s<a;s++){let l=o||s<a-1?Mr(e[s],e[(s+1)%a]):n;r+="Q"+De(e[s])+" "+De(l)}return r+(o?"Z":"")}function vs(e,t){let n=[0];for(let r=1;r<e.length;r++)n.push(n[r-1]+Math.hypot(e[r].x-e[r-1].x,e[r].y-e[r-1].y));let o=n[n.length-1];if(!o)return[];let a=1;return Array.from({length:t},(r,s)=>{let l=o*s/(t-1);for(;a<n.length-1&&n[a]<l;)a++;let c=e[a-1],f=e[a],d=(l-n[a-1])/(n[a]-n[a-1]||1);return{x:c.x+(f.x-c.x)*d,y:c.y+(f.y-c.y)*d}})}function Pr(e){if(e.length<12)return null;let t=vs(e,65);if(!t.length)return null;let n=t.slice(0,-1).reduce((y,D)=>({x:y.x+D.x/64,y:y.y+D.y/64}),{x:0,y:0}),o=0,a=0,r=0;for(let y of t){let D=y.x-n.x,W=y.y-n.y;o+=D*D,a+=W*W,r+=D*W}let s=Math.atan2(2*r,o-a)/2,l=Math.cos(s),c=Math.sin(s),f=t.map(y=>({x:(y.x-n.x)*l+(y.y-n.y)*c,y:-(y.x-n.x)*c+(y.y-n.y)*l})),d=Math.min(...f.map(y=>y.x)),u=Math.max(...f.map(y=>y.x)),m=Math.min(...f.map(y=>y.y)),w=Math.max(...f.map(y=>y.y)),k=(u-d)/2,_=(w-m)/2;if(Math.min(k,_)<10||Math.max(k,_)/Math.min(k,_)>8)return null;let A=e[0],x=e[e.length-1];if(Math.hypot(A.x-x.x,A.y-x.y)>Math.min(k,_)*.75)return null;let T=(d+u)/2,v=(m+w)/2,S=0,P=0,U=0,R;for(let y of f){let D=(y.x-T)/k,W=(y.y-v)/_,j=Math.abs(Math.hypot(D,W)-1);if(j>.27)return null;S+=j*j/f.length;let X=Math.atan2(W,D);if(R!==void 0){let ie=Math.atan2(Math.sin(X-R),Math.cos(X-R));P+=ie,U+=Math.abs(ie)}R=X}if(S>.0121||Math.abs(P)<5.4||Math.abs(P)>7.1||U>Math.abs(P)*1.15)return null;Math.max(k,_)/Math.min(k,_)<1.12&&(k=_=(k+_)/2);let L=Math.atan2((f[0].y-v)/_,(f[0].x-T)/k),g=Array.from({length:64},(y,D)=>{let W=L+Math.sign(P)*(D/64)*Math.PI*2,j=T+Math.cos(W)*k,X=v+Math.sin(W)*_;return{x:n.x+j*l-X*c,y:n.y+j*c+X*l}});return g.push({...g[0]}),g}function ks(e,t,n){let o=n.x-t.x,a=n.y-t.y,r=o*o+a*a;if(!r)return Math.hypot(e.x-t.x,e.y-t.y);let s=Math.max(0,Math.min(1,((e.x-t.x)*o+(e.y-t.y)*a)/r));return Math.hypot(e.x-(t.x+s*o),e.y-(t.y+s*a))}function zn(e,t=1){if(e.length<3)return e.slice();let n=new Uint8Array(e.length);n[0]=n[e.length-1]=1;let o=[[0,e.length-1]];for(;o.length;){let[a,r]=o.pop(),s=-1,l=t;for(let c=a+1;c<r;c++){let f=ks(e[c],e[a],e[r]);f>l&&(l=f,s=c)}s!==-1&&(n[s]=1,o.push([a,s],[s,r]))}return e.filter((a,r)=>n[r])}function Lr(e,t=0,n=0){return e.map(o=>Math.round(o.x-t)+","+Math.round(o.y-n)).join(" ")}function Dr(e){if(typeof e!="string")return[];let t=[];for(let n of e.trim().split(/\s+/)){let[o,a]=n.split(",").map(Number);Number.isFinite(o)&&Number.isFinite(a)&&t.push({x:o,y:a})}return t}function Or(e){let t=1/0,n=1/0,o=-1/0,a=-1/0;for(let r of e)for(let s of r)s.x<t&&(t=s.x),s.y<n&&(n=s.y),s.x>o&&(o=s.x),s.y>a&&(a=s.y);return t===1/0?null:{left:t,top:n,width:o-t,height:a-n}}var Ss="faaaster-annotate-root",Es=800,Cs=1200,Ur=.7,As=15e3;function Ts(e,t){return Promise.race([e,new Promise((n,o)=>setTimeout(()=>o(new Error("capture timeout")),t))])}function Fr(e){return new Promise((t,n)=>{e.toBlob(o=>{if(o&&o.type==="image/webp")return t(o);e.toBlob(a=>a?t(a):n(new Error("encode failed")),"image/jpeg",Ur)},"image/webp",Ur)})}function Is(e,t,n){let o=Math.max(9,e.canvas.width*.014);e.save(),e.beginPath(),e.arc(t,n,o+2,0,Math.PI*2),e.fillStyle="rgba(0, 0, 0, 0.28)",e.fill(),e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fillStyle="#ffffff",e.fill(),e.beginPath(),e.arc(t,n,o-Math.max(2,o*.3),0,Math.PI*2),e.fillStyle="#f43f5e",e.fill(),e.restore()}function Rs(e,t,n,o){e.save(),e.scale(n,n),e.translate(-t.left,-t.top),e.strokeStyle=o.color,e.lineWidth=o.width,e.lineCap="round",e.lineJoin="round";for(let a of o.strokes)e.stroke(new Path2D(Oe(a)));e.restore()}function Nr(e,t){return Ts(Hn(document,e,t,{exclude:n=>n.id===Ss||n.id==="wpadminbar"}),As)}async function Wn(e){let t=document.documentElement;if(e.kind==="region"||e.kind==="drawing"){let f=e.area,d=Math.min(2,Math.max(1,window.devicePixelRatio||1)),u=Math.min(d,Cs/Math.max(f.width,f.height,1)),m=await Nr(f,u);return e.kind==="drawing"&&e.drawing&&Rs(m.getContext("2d"),f,u,e.drawing),{blob:await Fr(m),width:m.width,height:m.height}}let n=t.clientWidth||window.innerWidth,o=t.clientHeight||window.innerHeight,a={left:window.scrollX,top:window.scrollY,width:n,height:o},r=Math.min(1,Es/n),s=null;if(e.el&&e.el.getBoundingClientRect){let f=e.el.getBoundingClientRect();(f.width||f.height)&&(s={x:f.left+f.width*(e.relX==null?.5:e.relX),y:f.top+f.height*(e.relY==null?.5:e.relY)})}let l=await Nr(a,r);return s&&Is(l.getContext("2d"),s.x*r,s.y*r),{blob:await Fr(l),width:l.width,height:l.height}}var Bn="faaaster-annotate-root";function Wr(e){return window.CSS&&CSS.escape?CSS.escape(e):e.replace(/([^a-zA-Z0-9_-])/g,"\\$1")}function Ms(e){try{return document.querySelectorAll("#"+Wr(e)).length===1}catch{return!1}}function Ps(e){return!(!e||e.length>64||/\d{4,}/.test(e)||/^(ember|react|radix|aria)-/.test(e)||(e.match(/[0-9a-f]{8,}/gi)||[]).some(n=>/\d/.test(n)&&/[a-f]/i.test(n)))}function Ls(e){let t=e.tagName.toLowerCase(),n=e.parentElement;if(!n)return t;let o=Array.from(n.children).filter(a=>a.tagName===e.tagName);return o.length===1?t:`${t}:nth-of-type(${o.indexOf(e)+1})`}function Ge(e){let t=[],n=e;for(;n&&n.nodeType===Node.ELEMENT_NODE&&n!==document.documentElement;){if(n.id&&Ps(n.id)&&Ms(n.id))return t.unshift("#"+Wr(n.id)),t.join(" > ");if(n===document.body)return t.unshift("body"),t.join(" > ");t.unshift(Ls(n)),n=n.parentElement}return t.unshift("html"),t.join(" > ")}function At(e){let t=e;for(;t&&t.nodeType===Node.ELEMENT_NODE;){let n=window.getComputedStyle(t).position;if(n==="fixed"||n==="sticky")return!0;t=t.parentElement}return!1}function Br(e){return((e.innerText||e.textContent||"").trim()||e.getAttribute("aria-label")||e.getAttribute("alt")||e.getAttribute("title")||"").replace(/\s+/g," ").trim().slice(0,80)}function Vr(e,t,n){let o=e.getBoundingClientRect();return{kind:"pin",selector:Ge(e),relX:o.width?(t-o.left)/o.width:.5,relY:o.height?(n-o.top)/o.height:.5,fixed:At(e),text:Br(e)}}function Ee(e,t){let n=document.elementsFromPoint(e,t);for(let o of n)if(!(o.id===Bn||o.closest("#"+Bn))&&o!==document.documentElement)return o;return null}function Hr(e,t){return e.left<=t.left+1&&e.top<=t.top+1&&e.right>=t.left+t.width-1&&e.bottom>=t.top+t.height-1}function Ds(e,t){let n=(s,l)=>s>=0&&l>=0&&s<window.innerWidth&&l<window.innerHeight,o=e.left+e.width/2,a=e.top+e.height/2,r=n(o,a)?Ee(o,a):null;for(!r&&t&&n(t.x,t.y)&&(r=Ee(t.x,t.y));r&&r!==document.documentElement;){if(Hr(r.getBoundingClientRect(),e))return r;r=r.parentElement}return document.body&&Hr(document.body.getBoundingClientRect(),e)?document.body:document.documentElement}var Ct=e=>Math.max(0,Math.min(1,e));function Tt(e,t,n){let o=Ds(e,n),a=o.getBoundingClientRect(),r={x:a.width?Ct((e.left-a.left)/a.width):0,y:a.height?Ct((e.top-a.top)/a.height):0,w:a.width?Ct(e.width/a.width):1,h:a.height?Ct(e.height/a.height):1},s=o===document.body||o===document.documentElement;return{kind:t,el:o,selector:Ge(o),frag:r,fixed:At(o),text:s?"":Br(o)}}function zr(e){let t=/percent:([\d.]+),([\d.]+)(?:,([\d.]+),([\d.]+))?/.exec(e||"");return t?{relX:parseFloat(t[1]),relY:parseFloat(t[2]),relW:t[3]?parseFloat(t[3]):0,relH:t[4]?parseFloat(t[4]):0}:null}function xe(e){let t=e&&e.meta&&e.meta.kind;return t==="region"||t==="drawing"?t:"pin"}function Os(e){let n=(e.target||{}).selector;return n?Array.isArray(n)?n:[n]:[]}function Us(e){let t=(e||"").replace(/\s+/g," ").trim();if(!t)return null;let o=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(a){return a.parentElement&&a.parentElement.closest("#"+Bn)?NodeFilter.FILTER_REJECT:(a.textContent||"").replace(/\s+/g," ").includes(t)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}).nextNode();return o?o.parentElement:null}function Vn(e){let t=Os(e),n=t.find(r=>r.type==="CssSelector"),o=t.find(r=>r.type==="FragmentSelector");if(n&&o){let r=zr(o.value),s=null;try{s=document.querySelector(n.value)}catch{s=null}if(s&&r)return{el:s,...r,fixed:At(s),legacy:!1}}let a=t.find(r=>r.type==="TextQuoteSelector");if(a&&a.exact){let r=Us(a.exact.trim());if(r){let s=o?zr(o.value):null;return{el:r,relX:s?s.relX:.5,relY:s?s.relY:.5,relW:s?s.relW:0,relH:s?s.relH:0,fixed:At(r),legacy:!0}}}return null}function Xn(e){if(!e.relW&&!e.relH)return null;let t=e.el.getBoundingClientRect();return!t.width&&!t.height?null:{left:t.left+t.width*e.relX,top:t.top+t.height*e.relY,width:t.width*e.relW,height:t.height*e.relH}}function $n(e){let t=e.el.getBoundingClientRect();if(!t.width&&!t.height)return null;let n=Xn(e);return n?{x:n.left+n.width,y:n.top,box:n}:{x:t.left+t.width*e.relX,y:t.top+t.height*e.relY}}var Fs="faaaster-annotate-root",It=200,Ns=80,Hs=6,zs=4e3,Ws=["color","background-color","font-size","font-weight","font-family","line-height","padding","margin","border","display","width","height"],Ce=e=>String(e||"").replace(/\s+/g," ").trim();function Rt(e,t){let n=Ce(e);if(n.length<=t)return n;let o=n.slice(0,t),a=o.lastIndexOf(" ");return(a>t*.6?o.slice(0,a):o)+"\u2026"}var be=e=>Math.round(e);function Xr(e){return{x:be(e.left+window.scrollX),y:be(e.top+window.scrollY),w:be(e.width),h:be(e.height)}}function Ue(e){let t={};for(let[n,o]of Object.entries(e))o==null||o===""||Array.isArray(o)&&!o.length||typeof o=="object"&&!Array.isArray(o)&&!Object.keys(o).length||(t[n]=o);return t}function $r(e){let t={tag:e.tagName.toLowerCase()};e.id&&e.id.length<=80&&(t.id=e.id),t.classes=Array.from(e.classList).filter(a=>a.length<=80).slice(0,10);let n=window.getComputedStyle(e),o={};for(let a of Ws){let r=n.getPropertyValue(a).trim();r&&r.length<=300&&(o[a]=r)}return t.styles=o,t}function Yn(e){return Ce(e.innerText||e.textContent)||Ce(e.getAttribute("aria-label"))||Ce(e.getAttribute("alt"))||Ce(e.getAttribute("title"))}function Bs(e,t){return e.width>0&&e.height>0&&e.left<t.left+t.width&&t.left<e.right&&e.top<t.top+t.height&&t.top<e.bottom}function qr(e,t){let n=document.createTreeWalker(t||document.body,NodeFilter.SHOW_TEXT,{acceptNode(l){let c=l.parentElement;return!c||/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(c.tagName)||c.closest("#"+Fs)?NodeFilter.FILTER_REJECT:Ce(l.textContent)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}),o=document.createRange(),a="",r=0,s;for(;(s=n.nextNode())&&r++<zs&&(o.selectNodeContents(s),!(!!Array.from(o.getClientRects()).some(c=>Bs(c,e))&&(a+=(a?" ":"")+Ce(s.textContent),a.length>It))););return o.detach(),Rt(a,It)}function Vs(e,t,n){if(e===document.body||e===document.documentElement)return qr({left:t-160,top:n-60,width:320,height:120});let o=e;for(let a=0;o&&a<4&&o!==document.body;a++){let r=Yn(o);if(r.length>=20||a===3&&r)return Rt(r,It);o=o.parentElement}return Rt(Yn(e),It)}function qn(e,t){return t.left>=e.left-4&&t.top>=e.top-4&&t.right<=e.left+e.width+4&&t.bottom<=e.top+e.height+4}function Xs(e){let t=new Set;for(let r of[.2,.5,.8])for(let s of[.2,.5,.8]){let l=e.left+e.width*r,c=e.top+e.height*s;if(l<0||c<0||l>=window.innerWidth||c>=window.innerHeight)continue;let f=Ee(l,c);if(!(!f||f===document.body)){if(qn(e,f.getBoundingClientRect())){let d=f.parentElement;for(;d&&d!==document.body&&qn(e,d.getBoundingClientRect());)f=d,d=d.parentElement}t.add(f)}}let n=Array.from(t),o=r=>qn(e,r.getBoundingClientRect()),a=n.filter(r=>{let s=n.filter(l=>l!==r);return!o(r)&&s.some(l=>r.contains(l))?!1:!s.some(l=>l.contains(r)&&o(l))});return a.sort((r,s)=>r.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1),a.slice(0,Hs).map(r=>Ue({selector:Ge(r),tag:r.tagName.toLowerCase(),classes:Array.from(r.classList).filter(s=>s.length<=80).slice(0,5),text:Rt(Yn(r),Ns)}))}var $s=400,qs=300;function Ys(e){if(e.tagName!=="IMG")return null;let t=e.getAttribute("src")||"",n=t&&!/^data:/i.test(t)?t:e.currentSrc||"";if(!n||/^data:/i.test(n))return null;try{let o=new URL(n,window.location.href),a=o.origin===window.location.origin?o.pathname:o.origin+o.pathname;return a.length<=qs?a:null}catch{return null}}function js(e){let t=Array.from(e.classList).filter(n=>n.length<=80);if(!t.length)return null;try{let n=e.tagName.toLowerCase()+t.map(o=>"."+CSS.escape(o)).join("");return document.querySelectorAll(n).length}catch{return null}}function jn(e){if(!e||e===document.body)return{};let t=Ge(e),n=js(e);return Ue({selector:t.length<=$s?t:null,src:Ys(e),sharedBy:n&&n>1?n:null})}function Yr(){return{scroll:{x:be(window.scrollX),y:be(window.scrollY)},dpr:window.devicePixelRatio||1}}function Kn(e,t,n){let o=$r(e);return Ue({v:1,...o,styles:Ue(o.styles),nearbyText:Vs(e,t,n),rect:Xr(e.getBoundingClientRect()),point:{x:be(t+window.scrollX),y:be(n+window.scrollY)},...Yr()})}function Mt(e,t){let n=$r(e);return Ue({v:1,...n,styles:Ue(n.styles),nearbyText:qr(t,e),rect:Xr(t),elements:Xs(t),...Yr()})}var jr={fr:{annotate:"Commenter",navigate:"Naviguer",tasks:"Annotations",hidePins:"Masquer les \xE9pingles",showPins:"Afficher les \xE9pingles",quit:"D\xE9sactiver l'outil",introTitle:"Feedback visuel",introText:"Activez le mode Commenter, puis cliquez sur un \xE9l\xE9ment, encadrez une zone ou dessinez directement sur la page.",gotIt:"Compris",loginTitle:"Identifiez-vous",loginText:"Votre nom et votre email seront associ\xE9s \xE0 vos annotations.",username:"Nom",email:"Email",validate:"Valider",invalidEmail:"Veuillez saisir une adresse email valide",placeholderComment:"D\xE9crivez votre retour\u2026",placeholderReply:"R\xE9pondre\u2026",send:"Envoyer",cancel:"Annuler",delete:"Supprimer",deleteConfirm:"Supprimer cette annotation et ses r\xE9ponses ?",resolve:"Marquer comme valid\xE9",reopen:"Rouvrir",empty:"Aucune annotation sur cette page.",emptyFiltered:"Aucune annotation pour ce filtre.",all:"Toutes",reply:"r\xE9ponse",replies:"r\xE9ponses",notLocated:"Annotation non localisable sur la page",legacyText:"Texte annot\xE9",attach:"Joindre un fichier",uploading:"Envoi en cours\u2026",fileTooBig:"Fichier trop volumineux (5 Mo max)",fileType:"Type de fichier non autoris\xE9",uploadUnavailable:"L'envoi de fichiers n'est pas encore disponible sur cette instance",uploadFailed:"\xC9chec de l'envoi du fichier",removeFile:"Retirer",screenshot:"Contexte \xE0 la cr\xE9ation",copyLink:"Copier le lien",linkCopied:"Lien copi\xE9 !",details:"D\xE9tails techniques",edit:"Modifier",save:"Enregistrer",deleteComment:"Supprimer ce commentaire ?",thisPage:"Cette page",wholeSite:"Tout le site",agent:"Agent",agentShow:"Montrer \xE0 l'agent :",agentShowElement:"Un \xE9l\xE9ment",agentShowRegion:"Une zone",agentPickPin:"Cliquez sur l'\xE9l\xE9ment \xE0 montrer \xE0 l'agent. \xC9chap pour annuler.",agentPickRegion:"Encadrez la zone \xE0 montrer \xE0 l'agent. \xC9chap pour annuler.",agentContextSent:"Envoy\xE9 \xE0 l'agent : il le recevra avec votre prochain message.",agentContextFailed:"L'agent n'a pas pu le recevoir. Rouvrez l'onglet Agent, puis r\xE9essayez.",agentLeaveConfirm:"L'agent est en train de r\xE9pondre. Si vous quittez la page, sa r\xE9ponse sera interrompue. Quitter quand m\xEAme ?",agentBlocked:"Ce site ne permet pas d'afficher l'agent dans la page. Ouvrez-le dans une fen\xEAtre \xE0 c\xF4t\xE9 : ce que vous lui montrez sur la page lui parviendra quand m\xEAme.",agentWindowOpenButton:"Ouvrir l'agent dans une fen\xEAtre",agentWindowFocus:"Afficher la fen\xEAtre de l'agent",agentWindowOpen:"L'agent est ouvert dans une fen\xEAtre \xE0 c\xF4t\xE9 du site.",agentWindowClosed:"La fen\xEAtre de l'agent est ferm\xE9e.",close:"Fermer",agentWindowRefused:"Votre navigateur a bloqu\xE9 la fen\xEAtre de l'agent. Autorisez les fen\xEAtres pour ce site, puis r\xE9essayez.",otherPage:"Voir sur la page",above:"au-dessus",below:"en dessous",edited:"modifi\xE9",toolPin:"\xC9pingle \u2014 cliquez sur un \xE9l\xE9ment",toolRegion:"Zone \u2014 glissez pour encadrer",toolDraw:"Dessin \u2014 tracez \xE0 main lev\xE9e",undoStroke:"Annuler le dernier trait",drawHint:"Vous pouvez continuer \xE0 dessiner. Un cercle devient une ellipse.",kindRegion:"Zone",kindDrawing:"Dessin",status:{new:"\xC0 traiter",progress:"En cours",review:"\xC0 valider",done:"Valid\xE9"},timeAgo:{now:"\xE0 l'instant",m:"min",h:"h",d:"j",w:"sem",mo:"mois"}},en:{annotate:"Comment",navigate:"Browse",tasks:"Annotations",hidePins:"Hide pins",showPins:"Show pins",quit:"Disable the tool",introTitle:"Visual feedback",introText:"Switch to Comment mode, then click an element, frame an area or draw right on the page.",gotIt:"Got it",loginTitle:"Identify yourself",loginText:"Your name and email will be attached to your annotations.",username:"Name",email:"Email",validate:"Confirm",invalidEmail:"Please enter a valid email address",placeholderComment:"Describe your feedback\u2026",placeholderReply:"Reply\u2026",send:"Send",cancel:"Cancel",delete:"Delete",deleteConfirm:"Delete this annotation and its replies?",resolve:"Mark as resolved",reopen:"Reopen",empty:"No annotations on this page yet.",emptyFiltered:"No annotations match this filter.",all:"All",reply:"reply",replies:"replies",notLocated:"Annotation could not be located on the page",legacyText:"Annotated text",attach:"Attach a file",uploading:"Uploading\u2026",fileTooBig:"File too large (5 MB max)",fileType:"File type not allowed",uploadUnavailable:"File upload is not available on this instance yet",uploadFailed:"File upload failed",removeFile:"Remove",screenshot:"Context at creation",copyLink:"Copy link",linkCopied:"Link copied!",details:"Technical details",edit:"Edit",save:"Save",deleteComment:"Delete this comment?",thisPage:"This page",wholeSite:"Whole site",agent:"Agent",agentShow:"Show the agent:",agentShowElement:"An element",agentShowRegion:"A zone",agentPickPin:"Click the element to show the agent. Esc to cancel.",agentPickRegion:"Frame the zone to show the agent. Esc to cancel.",agentContextSent:"Sent to the agent: it will get it with your next message.",agentContextFailed:"The agent could not receive it. Reopen the Agent tab, then try again.",agentLeaveConfirm:"The agent is answering. Leaving the page will cut its answer short. Leave anyway?",agentBlocked:"This site does not allow the agent inside the page. Open it in a window beside it: what you show it on the page still reaches it.",agentWindowOpenButton:"Open the agent in a window",agentWindowFocus:"Show the agent's window",agentWindowOpen:"The agent is open in a window beside the site.",agentWindowClosed:"The agent's window is closed.",close:"Close",agentWindowRefused:"Your browser blocked the agent's window. Allow windows for this site, then try again.",otherPage:"Open on page",above:"above",below:"below",edited:"edited",toolPin:"Pin \u2014 click an element",toolRegion:"Area \u2014 drag to frame",toolDraw:"Drawing \u2014 draw freehand",undoStroke:"Undo last stroke",drawHint:"You can keep drawing. A circle becomes an ellipse.",kindRegion:"Area",kindDrawing:"Drawing",status:{new:"To do",progress:"In progress",review:"To review",done:"Resolved"},timeAgo:{now:"just now",m:"min",h:"h",d:"d",w:"wk",mo:"mo"}}},h=jr[V.lang]||jr.en;function Fe(e){let t=ce.find(n=>n.value===e);return t?h.status[t.key]:e}var Ks=0,Oc=Array.isArray;function i(e,t,n,o,a,r){t||(t={});var s,l,c=t;if("ref"in c)for(l in c={},t)l=="ref"?s=t[l]:c[l]=t[l];var f={type:e,props:c,key:n,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Ks,__i:-1,__u:0,__source:a,__self:r};if(typeof e=="function"&&(s=e.defaultProps))for(l in s)c[l]===void 0&&(c[l]=s[l]);return z.vnode&&z.vnode(f),f}var B={width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"},Ne=()=>i("svg",{...B,children:i("path",{d:"M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 8.5-8.5 8.38 8.38 0 0 1 8.5 8.5z"})}),Kr=()=>i("svg",{...B,children:i("path",{d:"m4 4 7.07 17 2.51-7.39L21 11.07z"})}),Gr=()=>i("svg",{...B,children:[i("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),i("circle",{cx:"12",cy:"12",r:"3"})]}),Jr=()=>i("svg",{...B,children:[i("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"}),i("path",{d:"M6.61 6.61A13.53 13.53 0 0 0 2 12s3.5 8 10 8a9.74 9.74 0 0 0 5.39-1.61"}),i("line",{x1:"2",y1:"2",x2:"22",y2:"22"})]}),Zr=()=>i("svg",{...B,children:[i("line",{x1:"8",y1:"6",x2:"21",y2:"6"}),i("line",{x1:"8",y1:"12",x2:"21",y2:"12"}),i("line",{x1:"8",y1:"18",x2:"21",y2:"18"}),i("line",{x1:"3",y1:"6",x2:"3.01",y2:"6"}),i("line",{x1:"3",y1:"12",x2:"3.01",y2:"12"}),i("line",{x1:"3",y1:"18",x2:"3.01",y2:"18"})]}),Qr=()=>i("svg",{...B,children:[i("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"}),i("line",{x1:"12",y1:"2",x2:"12",y2:"12"})]}),_e=()=>i("svg",{...B,children:[i("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),i("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]}),Pt=()=>i("svg",{...B,width:"16",height:"16",children:[i("polyline",{points:"3 6 5 6 21 6"}),i("path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"})]}),He=()=>i("svg",{...B,width:"16",height:"16",children:[i("line",{x1:"22",y1:"2",x2:"11",y2:"13"}),i("polygon",{points:"22 2 15 22 11 13 2 9 22 2"})]}),ea=()=>i("svg",{...B,width:"15",height:"15",children:[i("path",{d:"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"}),i("path",{d:"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"})]}),ta=()=>i("svg",{...B,width:"15",height:"15",children:[i("circle",{cx:"12",cy:"12",r:"10"}),i("line",{x1:"12",y1:"16",x2:"12",y2:"12"}),i("line",{x1:"12",y1:"8",x2:"12.01",y2:"8"})]}),na=()=>i("svg",{...B,width:"13",height:"13",children:i("path",{d:"M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"})}),Lt=()=>i("svg",{...B,width:"15",height:"15",children:i("polyline",{points:"20 6 9 17 4 12"})}),oa=()=>i("svg",{...B,width:"15",height:"15",children:i("polyline",{points:"6 9 12 15 18 9"})}),ra=()=>i("svg",{...B,width:"14",height:"14",children:[i("line",{x1:"12",y1:"19",x2:"12",y2:"5"}),i("polyline",{points:"5 12 12 5 19 12"})]}),aa=()=>i("svg",{...B,width:"14",height:"14",children:[i("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),i("polyline",{points:"19 12 12 19 5 12"})]}),Dt=()=>i("svg",{...B,width:"13",height:"13",children:[i("path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}),i("polyline",{points:"15 3 21 3 21 9"}),i("line",{x1:"10",y1:"14",x2:"21",y2:"3"})]}),ia=()=>i("svg",{...B,width:"13",height:"13",children:[i("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2",ry:"2"}),i("line",{x1:"8",y1:"21",x2:"16",y2:"21"}),i("line",{x1:"12",y1:"17",x2:"12",y2:"21"})]}),sa=()=>i("svg",{...B,width:"13",height:"13",children:[i("rect",{x:"4",y:"2",width:"16",height:"20",rx:"2",ry:"2"}),i("line",{x1:"12",y1:"18",x2:"12.01",y2:"18"})]}),la=()=>i("svg",{...B,width:"13",height:"13",children:[i("rect",{x:"5",y:"2",width:"14",height:"20",rx:"2",ry:"2"}),i("line",{x1:"12",y1:"18",x2:"12.01",y2:"18"})]}),ca=()=>i("svg",{...B,width:"14",height:"14",children:[i("circle",{cx:"12",cy:"12",r:"10"}),i("line",{x1:"4.93",y1:"4.93",x2:"19.07",y2:"19.07"})]}),Ot=()=>i("svg",{...B,children:[i("path",{d:"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"}),i("circle",{cx:"12",cy:"10",r:"3"})]}),ze=()=>i("svg",{...B,children:[i("path",{d:"M5 3a2 2 0 0 0-2 2"}),i("path",{d:"M19 3a2 2 0 0 1 2 2"}),i("path",{d:"M21 19a2 2 0 0 1-2 2"}),i("path",{d:"M5 21a2 2 0 0 1-2-2"}),i("path",{d:"M9 3h1"}),i("path",{d:"M9 21h1"}),i("path",{d:"M14 3h1"}),i("path",{d:"M14 21h1"}),i("path",{d:"M3 9v1"}),i("path",{d:"M21 9v1"}),i("path",{d:"M3 14v1"}),i("path",{d:"M21 14v1"})]}),Ut=()=>i("svg",{...B,children:i("path",{d:"M3 17c2.5-5 4.5-8.5 6.5-6.5S10 17 13 15s3.5-8.5 8-9"})}),fa=()=>i("svg",{...B,children:[i("path",{d:"M9 14 4 9l5-5"}),i("path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"})]}),Ft=()=>i("svg",{...B,children:[i("path",{d:"M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"}),i("path",{d:"M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"})]});var Gs=[{value:"pin",Icon:Ot,label:"toolPin"},{value:"region",Icon:ze,label:"toolRegion"},{value:"draw",Icon:Ut,label:"toolDraw"}];function ua({mode:e,onMode:t,tool:n,onTool:o,pinsVisible:a,onTogglePins:r,sidebarOpen:s,onToggleSidebar:l,count:c,loading:f,onDisable:d,agent:u=!1,agentOpen:m=!1,agentBusy:w=!1,onToggleAgent:k}){return i("div",{class:"fa-toolbar",role:"toolbar","aria-label":"Faaaster annotate",children:[i("div",{class:"fa-toolbar-modes",children:[i("button",{type:"button",class:"fa-mode-btn"+(e==="comment"?" fa-active":""),onClick:()=>t("comment"),title:h.annotate,children:[i(Ne,{}),i("span",{children:h.annotate})]}),i("button",{type:"button",class:"fa-mode-btn"+(e==="browse"?" fa-active":""),onClick:()=>t("browse"),title:h.navigate,children:[i(Kr,{}),i("span",{children:h.navigate})]})]}),e==="comment"&&i("div",{class:"fa-tools",role:"radiogroup",children:Gs.map(({value:_,Icon:A,label:x})=>i("button",{type:"button",role:"radio","aria-checked":n===_,"aria-label":h[x],class:"fa-icon-btn"+(n===_?" fa-active":""),onClick:()=>o(_),title:h[x],children:i(A,{})},_))}),i("div",{class:"fa-toolbar-sep"}),i("button",{type:"button",class:"fa-icon-btn",onClick:r,title:a?h.hidePins:h.showPins,children:a?i(Gr,{}):i(Jr,{})}),i("button",{type:"button",class:"fa-icon-btn"+(s?" fa-active":""),onClick:l,title:h.tasks,children:[i(Zr,{}),f?i("span",{class:"fa-badge fa-badge-loading"}):c>0&&i("span",{class:"fa-badge",children:c})]}),u&&i("button",{type:"button",class:"fa-icon-btn"+(m?" fa-active":""),onClick:k,title:h.agent,children:[i(Ft,{}),w&&i("span",{class:"fa-badge fa-badge-loading"})]}),i("div",{class:"fa-toolbar-sep"}),i("button",{type:"button",class:"fa-icon-btn fa-quit",onClick:d,title:h.quit,children:i(Qr,{})})]})}var da=8,Js=2048;function Nt(e){return{x:Math.max(0,Math.min(window.innerWidth,e.clientX)),y:Math.max(0,Math.min(window.innerHeight,e.clientY))}}function pa(e,t){let n=Math.floor(Math.min(e.x,t.x)),o=Math.floor(Math.min(e.y,t.y));return{left:n,top:o,width:Math.ceil(Math.max(e.x,t.x))-n,height:Math.ceil(Math.max(e.y,t.y))-o}}function ha({active:e,tool:t,onPick:n,onRegion:o,onStroke:a}){let[r,s]=E(null),[l,c]=E(null),[f,d]=E(null),u=F(null),m=F(0);if(O(()=>{e||(s(null),c(null),d(null),u.current=null)},[e]),O(()=>{s(null),c(null),d(null),u.current=null},[t]),O(()=>()=>m.current&&cancelAnimationFrame(m.current),[]),!e)return null;let w=()=>{m.current||(m.current=requestAnimationFrame(()=>{m.current=0;let v=u.current;v&&v.kind==="draw"&&d(v.points.slice())}))},k=v=>{if(t==="pin"||v.button!==0||v.isPrimary===!1)return;v.preventDefault();try{v.currentTarget.setPointerCapture(v.pointerId)}catch{}let S=Nt(v);if(t==="region"){u.current={kind:"region",pointerId:v.pointerId,start:S},c(null);return}let P=[{x:S.x+window.scrollX,y:S.y+window.scrollY}];u.current={kind:"draw",pointerId:v.pointerId,points:P},d(P.slice())},_=v=>{if(t==="pin"){let U=Ee(v.clientX,v.clientY);if(!U||U===document.body){s(null);return}let R=U.getBoundingClientRect();s({left:R.left,top:R.top,width:R.width,height:R.height});return}let S=u.current;if(!S||S.pointerId!==v.pointerId)return;if(S.kind==="region"){c(pa(S.start,Nt(v)));return}let P=v.getCoalescedEvents?v.getCoalescedEvents():[];for(let U of P.length?P:[v]){if(S.points.length>=Js)break;let R=Nt(U),L={x:R.x+window.scrollX,y:R.y+window.scrollY},g=S.points[S.points.length-1];Math.hypot(L.x-g.x,L.y-g.y)<1.5||S.points.push(L)}w()},A=v=>{let S=u.current;if(!S||S.pointerId!==v.pointerId)return;if(v.preventDefault(),u.current=null,S.kind==="region"){let U=pa(S.start,Nt(v));c(null),U.width>=da&&U.height>=da&&o(U);return}d(null);let P=Pr(S.points);a(P||S.points,P?S.points:null)},x=()=>{u.current=null,c(null),d(null)},T=v=>{if(v.preventDefault(),v.stopPropagation(),t!=="pin")return;let S=Ee(v.clientX,v.clientY)||document.body;n(S,v.clientX,v.clientY,Vr(S,v.clientX,v.clientY))};return i("div",{class:"fa-capture fa-tool-"+t,onPointerDown:k,onPointerMove:_,onPointerUp:A,onPointerCancel:x,onMouseLeave:()=>s(null),onClick:T,children:[t==="pin"&&r&&r.width>0&&i("div",{class:"fa-highlight",style:{left:r.left+"px",top:r.top+"px",width:r.width+"px",height:r.height+"px"}}),l&&i("div",{class:"fa-region-live",style:{left:l.left+"px",top:l.top+"px",width:l.width+"px",height:l.height+"px"}}),f&&i("svg",{class:"fa-live-stroke",children:i("path",{d:Oe(f),transform:`translate(${-window.scrollX} ${-window.scrollY})`})})]})}function ma({annotations:e,positions:t,openId:n,onOpen:o,draftPos:a}){return i("div",{class:"fa-pins",children:[e.map(r=>{var f,d;let s=t[r.id];if(!s)return null;let l=ge(fe(r)),c=l.key==="done";return i("button",{type:"button",class:"fa-pin"+(r.id===n?" fa-pin-open":"")+(c?" fa-pin-done":""),style:{left:s.x+"px",top:s.y+"px","--fa-pin-color":l.color},onClick:u=>{u.stopPropagation(),o(r.id)},title:"#"+((f=r.number)!=null?f:r.index),children:i("span",{children:(d=r.number)!=null?d:r.index})},r.id)}),a&&i("div",{class:"fa-pin fa-pin-draft",style:{left:a.x+"px",top:a.y+"px"},children:i("span",{children:"+"})})]})}function Zs({shape:e,box:t}){let n=e.w||t.width||1,o=e.h||t.height||1;return i("svg",{x:t.left,y:t.top,width:Math.max(1,t.width),height:Math.max(1,t.height),viewBox:`0 0 ${n} ${o}`,preserveAspectRatio:"none",overflow:"visible",children:e.strokes.map((a,r)=>i("path",{d:Oe(Dr(a)),"stroke-width":e.width||3,"vector-effect":"non-scaling-stroke"},r))})}function ga({kind:e,shape:t,box:n}){return e==="drawing"&&t&&Array.isArray(t.strokes)?i(Zs,{shape:t,box:n}):i("rect",{class:"fa-shape-rect",x:n.left,y:n.top,width:Math.max(1,n.width),height:Math.max(1,n.height),rx:"4"})}function wa({annotations:e,positions:t,openId:n,draft:o,draftPos:a}){let r=e.filter(l=>{let c=t[l.id];return xe(l)!=="pin"&&c&&c.box}),s=o&&o.kind!=="pin"&&a&&a.box;return!r.length&&!s?null:i("svg",{class:"fa-shapes",children:[r.map(l=>{let c=ge(fe(l)),f="fa-shape"+(l.id===n?" fa-shape-open":"")+(c.key==="done"?" fa-shape-done":"");return i("g",{class:f,style:{"--fa-pin-color":c.color},children:i(ga,{kind:xe(l),shape:l.meta&&l.meta.shape,box:t[l.id].box})},l.id)}),s&&i("g",{class:"fa-shape fa-shape-open fa-shape-draft",children:i(ga,{kind:o.kind,shape:o.shape,box:a.box})})]})}function ya(e){if(!e)return null;let t="?";/edg\//i.test(e)?t="Edge":/opr\//i.test(e)?t="Opera":/chrome|crios/i.test(e)?t="Chrome":/firefox|fxios/i.test(e)?t="Firefox":/safari/i.test(e)&&(t="Safari");let n="?";return/windows/i.test(e)?n="Windows":/iphone|ipad|ipod/i.test(e)?n="iOS":/mac os/i.test(e)?n="macOS":/android/i.test(e)?n="Android":/linux/i.test(e)&&(n="Linux"),{browser:t,os:n}}function xa(e){let t=e&&e.viewport&&e.viewport.w;return t?t<640?"mobile":t<1024?"tablet":"desktop":null}function Ht(e){let t=new Date(e);if(isNaN(t))return"";let n=Math.max(0,Date.now()-t.getTime()),o=Math.floor(n/6e4);if(o<1)return h.timeAgo.now;if(o<60)return o+" "+h.timeAgo.m;let a=Math.floor(o/60);if(a<24)return a+" "+h.timeAgo.h;let r=Math.floor(a/24);if(r<7)return r+" "+h.timeAgo.d;let s=Math.floor(r/7);return s<5?s+" "+h.timeAgo.w:Math.floor(r/30)+" "+h.timeAgo.mo}function zt(e,t){let n=new Date(e);return isNaN(n)?"":n.toLocaleString(t.replace("_","-"))}function Wt(e){let t=window.innerWidth,n=window.innerHeight;if(t<640)return null;let o=e.x+20;o+320>t-12&&(o=e.x-20-320),o<12&&(o=12);let a=Math.max(12,Math.min(e.y-24,n-400));return{left:o+"px",top:a+"px"}}var Qs=5*1024*1024,el="image/*,.pdf,.zip",tl=/^(image\/|application\/pdf$|application\/(x-)?zip)/;function nl(e){return e>=1024*1024?(e/(1024*1024)).toFixed(1)+" Mo":Math.max(1,Math.round(e/1024))+" Ko"}function Bt(e){let[t,n]=E([]),[o,a]=E(!1),[r,s]=E(null),l=F(null);return{files:t,busy:o,error:r,pick:()=>l.current&&l.current.click(),remove:w=>n(k=>k.filter(_=>_!==w)),reset:()=>{n([]),s(null)},input:i("input",{ref:l,type:"file",multiple:!0,accept:el,style:{display:"none"},onChange:async w=>{let k=Array.from(w.target.files||[]);w.target.value="",s(null);for(let _ of k){if(_.size>Qs){s(h.fileTooBig);continue}if(!tl.test(_.type)){s(h.fileType);continue}a(!0);try{let A=await xt(_);n(x=>[...x,A])}catch(A){A.unsupported?(s(h.uploadUnavailable),e&&e()):s(h.uploadFailed)}a(!1)}}})}}var Je=()=>i("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:i("path",{d:"m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"})});function Vt({files:e,onRemove:t}){return e.length?i("div",{class:"fa-attach-chips",children:e.map(n=>i("span",{class:"fa-attach-chip",title:n.name,children:[n.type&&n.type.startsWith("image/")&&i("img",{src:n.url,alt:""}),i("span",{class:"fa-attach-name",children:n.name}),i("button",{type:"button",onClick:()=>t(n),title:h.removeFile,children:i(_e,{})})]},n.url))}):null}function ba({attachments:e}){if(!e||!e.length)return null;let t=e.filter(o=>o.type&&o.type.startsWith("image/")),n=e.filter(o=>!o.type||!o.type.startsWith("image/"));return i("div",{class:"fa-attachments",children:[t.length>0&&i("div",{class:"fa-attach-thumbs",children:t.map(o=>i("a",{href:o.url,target:"_blank",rel:"noopener",title:o.name,children:i("img",{src:o.url,alt:o.name,loading:"lazy"})},o.url))}),n.map(o=>i("a",{class:"fa-attach-file",href:o.url,target:"_blank",rel:"noopener",children:[i(Je,{}),i("span",{class:"fa-attach-name",children:o.name}),o.size>0&&i("span",{class:"fa-attach-size",children:nl(o.size)})]},o.url))]})}function ol(e){return(e||"?").split(/\s+/).map(t=>t[0]).slice(0,2).join("").toUpperCase()}function Xt({comments:e,identity:t,onEdit:n,onDeleteComment:o}){let[a,r]=E(null),[s,l]=E(""),c=d=>{r(ye(d)),l(d.value)},f=d=>{let u=s.trim();u&&u!==d.value&&n(ye(d),u),r(null)};return i("div",{class:"fa-thread-comments",children:e.map((d,u)=>{let m=ye(d),w=nr(d,t),k=d.modified&&d.created&&d.modified!==d.created;return i("div",{class:"fa-comment",children:[i("span",{class:"fa-avatar",children:ol(d.creator&&d.creator.name)}),i("div",{class:"fa-comment-main",children:[i("div",{class:"fa-comment-meta",children:[i("span",{class:"fa-comment-author",children:d.creator&&d.creator.name||"?"}),i("time",{title:zt(d.modified||d.created,V.locale),children:[Ht(d.modified||d.created),k&&a!==m?" \xB7 "+h.edited:""]}),w&&a!==m&&i("span",{class:"fa-comment-tools",children:[i("button",{type:"button",title:h.edit,onClick:()=>c(d),children:i(na,{})}),u>0&&i("button",{type:"button",title:h.delete,onClick:()=>{window.confirm(h.deleteComment)&&o(m)},children:i(Pt,{})})]})]}),a===m?i("div",{class:"fa-comment-edit",children:[i("textarea",{class:"fa-textarea",rows:2,value:s,onInput:_=>l(_.target.value),onKeyDown:_=>{_.key==="Enter"&&!_.shiftKey&&(_.preventDefault(),f(d)),_.key==="Escape"&&r(null)}}),i("div",{class:"fa-comment-edit-actions",children:[i("button",{type:"button",title:h.cancel,onClick:()=>r(null),children:i(_e,{})}),i("button",{type:"button",class:"fa-edit-save",title:h.save,onClick:()=>f(d),children:i(Lt,{})})]})]}):i("div",{class:"fa-comment-text",children:d.value}),i(ba,{attachments:d.attachments})]})]},m)})})}function Gn({meta:e}){let t=xa(e);if(!t)return null;let n=e.viewport.w+"\xD7"+e.viewport.h;return i("span",{class:"fa-device",title:n,children:t==="mobile"?i(la,{}):t==="tablet"?i(sa,{}):i(ia,{})})}function rl(e){return window.location.origin+window.location.pathname+window.location.search+"#fa="+encodeURIComponent(e.id)}function al({annotation:e}){let t=e.meta||{},n=ya(t.ua),o=[];n&&o.push([h.details,n.browser+" \xB7 "+n.os]),t.viewport&&o.push(["Viewport",t.viewport.w+"\xD7"+t.viewport.h]);let a=bt(e);return a&&o.push(["\u{1F4C5}",zt(a,V.locale)]),o.length?i("div",{class:"fa-info-panel",children:[i(Gn,{meta:t}),o.map(([r,s])=>i("span",{title:r,children:s},r))]}):null}function _a({annotation:e,pos:t,identity:n,onReply:o,onStatus:a,onDelete:r,onEditComment:s,onDeleteComment:l,onClose:c,uploadsEnabled:f,onUploadUnsupported:d}){var L;let[u,m]=E(""),[w,k]=E(!1),[_,A]=E(!1),x=Bt(d),T=_t(e),v=fe(e),S=e.meta&&e.meta.screenshot,P=Wt(t),U=()=>{let g=u.trim();!g||x.busy||(o(g,x.files),m(""),x.reset())},R=()=>{navigator.clipboard.writeText(rl(e)).then(()=>{A(!0),setTimeout(()=>A(!1),1500)}).catch(()=>{})};return i("div",{class:(P?"fa-popover":"fa-popover fa-sheet")+" fa-thread",style:P||void 0,children:[i("div",{class:"fa-thread-header",children:[i("span",{class:"fa-thread-index",style:{"--fa-pin-color":ge(v).color},children:(L=e.number)!=null?L:e.index}),i("select",{class:"fa-status-select",value:v,onChange:g=>a(g.target.value),children:ce.map(g=>i("option",{value:g.value,children:Fe(g.value)},g.value))}),i("button",{type:"button",class:"fa-icon-btn fa-small"+(_?" fa-copied":""),onClick:R,title:_?h.linkCopied:h.copyLink,children:_?i(Lt,{}):i(ea,{})}),i("button",{type:"button",class:"fa-icon-btn fa-small"+(w?" fa-active":""),onClick:()=>k(!w),title:h.details,children:i(ta,{})}),i("button",{type:"button",class:"fa-icon-btn fa-small",onClick:r,title:h.delete,children:i(Pt,{})}),i("button",{type:"button",class:"fa-icon-btn fa-small",onClick:c,title:"\u2715",children:i(_e,{})})]}),w&&i(al,{annotation:e}),S&&i("a",{class:"fa-screenshot"+(xe(e)==="pin"?"":" fa-screenshot-area"),href:S.url,target:"_blank",rel:"noopener",title:h.screenshot,children:i("img",{src:S.url,alt:h.screenshot,loading:"lazy"})}),i(Xt,{comments:T,identity:n,onEdit:s,onDeleteComment:l}),i(Vt,{files:x.files,onRemove:x.remove}),x.error&&i("p",{class:"fa-error",children:x.error}),i("div",{class:"fa-thread-reply",children:[f&&i("button",{type:"button",class:"fa-icon-btn fa-small"+(x.busy?" fa-busy":""),onClick:x.pick,disabled:x.busy,title:x.busy?h.uploading:h.attach,children:i(Je,{})}),x.input,i("textarea",{class:"fa-textarea",rows:1,placeholder:h.placeholderReply,value:u,onInput:g=>m(g.target.value),onKeyDown:g=>{g.key==="Enter"&&!g.shiftKey&&(g.preventDefault(),U())}}),i("button",{type:"button",class:"fa-btn fa-btn-primary fa-btn-round",disabled:!u.trim()||x.busy,onClick:U,title:h.send,children:i(He,{})})]})]})}function va({pos:e,onSubmit:t,onCancel:n,uploadsEnabled:o,onUploadUnsupported:a,drawing:r,onUndo:s}){let[l,c]=E(""),f=F(null),d=Bt(a),u=Wt(e);O(()=>{f.current&&f.current.focus()},[]);let m=()=>{let w=l.trim();w&&!d.busy&&t(w,d.files)};return i("div",{class:u?"fa-popover":"fa-popover fa-sheet",style:u||void 0,children:[i("textarea",{ref:f,class:"fa-textarea",rows:3,placeholder:h.placeholderComment,value:l,onInput:w=>c(w.target.value),onKeyDown:w=>{w.key==="Enter"&&(w.metaKey||w.ctrlKey)&&m()}}),r&&i("p",{class:"fa-composer-hint",children:h.drawHint}),i(Vt,{files:d.files,onRemove:d.remove}),d.error&&i("p",{class:"fa-error",children:d.error}),i("div",{class:"fa-popover-actions",children:[o&&i("button",{type:"button",class:"fa-icon-btn fa-small"+(d.busy?" fa-busy":""),onClick:d.pick,disabled:d.busy,title:d.busy?h.uploading:h.attach,children:i(Je,{})}),d.input,r&&i("button",{type:"button",class:"fa-icon-btn fa-small",onClick:s,title:h.undoStroke,"aria-label":h.undoStroke,children:i(fa,{})}),i("span",{class:"fa-actions-spacer"}),i("button",{type:"button",class:"fa-btn fa-btn-ghost",onClick:n,children:h.cancel}),i("button",{type:"button",class:"fa-btn fa-btn-primary",disabled:!l.trim()||d.busy,onClick:m,children:[i(He,{}),h.send]})]})]})}function Jn(e){return e?e.replace(/%%/g,"/"):""}function il({annotation:e}){let t=xe(e);if(t==="pin")return null;let n=t==="region"?h.kindRegion:h.kindDrawing;return i("span",{class:"fa-kind",title:n,"aria-label":n,children:t==="region"?i(ze,{}):i(Ut,{})})}function sl({onReply:e}){let[t,n]=E(""),o=()=>{let a=t.trim();a&&(e(a),n(""))};return i("div",{class:"fa-thread-reply",children:[i("textarea",{class:"fa-textarea",rows:1,placeholder:h.placeholderReply,value:t,onInput:a=>n(a.target.value),onKeyDown:a=>{a.key==="Enter"&&!a.shiftKey&&(a.preventDefault(),o())}}),i("button",{type:"button",class:"fa-btn fa-btn-primary fa-btn-round",disabled:!t.trim(),onClick:o,title:h.send,children:i(He,{})})]})}function $t({open:e,tab:t="tasks",agent:n=null,agentFramed:o=!1,annotations:a,positions:r,activeId:s,identity:l,onSelect:c,onReply:f,onStatus:d,onEditComment:u,onDeleteComment:m,onClose:w,pathname:k=window.location.pathname,navigate:_=A=>{window.location.href=A}}){let[A,x]=E("all"),[T,v]=E(null),[S,P]=E("page"),[U,R]=E(!1),[L,g]=E(null),y=F(!1);O(()=>{!e||y.current||(y.current=!0,Mn().then(M=>{g(M),R(!0)}).catch(()=>R(!1)))},[e]),O(()=>{S!=="site"||!U||Mn().then(g).catch(()=>P("page"))},[S,U]);let D=S==="site"&&Array.isArray(L),W=D?L:a,j=W.slice().sort((M,G)=>new Date(vt(G))-new Date(vt(M))),X=A==="all"?j:j.filter(M=>fe(M)===A),ie={all:W.length};for(let M of ce)ie[M.value]=W.filter(G=>fe(G)===M.value).length;let Q=!!n&&t==="agent";return i("aside",{class:"fa-sidebar"+(e?" fa-sidebar-open":"")+(Q?" fa-sidebar-agent":""),children:[!(Q&&o)&&i("div",{class:"fa-sidebar-header",children:[i("h2",{children:Q?h.agent:h.tasks}),!Q&&U&&i("div",{class:"fa-seg fa-scope",children:[i("button",{type:"button",class:S==="page"?"fa-seg-active":"","aria-pressed":S==="page",onClick:()=>P("page"),children:h.thisPage}),i("button",{type:"button",class:S==="site"?"fa-seg-active":"","aria-pressed":S==="site",onClick:()=>P("site"),children:h.wholeSite})]}),i("button",{type:"button",class:"fa-icon-btn fa-small",onClick:w,title:h.close,"aria-label":h.close,children:i(_e,{})})]}),n&&i("div",{class:"fa-agent"+(Q?"":" fa-agent-hidden"),children:n}),!Q&&i(le,{children:[i("div",{class:"fa-filters",children:[i("button",{type:"button",class:"fa-chip"+(A==="all"?" fa-chip-active":""),onClick:()=>x("all"),children:[h.all," ",i("b",{children:ie.all})]}),ce.map(M=>i("button",{type:"button",class:"fa-chip"+(A===M.value?" fa-chip-active":""),style:{"--fa-chip-color":M.color},onClick:()=>x(M.value),children:[i("span",{class:"fa-chip-dot"}),Fe(M.value)," ",i("b",{children:ie[M.value]})]},M.value))]}),i("ul",{class:"fa-list",children:[X.length===0&&i("li",{class:"fa-empty",children:W.length===0?h.empty:h.emptyFiltered}),X.map(M=>{var ot;let G=_t(M),We=Math.max(0,G.length-1),ee=ge(fe(M)),$=D&&M.url&&Jn(M.url)!==k,N=!$&&!!r[M.id],K=T===M.id,ve=M.meta&&M.meta.screenshot;return i("li",{class:K?"fa-expanded":"",children:[i("div",{class:"fa-item"+(M.id===s?" fa-item-active":"")+(N||$?"":" fa-item-unlocated"),children:[i("button",{type:"button",class:"fa-item-main",title:N||$?"":h.notLocated,onClick:()=>{$?_(Jn(M.url)+"#fa="+encodeURIComponent(M.id)):N?c(M.id):v(K?null:M.id)},children:[i("span",{class:"fa-item-pin",style:{"--fa-pin-color":ee.color},children:(ot=M.number)!=null?ot:M.index}),i("span",{class:"fa-item-body",children:[i("span",{class:"fa-item-text",children:(G[0]||{}).value||""}),$&&i("span",{class:"fa-item-page",children:[i(Dt,{})," ",Jn(M.url)||"/"]}),i("span",{class:"fa-item-meta",children:[i("b",{children:rr(M).name}),i("span",{children:"\xB7"}),i("time",{children:Ht(vt(M))}),We>0&&i("span",{class:"fa-item-replies",children:[i(Ne,{})," ",We]}),i(il,{annotation:M}),i(Gn,{meta:M.meta}),!N&&!$&&i(ca,{})]})]}),i("span",{class:"fa-item-status",style:{"--fa-chip-color":ee.color},children:Fe(ee.value)})]}),i("button",{type:"button",class:"fa-item-chevron"+(K?" fa-open":""),onClick:()=>v(K?null:M.id),title:K?"\u2212":"+",children:i(oa,{})})]}),K&&i("div",{class:"fa-item-detail",children:[!$&&i("select",{class:"fa-status-select",value:ee.value,onChange:te=>d(M.id,te.target.value),children:ce.map(te=>i("option",{value:te.value,children:Fe(te.value)},te.value))}),ve&&i("a",{class:"fa-screenshot"+(xe(M)==="pin"?"":" fa-screenshot-area"),href:ve.url,target:"_blank",rel:"noopener",title:h.screenshot,children:i("img",{src:ve.url,alt:h.screenshot,loading:"lazy"})}),i(Xt,{comments:G,identity:$?null:l,onEdit:(te,Ae)=>u(M.id,te,Ae),onDeleteComment:te=>m(M.id,te)}),!$&&i(sl,{onReply:te=>f(M.id,te,[])})]})]},M.id)})]})]})]})}var ll=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function ka({onLogin:e,onCancel:t}){let[n,o]=E(""),[a,r]=E(""),[s,l]=E(null);return i("div",{class:"fa-modal-backdrop",onClick:t,children:i("form",{class:"fa-modal",onClick:f=>f.stopPropagation(),onSubmit:f=>{if(f.preventDefault(),!ll.test(a)){l(h.invalidEmail);return}e(n.trim(),a.trim())},children:[i("h3",{children:h.loginTitle}),i("p",{children:h.loginText}),i("label",{children:[h.username,i("input",{type:"text",required:!0,value:n,onInput:f=>o(f.target.value)})]}),i("label",{children:[h.email,i("input",{type:"email",required:!0,value:a,onInput:f=>r(f.target.value)})]}),s&&i("p",{class:"fa-error",children:s}),i("div",{class:"fa-popover-actions",children:[i("button",{type:"button",class:"fa-btn fa-btn-ghost",onClick:t,children:h.cancel}),i("button",{type:"submit",class:"fa-btn fa-btn-primary",disabled:!n.trim()||!a.trim(),children:h.validate})]})]})})}function Sa({onDismiss:e}){return i("div",{class:"fa-intro",children:[i("span",{class:"fa-intro-icon",children:i(Ne,{})}),i("div",{class:"fa-intro-body",children:[i("b",{children:h.introTitle}),i("p",{children:h.introText})]}),i("button",{type:"button",class:"fa-btn fa-btn-primary",onClick:e,children:h.gotIt})]})}function Ea({positions:e}){let t=Object.entries(e).filter(([r,s])=>r!=="__draft"&&s),n=t.filter(([,r])=>r.y<0),o=t.filter(([,r])=>r.y>window.innerHeight),a=(r,s)=>{if(!r.length)return;let l=r.reduce((c,f)=>s==="up"?f[1].y>c[1].y?f:c:f[1].y<c[1].y?f:c);window.scrollBy({top:l[1].y-window.innerHeight/2,behavior:"smooth"})};return!n.length&&!o.length?null:i(le,{children:[n.length>0&&i("button",{type:"button",class:"fa-offscreen fa-offscreen-top",onClick:()=>a(n,"up"),title:n.length+" "+h.above,children:[i(ra,{}),n.length]}),o.length>0&&i("button",{type:"button",class:"fa-offscreen fa-offscreen-bottom",onClick:()=>a(o,"down"),title:o.length+" "+h.below,children:[i(aa,{}),o.length]})]})}var Aa="faaaster-agent-panel",Ta=1,pe="fa_panel",cl=30,Ia=4*1024*1024,fl=2e4,ul=1e3,dl=/^[A-Za-z0-9_-]{1,64}$/,pl=new Set(["ready","connected","disconnected","turn-state","highlight","preview-css","reload","annotation-saved","close"]);function qt(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Yt(){let e=V.agent;if(!e||!e.applicationId||!e.instanceName||!e.host)return null;let t;try{let n=new URL(e.host);if(n.protocol!=="https:"&&n.protocol!=="http:")return null;t=n.origin}catch(n){return console.warn("[faaaster-annotate] agent host invalid",n),null}return{origin:t,applicationId:String(e.applicationId),instanceName:String(e.instanceName)}}function Zn(){let e=new URLSearchParams(window.location.search).get(pe);return e==="1"||e===Qn}var Qn="page";function Ra(){return Zn()||wt(pe)!==void 0}function Ma(e,t){let n=window.location.protocol==="https:"?"; Secure":"";document.cookie=pe+"="+e+"; path=/; max-age="+t+"; SameSite=Lax"+n}function Pa(){Ma("1",cl*24*60*60)}function La(){wt(pe)!==void 0&&Ma("",0)}function eo(e,t={}){let n=new URLSearchParams({applicationId:e.applicationId,instanceName:e.instanceName,close:"1"});return t.framed&&n.set("page","frame"),e.origin+"/embed/agent?"+n.toString()}function Da(e,t){return{source:Aa,version:Ta,type:e,payload:t}}function Ze(e){return typeof e=="number"&&Number.isFinite(e)}function Oa(e,t){if(e.origin!==t.origin||!e.source||!t.sources.includes(e.source))return null;let n=e.data;if(!qt(n)||n.source!==Aa||n.version!==Ta||!pl.has(n.type)||!qt(n.payload))return null;let o=n.payload;switch(n.type){case"turn-state":return typeof o.busy=="boolean"?{type:n.type,payload:{busy:o.busy}}:null;case"highlight":{let a=typeof o.selector=="string"&&o.selector&&o.selector.length<=ul?o.selector:null,r=o.rect,s=qt(r)&&Ze(r.x)&&Ze(r.y)&&Ze(r.width)&&Ze(r.height)&&r.width>0&&r.height>0?{x:r.x,y:r.y,width:r.width,height:r.height}:null;return a||s?{type:n.type,payload:{selector:a,rect:s}}:null}case"preview-css":return typeof o.css=="string"&&o.css.length<=fl?{type:n.type,payload:{css:o.css}}:null;case"reload":return{type:n.type,payload:{scope:o.scope==="css"?"css":"page"}};case"connected":{let a=o.identity,r=qt(a)&&typeof a.name=="string"&&a.name&&a.name.length<=200&&typeof a.email=="string"&&a.email&&a.email.length<=320?{name:a.name,email:a.email}:null;return{type:n.type,payload:{identity:r}}}case"annotation-saved":return typeof o.requestId=="string"&&dl.test(o.requestId)&&typeof o.ok=="boolean"?{type:n.type,payload:{requestId:o.requestId,ok:o.ok,number:Ze(o.number)?o.number:null,error:typeof o.error=="string"&&o.error.length<=200?o.error:null}}:null;default:return{type:n.type,payload:{}}}}function Ua(e,t=document){if(e.selector)try{let n=t.querySelector(e.selector);if(n&&!n.closest("#faaaster-annotate-root"))return{el:n}}catch(n){console.warn("[faaaster-annotate] agent highlight selector refused",n)}return e.rect?{rect:e.rect}:null}var Ca="faaaster-agent-preview-css";function jt(e,t=document){let n=t.getElementById(Ca);if(!e){n&&n.remove();return}n||(n=t.createElement("style"),n.id=Ca,t.head.appendChild(n)),n.textContent=e}function Fa(e){return new Promise((t,n)=>{let o=new FileReader;o.onload=()=>t(String(o.result)),o.onerror=()=>n(o.error||new Error("read failed")),o.readAsDataURL(e)})}function to(e){for(let t of e.composedPath())if(t&&t.nodeType===1&&t.matches("a[href], area[href]"))return t;return null}function Na(e){let t=!1,n=0,o=r=>{t||(r.preventDefault(),r.returnValue="")},a=r=>{if(r.defaultPrevented||r.button!==0||r.metaKey||r.ctrlKey||r.shiftKey||r.altKey)return;let s=to(r);if(!s||s.hasAttribute("download"))return;let l=(s.getAttribute("target")||"").toLowerCase();if(l&&l!=="_self"&&l!=="_top"&&l!=="_parent")return;let c;try{c=new URL(s.getAttribute("href"),document.baseURI)}catch{return}if(c.protocol!=="https:"&&c.protocol!=="http:")return;let f=window.location;if(!(c.origin===f.origin&&c.pathname===f.pathname&&c.search===f.search&&c.hash)){if(window.confirm(e)){t=!0,window.clearTimeout(n),n=window.setTimeout(()=>{t=!1},1e3);return}r.preventDefault(),r.stopImmediatePropagation()}};return window.addEventListener("beforeunload",o),document.addEventListener("click",a,!0),()=>{window.clearTimeout(n),window.removeEventListener("beforeunload",o),document.removeEventListener("click",a,!0)}}var hl=4e3,Ha=440,ml=2e4;function za(e){if(!e.document)return document;let t=e.document();return t||console.warn("[faaaster-annotate] the page is not reachable"),t}function gl(){return Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}function wl(e,t){let n=String(e.effectiveDirective||e.violatedDirective||"");return/^(frame-src|child-src|default-src)\b/.test(n)&&String(e.blockedURI||"").startsWith(t)}function Kt(e,t={}){let n=F(null),o=F(t);o.current=t;let a=F(null),[r,s]=E("frame"),[l,c]=E(null),[f,d]=E(!1),[u,m]=E(null),[w,k]=E(!1),[_,A]=E(null),x=F(!1);x.current=f;let T=F(new Map),v=J(R=>{for(let[L,g]of T.current)window.clearTimeout(g.timer),g.reject(new Error(R)),T.current.delete(L)},[]),S=J((R,L)=>{if(!e)return!1;let g=a.current,y=g&&!g.closed?g:n.current&&n.current.contentWindow;return y?(y.postMessage(Da(R,L),e.origin),!0):!1},[e]);O(()=>{if(!e)return;let R=L=>{let g=Oa(L,{origin:e.origin,sources:[n.current&&n.current.contentWindow,a.current].filter(Boolean)});if(g)switch(g.type){case"connected":Pa(),d(!0),m(g.payload.identity);break;case"disconnected":La(),d(!1),m(null),k(!1),v("disconnected");break;case"annotation-saved":{let y=T.current.get(g.payload.requestId);if(!y)break;T.current.delete(g.payload.requestId),window.clearTimeout(y.timer),g.payload.ok?y.resolve({number:g.payload.number}):y.reject(new Error(g.payload.error||"refused"));break}case"turn-state":k(g.payload.busy);break;case"highlight":{let y=za(o.current);A(y?Ua(g.payload,y):null);break}case"preview-css":{let y=za(o.current);y&&jt(g.payload.css,y);break}case"reload":o.current.reload?o.current.reload(g.payload.scope):window.location.reload();break;case"close":o.current.onClose&&o.current.onClose();break;default:break}};return window.addEventListener("message",R),()=>window.removeEventListener("message",R)},[e,v]),O(()=>{if(!e)return;let R=L=>{wl(L,e.origin)&&(console.warn("[faaaster-annotate] the site's policy refuses the agent frame",{directive:L.effectiveDirective||L.violatedDirective}),s("blocked"))};return document.addEventListener("securitypolicyviolation",R),()=>document.removeEventListener("securitypolicyviolation",R)},[e]),O(()=>{if(l!=="open")return;let R=window.setInterval(()=>{let L=a.current;L&&!L.closed||(c("closed"),d(!1),m(null),k(!1),v("window closed"))},1e3);return()=>window.clearInterval(R)},[l,v]);let P=J(R=>new Promise((L,g)=>{if(!x.current){g(new Error("not connected"));return}let y=gl();if(!S("annotation",{...R,requestId:y})){g(new Error("no agent window"));return}let D=window.setTimeout(()=>{T.current.delete(y),g(new Error("no answer"))},ml);T.current.set(y,{resolve:L,reject:g,timer:D})}),[S]),U=J(()=>{if(!e)return;let R=a.current;if(R&&!R.closed){R.focus();return}let L=Math.min(820,(window.screen.availHeight||860)-40),g=Math.max(0,(window.screenX||0)+window.outerWidth-Ha-24),y=Math.max(0,(window.screenY||0)+24),D=window.open(eo(e,{framed:!!o.current.reload}),"faaaster-agent","popup,width="+Ha+",height="+L+",left="+g+",top="+y);if(!D){console.warn("[faaaster-annotate] the browser refused the agent window"),c("refused");return}a.current=D,c("open")},[e]);return{frameRef:n,mode:r,detached:l,connected:f,identity:f?u:null,busy:w,highlight:_,clearHighlight:()=>A(null),post:S,openWindow:U,writeAnnotation:P}}function Gt(e){O(()=>{if(e)return Na(h.agentLeaveConfirm)},[e])}function yl(e,t){if(e.el){if(!e.el.isConnected)return null;let s=e.el.getBoundingClientRect();return{left:s.left,top:s.top,width:s.width,height:s.height}}let{x:n,y:o,width:a,height:r}=e.rect;return{left:n-t.scrollX,top:o-t.scrollY,width:a,height:r}}function Jt({target:e,onDone:t,view:n=window}){let[o,a]=E(null);return O(()=>{if(!e)return;if(e.el)e.el.scrollIntoView({behavior:"smooth",block:"center"});else{let{x:c,y:f,width:d,height:u}=e.rect;n.scrollTo({left:Math.max(0,c+d/2-n.innerWidth/2),top:Math.max(0,f+u/2-n.innerHeight/2),behavior:"smooth"})}let r=0,s=()=>{a(yl(e,n)),r=requestAnimationFrame(s)};s();let l=window.setTimeout(t,hl);return()=>{cancelAnimationFrame(r),window.clearTimeout(l)}},[e,n]),!e||!o?null:i("div",{class:"fa-agent-highlight",style:{left:o.left+"px",top:o.top+"px",width:o.width+"px",height:o.height+"px"}})}function Zt({site:e,channel:t,load:n,picking:o,onPick:a,notice:r,framed:s=!1}){let l=t.connected&&!!a,c=o?o==="pin"?h.agentPickPin:h.agentPickRegion:r;return i("div",{class:"fa-agent-body",children:[t.mode==="frame"&&n&&i("iframe",{ref:t.frameRef,class:"fa-agent-frame",src:eo(e,{framed:s}),title:h.agent}),t.mode==="blocked"&&i("div",{class:"fa-agent-detached",children:[i("p",{children:t.detached==="open"?h.agentWindowOpen:t.detached==="closed"?h.agentWindowClosed:t.detached==="refused"?h.agentWindowRefused:h.agentBlocked}),i("button",{type:"button",class:"fa-btn fa-btn-primary",onClick:t.openWindow,children:[i(Dt,{})," ",t.detached==="open"?h.agentWindowFocus:h.agentWindowOpenButton]})]}),(l||c)&&i("div",{class:"fa-agent-foot",children:[c&&i("p",{class:"fa-agent-note",role:"status",children:c}),l&&i("div",{class:"fa-agent-show",children:[i("span",{children:h.agentShow}),i("button",{type:"button",class:"fa-chip"+(o==="pin"?" fa-chip-active":""),onClick:()=>a(o==="pin"?null:"pin"),children:[i(Ot,{})," ",h.agentShowElement]}),i("button",{type:"button",class:"fa-chip"+(o==="region"?" fa-chip-active":""),onClick:()=>a(o==="region"?null:"region"),children:[i(ze,{})," ",h.agentShowRegion]})]})]})]})}var Qe="__faaasterShell",et=1,Ba="faaaster-shell-page";function Qt(e){let t=new URL(e);return t.searchParams.set(pe,"1"),t.href}function Va(e){let t=new URL(e);return t.searchParams.delete(pe),t.href}function Xa(e,t){return e.origin!==t?!0:/\/wp-admin(\/|$)|\/wp-login\.php$/.test(e.pathname)}var Wa="faaaster-retouches-css";function $a(e,t){let n=new URL(t,e.baseURI);n.searchParams.set("ver",Date.now().toString(36));let o=e.getElementById(Wa),a=e.createElement("link");a.rel="stylesheet",a.href=n.href,a.addEventListener("load",()=>{o&&o.remove(),a.id=Wa}),a.addEventListener("error",()=>{console.warn("[faaaster-annotate] the Faaaster stylesheet did not load",{href:n.href}),a.remove()}),o&&o.parentNode?o.parentNode.insertBefore(a,o.nextSibling):e.head.appendChild(a)}var en="faaaster-shell-ready";function qa(){if(window===window.top||window.parent!==window.top)return null;try{let e=window.parent;if(!e.appConfig||e.appConfig.shell!==!0)return null;let t=e[Qe];return{window:e,shell:t&&t.version===et?t:null}}catch(e){return console.warn("[faaaster-annotate] framed by another origin, the widget stays off",e),null}}var xl=640;function bl(e){let[t,n]=E(()=>e?e.getState():null);return O(()=>e?e.subscribe(n):void 0,[e]),t}function _l(){let e=Vo(),t=V.wpUser&&V.wpEmail?{name:V.wpUser,email:V.wpEmail}:e.username&&e.email?{name:e.username,email:e.email}:null,n=V.forcedAnnotate==="true"?"comment":V.forcedAnnotate==="false"?"browse":e.annotateMode?"comment":"browse";return{cookie:e,identity:t,mode:n}}var nn={color:"#f43f5e",width:3},tn=24,vl=64,kl=1200;function tt(e){try{return e()}catch(t){console.warn("[faaaster-annotate] context skipped",t);return}}function Sl(e){let t=1,n=e.map(a=>zn(a,t)),o=()=>n.reduce((a,r)=>a+r.length,0);for(;o()>kl&&t<64;)t*=2,n=e.map(a=>zn(a,t));return n}function no(e,t,n){let o=Or(e),a=document.documentElement,r=Math.max(0,Math.floor(o.left-tn)),s=Math.max(0,Math.floor(o.top-tn)),l=Math.min(a.scrollWidth,Math.ceil(o.left+o.width+tn)),c=Math.min(a.scrollHeight,Math.ceil(o.top+o.height+tn)),f={left:r,top:s,width:Math.max(1,l-r),height:Math.max(1,c-s)},d={left:r-window.scrollX,top:s-window.scrollY,width:f.width,height:f.height},u=e[e.length-1][0],m={x:u.x-window.scrollX,y:u.y-window.scrollY},w=Tt(d,"drawing",m);return{kind:"drawing",el:w.el,anchor:w,area:f,strokes:e,forms:t,originals:n,shape:{w:f.width,h:f.height,color:nn.color,width:nn.width,strokes:Sl(e).map(k=>Lr(k,r,s)),forms:t},context:tt(()=>Mt(w.el,d))}}function El(e){return e instanceof Element&&!!e.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')}function Cl(e,t){let[n,o]=E({}),a=F(new Map),r=F(0),s=J(()=>{r.current=0;let c=a.current,f={};for(let d of e){let u=c.get(d.id);(u===void 0||u&&!u.el.isConnected)&&(u=Vn(d),c.set(d.id,u));let m=u?$n(u):null;f[d.id]=m?{...m,legacy:u.legacy}:null}if(t&&t.kind==="pin"){let d=t.el.isConnected?t.el.getBoundingClientRect():null;f.__draft=d?{x:d.left+d.width*t.anchor.relX,y:d.top+d.height*t.anchor.relY}:null}else if(t){let{frag:d}=t.anchor;f.__draft=t.el.isConnected?$n({el:t.el,relX:d.x,relY:d.y,relW:d.w,relH:d.h}):null}o(f)},[e,t]),l=J(()=>{r.current||(r.current=requestAnimationFrame(s))},[s]);return O(()=>{a.current=new Map,s()},[s]),O(()=>{window.addEventListener("scroll",l,{capture:!0,passive:!0}),window.addEventListener("resize",l);let c=new MutationObserver(l);c.observe(document.body,{subtree:!0,childList:!0,attributes:!0});let f=new ResizeObserver(l);return f.observe(document.body),()=>{window.removeEventListener("scroll",l,{capture:!0}),window.removeEventListener("resize",l),c.disconnect(),f.disconnect(),r.current&&cancelAnimationFrame(r.current)}},[l]),n}function on({shell:e=null}){let t=!!e,n=bl(e),o=re(_l,[]),[a,r]=E([]),[s,l]=E(!0),[c,f]=E(o.mode),[d,u]=E(o.identity),[m,w]=E(!0),k=re(()=>!t&&Ra()?Yt():null,[t]),_=re(()=>!t&&Zn(),[t]),[A,x]=E(()=>!!k&&_),[T,v]=E(()=>k&&_?"agent":"tasks"),S=t?n.sidebarOpen:A,P=t?n.tab:T,U=()=>t?e.close():x(!1),R=()=>t?e.narrow():window.innerWidth<xl,[L,g]=E(!1),[y,D]=E(null),W=t?n.agentPick:y,j=t?e.setAgentPick:D,[X,ie]=E(null),Q=Kt(k,{onClose:()=>x(!1)}),M=t?{connected:n.agent.connected,identity:n.agent.identity,busy:n.agent.busy,writeAnnotation:e.writeAnnotation}:Q;Gt(!t&&Q.busy);let G=M.identity||d,We=F(null);We.current=M.connected?M.writeAnnotation:null;let[ee,$]=E(null),[N,K]=E(null),[ve,ot]=E("pin"),[te,Ae]=E(!1),[an,ro]=E(o.cookie.showIntro),[sn,ln]=E(!0),oe=Cl(a,N);O(()=>{k&&S&&P==="agent"&&g(!0)},[k,S,P]),O(()=>{if(!X)return;let p=window.setTimeout(()=>ie(null),5e3);return()=>window.clearTimeout(p)},[X]),O(()=>{In({username:d?d.name:!1,email:d?d.email:!1,annotateMode:c==="comment",showIntro:an,disabled:!1})},[d,c,an]),O(()=>{Rn().then(p=>r(Ie(p))).catch(p=>console.error("[faaaster-annotate] load failed",p)).finally(()=>l(!1))},[]),O(()=>{let p=b=>{if(N&&N.kind==="drawing"&&(b.metaKey||b.ctrlKey)&&!b.shiftKey&&b.key.toLowerCase()==="z"&&!El(b.composedPath()[0])){b.preventDefault(),po();return}b.key==="Escape"&&(W?j(null):N?K(null):ee?$(null):S&&U())};return document.addEventListener("keydown",p),()=>document.removeEventListener("keydown",p)},[W,N,ee,S]);let se=F(a);se.current=a;let ao=F(new Set),io=F(new Set),so=F(new Set),rt=F(Promise.resolve()),lo=F(!0),at=J(p=>{let b=p(se.current);se.current=b,r(b)},[]),it=J(async()=>{let p=await Rn(),b=sr(p,se.current,ao.current,io.current,so.current);JSON.stringify(b)!==JSON.stringify(se.current)&&(se.current=b,r(b))},[]),co=J(async()=>{try{await it()}catch{}await Yo(se.current)},[it]),cn=J((p,b)=>{b!=null&&at(C=>C.map(I=>I.id===p&&I.number!==b?{...I,number:b}:I))},[at]),fo=J(async p=>{let b=We.current;if(b)try{if(p.type==="delete")await b({op:"delete",url:de,id:p.id});else{let C=se.current.find(H=>H.id===p.id);if(!C)return;let I=await b({op:"upsert",url:de,annotation:C});cn(p.id,I.number)}return}catch(C){console.warn("[faaaster-annotate] the agent did not write the note, the site's relay does",C)}if(lo.current)try{if(p.type==="delete")await qo(p.id);else{let C=se.current.find(I=>I.id===p.id);if(C){let I=await $o(C);I&&cn(p.id,I.number)}}return}catch(C){if(!C.unsupported)throw C;lo.current=!1}await co()},[co,cn]),he=J((p,b)=>{at(p),b.type==="delete"?io.current.add(b.id):ao.current.add(b.id),rt.current=rt.current.then(()=>fo(b)).catch(C=>console.error("[faaaster-annotate] save failed",C))},[at,fo]);O(()=>{if(!V.pollInterval)return;let p=setInterval(()=>{document.visibilityState==="visible"&&(rt.current=rt.current.then(()=>it().catch(()=>{})))},V.pollInterval);return()=>clearInterval(p)},[it]);let fn=J(()=>G?!0:(Ae(!0),!1),[G]),Ga=p=>{f(p),K(null),p==="comment"?(ro(!1),G||Ae(!0)):$(null)},Ja=p=>{ot(p),K(null)},Za=p=>{j(p),ie(null),p&&(K(null),$(null),R()&&U())};O(()=>{!t||!W||(K(null),$(null))},[t,W]);let uo=async(p,b)=>{j(null),t?e.openAgent():(v("agent"),x(!0));let C=null;try{let{blob:Se}=await Wn(p),Be=await Fa(Se);Be.length<=Ia?C=Be:console.warn("[faaaster-annotate] agent capture too large",{length:Be.length})}catch(Se){console.warn("[faaaster-annotate] agent capture skipped",Se)}let I={url:window.location.href,title:document.title||null,context:b||{v:1},capture:C};if(t){e.sendContext(I);return}let H=Q.post("context",I);H||console.warn("[faaaster-annotate] the agent is not reachable"),ie(H?h.agentContextSent:h.agentContextFailed)},Qa=(p,b,C,I)=>{if(W){uo({kind:"pin",el:p,relX:I.relX,relY:I.relY},tt(()=>({...Kn(p,b,C),...jn(p)})));return}fn()&&($(null),K({kind:"pin",el:p,anchor:I,context:tt(()=>Kn(p,b,C))}))},ei=p=>{if(W){let C=Tt(p,"region");uo({kind:"region",area:{left:p.left+window.scrollX,top:p.top+window.scrollY,width:p.width,height:p.height}},tt(()=>({...Mt(C.el,p),...jn(C.el)})));return}if(!fn())return;$(null);let b=Tt(p,"region");K({kind:"region",el:b.el,anchor:b,context:tt(()=>Mt(b.el,p))})},ti=(p,b)=>{fn()&&($(null),K(C=>{let I=C&&C.kind==="drawing"?C:{strokes:[],forms:[],originals:[]};return I.strokes.length>=vl?C:no([...I.strokes,p],[...I.forms,b?"ellipse":"stroke"],[...I.originals,b])}))},po=()=>{K(p=>{if(!p||p.kind!=="drawing")return p;let b=p.strokes.length-1;if(p.originals[b]){let C=p.strokes.slice(),I=p.forms.slice(),H=p.originals.slice();return C[b]=H[b],I[b]="stroke",H[b]=null,no(C,I,H)}return b<=0?null:no(p.strokes.slice(0,-1),p.forms.slice(0,-1),p.originals.slice(0,-1))})},ni=J((p,b)=>{Wn(b).then(({blob:C,width:I,height:H})=>{let Se=C.type==="image/webp"?"webp":"jpg",Be=new File([C],"capture-"+p.replace("#","")+"."+Se,{type:C.type});return xt(Be).then(ci=>{he(fi=>fi.map(gn=>gn.id===p?Qo(gn,{url:ci.url,w:I,h:H}):gn),{type:"upsert",id:p})})}).catch(C=>{C&&C.unsupported?ln(!1):console.warn("[faaaster-annotate] screenshot skipped",C)})},[he]),oi=(p,b)=>{if(!N||!G)return;let C=Go({text:p,creator:G,anchor:N.anchor,attachments:b,context:N.context,shape:N.kind==="drawing"?N.shape:void 0}),I={kind:"pin",el:N.el,relX:N.anchor.relX,relY:N.anchor.relY};if(N.kind==="region"){let H=oe.__draft&&oe.__draft.box;H&&(I={kind:"region",area:{left:H.left+window.scrollX,top:H.top+window.scrollY,width:H.width,height:H.height}})}else N.kind==="drawing"&&(I={kind:"drawing",area:N.area,drawing:{strokes:N.strokes,color:nn.color,width:nn.width}});K(null),he(H=>Ie([...H,C]),{type:"upsert",id:C.id}),$(C.id),sn&&ni(C.id,I)},un=(p,b,C)=>{G&&he(I=>I.map(H=>H.id===p?Jo(H,b,G,C):H),{type:"upsert",id:p})},dn=(p,b)=>{he(C=>C.map(I=>I.id===p?Zo(I,b):I),{type:"upsert",id:p})},ri=p=>{window.confirm(h.deleteConfirm)&&($(null),he(b=>Ie(b.filter(C=>C.id!==p)),{type:"delete",id:p}))},pn=(p,b,C)=>{he(I=>I.map(H=>H.id===p?er(H,b,C):H),{type:"upsert",id:p})},hn=(p,b)=>{so.current.add(p+"::"+b),he(C=>C.map(I=>I.id===p?tr(I,b):I),{type:"upsert",id:p})},ai=(p,b)=>{u({name:p,email:b}),Ae(!1),jo(p,b)},mn=p=>{R()&&U();let b=a.find(H=>H.id===p);if(!b)return;let C=Vn(b);if(!C)return;let I=Xn(C);if(I&&!C.fixed){let Se=I.height<window.innerHeight-160?I.top+I.height/2-window.innerHeight/2:I.top-80;window.scrollBy({top:Se,behavior:"smooth"})}else I||C.el.scrollIntoView({behavior:"smooth",block:"center"});w(!0),window.setTimeout(()=>$(p),350)};O(()=>{if(s)return;let p=/#fa=([^&]+)/.exec(window.location.hash);if(!p)return;let b=decodeURIComponent(p[1]);se.current.find(C=>C.id===b)&&mn(b)},[s]);let ii=()=>{In({username:d?d.name:!1,email:d?d.email:!1,annotateMode:!1,showIntro:!1,disabled:!0});let p=new URL(window.location.href);p.searchParams.delete("t"),t?e.leave(Va(p.href)):window.location.href=p.href};O(()=>{t&&e.setPage({annotations:a,positions:oe,activeId:ee,identity:G,pathname:window.location.pathname,onSelect:mn,onReply:un,onStatus:dn,onEditComment:pn,onDeleteComment:hn})}),O(()=>{if(!t)return;let p=()=>e.setPage(null);return window.addEventListener("pagehide",p),()=>{window.removeEventListener("pagehide",p),p()}},[t]);let si=()=>{t?e.toggleTasks():A&&T==="tasks"?x(!1):(v("tasks"),x(!0))},li=()=>{t?e.toggleAgent():_?A&&T==="agent"?x(!1):(v("agent"),x(!0)):window.location.href=Qt(window.location.href)},ke=a.find(p=>p.id===ee),ho=ee?oe[ee]:null;return i("div",{class:"fa-root"+(S&&!t?" fa-root-sidebar":""),children:[i(ha,{active:!!W||c==="comment"&&!te&&(!N||ve==="draw"&&N.kind==="drawing"),tool:W||ve,onPick:Qa,onRegion:ei,onStroke:ti}),m&&i(wa,{annotations:a,positions:oe,openId:ee,draft:N,draftPos:N?oe.__draft:null}),m&&i(ma,{annotations:a,positions:oe,openId:ee,onOpen:p=>{K(null),$(p===ee?null:p)},draftPos:N?oe.__draft:null}),N&&oe.__draft&&i(va,{pos:oe.__draft,onSubmit:oi,onCancel:()=>K(null),uploadsEnabled:sn,onUploadUnsupported:()=>ln(!1),drawing:N.kind==="drawing",onUndo:po}),ke&&ho&&i(_a,{annotation:ke,pos:ho,identity:G,onReply:(p,b)=>un(ke.id,p,b),onStatus:p=>dn(ke.id,p),onDelete:()=>ri(ke.id),onEditComment:(p,b)=>pn(ke.id,p,b),onDeleteComment:p=>hn(ke.id,p),onClose:()=>$(null),uploadsEnabled:sn,onUploadUnsupported:()=>ln(!1)}),m&&i(Ea,{positions:oe}),!t&&Q.highlight&&i(Jt,{target:Q.highlight,onDone:Q.clearHighlight}),!t&&i($t,{open:S,tab:P,agentFramed:Q.mode==="frame",agent:k&&_?i(Zt,{site:k,channel:Q,load:L,picking:W,onPick:Za,notice:X}):null,annotations:a,positions:oe,activeId:ee,identity:G,onSelect:mn,onReply:un,onStatus:dn,onEditComment:pn,onDeleteComment:hn,onClose:()=>x(!1)}),an&&c!=="comment"&&i(Sa,{onDismiss:()=>ro(!1)}),te&&i(ka,{onLogin:ai,onCancel:()=>{Ae(!1),f("browse")}}),i(ua,{mode:c,onMode:Ga,tool:ve,onTool:Ja,pinsVisible:m,onTogglePins:()=>w(!m),sidebarOpen:S&&P==="tasks",onToggleSidebar:si,agent:t?n.agent.available:!!k,agentOpen:S&&P==="agent",agentBusy:M.busy,onToggleAgent:li,count:a.length,loading:s,onDisable:ii})]})}var Al=640,Tl=5e3,Il=[],Rl={};function nt(e){try{let t=e.contentWindow;return t&&t.document&&t.location.href!=="about:blank"?t:null}catch(t){return console.warn("[faaaster-annotate] the page in the frame is not reachable",t),null}}function Ml(e,t){if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let n=to(e);if(!n||n.hasAttribute("download"))return;let o=(n.getAttribute("target")||"").toLowerCase();if(o&&o!=="_self"&&o!=="_top"&&o!=="_parent")return;let a;try{a=new URL(n.getAttribute("href"),t.document.baseURI)}catch(r){console.warn("[faaaster-annotate] link address unreadable",r);return}a.protocol!=="https:"&&a.protocol!=="http:"||(Xa(a,window.location.origin)?(e.preventDefault(),window.location.href=a.href):(o==="_top"||o==="_parent")&&(e.preventDefault(),t.location.href=a.href))}function Ya(){let e=re(()=>document.getElementById(Ba),[]),t=re(()=>Yt(),[]),[n,o]=E(!0),[a,r]=E("agent"),[s,l]=E(null),[c,f]=E(null),[d,u]=E(null),[m,w]=E(null),k=F(!1),_=F(null),A=J(g=>{let y=nt(e);if(!y){window.location.reload();return}if(jt("",y.document),g==="css"&&V.retouches){$a(y.document,V.retouches);return}_.current={href:y.location.href,x:y.scrollX,y:y.scrollY},y.location.reload()},[e]),x=Kt(t,{document:()=>{let g=nt(e);return g?g.document:null},reload:A,onClose:()=>o(!1)});Gt(x.busy),O(()=>{if(!e){console.error("[faaaster-annotate] the shell has no page frame");return}let g=()=>{x.clearHighlight();let D=nt(e);if(f(D),!D){if(!k.current){console.warn("[faaaster-annotate] the page refuses the frame, panel in the page");let X=new URL(window.location.href);X.searchParams.set(pe,Qn),window.location.replace(X.href)}return}!k.current&&window.location.hash&&!D.location.hash&&(D.location.hash=window.location.hash),k.current=!0;let W=()=>{try{let X=Qt(D.location.href);X!==window.location.href&&window.history.replaceState(window.history.state,"",X),D.document.title&&(document.title=D.document.title)}catch(X){console.warn("[faaaster-annotate] the page's address could not be followed",X)}};W(),D.addEventListener("hashchange",W),D.addEventListener("popstate",W),D.document.addEventListener("click",X=>Ml(X,D),!0);let j=_.current;_.current=null,j&&j.href===D.location.href&&j.y>0&&D.scrollY===0&&D.scrollTo(j.x,j.y)};e.addEventListener("load",g);let y=nt(e);return y&&y.document.readyState==="complete"&&g(),()=>e.removeEventListener("load",g)},[e]),O(()=>{document.body.classList.toggle("fa-shell-sidebar",n)},[n]),O(()=>{if(!m)return;let g=window.setTimeout(()=>w(null),Tl);return()=>window.clearTimeout(g)},[m]),O(()=>{let g=y=>{y.key==="Escape"&&(d?u(null):n&&o(!1))};return document.addEventListener("keydown",g),()=>document.removeEventListener("keydown",g)},[d,n]);let T=()=>window.innerWidth<Al,v=g=>{u(g),w(null),g&&T()&&o(!1)},S=re(()=>({sidebarOpen:n,tab:a,agentPick:d,agent:{available:!!t,connected:x.connected,identity:x.identity,busy:x.busy}}),[n,a,d,t,x.connected,x.identity,x.busy]),P=F(S);P.current=S;let U=F(null);U.current={agent:x,pick:v};let R=F(new Set);re(()=>{let g=y=>{P.current.sidebarOpen&&P.current.tab===y?o(!1):(r(y),o(!0))};window[Qe]={version:et,getState:()=>P.current,subscribe(y){return R.current.add(y),()=>R.current.delete(y)},setPage:y=>l(y),toggleTasks:()=>g("tasks"),toggleAgent:()=>g("agent"),openAgent:()=>{r("agent"),o(!0)},close:()=>o(!1),narrow:T,setAgentPick:y=>U.current.pick(y),sendContext(y){let D=U.current.agent.post("context",y);return D||console.warn("[faaaster-annotate] the agent is not reachable"),w(D?h.agentContextSent:h.agentContextFailed),D},writeAnnotation:y=>U.current.agent.writeAnnotation(y),leave:y=>{window.location.href=y}}},[]),O(()=>{for(let g of R.current)try{g(S)}catch(y){console.warn("[faaaster-annotate] a page did not take the shell's state",y),R.current.delete(g)}},[S]),O(()=>{window.dispatchEvent(new Event(en))},[]);let L=g=>(...y)=>{s&&s[g]&&s[g](...y)};return i("div",{class:"fa-root fa-shell",children:[x.highlight&&c&&i(Jt,{target:x.highlight,onDone:x.clearHighlight,view:c}),i($t,{open:n,tab:a,agentFramed:x.mode==="frame",agent:t?i(Zt,{site:t,channel:x,load:!0,framed:!0,picking:d,onPick:s?v:null,notice:m}):null,annotations:s?s.annotations:Il,positions:s?s.positions:Rl,activeId:s?s.activeId:null,identity:s?s.identity:x.identity,onSelect:L("onSelect"),onReply:L("onReply"),onStatus:L("onStatus"),onEditComment:L("onEditComment"),onDeleteComment:L("onDeleteComment"),onClose:()=>o(!1),pathname:s?s.pathname:c?c.location.pathname:window.location.pathname,navigate:g=>{let y=nt(e);y?y.location.href=g:window.location.href=g}}),!n&&!s&&t&&i("button",{type:"button",class:"fa-shell-reopen",onClick:()=>{r("agent"),o(!0)},children:[i(Ft,{})," ",h.agent]})]})}var ja=`/* All styles live inside the shadow root \u2014 they cannot leak into the page,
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

/* ---------- the panel's shell (src/shell.jsx) ---------- */

/* The sidebar closed and no widget in the page to open it again. */
.fa-shell-reopen {
  position: fixed;
  right: 16px;
  bottom: 16px;
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid var(--fa-border);
  background: var(--fa-surface);
  box-shadow: var(--fa-shadow);
  color: var(--fa-text);
  font-weight: 600;
}

.fa-shell-reopen:hover {
  background: var(--fa-surface-2);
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
`;var oo="faaaster-annotate-root";function rn(e){let t=document.createElement("div");t.id=oo,document.body.appendChild(t);let n=t.attachShadow({mode:"open"}),o=document.createElement("style");o.textContent=ja,n.appendChild(o);let a=document.createElement("div");a.className="fa-app",n.appendChild(a),Io(e,a)}function Ka(){if(document.getElementById(oo))return;if(V.shell){window===window.top&&rn(i(Ya,{}));return}if(window===window.top){rn(i(on,{}));return}let e=qa();if(e){if(e.shell){rn(i(on,{shell:e.shell}));return}e.window.addEventListener(en,()=>{let t=e.window[Qe];t&&t.version===et&&!document.getElementById(oo)&&rn(i(on,{shell:t}))},{once:!0})}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ka):Ka();})();
