(()=>{var Xt,D,yn,Yr,ot,pn,xn,wn,ke,Nt,At,_n,Te,Se,Ce,qr,Bt={},$t=[],Kr=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,jt=Array.isArray;function tt(t,e){for(var n in e)t[n]=e[n];return t}function Ie(t){t&&t.parentNode&&t.parentNode.removeChild(t)}function Gr(t,e,n){var o,i,r,s={};for(r in e)r=="key"?o=e[r]:r=="ref"?i=e[r]:s[r]=e[r];if(arguments.length>2&&(s.children=arguments.length>3?Xt.call(arguments,2):n),typeof t=="function"&&t.defaultProps!=null)for(r in t.defaultProps)s[r]===void 0&&(s[r]=t.defaultProps[r]);return zt(t,s,o,i,null)}function zt(t,e,n,o,i){var r={type:t,props:e,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i==null?++yn:i,__i:-1,__u:0};return i==null&&D.vnode!=null&&D.vnode(r),r}function rt(t){return t.children}function Wt(t,e){this.props=t,this.context=e}function mt(t,e){if(e==null)return t.__?mt(t.__,t.__i+1):null;for(var n;e<t.__k.length;e++)if((n=t.__k[e])!=null&&n.__e!=null)return n.__e;return typeof t.type=="function"?mt(t):null}function Jr(t){if(t.__P&&t.__d){var e=t.__v,n=e.__e,o=[],i=[],r=tt({},e);r.__v=e.__v+1,D.vnode&&D.vnode(r),Ae(t.__P,r,e,t.__n,t.__P.namespaceURI,32&e.__u?[n]:null,o,n==null?mt(e):n,!!(32&e.__u),i),r.__v=e.__v,r.__.__k[r.__i]=r,Sn(o,r,i),e.__e=e.__=null,r.__e!=n&&bn(r)}}function bn(t){if((t=t.__)!=null&&t.__c!=null)return t.__e=t.__c.base=null,t.__k.some(function(e){if(e!=null&&e.__e!=null)return t.__e=t.__c.base=e.__e}),bn(t)}function hn(t){(!t.__d&&(t.__d=!0)&&ot.push(t)&&!Vt.__r++||pn!=D.debounceRendering)&&((pn=D.debounceRendering)||xn)(Vt)}function Vt(){try{for(var t,e=1;ot.length;)ot.length>e&&ot.sort(wn),t=ot.shift(),e=ot.length,Jr(t)}finally{ot.length=Vt.__r=0}}function vn(t,e,n,o,i,r,s,l,u,c,d){var f,m,p,_,g,k,w,T=o&&o.__k||$t,b=e.length;for(u=Zr(n,e,T,u,b),f=0;f<b;f++)(p=n.__k[f])!=null&&(m=p.__i!=-1&&T[p.__i]||Bt,p.__i=f,k=Ae(t,p,m,i,r,s,l,u,c,d),_=p.__e,p.ref&&m.ref!=p.ref&&(m.ref&&Me(m.ref,null,p),d.push(p.ref,p.__c||_,p)),g==null&&_!=null&&(g=_),(w=!!(4&p.__u))||m.__k===p.__k?(u=kn(p,u,t,w),w&&m.__e&&(m.__e=null)):typeof p.type=="function"&&k!==void 0?u=k:_&&(u=_.nextSibling),p.__u&=-7);return n.__e=g,u}function Zr(t,e,n,o,i){var r,s,l,u,c,d=n.length,f=d,m=0;for(t.__k=new Array(i),r=0;r<i;r++)(s=e[r])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=t.__k[r]=zt(null,s,null,null,null):jt(s)?s=t.__k[r]=zt(rt,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=t.__k[r]=zt(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):t.__k[r]=s,u=r+m,s.__=t,s.__b=t.__b+1,l=null,(c=s.__i=Qr(s,n,u,f))!=-1&&(f--,(l=n[c])&&(l.__u|=2)),l==null||l.__v==null?(c==-1&&(i>d?m--:i<d&&m++),typeof s.type!="function"&&(s.__u|=4)):c!=u&&(c==u-1?m--:c==u+1?m++:(c>u?m--:m++,s.__u|=4))):t.__k[r]=null;if(f)for(r=0;r<d;r++)(l=n[r])!=null&&!(2&l.__u)&&(l.__e==o&&(o=mt(l)),En(l,l));return o}function kn(t,e,n,o){var i,r;if(typeof t.type=="function"){for(i=t.__k,r=0;i&&r<i.length;r++)i[r]&&(i[r].__=t,e=kn(i[r],e,n,o));return e}t.__e!=e&&(o&&(e&&t.type&&!e.parentNode&&(e=mt(t)),n.insertBefore(t.__e,e||null)),e=t.__e);do e=e&&e.nextSibling;while(e!=null&&e.nodeType==8);return e}function Qr(t,e,n,o){var i,r,s,l=t.key,u=t.type,c=e[n],d=c!=null&&(2&c.__u)==0;if(c===null&&l==null||d&&l==c.key&&u==c.type)return n;if(o>(d?1:0)){for(i=n-1,r=n+1;i>=0||r<e.length;)if((c=e[s=i>=0?i--:r++])!=null&&!(2&c.__u)&&l==c.key&&u==c.type)return s}return-1}function mn(t,e,n){e[0]=="-"?t.setProperty(e,n==null?"":n):t[e]=n==null?"":typeof n!="number"||Kr.test(e)?n:n+"px"}function Ht(t,e,n,o,i){var r,s;t:if(e=="style")if(typeof n=="string")t.style.cssText=n;else{if(typeof o=="string"&&(t.style.cssText=o=""),o)for(e in o)n&&e in n||mn(t.style,e,"");if(n)for(e in n)o&&n[e]==o[e]||mn(t.style,e,n[e])}else if(e[0]=="o"&&e[1]=="n")r=e!=(e=e.replace(_n,"$1")),s=e.toLowerCase(),e=s in t||e=="onFocusOut"||e=="onFocusIn"?s.slice(2):e.slice(2),t.l||(t.l={}),t.l[e+r]=n,n?o?n[At]=o[At]:(n[At]=Te,t.addEventListener(e,r?Ce:Se,r)):t.removeEventListener(e,r?Ce:Se,r);else{if(i=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{t[e]=n==null?"":n;break t}catch{}typeof n=="function"||(n==null||n===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&n==1?"":n))}}function gn(t){return function(e){if(this.l){var n=this.l[e.type+t];if(e[Nt]==null)e[Nt]=Te++;else if(e[Nt]<n[At])return;return n(D.event?D.event(e):e)}}}function Ae(t,e,n,o,i,r,s,l,u,c){var d,f,m,p,_,g,k,w,T,b,S,R,O,L,W,E=e.type;if(e.constructor!==void 0)return null;128&n.__u&&(u=!!(32&n.__u),r=[l=e.__e=n.__e]),(d=D.__b)&&d(e);t:if(typeof E=="function")try{if(w=e.props,T=E.prototype&&E.prototype.render,b=(d=E.contextType)&&o[d.__c],S=d?b?b.props.value:d.__:o,n.__c?k=(f=e.__c=n.__c).__=f.__E:(T?e.__c=f=new E(w,S):(e.__c=f=new Wt(w,S),f.constructor=E,f.render=ei),b&&b.sub(f),f.state||(f.state={}),f.__n=o,m=f.__d=!0,f.__h=[],f._sb=[]),T&&f.__s==null&&(f.__s=f.state),T&&E.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=tt({},f.__s)),tt(f.__s,E.getDerivedStateFromProps(w,f.__s))),p=f.props,_=f.state,f.__v=e,m)T&&E.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),T&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(T&&E.getDerivedStateFromProps==null&&w!==p&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(w,S),e.__v==n.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(w,f.__s,S)===!1){e.__v!=n.__v&&(f.props=w,f.state=f.__s,f.__d=!1),e.__e=n.__e,e.__k=n.__k,e.__k.some(function(I){I&&(I.__=e)}),$t.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&s.push(f);break t}f.componentWillUpdate!=null&&f.componentWillUpdate(w,f.__s,S),T&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(p,_,g)})}if(f.context=S,f.props=w,f.__P=t,f.__e=!1,R=D.__r,O=0,T)f.state=f.__s,f.__d=!1,R&&R(e),d=f.render(f.props,f.state,f.context),$t.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,R&&R(e),d=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++O<25);f.state=f.__s,f.getChildContext!=null&&(o=tt(tt({},o),f.getChildContext())),T&&!m&&f.getSnapshotBeforeUpdate!=null&&(g=f.getSnapshotBeforeUpdate(p,_)),L=d!=null&&d.type===rt&&d.key==null?Cn(d.props.children):d,l=vn(t,jt(L)?L:[L],e,n,o,i,r,s,l,u,c),f.base=e.__e,e.__u&=-161,f.__h.length&&s.push(f),k&&(f.__E=f.__=null)}catch(I){if(e.__v=null,u||r!=null)if(I.then){for(e.__u|=u?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;r[r.indexOf(l)]=null,e.__e=l}else{for(W=r.length;W--;)Ie(r[W]);Ee(e)}else e.__e=n.__e,e.__k=n.__k,I.then||Ee(e);D.__e(I,e,n)}else r==null&&e.__v==n.__v?(e.__k=n.__k,e.__e=n.__e):l=e.__e=ti(n.__e,e,n,o,i,r,s,u,c);return(d=D.diffed)&&d(e),128&e.__u?void 0:l}function Ee(t){t&&(t.__c&&(t.__c.__e=!0),t.__k&&t.__k.some(Ee))}function Sn(t,e,n){for(var o=0;o<n.length;o++)Me(n[o],n[++o],n[++o]);D.__c&&D.__c(e,t),t.some(function(i){try{t=i.__h,i.__h=[],t.some(function(r){r.call(i)})}catch(r){D.__e(r,i.__v)}})}function Cn(t){return typeof t!="object"||t==null||t.__b>0?t:jt(t)?t.map(Cn):t.constructor!==void 0?null:tt({},t)}function ti(t,e,n,o,i,r,s,l,u){var c,d,f,m,p,_,g,k=n.props||Bt,w=e.props,T=e.type;if(T=="svg"?i="http://www.w3.org/2000/svg":T=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),r!=null){for(c=0;c<r.length;c++)if((p=r[c])&&"setAttribute"in p==!!T&&(T?p.localName==T:p.nodeType==3)){t=p,r[c]=null;break}}if(t==null){if(T==null)return document.createTextNode(w);t=document.createElementNS(i,T,w.is&&w),l&&(D.__m&&D.__m(e,r),l=!1),r=null}if(T==null)k===w||l&&t.data==w||(t.data=w);else{if(r=T=="textarea"&&w.defaultValue!=null?null:r&&Xt.call(t.childNodes),!l&&r!=null)for(k={},c=0;c<t.attributes.length;c++)k[(p=t.attributes[c]).name]=p.value;for(c in k)p=k[c],c=="dangerouslySetInnerHTML"?f=p:c=="children"||c in w||c=="value"&&"defaultValue"in w||c=="checked"&&"defaultChecked"in w||Ht(t,c,null,p,i);for(c in w)p=w[c],c=="children"?m=p:c=="dangerouslySetInnerHTML"?d=p:c=="value"?_=p:c=="checked"?g=p:l&&typeof p!="function"||k[c]===p||Ht(t,c,p,k[c],i);if(d)l||f&&(d.__html==f.__html||d.__html==t.innerHTML)||(t.innerHTML=d.__html),e.__k=[];else if(f&&(t.innerHTML=""),vn(e.type=="template"?t.content:t,jt(m)?m:[m],e,n,o,T=="foreignObject"?"http://www.w3.org/1999/xhtml":i,r,s,r?r[0]:n.__k&&mt(n,0),l,u),r!=null)for(c=r.length;c--;)Ie(r[c]);l&&T!="textarea"||(c="value",T=="progress"&&_==null?t.removeAttribute("value"):_!=null&&(_!==t[c]||T=="progress"&&!_||T=="option"&&_!=k[c])&&Ht(t,c,_,k[c],i),c="checked",g!=null&&g!=t[c]&&Ht(t,c,g,k[c],i))}return t}function Me(t,e,n){try{if(typeof t=="function"){var o=typeof t.__u=="function";o&&t.__u(),o&&e==null||(t.__u=t(e))}else t.current=e}catch(i){D.__e(i,n)}}function En(t,e,n){var o,i;if(D.unmount&&D.unmount(t),(o=t.ref)&&(o.current&&o.current!=t.__e||Me(o,null,e)),(o=t.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(r){D.__e(r,e)}o.base=o.__P=null}if(o=t.__k)for(i=0;i<o.length;i++)o[i]&&En(o[i],e,n||typeof t.type!="function");n||Ie(t.__e),t.__c=t.__=t.__e=void 0}function ei(t,e,n){return this.constructor(t,n)}function Tn(t,e,n){var o,i,r,s;e==document&&(e=document.documentElement),D.__&&D.__(t,e),i=(o=typeof n=="function")?null:n&&n.__k||e.__k,r=[],s=[],Ae(e,t=(!o&&n||e).__k=Gr(rt,null,[t]),i||Bt,Bt,e.namespaceURI,!o&&n?[n]:i?null:e.firstChild?Xt.call(e.childNodes):null,r,!o&&n?n:i?i.__e:e.firstChild,o,s),Sn(r,t,s)}Xt=$t.slice,D={__e:function(t,e,n,o){for(var i,r,s;e=e.__;)if((i=e.__c)&&!i.__)try{if((r=i.constructor)&&r.getDerivedStateFromError!=null&&(i.setState(r.getDerivedStateFromError(t)),s=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(t,o||{}),s=i.__d),s)return i.__E=i}catch(l){t=l}throw t}},yn=0,Yr=function(t){return t!=null&&t.constructor===void 0},Wt.prototype.setState=function(t,e){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=tt({},this.state),typeof t=="function"&&(t=t(tt({},n),this.props)),t&&tt(n,t),t!=null&&this.__v&&(e&&this._sb.push(e),hn(this))},Wt.prototype.forceUpdate=function(t){this.__v&&(this.__e=!0,t&&this.__h.push(t),hn(this))},Wt.prototype.render=rt,ot=[],xn=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,wn=function(t,e){return t.__v.__b-e.__v.__b},Vt.__r=0,ke=Math.random().toString(8),Nt="__d"+ke,At="__a"+ke,_n=/(PointerCapture)$|Capture$/i,Te=0,Se=gn(!1),Ce=gn(!0),qr=0;var Mt,U,Re,In,Rt=0,Fn=[],z=D,An=z.__b,Mn=z.__r,Rn=z.diffed,Pn=z.__c,Dn=z.unmount,Ln=z.__;function De(t,e){z.__h&&z.__h(U,t,Rt||e),Rt=0;var n=U.__H||(U.__H={__:[],__h:[]});return t>=n.__.length&&n.__.push({}),n.__[t]}function A(t){return Rt=1,ni(Hn,t)}function ni(t,e,n){var o=De(Mt++,2);if(o.t=t,!o.__c&&(o.__=[n?n(e):Hn(void 0,e),function(l){var u=o.__N?o.__N[0]:o.__[0],c=o.t(u,l);u!==c&&(o.__N=[c,o.__[1]],o.__c.setState({}))}],o.__c=U,!U.__f)){var i=function(l,u,c){if(!o.__c.__H)return!0;var d=o.__c.__H.__.filter(function(m){return m.__c});if(d.every(function(m){return!m.__N}))return!r||r.call(this,l,u,c);var f=o.__c.props!==l;return d.some(function(m){if(m.__N){var p=m.__[0];m.__=m.__N,m.__N=void 0,p!==m.__[0]&&(f=!0)}}),r&&r.call(this,l,u,c)||f};U.__f=!0;var r=U.shouldComponentUpdate,s=U.componentWillUpdate;U.componentWillUpdate=function(l,u,c){if(this.__e){var d=r;r=void 0,i(l,u,c),r=d}s&&s.call(this,l,u,c)},U.shouldComponentUpdate=i}return o.__N||o.__}function $(t,e){var n=De(Mt++,3);!z.__s&&Un(n.__H,e)&&(n.__=t,n.u=e,U.__H.__h.push(n))}function B(t){return Rt=5,qt(function(){return{current:t}},[])}function qt(t,e){var n=De(Mt++,7);return Un(n.__H,e)&&(n.__=t(),n.__H=e,n.__h=t),n.__}function J(t,e){return Rt=8,qt(function(){return t},e)}function oi(){for(var t;t=Fn.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(Yt),e.__h.some(Pe),e.__h=[]}catch(n){e.__h=[],z.__e(n,t.__v)}}}z.__b=function(t){U=null,An&&An(t)},z.__=function(t,e){t&&e.__k&&e.__k.__m&&(t.__m=e.__k.__m),Ln&&Ln(t,e)},z.__r=function(t){Mn&&Mn(t),Mt=0;var e=(U=t.__c).__H;e&&(Re===U?(e.__h=[],U.__h=[],e.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(e.__h.some(Yt),e.__h.some(Pe),e.__h=[],Mt=0)),Re=U},z.diffed=function(t){Rn&&Rn(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&(Fn.push(e)!==1&&In===z.requestAnimationFrame||((In=z.requestAnimationFrame)||ri)(oi)),e.__H.__.some(function(n){n.u&&(n.__H=n.u),n.u=void 0})),Re=U=null},z.__c=function(t,e){e.some(function(n){try{n.__h.some(Yt),n.__h=n.__h.filter(function(o){return!o.__||Pe(o)})}catch(o){e.some(function(i){i.__h&&(i.__h=[])}),e=[],z.__e(o,n.__v)}}),Pn&&Pn(t,e)},z.unmount=function(t){Dn&&Dn(t);var e,n=t.__c;n&&n.__H&&(n.__H.__.some(function(o){try{Yt(o)}catch(i){e=i}}),n.__H=void 0,e&&z.__e(e,n.__v))};var On=typeof requestAnimationFrame=="function";function ri(t){var e,n=function(){clearTimeout(o),On&&cancelAnimationFrame(e),setTimeout(t)},o=setTimeout(n,35);On&&(e=requestAnimationFrame(n))}function Yt(t){var e=U,n=t.__c;typeof n=="function"&&(t.__c=void 0,n()),U=e}function Pe(t){var e=U;t.__c=t.__(),U=e}function Un(t,e){return!t||t.length!==e.length||e.some(function(n,o){return n!==t[o]})}function Hn(t,e){return typeof e=="function"?e(t):e}var et=typeof window!="undefined"&&window.appConfig?window.appConfig:{},V={locale:et.locale||"en_US",lang:(et.locale||"").toLowerCase().startsWith("fr")?"fr":"en",wpUser:et.user||null,wpEmail:et.email||null,forcedAnnotate:et.annotate,disabled:et.disabled,restBase:(et.restBase||"/wp-json").replace(/\/$/,""),pollInterval:typeof et.pollInterval=="number"?et.pollInterval:15e3},gt=window.location.pathname.replace(/\//g,"%%"),Nn=(window.location.host+window.location.pathname).replace(/\//g,"-").replace(/\./g,"-"),Z=[{value:"Nouveau",key:"new",color:"#f43f5e"},{value:"En cours",key:"progress",color:"#3b82f6"},{value:"\xC0 valider",key:"review",color:"#f59e0b"},{value:"Valid\xE9",key:"done",color:"#10b981"}],Le="Nouveau";function it(t){return Z.find(e=>e.value===t)||Z[0]}var zn="faaaster-annotate";function ii(t){let e=document.cookie.split("; ").find(n=>n.startsWith(t+"="));return e?e.slice(t.length+1):void 0}function ai(t,e,n){let o="";if(n){let i=new Date;i.setTime(i.getTime()+n*24*60*60*1e3),o="; expires="+i.toUTCString()}document.cookie=t+"="+(e||"")+o+"; path=/"}function Wn(){let t=ii(zn),e={};if(t)try{e=JSON.parse(t)}catch{e={}}return{username:e.username||!1,email:e.email||!1,annotateMode:e.annotateMode===!0,showIntro:e.showIntro!==!1,disabled:e.disabled===!0}}function Oe(t){ai(zn,JSON.stringify(t),30)}var at=V.restBase+"/annotate/v1";async function Bn(t){let e=await fetch(t,{headers:{"Content-Type":"application/json"}});if(!e.ok)throw new Error("HTTP "+e.status);return e.json()}async function Fe(){let t=await Bn(at+"/annotations/?url="+gt);return Array.isArray(t)&&t.length>0?t:(t=await Bn(at+"/annotations/?url="+Nn),Array.isArray(t)?t:[])}async function Ue(){let t=await fetch(at+"/annotations/?scope=site",{headers:{"Content-Type":"application/json"}});if(!t.ok)throw Kt(t.status);let e=await t.json();return Array.isArray(e)?e:[]}function Kt(t){let e=new Error("HTTP "+t);return e.unsupported=t===404||t===405||t===410||t===501,e}async function $n(t){let e=await fetch(at+"/annotation/?url="+gt,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!e.ok)throw Kt(e.status);return e.json()}async function Vn(t){let e=await fetch(at+"/annotation/?url="+gt+"&id="+encodeURIComponent(t),{method:"DELETE"});if(!e.ok)throw Kt(e.status);return e.json()}async function Gt(t){let e=new FormData;e.append("file",t,t.name);let n=await fetch(at+"/upload/?url="+gt,{method:"POST",body:e});if(!n.ok)throw Kt(n.status);return n.json()}async function Xn(t){let e=await fetch(at+"/proxy/?url="+gt,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!e.ok)throw new Error("HTTP "+e.status);return e.json()}async function jn(t,e){try{await fetch(at+"/users/",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:t,email:e})})}catch{}}function si(){return window.crypto&&crypto.randomUUID?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,t=>{let e=Math.random()*16|0;return(t==="x"?e:e&3|8).toString(16)})}function Yn(t,e,n,o){let i=new Date().toISOString(),r={type:"TextualBody",purpose:n,value:t,creator:{id:e.email||e.name,name:e.name},created:i,modified:i};return o&&o.length&&(r.attachments=o),r}function li(t){let e=n=>Math.max(0,n).toFixed(4);if(t.frag){let{x:n,y:o,w:i,h:r}=t.frag;return`xywh=percent:${e(n)},${e(o)},${e(i)},${e(r)}`}return`xywh=percent:${e(t.relX)},${e(t.relY)},0,0`}function qn({text:t,creator:e,anchor:n,attachments:o,context:i,shape:r}){let l={kind:n.kind||"pin",fixed:n.fixed,viewport:{w:window.innerWidth,h:window.innerHeight},ua:navigator.userAgent};return i&&(l.context=i),r&&(l.shape=r),{"@context":"http://www.w3.org/ns/anno.jsonld",type:"Annotation",id:"#"+si(),body:[Yn(t,e,"commenting",o),{type:"TextualBody",purpose:"tagging",value:Le}],target:{source:window.location.href,selector:[{type:"CssSelector",value:n.selector},{type:"FragmentSelector",conformsTo:"http://www.w3.org/TR/media-frags/",value:li(n)},...n.text?[{type:"TextQuoteSelector",exact:n.text}]:[]]},meta:l}}function Kn(t,e,n,o){let i=t.body.slice(),r=i.findIndex(l=>l.purpose==="tagging"),s=Yn(e,n,"commenting",o);return r===-1?i.push(s):i.splice(r,0,s),{...t,body:eo(i)}}function Gn(t,e){let n=!1,o=t.body.map(i=>i.purpose==="tagging"&&!n?(n=!0,{...i,value:e,modified:new Date().toISOString()}):i);return n||o.push({type:"TextualBody",purpose:"tagging",value:e}),{...t,body:eo(o)}}function Jn(t,e){return{...t,meta:{...t.meta||{},screenshot:e}}}function st(t){let e=t.creator||{};return(e.id||e.name||"?")+"|"+(t.created||"")}function Zn(t,e,n){return{...t,body:t.body.map(o=>o.purpose==="commenting"&&st(o)===e?{...o,value:n,modified:new Date().toISOString()}:o)}}function Qn(t,e){return{...t,body:t.body.filter(n=>!(n.purpose==="commenting"&&st(n)===e))}}function to(t,e){return!e||!t.creator?!1:t.creator.id===e.email||!t.creator.id&&t.creator.name===e.name}function eo(t){return t.length&&t[0].purpose==="commenting"&&(t=t.slice(),t[0]={...t[0],modified:new Date().toISOString()}),t}function Zt(t){return(t.body||[]).filter(e=>e.purpose==="commenting")}function Q(t){let e=(t.body||[]).find(n=>n.purpose==="tagging");return e?e.value:Le}function no(t){let e=(t.body||[])[0];return e&&e.creator?e.creator:{name:"?"}}function Qt(t){let e=(t.body||[])[0]||{};return e.modified||e.created||0}function Jt(t){return((t.body||[])[0]||{}).created||0}function yt(t){let e=t.slice().sort((n,o)=>new Date(Jt(n))-new Date(Jt(o)));return e.forEach((n,o)=>{n.index=o+1}),e}function oo(t){return(t.body||[]).filter(e=>e.purpose==="commenting")}function ro(t){return(t.body||[]).find(e=>e.purpose==="tagging")||null}function ci(t,e,n,o){let i=new Map;for(let r of[...e,...n]){let s=st(r);if(o.has(t+"::"+s))continue;let l=i.get(s);(!l||new Date(r.modified||r.created||0)>new Date(l.modified||l.created||0))&&i.set(s,r)}return Array.from(i.values()).sort((r,s)=>new Date(r.created||0)-new Date(s.created||0))}function fi(t,e,n){let o=ro(t),i=ro(e);if(!o)return i;if(!i)return o;if(o.value===i.value)return i;let r=o.modified||o.created,s=i.modified||i.created;return r&&s?new Date(r)>new Date(s)?o:i:n?i:o}function ui(t,e,n,o){let i=ci(e.id,oo(t),oo(e),o),r=fi(t,e,n),s={...t.meta||{},...e.meta||{},screenshot:e.meta&&e.meta.screenshot||t.meta&&t.meta.screenshot||void 0};s.screenshot||delete s.screenshot;let l=e.number!=null?e.number:t.number;return{...e,number:l,meta:s,body:r?[...i,r]:i}}function io(t,e,n,o,i){let r=i||new Set,s=new Map;for(let l of t)!l||!l.id||o.has(l.id)||s.set(l.id,l);for(let l of e){let u=s.get(l.id);u?s.set(l.id,ui(u,l,n.has(l.id),r)):n.has(l.id)&&s.set(l.id,l)}return yt(Array.from(s.values()))}function ao(t,e){if(t.match(/^[a-z]+:\/\//i))return t;if(t.match(/^\/\//))return window.location.protocol+t;if(t.match(/^[a-z]+:/i))return t;let n=document.implementation.createHTMLDocument(),o=n.createElement("base"),i=n.createElement("a");return n.head.appendChild(o),n.body.appendChild(i),e&&(o.href=e),i.href=t,i.href}var so=(()=>{let t=0,e=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${e()}${t}`)})();function G(t){let e=[];for(let n=0,o=t.length;n<o;n++)e.push(t[n]);return e}var xt=null;function ee(t={}){return xt||(t.includeStyleProperties?(xt=t.includeStyleProperties,xt):(xt=G(window.getComputedStyle(document.documentElement)),xt))}function te(t,e){let o=(t.ownerDocument.defaultView||window).getComputedStyle(t).getPropertyValue(e);return o?parseFloat(o.replace("px","")):0}function di(t){let e=te(t,"border-left-width"),n=te(t,"border-right-width");return t.clientWidth+e+n}function pi(t){let e=te(t,"border-top-width"),n=te(t,"border-bottom-width");return t.clientHeight+e+n}function lo(t,e={}){let n=e.width||di(t),o=e.height||pi(t);return{width:n,height:o}}function Pt(t){return new Promise((e,n)=>{let o=new Image;o.onload=()=>{o.decode().then(()=>{requestAnimationFrame(()=>e(o))})},o.onerror=n,o.crossOrigin="anonymous",o.decoding="async",o.src=t})}async function hi(t){return Promise.resolve().then(()=>new XMLSerializer().serializeToString(t)).then(encodeURIComponent).then(e=>`data:image/svg+xml;charset=utf-8,${e}`)}async function co(t,e,n){let o="http://www.w3.org/2000/svg",i=document.createElementNS(o,"svg"),r=document.createElementNS(o,"foreignObject");return i.setAttribute("width",`${e}`),i.setAttribute("height",`${n}`),i.setAttribute("viewBox",`0 0 ${e} ${n}`),r.setAttribute("width","100%"),r.setAttribute("height","100%"),r.setAttribute("x","0"),r.setAttribute("y","0"),r.setAttribute("externalResourcesRequired","true"),i.appendChild(r),r.appendChild(t),hi(i)}var j=(t,e)=>{if(t instanceof e)return!0;let n=Object.getPrototypeOf(t);return n===null?!1:n.constructor.name===e.name||j(n,e)};function mi(t){let e=t.getPropertyValue("content");return`${t.cssText} content: '${e.replace(/'|"/g,"")}';`}function gi(t,e){return ee(e).map(n=>{let o=t.getPropertyValue(n),i=t.getPropertyPriority(n);return`${n}: ${o}${i?" !important":""};`}).join(" ")}function yi(t,e,n,o){let i=`.${t}:${e}`,r=n.cssText?mi(n):gi(n,o);return document.createTextNode(`${i}{${r}}`)}function fo(t,e,n,o){let i=window.getComputedStyle(t,n),r=i.getPropertyValue("content");if(r===""||r==="none")return;let s=so();try{e.className=`${e.className} ${s}`}catch{return}let l=document.createElement("style");l.appendChild(yi(s,n,i,o)),e.appendChild(l)}function uo(t,e,n){fo(t,e,":before",n),fo(t,e,":after",n)}var po="application/font-woff",ho="image/jpeg",xi={woff:po,woff2:po,ttf:"application/font-truetype",eot:"application/vnd.ms-fontobject",png:"image/png",jpg:ho,jpeg:ho,gif:"image/gif",tiff:"image/tiff",svg:"image/svg+xml",webp:"image/webp"};function wi(t){let e=/\.([^./]*?)$/g.exec(t);return e?e[1]:""}function wt(t){let e=wi(t).toLowerCase();return xi[e]||""}function _i(t){return t.split(/,/)[1]}function Dt(t){return t.search(/^(data:)/)!==-1}function Ne(t,e){return`data:${e};base64,${t}`}async function ze(t,e,n){let o=await fetch(t,e);if(o.status===404)throw new Error(`Resource "${o.url}" not found`);let i=await o.blob();return new Promise((r,s)=>{let l=new FileReader;l.onerror=s,l.onloadend=()=>{try{r(n({res:o,result:l.result}))}catch(u){s(u)}},l.readAsDataURL(i)})}var He={};function bi(t,e,n){let o=t.replace(/\?.*/,"");return n&&(o=t),/ttf|otf|eot|woff2?/i.test(o)&&(o=o.replace(/.*\//,"")),e?`[${e}]${o}`:o}async function _t(t,e,n){let o=bi(t,e,n.includeQueryParams);if(He[o]!=null)return He[o];n.cacheBust&&(t+=(/\?/.test(t)?"&":"?")+new Date().getTime());let i;try{let r=await ze(t,n.fetchRequestInit,({res:s,result:l})=>(e||(e=s.headers.get("Content-Type")||""),_i(l)));i=Ne(r,e)}catch(r){i=n.imagePlaceholder||"";let s=`Failed to fetch resource: ${t}`;r&&(s=typeof r=="string"?r:r.message),s&&console.warn(s)}return He[o]=i,i}async function vi(t){let e=t.toDataURL();return e==="data:,"?t.cloneNode(!1):Pt(e)}async function ki(t,e){if(t.currentSrc){let r=document.createElement("canvas"),s=r.getContext("2d");r.width=t.clientWidth,r.height=t.clientHeight,s==null||s.drawImage(t,0,0,r.width,r.height);let l=r.toDataURL();return Pt(l)}let n=t.poster,o=wt(n),i=await _t(n,o,e);return Pt(i)}async function Si(t,e){var n;try{if(!((n=t==null?void 0:t.contentDocument)===null||n===void 0)&&n.body)return await Lt(t.contentDocument.body,e,!0)}catch{}return t.cloneNode(!1)}async function Ci(t,e){return j(t,HTMLCanvasElement)?vi(t):j(t,HTMLVideoElement)?ki(t,e):j(t,HTMLIFrameElement)?Si(t,e):t.cloneNode(mo(t))}var Ei=t=>t.tagName!=null&&t.tagName.toUpperCase()==="SLOT",mo=t=>t.tagName!=null&&t.tagName.toUpperCase()==="SVG";async function Ti(t,e,n){var o,i;if(mo(e))return e;let r=[];return Ei(t)&&t.assignedNodes?r=G(t.assignedNodes()):j(t,HTMLIFrameElement)&&(!((o=t.contentDocument)===null||o===void 0)&&o.body)?r=G(t.contentDocument.body.childNodes):r=G(((i=t.shadowRoot)!==null&&i!==void 0?i:t).childNodes),r.length===0||j(t,HTMLVideoElement)||await r.reduce((s,l)=>s.then(()=>Lt(l,n)).then(u=>{u&&e.appendChild(u)}),Promise.resolve()),e}function Ii(t,e,n){let o=e.style;if(!o)return;let i=window.getComputedStyle(t);i.cssText?(o.cssText=i.cssText,o.transformOrigin=i.transformOrigin):ee(n).forEach(r=>{let s=i.getPropertyValue(r);j(t,HTMLIFrameElement)&&r==="display"&&s==="inline"&&(s="block"),r==="d"&&e.getAttribute("d")&&(s=`path(${e.getAttribute("d")})`),o.setProperty(r,s,i.getPropertyPriority(r))})}function Ai(t,e){j(t,HTMLTextAreaElement)&&(e.innerHTML=t.value),j(t,HTMLInputElement)&&e.setAttribute("value",t.value)}function Mi(t,e){if(j(t,HTMLSelectElement)){let n=e,o=Array.from(n.children).find(i=>t.value===i.getAttribute("value"));o&&o.setAttribute("selected","")}}function Ri(t,e,n){return j(e,Element)&&(Ii(t,e,n),uo(t,e,n),Ai(t,e),Mi(t,e)),e}async function Pi(t,e){let n=t.querySelectorAll?t.querySelectorAll("use"):[];if(n.length===0)return t;let o={};for(let r=0;r<n.length;r++){let l=n[r].getAttribute("xlink:href");if(l){let u=t.querySelector(l),c=document.querySelector(l);!u&&c&&!o[l]&&(o[l]=await Lt(c,e,!0))}}let i=Object.values(o);if(i.length){let r="http://www.w3.org/1999/xhtml",s=document.createElementNS(r,"svg");s.setAttribute("xmlns",r),s.style.position="absolute",s.style.width="0",s.style.height="0",s.style.overflow="hidden",s.style.display="none";let l=document.createElementNS(r,"defs");s.appendChild(l);for(let u=0;u<i.length;u++)l.appendChild(i[u]);t.appendChild(s)}return t}async function Lt(t,e,n){return!n&&e.filter&&!e.filter(t)?null:Promise.resolve(t).then(o=>Ci(o,e)).then(o=>Ti(t,o,e)).then(o=>Ri(t,o,e)).then(o=>Pi(o,e))}var go=/url\((['"]?)([^'"]+?)\1\)/g,Di=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,Li=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function Oi(t){let e=t.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${e})(['"]?\\))`,"g")}function Fi(t){let e=[];return t.replace(go,(n,o,i)=>(e.push(i),n)),e.filter(n=>!Dt(n))}async function Ui(t,e,n,o,i){try{let r=n?ao(e,n):e,s=wt(e),l;if(i){let u=await i(r);l=Ne(u,s)}else l=await _t(r,s,o);return t.replace(Oi(e),`$1${l}$3`)}catch{}return t}function Hi(t,{preferredFontFormat:e}){return e?t.replace(Li,n=>{for(;;){let[o,,i]=Di.exec(n)||[];if(!i)return"";if(i===e)return`src: ${o};`}}):t}function We(t){return t.search(go)!==-1}async function ne(t,e,n){if(!We(t))return t;let o=Hi(t,n);return Fi(o).reduce((r,s)=>r.then(l=>Ui(l,s,e,n)),Promise.resolve(o))}async function bt(t,e,n){var o;let i=(o=e.style)===null||o===void 0?void 0:o.getPropertyValue(t);if(i){let r=await ne(i,null,n);return e.style.setProperty(t,r,e.style.getPropertyPriority(t)),!0}return!1}async function Ni(t,e){await bt("background",t,e)||await bt("background-image",t,e),await bt("mask",t,e)||await bt("-webkit-mask",t,e)||await bt("mask-image",t,e)||await bt("-webkit-mask-image",t,e)}async function zi(t,e){let n=j(t,HTMLImageElement);if(!(n&&!Dt(t.src))&&!(j(t,SVGImageElement)&&!Dt(t.href.baseVal)))return;let o=n?t.src:t.href.baseVal,i=await _t(o,wt(o),e);await new Promise((r,s)=>{t.onload=r,t.onerror=e.onImageErrorHandler?(...u)=>{try{r(e.onImageErrorHandler(...u))}catch(c){s(c)}}:s;let l=t;l.decode&&(l.decode=r),l.loading==="lazy"&&(l.loading="eager"),n?(t.srcset="",t.src=i):t.href.baseVal=i})}async function Wi(t,e){let o=G(t.childNodes).map(i=>Be(i,e));await Promise.all(o).then(()=>t)}async function Be(t,e){j(t,Element)&&(await Ni(t,e),await zi(t,e),await Wi(t,e))}function yo(t,e){let{style:n}=t;e.backgroundColor&&(n.backgroundColor=e.backgroundColor),e.width&&(n.width=`${e.width}px`),e.height&&(n.height=`${e.height}px`);let o=e.style;return o!=null&&Object.keys(o).forEach(i=>{n[i]=o[i]}),t}var xo={};async function wo(t){let e=xo[t];if(e!=null)return e;let o=await(await fetch(t)).text();return e={url:t,cssText:o},xo[t]=e,e}async function _o(t,e){let n=t.cssText,o=/url\(["']?([^"')]+)["']?\)/g,r=(n.match(/url\([^)]+\)/g)||[]).map(async s=>{let l=s.replace(o,"$1");return l.startsWith("https://")||(l=new URL(l,t.url).href),ze(l,e.fetchRequestInit,({result:u})=>(n=n.replace(s,`url(${u})`),[s,u]))});return Promise.all(r).then(()=>n)}function bo(t){if(t==null)return[];let e=[],n=/(\/\*[\s\S]*?\*\/)/gi,o=t.replace(n,""),i=new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})","gi");for(;;){let u=i.exec(o);if(u===null)break;e.push(u[0])}o=o.replace(i,"");let r=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,s="((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})",l=new RegExp(s,"gi");for(;;){let u=r.exec(o);if(u===null){if(u=l.exec(o),u===null)break;r.lastIndex=l.lastIndex}else l.lastIndex=r.lastIndex;e.push(u[0])}return e}async function Bi(t,e){let n=[],o=[];return t.forEach(i=>{if("cssRules"in i)try{G(i.cssRules||[]).forEach((r,s)=>{if(r.type===CSSRule.IMPORT_RULE){let l=s+1,u=r.href,c=wo(u).then(d=>_o(d,e)).then(d=>bo(d).forEach(f=>{try{i.insertRule(f,f.startsWith("@import")?l+=1:i.cssRules.length)}catch(m){console.error("Error inserting rule from remote css",{rule:f,error:m})}})).catch(d=>{console.error("Error loading remote css",d.toString())});o.push(c)}})}catch(r){let s=t.find(l=>l.href==null)||document.styleSheets[0];i.href!=null&&o.push(wo(i.href).then(l=>_o(l,e)).then(l=>bo(l).forEach(u=>{s.insertRule(u,s.cssRules.length)})).catch(l=>{console.error("Error loading remote stylesheet",l)})),console.error("Error inlining remote css file",r)}}),Promise.all(o).then(()=>(t.forEach(i=>{if("cssRules"in i)try{G(i.cssRules||[]).forEach(r=>{n.push(r)})}catch(r){console.error(`Error while reading CSS rules from ${i.href}`,r)}}),n))}function $i(t){return t.filter(e=>e.type===CSSRule.FONT_FACE_RULE).filter(e=>We(e.style.getPropertyValue("src")))}async function Vi(t,e){if(t.ownerDocument==null)throw new Error("Provided element is not within a Document");let n=G(t.ownerDocument.styleSheets),o=await Bi(n,e);return $i(o)}function vo(t){return t.trim().replace(/["']/g,"")}function Xi(t){let e=new Set;function n(o){(o.style.fontFamily||getComputedStyle(o).fontFamily).split(",").forEach(r=>{e.add(vo(r))}),Array.from(o.children).forEach(r=>{r instanceof HTMLElement&&n(r)})}return n(t),e}async function ko(t,e){let n=await Vi(t,e),o=Xi(t);return(await Promise.all(n.filter(r=>o.has(vo(r.style.fontFamily))).map(r=>{let s=r.parentStyleSheet?r.parentStyleSheet.href:null;return ne(r.cssText,s,e)}))).join(`
`)}async function So(t,e){let n=e.fontEmbedCSS!=null?e.fontEmbedCSS:e.skipFonts?null:await ko(t,e);if(n){let o=document.createElement("style"),i=document.createTextNode(n);o.appendChild(i),t.firstChild?t.insertBefore(o,t.firstChild):t.appendChild(o)}}async function Co(t,e={}){let{width:n,height:o}=lo(t,e),i=await Lt(t,e,!0);return await So(i,e),await Be(i,e),yo(i,e),await co(i,n,o)}var $e="data:image/svg+xml;charset=utf-8,",Ot="http://www.w3.org/1999/xhtml",ji=3,Yi=new Set(["HEAD","SCRIPT","STYLE","LINK"]),qi=new Set(["IMG","IFRAME","VIDEO","CANVAS","SVG","OBJECT","EMBED","INPUT","TEXTAREA","SELECT"]),Eo=/url\(\s*(["']?)([^"')]+)\1\s*\)/g;async function Xe(t,e,n,{exclude:o,depth:i=0}={}){let r=t.defaultView,{body:s,documentElement:l}=t;if(!r||!s)throw new Error("The annotated page is unavailable.");let u=g=>{if(g.ownerDocument!==t)return!1;if(g.nodeType!==Node.ELEMENT_NODE)return!0;let k=g;return!(Yi.has(k.tagName)||k.tagName==="SOURCE"&&k.parentElement&&k.parentElement.tagName==="PICTURE"||o&&o(k))},c=Ki(l,u),d=await Promise.all(c.map(g=>i<ji?Zi(g,e,n,{exclude:o,depth:i+1}):null)),m=[s,l].map(g=>r.getComputedStyle(g).backgroundColor).find(oa)||(i?void 0:"#ffffff"),p=await Co(l,{width:e.width,height:e.height,backgroundColor:m,filter:u,fontEmbedCSS:i?await ta(t):void 0,style:{overflow:"visible"}}),_=Ji(p,{viewport:{left:r.scrollX-e.left,top:r.scrollY-e.top,width:l.clientWidth,height:l.clientHeight},scroll:{left:r.scrollX,top:r.scrollY},bodyOverflowLifted:r.getComputedStyle(l).overflow==="visible",live:l,keep:u,frames:c,pictures:d});return Qi(_,e,n,m)}function Ki(t,e){let n=[],o=(i,r)=>{if(!r&&!e(i)||i.nodeType!==Node.ELEMENT_NODE)return;let s=i,l=s.tagName.toUpperCase();if(l==="IFRAME"){let u=!1;try{u=!!(s.contentDocument&&s.contentDocument.body)}catch{u=!1}u&&n.push(s);return}if(!(l==="SVG"||l==="VIDEO"))for(let u of Io(s))o(u,!1)};return o(t,!0),n}function Io(t){return Array.from(t.tagName.toUpperCase()==="SLOT"&&"assignedNodes"in t?t.assignedNodes():(t.shadowRoot||t).childNodes)}function Ao(t,e,n){if(qi.has(t.tagName.toUpperCase()))return;let o=t.computedStyleMap?t.computedStyleMap():null;o&&String(o.get("height"))==="auto"&&Ve(e,"height: auto; block-size: auto;");let i=Io(t).filter(s=>s.nodeType===Node.ELEMENT_NODE&&n(s)),r=Array.from(e.children).filter(s=>!(s.namespaceURI===Ot&&s.localName==="style"));i.length===r.length&&i.forEach((s,l)=>Ao(s,r[l],n))}function Ve(t,e){t.setAttribute("style",(t.getAttribute("style")||"")+"; "+e)}function Gi(t){let e=t.ownerDocument.defaultView;if(!e||!t.offsetWidth||!t.offsetHeight)return null;let n=e.getComputedStyle(t),o=u=>parseFloat(n.getPropertyValue("padding-"+u))||0,i=t.clientWidth-o("left")-o("right"),r=t.clientHeight-o("top")-o("bottom");if(i<=0||r<=0)return null;let s=t.getBoundingClientRect(),l=s.width/t.offsetWidth;return{width:i,height:r,scale:l,box:{left:s.left+e.scrollX+(t.clientLeft+o("left"))*l,top:s.top+e.scrollY+(t.clientTop+o("top"))*l,width:i*l,height:r*l}}}function Ji(t,{viewport:e,scroll:n,bodyOverflowLifted:o,live:i,keep:r,frames:s,pictures:l}){let u=t.startsWith($e)?new DOMParser().parseFromString(decodeURIComponent(t.slice($e.length)),"image/svg+xml"):null,c=u?u.getElementsByTagNameNS(Ot,"html")[0]:null;if(!u||!c||u.getElementsByTagName("parsererror").length)throw new Error("The annotation screenshot could not be drawn.");Ao(i,c,r);let[d,...f]=Array.from(u.getElementsByTagNameNS(Ot,"body"));d&&o&&Ve(d,"overflow: visible;"),f.length===s.length?f.forEach((k,w)=>{let T=l[w];if(!T)return;let b=u.createElementNS(Ot,"img");b.setAttribute("src",T),b.setAttribute("style",k.getAttribute("style")||"");let S=s[w],R=S.ownerDocument.defaultView;R&&R.getComputedStyle(S).display==="inline"&&Ve(b,"display: inline;"),k.replaceWith(b)}):console.warn("[faaaster-annotate] frames could not be placed in the capture");let m=k=>{let w=u.createElementNS(Ot,"div");return w.setAttribute("style",k),w},p="width: "+e.width+"px; height: "+e.height+"px;",_=m(p+" display: flow-root; position: relative; left: "+-n.left+"px; top: "+-n.top+"px;"),g=m(p+" transform: translate("+e.left+"px, "+e.top+"px);");return c.replaceWith(g),_.append(c),g.append(_),$e+encodeURIComponent(new XMLSerializer().serializeToString(u))}async function Zi(t,e,n,o){let i=null;try{i=t.contentDocument}catch{i=null}let r=Gi(t);if(!i||!i.defaultView||!r||!ra(r.box,e))return null;try{let{scrollX:s,scrollY:l}=i.defaultView;return(await Xe(i,{left:s,top:l,width:r.width,height:r.height},n*r.scale,o)).toDataURL("image/png")}catch(s){return console.warn("[faaaster-annotate] a frame could not be drawn in the capture",s),null}}async function Qi(t,e,n,o){let i=new Image;i.decoding="async",i.src=t,await i.decode(),await new Promise(l=>requestAnimationFrame(l));let r=document.createElement("canvas");r.width=Math.max(1,Math.round(e.width*n)),r.height=Math.max(1,Math.round(e.height*n));let s=r.getContext("2d");if(!s)throw new Error("The annotation screenshot is unavailable.");return o&&(s.fillStyle=o,s.fillRect(0,0,r.width,r.height)),s.drawImage(i,0,0,r.width,r.height),r}async function ta(t){let e=new Set;t.fonts.forEach(r=>{r.status==="loaded"&&e.add(To(r.family))});let n=[],o=r=>{for(let s of Array.from(r||[])){let l=s.constructor.name;l==="CSSFontFaceRule"?e.has(To(s.style.getPropertyValue("font-family")))&&n.push(s):l==="CSSImportRule"?o(s.styleSheet&&s.styleSheet.cssRules):"cssRules"in s&&o(s.cssRules)}};for(let r of Array.from(t.styleSheets))try{o(r.cssRules)}catch{}return(await Promise.all(n.map(r=>ea(r.cssText,r.parentStyleSheet&&r.parentStyleSheet.href||t.baseURI)))).join(`
`)}async function ea(t,e){let n=Array.from(t.matchAll(Eo),i=>i[2]).filter(i=>!i.startsWith("data:")),o=new Map(await Promise.all(n.map(async i=>{try{return[i,await na(new URL(i,e).href)]}catch(r){return console.warn("[faaaster-annotate] a font could not be loaded",i,r),[i,null]}})));return t.replace(Eo,(i,r,s)=>{let l=o.get(s);return l?'url("'+l+'")':i})}async function na(t){let e=await fetch(t);if(!e.ok)throw new Error(e.status+" "+e.statusText);let n=await e.blob();return new Promise((o,i)=>{let r=new FileReader;r.onload=()=>o(r.result),r.onerror=()=>i(r.error),r.readAsDataURL(n)})}function To(t){return t.replace(/["']/g,"").trim().toLowerCase()}function oa(t){return!!t&&t!=="transparent"&&!/,\s*0\)$/.test(t)}function ra(t,e){return t.left<e.left+e.width&&e.left<t.left+t.width&&t.top<e.top+e.height&&e.top<t.top+t.height}var Mo=(t,e)=>({x:(t.x+e.x)/2,y:(t.y+e.y)/2}),vt=t=>Math.round(t.x*100)/100+" "+Math.round(t.y*100)/100;function kt(t){if(!t.length)return"";if(t.length===1)return"M"+vt(t[0])+"l0.01 0";if(t.length===2)return"M"+vt(t[0])+"L"+vt(t[1]);let e=t[0],n=t[t.length-1],o=e.x===n.x&&e.y===n.y,i=t.length-(o?1:0),r="M"+vt(o?Mo(t[i-1],e):e);for(let s=o?0:1;s<i;s++){let l=o||s<i-1?Mo(t[s],t[(s+1)%i]):n;r+="Q"+vt(t[s])+" "+vt(l)}return r+(o?"Z":"")}function ia(t,e){let n=[0];for(let r=1;r<t.length;r++)n.push(n[r-1]+Math.hypot(t[r].x-t[r-1].x,t[r].y-t[r-1].y));let o=n[n.length-1];if(!o)return[];let i=1;return Array.from({length:e},(r,s)=>{let l=o*s/(e-1);for(;i<n.length-1&&n[i]<l;)i++;let u=t[i-1],c=t[i],d=(l-n[i-1])/(n[i]-n[i-1]||1);return{x:u.x+(c.x-u.x)*d,y:u.y+(c.y-u.y)*d}})}function Ro(t){if(t.length<12)return null;let e=ia(t,65);if(!e.length)return null;let n=e.slice(0,-1).reduce((I,v)=>({x:I.x+v.x/64,y:I.y+v.y/64}),{x:0,y:0}),o=0,i=0,r=0;for(let I of e){let v=I.x-n.x,H=I.y-n.y;o+=v*v,i+=H*H,r+=v*H}let s=Math.atan2(2*r,o-i)/2,l=Math.cos(s),u=Math.sin(s),c=e.map(I=>({x:(I.x-n.x)*l+(I.y-n.y)*u,y:-(I.x-n.x)*u+(I.y-n.y)*l})),d=Math.min(...c.map(I=>I.x)),f=Math.max(...c.map(I=>I.x)),m=Math.min(...c.map(I=>I.y)),p=Math.max(...c.map(I=>I.y)),_=(f-d)/2,g=(p-m)/2;if(Math.min(_,g)<10||Math.max(_,g)/Math.min(_,g)>8)return null;let k=t[0],w=t[t.length-1];if(Math.hypot(k.x-w.x,k.y-w.y)>Math.min(_,g)*.75)return null;let T=(d+f)/2,b=(m+p)/2,S=0,R=0,O=0,L;for(let I of c){let v=(I.x-T)/_,H=(I.y-b)/g,q=Math.abs(Math.hypot(v,H)-1);if(q>.27)return null;S+=q*q/c.length;let X=Math.atan2(H,v);if(L!==void 0){let Y=Math.atan2(Math.sin(X-L),Math.cos(X-L));R+=Y,O+=Math.abs(Y)}L=X}if(S>.0121||Math.abs(R)<5.4||Math.abs(R)>7.1||O>Math.abs(R)*1.15)return null;Math.max(_,g)/Math.min(_,g)<1.12&&(_=g=(_+g)/2);let W=Math.atan2((c[0].y-b)/g,(c[0].x-T)/_),E=Array.from({length:64},(I,v)=>{let H=W+Math.sign(R)*(v/64)*Math.PI*2,q=T+Math.cos(H)*_,X=b+Math.sin(H)*g;return{x:n.x+q*l-X*u,y:n.y+q*u+X*l}});return E.push({...E[0]}),E}function aa(t,e,n){let o=n.x-e.x,i=n.y-e.y,r=o*o+i*i;if(!r)return Math.hypot(t.x-e.x,t.y-e.y);let s=Math.max(0,Math.min(1,((t.x-e.x)*o+(t.y-e.y)*i)/r));return Math.hypot(t.x-(e.x+s*o),t.y-(e.y+s*i))}function je(t,e=1){if(t.length<3)return t.slice();let n=new Uint8Array(t.length);n[0]=n[t.length-1]=1;let o=[[0,t.length-1]];for(;o.length;){let[i,r]=o.pop(),s=-1,l=e;for(let u=i+1;u<r;u++){let c=aa(t[u],t[i],t[r]);c>l&&(l=c,s=u)}s!==-1&&(n[s]=1,o.push([i,s],[s,r]))}return t.filter((i,r)=>n[r])}function Po(t,e=0,n=0){return t.map(o=>Math.round(o.x-e)+","+Math.round(o.y-n)).join(" ")}function Do(t){if(typeof t!="string")return[];let e=[];for(let n of t.trim().split(/\s+/)){let[o,i]=n.split(",").map(Number);Number.isFinite(o)&&Number.isFinite(i)&&e.push({x:o,y:i})}return e}function Lo(t){let e=1/0,n=1/0,o=-1/0,i=-1/0;for(let r of t)for(let s of r)s.x<e&&(e=s.x),s.y<n&&(n=s.y),s.x>o&&(o=s.x),s.y>i&&(i=s.y);return e===1/0?null:{left:e,top:n,width:o-e,height:i-n}}var sa="faaaster-annotate-root",la=800,ca=1200,Oo=.7,fa=15e3;function ua(t,e){return Promise.race([t,new Promise((n,o)=>setTimeout(()=>o(new Error("capture timeout")),e))])}function Fo(t){return new Promise((e,n)=>{t.toBlob(o=>{if(o&&o.type==="image/webp")return e(o);t.toBlob(i=>i?e(i):n(new Error("encode failed")),"image/jpeg",Oo)},"image/webp",Oo)})}function da(t,e,n){let o=Math.max(9,t.canvas.width*.014);t.save(),t.beginPath(),t.arc(e,n,o+2,0,Math.PI*2),t.fillStyle="rgba(0, 0, 0, 0.28)",t.fill(),t.beginPath(),t.arc(e,n,o,0,Math.PI*2),t.fillStyle="#ffffff",t.fill(),t.beginPath(),t.arc(e,n,o-Math.max(2,o*.3),0,Math.PI*2),t.fillStyle="#f43f5e",t.fill(),t.restore()}function pa(t,e,n,o){t.save(),t.scale(n,n),t.translate(-e.left,-e.top),t.strokeStyle=o.color,t.lineWidth=o.width,t.lineCap="round",t.lineJoin="round";for(let i of o.strokes)t.stroke(new Path2D(kt(i)));t.restore()}function Uo(t,e){return ua(Xe(document,t,e,{exclude:n=>n.id===sa||n.id==="wpadminbar"}),fa)}async function Ho(t){let e=document.documentElement;if(t.kind==="region"||t.kind==="drawing"){let c=t.area,d=Math.min(2,Math.max(1,window.devicePixelRatio||1)),f=Math.min(d,ca/Math.max(c.width,c.height,1)),m=await Uo(c,f);return t.kind==="drawing"&&t.drawing&&pa(m.getContext("2d"),c,f,t.drawing),{blob:await Fo(m),width:m.width,height:m.height}}let n=e.clientWidth||window.innerWidth,o=e.clientHeight||window.innerHeight,i={left:window.scrollX,top:window.scrollY,width:n,height:o},r=Math.min(1,la/n),s=null;if(t.el&&t.el.getBoundingClientRect){let c=t.el.getBoundingClientRect();(c.width||c.height)&&(s={x:c.left+c.width*(t.relX==null?.5:t.relX),y:c.top+c.height*(t.relY==null?.5:t.relY)})}let l=await Uo(i,r);return s&&da(l.getContext("2d"),s.x*r,s.y*r),{blob:await Fo(l),width:l.width,height:l.height}}var Ye="faaaster-annotate-root";function Wo(t){return window.CSS&&CSS.escape?CSS.escape(t):t.replace(/([^a-zA-Z0-9_-])/g,"\\$1")}function ha(t){try{return document.querySelectorAll("#"+Wo(t)).length===1}catch{return!1}}function ma(t){return!(!t||t.length>64||/\d{4,}/.test(t)||/^(ember|react|radix|aria)-/.test(t))}function ga(t){let e=t.tagName.toLowerCase(),n=t.parentElement;if(!n)return e;let o=Array.from(n.children).filter(i=>i.tagName===t.tagName);return o.length===1?e:`${e}:nth-of-type(${o.indexOf(t)+1})`}function ie(t){let e=[],n=t;for(;n&&n.nodeType===Node.ELEMENT_NODE&&n!==document.documentElement;){if(n.id&&ma(n.id)&&ha(n.id))return e.unshift("#"+Wo(n.id)),e.join(" > ");if(n===document.body)return e.unshift("body"),e.join(" > ");e.unshift(ga(n)),n=n.parentElement}return e.unshift("html"),e.join(" > ")}function re(t){let e=t;for(;e&&e.nodeType===Node.ELEMENT_NODE;){let n=window.getComputedStyle(e).position;if(n==="fixed"||n==="sticky")return!0;e=e.parentElement}return!1}function Bo(t){return((t.innerText||t.textContent||"").trim()||t.getAttribute("aria-label")||t.getAttribute("alt")||t.getAttribute("title")||"").replace(/\s+/g," ").trim().slice(0,80)}function $o(t,e,n){let o=t.getBoundingClientRect();return{kind:"pin",selector:ie(t),relX:o.width?(e-o.left)/o.width:.5,relY:o.height?(n-o.top)/o.height:.5,fixed:re(t),text:Bo(t)}}function dt(t,e){let n=document.elementsFromPoint(t,e);for(let o of n)if(!(o.id===Ye||o.closest("#"+Ye))&&o!==document.documentElement)return o;return null}function No(t,e){return t.left<=e.left+1&&t.top<=e.top+1&&t.right>=e.left+e.width-1&&t.bottom>=e.top+e.height-1}function ya(t,e){let n=(s,l)=>s>=0&&l>=0&&s<window.innerWidth&&l<window.innerHeight,o=t.left+t.width/2,i=t.top+t.height/2,r=n(o,i)?dt(o,i):null;for(!r&&e&&n(e.x,e.y)&&(r=dt(e.x,e.y));r&&r!==document.documentElement;){if(No(r.getBoundingClientRect(),t))return r;r=r.parentElement}return document.body&&No(document.body.getBoundingClientRect(),t)?document.body:document.documentElement}var oe=t=>Math.max(0,Math.min(1,t));function qe(t,e,n){let o=ya(t,n),i=o.getBoundingClientRect(),r={x:i.width?oe((t.left-i.left)/i.width):0,y:i.height?oe((t.top-i.top)/i.height):0,w:i.width?oe(t.width/i.width):1,h:i.height?oe(t.height/i.height):1},s=o===document.body||o===document.documentElement;return{kind:e,el:o,selector:ie(o),frag:r,fixed:re(o),text:s?"":Bo(o)}}function zo(t){let e=/percent:([\d.]+),([\d.]+)(?:,([\d.]+),([\d.]+))?/.exec(t||"");return e?{relX:parseFloat(e[1]),relY:parseFloat(e[2]),relW:e[3]?parseFloat(e[3]):0,relH:e[4]?parseFloat(e[4]):0}:null}function lt(t){let e=t&&t.meta&&t.meta.kind;return e==="region"||e==="drawing"?e:"pin"}function xa(t){let n=(t.target||{}).selector;return n?Array.isArray(n)?n:[n]:[]}function wa(t){let e=(t||"").replace(/\s+/g," ").trim();if(!e)return null;let o=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(i){return i.parentElement&&i.parentElement.closest("#"+Ye)?NodeFilter.FILTER_REJECT:(i.textContent||"").replace(/\s+/g," ").includes(e)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}).nextNode();return o?o.parentElement:null}function Ke(t){let e=xa(t),n=e.find(r=>r.type==="CssSelector"),o=e.find(r=>r.type==="FragmentSelector");if(n&&o){let r=zo(o.value),s=null;try{s=document.querySelector(n.value)}catch{s=null}if(s&&r)return{el:s,...r,fixed:re(s),legacy:!1}}let i=e.find(r=>r.type==="TextQuoteSelector");if(i&&i.exact){let r=wa(i.exact.trim());if(r){let s=o?zo(o.value):null;return{el:r,relX:s?s.relX:.5,relY:s?s.relY:.5,relW:s?s.relW:0,relH:s?s.relH:0,fixed:re(r),legacy:!0}}}return null}function Ge(t){if(!t.relW&&!t.relH)return null;let e=t.el.getBoundingClientRect();return!e.width&&!e.height?null:{left:e.left+e.width*t.relX,top:e.top+e.height*t.relY,width:e.width*t.relW,height:e.height*t.relH}}function Je(t){let e=t.el.getBoundingClientRect();if(!e.width&&!e.height)return null;let n=Ge(t);return n?{x:n.left+n.width,y:n.top,box:n}:{x:e.left+e.width*t.relX,y:e.top+e.height*t.relY}}var _a="faaaster-annotate-root",ae=200,ba=80,va=6,ka=4e3,Sa=["color","background-color","font-size","font-weight","font-family","line-height","padding","margin","border","display","width","height"],pt=t=>String(t||"").replace(/\s+/g," ").trim();function se(t,e){let n=pt(t);if(n.length<=e)return n;let o=n.slice(0,e),i=o.lastIndexOf(" ");return(i>e*.6?o.slice(0,i):o)+"\u2026"}var ct=t=>Math.round(t);function Vo(t){return{x:ct(t.left+window.scrollX),y:ct(t.top+window.scrollY),w:ct(t.width),h:ct(t.height)}}function Ft(t){let e={};for(let[n,o]of Object.entries(t))o==null||o===""||Array.isArray(o)&&!o.length||typeof o=="object"&&!Array.isArray(o)&&!Object.keys(o).length||(e[n]=o);return e}function Xo(t){let e={tag:t.tagName.toLowerCase()};t.id&&t.id.length<=80&&(e.id=t.id),e.classes=Array.from(t.classList).filter(i=>i.length<=80).slice(0,10);let n=window.getComputedStyle(t),o={};for(let i of Sa){let r=n.getPropertyValue(i).trim();r&&r.length<=300&&(o[i]=r)}return e.styles=o,e}function Qe(t){return pt(t.innerText||t.textContent)||pt(t.getAttribute("aria-label"))||pt(t.getAttribute("alt"))||pt(t.getAttribute("title"))}function Ca(t,e){return t.width>0&&t.height>0&&t.left<e.left+e.width&&e.left<t.right&&t.top<e.top+e.height&&e.top<t.bottom}function jo(t,e){let n=document.createTreeWalker(e||document.body,NodeFilter.SHOW_TEXT,{acceptNode(l){let u=l.parentElement;return!u||/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(u.tagName)||u.closest("#"+_a)?NodeFilter.FILTER_REJECT:pt(l.textContent)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}),o=document.createRange(),i="",r=0,s;for(;(s=n.nextNode())&&r++<ka&&(o.selectNodeContents(s),!(!!Array.from(o.getClientRects()).some(u=>Ca(u,t))&&(i+=(i?" ":"")+pt(s.textContent),i.length>ae))););return o.detach(),se(i,ae)}function Ea(t,e,n){if(t===document.body||t===document.documentElement)return jo({left:e-160,top:n-60,width:320,height:120});let o=t;for(let i=0;o&&i<4&&o!==document.body;i++){let r=Qe(o);if(r.length>=20||i===3&&r)return se(r,ae);o=o.parentElement}return se(Qe(t),ae)}function Ze(t,e){return e.left>=t.left-4&&e.top>=t.top-4&&e.right<=t.left+t.width+4&&e.bottom<=t.top+t.height+4}function Ta(t){let e=new Set;for(let r of[.2,.5,.8])for(let s of[.2,.5,.8]){let l=t.left+t.width*r,u=t.top+t.height*s;if(l<0||u<0||l>=window.innerWidth||u>=window.innerHeight)continue;let c=dt(l,u);if(!(!c||c===document.body)){if(Ze(t,c.getBoundingClientRect())){let d=c.parentElement;for(;d&&d!==document.body&&Ze(t,d.getBoundingClientRect());)c=d,d=d.parentElement}e.add(c)}}let n=Array.from(e),o=r=>Ze(t,r.getBoundingClientRect()),i=n.filter(r=>{let s=n.filter(l=>l!==r);return!o(r)&&s.some(l=>r.contains(l))?!1:!s.some(l=>l.contains(r)&&o(l))});return i.sort((r,s)=>r.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1),i.slice(0,va).map(r=>Ft({selector:ie(r),tag:r.tagName.toLowerCase(),classes:Array.from(r.classList).filter(s=>s.length<=80).slice(0,5),text:se(Qe(r),ba)}))}function Yo(){return{scroll:{x:ct(window.scrollX),y:ct(window.scrollY)},dpr:window.devicePixelRatio||1}}function qo(t,e,n){let o=Xo(t);return Ft({v:1,...o,styles:Ft(o.styles),nearbyText:Ea(t,e,n),rect:Vo(t.getBoundingClientRect()),point:{x:ct(e+window.scrollX),y:ct(n+window.scrollY)},...Yo()})}function tn(t,e){let n=Xo(t);return Ft({v:1,...n,styles:Ft(n.styles),nearbyText:jo(e,t),rect:Vo(e),elements:Ta(e),...Yo()})}var Ko={fr:{annotate:"Commenter",navigate:"Naviguer",tasks:"Annotations",hidePins:"Masquer les \xE9pingles",showPins:"Afficher les \xE9pingles",quit:"D\xE9sactiver l'outil",introTitle:"Feedback visuel",introText:"Activez le mode Commenter, puis cliquez sur un \xE9l\xE9ment, encadrez une zone ou dessinez directement sur la page.",gotIt:"Compris",loginTitle:"Identifiez-vous",loginText:"Votre nom et votre email seront associ\xE9s \xE0 vos annotations.",username:"Nom",email:"Email",validate:"Valider",invalidEmail:"Veuillez saisir une adresse email valide",placeholderComment:"D\xE9crivez votre retour\u2026",placeholderReply:"R\xE9pondre\u2026",send:"Envoyer",cancel:"Annuler",delete:"Supprimer",deleteConfirm:"Supprimer cette annotation et ses r\xE9ponses ?",resolve:"Marquer comme valid\xE9",reopen:"Rouvrir",empty:"Aucune annotation sur cette page.",emptyFiltered:"Aucune annotation pour ce filtre.",all:"Toutes",reply:"r\xE9ponse",replies:"r\xE9ponses",notLocated:"Annotation non localisable sur la page",legacyText:"Texte annot\xE9",attach:"Joindre un fichier",uploading:"Envoi en cours\u2026",fileTooBig:"Fichier trop volumineux (5 Mo max)",fileType:"Type de fichier non autoris\xE9",uploadUnavailable:"L'envoi de fichiers n'est pas encore disponible sur cette instance",uploadFailed:"\xC9chec de l'envoi du fichier",removeFile:"Retirer",screenshot:"Contexte \xE0 la cr\xE9ation",copyLink:"Copier le lien",linkCopied:"Lien copi\xE9 !",details:"D\xE9tails techniques",edit:"Modifier",save:"Enregistrer",deleteComment:"Supprimer ce commentaire ?",thisPage:"Cette page",wholeSite:"Tout le site",otherPage:"Voir sur la page",above:"au-dessus",below:"en dessous",edited:"modifi\xE9",toolPin:"\xC9pingle \u2014 cliquez sur un \xE9l\xE9ment",toolRegion:"Zone \u2014 glissez pour encadrer",toolDraw:"Dessin \u2014 tracez \xE0 main lev\xE9e",undoStroke:"Annuler le dernier trait",drawHint:"Vous pouvez continuer \xE0 dessiner. Un cercle devient une ellipse.",kindRegion:"Zone",kindDrawing:"Dessin",status:{new:"\xC0 traiter",progress:"En cours",review:"\xC0 valider",done:"Valid\xE9"},timeAgo:{now:"\xE0 l'instant",m:"min",h:"h",d:"j",w:"sem",mo:"mois"}},en:{annotate:"Comment",navigate:"Browse",tasks:"Annotations",hidePins:"Hide pins",showPins:"Show pins",quit:"Disable the tool",introTitle:"Visual feedback",introText:"Switch to Comment mode, then click an element, frame an area or draw right on the page.",gotIt:"Got it",loginTitle:"Identify yourself",loginText:"Your name and email will be attached to your annotations.",username:"Name",email:"Email",validate:"Confirm",invalidEmail:"Please enter a valid email address",placeholderComment:"Describe your feedback\u2026",placeholderReply:"Reply\u2026",send:"Send",cancel:"Cancel",delete:"Delete",deleteConfirm:"Delete this annotation and its replies?",resolve:"Mark as resolved",reopen:"Reopen",empty:"No annotations on this page yet.",emptyFiltered:"No annotations match this filter.",all:"All",reply:"reply",replies:"replies",notLocated:"Annotation could not be located on the page",legacyText:"Annotated text",attach:"Attach a file",uploading:"Uploading\u2026",fileTooBig:"File too large (5 MB max)",fileType:"File type not allowed",uploadUnavailable:"File upload is not available on this instance yet",uploadFailed:"File upload failed",removeFile:"Remove",screenshot:"Context at creation",copyLink:"Copy link",linkCopied:"Link copied!",details:"Technical details",edit:"Edit",save:"Save",deleteComment:"Delete this comment?",thisPage:"This page",wholeSite:"Whole site",otherPage:"Open on page",above:"above",below:"below",edited:"edited",toolPin:"Pin \u2014 click an element",toolRegion:"Area \u2014 drag to frame",toolDraw:"Drawing \u2014 draw freehand",undoStroke:"Undo last stroke",drawHint:"You can keep drawing. A circle becomes an ellipse.",kindRegion:"Area",kindDrawing:"Drawing",status:{new:"To do",progress:"In progress",review:"To review",done:"Resolved"},timeAgo:{now:"just now",m:"min",h:"h",d:"d",w:"wk",mo:"mo"}}},y=Ko[V.lang]||Ko.en;function St(t){let e=Z.find(n=>n.value===t);return e?y.status[e.key]:t}var Ia=0,Js=Array.isArray;function a(t,e,n,o,i,r){e||(e={});var s,l,u=e;if("ref"in u)for(l in u={},e)l=="ref"?s=e[l]:u[l]=e[l];var c={type:t,props:u,key:n,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Ia,__i:-1,__u:0,__source:i,__self:r};if(typeof t=="function"&&(s=t.defaultProps))for(l in s)u[l]===void 0&&(u[l]=s[l]);return D.vnode&&D.vnode(c),c}var F={width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"},Ct=()=>a("svg",{...F,children:a("path",{d:"M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 8.5-8.5 8.38 8.38 0 0 1 8.5 8.5z"})}),Go=()=>a("svg",{...F,children:a("path",{d:"m4 4 7.07 17 2.51-7.39L21 11.07z"})}),Jo=()=>a("svg",{...F,children:[a("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),a("circle",{cx:"12",cy:"12",r:"3"})]}),Zo=()=>a("svg",{...F,children:[a("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"}),a("path",{d:"M6.61 6.61A13.53 13.53 0 0 0 2 12s3.5 8 10 8a9.74 9.74 0 0 0 5.39-1.61"}),a("line",{x1:"2",y1:"2",x2:"22",y2:"22"})]}),Qo=()=>a("svg",{...F,children:[a("line",{x1:"8",y1:"6",x2:"21",y2:"6"}),a("line",{x1:"8",y1:"12",x2:"21",y2:"12"}),a("line",{x1:"8",y1:"18",x2:"21",y2:"18"}),a("line",{x1:"3",y1:"6",x2:"3.01",y2:"6"}),a("line",{x1:"3",y1:"12",x2:"3.01",y2:"12"}),a("line",{x1:"3",y1:"18",x2:"3.01",y2:"18"})]}),tr=()=>a("svg",{...F,children:[a("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"}),a("line",{x1:"12",y1:"2",x2:"12",y2:"12"})]}),ft=()=>a("svg",{...F,children:[a("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),a("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]}),le=()=>a("svg",{...F,width:"16",height:"16",children:[a("polyline",{points:"3 6 5 6 21 6"}),a("path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"})]}),Et=()=>a("svg",{...F,width:"16",height:"16",children:[a("line",{x1:"22",y1:"2",x2:"11",y2:"13"}),a("polygon",{points:"22 2 15 22 11 13 2 9 22 2"})]}),er=()=>a("svg",{...F,width:"15",height:"15",children:[a("path",{d:"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"}),a("path",{d:"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"})]}),nr=()=>a("svg",{...F,width:"15",height:"15",children:[a("circle",{cx:"12",cy:"12",r:"10"}),a("line",{x1:"12",y1:"16",x2:"12",y2:"12"}),a("line",{x1:"12",y1:"8",x2:"12.01",y2:"8"})]}),or=()=>a("svg",{...F,width:"13",height:"13",children:a("path",{d:"M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"})}),ce=()=>a("svg",{...F,width:"15",height:"15",children:a("polyline",{points:"20 6 9 17 4 12"})}),rr=()=>a("svg",{...F,width:"15",height:"15",children:a("polyline",{points:"6 9 12 15 18 9"})}),ir=()=>a("svg",{...F,width:"14",height:"14",children:[a("line",{x1:"12",y1:"19",x2:"12",y2:"5"}),a("polyline",{points:"5 12 12 5 19 12"})]}),ar=()=>a("svg",{...F,width:"14",height:"14",children:[a("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),a("polyline",{points:"19 12 12 19 5 12"})]}),sr=()=>a("svg",{...F,width:"13",height:"13",children:[a("path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}),a("polyline",{points:"15 3 21 3 21 9"}),a("line",{x1:"10",y1:"14",x2:"21",y2:"3"})]}),lr=()=>a("svg",{...F,width:"13",height:"13",children:[a("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2",ry:"2"}),a("line",{x1:"8",y1:"21",x2:"16",y2:"21"}),a("line",{x1:"12",y1:"17",x2:"12",y2:"21"})]}),cr=()=>a("svg",{...F,width:"13",height:"13",children:[a("rect",{x:"4",y:"2",width:"16",height:"20",rx:"2",ry:"2"}),a("line",{x1:"12",y1:"18",x2:"12.01",y2:"18"})]}),fr=()=>a("svg",{...F,width:"13",height:"13",children:[a("rect",{x:"5",y:"2",width:"14",height:"20",rx:"2",ry:"2"}),a("line",{x1:"12",y1:"18",x2:"12.01",y2:"18"})]}),ur=()=>a("svg",{...F,width:"14",height:"14",children:[a("circle",{cx:"12",cy:"12",r:"10"}),a("line",{x1:"4.93",y1:"4.93",x2:"19.07",y2:"19.07"})]}),dr=()=>a("svg",{...F,children:[a("path",{d:"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"}),a("circle",{cx:"12",cy:"10",r:"3"})]}),fe=()=>a("svg",{...F,children:[a("path",{d:"M5 3a2 2 0 0 0-2 2"}),a("path",{d:"M19 3a2 2 0 0 1 2 2"}),a("path",{d:"M21 19a2 2 0 0 1-2 2"}),a("path",{d:"M5 21a2 2 0 0 1-2-2"}),a("path",{d:"M9 3h1"}),a("path",{d:"M9 21h1"}),a("path",{d:"M14 3h1"}),a("path",{d:"M14 21h1"}),a("path",{d:"M3 9v1"}),a("path",{d:"M21 9v1"}),a("path",{d:"M3 14v1"}),a("path",{d:"M21 14v1"})]}),ue=()=>a("svg",{...F,children:a("path",{d:"M3 17c2.5-5 4.5-8.5 6.5-6.5S10 17 13 15s3.5-8.5 8-9"})}),pr=()=>a("svg",{...F,children:[a("path",{d:"M9 14 4 9l5-5"}),a("path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"})]});var Aa=[{value:"pin",Icon:dr,label:"toolPin"},{value:"region",Icon:fe,label:"toolRegion"},{value:"draw",Icon:ue,label:"toolDraw"}];function hr({mode:t,onMode:e,tool:n,onTool:o,pinsVisible:i,onTogglePins:r,sidebarOpen:s,onToggleSidebar:l,count:u,loading:c,onDisable:d}){return a("div",{class:"fa-toolbar",role:"toolbar","aria-label":"Faaaster annotate",children:[a("div",{class:"fa-toolbar-modes",children:[a("button",{type:"button",class:"fa-mode-btn"+(t==="comment"?" fa-active":""),onClick:()=>e("comment"),title:y.annotate,children:[a(Ct,{}),a("span",{children:y.annotate})]}),a("button",{type:"button",class:"fa-mode-btn"+(t==="browse"?" fa-active":""),onClick:()=>e("browse"),title:y.navigate,children:[a(Go,{}),a("span",{children:y.navigate})]})]}),t==="comment"&&a("div",{class:"fa-tools",role:"radiogroup",children:Aa.map(({value:f,Icon:m,label:p})=>a("button",{type:"button",role:"radio","aria-checked":n===f,"aria-label":y[p],class:"fa-icon-btn"+(n===f?" fa-active":""),onClick:()=>o(f),title:y[p],children:a(m,{})},f))}),a("div",{class:"fa-toolbar-sep"}),a("button",{type:"button",class:"fa-icon-btn",onClick:r,title:i?y.hidePins:y.showPins,children:i?a(Jo,{}):a(Zo,{})}),a("button",{type:"button",class:"fa-icon-btn"+(s?" fa-active":""),onClick:l,title:y.tasks,children:[a(Qo,{}),c?a("span",{class:"fa-badge fa-badge-loading"}):u>0&&a("span",{class:"fa-badge",children:u})]}),a("div",{class:"fa-toolbar-sep"}),a("button",{type:"button",class:"fa-icon-btn fa-quit",onClick:d,title:y.quit,children:a(tr,{})})]})}var mr=8,Ma=2048;function de(t){return{x:Math.max(0,Math.min(window.innerWidth,t.clientX)),y:Math.max(0,Math.min(window.innerHeight,t.clientY))}}function gr(t,e){let n=Math.floor(Math.min(t.x,e.x)),o=Math.floor(Math.min(t.y,e.y));return{left:n,top:o,width:Math.ceil(Math.max(t.x,e.x))-n,height:Math.ceil(Math.max(t.y,e.y))-o}}function yr({active:t,tool:e,onPick:n,onRegion:o,onStroke:i}){let[r,s]=A(null),[l,u]=A(null),[c,d]=A(null),f=B(null),m=B(0);if($(()=>{t||(s(null),u(null),d(null),f.current=null)},[t]),$(()=>{s(null),u(null),d(null),f.current=null},[e]),$(()=>()=>m.current&&cancelAnimationFrame(m.current),[]),!t)return null;let p=()=>{m.current||(m.current=requestAnimationFrame(()=>{m.current=0;let b=f.current;b&&b.kind==="draw"&&d(b.points.slice())}))},_=b=>{if(e==="pin"||b.button!==0||b.isPrimary===!1)return;b.preventDefault();try{b.currentTarget.setPointerCapture(b.pointerId)}catch{}let S=de(b);if(e==="region"){f.current={kind:"region",pointerId:b.pointerId,start:S},u(null);return}let R=[{x:S.x+window.scrollX,y:S.y+window.scrollY}];f.current={kind:"draw",pointerId:b.pointerId,points:R},d(R.slice())},g=b=>{if(e==="pin"){let O=dt(b.clientX,b.clientY);if(!O||O===document.body){s(null);return}let L=O.getBoundingClientRect();s({left:L.left,top:L.top,width:L.width,height:L.height});return}let S=f.current;if(!S||S.pointerId!==b.pointerId)return;if(S.kind==="region"){u(gr(S.start,de(b)));return}let R=b.getCoalescedEvents?b.getCoalescedEvents():[];for(let O of R.length?R:[b]){if(S.points.length>=Ma)break;let L=de(O),W={x:L.x+window.scrollX,y:L.y+window.scrollY},E=S.points[S.points.length-1];Math.hypot(W.x-E.x,W.y-E.y)<1.5||S.points.push(W)}p()},k=b=>{let S=f.current;if(!S||S.pointerId!==b.pointerId)return;if(b.preventDefault(),f.current=null,S.kind==="region"){let O=gr(S.start,de(b));u(null),O.width>=mr&&O.height>=mr&&o(O);return}d(null);let R=Ro(S.points);i(R||S.points,R?S.points:null)},w=()=>{f.current=null,u(null),d(null)},T=b=>{if(b.preventDefault(),b.stopPropagation(),e!=="pin")return;let S=dt(b.clientX,b.clientY)||document.body;n(S,b.clientX,b.clientY,$o(S,b.clientX,b.clientY))};return a("div",{class:"fa-capture fa-tool-"+e,onPointerDown:_,onPointerMove:g,onPointerUp:k,onPointerCancel:w,onMouseLeave:()=>s(null),onClick:T,children:[e==="pin"&&r&&r.width>0&&a("div",{class:"fa-highlight",style:{left:r.left+"px",top:r.top+"px",width:r.width+"px",height:r.height+"px"}}),l&&a("div",{class:"fa-region-live",style:{left:l.left+"px",top:l.top+"px",width:l.width+"px",height:l.height+"px"}}),c&&a("svg",{class:"fa-live-stroke",children:a("path",{d:kt(c),transform:`translate(${-window.scrollX} ${-window.scrollY})`})})]})}function xr({annotations:t,positions:e,openId:n,onOpen:o,draftPos:i}){return a("div",{class:"fa-pins",children:[t.map(r=>{var c,d;let s=e[r.id];if(!s)return null;let l=it(Q(r)),u=l.key==="done";return a("button",{type:"button",class:"fa-pin"+(r.id===n?" fa-pin-open":"")+(u?" fa-pin-done":""),style:{left:s.x+"px",top:s.y+"px","--fa-pin-color":l.color},onClick:f=>{f.stopPropagation(),o(r.id)},title:"#"+((c=r.number)!=null?c:r.index),children:a("span",{children:(d=r.number)!=null?d:r.index})},r.id)}),i&&a("div",{class:"fa-pin fa-pin-draft",style:{left:i.x+"px",top:i.y+"px"},children:a("span",{children:"+"})})]})}function Ra({shape:t,box:e}){let n=t.w||e.width||1,o=t.h||e.height||1;return a("svg",{x:e.left,y:e.top,width:Math.max(1,e.width),height:Math.max(1,e.height),viewBox:`0 0 ${n} ${o}`,preserveAspectRatio:"none",overflow:"visible",children:t.strokes.map((i,r)=>a("path",{d:kt(Do(i)),"stroke-width":t.width||3,"vector-effect":"non-scaling-stroke"},r))})}function wr({kind:t,shape:e,box:n}){return t==="drawing"&&e&&Array.isArray(e.strokes)?a(Ra,{shape:e,box:n}):a("rect",{class:"fa-shape-rect",x:n.left,y:n.top,width:Math.max(1,n.width),height:Math.max(1,n.height),rx:"4"})}function _r({annotations:t,positions:e,openId:n,draft:o,draftPos:i}){let r=t.filter(l=>{let u=e[l.id];return lt(l)!=="pin"&&u&&u.box}),s=o&&o.kind!=="pin"&&i&&i.box;return!r.length&&!s?null:a("svg",{class:"fa-shapes",children:[r.map(l=>{let u=it(Q(l)),c="fa-shape"+(l.id===n?" fa-shape-open":"")+(u.key==="done"?" fa-shape-done":"");return a("g",{class:c,style:{"--fa-pin-color":u.color},children:a(wr,{kind:lt(l),shape:l.meta&&l.meta.shape,box:e[l.id].box})},l.id)}),s&&a("g",{class:"fa-shape fa-shape-open fa-shape-draft",children:a(wr,{kind:o.kind,shape:o.shape,box:i.box})})]})}function br(t){if(!t)return null;let e="?";/edg\//i.test(t)?e="Edge":/opr\//i.test(t)?e="Opera":/chrome|crios/i.test(t)?e="Chrome":/firefox|fxios/i.test(t)?e="Firefox":/safari/i.test(t)&&(e="Safari");let n="?";return/windows/i.test(t)?n="Windows":/iphone|ipad|ipod/i.test(t)?n="iOS":/mac os/i.test(t)?n="macOS":/android/i.test(t)?n="Android":/linux/i.test(t)&&(n="Linux"),{browser:e,os:n}}function vr(t){let e=t&&t.viewport&&t.viewport.w;return e?e<640?"mobile":e<1024?"tablet":"desktop":null}function pe(t){let e=new Date(t);if(isNaN(e))return"";let n=Math.max(0,Date.now()-e.getTime()),o=Math.floor(n/6e4);if(o<1)return y.timeAgo.now;if(o<60)return o+" "+y.timeAgo.m;let i=Math.floor(o/60);if(i<24)return i+" "+y.timeAgo.h;let r=Math.floor(i/24);if(r<7)return r+" "+y.timeAgo.d;let s=Math.floor(r/7);return s<5?s+" "+y.timeAgo.w:Math.floor(r/30)+" "+y.timeAgo.mo}function he(t,e){let n=new Date(t);return isNaN(n)?"":n.toLocaleString(e.replace("_","-"))}function me(t){let e=window.innerWidth,n=window.innerHeight;if(e<640)return null;let o=t.x+20;o+320>e-12&&(o=t.x-20-320),o<12&&(o=12);let i=Math.max(12,Math.min(t.y-24,n-400));return{left:o+"px",top:i+"px"}}var Pa=5*1024*1024,Da="image/*,.pdf,.zip",La=/^(image\/|application\/pdf$|application\/(x-)?zip)/;function Oa(t){return t>=1024*1024?(t/(1024*1024)).toFixed(1)+" Mo":Math.max(1,Math.round(t/1024))+" Ko"}function ge(t){let[e,n]=A([]),[o,i]=A(!1),[r,s]=A(null),l=B(null);return{files:e,busy:o,error:r,pick:()=>l.current&&l.current.click(),remove:p=>n(_=>_.filter(g=>g!==p)),reset:()=>{n([]),s(null)},input:a("input",{ref:l,type:"file",multiple:!0,accept:Da,style:{display:"none"},onChange:async p=>{let _=Array.from(p.target.files||[]);p.target.value="",s(null);for(let g of _){if(g.size>Pa){s(y.fileTooBig);continue}if(!La.test(g.type)){s(y.fileType);continue}i(!0);try{let k=await Gt(g);n(w=>[...w,k])}catch(k){k.unsupported?(s(y.uploadUnavailable),t&&t()):s(y.uploadFailed)}i(!1)}}})}}var Ut=()=>a("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:a("path",{d:"m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"})});function ye({files:t,onRemove:e}){return t.length?a("div",{class:"fa-attach-chips",children:t.map(n=>a("span",{class:"fa-attach-chip",title:n.name,children:[n.type&&n.type.startsWith("image/")&&a("img",{src:n.url,alt:""}),a("span",{class:"fa-attach-name",children:n.name}),a("button",{type:"button",onClick:()=>e(n),title:y.removeFile,children:a(ft,{})})]},n.url))}):null}function kr({attachments:t}){if(!t||!t.length)return null;let e=t.filter(o=>o.type&&o.type.startsWith("image/")),n=t.filter(o=>!o.type||!o.type.startsWith("image/"));return a("div",{class:"fa-attachments",children:[e.length>0&&a("div",{class:"fa-attach-thumbs",children:e.map(o=>a("a",{href:o.url,target:"_blank",rel:"noopener",title:o.name,children:a("img",{src:o.url,alt:o.name,loading:"lazy"})},o.url))}),n.map(o=>a("a",{class:"fa-attach-file",href:o.url,target:"_blank",rel:"noopener",children:[a(Ut,{}),a("span",{class:"fa-attach-name",children:o.name}),o.size>0&&a("span",{class:"fa-attach-size",children:Oa(o.size)})]},o.url))]})}function Fa(t){return(t||"?").split(/\s+/).map(e=>e[0]).slice(0,2).join("").toUpperCase()}function xe({comments:t,identity:e,onEdit:n,onDeleteComment:o}){let[i,r]=A(null),[s,l]=A(""),u=d=>{r(st(d)),l(d.value)},c=d=>{let f=s.trim();f&&f!==d.value&&n(st(d),f),r(null)};return a("div",{class:"fa-thread-comments",children:t.map((d,f)=>{let m=st(d),p=to(d,e),_=d.modified&&d.created&&d.modified!==d.created;return a("div",{class:"fa-comment",children:[a("span",{class:"fa-avatar",children:Fa(d.creator&&d.creator.name)}),a("div",{class:"fa-comment-main",children:[a("div",{class:"fa-comment-meta",children:[a("span",{class:"fa-comment-author",children:d.creator&&d.creator.name||"?"}),a("time",{title:he(d.modified||d.created,V.locale),children:[pe(d.modified||d.created),_&&i!==m?" \xB7 "+y.edited:""]}),p&&i!==m&&a("span",{class:"fa-comment-tools",children:[a("button",{type:"button",title:y.edit,onClick:()=>u(d),children:a(or,{})}),f>0&&a("button",{type:"button",title:y.delete,onClick:()=>{window.confirm(y.deleteComment)&&o(m)},children:a(le,{})})]})]}),i===m?a("div",{class:"fa-comment-edit",children:[a("textarea",{class:"fa-textarea",rows:2,value:s,onInput:g=>l(g.target.value),onKeyDown:g=>{g.key==="Enter"&&!g.shiftKey&&(g.preventDefault(),c(d)),g.key==="Escape"&&r(null)}}),a("div",{class:"fa-comment-edit-actions",children:[a("button",{type:"button",title:y.cancel,onClick:()=>r(null),children:a(ft,{})}),a("button",{type:"button",class:"fa-edit-save",title:y.save,onClick:()=>c(d),children:a(ce,{})})]})]}):a("div",{class:"fa-comment-text",children:d.value}),a(kr,{attachments:d.attachments})]})]},m)})})}function en({meta:t}){let e=vr(t);if(!e)return null;let n=t.viewport.w+"\xD7"+t.viewport.h;return a("span",{class:"fa-device",title:n,children:e==="mobile"?a(fr,{}):e==="tablet"?a(cr,{}):a(lr,{})})}function Ua(t){return window.location.origin+window.location.pathname+window.location.search+"#fa="+encodeURIComponent(t.id)}function Ha({annotation:t}){let e=t.meta||{},n=br(e.ua),o=[];n&&o.push([y.details,n.browser+" \xB7 "+n.os]),e.viewport&&o.push(["Viewport",e.viewport.w+"\xD7"+e.viewport.h]);let i=Jt(t);return i&&o.push(["\u{1F4C5}",he(i,V.locale)]),o.length?a("div",{class:"fa-info-panel",children:[a(en,{meta:e}),o.map(([r,s])=>a("span",{title:r,children:s},r))]}):null}function Sr({annotation:t,pos:e,identity:n,onReply:o,onStatus:i,onDelete:r,onEditComment:s,onDeleteComment:l,onClose:u,uploadsEnabled:c,onUploadUnsupported:d}){var W;let[f,m]=A(""),[p,_]=A(!1),[g,k]=A(!1),w=ge(d),T=Zt(t),b=Q(t),S=t.meta&&t.meta.screenshot,R=me(e),O=()=>{let E=f.trim();!E||w.busy||(o(E,w.files),m(""),w.reset())},L=()=>{navigator.clipboard.writeText(Ua(t)).then(()=>{k(!0),setTimeout(()=>k(!1),1500)}).catch(()=>{})};return a("div",{class:(R?"fa-popover":"fa-popover fa-sheet")+" fa-thread",style:R||void 0,children:[a("div",{class:"fa-thread-header",children:[a("span",{class:"fa-thread-index",style:{"--fa-pin-color":it(b).color},children:(W=t.number)!=null?W:t.index}),a("select",{class:"fa-status-select",value:b,onChange:E=>i(E.target.value),children:Z.map(E=>a("option",{value:E.value,children:St(E.value)},E.value))}),a("button",{type:"button",class:"fa-icon-btn fa-small"+(g?" fa-copied":""),onClick:L,title:g?y.linkCopied:y.copyLink,children:g?a(ce,{}):a(er,{})}),a("button",{type:"button",class:"fa-icon-btn fa-small"+(p?" fa-active":""),onClick:()=>_(!p),title:y.details,children:a(nr,{})}),a("button",{type:"button",class:"fa-icon-btn fa-small",onClick:r,title:y.delete,children:a(le,{})}),a("button",{type:"button",class:"fa-icon-btn fa-small",onClick:u,title:"\u2715",children:a(ft,{})})]}),p&&a(Ha,{annotation:t}),S&&a("a",{class:"fa-screenshot"+(lt(t)==="pin"?"":" fa-screenshot-area"),href:S.url,target:"_blank",rel:"noopener",title:y.screenshot,children:a("img",{src:S.url,alt:y.screenshot,loading:"lazy"})}),a(xe,{comments:T,identity:n,onEdit:s,onDeleteComment:l}),a(ye,{files:w.files,onRemove:w.remove}),w.error&&a("p",{class:"fa-error",children:w.error}),a("div",{class:"fa-thread-reply",children:[c&&a("button",{type:"button",class:"fa-icon-btn fa-small"+(w.busy?" fa-busy":""),onClick:w.pick,disabled:w.busy,title:w.busy?y.uploading:y.attach,children:a(Ut,{})}),w.input,a("textarea",{class:"fa-textarea",rows:1,placeholder:y.placeholderReply,value:f,onInput:E=>m(E.target.value),onKeyDown:E=>{E.key==="Enter"&&!E.shiftKey&&(E.preventDefault(),O())}}),a("button",{type:"button",class:"fa-btn fa-btn-primary fa-btn-round",disabled:!f.trim()||w.busy,onClick:O,title:y.send,children:a(Et,{})})]})]})}function Cr({pos:t,onSubmit:e,onCancel:n,uploadsEnabled:o,onUploadUnsupported:i,drawing:r,onUndo:s}){let[l,u]=A(""),c=B(null),d=ge(i),f=me(t);$(()=>{c.current&&c.current.focus()},[]);let m=()=>{let p=l.trim();p&&!d.busy&&e(p,d.files)};return a("div",{class:f?"fa-popover":"fa-popover fa-sheet",style:f||void 0,children:[a("textarea",{ref:c,class:"fa-textarea",rows:3,placeholder:y.placeholderComment,value:l,onInput:p=>u(p.target.value),onKeyDown:p=>{p.key==="Enter"&&(p.metaKey||p.ctrlKey)&&m()}}),r&&a("p",{class:"fa-composer-hint",children:y.drawHint}),a(ye,{files:d.files,onRemove:d.remove}),d.error&&a("p",{class:"fa-error",children:d.error}),a("div",{class:"fa-popover-actions",children:[o&&a("button",{type:"button",class:"fa-icon-btn fa-small"+(d.busy?" fa-busy":""),onClick:d.pick,disabled:d.busy,title:d.busy?y.uploading:y.attach,children:a(Ut,{})}),d.input,r&&a("button",{type:"button",class:"fa-icon-btn fa-small",onClick:s,title:y.undoStroke,"aria-label":y.undoStroke,children:a(pr,{})}),a("span",{class:"fa-actions-spacer"}),a("button",{type:"button",class:"fa-btn fa-btn-ghost",onClick:n,children:y.cancel}),a("button",{type:"button",class:"fa-btn fa-btn-primary",disabled:!l.trim()||d.busy,onClick:m,children:[a(Et,{}),y.send]})]})]})}function nn(t){return t?t.replace(/%%/g,"/"):""}function Na({annotation:t}){let e=lt(t);if(e==="pin")return null;let n=e==="region"?y.kindRegion:y.kindDrawing;return a("span",{class:"fa-kind",title:n,"aria-label":n,children:e==="region"?a(fe,{}):a(ue,{})})}function za({onReply:t}){let[e,n]=A(""),o=()=>{let i=e.trim();i&&(t(i),n(""))};return a("div",{class:"fa-thread-reply",children:[a("textarea",{class:"fa-textarea",rows:1,placeholder:y.placeholderReply,value:e,onInput:i=>n(i.target.value),onKeyDown:i=>{i.key==="Enter"&&!i.shiftKey&&(i.preventDefault(),o())}}),a("button",{type:"button",class:"fa-btn fa-btn-primary fa-btn-round",disabled:!e.trim(),onClick:o,title:y.send,children:a(Et,{})})]})}function Er({open:t,annotations:e,positions:n,activeId:o,identity:i,onSelect:r,onReply:s,onStatus:l,onEditComment:u,onDeleteComment:c,onClose:d}){let[f,m]=A("all"),[p,_]=A(null),[g,k]=A("page"),[w,T]=A(!1),[b,S]=A(null),R=B(!1);$(()=>{!t||R.current||(R.current=!0,Ue().then(v=>{S(v),T(!0)}).catch(()=>T(!1)))},[t]),$(()=>{g!=="site"||!w||Ue().then(S).catch(()=>k("page"))},[g,w]);let O=g==="site"&&Array.isArray(b),L=O?b:e,W=L.slice().sort((v,H)=>new Date(Qt(H))-new Date(Qt(v))),E=f==="all"?W:W.filter(v=>Q(v)===f),I={all:L.length};for(let v of Z)I[v.value]=L.filter(H=>Q(H)===v.value).length;return a("aside",{class:"fa-sidebar"+(t?" fa-sidebar-open":""),children:[a("div",{class:"fa-sidebar-header",children:[a("h2",{children:y.tasks}),w&&a("div",{class:"fa-scope",children:[a("button",{type:"button",class:g==="page"?"fa-scope-active":"",onClick:()=>k("page"),children:y.thisPage}),a("button",{type:"button",class:g==="site"?"fa-scope-active":"",onClick:()=>k("site"),children:y.wholeSite})]}),a("button",{type:"button",class:"fa-icon-btn fa-small",onClick:d,children:a(ft,{})})]}),a("div",{class:"fa-filters",children:[a("button",{type:"button",class:"fa-chip"+(f==="all"?" fa-chip-active":""),onClick:()=>m("all"),children:[y.all," ",a("b",{children:I.all})]}),Z.map(v=>a("button",{type:"button",class:"fa-chip"+(f===v.value?" fa-chip-active":""),style:{"--fa-chip-color":v.color},onClick:()=>m(v.value),children:[St(v.value)," ",a("b",{children:I[v.value]})]},v.value))]}),a("ul",{class:"fa-list",children:[E.length===0&&a("li",{class:"fa-empty",children:L.length===0?y.empty:y.emptyFiltered}),E.map(v=>{var Tt;let H=Zt(v),q=Math.max(0,H.length-1),X=it(Q(v)),Y=O&&v.url&&nn(v.url)!==window.location.pathname,nt=!Y&&!!n[v.id],K=p===v.id,ht=v.meta&&v.meta.screenshot;return a("li",{class:K?"fa-expanded":"",children:[a("div",{class:"fa-item"+(v.id===o?" fa-item-active":"")+(nt||Y?"":" fa-item-unlocated"),children:[a("button",{type:"button",class:"fa-item-main",title:nt||Y?"":y.notLocated,onClick:()=>{Y?window.location.href=nn(v.url)+"#fa="+encodeURIComponent(v.id):nt?r(v.id):_(K?null:v.id)},children:[a("span",{class:"fa-item-pin",style:{"--fa-pin-color":X.color},children:(Tt=v.number)!=null?Tt:v.index}),a("span",{class:"fa-item-body",children:[a("span",{class:"fa-item-text",children:(H[0]||{}).value||""}),Y&&a("span",{class:"fa-item-page",children:[a(sr,{})," ",nn(v.url)||"/"]}),a("span",{class:"fa-item-meta",children:[a("b",{children:no(v).name}),a("span",{children:"\xB7"}),a("time",{children:pe(Qt(v))}),q>0&&a("span",{class:"fa-item-replies",children:[a(Ct,{})," ",q]}),a(Na,{annotation:v}),a(en,{meta:v.meta}),!nt&&!Y&&a(ur,{})]})]}),a("span",{class:"fa-item-status",style:{"--fa-chip-color":X.color},children:St(X.value)})]}),a("button",{type:"button",class:"fa-item-chevron"+(K?" fa-open":""),onClick:()=>_(K?null:v.id),title:K?"\u2212":"+",children:a(rr,{})})]}),K&&a("div",{class:"fa-item-detail",children:[!Y&&a("select",{class:"fa-status-select",value:X.value,onChange:N=>l(v.id,N.target.value),children:Z.map(N=>a("option",{value:N.value,children:St(N.value)},N.value))}),ht&&a("a",{class:"fa-screenshot"+(lt(v)==="pin"?"":" fa-screenshot-area"),href:ht.url,target:"_blank",rel:"noopener",title:y.screenshot,children:a("img",{src:ht.url,alt:y.screenshot,loading:"lazy"})}),a(xe,{comments:H,identity:Y?null:i,onEdit:(N,It)=>u(v.id,N,It),onDeleteComment:N=>c(v.id,N)}),!Y&&a(za,{onReply:N=>s(v.id,N,[])})]})]},v.id)})]})]})}var Wa=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function Tr({onLogin:t,onCancel:e}){let[n,o]=A(""),[i,r]=A(""),[s,l]=A(null);return a("div",{class:"fa-modal-backdrop",onClick:e,children:a("form",{class:"fa-modal",onClick:c=>c.stopPropagation(),onSubmit:c=>{if(c.preventDefault(),!Wa.test(i)){l(y.invalidEmail);return}t(n.trim(),i.trim())},children:[a("h3",{children:y.loginTitle}),a("p",{children:y.loginText}),a("label",{children:[y.username,a("input",{type:"text",required:!0,value:n,onInput:c=>o(c.target.value)})]}),a("label",{children:[y.email,a("input",{type:"email",required:!0,value:i,onInput:c=>r(c.target.value)})]}),s&&a("p",{class:"fa-error",children:s}),a("div",{class:"fa-popover-actions",children:[a("button",{type:"button",class:"fa-btn fa-btn-ghost",onClick:e,children:y.cancel}),a("button",{type:"submit",class:"fa-btn fa-btn-primary",disabled:!n.trim()||!i.trim(),children:y.validate})]})]})})}function Ir({onDismiss:t}){return a("div",{class:"fa-intro",children:[a("span",{class:"fa-intro-icon",children:a(Ct,{})}),a("div",{class:"fa-intro-body",children:[a("b",{children:y.introTitle}),a("p",{children:y.introText})]}),a("button",{type:"button",class:"fa-btn fa-btn-primary",onClick:t,children:y.gotIt})]})}function Ar({positions:t}){let e=Object.entries(t).filter(([r,s])=>r!=="__draft"&&s),n=e.filter(([,r])=>r.y<0),o=e.filter(([,r])=>r.y>window.innerHeight),i=(r,s)=>{if(!r.length)return;let l=r.reduce((u,c)=>s==="up"?c[1].y>u[1].y?c:u:c[1].y<u[1].y?c:u);window.scrollBy({top:l[1].y-window.innerHeight/2,behavior:"smooth"})};return!n.length&&!o.length?null:a(rt,{children:[n.length>0&&a("button",{type:"button",class:"fa-offscreen fa-offscreen-top",onClick:()=>i(n,"up"),title:n.length+" "+y.above,children:[a(ir,{}),n.length]}),o.length>0&&a("button",{type:"button",class:"fa-offscreen fa-offscreen-bottom",onClick:()=>i(o,"down"),title:o.length+" "+y.below,children:[a(ar,{}),o.length]})]})}function Ba(){let t=Wn(),e=V.wpUser&&V.wpEmail?{name:V.wpUser,email:V.wpEmail}:t.username&&t.email?{name:t.username,email:t.email}:null,n=V.forcedAnnotate==="true"?"comment":V.forcedAnnotate==="false"?"browse":t.annotateMode?"comment":"browse";return{cookie:t,identity:e,mode:n}}var _e={color:"#f43f5e",width:3},we=24,$a=64,Va=1200;function rn(t){try{return t()}catch(e){console.warn("[faaaster-annotate] context skipped",e);return}}function Xa(t){let e=1,n=t.map(i=>je(i,e)),o=()=>n.reduce((i,r)=>i+r.length,0);for(;o()>Va&&e<64;)e*=2,n=t.map(i=>je(i,e));return n}function on(t,e,n){let o=Lo(t),i=document.documentElement,r=Math.max(0,Math.floor(o.left-we)),s=Math.max(0,Math.floor(o.top-we)),l=Math.min(i.scrollWidth,Math.ceil(o.left+o.width+we)),u=Math.min(i.scrollHeight,Math.ceil(o.top+o.height+we)),c={left:r,top:s,width:Math.max(1,l-r),height:Math.max(1,u-s)},d={left:r-window.scrollX,top:s-window.scrollY,width:c.width,height:c.height},f=t[t.length-1][0],m={x:f.x-window.scrollX,y:f.y-window.scrollY},p=qe(d,"drawing",m);return{kind:"drawing",el:p.el,anchor:p,area:c,strokes:t,forms:e,originals:n,shape:{w:c.width,h:c.height,color:_e.color,width:_e.width,strokes:Xa(t).map(_=>Po(_,r,s)),forms:e},context:rn(()=>tn(p.el,d))}}function ja(t){return t instanceof Element&&!!t.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')}function Ya(t,e){let[n,o]=A({}),i=B(new Map),r=B(0),s=J(()=>{r.current=0;let u=i.current,c={};for(let d of t){let f=u.get(d.id);(f===void 0||f&&!f.el.isConnected)&&(f=Ke(d),u.set(d.id,f));let m=f?Je(f):null;c[d.id]=m?{...m,legacy:f.legacy}:null}if(e&&e.kind==="pin"){let d=e.el.isConnected?e.el.getBoundingClientRect():null;c.__draft=d?{x:d.left+d.width*e.anchor.relX,y:d.top+d.height*e.anchor.relY}:null}else if(e){let{frag:d}=e.anchor;c.__draft=e.el.isConnected?Je({el:e.el,relX:d.x,relY:d.y,relW:d.w,relH:d.h}):null}o(c)},[t,e]),l=J(()=>{r.current||(r.current=requestAnimationFrame(s))},[s]);return $(()=>{i.current=new Map,s()},[s]),$(()=>{window.addEventListener("scroll",l,{capture:!0,passive:!0}),window.addEventListener("resize",l);let u=new MutationObserver(l);u.observe(document.body,{subtree:!0,childList:!0,attributes:!0});let c=new ResizeObserver(l);return c.observe(document.body),()=>{window.removeEventListener("scroll",l,{capture:!0}),window.removeEventListener("resize",l),u.disconnect(),c.disconnect(),r.current&&cancelAnimationFrame(r.current)}},[l]),n}function Mr(){let t=qt(Ba,[]),[e,n]=A([]),[o,i]=A(!0),[r,s]=A(t.mode),[l,u]=A(t.identity),[c,d]=A(!0),[f,m]=A(!1),[p,_]=A(null),[g,k]=A(null),[w,T]=A("pin"),[b,S]=A(!1),[R,O]=A(t.cookie.showIntro),[L,W]=A(!0),E=Ya(e,g);$(()=>{Oe({username:l?l.name:!1,email:l?l.email:!1,annotateMode:r==="comment",showIntro:R,disabled:!1})},[l,r,R]),$(()=>{Fe().then(h=>n(yt(h))).catch(h=>console.error("[faaaster-annotate] load failed",h)).finally(()=>i(!1))},[]),$(()=>{let h=x=>{if(g&&g.kind==="drawing"&&(x.metaKey||x.ctrlKey)&&!x.shiftKey&&x.key.toLowerCase()==="z"&&!ja(x.composedPath()[0])){x.preventDefault(),an();return}x.key==="Escape"&&(g?k(null):p?_(null):f&&m(!1))};return document.addEventListener("keydown",h),()=>document.removeEventListener("keydown",h)},[g,p,f]);let I=B(e);I.current=e;let v=B(new Set),H=B(new Set),q=B(new Set),X=B(Promise.resolve()),Y=B(!0),nt=J(h=>{let x=h(I.current);I.current=x,n(x)},[]),K=J(async()=>{let h=await Fe(),x=io(h,I.current,v.current,H.current,q.current);JSON.stringify(x)!==JSON.stringify(I.current)&&(I.current=x,n(x))},[]),ht=J(async()=>{try{await K()}catch{}await Xn(I.current)},[K]),Tt=J(async h=>{if(Y.current)try{if(h.type==="delete")await Vn(h.id);else{let x=I.current.find(C=>C.id===h.id);if(x){let C=await $n(x);C&&C.number!=null&&nt(M=>M.map(P=>P.id===h.id&&P.number!==C.number?{...P,number:C.number}:P))}}return}catch(x){if(!x.unsupported)throw x;Y.current=!1}await ht()},[ht]),N=J((h,x)=>{nt(h),x.type==="delete"?H.current.add(x.id):v.current.add(x.id),X.current=X.current.then(()=>Tt(x)).catch(C=>console.error("[faaaster-annotate] save failed",C))},[nt,Tt]);$(()=>{if(!V.pollInterval)return;let h=setInterval(()=>{document.visibilityState==="visible"&&(X.current=X.current.then(()=>K().catch(()=>{})))},V.pollInterval);return()=>clearInterval(h)},[K]);let It=J(()=>l?!0:(S(!0),!1),[l]),Lr=h=>{s(h),k(null),h==="comment"?(O(!1),l||S(!0)):_(null)},Or=h=>{T(h),k(null)},Fr=(h,x,C,M)=>{It()&&(_(null),k({kind:"pin",el:h,anchor:M,context:rn(()=>qo(h,x,C))}))},Ur=h=>{if(!It())return;_(null);let x=qe(h,"region");k({kind:"region",el:x.el,anchor:x,context:rn(()=>tn(x.el,h))})},Hr=(h,x)=>{It()&&(_(null),k(C=>{let M=C&&C.kind==="drawing"?C:{strokes:[],forms:[],originals:[]};return M.strokes.length>=$a?C:on([...M.strokes,h],[...M.forms,x?"ellipse":"stroke"],[...M.originals,x])}))},an=()=>{k(h=>{if(!h||h.kind!=="drawing")return h;let x=h.strokes.length-1;if(h.originals[x]){let C=h.strokes.slice(),M=h.forms.slice(),P=h.originals.slice();return C[x]=P[x],M[x]="stroke",P[x]=null,on(C,M,P)}return x<=0?null:on(h.strokes.slice(0,-1),h.forms.slice(0,-1),h.originals.slice(0,-1))})},Nr=J((h,x)=>{Ho(x).then(({blob:C,width:M,height:P})=>{let be=C.type==="image/webp"?"webp":"jpg",Vr=new File([C],"capture-"+h.replace("#","")+"."+be,{type:C.type});return Gt(Vr).then(Xr=>{N(jr=>jr.map(ve=>ve.id===h?Jn(ve,{url:Xr.url,w:M,h:P}):ve),{type:"upsert",id:h})})}).catch(C=>{C&&C.unsupported?W(!1):console.warn("[faaaster-annotate] screenshot skipped",C)})},[N]),zr=(h,x)=>{if(!g||!l)return;let C=qn({text:h,creator:l,anchor:g.anchor,attachments:x,context:g.context,shape:g.kind==="drawing"?g.shape:void 0}),M={kind:"pin",el:g.el,relX:g.anchor.relX,relY:g.anchor.relY};if(g.kind==="region"){let P=E.__draft&&E.__draft.box;P&&(M={kind:"region",area:{left:P.left+window.scrollX,top:P.top+window.scrollY,width:P.width,height:P.height}})}else g.kind==="drawing"&&(M={kind:"drawing",area:g.area,drawing:{strokes:g.strokes,color:_e.color,width:_e.width}});k(null),N(P=>yt([...P,C]),{type:"upsert",id:C.id}),_(C.id),L&&Nr(C.id,M)},sn=(h,x,C)=>{l&&N(M=>M.map(P=>P.id===h?Kn(P,x,l,C):P),{type:"upsert",id:h})},ln=(h,x)=>{N(C=>C.map(M=>M.id===h?Gn(M,x):M),{type:"upsert",id:h})},Wr=h=>{window.confirm(y.deleteConfirm)&&(_(null),N(x=>yt(x.filter(C=>C.id!==h)),{type:"delete",id:h}))},cn=(h,x,C)=>{N(M=>M.map(P=>P.id===h?Zn(P,x,C):P),{type:"upsert",id:h})},fn=(h,x)=>{q.current.add(h+"::"+x),N(C=>C.map(M=>M.id===h?Qn(M,x):M),{type:"upsert",id:h})},Br=(h,x)=>{u({name:h,email:x}),S(!1),jn(h,x)},un=h=>{window.innerWidth<640&&m(!1);let x=e.find(P=>P.id===h);if(!x)return;let C=Ke(x);if(!C)return;let M=Ge(C);if(M&&!C.fixed){let be=M.height<window.innerHeight-160?M.top+M.height/2-window.innerHeight/2:M.top-80;window.scrollBy({top:be,behavior:"smooth"})}else M||C.el.scrollIntoView({behavior:"smooth",block:"center"});d(!0),window.setTimeout(()=>_(h),350)};$(()=>{if(o)return;let h=/#fa=([^&]+)/.exec(window.location.hash);if(!h)return;let x=decodeURIComponent(h[1]);I.current.find(C=>C.id===x)&&un(x)},[o]);let $r=()=>{Oe({username:l?l.name:!1,email:l?l.email:!1,annotateMode:!1,showIntro:!1,disabled:!0});let h=new URL(window.location.href);h.searchParams.delete("t"),window.location.href=h.href},ut=e.find(h=>h.id===p),dn=p?E[p]:null;return a("div",{class:"fa-root",children:[a(yr,{active:r==="comment"&&!b&&(!g||w==="draw"&&g.kind==="drawing"),tool:w,onPick:Fr,onRegion:Ur,onStroke:Hr}),c&&a(_r,{annotations:e,positions:E,openId:p,draft:g,draftPos:g?E.__draft:null}),c&&a(xr,{annotations:e,positions:E,openId:p,onOpen:h=>{k(null),_(h===p?null:h)},draftPos:g?E.__draft:null}),g&&E.__draft&&a(Cr,{pos:E.__draft,onSubmit:zr,onCancel:()=>k(null),uploadsEnabled:L,onUploadUnsupported:()=>W(!1),drawing:g.kind==="drawing",onUndo:an}),ut&&dn&&a(Sr,{annotation:ut,pos:dn,identity:l,onReply:(h,x)=>sn(ut.id,h,x),onStatus:h=>ln(ut.id,h),onDelete:()=>Wr(ut.id),onEditComment:(h,x)=>cn(ut.id,h,x),onDeleteComment:h=>fn(ut.id,h),onClose:()=>_(null),uploadsEnabled:L,onUploadUnsupported:()=>W(!1)}),c&&a(Ar,{positions:E}),a(Er,{open:f,annotations:e,positions:E,activeId:p,identity:l,onSelect:un,onReply:sn,onStatus:ln,onEditComment:cn,onDeleteComment:fn,onClose:()=>m(!1)}),R&&r!=="comment"&&a(Ir,{onDismiss:()=>O(!1)}),b&&a(Tr,{onLogin:Br,onCancel:()=>{S(!1),s("browse")}}),a(hr,{mode:r,onMode:Lr,tool:w,onTool:Or,pinsVisible:c,onTogglePins:()=>d(!c),sidebarOpen:f,onToggleSidebar:()=>m(!f),count:e.length,loading:o,onDisable:$r})]})}var Rr=`/* All styles live inside the shadow root \u2014 they cannot leak into the page,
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
`;var Pr="faaaster-annotate-root";function Dr(){if(document.getElementById(Pr)||window!==window.top)return;let t=document.createElement("div");t.id=Pr,document.body.appendChild(t);let e=t.attachShadow({mode:"open"}),n=document.createElement("style");n.textContent=Rr,e.appendChild(n);let o=document.createElement("div");o.className="fa-app",e.appendChild(o),Tn(a(Mr,{}),o)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Dr):Dr();})();
