(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))s(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function a(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(c){if(c.ep)return;c.ep=!0;const f=a(c);fetch(c.href,f)}})();var nd={exports:{}},Jo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qv;function yM(){if(qv)return Jo;qv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,c,f){var h=null;if(f!==void 0&&(h=""+f),c.key!==void 0&&(h=""+c.key),"key"in c){f={};for(var d in c)d!=="key"&&(f[d]=c[d])}else f=c;return c=f.ref,{$$typeof:o,type:s,key:h,ref:c!==void 0?c:null,props:f}}return Jo.Fragment=n,Jo.jsx=a,Jo.jsxs=a,Jo}var Yv;function SM(){return Yv||(Yv=1,nd.exports=yM()),nd.exports}var w=SM(),id={exports:{}},ae={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wv;function MM(){if(Wv)return ae;Wv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),_=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),M=Symbol.iterator;function b(D){return D===null||typeof D!="object"?null:(D=M&&D[M]||D["@@iterator"],typeof D=="function"?D:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,x={};function B(D,K,_t){this.props=D,this.context=K,this.refs=x,this.updater=_t||E}B.prototype.isReactComponent={},B.prototype.setState=function(D,K){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,K,"setState")},B.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function P(){}P.prototype=B.prototype;function U(D,K,_t){this.props=D,this.context=K,this.refs=x,this.updater=_t||E}var q=U.prototype=new P;q.constructor=U,S(q,B.prototype),q.isPureReactComponent=!0;var I=Array.isArray;function z(){}var V={H:null,A:null,T:null,S:null},N=Object.prototype.hasOwnProperty;function C(D,K,_t){var ht=_t.ref;return{$$typeof:o,type:D,key:K,ref:ht!==void 0?ht:null,props:_t}}function F(D,K){return C(D.type,K,D.props)}function st(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function tt(D){var K={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(_t){return K[_t]})}var ct=/\/+/g;function ut(D,K){return typeof D=="object"&&D!==null&&D.key!=null?tt(""+D.key):K.toString(36)}function X(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(z,z):(D.status="pending",D.then(function(K){D.status==="pending"&&(D.status="fulfilled",D.value=K)},function(K){D.status==="pending"&&(D.status="rejected",D.reason=K)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function rt(D,K,_t,ht,Tt){var Vt=typeof D;(Vt==="undefined"||Vt==="boolean")&&(D=null);var Dt=!1;if(D===null)Dt=!0;else switch(Vt){case"bigint":case"string":case"number":Dt=!0;break;case"object":switch(D.$$typeof){case o:case n:Dt=!0;break;case v:return Dt=D._init,rt(Dt(D._payload),K,_t,ht,Tt)}}if(Dt)return Tt=Tt(D),Dt=ht===""?"."+ut(D,0):ht,I(Tt)?(_t="",Dt!=null&&(_t=Dt.replace(ct,"$&/")+"/"),rt(Tt,K,_t,"",function(re){return re})):Tt!=null&&(st(Tt)&&(Tt=F(Tt,_t+(Tt.key==null||D&&D.key===Tt.key?"":(""+Tt.key).replace(ct,"$&/")+"/")+Dt)),K.push(Tt)),1;Dt=0;var Rt=ht===""?".":ht+":";if(I(D))for(var It=0;It<D.length;It++)ht=D[It],Vt=Rt+ut(ht,It),Dt+=rt(ht,K,_t,Vt,Tt);else if(It=b(D),typeof It=="function")for(D=It.call(D),It=0;!(ht=D.next()).done;)ht=ht.value,Vt=Rt+ut(ht,It++),Dt+=rt(ht,K,_t,Vt,Tt);else if(Vt==="object"){if(typeof D.then=="function")return rt(X(D),K,_t,ht,Tt);throw K=String(D),Error("Objects are not valid as a React child (found: "+(K==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":K)+"). If you meant to render a collection of children, use an array instead.")}return Dt}function Z(D,K,_t){if(D==null)return D;var ht=[],Tt=0;return rt(D,ht,"","",function(Vt){return K.call(_t,Vt,Tt++)}),ht}function xt(D){if(D._status===-1){var K=D._result,_t=K();_t.then(function(ht){(D._status===0||D._status===-1)&&(D._status=1,D._result=ht,_t.status===void 0&&(_t.status="fulfilled",_t.value=ht))},function(ht){(D._status===0||D._status===-1)&&(D._status=2,D._result=ht,_t.status===void 0&&(_t.status="rejected",_t.reason=ht))}),D._status===-1&&(D._status=0,D._result=_t)}if(D._status===1)return D._result.default;throw D._result}var yt=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var K=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(K))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)};function Bt(D){var K=V.T,_t={};_t.types=K!==null?K.types:null,V.T=_t;try{var ht=D(),Tt=V.S;Tt!==null&&Tt(_t,ht),typeof ht=="object"&&ht!==null&&typeof ht.then=="function"&&ht.then(z,yt)}catch(Vt){yt(Vt)}finally{K!==null&&_t.types!==null&&(K.types=_t.types),V.T=K}}function Kt(D){var K=V.T;if(K!==null){var _t=K.types;_t===null?K.types=[D]:_t.indexOf(D)===-1&&_t.push(D)}else Bt(Kt.bind(null,D))}var me={map:Z,forEach:function(D,K,_t){Z(D,function(){K.apply(this,arguments)},_t)},count:function(D){var K=0;return Z(D,function(){K++}),K},toArray:function(D){return Z(D,function(K){return K})||[]},only:function(D){if(!st(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return ae.Activity=m,ae.Children=me,ae.Component=B,ae.Fragment=a,ae.Profiler=c,ae.PureComponent=U,ae.StrictMode=s,ae.Suspense=p,ae.ViewTransition=y,ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=V,ae.__COMPILER_RUNTIME={__proto__:null,c:function(D){return V.H.useMemoCache(D)}},ae.addTransitionType=Kt,ae.cache=function(D){return function(){return D.apply(null,arguments)}},ae.cacheSignal=function(){return null},ae.cloneElement=function(D,K,_t){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var ht=S({},D.props),Tt=D.key;if(K!=null)for(Vt in K.key!==void 0&&(Tt=""+K.key),K)!N.call(K,Vt)||Vt==="key"||Vt==="__self"||Vt==="__source"||Vt==="ref"&&K.ref===void 0||(ht[Vt]=K[Vt]);var Vt=arguments.length-2;if(Vt===1)ht.children=_t;else if(1<Vt){for(var Dt=Array(Vt),Rt=0;Rt<Vt;Rt++)Dt[Rt]=arguments[Rt+2];ht.children=Dt}return C(D.type,Tt,ht)},ae.createContext=function(D){return D={$$typeof:h,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:f,_context:D},D},ae.createElement=function(D,K,_t){var ht,Tt={},Vt=null;if(K!=null)for(ht in K.key!==void 0&&(Vt=""+K.key),K)N.call(K,ht)&&ht!=="key"&&ht!=="__self"&&ht!=="__source"&&(Tt[ht]=K[ht]);var Dt=arguments.length-2;if(Dt===1)Tt.children=_t;else if(1<Dt){for(var Rt=Array(Dt),It=0;It<Dt;It++)Rt[It]=arguments[It+2];Tt.children=Rt}if(D&&D.defaultProps)for(ht in Dt=D.defaultProps,Dt)Tt[ht]===void 0&&(Tt[ht]=Dt[ht]);return C(D,Vt,Tt)},ae.createRef=function(){return{current:null}},ae.forwardRef=function(D){return{$$typeof:d,render:D}},ae.isValidElement=st,ae.lazy=function(D){return{$$typeof:v,_payload:{_status:-1,_result:D},_init:xt}},ae.memo=function(D,K){return{$$typeof:_,type:D,compare:K===void 0?null:K}},ae.startTransition=Bt,ae.unstable_useCacheRefresh=function(){return V.H.useCacheRefresh()},ae.use=function(D){return V.H.use(D)},ae.useActionState=function(D,K,_t){return V.H.useActionState(D,K,_t)},ae.useCallback=function(D,K){return V.H.useCallback(D,K)},ae.useContext=function(D){return V.H.useContext(D)},ae.useDebugValue=function(){},ae.useDeferredValue=function(D,K){return V.H.useDeferredValue(D,K)},ae.useEffect=function(D,K){return V.H.useEffect(D,K)},ae.useEffectEvent=function(D){return V.H.useEffectEvent(D)},ae.useId=function(){return V.H.useId()},ae.useImperativeHandle=function(D,K,_t){return V.H.useImperativeHandle(D,K,_t)},ae.useInsertionEffect=function(D,K){return V.H.useInsertionEffect(D,K)},ae.useLayoutEffect=function(D,K){return V.H.useLayoutEffect(D,K)},ae.useMemo=function(D,K){return V.H.useMemo(D,K)},ae.useOptimistic=function(D,K){return V.H.useOptimistic(D,K)},ae.useReducer=function(D,K,_t){return V.H.useReducer(D,K,_t)},ae.useRef=function(D){return V.H.useRef(D)},ae.useState=function(D){return V.H.useState(D)},ae.useSyncExternalStore=function(D,K,_t){return V.H.useSyncExternalStore(D,K,_t)},ae.useTransition=function(){return V.H.useTransition()},ae.version="19.3.1",ae}var Zv;function Rp(){return Zv||(Zv=1,id.exports=MM()),id.exports}var Ln=Rp(),ad={exports:{}},$o={},rd={exports:{}},sd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kv;function EM(){return Kv||(Kv=1,(function(o){function n(X,rt){var Z=X.length;X.push(rt);t:for(;0<Z;){var xt=Z-1>>>1,yt=X[xt];if(0<c(yt,rt))X[xt]=rt,X[Z]=yt,Z=xt;else break t}}function a(X){return X.length===0?null:X[0]}function s(X){if(X.length===0)return null;var rt=X[0],Z=X.pop();if(Z!==rt){X[0]=Z;t:for(var xt=0,yt=X.length,Bt=yt>>>1;xt<Bt;){var Kt=2*(xt+1)-1,me=X[Kt],D=Kt+1,K=X[D];if(0>c(me,Z))D<yt&&0>c(K,me)?(X[xt]=K,X[D]=Z,xt=D):(X[xt]=me,X[Kt]=Z,xt=Kt);else if(D<yt&&0>c(K,Z))X[xt]=K,X[D]=Z,xt=D;else break t}}return rt}function c(X,rt){var Z=X.sortIndex-rt.sortIndex;return Z!==0?Z:X.id-rt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],_=[],v=1,m=null,y=3,M=!1,b=!1,E=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,B=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function U(X){for(var rt=a(_);rt!==null;){if(rt.callback===null)s(_);else if(rt.startTime<=X)s(_),rt.sortIndex=rt.expirationTime,n(p,rt);else break;rt=a(_)}}function q(X){if(E=!1,U(X),!b)if(a(p)!==null)b=!0,I||(I=!0,st());else{var rt=a(_);rt!==null&&ut(q,rt.startTime-X)}}var I=!1,z=-1,V=5,N=-1;function C(){return S?!0:!(o.unstable_now()-N<V)}function F(){if(S=!1,I){var X=o.unstable_now();N=X;var rt=!0;try{t:{b=!1,E&&(E=!1,B(z),z=-1),M=!0;var Z=y;try{e:{for(U(X),m=a(p);m!==null&&!(m.expirationTime>X&&C());){var xt=m.callback;if(typeof xt=="function"){m.callback=null,y=m.priorityLevel;var yt=xt(m.expirationTime<=X);if(X=o.unstable_now(),typeof yt=="function"){m.callback=yt,U(X),rt=!0;break e}m===a(p)&&s(p),U(X)}else s(p);m=a(p)}if(m!==null)rt=!0;else{var Bt=a(_);Bt!==null&&ut(q,Bt.startTime-X),rt=!1}}break t}finally{m=null,y=Z,M=!1}rt=void 0}}finally{rt?st():I=!1}}}var st;if(typeof P=="function")st=function(){P(F)};else if(typeof MessageChannel<"u"){var tt=new MessageChannel,ct=tt.port2;tt.port1.onmessage=F,st=function(){ct.postMessage(null)}}else st=function(){x(F,0)};function ut(X,rt){z=x(function(){X(o.unstable_now())},rt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(X){X.callback=null},o.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<X?Math.floor(1e3/X):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(X){switch(y){case 1:case 2:case 3:var rt=3;break;default:rt=y}var Z=y;y=rt;try{return X()}finally{y=Z}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(X,rt){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var Z=y;y=X;try{return rt()}finally{y=Z}},o.unstable_scheduleCallback=function(X,rt,Z){var xt=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?xt+Z:xt):Z=xt,X){case 1:var yt=-1;break;case 2:yt=250;break;case 5:yt=1073741823;break;case 4:yt=1e4;break;default:yt=5e3}return yt=Z+yt,X={id:v++,callback:rt,priorityLevel:X,startTime:Z,expirationTime:yt,sortIndex:-1},Z>xt?(X.sortIndex=Z,n(_,X),a(p)===null&&X===a(_)&&(E?(B(z),z=-1):E=!0,ut(q,Z-xt))):(X.sortIndex=yt,n(p,X),b||M||(b=!0,I||(I=!0,st()))),X},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(X){var rt=y;return function(){var Z=y;y=rt;try{return X.apply(this,arguments)}finally{y=Z}}}})(sd)),sd}var Qv;function TM(){return Qv||(Qv=1,rd.exports=EM()),rd.exports}var od={exports:{}},Un={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jv;function bM(){if(Jv)return Un;Jv=1;var o=Rp();function n(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)m+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},c=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,y){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:M==null?null:M===h?h:""+M,children:v,containerInfo:m,implementation:y}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Un.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Un.browser=function(v){return{$$typeof:f,_reason:v}},Un.createPortal=function(v,m){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(n(299));return d(v,m,null,y)},Un.flushSync=function(v){var m=p.T,y=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=m,s.p=y,s.d.f()}},Un.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(v,m))},Un.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Un.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var y=m.as,M=_(y,m.crossOrigin),b=typeof m.integrity=="string"?m.integrity:void 0,E=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;y==="style"?s.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:b,fetchPriority:E}):y==="script"&&s.d.X(v,{crossOrigin:M,integrity:b,fetchPriority:E,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Un.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var y=_(m.as,m.crossOrigin);s.d.M(v,{crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(v)},Un.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var y=m.as,M=_(y,m.crossOrigin);s.d.L(v,y,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Un.preloadModule=function(v,m){if(typeof v=="string")if(m){var y=_(m.as,m.crossOrigin);s.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(v)},Un.requestFormReset=function(v){s.d.r(v)},Un.unstable_batchedUpdates=function(v,m){return v(m)},Un.useFormState=function(v,m,y){return p.H.useFormState(v,m,y)},Un.useFormStatus=function(){return p.H.useHostTransitionStatus()},Un.version="19.3.1",Un}var $v;function AM(){if($v)return od.exports;$v=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),od.exports=bM(),od.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var t0;function RM(){if(t0)return $o;t0=1;var o=TM(),n=Rp(),a=AM();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function h(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function d(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(s(188))}function _(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var u=l.alternate;if(u===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===i)return p(l),t;if(u===r)return p(l),e;u=u.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=u;else{for(var g=!1,T=l.child;T;){if(T===i){g=!0,i=l,r=u;break}if(T===r){g=!0,r=l,i=u;break}T=T.sibling}if(!g){for(T=u.child;T;){if(T===i){g=!0,i=u,r=l;break}if(T===r){g=!0,r=u,i=l;break}T=T.sibling}if(!g)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function v(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=v(t),e!==null)return e;t=t.sibling}return null}function m(t,e,i,r,l,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,u)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&m(t.child,e,i,r,l,u))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function b(t){var e=[null,null],i=y(t);return i===null||E(e,t,i.child,{foundSelf:!1}),e}function E(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&E(t,e,i.child,r))return!0;i=i.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,B=null;function P(t,e,i){return t===i?!0:t===e?(x=t,!0):!1}function U(t,e,i){return t===i?(B=t,!1):t===e?(B!==null&&(x=t),!0):!1}function q(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function I(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var u=e;u;u=i(u))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var z=Object.assign,V=Symbol.for("react.element"),N=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),st=Symbol.for("react.strict_mode"),tt=Symbol.for("react.profiler"),ct=Symbol.for("react.consumer"),ut=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),rt=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),xt=Symbol.for("react.memo"),yt=Symbol.for("react.lazy"),Bt=Symbol.for("react.activity"),Kt=Symbol.for("react.legacy_hidden"),me=Symbol.for("react.memo_cache_sentinel"),D=Symbol.for("react.view_transition"),K=Symbol.for("react.recoverable"),_t=Symbol.iterator;function ht(t){return t===null||typeof t!="object"?null:(t=_t&&t[_t]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function Vt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case tt:return"Profiler";case st:return"StrictMode";case rt:return"Suspense";case Z:return"SuspenseList";case Bt:return"Activity";case D:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case ut:return t.displayName||"Context";case ct:return(t._context.displayName||"Context")+".Consumer";case X:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xt:return e=t.displayName||null,e!==null?e:Vt(t.type)||"Memo";case yt:e=t._payload,t=t._init;try{return Vt(t(e))}catch{}}return null}var Dt=Array.isArray,Rt=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,It=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,re={pending:!1,data:null,method:null,action:null},G=[],dn=-1;function se(t){return{current:t}}function Qt(t){0>dn||(t.current=G[dn],G[dn]=null,dn--)}function Ct(t,e){dn++,G[dn]=t.current,t.current=e}var ye=se(null),jt=se(null),L=se(null),A=se(null);function it(t,e){switch(Ct(L,e),Ct(jt,t),Ct(ye,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?ev(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=ev(e),t=nv(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Qt(ye),Ct(ye,t)}function gt(){Qt(ye),Qt(jt),Qt(L)}function St(t){var e=t.memoizedState;e!==null&&(Us._currentValue=e.memoizedState,Ct(A,t)),e=ye.current;var i=nv(e,t.type);e!==i&&(Ct(jt,t),Ct(ye,i))}function mt(t){jt.current===t&&(Qt(ye),Qt(jt)),A.current===t&&(Qt(A),Us._currentValue=re)}var Xt,Lt;function Yt(t){if(Xt===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);Xt=e&&e[1]||"",Lt=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Xt+t+Lt}var $t=!1;function Mt(t,e){if(!t||$t)return"";$t=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(wt){var j=wt}Reflect.construct(t,[],pt)}else{try{pt.call()}catch(wt){j=wt}pt=!1;try{var et=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pt=!0,new t}finally{pt&&(et!==void 0?Object.defineProperty(t.prototype,"props",et):delete t.prototype.props)}}}else{try{throw Error()}catch(wt){j=wt}(pt=t())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(wt){if(wt&&j&&typeof wt.stack=="string")return[wt.stack,j.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),g=u[0],T=u[1];if(g&&T){var O=g.split(`
`),W=T.split(`
`);for(l=r=0;r<O.length&&!O[r].includes("DetermineComponentFrameRoot");)r++;for(;l<W.length&&!W[l].includes("DetermineComponentFrameRoot");)l++;if(r===O.length||l===W.length)for(r=O.length-1,l=W.length-1;1<=r&&0<=l&&O[r]!==W[l];)l--;for(;1<=r&&0<=l;r--,l--)if(O[r]!==W[l]){if(r!==1||l!==1)do if(r--,l--,0>l||O[r]!==W[l]){var at=`
`+O[r].replace(" at new "," at ");return t.displayName&&at.includes("<anonymous>")&&(at=at.replace("<anonymous>",t.displayName)),at}while(1<=r&&0<=l);break}}}finally{$t=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?Yt(i):""}function Gt(t,e){switch(t.tag){case 26:case 27:case 5:return Yt(t.type);case 16:return Yt("Lazy");case 13:return t.child!==e&&e!==null?Yt("Suspense Fallback"):Yt("Suspense");case 19:return Yt("SuspenseList");case 0:case 15:return Mt(t.type,!1);case 11:return Mt(t.type.render,!1);case 1:return Mt(t.type,!0);case 31:return Yt("Activity");case 30:return Yt("ViewTransition");default:return""}}function te(t){try{var e="",i=null;do e+=Gt(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ne=Object.prototype.hasOwnProperty,Ht=o.unstable_scheduleCallback,pe=o.unstable_cancelCallback,le=o.unstable_shouldYield,Be=o.unstable_requestPaint,k=o.unstable_now,zt=o.unstable_getCurrentPriorityLevel,ft=o.unstable_ImmediatePriority,vt=o.unstable_UserBlockingPriority,Ot=o.unstable_NormalPriority,Pt=o.unstable_LowPriority,oe=o.unstable_IdlePriority,We=o.log,vn=o.unstable_setDisableYieldValue,Te=null,qe=null;function xn(t){if(typeof We=="function"&&vn(t),qe&&typeof qe.setStrictMode=="function")try{qe.setStrictMode(Te,t)}catch{}}var On=Math.clz32?Math.clz32:so,vl=Math.log,Qi=Math.LN2;function so(t){return t>>>=0,t===0?32:31-(vl(t)/Qi|0)|0}var fr=256,hr=262144,Ji=4194304;function zi(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function $i(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,u=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var T=r&134217727;return T!==0?(r=T&~u,r!==0?l=zi(r):(g&=T,g!==0?l=zi(g):i||(i=T&~t,i!==0&&(l=zi(i))))):(T=r&~u,T!==0?l=zi(T):g!==0?l=zi(g):i||(i=r&~t,i!==0&&(l=zi(i)))),l===0?0:e!==0&&e!==l&&(e&u)===0&&(u=l&-l,i=e&-e,u>=i||u===32&&(i&4194048)!==0)?e:l}function Aa(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function oo(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-On(i),l=1<<r;e|=t[r],i&=~l}return e}function wu(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xl(){var t=Ji;return Ji<<=1,(Ji&62914560)===0&&(Ji=4194304),t}function lo(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function dr(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Du(t,e,i,r,l,u){var g=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var T=t.entanglements,O=t.expirationTimes,W=t.hiddenUpdates;for(i=g&~i;0<i;){var at=31-On(i),pt=1<<at;T[at]=0,O[at]=-1;var j=W[at];if(j!==null)for(W[at]=null,at=0;at<j.length;at++){var et=j[at];et!==null&&(et.lane&=-536870913)}i&=~pt}r!==0&&yl(t,r,0),u!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=u&~(g&~e))}function yl(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-On(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function R(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-On(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function Q(t,e){var i=e&-e;return i=(i&42)!==0?1:ot(i),(i&(t.suspendedLanes|e))!==0?0:i}function ot(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function lt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function J(){var t=It.p;return t!==0?t:(t=window.event,t===void 0?32:Fv(t.type))}function Et(t,e){var i=It.p;try{return It.p=t,e()}finally{It.p=i}}var At=Math.random().toString(36).slice(2),bt="__reactFiber$"+At,Nt="__reactProps$"+At,Jt="__reactContainer$"+At,ie="__reactEvents$"+At,Zt="__reactListeners$"+At,be="__reactHandles$"+At,Re="__reactResources$"+At,ke="__reactMarker$"+At,He="__reactLoad$"+At;function ge(t){delete t[bt],delete t[Nt],delete t[Zt],delete t[be]}function qt(t){var e;if(e=t[bt])return e;for(var i=t.parentNode;i;){if(e=i[Jt]||i[bt]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=xv(t);t!==null;){if(i=t[bt])return i;t=xv(t)}return e}t=i,i=t.parentNode}return null}function Ze(t){if(t=t[bt]||t[Jt]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Se(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function yn(t){var e=t[Re];return e||(e=t[Re]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Ye(t){t[ke]=!0}function zn(t){t[He]=void 0}var Ra=new Set,Ge={};function sn(t,e){pn(t,e),pn(t+"Capture",e)}function pn(t,e){for(Ge[t]=e,t=0;t<e.length;t++)Ra.add(e[t])}var bn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),An={},Zr={};function ta(t){return ne.call(Zr,t)?!0:ne.call(An,t)?!1:bn.test(t)?Zr[t]=!0:(An[t]=!0,!1)}var Ce=!1;function Gp(){var t=Ce;return Ce=!1,t}function Sl(t,e,i){if(ta(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function Ml(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function ea(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function $n(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Vp(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Hx(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,u=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(g){i=""+g,u.call(this,g)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(g){i=""+g},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Nu(t){if(!t._valueTracker){var e=Vp(t)?"checked":"value";t._valueTracker=Hx(t,e,""+t[e])}}function kp(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=Vp(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var Gx=/[\n"\\]/g;function fi(t){return t.replace(Gx,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Uu(t,e,i,r,l,u,g,T){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),e!=null?g==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+$n(e)):t.value!==""+$n(e)&&(t.value=""+$n(e)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),e!=null?g==="number"&&t.value==e?Lu(t,$n(t.value)):Lu(t,$n(e)):i!=null?Lu(t,$n(i)):r!=null&&t.removeAttribute("value"),l==null&&u!=null&&(t.defaultChecked=!!u),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+$n(T):t.removeAttribute("name")}function Xp(t,e,i,r,l,u,g,T){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),e!=null||i!=null){if(!(u!=="submit"&&u!=="reset"||e!=null)){Nu(t);return}i=i!=null?""+$n(i):"",e=e!=null?""+$n(e):i,T||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=T?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),Nu(t)}function Lu(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Kr(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+$n(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function jp(t,e,i){if(e!=null&&(e=""+$n(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+$n(i):""}function qp(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(Dt(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=$n(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),Nu(t)}function Qr(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var Vx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Yp(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||Vx.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function Wp(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ce=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(Yp(t,l,r),Ce=!0)}else for(var u in e)e.hasOwnProperty(u)&&Yp(t,u,e[u])}function Ou(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var kx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Xx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function El(t){return Xx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Pi(){}var zu=null;function Pu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Jr=null,$r=null;function Zp(t){var e=Ze(t);if(e&&(t=e.stateNode)){var i=t[Nt]||null;t:switch(t=e.stateNode,e.type){case"input":if(Uu(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+fi(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[Nt]||null;if(!l)throw Error(s(90));Uu(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&kp(r)}break t;case"textarea":jp(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&Kr(t,!!i.multiple,e,!1)}}}var Bu=!1;function Kp(t,e,i){if(Bu)return t(e,i);Bu=!0;try{var r=t(e);return r}finally{if(Bu=!1,(Jr!==null||$r!==null)&&(Ec(),Jr&&(e=Jr,t=$r,$r=Jr=null,Zp(e),t)))for(e=0;e<t.length;e++)Zp(t[e])}}function co(t,e){var i=t.stateNode;if(i===null)return null;var r=i[Nt]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var na=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Iu=!1;if(na)try{var uo={};Object.defineProperty(uo,"passive",{get:function(){Iu=!0}}),window.addEventListener("test",uo,uo),window.removeEventListener("test",uo,uo)}catch{Iu=!1}var Ca=null,Fu=null,Tl=null;function Qp(){if(Tl)return Tl;var t,e=Fu,i=e.length,r,l="value"in Ca?Ca.value:Ca.textContent,u=l.length;for(t=0;t<i&&e[t]===l[t];t++);var g=i-t;for(r=1;r<=g&&e[i-r]===l[u-r];r++);return Tl=l.slice(t,1<r?1-r:void 0)}function bl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Al(){return!0}function Jp(){return!1}function Fn(t){function e(i,r,l,u,g){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=u,this.target=g,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(i=t[T],this[T]=i?i(u):u[T]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Al:Jp,this.isPropagationStopped=Jp,this}return z(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Al)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Al)},persist:function(){},isPersistent:Al}),e}var wa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rl=Fn(wa),fo=z({},wa,{view:0,detail:0}),jx=Fn(fo),Hu,Gu,ho,Cl=z({},fo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ku,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ho&&(ho&&t.type==="mousemove"?(Hu=t.screenX-ho.screenX,Gu=t.screenY-ho.screenY):Gu=Hu=0,ho=t),Hu)},movementY:function(t){return"movementY"in t?t.movementY:Gu}}),$p=Fn(Cl),qx=z({},Cl,{dataTransfer:0}),Yx=Fn(qx),Wx=z({},fo,{relatedTarget:0}),Vu=Fn(Wx),Zx=z({},wa,{animationName:0,elapsedTime:0,pseudoElement:0}),Kx=Fn(Zx),Qx=z({},wa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Jx=Fn(Qx),$x=z({},wa,{data:0}),tm=Fn($x),ty={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ey={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ny={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function iy(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=ny[t])?!!e[t]:!1}function ku(){return iy}var ay=z({},fo,{key:function(t){if(t.key){var e=ty[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=bl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ey[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ku,charCode:function(t){return t.type==="keypress"?bl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?bl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ry=Fn(ay),sy=z({},Cl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),em=Fn(sy),oy=z({},wa,{submitter:0}),ly=Fn(oy),cy=z({},fo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ku}),uy=Fn(cy),fy=z({},wa,{propertyName:0,elapsedTime:0,pseudoElement:0}),hy=Fn(fy),dy=z({},Cl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),py=Fn(dy),my=z({},wa,{newState:0,oldState:0,source:0}),gy=Fn(my),_y=[9,13,27,32],Xu=na&&"CompositionEvent"in window,po=null;na&&"documentMode"in document&&(po=document.documentMode);var vy=na&&"TextEvent"in window&&!po,nm=na&&(!Xu||po&&8<po&&11>=po),im=" ",am=!1;function rm(t,e){switch(t){case"keyup":return _y.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function sm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ts=!1;function xy(t,e){switch(t){case"compositionend":return sm(e);case"keypress":return e.which!==32?null:(am=!0,im);case"textInput":return t=e.data,t===im&&am?null:t;default:return null}}function yy(t,e){if(ts)return t==="compositionend"||!Xu&&rm(t,e)?(t=Qp(),Tl=Fu=Ca=null,ts=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return nm&&e.locale!=="ko"?null:e.data;default:return null}}var Sy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function om(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Sy[t.type]:e==="textarea"}function lm(t,e,i,r){Jr?$r?$r.push(r):$r=[r]:Jr=r,e=wc(e,"onChange"),0<e.length&&(i=new Rl("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var mo=null,go=null;function My(t){Z_(t,0)}function wl(t){var e=Se(t);if(kp(e))return t}function cm(t,e){if(t==="change")return e}var um=!1;if(na){var ju;if(na){var qu="oninput"in document;if(!qu){var fm=document.createElement("div");fm.setAttribute("oninput","return;"),qu=typeof fm.oninput=="function"}ju=qu}else ju=!1;um=ju&&(!document.documentMode||9<document.documentMode)}function hm(){mo&&(mo.detachEvent("onpropertychange",dm),go=mo=null)}function dm(t){if(t.propertyName==="value"&&wl(go)){var e=[];lm(e,go,t,Pu(t)),Kp(My,e)}}function Ey(t,e,i){t==="focusin"?(hm(),mo=e,go=i,mo.attachEvent("onpropertychange",dm)):t==="focusout"&&hm()}function Ty(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return wl(go)}function by(t,e){if(t==="click")return wl(e)}function Ay(t,e){if(t==="input"||t==="change")return wl(e)}function Ry(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ti=typeof Object.is=="function"?Object.is:Ry;function _o(t,e){if(ti(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!ne.call(e,l)||!ti(t[l],e[l]))return!1}return!0}function Yu(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function pm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function mm(t,e){var i=pm(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=pm(i)}}function gm(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?gm(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function _m(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Yu(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=Yu(t.document)}return e}function Wu(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var Cy=na&&"documentMode"in document&&11>=document.documentMode,es=null,Zu=null,vo=null,Ku=!1;function vm(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Ku||es==null||es!==Yu(r)||(r=es,"selectionStart"in r&&Wu(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),vo&&_o(vo,r)||(vo=r,r=wc(Zu,"onSelect"),0<r.length&&(e=new Rl("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=es)))}function pr(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var ns={animationend:pr("Animation","AnimationEnd"),animationiteration:pr("Animation","AnimationIteration"),animationstart:pr("Animation","AnimationStart"),transitionrun:pr("Transition","TransitionRun"),transitionstart:pr("Transition","TransitionStart"),transitioncancel:pr("Transition","TransitionCancel"),transitionend:pr("Transition","TransitionEnd")},Qu={},xm={};na&&(xm=document.createElement("div").style,"AnimationEvent"in window||(delete ns.animationend.animation,delete ns.animationiteration.animation,delete ns.animationstart.animation),"TransitionEvent"in window||delete ns.transitionend.transition);function mr(t){if(Qu[t])return Qu[t];if(!ns[t])return t;var e=ns[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in xm)return Qu[t]=e[i];return t}var ym=mr("animationend"),Sm=mr("animationiteration"),Mm=mr("animationstart"),wy=mr("transitionrun"),Dy=mr("transitionstart"),Ny=mr("transitioncancel"),Em=mr("transitionend"),Tm=new Map,Ju="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ju.push("scrollEnd");function Ei(t,e){Tm.set(t,e),sn(e,[t])}var Uy=0;function ia(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Ri.identifierPrefix;var i=Uy++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function bm(t){if(t==null||typeof t=="string")return t;var e=null,i=Ms;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function aa(t,e){return t=bm(t),e=bm(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Dl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},hi=[],is=0,$u=0;function Nl(){for(var t=is,e=$u=is=0;e<t;){var i=hi[e];hi[e++]=null;var r=hi[e];hi[e++]=null;var l=hi[e];hi[e++]=null;var u=hi[e];if(hi[e++]=null,r!==null&&l!==null){var g=r.pending;g===null?l.next=l:(l.next=g.next,g.next=l),r.pending=l}u!==0&&Am(i,l,u)}}function Ul(t,e,i,r){hi[is++]=t,hi[is++]=e,hi[is++]=i,hi[is++]=r,$u|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function tf(t,e,i,r){return Ul(t,e,i,r),Ll(t)}function gr(t,e){return Ul(t,null,null,e),Ll(t)}function Am(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,u=t.return;u!==null;)u.childLanes|=i,r=u.alternate,r!==null&&(r.childLanes|=i),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(l=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,l&&e!==null&&(l=31-On(i),t=u.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),u):null}function Ll(t){if(50<Ho)throw Ho=0,Mc=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var as={};function Ly(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Xn(t,e,i,r){return new Ly(t,e,i,r)}function ef(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ra(t,e){var i=t.alternate;return i===null?(i=Xn(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function Rm(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Ol(t,e,i,r,l,u){var g=0;if(r=t,typeof r=="function")ef(r)&&(g=1);else if(typeof r=="string")g=oM(t,i,ye.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Bt:return t=Xn(31,i,e,l),t.elementType=Bt,t.lanes=u,t;case F:return _r(i.children,l,u,e);case st:g=8,l|=24;break;case tt:return t=Xn(12,i,e,l|2),t.elementType=tt,t.lanes=u,t;case rt:return t=Xn(13,i,e,l),t.elementType=rt,t.lanes=u,t;case Z:return t=Xn(19,i,e,l),t.elementType=Z,t.lanes=u,t;case Kt:case D:return t=l|32,t=Xn(30,i,e,t),t.elementType=D,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ut:g=10;break t;case ct:g=9;break t;case X:g=11;break t;case xt:g=14;break t;case yt:g=16,r=null;break t}g=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=Xn(g,i,e,l),e.elementType=t,e.type=r,e.lanes=u,e}function _r(t,e,i,r){return t=Xn(7,t,r,e),t.lanes=i,t}function nf(t,e,i){return t=Xn(6,t,null,e),t.lanes=i,t}function Cm(t){var e=Xn(18,null,null,0);return e.stateNode=t,e}function af(t,e,i){return e=Xn(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var wm=new WeakMap;function di(t,e){if(typeof t=="object"&&t!==null){var i=wm.get(t);return i!==void 0?i:(e={value:t,source:e,stack:te(e)},wm.set(t,e),e)}return{value:t,source:e,stack:te(e)}}var rs=[],ss=0,zl=null,xo=0,pi=[],mi=0,Da=null,Bi=1,Ii="";function sa(t,e){rs[ss++]=xo,rs[ss++]=zl,zl=t,xo=e}function Dm(t,e,i){pi[mi++]=Bi,pi[mi++]=Ii,pi[mi++]=Da,Da=t;var r=Bi;t=Ii;var l=32-On(r)-1;r&=~(1<<l),i+=1;var u=32-On(e)+l;if(30<u){var g=l-l%5;u=(r&(1<<g)-1).toString(32),r>>=g,l-=g,Bi=1<<32-On(e)+l|i<<l|r,Ii=u+t}else Bi=1<<u|i<<l|r,Ii=t}function Pl(t){t.return!==null&&(sa(t,1),Dm(t,1,0))}function rf(t){for(;t===zl;)zl=rs[--ss],rs[ss]=null,xo=rs[--ss],rs[ss]=null;for(;t===Da;)Da=pi[--mi],pi[mi]=null,Ii=pi[--mi],pi[mi]=null,Bi=pi[--mi],pi[mi]=null}function Nm(t,e){pi[mi++]=Bi,pi[mi++]=Ii,pi[mi++]=Da,Bi=e.id,Ii=e.overflow,Da=t}var Sn=null,Xe=null,de=!1,Na=null,gi=!1,sf=Error(s(519));function Ua(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw yo(di(e,t)),sf}function Um(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[bt]=t,e[Nt]=r,i){case"dialog":ve("cancel",e),ve("close",e);break;case"iframe":case"object":case"embed":ve("load",e);break;case"video":case"audio":for(i=0;i<Vo.length;i++)ve(Vo[i],e);break;case"source":ve("error",e);break;case"img":case"image":case"link":ve("error",e),ve("load",e);break;case"details":ve("toggle",e);break;case"input":ve("invalid",e),Xp(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ve("invalid",e);break;case"textarea":ve("invalid",e),qp(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||$_(e.textContent,i)?(r.popover!=null&&(ve("beforetoggle",e),ve("toggle",e)),r.onScroll!=null&&ve("scroll",e),r.onScrollEnd!=null&&ve("scrollend",e),r.onClick!=null&&(e.onclick=Pi),e=!0):e=!1,e||Ua(t,!0)}function Bl(t){for(Sn=t.return;Sn;)switch(Sn.tag){case 5:case 31:case 13:gi=!1;return;case 27:case 3:gi=!0;return;default:Sn=Sn.return}}function os(t){if(t!==Sn)return!1;if(!de)return Bl(t),de=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Ph(t.type,t.memoizedProps)),i=!i),i&&Xe&&Ua(t),Bl(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Xe=vv(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Xe=vv(t)}else e===27?(e=Xe,Wa(t.type)?(t=jh,jh=null,Xe=t):Xe=e):Xe=Sn?vi(t.stateNode.nextSibling):null;return!0}function vr(){Xe=Sn=null,de=!1}function of(){var t=Na;return t!==null&&(Yn===null?Yn=t:Yn.push.apply(Yn,t),Na=null),t}function yo(t){Na===null?Na=[t]:Na.push(t)}var lf=se(null),xr=null,oa=null;function La(t,e,i){Ct(lf,e._currentValue),e._currentValue=i}function la(t){t._currentValue=lf.current,Qt(lf)}function Il(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function cf(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var u=l.dependencies;if(u!==null){var g=l.child;u=u.firstContext;t:for(;u!==null;){var T=u;u=l;for(var O=0;O<e.length;O++)if(T.context===e[O]){u.lanes|=i,T=u.alternate,T!==null&&(T.lanes|=i),Il(u.return,i,t),r||(g=null);break t}u=T.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(s(341));g.lanes|=i,u=g.alternate,u!==null&&(u.lanes|=i),Il(g,i,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,g=l.alternate,g!==null&&(g.lanes|=i),Il(l.return,i,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function yr(t,e,i,r){t=null;for(var l=e,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var T=l.type;ti(l.pendingProps.value,g.value)||(t!==null?t.push(T):t=[T])}}else if(l===A.current){if(g=l.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Us):t=[Us])}l=l.return}return t!==null&&cf(e,t,i,r),e.flags|=262144,t!==null}function Fl(t){for(t=t.firstContext;t!==null;){if(!ti(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Sr(t){xr=t,oa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Rn(t){return Lm(xr,t)}function Hl(t,e){return xr===null&&Sr(t),Lm(t,e)}function Lm(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},oa===null){if(t===null)throw Error(s(308));oa=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else oa=oa.next=e;return i}var Oy=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},zy=o.unstable_scheduleCallback,Py=o.unstable_NormalPriority,on={$$typeof:ut,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function uf(){return{controller:new Oy,data:new Map,refCount:0}}function So(t){t.refCount--,t.refCount===0&&zy(Py,function(){t.controller.abort()})}function Om(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var Mo=null;function By(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Eo=null,ff=0,Mr=0,ls=null;function Iy(t,e){if(Eo===null){var i=Eo=[];ff=0,Mr=Rh(),ls={status:"pending",value:void 0,then:function(r){i.push(r)}}}return ff++,e.then(zm,zm),e}function zm(){if(--ff===0&&(Mo=null,Eo!==null)){ls!==null&&(ls.status="fulfilled");var t=Eo;Eo=null,Mr=0,ls=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Fy(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var Pm=Rt.S;Rt.S=function(t,e){if(C_=k(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&Iy(t,e),Mo!==null)for(var i=As;i!==null;)Om(i,Mo),i=i.next;if(i=t.types,i!==null){for(var r=As;r!==null;)Om(r,i),r=r.next;if(Mr!==0){r=Mo,r===null&&(r=Mo=[]);for(var l=0;l<i.length;l++){var u=i[l];r.indexOf(u)===-1&&r.push(u)}}}Pm!==null&&Pm(t,e)};var Er=se(null);function hf(){var t=Er.current;return t!==null?t:Ve.pooledCache}function Gl(t,e){e===null?Ct(Er,Er.current):Ct(Er,e.pool)}function Bm(){var t=hf();return t===null?null:{parent:on._currentValue,pool:t}}var cs=Error(s(460)),df=Error(s(474)),Vl=Error(s(542)),kl={then:function(){}};function Im(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Fm(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(Pi,Pi),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Gm(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(Pi,Pi);else{if(t=Ve,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Gm(t),t}throw br=e,cs}}function Tr(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(br=i,cs):i}}var br=null;function Hm(){if(br===null)throw Error(s(459));var t=br;return br=null,t}function Gm(t){if(t===cs||t===Vl)throw Error(s(483))}var us=null,To=0;function Xl(t){var e=To;return To+=1,us===null&&(us=[]),Fm(us,t,e)}function Oa(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function jl(t,e){throw e.$$typeof===V?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Vm(t){function e(Y,H){if(t){var $=Y.deletions;$===null?(Y.deletions=[H],Y.flags|=16):$.push(H)}}function i(Y,H){if(!t)return null;for(;H!==null;)e(Y,H),H=H.sibling;return null}function r(Y){for(var H=new Map;Y!==null;)Y.key===null?H.set(Y.index,Y):H.set(Y.key,Y),Y=Y.sibling;return H}function l(Y,H){return Y=ra(Y,H),Y.index=0,Y.sibling=null,Y}function u(Y,H,$){return Y.index=$,t?($=Y.alternate,$!==null?($=$.index,$<H?(Y.flags|=2,H):$):(Y.flags|=134217730,H)):(Y.flags|=1048576,H)}function g(Y){return t&&Y.alternate===null&&(Y.flags|=134217730),Y}function T(Y,H,$,dt){return H===null||H.tag!==6?(H=nf($,Y.mode,dt),H.return=Y,H):(H=l(H,$),H.return=Y,H)}function O(Y,H,$,dt){var Ft=$.type;return Ft===F?(Y=at(Y,H,$.props.children,dt,$.key),Oa(Y,$),Y):H!==null&&(H.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===yt&&Tr(Ft)===H.type)?(H=l(H,$.props),Oa(H,$),H.return=Y,H):(H=Ol($.type,$.key,$.props,null,Y.mode,dt),Oa(H,$),H.return=Y,H)}function W(Y,H,$,dt){return H===null||H.tag!==4||H.stateNode.containerInfo!==$.containerInfo||H.stateNode.implementation!==$.implementation?(H=af($,Y.mode,dt),H.return=Y,H):(H=l(H,$.children||[]),H.return=Y,H)}function at(Y,H,$,dt,Ft){return H===null||H.tag!==7?(H=_r($,Y.mode,dt,Ft),H.return=Y,H):(H=l(H,$),H.return=Y,H)}function pt(Y,H,$){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return H=nf(""+H,Y.mode,$),H.return=Y,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case N:return $=Ol(H.type,H.key,H.props,null,Y.mode,$),Oa($,H),$.return=Y,$;case C:return H=af(H,Y.mode,$),H.return=Y,H;case yt:return H=Tr(H),pt(Y,H,$)}if(Dt(H)||ht(H))return H=_r(H,Y.mode,$,null),H.return=Y,H;if(typeof H.then=="function")return pt(Y,Xl(H),$);if(H.$$typeof===ut)return pt(Y,Hl(Y,H),$);jl(Y,H)}return null}function j(Y,H,$,dt){var Ft=H!==null?H.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return Ft!==null?null:T(Y,H,""+$,dt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case N:return $.key===Ft?O(Y,H,$,dt):null;case C:return $.key===Ft?W(Y,H,$,dt):null;case yt:return $=Tr($),j(Y,H,$,dt)}if(Dt($)||ht($))return Ft!==null?null:at(Y,H,$,dt,null);if(typeof $.then=="function")return j(Y,H,Xl($),dt);if($.$$typeof===ut)return j(Y,H,Hl(Y,$),dt);jl(Y,$)}return null}function et(Y,H,$,dt,Ft){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return Y=Y.get($)||null,T(H,Y,""+dt,Ft);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case N:return Y=Y.get(dt.key===null?$:dt.key)||null,O(H,Y,dt,Ft);case C:return Y=Y.get(dt.key===null?$:dt.key)||null,W(H,Y,dt,Ft);case yt:return dt=Tr(dt),et(Y,H,$,dt,Ft)}if(Dt(dt)||ht(dt))return Y=Y.get($)||null,at(H,Y,dt,Ft,null);if(typeof dt.then=="function")return et(Y,H,$,Xl(dt),Ft);if(dt.$$typeof===ut)return et(Y,H,$,Hl(H,dt),Ft);jl(H,dt)}return null}function wt(Y,H,$,dt){for(var Ft=null,Ee=null,Wt=H,ee=H=0,un=null;Wt!==null&&ee<$.length;ee++){Wt.index>ee?(un=Wt,Wt=null):un=Wt.sibling;var Ae=j(Y,Wt,$[ee],dt);if(Ae===null){Wt===null&&(Wt=un);break}t&&Wt&&Ae.alternate===null&&e(Y,Wt),H=u(Ae,H,ee),Ee===null?Ft=Ae:Ee.sibling=Ae,Ee=Ae,Wt=un}if(ee===$.length)return i(Y,Wt),de&&sa(Y,ee),Ft;if(Wt===null){for(;ee<$.length;ee++)Wt=pt(Y,$[ee],dt),Wt!==null&&(H=u(Wt,H,ee),Ee===null?Ft=Wt:Ee.sibling=Wt,Ee=Wt);return de&&sa(Y,ee),Ft}for(Wt=r(Wt);ee<$.length;ee++)un=et(Wt,Y,ee,$[ee],dt),un!==null&&(t&&(Ae=un.alternate,Ae!==null&&Wt.delete(Ae.key===null?ee:Ae.key)),H=u(un,H,ee),Ee===null?Ft=un:Ee.sibling=un,Ee=un);return t&&Wt.forEach(function($a){return e(Y,$a)}),de&&sa(Y,ee),Ft}function kt(Y,H,$,dt){if($==null)throw Error(s(151));for(var Ft=null,Ee=null,Wt=H,ee=H=0,un=null,Ae=$.next();Wt!==null&&!Ae.done;ee++,Ae=$.next()){Wt.index>ee?(un=Wt,Wt=null):un=Wt.sibling;var $a=j(Y,Wt,Ae.value,dt);if($a===null){Wt===null&&(Wt=un);break}t&&Wt&&$a.alternate===null&&e(Y,Wt),H=u($a,H,ee),Ee===null?Ft=$a:Ee.sibling=$a,Ee=$a,Wt=un}if(Ae.done)return i(Y,Wt),de&&sa(Y,ee),Ft;if(Wt===null){for(;!Ae.done;ee++,Ae=$.next())Ae=pt(Y,Ae.value,dt),Ae!==null&&(H=u(Ae,H,ee),Ee===null?Ft=Ae:Ee.sibling=Ae,Ee=Ae);return de&&sa(Y,ee),Ft}for(Wt=r(Wt);!Ae.done;ee++,Ae=$.next())Ae=et(Wt,Y,ee,Ae.value,dt),Ae!==null&&(t&&(un=Ae.alternate,un!==null&&Wt.delete(un.key===null?ee:un.key)),H=u(Ae,H,ee),Ee===null?Ft=Ae:Ee.sibling=Ae,Ee=Ae);return t&&Wt.forEach(function(xM){return e(Y,xM)}),de&&sa(Y,ee),Ft}function ue(Y,H,$,dt){if(typeof $=="object"&&$!==null&&$.type===F&&$.key===null&&$.props.ref===void 0&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case N:t:{for(var Ft=$.key;H!==null;){if(H.key===Ft){if(Ft=$.type,Ft===F){if(H.tag===7){i(Y,H.sibling),dt=l(H,$.props.children),Oa(dt,$),dt.return=Y,Y=dt;break t}}else if(H.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===yt&&Tr(Ft)===H.type){i(Y,H.sibling),dt=l(H,$.props),Oa(dt,$),dt.return=Y,Y=dt;break t}i(Y,H);break}else e(Y,H);H=H.sibling}$.type===F?(dt=_r($.props.children,Y.mode,dt,$.key),Oa(dt,$),dt.return=Y,Y=dt):(dt=Ol($.type,$.key,$.props,null,Y.mode,dt),Oa(dt,$),dt.return=Y,Y=dt)}return g(Y);case C:t:{for(Ft=$.key;H!==null;){if(H.key===Ft)if(H.tag===4&&H.stateNode.containerInfo===$.containerInfo&&H.stateNode.implementation===$.implementation){i(Y,H.sibling),dt=l(H,$.children||[]),dt.return=Y,Y=dt;break t}else{i(Y,H);break}else e(Y,H);H=H.sibling}dt=af($,Y.mode,dt),dt.return=Y,Y=dt}return g(Y);case yt:return $=Tr($),ue(Y,H,$,dt)}if(Dt($))return wt(Y,H,$,dt);if(ht($)){if(Ft=ht($),typeof Ft!="function")throw Error(s(150));return $=Ft.call($),kt(Y,H,$,dt)}if(typeof $.then=="function")return ue(Y,H,Xl($),dt);if($.$$typeof===ut)return ue(Y,H,Hl(Y,$),dt);jl(Y,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,H!==null&&H.tag===6?(i(Y,H.sibling),dt=l(H,$),dt.return=Y,Y=dt):(i(Y,H),dt=nf($,Y.mode,dt),dt.return=Y,Y=dt),g(Y)):i(Y,H)}return function(Y,H,$,dt){try{To=0;var Ft=ue(Y,H,$,dt);return us=null,Ft}catch(Wt){if(Wt===cs||Wt===Vl)throw Wt;var Ee=Xn(29,Wt,null,Y.mode);return Ee.lanes=dt,Ee.return=Y,Ee}finally{}}}var Ar=Vm(!0),km=Vm(!1),za=!1;function pf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function mf(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Pa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ba(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ne&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=Ll(t),Am(t,null,i),e}return Ul(t,r,e,i),Ll(t)}function bo(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,R(t,i)}}function gf(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,u=null;if(i=i.firstBaseUpdate,i!==null){do{var g={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};u===null?l=u=g:u=u.next=g,i=i.next}while(i!==null);u===null?l=u=e:u=u.next=e}else l=u=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var _f=!1;function Ao(){if(_f){var t=ls;if(t!==null)throw t}}function Ro(t,e,i,r){_f=!1;var l=t.updateQueue;za=!1;var u=l.firstBaseUpdate,g=l.lastBaseUpdate,T=l.shared.pending;if(T!==null){l.shared.pending=null;var O=T,W=O.next;O.next=null,g===null?u=W:g.next=W,g=O;var at=t.alternate;at!==null&&(at=at.updateQueue,T=at.lastBaseUpdate,T!==g&&(T===null?at.firstBaseUpdate=W:T.next=W,at.lastBaseUpdate=O))}if(u!==null){var pt=l.baseState;g=0,at=W=O=null,T=u;do{var j=T.lane&-536870913,et=j!==T.lane;if(et?(Me&j)===j:(r&j)===j){j!==0&&j===Mr&&(_f=!0),at!==null&&(at=at.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var wt=t,kt=T;j=e;var ue=i;switch(kt.tag){case 1:if(wt=kt.payload,typeof wt=="function"){pt=wt.call(ue,pt,j);break t}pt=wt;break t;case 3:wt.flags=wt.flags&-65537|128;case 0:if(wt=kt.payload,j=typeof wt=="function"?wt.call(ue,pt,j):wt,j==null)break t;pt=z({},pt,j);break t;case 2:za=!0}}j=T.callback,j!==null&&(t.flags|=64,et&&(t.flags|=8192),et=l.callbacks,et===null?l.callbacks=[j]:et.push(j))}else et={lane:j,tag:T.tag,payload:T.payload,callback:T.callback,next:null},at===null?(W=at=et,O=pt):at=at.next=et,g|=j;if(T=T.next,T===null){if(T=l.shared.pending,T===null)break;et=T,T=et.next,et.next=null,l.lastBaseUpdate=et,l.shared.pending=null}}while(!0);at===null&&(O=pt),l.baseState=O,l.firstBaseUpdate=W,l.lastBaseUpdate=at,u===null&&(l.shared.lanes=0),Xa|=g,t.lanes=g,t.memoizedState=pt}}function Xm(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function jm(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)Xm(i[t],e)}var Ia=se(null),ql=se(0);function qm(t,e){t=da,Ct(ql,t),Ct(Ia,e),da=t|e.baseLanes}function vf(){Ct(ql,da),Ct(Ia,Ia.current)}function xf(){da=ql.current,Qt(Ia),Qt(ql)}var Cn=se(null),Pn=null;function Fa(t){var e=t.alternate;Ct(wn,wn.current&1),Ct(Cn,t),Pn===null&&(e===null||Ia.current!==null||e.memoizedState!==null)&&(Pn=t)}function yf(t){Ct(wn,wn.current),Ct(Cn,t),Pn===null&&(Pn=t)}function Ym(t){t.tag===22?(Ct(wn,wn.current),Ct(Cn,t),Pn===null&&(Pn=t)):Ha()}function Ha(){Ct(wn,wn.current),Ct(Cn,Cn.current)}function ei(t){Qt(Cn),Pn===t&&(Pn=null),Qt(wn)}var wn=se(0);function Co(t,e){Ct(Cn,Cn.current),Ct(wn,e)}function Sf(t){Qt(wn),Qt(Cn),Pn===t&&(Pn=null)}function Yl(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||kh(i)||Xh(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ca=0,ce=null,Ie=null,ln=null,Wl=!1,fs=!1,Rr=!1,Zl=0,wo=0,hs=null,Hy=0;function $e(){throw Error(s(321))}function Mf(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!ti(t[i],e[i]))return!1;return!0}function Ef(t,e,i,r,l,u){return ca=u,ce=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Rt.H=t===null||t.memoizedState===null?Dg:Ng,Rr=!1,u=i(r,l),Rr=!1,fs&&(u=Zm(e,i,r,l)),Wm(t),u}function Wm(t){Rt.H=nc;var e=Ie!==null&&Ie.next!==null;if(ca=0,ln=Ie=ce=null,Wl=!1,wo=0,hs=null,e)throw Error(s(300));t===null||cn||(t=t.dependencies,t!==null&&Fl(t)&&(cn=!0))}function Zm(t,e,i,r){ce=t;var l=0;do{if(fs&&(hs=null),wo=0,fs=!1,25<=l)throw Error(s(301));if(l+=1,ln=Ie=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Rt.H=Wy,u=e(i,r)}while(fs);return u}function Gy(){var t=Rt.H,e=t.useState()[0];return e=typeof e.then=="function"?Do(e):e,t=t.useState()[0],(Ie!==null?Ie.memoizedState:null)!==t&&(ce.flags|=1024),e}function Tf(){var t=Zl!==0;return Zl=0,t}function bf(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function Af(t){if(Wl){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Wl=!1}ca=0,ln=Ie=ce=null,fs=!1,wo=Zl=0,hs=null}function Hn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?ce.memoizedState=ln=t:ln=ln.next=t,ln}function nn(){if(Ie===null){var t=ce.alternate;t=t!==null?t.memoizedState:null}else t=Ie.next;var e=ln===null?ce.memoizedState:ln.next;if(e!==null)ln=e,Ie=t;else{if(t===null)throw ce.alternate===null?Error(s(467)):Error(s(310));Ie=t,t={memoizedState:Ie.memoizedState,baseState:Ie.baseState,baseQueue:Ie.baseQueue,queue:Ie.queue,next:null},ln===null?ce.memoizedState=ln=t:ln=ln.next=t}return ln}function Kl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Do(t){var e=wo;return wo+=1,hs===null&&(hs=[]),t=Fm(hs,t,e),e=ce,(ln===null?e.memoizedState:ln.next)===null&&(e=e.alternate,Rt.H=e===null||e.memoizedState===null?Dg:Ng),t}function Ql(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Do(t);if(t.$$typeof===K)return;if(t.$$typeof===ut)return Rn(t)}throw Error(s(438,String(t)))}function Rf(t){var e=null,i=ce.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=ce.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=Kl(),ce.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=me;return e.index++,i}function ua(t,e){return typeof e=="function"?e(t):e}function Jl(t){var e=nn();return Cf(e,Ie,t)}function Cf(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,u=r.pending;if(u!==null){if(l!==null){var g=l.next;l.next=u.next,u.next=g}e.baseQueue=l=u,r.pending=null}if(u=t.baseState,l===null)t.memoizedState=u;else{e=l.next;var T=g=null,O=null,W=e,at=!1;do{var pt=W.lane&-536870913;if(pt!==W.lane?(Me&pt)===pt:(ca&pt)===pt){var j=W.revertLane;if(j===0)O!==null&&(O=O.next={lane:0,revertLane:0,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null}),pt===Mr&&(at=!0);else if((ca&j)===j){W=W.next,j===Mr&&(at=!0);continue}else pt={lane:0,revertLane:W.revertLane,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},O===null?(T=O=pt,g=u):O=O.next=pt,ce.lanes|=j,Xa|=j;pt=W.action,Rr&&i(u,pt),u=W.hasEagerState?W.eagerState:i(u,pt)}else j={lane:pt,revertLane:W.revertLane,gesture:W.gesture,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},O===null?(T=O=j,g=u):O=O.next=j,ce.lanes|=pt,Xa|=pt;W=W.next}while(W!==null&&W!==e);if(O===null?g=u:O.next=T,!ti(u,t.memoizedState)&&(cn=!0,at&&(i=ls,i!==null)))throw i;t.memoizedState=u,t.baseState=g,t.baseQueue=O,r.lastRenderedState=u}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function wf(t){var e=nn(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,u=e.memoizedState;if(l!==null){i.pending=null;var g=l=l.next;do u=t(u,g.action),g=g.next;while(g!==l);ti(u,e.memoizedState)||(cn=!0),e.memoizedState=u,e.baseQueue===null&&(e.baseState=u),i.lastRenderedState=u}return[u,r]}function Km(t,e,i){var r=ce,l=nn(),u=de;if(u){if(i===void 0)throw Error(s(407));i=i()}else i=e();var g=!ti((Ie||l).memoizedState,i);if(g&&(l.memoizedState=i,cn=!0),l=l.queue,Uf($m.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||g||ln!==null&&(ln.memoizedState.tag&1)!==0,ds(t?9:8,{destroy:void 0},Jm.bind(null,r,l,i,e),null),t){if(r.flags|=2048,Ve===null)throw Error(s(349));u||(ca&127)!==0||Qm(r,e,i)}return i}function Qm(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=ce.updateQueue,e===null?(e=Kl(),ce.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function Jm(t,e,i,r){e.value=i,e.getSnapshot=r,tg(e)&&eg(t)}function $m(t,e,i){return i(function(){tg(e)&&eg(t)})}function tg(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!ti(t,i)}catch{return!0}}function eg(t){var e=gr(t,2);e!==null&&Wn(e,t,2)}function Df(t){var e=Hn();if(typeof t=="function"){var i=t;if(t=i(),Rr){xn(!0);try{i()}finally{xn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ua,lastRenderedState:t},e}function ng(t,e,i,r){return t.baseState=i,Cf(t,Ie,typeof r=="function"?r:ua)}function Vy(t,e,i,r,l){if(ec(t))throw Error(s(485));if(t=e.action,t!==null){var u={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){u.listeners.push(g)}};Rt.T!==null?i(!0):u.isTransition=!1,r(u),i=e.pending,i===null?(u.next=e.pending=u,ig(e,u)):(u.next=i.next,e.pending=i.next=u)}}function ig(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var u=Rt.T,g={};g.types=u!==null?u.types:null,Rt.T=g;try{var T=i(l,r),O=Rt.S;O!==null&&O(g,T),ag(t,e,T)}catch(W){Nf(t,e,W)}finally{u!==null&&g.types!==null&&(u.types=g.types),Rt.T=u}}else try{u=i(l,r),ag(t,e,u)}catch(W){Nf(t,e,W)}}function ag(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){rg(t,e,r)},function(r){return Nf(t,e,r)}):rg(t,e,i)}function rg(t,e,i){e.status="fulfilled",e.value=i,sg(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,ig(t,i)))}function Nf(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,sg(e),e=e.next;while(e!==r)}t.action=null}function sg(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function og(t,e){return e}function lg(t,e){if(de){var i=Ve.formState;if(i!==null){t:{var r=ce;if(de){if(Xe){e:{for(var l=Xe,u=gi;l.nodeType!==8;){if(!u){l=null;break e}if(l=vi(l.nextSibling),l===null){l=null;break e}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){Xe=vi(l.nextSibling),r=l.data==="F!";break t}}Ua(r)}r=!1}r&&(e=i[0])}}return i=Hn(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:og,lastRenderedState:e},i.queue=r,i=Rg.bind(null,ce,r),r.dispatch=i,r=Df(!1),u=Bf.bind(null,ce,!1,r.queue),r=Hn(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=Vy.bind(null,ce,l,u,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function cg(t){var e=nn();return ug(e,Ie,t)}function ug(t,e,i){if(e=Cf(t,e,og)[0],t=Jl(ua)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=Do(e)}catch(g){throw g===cs?Vl:g}else r=e;e=nn();var l=e.queue,u=l.dispatch;return i!==e.memoizedState&&(ce.flags|=2048,ds(9,{destroy:void 0},ky.bind(null,l,i),null)),[r,u,t]}function ky(t,e){t.action=e}function fg(t){var e=nn(),i=Ie;if(i!==null)return ug(e,i,t);nn(),e=e.memoizedState,i=nn();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function ds(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=ce.updateQueue,e===null&&(e=Kl(),ce.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function hg(){return nn().memoizedState}function $l(t,e,i,r){var l=Hn();ce.flags|=t,l.memoizedState=ds(1|e,{destroy:void 0},i,r===void 0?null:r)}function tc(t,e,i,r){var l=nn();r=r===void 0?null:r;var u=l.memoizedState.inst;Ie!==null&&r!==null&&Mf(r,Ie.memoizedState.deps)?l.memoizedState=ds(e,u,i,r):(ce.flags|=t,l.memoizedState=ds(1|e,u,i,r))}function dg(t,e){$l(8390656,8,t,e)}function Uf(t,e){tc(2048,8,t,e)}function Xy(t){ce.flags|=4;var e=ce.updateQueue;if(e===null)e=Kl(),ce.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function pg(t){var e=nn().memoizedState;return Xy({ref:e,nextImpl:t}),function(){if((Ne&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function mg(t,e){return tc(4,2,t,e)}function gg(t,e){return tc(4,4,t,e)}function _g(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function vg(t,e,i){i=i!=null?i.concat([t]):null,tc(4,4,_g.bind(null,e,t),i)}function Lf(){}function xg(t,e){var i=nn();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&Mf(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function yg(t,e){var i=nn();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&Mf(e,r[1]))return r[0];if(r=t(),Rr){xn(!0);try{t()}finally{xn(!1)}}return i.memoizedState=[r,e],r}function Of(t,e,i){return i===void 0||(ca&1073741824)!==0&&(Me&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=D_(),ce.lanes|=t,Xa|=t,i)}function Sg(t,e,i,r){return ti(i,e)?i:Ia.current!==null?(t=Of(t,i,r),ti(t,e)||(cn=!0),t):(ca&106)===0||(ca&1073741824)!==0&&(Me&261930)===0?(cn=!0,t.memoizedState=i):(t=D_(),ce.lanes|=t,Xa|=t,e)}function Mg(t,e,i,r,l){var u=It.p;It.p=u!==0&&8>u?u:8;var g=Rt.T,T={};T.types=g!==null?g.types:null,Rt.T=T,Bf(t,!1,e,i);try{var O=l(),W=Rt.S;if(W!==null&&W(T,O),O!==null&&typeof O=="object"&&typeof O.then=="function"){var at=Fy(O,r);No(t,e,at,ri(t))}else No(t,e,r,ri(t))}catch(pt){No(t,e,{then:function(){},status:"rejected",reason:pt},ri())}finally{It.p=u,g!==null&&T.types!==null&&(g.types=T.types),Rt.T=g}}function jy(){}function zf(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=Eg(t).queue;Mg(t,l,e,re,i===null?jy:function(){return Tg(t),i(r)})}function Eg(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:re,baseState:re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ua,lastRenderedState:re},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ua,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Tg(t){var e=Eg(t);e.next===null&&(e=t.alternate.memoizedState),No(t,e.next.queue,{},ri())}function Pf(){return Rn(Us)}function bg(){return nn().memoizedState}function Ag(){return nn().memoizedState}function qy(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=ri();t=Pa(i);var r=Ba(e,t,i);r!==null&&(Wn(r,e,i),bo(r,e,i)),e={cache:uf()},t.payload=e;return}e=e.return}}function Yy(t,e,i){var r=ri();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},ec(t)?Cg(e,i):(i=tf(t,e,i,r),i!==null&&(Wn(i,t,r),wg(i,e,r)))}function Rg(t,e,i){var r=ri();No(t,e,i,r)}function No(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(ec(t))Cg(e,l);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=e.lastRenderedReducer,u!==null))try{var g=e.lastRenderedState,T=u(g,i);if(l.hasEagerState=!0,l.eagerState=T,ti(T,g))return Ul(t,e,l,0),Ve===null&&Nl(),!1}catch{}finally{}if(i=tf(t,e,l,r),i!==null)return Wn(i,t,r),wg(i,e,r),!0}return!1}function Bf(t,e,i,r){if(r={lane:2,revertLane:Rh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},ec(t)){if(e)throw Error(s(479))}else e=tf(t,i,r,2),e!==null&&Wn(e,t,2)}function ec(t){var e=t.alternate;return t===ce||e!==null&&e===ce}function Cg(t,e){fs=Wl=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function wg(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,R(t,i)}}var nc={readContext:Rn,use:Ql,useCallback:$e,useContext:$e,useEffect:$e,useImperativeHandle:$e,useLayoutEffect:$e,useInsertionEffect:$e,useMemo:$e,useReducer:$e,useRef:$e,useState:$e,useDebugValue:$e,useDeferredValue:$e,useTransition:$e,useSyncExternalStore:$e,useId:$e,useHostTransitionStatus:$e,useFormState:$e,useActionState:$e,useOptimistic:$e,useMemoCache:$e,useCacheRefresh:$e,useEffectEvent:$e},Dg={readContext:Rn,use:Ql,useCallback:function(t,e){return Hn().memoizedState=[t,e===void 0?null:e],t},useContext:Rn,useEffect:dg,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,$l(4194308,4,_g.bind(null,e,t),i)},useLayoutEffect:function(t,e){return $l(4194308,4,t,e)},useInsertionEffect:function(t,e){$l(4,2,t,e)},useMemo:function(t,e){var i=Hn();e=e===void 0?null:e;var r=t();if(Rr){xn(!0);try{t()}finally{xn(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=Hn();if(i!==void 0){var l=i(e);if(Rr){xn(!0);try{i(e)}finally{xn(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=Yy.bind(null,ce,t),[r.memoizedState,t]},useRef:function(t){var e=Hn();return t={current:t},e.memoizedState=t},useState:function(t){t=Df(t);var e=t.queue,i=Rg.bind(null,ce,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:Lf,useDeferredValue:function(t,e){var i=Hn();return Of(i,t,e)},useTransition:function(){var t=Df(!1);return t=Mg.bind(null,ce,t.queue,!0,!1),Hn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=ce,l=Hn();if(de){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),Ve===null)throw Error(s(349));(Me&127)!==0||Qm(r,e,i)}l.memoizedState=i;var u={value:i,getSnapshot:e};return l.queue=u,dg($m.bind(null,r,u,t),[t]),r.flags|=2048,ds(9,{destroy:void 0},Jm.bind(null,r,u,i,e),null),i},useId:function(){var t=Hn(),e=Ve.identifierPrefix;if(de){var i=Ii,r=Bi;i=(r&~(1<<32-On(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=Zl++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=Hy++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Pf,useFormState:lg,useActionState:lg,useOptimistic:function(t){var e=Hn();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=Bf.bind(null,ce,!0,i),i.dispatch=e,[t,e]},useMemoCache:Rf,useCacheRefresh:function(){return Hn().memoizedState=qy.bind(null,ce)},useEffectEvent:function(t){var e=Hn(),i={impl:t};return e.memoizedState=i,function(){if((Ne&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},Ng={readContext:Rn,use:Ql,useCallback:xg,useContext:Rn,useEffect:Uf,useImperativeHandle:vg,useInsertionEffect:mg,useLayoutEffect:gg,useMemo:yg,useReducer:Jl,useRef:hg,useState:function(){return Jl(ua)},useDebugValue:Lf,useDeferredValue:function(t,e){var i=nn();return Sg(i,Ie.memoizedState,t,e)},useTransition:function(){var t=Jl(ua)[0],e=nn().memoizedState;return[typeof t=="boolean"?t:Do(t),e]},useSyncExternalStore:Km,useId:bg,useHostTransitionStatus:Pf,useFormState:cg,useActionState:cg,useOptimistic:function(t,e){var i=nn();return ng(i,Ie,t,e)},useMemoCache:Rf,useCacheRefresh:Ag,useEffectEvent:pg},Wy={readContext:Rn,use:Ql,useCallback:xg,useContext:Rn,useEffect:Uf,useImperativeHandle:vg,useInsertionEffect:mg,useLayoutEffect:gg,useMemo:yg,useReducer:wf,useRef:hg,useState:function(){return wf(ua)},useDebugValue:Lf,useDeferredValue:function(t,e){var i=nn();return Ie===null?Of(i,t,e):Sg(i,Ie.memoizedState,t,e)},useTransition:function(){var t=wf(ua)[0],e=nn().memoizedState;return[typeof t=="boolean"?t:Do(t),e]},useSyncExternalStore:Km,useId:bg,useHostTransitionStatus:Pf,useFormState:fg,useActionState:fg,useOptimistic:function(t,e){var i=nn();return Ie!==null?ng(i,Ie,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:Rf,useCacheRefresh:Ag,useEffectEvent:pg};function If(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:z({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Ff={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=ri(),l=Pa(r);l.payload=e,i!=null&&(l.callback=i),e=Ba(t,l,r),e!==null&&(Wn(e,t,r),bo(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=ri(),l=Pa(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=Ba(t,l,r),e!==null&&(Wn(e,t,r),bo(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=ri(),r=Pa(i);r.tag=2,e!=null&&(r.callback=e),e=Ba(t,r,i),e!==null&&(Wn(e,t,i),bo(e,t,i))}};function Ug(t,e,i,r,l,u,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,u,g):e.prototype&&e.prototype.isPureReactComponent?!_o(i,r)||!_o(l,u):!0}function Lg(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&Ff.enqueueReplaceState(e,e.state,null)}function Cr(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=z({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function Og(t){Dl(t)}function zg(t){console.error(t)}function Pg(t){Dl(t)}function ic(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function Bg(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Hf(t,e,i){return i=Pa(i),i.tag=3,i.payload={element:null},i.callback=function(){ic(t,e)},i}function Ig(t){return t=Pa(t),t.tag=3,t}function Fg(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var u=r.value;t.payload=function(){return l(u)},t.callback=function(){Bg(e,i,r)}}var g=i.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){Bg(e,i,r),typeof l!="function"&&(ja===null?ja=new Set([this]):ja.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})})}function Zy(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&yr(e,i,l,!0),i=Cn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Pn===null?Tc():i.alternate===null&&tn===0&&(tn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===kl?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),Th(t,r,l)),!1;case 22:return i.flags|=65536,r===kl?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),Th(t,r,l)),!1}throw Error(s(435,i.tag))}return Th(t,r,l),Tc(),!1}if(de)return e=Cn.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==sf&&(t=Error(s(422),{cause:r}),yo(di(t,i)))):(r!==sf&&(e=Error(s(423),{cause:r}),yo(di(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=di(r,i),l=Hf(t.stateNode,r,l),gf(t,l),tn!==4&&(tn=2)),!1;var u=Error(s(520),{cause:r});if(u=di(u,i),Fo===null?Fo=[u]:Fo.push(u),tn!==4&&(tn=2),e===null)return!0;r=di(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=Hf(i.stateNode,r,t),gf(i,t),!1;case 1:if(e=i.type,u=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(ja===null||!ja.has(u))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Ig(l),Fg(l,t,i,r),gf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Gf=Error(s(461)),cn=!1;function mn(t,e,i,r){e.child=t===null?km(e,null,i,r):Ar(e,t.child,i,r)}function Hg(t,e,i,r,l){i=i.render;var u=e.ref;if("ref"in r){var g={};for(var T in r)T!=="ref"&&(g[T]=r[T])}else g=r;return Sr(e),r=Ef(t,e,i,g,u,l),T=Tf(),t!==null&&!cn?(bf(t,e,l),fa(t,e,l)):(de&&T&&Pl(e),e.flags|=1,mn(t,e,r,l),e.child)}function Gg(t,e,i,r,l){if(t===null){var u=i.type;return typeof u=="function"&&!ef(u)&&u.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=u,Vg(t,e,u,r,l)):(t=Ol(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(u=t.child,!Zf(t,l)){var g=u.memoizedProps;if(i=i.compare,i=i!==null?i:_o,i(g,r)&&t.ref===e.ref)return fa(t,e,l)}return e.flags|=1,t=ra(u,r),t.ref=e.ref,t.return=e,e.child=t}function Vg(t,e,i,r,l){if(t!==null){var u=t.memoizedProps;if(_o(u,r)&&t.ref===e.ref)if(cn=!1,e.pendingProps=r=u,Zf(t,l))(t.flags&131072)!==0&&(cn=!0);else return e.lanes=t.lanes,fa(t,e,l)}return Vf(t,e,i,r,l)}function kg(t,e,i,r){var l=r.children,u=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(u=u!==null?u.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~u}else r=0,e.child=null;return Xg(t,e,u,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Gl(e,u!==null?u.cachePool:null),u!==null?qm(e,u):vf(),Ym(e);else return r=e.lanes=536870912,Xg(t,e,u!==null?u.baseLanes|i:i,i,r)}else u!==null?(Gl(e,u.cachePool),qm(e,u),Ha(),e.memoizedState=null):(t!==null&&Gl(e,null),vf(),Ha());return mn(t,e,l,i),e.child}function Uo(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Xg(t,e,i,r,l){var u=hf();return u=u===null?null:{parent:on._currentValue,pool:u},e.memoizedState={baseLanes:i,cachePool:u},t!==null&&Gl(e,null),vf(),Ym(e),t!==null&&yr(t,e,r,!0),e.childLanes=l,null}function ac(t,e){return e=rc({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function jg(t,e,i){return Ar(e,t.child,null,i),t=ac(e,e.pendingProps),t.flags|=2,ei(e),e.memoizedState=null,t}function Ky(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(de){if(r.mode==="hidden")return t=ac(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Uo(null,t);if(yf(e),(t=Xe)?(t=_v(t,gi),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Da!==null?{id:Bi,overflow:Ii}:null,retryLane:536870912,hydrationErrors:null},i=Cm(t),i.return=e,e.child=i,Sn=e,Xe=null)):t=null,t===null)throw Ua(e);return e.lanes=536870912,null}return ac(e,r)}var u=t.memoizedState;if(u!==null){var g=u.dehydrated;if(yf(e),l)if(e.flags&256)e.flags&=-257,e=jg(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(cn||yr(t,e,i,!1),l=(i&t.childLanes)!==0,cn||l){if(Ia.current===null){if(r=Ve,r!==null&&(g=Q(r,i),g!==0&&g!==u.retryLane))throw u.retryLane=g,gr(t,g),Wn(r,t,g),Gf;Tc()}e=jg(t,e,i)}else t=u.treeContext,Xe=vi(g.nextSibling),Sn=e,de=!0,Na=null,gi=!1,t!==null&&Nm(e,t),e=ac(e,r),e.flags|=134221824;return e}return t=ra(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function ps(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function Vf(t,e,i,r,l){return Sr(e),i=Ef(t,e,i,r,void 0,l),r=Tf(),t!==null&&!cn?(bf(t,e,l),fa(t,e,l)):(de&&r&&Pl(e),e.flags|=1,mn(t,e,i,l),e.child)}function qg(t,e,i,r,l,u){return Sr(e),e.updateQueue=null,i=Zm(e,r,i,l),Wm(t),r=Tf(),t!==null&&!cn?(bf(t,e,u),fa(t,e,u)):(de&&r&&Pl(e),e.flags|=1,mn(t,e,i,u),e.child)}function Yg(t,e,i,r,l){if(Sr(e),e.stateNode===null){var u=as,g=i.contextType;typeof g=="object"&&g!==null&&(u=Rn(g)),u=new i(r,u),e.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Ff,e.stateNode=u,u._reactInternals=e,u=e.stateNode,u.props=r,u.state=e.memoizedState,u.refs={},pf(e),g=i.contextType,u.context=typeof g=="object"&&g!==null?Rn(g):as,u.state=e.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(If(e,i,g,r),u.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(g=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),g!==u.state&&Ff.enqueueReplaceState(u,u.state,null),Ro(e,r,u,l),Ao(),u.state=e.memoizedState),typeof u.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){u=e.stateNode;var T=e.memoizedProps,O=Cr(i,T);u.props=O;var W=u.context,at=i.contextType;g=as,typeof at=="object"&&at!==null&&(g=Rn(at));var pt=i.getDerivedStateFromProps;at=typeof pt=="function"||typeof u.getSnapshotBeforeUpdate=="function",T=e.pendingProps!==T,at||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(T||W!==g)&&Lg(e,u,r,g),za=!1;var j=e.memoizedState;u.state=j,Ro(e,r,u,l),Ao(),W=e.memoizedState,T||j!==W||za?(typeof pt=="function"&&(If(e,i,pt,r),W=e.memoizedState),(O=za||Ug(e,i,O,r,j,W,g))?(at||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(e.flags|=4194308)):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=W),u.props=r,u.state=W,u.context=g,r=O):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{u=e.stateNode,mf(t,e),g=e.memoizedProps,at=Cr(i,g),u.props=at,pt=e.pendingProps,j=u.context,W=i.contextType,O=as,typeof W=="object"&&W!==null&&(O=Rn(W)),T=i.getDerivedStateFromProps,(W=typeof T=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(g!==pt||j!==O)&&Lg(e,u,r,O),za=!1,j=e.memoizedState,u.state=j,Ro(e,r,u,l),Ao();var et=e.memoizedState;g!==pt||j!==et||za||t!==null&&t.dependencies!==null&&Fl(t.dependencies)?(typeof T=="function"&&(If(e,i,T,r),et=e.memoizedState),(at=za||Ug(e,i,at,r,j,et,O)||t!==null&&t.dependencies!==null&&Fl(t.dependencies))?(W||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,et,O),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,et,O)),typeof u.componentDidUpdate=="function"&&(e.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&j===t.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&j===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=et),u.props=r,u.state=et,u.context=O,r=at):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&j===t.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&j===t.memoizedState||(e.flags|=1024),r=!1)}return u=r,ps(t,e),r=(e.flags&128)!==0,u||r?(u=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:u.render(),e.flags|=1,t!==null&&r?(e.child=Ar(e,t.child,null,l),e.child=Ar(e,null,i,l)):mn(t,e,i,l),e.memoizedState=u.state,t=e.child):t=fa(t,e,l),t}function Wg(t,e,i,r){return vr(),e.flags|=256,mn(t,e,i,r),e.child}var kf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Xf(t){return{baseLanes:t,cachePool:Bm()}}function jf(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=ai),t}function Zg(t,e,i){var r=e.pendingProps,l=!1,u=(e.flags&128)!==0,g;if((g=u)||(g=t!==null&&t.memoizedState===null?!1:(wn.current&2)!==0),g&&(l=!0,e.flags&=-129),g=(e.flags&32)!==0,e.flags&=-33,t===null){if(de){if(l?Fa(e):Ha(),(t=Xe)?(t=_v(t,gi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Da!==null?{id:Bi,overflow:Ii}:null,retryLane:536870912,hydrationErrors:null},i=Cm(t),i.return=e,e.child=i,Sn=e,Xe=null)):t=null,t===null)throw Ua(e);return Xh(t)?e.lanes=32:e.lanes=536870912,null}return u=r.children,r=r.fallback,l?(Ha(),l=e.mode,u=rc({mode:"hidden",children:u},l),r=_r(r,l,i,null),u.return=e,r.return=e,u.sibling=r,e.child=u,r=e.child,r.memoizedState=Xf(i),r.childLanes=jf(t,g,i),e.memoizedState=kf,Uo(null,r)):(Fa(e),qf(e,u))}var T=t.memoizedState;if(T!==null){var O=T.dehydrated;if(O!==null)return Qy(t,e,u,g,r,O,T,i)}return l?(Ha(),l=r.fallback,u=e.mode,T=t.child,O=T.sibling,r=ra(T,{mode:"hidden",children:r.children}),r.subtreeFlags=T.subtreeFlags&1206910976,O!==null?l=ra(O,l):(l=_r(l,u,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,Uo(null,r),r=e.child,l=t.child.memoizedState,l===null?l=Xf(i):(u=l.cachePool,u!==null?(T=on._currentValue,u=u.parent!==T?{parent:T,pool:T}:u):u=Bm(),l={baseLanes:l.baseLanes|i,cachePool:u}),r.memoizedState=l,r.childLanes=jf(t,g,i),e.memoizedState=kf,Uo(t.child,r)):(Fa(e),i=t.child,t=i.sibling,i=ra(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(g=e.deletions,g===null?(e.deletions=[t],e.flags|=16):g.push(t)),e.child=i,e.memoizedState=null,i)}function qf(t,e){return e=rc({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function rc(t,e){return t=Xn(22,t,null,e),t.lanes=0,t}function sc(t,e,i){return Ar(e,t.child,null,i),t=qf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Qy(t,e,i,r,l,u,g,T){if(i)return e.flags&256?(Fa(e),e.flags&=-257,sc(t,e,T)):e.memoizedState!==null?(Ha(),e.child=t.child,e.flags|=128,null):(Ha(),u=l.fallback,g=e.mode,l=rc({mode:"visible",children:l.children},g),u=_r(u,g,T,null),u.flags|=2,l.return=e,u.return=e,l.sibling=u,e.child=l,Ar(e,t.child,null,T),l=e.child,l.memoizedState=Xf(T),l.childLanes=jf(t,r,T),e.memoizedState=kf,Uo(null,l));if(Fa(e),Xh(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var O=r.dgst;return r=O,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,yo({value:l,source:null,stack:null})),sc(t,e,T)}if(cn||yr(t,e,T,!1),r=(T&t.childLanes)!==0,cn||r){if(Ia.current!==null)return sc(t,e,T);if(r=Ve,r!==null&&(l=Q(r,T),l!==0&&l!==g.retryLane))throw g.retryLane=l,gr(t,l),Wn(r,t,l),Gf;return kh(u)||Tc(),sc(t,e,T)}return kh(u)?(e.flags|=192,e.child=t.child,null):(t=g.treeContext,Xe=vi(u.nextSibling),Sn=e,de=!0,Na=null,gi=!1,t!==null&&Nm(e,t),e=qf(e,l.children),e.flags|=134221824,e)}function Kg(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Il(t.return,e,i)}function Qg(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&Yl(i)===null&&(e=t),t=t.sibling}return e}function oc(t,e,i,r,l,u){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:u}:(g.isBackwards=e,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=i,g.tailMode=l,g.treeForkCount=u)}function Yf(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function Wf(t,e,i){var r=e.pendingProps,l=r.revealOrder,u=r.tail;r=r.children;var g=wn.current;if(e.flags&128)return Co(e,g),null;var T=(g&2)!==0;if(T?(g=g&1|2,e.flags|=128):g&=1,Co(e,g),l==="backwards"&&t!==null?(Yf(t),mn(t,e,r,i),Yf(t)):mn(t,e,r,i),r=de?xo:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Kg(t,i,e);else if(t.tag===19)Kg(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=Qg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,Yf(e)),oc(e,!0,l,null,u,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&Yl(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}oc(e,!0,i,null,u,r);break;case"together":oc(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=Qg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),oc(e,!1,l,i,u,r)}return e.child}function Jg(t,e,i){var r=e.pendingProps;return La(e,e.type,r.value),mn(t,e,r.children,i),e.child}function fa(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),Xa|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(yr(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=ra(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=ra(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function Zf(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Fl(t)))}function Jy(t,e,i){switch(e.tag){case 3:it(e,e.stateNode.containerInfo),La(e,on,t.memoizedState.cache),vr();break;case 27:case 5:St(e);break;case 4:it(e,e.stateNode.containerInfo);break;case 10:La(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,yf(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return Fa(e),e.flags|=128,null;r=yr(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?Zg(t,e,i):(Fa(e),t=fa(t,e,i),t!==null?t.sibling:null)}Fa(e);break;case 19:if(e.flags&128)return Wf(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(yr(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return Wf(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Co(e,wn.current),r)break;return null;case 22:return e.lanes=0,kg(t,e,i,e.pendingProps);case 24:La(e,on,t.memoizedState.cache)}return fa(t,e,i)}function $g(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)cn=!0;else{if(!Zf(t,i)&&(e.flags&128)===0)return cn=!1,Jy(t,e,i);cn=(t.flags&131072)!==0}else cn=!1,de&&(e.flags&1048576)!==0&&Dm(e,xo,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=Tr(e.elementType),e.type=t,typeof t=="function")ef(t)?(r=Cr(t,r),e.tag=1,e=Yg(null,e,t,r,i)):(e.tag=0,e=Vf(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===X){e.tag=11,e=Hg(null,e,t,r,i);break t}else if(l===xt){e.tag=14,e=Gg(null,e,t,r,i);break t}else if(l===ut){e.tag=10,e.type=t,e=Jg(null,e,i);break t}}throw e=Vt(t)||t,Error(s(306,e,""))}}return e;case 0:return Vf(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=Cr(r,e.pendingProps),Yg(t,e,r,l,i);case 3:t:{if(it(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var u=e.memoizedState;l=u.element,mf(t,e),Ro(e,r,null,i);var g=e.memoizedState;if(r=g.cache,La(e,on,r),r!==u.cache&&cf(e,[on],i,!0),Ao(),r=g.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:g.cache},e.updateQueue.baseState=u,e.memoizedState=u,e.flags&256){e=Wg(t,e,r,i);break t}else if(r!==l){l=di(Error(s(424)),e),yo(l),e=Wg(t,e,r,i);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Xe=vi(t.firstChild),Sn=e,de=!0,Na=null,gi=!0,i=km(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(vr(),r===l){e=fa(t,e,i);break t}mn(t,e,r,i)}e=e.child}return e;case 26:return ps(t,e),t===null?(i=Tv(e.type,null,e.pendingProps,null))?e.memoizedState=i:de||(e.stateNode=iv(e.type,e.pendingProps,L.current,e)):e.memoizedState=Tv(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return St(e),t===null&&de&&(r=e.stateNode=yv(e.type,e.pendingProps,L.current),Sn=e,gi=!0,l=Xe,Wa(e.type)?(jh=l,Xe=vi(r.firstChild)):Xe=l),mn(t,e,e.pendingProps.children,i),ps(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&de&&((l=r=Xe)&&(r=qS(r,e.type,e.pendingProps,gi),r!==null?(e.stateNode=r,Sn=e,Xe=vi(r.firstChild),gi=!1,l=!0):l=!1),l||Ua(e)),St(e),l=e.type,u=e.pendingProps,g=t!==null?t.memoizedProps:null,r=u.children,Ph(l,u)?r=null:g!==null&&Ph(l,g)&&(e.flags|=32),e.memoizedState!==null&&(l=Ef(t,e,Gy,null,null,i),Us._currentValue=l),ps(t,e),mn(t,e,r,i),e.child;case 6:return t===null&&de&&((t=i=Xe)&&(i=YS(i,e.pendingProps,gi),i!==null?(e.stateNode=i,Sn=e,Xe=null,t=!0):t=!1),t||Ua(e)),null;case 13:return Zg(t,e,i);case 4:return it(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Ar(e,null,r,i):mn(t,e,r,i),e.child;case 11:return Hg(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,ps(t,e),mn(t,e,r,i),e.child;case 8:return mn(t,e,e.pendingProps.children,i),e.child;case 12:return mn(t,e,e.pendingProps.children,i),e.child;case 10:return Jg(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,Sr(e),l=Rn(l),r=r(l),e.flags|=1,mn(t,e,r,i),e.child;case 14:return Gg(t,e,e.type,e.pendingProps,i);case 15:return Vg(t,e,e.type,e.pendingProps,i);case 19:return Wf(t,e,i);case 31:return Ky(t,e,i);case 22:return kg(t,e,i,e.pendingProps);case 24:return Sr(e),r=Rn(on),t===null?(l=hf(),l===null&&(l=Ve,u=uf(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=i),l=u),e.memoizedState={parent:r,cache:l},pf(e),La(e,on,l)):((t.lanes&i)!==0&&(mf(t,e),Ro(e,null,null,i),Ao()),l=t.memoizedState,u=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),La(e,on,r)):(r=u.cache,La(e,on,r),r!==l.cache&&cf(e,[on],i,!0))),mn(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:de&&Pl(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:ps(t,e),mn(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function ha(t){t.flags|=4}function Kf(t,e,i,r,l){var u;if((u=(t.mode&32)!==0)&&(u=i===null?Cv(e,r):Cv(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),u){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(O_())t.flags|=8192;else throw br=kl,df}else t.flags&=-16777217}function t_(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!wv(e))if(O_())t.flags|=8192;else throw br=kl,df}function lc(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?xl():536870912,t.lanes|=e,xs|=e)}function Lo(t,e){if(!de)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function je(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function $y(t,e,i){var r=e.pendingProps;switch(rf(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return je(e),null;case 1:return je(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),la(on),gt(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(os(e)?ha(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,of())),je(e),null;case 26:var l=e.type,u=e.memoizedState;return t===null?(ha(e),u!==null?(je(e),t_(e,u)):(je(e),Kf(e,l,null,r,i))):u?u!==t.memoizedState?(ha(e),je(e),t_(e,u)):(je(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&ha(e),je(e),Kf(e,l,t,r,i)),null;case 27:if(mt(e),i=L.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ha(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return je(e),e.subtreeFlags&=-33554433,null}t=ye.current,os(e)?Um(e):(t=yv(l,r,i),e.stateNode=t,ha(e))}return je(e),e.subtreeFlags&=-33554433,null;case 5:if(mt(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ha(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return je(e),e.subtreeFlags&=-33554433,null}if(u=ye.current,os(e))Um(e);else{var g=Xo(L.current);switch(u){case 1:u=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=g.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?g.createElement(l,{is:r.is}):g.createElement(l)}}u[bt]=e,u[Nt]=r;t:for(g=e.child;g!==null;){if(g.tag===5||g.tag===6)u.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===e)break t;for(;g.sibling===null;){if(g.return===null||g.return===e)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}e.stateNode=u;t:switch(Nn(u,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ha(e)}}return je(e),e.subtreeFlags&=-33554433,Kf(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&ha(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=L.current,os(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=Sn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[bt]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||$_(t.nodeValue,i)),t||Ua(e,!0)}else t=Xo(t).createTextNode(r),t[bt]=e,e.stateNode=t}return je(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=os(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[bt]=e}else vr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;je(e),t=!1}else i=of(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?(ei(e),e):(ei(e),null);if((e.flags&128)!==0)throw Error(s(558))}return je(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=os(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[bt]=e}else vr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;je(e),l=!1}else l=of(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(ei(e),e):(ei(e),null)}return ei(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),lc(e,e.updateQueue),je(e),null);case 4:return gt(),t===null&&Nh(e.stateNode.containerInfo),e.flags|=67108864,je(e),null;case 10:return la(e.type),je(e),null;case 19:if(Sf(e),r=e.memoizedState,r===null)return je(e),null;if(l=(e.flags&128)!==0,u=r.rendering,u===null)if(l)Lo(r,!1);else{if(tn!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(u=Yl(t),u!==null){for(e.flags|=128,Lo(r,!1),t=u.updateQueue,e.updateQueue=t,lc(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)Rm(i,t),i=i.sibling;return Co(e,wn.current&1|2),de&&sa(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&k()>yc&&(e.flags|=128,l=!0,Lo(r,!1),e.lanes=4194304)}else{if(!l)if(t=Yl(u),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,lc(e,t),Lo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!de)return je(e),null}else 2*k()-r.renderingStartTime>yc&&i!==536870912&&(e.flags|=128,l=!0,Lo(r,!1),e.lanes=4194304);r.isBackwards?(u.sibling=e.child,e.child=u):(t=r.last,t!==null?t.sibling=u:e.child=u,r.last=u)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=k(),t.sibling=null,u=wn.current,u=l?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||de?Co(e,u):(i=u,Ct(Cn,e),Ct(wn,i),Pn===null&&(Pn=e)),de&&sa(e,r.treeForkCount),t}return je(e),null;case 22:case 23:return ei(e),xf(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&(je(e),e.subtreeFlags&6&&(e.flags|=8192)):je(e),i=e.updateQueue,i!==null&&lc(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&Qt(Er),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),la(on),je(e),null;case 25:return null;case 30:return e.flags|=33554432,je(e),null}throw Error(s(156,e.tag))}function tS(t,e){switch(rf(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return la(on),gt(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return mt(e),null;case 31:if(e.memoizedState!==null){if(ei(e),e.alternate===null)throw Error(s(340));vr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(ei(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));vr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Sf(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return gt(),null;case 10:return la(e.type),null;case 22:case 23:return ei(e),xf(),t!==null&&Qt(Er),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return la(on),null;case 25:return null;default:return null}}function e_(t,e){switch(rf(e),e.tag){case 3:la(on),gt();break;case 26:case 27:case 5:mt(e);break;case 4:gt();break;case 31:e.memoizedState!==null&&ei(e);break;case 13:ei(e);break;case 19:Sf(e);break;case 10:la(e.type);break;case 22:case 23:ei(e),xf(),t!==null&&Qt(Er);break;case 24:la(on)}}function Oo(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var u=i.create,g=i.inst;r=u(),g.destroy=r}i=i.next}while(i!==l)}}catch(T){ze(e,e.return,T)}}function Ga(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var u=l.next;r=u;do{if((r.tag&t)===t){var g=r.inst,T=g.destroy;if(T!==void 0){g.destroy=void 0,l=e;var O=i,W=T;try{W()}catch(at){ze(l,O,at)}}}r=r.next}while(r!==u)}}catch(at){ze(e,e.return,at)}}function n_(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{jm(e,i)}catch(r){ze(t,t.return,r)}}}function i_(t,e,i){i.props=Cr(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){ze(t,e,r)}}function Fi(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,u=ia(t.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=uv(u)),r=l.ref;break;case 7:if(t.stateNode===null){var g=new si(t);m(t.child,!1,XS,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(T){ze(t,e,T)}}function Dn(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){ze(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){ze(t,e,l)}else i.current=null}function cc(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)gv(t.stateNode,e[i])}function a_(t){for(var e=t.return;e!==null&&(Jf(e)&&gv(t.stateNode,e.stateNode),!Qf(e));)e=e.return}function zo(t){for(var e=t.return;e!==null&&(Jf(e)&&jS(t.stateNode,e.stateNode),!Qf(e));)e=e.return}function Qf(t){return t.tag===5||t.tag===3||t.tag===27}function Jf(t){return t&&t.tag===7&&t.stateNode!==null}function $f(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){ze(t,t.return,l)}}function th(t,e,i){try{var r=t.stateNode;AS(r,t.type,i,e),r[Nt]=e}catch(l){ze(t,t.return,l)}}function r_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Wa(t.type)||t.tag===4}function eh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||r_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Wa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function nh(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=Pi)),cc(t,r),Ce=!0;else if(l!==4&&(l===27&&(cc(t,r),r=null,Wa(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(nh(t,e,i,r),t=t.sibling;t!==null;)nh(t,e,i,r),t=t.sibling}function uc(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),cc(t,r),Ce=!0;else if(l!==4&&(l===27&&(cc(t,r),r=null,Wa(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(uc(t,e,i,r),t=t.sibling;t!==null;)uc(t,e,i,r),t=t.sibling}function s_(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);Nn(e,r,i),e[bt]=t,e[Nt]=i}catch(u){ze(t,t.return,u)}}var fc=!1,ni=null;function o_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(fc=!0)}var Hi=null;function l_(){var t=Hi;return Hi=null,t}var jn=0;function ms(t,e,i,r,l){return jn=0,c_(t.child,e,i,r,l)}function c_(t,e,i,r,l){for(var u=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var T=Fh(g);r.push(T),T.view&&(u=!0)}else u||Fh(g).view&&(u=!0);fc=!0,lv(g,jn===0?e:e+"_"+jn,i),jn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||c_(t.child,e,i,r,l)&&(u=!0));t=t.sibling}return u}function Gi(t,e){for(;t!==null;)t.tag===5?cv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Gi(t.child,e)),t=t.sibling}function hc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(hc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=aa(e.default,e.share),e!=="none"&&(ms(t,i,e,null,!1)||Gi(t.child,!1))}t=t.sibling}}function ih(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=ia(r,i),u=aa(r.default,i.paired?r.share:r.enter);u!=="none"?ms(t,l,u,null,!1)?(hc(t),i.paired||e||Es(t,r.onEnter)):Gi(t.child,!1):hc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ih(t,e),t=t.sibling;else hc(t)}function ah(t){if(ni!==null&&ni.size!==0){var e=ni;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var u=aa(i.default,i.share);if(u!=="none"&&(ms(t,r,u,null,!1)?(u=t.stateNode,l.paired=u,u.paired=l,Es(t,i.onShare)):Gi(t.child,!1)),e.delete(r),e.size===0)break}}}ah(t)}t=t.sibling}}}function rh(t){if(t.tag===30){var e=t.memoizedProps,i=ia(e,t.stateNode),r=ni!==null?ni.get(i):void 0,l=aa(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(ms(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,ni.delete(i),Es(t,e.onShare)):Es(t,e.onExit):Gi(t.child,!1)),ni!==null&&ah(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)rh(t),t=t.sibling;else ni!==null&&ah(t)}function u_(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=ia(e,t.stateNode);e=aa(e.default,e.update),t.flags&=-5,e!=="none"&&ms(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&u_(t);t=t.sibling}}function sh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Gi(t.child,!1))}sh(t)}t=t.sibling}}function dc(t){if(t.tag===30)t.stateNode.paired=null,Gi(t.child,!1),sh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)dc(t),t=t.sibling;else sh(t)}function f_(t){for(t=t.child;t!==null;)t.tag===30?Gi(t.child,!1):(t.subtreeFlags&33554432)!==0&&f_(t),t=t.sibling}function oh(t,e,i,r,l,u,g){for(var T=!1;e!==null;){if(e.tag===5){var O=e.stateNode;if(u!==null&&jn<u.length){var W=u[jn],at=Fh(O);(W.view||at.view)&&(T=!0);var pt;if(pt=(t.flags&4)===0)if(at.clip)pt=!0;else{pt=W.rect;var j=at.rect;pt=pt.y!==j.y||pt.x!==j.x||pt.height!==j.height||pt.width!==j.width}pt&&(t.flags|=4),at.abs?at=!W.abs:(W=W.rect,at=at.rect,at=W.height!==at.height||W.width!==at.width),at&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&lv(O,jn===0?i:i+"_"+jn,l),T&&(t.flags&4)!==0||(Hi===null&&(Hi=[]),Hi.push(O,jn===0?r:r+"_"+jn,e.memoizedProps)),jn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&g?t.flags|=e.flags&32:oh(t,e.child,i,r,l,u,g)&&(T=!0));e=e.sibling}return T}function h_(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=ia(i,r),u=aa(i.default,i.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var T=t.child;jn=0,l=oh(r,T,l,l,u,g,!1),(t.flags&4)!==0&&l&&Es(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&h_(t);t=t.sibling}}var Mn=!1,Ue=!1,Vi=!1,lh=!1,d_=typeof WeakSet=="function"?WeakSet:Set,En=null,ki=!1,Po=!1,pc=!1,ch=!1;function eS(t,e,i){if(t=t.containerInfo,Oh=Ls,t=_m(t),Wu(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var u=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var T=0,O=-1,W=-1,at=0,pt=0,j=t,et=null;e:for(;;){for(var wt;j!==r||u!==0&&j.nodeType!==3||(O=T+u),j!==g||l!==0&&j.nodeType!==3||(W=T+l),j.nodeType===3&&(T+=j.nodeValue.length),(wt=j.firstChild)!==null;)et=j,j=wt;for(;;){if(j===t)break e;if(et===r&&++at===u&&(O=T),et===g&&++pt===l&&(W=T),(wt=j.nextSibling)!==null)break;j=et,et=j.parentNode}j=wt}r=O===-1||W===-1?null:{start:O,end:W}}else r=null}r=r||{start:0,end:0}}else r=null;for(zh={focusedElem:t,selectionRange:r},Ls=!1,i=(i&335544064)===i,En=e,e=i?9270:1024;En!==null;){if(t=En,i&&(r=t.deletions,r!==null))for(u=0;u<r.length;u++)i&&rh(r[u]);if(t.alternate===null&&(t.flags&2)!==0)i&&o_(t),mc(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&rh(r),mc(i);continue}else if(r!==null&&r.memoizedState!==null){i&&o_(t),mc(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,En=r):(i&&u_(t),mc(i))}}ni=null}function mc(t){for(;En!==null;){var e=En,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var u=e.stateNode;try{var g=Cr(e.type,l);i=u.getSnapshotBeforeUpdate(g,r),u.__reactInternalSnapshotBeforeUpdate=i}catch(T){ze(e,e.return,T)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)Vh(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Vh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=ia(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=aa(l.default,l.update),l!=="none"&&ms(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,En=r;break}En=e.return}}function p_(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:Xi(t,i),r&4&&Oo(5,i);break;case 1:if(Xi(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(g){ze(i,i.return,g)}else{var l=Cr(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(g){ze(i,i.return,g)}}r&64&&n_(i),r&512&&Fi(i,i.return);break;case 3:if(Xi(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{jm(t,e)}catch(g){ze(i,i.return,g)}}break;case 27:e===null&&r&4&&s_(i);case 26:case 5:Xi(t,i),e===null&&r&4&&$f(i),r&512&&Fi(i,i.return);break;case 12:Xi(t,i);break;case 31:Xi(t,i),r&4&&v_(t,i);break;case 13:Xi(t,i),r&4&&x_(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=dS.bind(null,i),WS(t,i))));break;case 22:if(r=i.memoizedState!==null||Mn,!r){var u=e!==null&&e.memoizedState!==null||Ue;e=Mn,l=Ue,Mn=r,(Ue=u)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Ai(t,i,r)):Xi(t,i),Mn=e,Ue=l}break;case 30:Xi(t,i),r&512&&Fi(i,i.return);break;case 7:r&512&&Fi(i,i.return);default:Xi(t,i)}}function uh(t,e){for(t=t.child;t!==null;)m_(t,e),t=t.sibling}function m_(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,u=t.memoizedProps.style,g=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(O){ze(t,t.return,O)}fh(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,Ce=!0}catch(O){ze(t,t.return,O)}break;case 18:try{var T=t.stateNode;e?ov(T,!0):ov(t.stateNode,!1)}catch(O){ze(t,t.return,O)}break;case 22:case 23:t.memoizedState===null&&uh(t,e);break;default:uh(t,e)}}function fh(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:m_(i,r);break t;case 22:i.memoizedState===null&&fh(i,r);break t;default:fh(i,r)}}t=t.sibling}}function g_(t){var e=t.alternate;e!==null&&(t.alternate=null,g_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&ge(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Ke=null,qn=!1;function Ti(t,e,i){for(i=i.child;i!==null;)__(t,e,i),i=i.sibling}function __(t,e,i){if(qe&&typeof qe.onCommitFiberUnmount=="function")try{qe.onCommitFiberUnmount(Te,i)}catch{}switch(i.tag){case 26:Ue||Dn(i,e),Ti(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Ue&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Ue||Dn(i,e),zo(i);var r=Ke,l=qn;Wa(i.type)&&(Ke=i.stateNode,qn=!1),Ti(t,e,i),Sv(i.stateNode,i.type,i.memoizedProps),Ke=r,qn=l;break;case 5:Ue||Dn(i,e),zo(i);case 6:if(i.tag===6&&zo(i),r=Ke,l=qn,Ke=null,Ti(t,e,i),Ke=r,qn=l,Ke!==null)if(qn)try{(Ke.nodeType===9?Ke.body:Ke.nodeName==="HTML"?Ke.ownerDocument.body:Ke).removeChild(i.stateNode),Ce=!0}catch(u){ze(i,e,u)}else try{Ke.removeChild(i.stateNode),Ce=!0}catch(u){ze(i,e,u)}break;case 18:Ke!==null&&(qn?(t=Ke,sv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Os(t)):sv(Ke,i.stateNode));break;case 4:r=Ke,l=qn,Ke=i.stateNode.containerInfo,qn=!0,Ti(t,e,i),Ke=r,qn=l;break;case 0:case 11:case 14:case 15:Ga(2,i,e),Ue||Ga(4,i,e),Ti(t,e,i);break;case 1:Ue||(Dn(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&i_(i,e,r)),Ti(t,e,i);break;case 21:Ti(t,e,i);break;case 22:Ue=(r=Ue)||i.memoizedState!==null,Ti(t,e,i),Ue=r;break;case 30:Dn(i,e),Ti(t,e,i);break;case 7:Ue||Dn(i,e),Ti(t,e,i);break;default:Ti(t,e,i)}}function v_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Os(t)}catch(i){ze(e,e.return,i)}}}function x_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Os(t)}catch(i){ze(e,e.return,i)}}function nS(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new d_),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new d_),e;default:throw Error(s(435,t.tag))}}function gc(t,e){var i=nS(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=pS.bind(null,t,r);r.then(l,l)}})}function Gn(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var u=r[l],g=t,T=e,O=T;t:for(;O!==null;){switch(O.tag){case 27:if(Wa(O.type)){Ke=O.stateNode,qn=!1;break t}break;case 5:Ke=O.stateNode,qn=!1;break t;case 3:case 4:Ke=O.stateNode.containerInfo,qn=!0;break t}O=O.return}if(Ke===null)throw Error(s(160));__(g,T,u),Ke=null,qn=!1,g=u.alternate,g!==null&&(g.return=null),u.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)y_(e,t,i),e=e.sibling}var bi=null;function y_(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var g=r[u];g.ref.impl=g.nextImpl}Gn(e,t,i),Vn(t),l&4&&(Ga(3,t,t.return),Oo(3,t),Ga(5,t,t.return));break;case 1:Gn(e,t,i),Vn(t),l&512&&(Ue||r===null||Dn(r,r.return)),l&64&&Mn&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(u=bi,Gn(e,t,i),Vn(t),l&512&&(Ue||r===null||Dn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Mn)t.stateNode=iv(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=u.ownerDocument||u;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[ke]||r[bt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),Nn(r,e,i),r[bt]=t,Ye(r),e=r;break t;case"link":if(u=Rv("link","href",l).get(e+(i.href||""))){for(g=0;g<u.length;g++)if(r=u[g],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){u.splice(g,1);break e}}r=l.createElement(e),Nn(r,e,i),l.head.appendChild(r);break;case"meta":if(u=Rv("meta","content",l).get(e+(i.content||""))){for(g=0;g<u.length;g++)if(r=u[g],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){u.splice(g,1);break e}}r=l.createElement(e),Nn(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[bt]=t,Ye(r),e=r}t.stateNode=e}else Mn||Zh(u,t.type,t.stateNode);else t.stateNode=Av(u,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||Ue||e.parentNode.removeChild(e)):l.count--,i===null?Mn||Zh(u,t.type,t.stateNode):Av(u,i,t.memoizedProps)):i===null&&t.stateNode!==null&&th(t,t.memoizedProps,r.memoizedProps);break;case 27:Gn(e,t,i),Vn(t),l&512&&(Ue||r===null||Dn(r,r.return)),r!==null&&l&4&&th(t,t.memoizedProps,r.memoizedProps);break;case 5:if(u=Vi,Vi=!1,Gn(e,t,i),Vi=u,Vn(t),l&512&&(Ue||r===null||Dn(r,r.return)),t.flags&32){e=t.stateNode;try{Qr(e,""),Ce=!0}catch(at){ze(t,t.return,at)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,th(t,e,r!==null?r.memoizedProps:e)),l&1024&&(lh=!0);break;case 6:if(Gn(e,t,i),Vn(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,Ce=!0}catch(at){ze(t,t.return,at)}}break;case 3:if(Ce=!1,Nc=null,u=bi,bi=jo(e.containerInfo),Gn(e,t,i),bi=u,Vn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Os(e.containerInfo)}catch(at){ze(t,t.return,at)}lh&&(lh=!1,S_(t)),Ce=!1;break;case 4:l=Vi,Vi=Mn,r=Gp(),u=bi,bi=jo(t.stateNode.containerInfo),Gn(e,t,i),Vn(t),bi=u,Ce&&Po&&(pc=!0),Ce=r,Vi=l;break;case 12:Gn(e,t,i),Vn(t);break;case 31:Gn(e,t,i),Vn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,gc(t,e)));break;case 13:Gn(e,t,i),Vn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(xc=k()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,gc(t,e)));break;case 22:u=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var T=Mn,O=Ue,W=Vi;Mn=T||u,Vi=W||u,Ue=O||g,Gn(e,t,i),Ue=O,Vi=W,Mn=T,Vn(t),l&8192&&(e=t.stateNode,e._visibility=u?e._visibility&-2:e._visibility|1,!u||r===null||g||Mn||Ue||(e=g||Ue,i=Mn,r=Ue,Mn=u||Mn,Ue=e,Va(t,2),Mn=i,Ue=r),!u&&Vi||uh(t,u)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,gc(t,i))));break;case 19:Gn(e,t,i),Vn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,gc(t,e)));break;case 30:l&512&&(Ue||r===null||Dn(r,r.return)),l=Gp(),u=Po,g=(i&335544064)===i,T=t.memoizedProps,Po=g&&aa(T.default,T.update)!=="none",Gn(e,t,i),Vn(t),g&&r!==null&&Ce&&(t.flags|=4),Po=u,Ce=l;break;case 21:break;case 7:l&512&&(Ue||r===null||Dn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Gn(e,t,i),Vn(t)}}function Vn(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(r_(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(Jf(l)){var u=l.stateNode;r===null?r=[u]:r.push(u)}if(Qf(l))break;l=l.return}var g=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var T=i.stateNode,O=eh(t);uc(t,O,T,g);break;case 5:var W=i.stateNode;i.flags&32&&(Qr(W,""),i.flags&=-33);var at=eh(t);uc(t,at,W,g);break;case 3:case 4:var pt=i.stateNode.containerInfo,j=eh(t);nh(t,j,pt,g);break;default:throw Error(s(161))}}catch(et){ze(t,t.return,et)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function S_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;S_(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Ls=!0,e.reset(),Ls=!1),t=t.sibling}}function gs(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)M_(e,t),e=e.sibling;else h_(e)}function M_(t,e){var i=t.alternate;if(i===null)ih(t,!1);else switch(t.tag){case 3:if(ch=ki=!1,l_(),gs(e,t),!ki&&!pc){if(t=Hi,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];cv(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ch=!0}Hi=null;break;case 5:gs(e,t);break;case 4:r=ki,ki=!1,gs(e,t),ki&&(pc=!0),ki=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?ih(t,!1):gs(e,t));break;case 30:r=ki,l=l_(),ki=!1,gs(e,t),ki&&(t.flags|=4);var u=t.memoizedProps,g=t.stateNode;e=ia(u,g),g=ia(i.memoizedProps,g);var T=aa(u.default,u.update);T==="none"?e=!1:(u=i.memoizedState,i.memoizedState=null,i=t.child,jn=0,e=oh(t,i,e,g,T,u,!0),jn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(Es(t,t.memoizedProps.onUpdate),Hi=l):l!==null&&(l.push.apply(l,Hi),Hi=l),ki=(t.flags&32)!==0?!0:r;break;default:gs(e,t)}}function Xi(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)p_(t,e.alternate,e),e=e.sibling}function Va(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:Ga(4,i,i.return),Va(i,r);break;case 1:Dn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&i_(i,i.return,l),Va(i,r);break;case 27:(r&2)!==0&&Sv(i.stateNode,i.type,i.memoizedProps);case 5:Dn(i,i.return),i.tag!==5&&i.tag!==27||zo(i),Va(i,r);break;case 6:zo(i);break;case 26:Dn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Ue||l.parentNode.removeChild(l),Va(i,r);break;case 22:i.memoizedState===null&&Va(i,r);break;case 30:Dn(i,i.return),Va(i,r);break;case 7:Dn(i,i.return);default:Va(i,r)}t=t.sibling}}function Ai(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,u=e,g=u.flags,T=(i&1)!==0;switch(u.tag){case 0:case 11:case 15:Ai(l,u,i),Oo(4,u);break;case 1:if(Ai(l,u,i),r=u,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(at){ze(r,r.return,at)}if(r=u,l=r.updateQueue,l!==null){var O=r.stateNode;try{var W=l.shared.hiddenCallbacks;if(W!==null)for(l.shared.hiddenCallbacks=null,l=0;l<W.length;l++)Xm(W[l],O)}catch(at){ze(r,r.return,at)}}T&&g&64&&n_(u),Fi(u,u.return);break;case 27:(i&2)!==0&&s_(u);case 5:u.tag!==5&&u.tag!==27||a_(u),Ai(l,u,i),T&&r===null&&g&4&&$f(u),Fi(u,u.return);break;case 6:a_(u);break;case 26:O=u.stateNode,u.memoizedState!==null||O===null||Mn||Zh(jo(O.ownerDocument),u.type,O),Ai(l,u,i),T&&r===null&&g&4&&$f(u),Fi(u,u.return);break;case 12:Ai(l,u,i);break;case 31:Ai(l,u,i),T&&g&4&&v_(l,u);break;case 13:Ai(l,u,i),T&&g&4&&x_(l,u);break;case 22:u.memoizedState===null&&Ai(l,u,i),Fi(u,u.return);break;case 30:Ai(l,u,i),Fi(u,u.return);break;case 7:Fi(u,u.return);default:Ai(l,u,i)}e=e.sibling}}function hh(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&So(i))}function dh(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&So(t))}function _i(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)E_(t,e,i,r),e=e.sibling;else l&&f_(e)}function E_(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&dc(e);var u=e.flags;switch(e.tag){case 0:case 11:case 15:_i(t,e,i,r),u&2048&&Oo(9,e);break;case 1:_i(t,e,i,r);break;case 3:_i(t,e,i,r),l&&ch&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,e.alternate!==null&&(u=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==u&&(e.refCount++,u!=null&&So(u)));break;case 12:if(u&2048){_i(t,e,i,r),u=e.stateNode;try{var g=e.memoizedProps,T=g.id,O=g.onPostCommit;typeof O=="function"&&O(T,e.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(W){ze(e,e.return,W)}}else _i(t,e,i,r);break;case 31:_i(t,e,i,r);break;case 13:_i(t,e,i,r);break;case 23:break;case 22:g=e.stateNode,T=e.alternate,e.memoizedState!==null?(l&&T!==null&&T.memoizedState===null&&dc(T),g._visibility&2?_i(t,e,i,r):Bo(t,e)):(l&&T!==null&&T.memoizedState!==null&&dc(e),g._visibility&2?_i(t,e,i,r):(g._visibility|=2,_s(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),u&2048&&hh(T,e);break;case 24:_i(t,e,i,r),u&2048&&dh(e.alternate,e);break;case 30:l&&(u=e.alternate,u!==null&&(Gi(u.child,!0),Gi(e.child,!0))),_i(t,e,i,r);break;default:_i(t,e,i,r)}}function _s(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var u=t,g=e,T=i,O=r,W=g.flags;switch(g.tag){case 0:case 11:case 15:_s(u,g,T,O,l),Oo(8,g);break;case 23:break;case 22:var at=g.stateNode;g.memoizedState!==null?at._visibility&2?_s(u,g,T,O,l):Bo(u,g):(at._visibility|=2,_s(u,g,T,O,l)),l&&W&2048&&hh(g.alternate,g);break;case 24:_s(u,g,T,O,l),l&&W&2048&&dh(g.alternate,g);break;default:_s(u,g,T,O,l)}e=e.sibling}}function Bo(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:Bo(i,r),l&2048&&hh(r.alternate,r);break;case 24:Bo(i,r),l&2048&&dh(r.alternate,r);break;default:Bo(i,r)}e=e.sibling}}var wr=8192;function Dr(t,e,i){if(t.subtreeFlags&wr)for(t=t.child;t!==null;)T_(t,e,i),t=t.sibling}function T_(t,e,i){switch(t.tag){case 26:Dr(t,e,i),t.flags&wr&&(t.memoizedState!==null?lM(i,bi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&Nv(i,t)));break;case 5:Dr(t,e,i),t.flags&wr&&(t=t.stateNode,(e&335544128)===e&&Nv(i,t));break;case 3:case 4:var r=bi;bi=jo(t.stateNode.containerInfo),Dr(t,e,i),bi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=wr,wr=16777216,Dr(t,e,i),wr=r):Dr(t,e,i));break;case 30:if((t.flags&wr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,ni===null&&(ni=new Map),ni.set(r,l)}Dr(t,e,i);break;default:Dr(t,e,i)}}function b_(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Io(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];En=r,R_(r,t)}b_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)A_(t),t=t.sibling}function A_(t){switch(t.tag){case 0:case 11:case 15:Io(t),t.flags&2048&&Ga(9,t,t.return);break;case 3:Io(t);break;case 12:Io(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,_c(t)):Io(t);break;default:Io(t)}}function _c(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];En=r,R_(r,t)}b_(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Ga(8,e,e.return),_c(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,_c(e));break;default:_c(e)}t=t.sibling}}function R_(t,e){for(;En!==null;){var i=En;switch(i.tag){case 0:case 11:case 15:Ga(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:So(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,En=r;else t:for(i=t;En!==null;){r=En;var l=r.sibling,u=r.return;if(g_(r),r===i){En=null;break t}if(l!==null){l.return=u,En=l;break t}En=u}}}var iS={getCacheForType:function(t){var e=Rn(on),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return Rn(on).controller.signal}},aS=typeof WeakMap=="function"?WeakMap:Map,Ne=0,Ve=null,_e=null,Me=0,Oe=0,ii=null,ka=!1,vs=!1,ph=!1,da=0,tn=0,Xa=0,Nr=0,vc=0,ai=0,xs=0,Fo=null,Yn=null,mh=!1,xc=0,C_=0,yc=1/0,Sc=null,ja=null,Qe=0,Ri=null,Ur=null,ji=0,gh=0,_h=null,w_=null,ys=null,Ss=null,Ms=null,Ho=0,Mc=null;function ri(){return(Ne&2)!==0&&Me!==0?Me&-Me:Rt.T!==null?Rh():J()}function D_(){if(ai===0)if((Me&536870912)===0||de){var t=hr;hr<<=1,(hr&3932160)===0&&(hr=262144),ai=t}else ai=536870912;return t=Cn.current,t!==null&&(t.flags|=32),ai}function Es(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=uv(ia(t.memoizedProps,i))),Ss===null&&(Ss=[]),Ss.push(e.bind(null,r))}}function Wn(t,e,i){(t===Ve&&(Oe===2||Oe===9)||t.cancelPendingCommit!==null)&&(Ts(t,0),qa(t,Me,ai,!1)),dr(t,i),((Ne&2)===0||t!==Ve)&&(t===Ve&&((Ne&2)===0&&(Nr|=i),tn===4&&qa(t,Me,ai,!1)),qi(t))}function N_(t,e,i){if((Ne&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||Aa(t,e),l=r?oS(t,e):xh(t,e,!0),u=r;do{if(l===0){vs&&!r&&qa(t,e,0,!1);break}else{if(i=t.current.alternate,u&&!rS(i)){l=xh(t,e,!1),u=!1;continue}if(l===2){if(u=e,t.errorRecoveryDisabledLanes&u)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){e=g;t:{var T=t;l=Fo;var O=T.current.memoizedState.isDehydrated;if(O&&(Ts(T,g).flags|=256),g=xh(T,g,!1),g!==2&&g!==6){if(ph&&!O){T.errorRecoveryDisabledLanes|=u,Nr|=u,l=4;break t}u=Yn,Yn=l,u!==null&&(Yn===null?Yn=u:Yn.push.apply(Yn,u))}l=g}if(u=!1,l!==2)continue}}if(l===1){Ts(t,0),qa(t,e,0,!0);break}t:{switch(r=t,u=l,u){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:qa(r,e,ai,!ka);break t;case 2:Yn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=xc+300-k(),10<l)){if(qa(r,e,ai,!ka),$i(r,0,!0)!==0)break t;ji=e,r.timeoutHandle=Ih(U_.bind(null,r,i,Yn,Sc,mh,e,ai,Nr,xs,ka,u,"Throttled",-0,0),l);break t}U_(r,i,Yn,Sc,mh,e,ai,Nr,xs,ka,u,null,-0,0)}}break}while(!0);qi(t)}function U_(t,e,i,r,l,u,g,T,O,W,at,pt,j,et){t.timeoutHandle=-1;var wt=e.subtreeFlags,kt=(u&335544064)===u;if(pt=null,(kt||wt&8192||(wt&16785408)===16785408)&&(pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Pi},ni=null,T_(e,u,pt),kt&&(wt=pt,kt=t.containerInfo,kt=(kt.nodeType===9?kt:kt.ownerDocument).__reactViewTransition,kt!=null&&(wt.count++,wt.waitingForViewTransition=!0,wt=Wo.bind(wt),kt.finished.then(wt,wt))),wt=(u&62914560)===u?xc-k():(u&4194048)===u?C_-k():0,wt=cM(pt,wt),wt!==null)){ji=u,t.cancelPendingCommit=wt(H_.bind(null,t,e,u,i,r,l,g,T,O,W,at,pt,null,j,et)),qa(t,u,g,!W);return}H_(t,e,u,i,r,l,g,T,O,W,at,pt)}function rS(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],u=l.getSnapshot;l=l.value;try{if(!ti(u(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function qa(t,e,i,r){e=oo(t,e),e&=~vc,e&=~Nr,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var u=31-On(l),g=1<<u;r[u]=-1,l&=~g}i!==0&&yl(t,i,e)}function Ec(){return(Ne&6)===0?(Go(0),!1):!0}function vh(){if(_e!==null){if(Oe===0)var t=_e.return;else t=_e,oa=xr=null,Af(t),us=null,To=0,t=_e;for(;t!==null;)e_(t.alternate,t),t=t.return;_e=null}}function Ts(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,wS(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),ji=0,vh(),Ve=t,_e=i=ra(t.current,null),Me=e,Oe=0,ii=null,ka=!1,vs=Aa(t,e),ph=!1,xs=ai=vc=Nr=Xa=tn=0,Yn=Fo=null,mh=!1,da=oo(t,e),Nl(),i}function L_(t,e){ce=null,Rt.H=nc,e===cs||e===Vl?(e=Hm(),Oe=3):e===df?(e=Hm(),Oe=4):Oe=e===Gf?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,ii=e,_e===null&&(tn=1,ic(t,di(e,t.current)))}function O_(){var t=Cn.current;return t===null?!0:(Me&4194048)===Me?Pn===null:(Me&62914560)===Me||(Me&536870912)!==0?t===Pn:!1}function z_(){var t=Rt.H;return Rt.H=nc,t===null?nc:t}function P_(){var t=Rt.A;return Rt.A=iS,t}function Tc(){tn=4,ka||(Me&4194048)!==Me&&Cn.current!==null||(vs=!0),(Xa&134217727)===0&&(Nr&134217727)===0||Ve===null||qa(Ve,Me,ai,!1)}function xh(t,e,i){var r=Ne;Ne|=2;var l=z_(),u=P_();(Ve!==t||Me!==e)&&(Sc=null,Ts(t,e)),e=!1;var g=tn;t:do try{if(Oe!==0&&_e!==null){var T=_e,O=ii;switch(Oe){case 8:vh(),g=6;break t;case 3:case 2:case 9:case 6:Cn.current===null&&(e=!0);var W=Oe;if(Oe=0,ii=null,bs(t,T,O,W),i&&vs){g=0;break t}break;default:W=Oe,Oe=0,ii=null,bs(t,T,O,W)}}sS(),g=tn;break}catch(at){L_(t,at)}while(!0);return e&&t.shellSuspendCounter++,oa=xr=null,Ne=r,Rt.H=l,Rt.A=u,_e===null&&(Ve=null,Me=0,Nl()),g}function sS(){for(;_e!==null;)B_(_e)}function oS(t,e){var i=Ne;Ne|=2;var r=z_(),l=P_();Ve!==t||Me!==e?(Sc=null,yc=k()+500,Ts(t,e)):vs=Aa(t,e);t:do try{if(Oe!==0&&_e!==null){e=_e;var u=ii;e:switch(Oe){case 1:Oe=0,ii=null,bs(t,e,u,1);break;case 2:case 9:if(Im(u)){Oe=0,ii=null,I_(e);break}e=function(){Oe!==2&&Oe!==9||Ve!==t||(Oe=7),qi(t)},u.then(e,e);break t;case 3:Oe=7;break t;case 4:Oe=5;break t;case 7:Im(u)?(Oe=0,ii=null,I_(e)):(Oe=0,ii=null,bs(t,e,u,7));break;case 5:var g=null;switch(_e.tag){case 26:g=_e.memoizedState;case 5:case 27:var T=_e;if(g?wv(g):T.stateNode.complete){Oe=0,ii=null;var O=T.sibling;if(O!==null)_e=O;else{var W=T.return;W!==null?(_e=W,bc(W)):_e=null}break e}}Oe=0,ii=null,bs(t,e,u,5);break;case 6:Oe=0,ii=null,bs(t,e,u,6);break;case 8:vh(),tn=6;break t;default:throw Error(s(462))}}lS();break}catch(at){L_(t,at)}while(!0);return oa=xr=null,Rt.H=r,Rt.A=l,Ne=i,_e!==null?0:(Ve=null,Me=0,Nl(),tn)}function lS(){for(;_e!==null&&!le();)B_(_e)}function B_(t){var e=$g(t.alternate,t,da);t.memoizedProps=t.pendingProps,e===null?bc(t):_e=e}function I_(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=qg(i,e,e.pendingProps,e.type,void 0,Me);break;case 11:e=qg(i,e,e.pendingProps,e.type.render,e.ref,Me);break;case 5:Af(e);var r=e;r===Sn&&(de?(Bl(r),r.tag===5&&r.stateNode!=null&&(Xe=r.stateNode)):(Bl(r),de=!0));default:e_(i,e),e=_e=Rm(e,da),e=$g(i,e,da)}t.memoizedProps=t.pendingProps,e===null?bc(t):_e=e}function bs(t,e,i,r){oa=xr=null,Af(e),us=null,To=0;var l=e.return;try{if(Zy(t,l,e,i,Me)){tn=1,ic(t,di(i,t.current)),_e=null;return}}catch(u){if(l!==null)throw _e=l,u;tn=1,ic(t,di(i,t.current)),_e=null;return}e.flags&32768?(de||r===1?t=!0:vs||(Me&536870912)!==0?t=!1:(ka=t=!0,(r===2||r===9||r===3||r===6)&&(r=Cn.current,r!==null&&r.tag===13&&(r.flags|=16384))),F_(e,t)):bc(e)}function bc(t){var e=t;do{if((e.flags&32768)!==0){F_(e,ka);return}t=e.return;var i=$y(e.alternate,e,da);if(i!==null){_e=i;return}if(e=e.sibling,e!==null){_e=e;return}_e=e=t}while(e!==null);tn===0&&(tn=5)}function F_(t,e){do{var i=tS(t.alternate,t);if(i!==null){i.flags&=32767,_e=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){_e=t;return}_e=t=i}while(t!==null);tn=6,_e=null}function H_(t,e,i,r,l,u,g,T,O,W,at,pt){t.cancelPendingCommit=null;do Ac();while(Qe!==0);if((Ne&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===Ve&&(_e=Ve=null,Me=0),Ur=e,Ri=t,ji=i,_h=l,w_=r,cS(t,e,i,g,T,O,pt)}}function cS(t,e,i,r,l,u,g){var T=e.lanes|e.childLanes;if(gh=T,T|=$u,Du(t,i,T,r,l,u),Ss=null,(i&335544064)===i?(Ms=By(t),r=10262):(Ms=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,mS(Ot,function(){return Eh(),null})):(t.callbackNode=null,t.callbackPriority=0),fc=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=Rt.T,Rt.T=null,l=It.p,It.p=2,u=Ne,Ne|=4;try{eS(t,e,i)}finally{Ne=u,It.p=l,Rt.T=r}}Qe=1,fc?ys=zS(g,t.containerInfo,Ms,yh,Sh,fS,Mh,Eh,uS):(yh(),Sh(),Mh())}function uS(t){if(Qe!==0){var e=Ri.onRecoverableError;e(t,{componentStack:null})}}function fS(){Qe===3&&(Qe=0,M_(Ur,Ri),Qe=4)}function yh(){if(Qe===1){Qe=0;var t=Ri,e=Ur,i=ji,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=Rt.T,Rt.T=null;var l=It.p;It.p=2;var u=Ne;Ne|=4;try{Po=pc=!1,y_(e,t,i),i=zh;var g=_m(t.containerInfo),T=i.focusedElem,O=i.selectionRange;if(g!==T&&T&&T.ownerDocument&&gm(T.ownerDocument.documentElement,T)){if(O!==null&&Wu(T)){var W=O.start,at=O.end;if(at===void 0&&(at=W),"selectionStart"in T)T.selectionStart=W,T.selectionEnd=Math.min(at,T.value.length);else{var pt=T.ownerDocument||document,j=pt&&pt.defaultView||window;if(j.getSelection){var et=j.getSelection(),wt=T.textContent.length,kt=Math.min(O.start,wt),ue=O.end===void 0?kt:Math.min(O.end,wt);!et.extend&&kt>ue&&(g=ue,ue=kt,kt=g);var Y=mm(T,kt),H=mm(T,ue);if(Y&&H&&(et.rangeCount!==1||et.anchorNode!==Y.node||et.anchorOffset!==Y.offset||et.focusNode!==H.node||et.focusOffset!==H.offset)){var $=pt.createRange();$.setStart(Y.node,Y.offset),et.removeAllRanges(),kt>ue?(et.addRange($),et.extend(H.node,H.offset)):($.setEnd(H.node,H.offset),et.addRange($))}}}}for(pt=[],et=T;et=et.parentNode;)et.nodeType===1&&pt.push({element:et,left:et.scrollLeft,top:et.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<pt.length;T++){var dt=pt[T];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}Ls=!!Oh,zh=Oh=null}finally{Ne=u,It.p=l,Rt.T=r}}t.current=e,Qe=2}}function Sh(){if(Qe===2){Qe=0;var t=Ri,e=Ur,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=Rt.T,Rt.T=null;var r=It.p;It.p=2;var l=Ne;Ne|=4;try{p_(t,e.alternate,e)}finally{Ne=l,It.p=r,Rt.T=i}}Qe=3}}function Mh(){if(Qe===4||Qe===3){Qe=0;var t=ys;ys=null,Be();var e=Ri,i=Ur,r=ji,l=w_,u=(r&335544064)===r?10262:10256;if((i.subtreeFlags&u)!==0||(i.flags&u)!==0?Qe=5:(Qe=0,Ur=Ri=null,G_(e,e.pendingLanes)),u=e.pendingLanes,u===0&&(ja=null),lt(r),i=i.stateNode,qe&&typeof qe.onCommitFiberRoot=="function")try{qe.onCommitFiberRoot(Te,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Rt.T,u=It.p,It.p=2,Rt.T=null;try{for(var g=e.onRecoverableError,T=0;T<l.length;T++){var O=l[T];g(O.value,{componentStack:O.stack})}}finally{Rt.T=i,It.p=u}}if(l=Ss,g=Ms,Ms=null,l!==null&&(Ss=null,g===null&&(g=[]),t!==null))for(O=0;O<l.length;O++)i=(0,l[O])(g),i!==void 0&&t.finished.finally(i);(ji&3)!==0&&Ac(),qi(e),u=e.pendingLanes,(r&261930)!==0&&(u&42)!==0?e===Mc?Ho++:(Ho=0,Mc=e):(Ho=0,Mc=null),Go(0)}}function G_(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,So(e)))}function Ac(){return ys!==null&&(ys.skipTransition(),ys=null),yh(),Sh(),Mh(),Eh()}function Eh(){if(Qe!==5)return!1;var t=Ri,e=gh;gh=0;var i=lt(ji),r=Rt.T,l=It.p;try{It.p=32>i?32:i,Rt.T=null,i=_h,_h=null;var u=Ri,g=ji;if(Qe=0,Ur=Ri=null,ji=0,(Ne&6)!==0)throw Error(s(331));var T=Ne;if(Ne|=4,A_(u.current),E_(u,u.current,g,i),Ne=T,Go(0,!1),qe&&typeof qe.onPostCommitFiberRoot=="function")try{qe.onPostCommitFiberRoot(Te,u)}catch{}return!0}finally{It.p=l,Rt.T=r,G_(t,e)}}function V_(t,e,i){e=di(i,e),e=Hf(t.stateNode,e,2),t=Ba(t,e,2),t!==null&&(dr(t,2),qi(t))}function ze(t,e,i){if(t.tag===3)V_(t,t,i);else for(;e!==null;){if(e.tag===3){V_(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ja===null||!ja.has(r))){t=di(i,t),i=Ig(2),r=Ba(e,i,2),r!==null&&(Fg(i,r,e,t),dr(r,2),qi(r));break}}e=e.return}}function Th(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new aS;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(ph=!0,l.add(i),t=hS.bind(null,t,e,i),e.then(t,t))}function hS(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,Ve===t&&(Me&i)===i&&((tn===4||tn===3&&(Me&62914560)===Me&&300>k()-xc)&&(Ne&2)===0?Ts(t,0):vc|=i,xs===Me&&(xs=0)),qi(t)}function k_(t,e){e===0&&(e=xl()),t=gr(t,e),t!==null&&(dr(t,e),qi(t))}function dS(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),k_(t,i)}function pS(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),k_(t,i)}function mS(t,e){return Ht(t,e)}var As=null,Rs=null,bh=!1,Rc=!1,Ah=!1,Ya=0;function qi(t){t!==Rs&&t.next===null&&(Rs===null?As=Rs=t:Rs=Rs.next=t),Rc=!0,bh||(bh=!0,_S())}function Go(t,e){if(!Ah&&Rc){Ah=!0;do for(var i=!1,r=As;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var u=0;else{var g=r.suspendedLanes,T=r.pingedLanes;u=(1<<31-On(42|t)+1)-1,u&=l&~(g&~T),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(i=!0,Y_(r,u))}else u=Me,u=$i(r,r===Ve?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||Aa(r,u)||(i=!0,Y_(r,u));r=r.next}while(i);Ah=!1}}function gS(){X_()}function X_(){Rc=bh=!1;var t=0;Ya!==0&&CS()&&(t=Ya);for(var e=k(),i=null,r=As;r!==null;){var l=r.next,u=j_(r,e);u===0?(r.next=null,i===null?As=l:i.next=l,l===null&&(Rs=i)):(i=r,(t!==0||(u&3)!==0)&&(Rc=!0)),r=l}Qe!==0&&Qe!==5||Go(t),Ya!==0&&(Ya=0)}function j_(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var g=31-On(u),T=1<<g,O=l[g];O===-1?((T&i)===0||(T&r)!==0)&&(l[g]=wu(T,e)):O<=e&&(t.expiredLanes|=T),u&=~T}if(e=Ve,i=Me,i=$i(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(Oe===2||Oe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&pe(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Aa(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&pe(r),lt(i)){case 2:case 8:i=vt;break;case 32:i=Ot;break;case 268435456:i=oe;break;default:i=Ot}return r=q_.bind(null,t),i=Ht(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&pe(r),t.callbackPriority=2,t.callbackNode=null,2}function q_(t,e){if(Qe!==0&&Qe!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(Ac()&&t.callbackNode!==i)return null;var r=Me;return r=$i(t,t===Ve?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(N_(t,r,e),j_(t,k()),t.callbackNode!=null&&t.callbackNode===i?q_.bind(null,t):null)}function Y_(t,e){if(Ac())return null;N_(t,e,!0)}function _S(){DS(function(){(Ne&6)!==0?Ht(ft,gS):X_()})}function Rh(){if(Ya===0){var t=Mr;t===0&&(t=fr,fr<<=1,(fr&261888)===0&&(fr=256)),Ya=t}return Ya}function W_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:El(t)}function vS(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var u=W_((l[Nt]||null).action),g=r.submitter;g&&(e=(e=g[Nt]||null)?W_(e.formAction):g.getAttribute("formAction"),e!==null&&(u=e,g=null));var T=new Rl("action","action",null,r,l);t.push({event:T,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ya!==0){var O=new FormData(l,g);zf(i,{pending:!0,data:O,method:l.method,action:u},null,O)}}else typeof u=="function"&&(T.preventDefault(),O=new FormData(l,g),zf(i,{pending:!0,data:O,method:l.method,action:u},u,O))},currentTarget:l}]})}}for(var Ch=0;Ch<Ju.length;Ch++){var wh=Ju[Ch],xS=wh.toLowerCase(),yS=wh[0].toUpperCase()+wh.slice(1);Ei(xS,"on"+yS)}Ei(ym,"onAnimationEnd"),Ei(Sm,"onAnimationIteration"),Ei(Mm,"onAnimationStart"),Ei("dblclick","onDoubleClick"),Ei("focusin","onFocus"),Ei("focusout","onBlur"),Ei(wy,"onTransitionRun"),Ei(Dy,"onTransitionStart"),Ei(Ny,"onTransitionCancel"),Ei(Em,"onTransitionEnd"),pn("onMouseEnter",["mouseout","mouseover"]),pn("onMouseLeave",["mouseout","mouseover"]),pn("onPointerEnter",["pointerout","pointerover"]),pn("onPointerLeave",["pointerout","pointerover"]),sn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),sn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),sn("onBeforeInput",["compositionend","keypress","textInput","paste"]),sn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),sn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),sn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Vo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),SS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Vo));function Z_(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var u=void 0;if(e)for(var g=r.length-1;0<=g;g--){var T=r[g],O=T.instance,W=T.currentTarget;if(T=T.listener,O!==u&&l.isPropagationStopped())break t;u=T,l.currentTarget=W;try{u(l)}catch(at){Dl(at)}l.currentTarget=null,u=O}else for(g=0;g<r.length;g++){if(T=r[g],O=T.instance,W=T.currentTarget,T=T.listener,O!==u&&l.isPropagationStopped())break t;u=T,l.currentTarget=W;try{u(l)}catch(at){Dl(at)}l.currentTarget=null,u=O}}}}function ve(t,e){var i=e[ie];i===void 0&&(i=e[ie]=new Set);var r=t+"__bubble";i.has(r)||(K_(e,t,2,!1),i.add(r))}function Dh(t,e,i){var r=0;e&&(r|=4),K_(i,t,r,e)}var Cc="_reactListening"+Math.random().toString(36).slice(2);function Nh(t){if(!t[Cc]){t[Cc]=!0,Ra.forEach(function(i){i!=="selectionchange"&&(SS.has(i)||Dh(i,!1,t),Dh(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Cc]||(e[Cc]=!0,Dh("selectionchange",!1,e))}}function K_(t,e,i,r){switch(Fv(e)){case 2:var l=dM;break;case 8:l=pM;break;default:l=Qh}i=l.bind(null,e,i,t),l=void 0,!Iu||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function Uh(t,e,i,r,l){var u=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var T=r.stateNode.containerInfo;if(T===l)break;if(g===4)for(g=r.return;g!==null;){var O=g.tag;if((O===3||O===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;T!==null;){if(g=qt(T),g===null)return;if(O=g.tag,O===5||O===6||O===26||O===27){r=u=g;continue t}T=T.parentNode}}r=r.return}Kp(function(){var W=u,at=Pu(i),pt=[];t:{var j=Tm.get(t);if(j!==void 0){var et=Rl,wt=t;switch(t){case"keypress":if(bl(i)===0)break t;case"keydown":case"keyup":et=ry;break;case"focusin":wt="focus",et=Vu;break;case"focusout":wt="blur",et=Vu;break;case"beforeblur":case"afterblur":et=Vu;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=$p;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=Yx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=uy;break;case ym:case Sm:case Mm:et=Kx;break;case Em:et=hy;break;case"scroll":case"scrollend":et=jx;break;case"wheel":et=py;break;case"copy":case"cut":case"paste":et=Jx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=em;break;case"submit":et=ly;break;case"toggle":case"beforetoggle":et=gy}var kt=(e&4)!==0,ue=!kt&&(t==="scroll"||t==="scrollend"),Y=kt?j!==null?j+"Capture":null:j;kt=[];for(var H=W,$;H!==null;){var dt=H;if($=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||$===null||Y===null||(dt=co(H,Y),dt!=null&&kt.push(ko(H,dt,$))),ue)break;H=H.return}0<kt.length&&(j=new et(j,wt,null,i,at),pt.push({event:j,listeners:kt}))}}if((e&7)===0){t:{if(et=t==="mouseover"||t==="pointerover",j=t==="mouseout"||t==="pointerout",et&&i!==zu&&(wt=i.relatedTarget||i.fromElement)&&(qt(wt)||wt[Jt]))break t;(j||et)&&(wt=at.window===at?at:(et=at.ownerDocument)?et.defaultView||et.parentWindow:window,j?(et=i.relatedTarget||i.toElement,j=W,et=et?qt(et):null,et!==null&&(ue=f(et),kt=et.tag,et!==ue||kt!==5&&kt!==27&&kt!==6)&&(et=null)):(j=null,et=W),j!==et&&(kt=$p,dt="onMouseLeave",Y="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(kt=em,dt="onPointerLeave",Y="onPointerEnter",H="pointer"),ue=j==null?wt:Se(j),$=et==null?wt:Se(et),wt=new kt(dt,H+"leave",j,i,at),wt.target=ue,wt.relatedTarget=$,dt=null,qt(at)===W&&(kt=new kt(Y,H+"enter",et,i,at),kt.target=$,kt.relatedTarget=ue,dt=kt),ue=dt,kt=j&&et?I(j,et,MS):null,j!==null&&Q_(pt,wt,j,kt,!1),et!==null&&ue!==null&&Q_(pt,ue,et,kt,!0)))}t:{if(j=W?Se(W):window,et=j.nodeName&&j.nodeName.toLowerCase(),et==="select"||et==="input"&&j.type==="file")var Ft=cm;else if(om(j))if(um)Ft=Ay;else{Ft=Ty;var Ee=Ey}else et=j.nodeName,!et||et.toLowerCase()!=="input"||j.type!=="checkbox"&&j.type!=="radio"?W&&Ou(W.elementType)&&(Ft=cm):Ft=by;if(Ft&&(Ft=Ft(t,W))){lm(pt,Ft,i,at);break t}Ee&&Ee(t,j,W)}switch(Ee=W?Se(W):window,t){case"focusin":(om(Ee)||Ee.contentEditable==="true")&&(es=Ee,Zu=W,vo=null);break;case"focusout":vo=Zu=es=null;break;case"mousedown":Ku=!0;break;case"contextmenu":case"mouseup":case"dragend":Ku=!1,vm(pt,i,at);break;case"selectionchange":if(Cy)break;case"keydown":case"keyup":vm(pt,i,at)}var Wt;if(Xu)t:{switch(t){case"compositionstart":var ee="onCompositionStart";break t;case"compositionend":ee="onCompositionEnd";break t;case"compositionupdate":ee="onCompositionUpdate";break t}ee=void 0}else ts?rm(t,i)&&(ee="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(ee="onCompositionStart");ee&&(nm&&i.locale!=="ko"&&(ts||ee!=="onCompositionStart"?ee==="onCompositionEnd"&&ts&&(Wt=Qp()):(Ca=at,Fu="value"in Ca?Ca.value:Ca.textContent,ts=!0)),Ee=wc(W,ee),0<Ee.length&&(ee=new tm(ee,t,null,i,at),pt.push({event:ee,listeners:Ee}),Wt?ee.data=Wt:(Wt=sm(i),Wt!==null&&(ee.data=Wt)))),(Wt=vy?xy(t,i):yy(t,i))&&(ee=wc(W,"onBeforeInput"),0<ee.length&&(Ee=new tm("onBeforeInput","beforeinput",null,i,at),pt.push({event:Ee,listeners:ee}),Ee.data=Wt)),vS(pt,t,W,i,at)}Z_(pt,e)})}function ko(t,e,i){return{instance:t,listener:e,currentTarget:i}}function wc(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=co(t,i),l!=null&&r.unshift(ko(t,l,u)),l=co(t,e),l!=null&&r.push(ko(t,l,u))),t.tag===3)return r;t=t.return}return[]}function MS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Q_(t,e,i,r,l){for(var u=e._reactName,g=[];i!==null&&i!==r;){var T=i,O=T.alternate,W=T.stateNode;if(T=T.tag,O!==null&&O===r)break;T!==5&&T!==26&&T!==27||W===null||(O=W,l?(W=co(i,u),W!=null&&g.unshift(ko(i,W,O))):l||(W=co(i,u),W!=null&&g.push(ko(i,W,O)))),i=i.return}g.length!==0&&t.push({event:e,listeners:g})}var ES=/\r\n?/g,TS=/\u0000|\uFFFD/g;function J_(t){return(typeof t=="string"?t:""+t).replace(ES,`
`).replace(TS,"")}function $_(t,e){return e=J_(e),J_(t)===e}function Pe(t,e,i,r,l,u){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||Qr(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&Qr(t,""+r);else return;break;case"className":Ml(t,"class",r);break;case"tabIndex":Ml(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ml(t,i,r);break;case"style":Wp(t,r,u);return;case"data":if(e!=="object"){Ml(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=El(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(i==="formAction"?(e!=="input"&&Pe(t,e,"name",l.name,l,null),Pe(t,e,"formEncType",l.formEncType,l,null),Pe(t,e,"formMethod",l.formMethod,l,null),Pe(t,e,"formTarget",l.formTarget,l,null)):(Pe(t,e,"encType",l.encType,l,null),Pe(t,e,"method",l.method,l,null),Pe(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=El(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=Pi);return;case"onScroll":r!=null&&ve("scroll",t);return;case"onScrollEnd":r!=null&&ve("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=El(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":ve("beforetoggle",t),ve("toggle",t),Sl(t,"popover",r);break;case"xlinkActuate":ea(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ea(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ea(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ea(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ea(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ea(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ea(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ea(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ea(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Sl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=kx.get(i)||i,Sl(t,i,r);else return}Ce=!0}function Lh(t,e,i,r,l,u){switch(i){case"style":Wp(t,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")Qr(t,r);else if(typeof r=="number"||typeof r=="bigint")Qr(t,""+r);else return;break;case"onScroll":r!=null&&ve("scroll",t);return;case"onScrollEnd":r!=null&&ve("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Pi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ge.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),u=i.slice(2,l?i.length-7:void 0),e=t[Nt]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(u,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(u,r,l);break t}Ce=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):Sl(t,i,r)}return}Ce=!0}function Nn(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ve("error",t),ve("load",t);var r=!1,l=!1,u;for(u in i)if(i.hasOwnProperty(u)){var g=i[u];if(g!=null)switch(u){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Pe(t,e,u,g,i,null)}}l&&Pe(t,e,"srcSet",i.srcSet,i,null),r&&Pe(t,e,"src",i.src,i,null);return;case"input":ve("invalid",t);var T=u=g=l=null,O=null,W=null;for(r in i)if(i.hasOwnProperty(r)){var at=i[r];if(at!=null)switch(r){case"name":l=at;break;case"type":g=at;break;case"checked":O=at;break;case"defaultChecked":W=at;break;case"value":u=at;break;case"defaultValue":T=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,e));break;default:Pe(t,e,r,at,i,null)}}Xp(t,u,T,O,W,g,l,!1);return;case"select":ve("invalid",t),r=g=u=null;for(l in i)if(i.hasOwnProperty(l)&&(T=i[l],T!=null))switch(l){case"value":u=T;break;case"defaultValue":g=T;break;case"multiple":r=T;default:Pe(t,e,l,T,i,null)}e=u,i=g,t.multiple=!!r,e!=null?Kr(t,!!r,e,!1):i!=null&&Kr(t,!!r,i,!0);return;case"textarea":ve("invalid",t),u=l=r=null;for(g in i)if(i.hasOwnProperty(g)&&(T=i[g],T!=null))switch(g){case"value":r=T;break;case"defaultValue":l=T;break;case"children":u=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:Pe(t,e,g,T,i,null)}qp(t,r,l,u);return;case"option":for(O in i)if(i.hasOwnProperty(O)&&(r=i[O],r!=null))switch(O){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Pe(t,e,O,r,i,null)}return;case"dialog":ve("beforetoggle",t),ve("toggle",t),ve("cancel",t),ve("close",t);break;case"iframe":case"object":ve("load",t);break;case"video":case"audio":for(r=0;r<Vo.length;r++)ve(Vo[r],t);break;case"image":ve("error",t),ve("load",t);break;case"details":ve("toggle",t);break;case"embed":case"source":case"link":ve("error",t),ve("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(W in i)if(i.hasOwnProperty(W)&&(r=i[W],r!=null))switch(W){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Pe(t,e,W,r,i,null)}return;default:if(Ou(e)){for(at in i)i.hasOwnProperty(at)&&(r=i[at],r!==void 0&&Lh(t,e,at,r,i,void 0));return}}for(T in i)i.hasOwnProperty(T)&&(r=i[T],r!=null&&Pe(t,e,T,r,i,null))}var bS={};function AS(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,g=null,T=null,O=null,W=null,at=null;for(et in i){var pt=i[et];if(i.hasOwnProperty(et)&&pt!=null)switch(et){case"checked":break;case"value":break;case"defaultValue":O=pt;default:r.hasOwnProperty(et)||Pe(t,e,et,null,r,pt)}}for(var j in r){var et=r[j];if(pt=i[j],r.hasOwnProperty(j)&&(et!=null||pt!=null))switch(j){case"type":et!==pt&&(Ce=!0),u=et;break;case"name":et!==pt&&(Ce=!0),l=et;break;case"checked":et!==pt&&(Ce=!0),W=et;break;case"defaultChecked":et!==pt&&(Ce=!0),at=et;break;case"value":et!==pt&&(Ce=!0),g=et;break;case"defaultValue":et!==pt&&(Ce=!0),T=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,e));break;default:et!==pt&&Pe(t,e,j,et,r,pt)}}Uu(t,g,T,O,W,at,u,l);return;case"select":et=g=T=j=null;for(u in i)if(O=i[u],i.hasOwnProperty(u)&&O!=null)switch(u){case"value":break;case"multiple":et=O;default:r.hasOwnProperty(u)||Pe(t,e,u,null,r,O)}for(l in r)if(u=r[l],O=i[l],r.hasOwnProperty(l)&&(u!=null||O!=null))switch(l){case"value":u!==O&&(Ce=!0),j=u;break;case"defaultValue":u!==O&&(Ce=!0),T=u;break;case"multiple":u!==O&&(Ce=!0),g=u;default:u!==O&&Pe(t,e,l,u,r,O)}e=T,i=g,r=et,j!=null?Kr(t,!!i,j,!1):!!r!=!!i&&(e!=null?Kr(t,!!i,e,!0):Kr(t,!!i,i?[]:"",!1));return;case"textarea":et=j=null;for(T in i)if(l=i[T],i.hasOwnProperty(T)&&l!=null&&!r.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Pe(t,e,T,null,r,l)}for(g in r)if(l=r[g],u=i[g],r.hasOwnProperty(g)&&(l!=null||u!=null))switch(g){case"value":l!==u&&(Ce=!0),j=l;break;case"defaultValue":l!==u&&(Ce=!0),et=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==u&&Pe(t,e,g,l,r,u)}jp(t,j,et);return;case"option":for(var wt in i)if(j=i[wt],i.hasOwnProperty(wt)&&j!=null&&!r.hasOwnProperty(wt))switch(wt){case"selected":t.selected=!1;break;default:Pe(t,e,wt,null,r,j)}for(O in r)if(j=r[O],et=i[O],r.hasOwnProperty(O)&&j!==et&&(j!=null||et!=null))switch(O){case"selected":j!==et&&(Ce=!0),t.selected=j&&typeof j!="function"&&typeof j!="symbol";break;default:Pe(t,e,O,j,r,et)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var kt in i)j=i[kt],i.hasOwnProperty(kt)&&j!=null&&!r.hasOwnProperty(kt)&&Pe(t,e,kt,null,r,j);for(W in r)if(j=r[W],et=i[W],r.hasOwnProperty(W)&&j!==et&&(j!=null||et!=null))switch(W){case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(s(137,e));break;default:Pe(t,e,W,j,r,et)}return;default:if(Ou(e)){for(var ue in i)j=i[ue],i.hasOwnProperty(ue)&&j!==void 0&&!r.hasOwnProperty(ue)&&Lh(t,e,ue,void 0,r,j);for(at in r)j=r[at],et=i[at],!r.hasOwnProperty(at)||j===et||j===void 0&&et===void 0||Lh(t,e,at,j,r,et);return}}for(var Y in i)j=i[Y],i.hasOwnProperty(Y)&&j!=null&&!r.hasOwnProperty(Y)&&Pe(t,e,Y,null,r,j);for(pt in r)j=r[pt],et=i[pt],!r.hasOwnProperty(pt)||j===et||j==null&&et==null||Pe(t,e,pt,j,r,et)}function tv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function RS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],u=l.transferSize,g=l.initiatorType,T=l.duration;if(u&&T&&tv(g)){for(g=0,T=l.responseEnd,r+=1;r<i.length;r++){var O=i[r],W=O.startTime;if(W>T)break;var at=O.transferSize,pt=O.initiatorType;at&&tv(pt)&&(O=O.responseEnd,g+=at*(O<T?1:(T-W)/(O-W)))}if(--r,e+=8*(u+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Oh=null,zh=null;function Xo(t){return t.nodeType===9?t:t.ownerDocument}function ev(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function nv(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function iv(t,e,i,r){return i=Xo(i).createElement(t),i[bt]=r,i[Nt]=e,Nn(i,t,e),Ye(i),i}function Ph(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Bh=null;function CS(){var t=window.event;return t&&t.type==="popstate"?t===Bh?!1:(Bh=t,!0):(Bh=null,!1)}var Ih=typeof setTimeout=="function"?setTimeout:void 0,wS=typeof clearTimeout=="function"?clearTimeout:void 0,av=typeof Promise=="function"?Promise:void 0,rv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ih,DS=typeof queueMicrotask=="function"?queueMicrotask:typeof av<"u"?function(t){return av.resolve(null).then(t).catch(NS)}:Ih;function NS(t){setTimeout(function(){throw t})}function Wa(t){return t==="head"}function sv(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Os(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")qh(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,qh(i);for(var u=i.firstChild;u;){var g=u.nextSibling,T=u.nodeName;u[ke]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&u.rel.toLowerCase()==="stylesheet"||i.removeChild(u),u=g}}else i==="body"&&qh(t.ownerDocument.body);i=l}while(i);Os(e)}function ov(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function lv(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var u=e[l];0<u.width&&0<u.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function cv(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function US(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Fh(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return US(e,i,t)}function LS(t){return t.documentElement.clientHeight}function OS(t){this.addEventListener("load",t),this.addEventListener("error",t)}function zS(t,e,i,r,l,u,g,T,O){var W=e.nodeType===9?e:e.ownerDocument;try{var at=W.startViewTransition({update:function(){var j=W.defaultView,et=j.navigation&&j.navigation.transition,wt=W.fonts.status;r();var kt=[];if(wt==="loaded"&&(LS(W),W.fonts.status==="loading"&&kt.push(W.fonts.ready)),wt=kt.length,t!==null)for(var ue=t.suspenseyImages,Y=0,H=0;H<ue.length;H++){var $=ue[H];if(!$.complete){var dt=$.getBoundingClientRect();if(0<dt.bottom&&0<dt.right&&dt.top<j.innerHeight&&dt.left<j.innerWidth){if(Y+=Dv($),Y>Uc){kt.length=wt;break}$=new Promise(OS.bind($)),kt.push($)}}}if(0<kt.length)return j=Promise.race([Promise.all(kt),new Promise(function(Ft){return setTimeout(Ft,500)})]).then(l,l),(et?Promise.allSettled([et.finished,j]):j).then(u,u);if(l(),et)return et.finished.then(u,u);u()},types:i});W.__reactViewTransition=at;var pt=[];return at.ready.then(function(){for(var j=W.documentElement.getAnimations({subtree:!0}),et=0;et<j.length;et++){var wt=j[et],kt=wt.effect,ue=kt.pseudoElement;if(ue!=null&&ue.startsWith("::view-transition")){pt.push(wt),wt=kt.getKeyframes();for(var Y=ue=void 0,H=!0,$=0;$<wt.length;$++){var dt=wt[$],Ft=dt.width;if(ue===void 0)ue=Ft;else if(ue!==Ft){H=!1;break}if(Ft=dt.height,Y===void 0)Y=Ft;else if(Y!==Ft){H=!1;break}delete dt.width,delete dt.height,dt.transform==="none"&&delete dt.transform}H&&ue!==void 0&&Y!==void 0&&(kt.setKeyframes(wt),H=getComputedStyle(kt.target,kt.pseudoElement),H.width!==ue||H.height!==Y)&&(H=wt[0],H.width=ue,H.height=Y,H=wt[wt.length-1],H.width=ue,H.height=Y,kt.setKeyframes(wt))}}g()},function(j){W.__reactViewTransition===at&&(W.__reactViewTransition=null);try{if(typeof j=="object"&&j!==null)switch(j.name){case"InvalidStateError":(j.message==="View transition was skipped because document visibility state is hidden."||j.message==="Skipping view transition because document visibility state has become hidden."||j.message==="Skipping view transition because viewport size changed."||j.message==="Transition was aborted because of invalid state")&&(j=null)}j!==null&&O(j)}finally{r(),l(),g()}}),at.finished.finally(function(){for(var j=0;j<pt.length;j++)pt[j].cancel();W.__reactViewTransition===at&&(W.__reactViewTransition=null),T()}),at}catch{return r(),l(),g(),null}}function Lr(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Lr.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:z({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Lr.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var u=i[l].effect;u!==null&&u.target===t&&u.pseudoElement===e&&r.push(i[l])}return r},Lr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function uv(t){return{name:t,group:new Lr("group",t),imagePair:new Lr("image-pair",t),old:new Lr("old",t),new:new Lr("new",t)}}function si(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}si.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(hv(u,t,e,i)===-1){var g=this,T=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(T=function(O){g.removeEventListener(t,e,i),typeof e=="function"?e.call(this,O):e.handleEvent(O)}),r!==null&&(l=g.removeEventListener.bind(g,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Cs(i),u.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:T,cleanup:l}),m(this._fragmentFiber.child,!1,PS,t,T,r)}this._eventListeners=u}};function PS(t,e,i,r){return S(t).addEventListener(e,i,r),!1}si.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=hv(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var u=l.cleanup;l=Cs(l.optionsOrUseCapture),m(this._fragmentFiber.child,!1,BS,t,i,l),r.splice(e,1),u!==null&&u()}};function BS(t,e,i,r){return S(t).removeEventListener(e,i,r),!1}function Cs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function fv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function hv(t,e,i,r){if(t.length===0)return-1;r=fv(r);for(var l=0;l<t.length;l++){var u=t[l];if(u.type===e&&u.listener===i&&fv(u.optionsOrUseCapture)===r)return l}return-1}si.prototype.dispatchEvent=function(t){var e=y(this._fragmentFiber);if(e===null)return!0;e=S(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var u=i[l];r.addEventListener(u.type,u.attachedListener,Cs(u.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)u=i[l],r.removeEventListener(u.type,u.attachedListener,Cs(u.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},si.prototype.focus=function(t){m(this._fragmentFiber.child,!0,dv,t,void 0,void 0)};function dv(t,e){return t.tag===6?!1:(t=S(t),ZS(t,e))}si.prototype.focusLast=function(t){var e=[];m(this._fragmentFiber.child,!0,Hh,e,void 0,void 0);for(var i=e.length-1;0<=i&&!dv(e[i],t);i--);};function Hh(t,e){return e.push(t),!1}si.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=S(t),t=Xo(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,IS,t,void 0,void 0))};function IS(t,e){return t.tag===6?!1:(t=S(t),t===e||t.contains(e)?(e.blur(),!0):!1)}si.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,FS,t,void 0,void 0)};function FS(t,e){return t.tag===6||(t=S(t),e.observe(t)),!1}si.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),m(this._fragmentFiber.child,!1,HS,t,void 0,void 0);for(var i=e=0;i<Ci.length;i++){var r=Ci[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ci[e++]=r}Ci.length=e}};function HS(t,e){return t.tag===6||(t=S(t),e.unobserve(t)),!1}var Ci=[],Gh=!1;function GS(t,e,i){Ci.push({fragmentInstance:t,observer:e,instance:i}),Gh||(Gh=!0,KS(function(){Gh=!1;var r=Ci;Ci=[];for(var l=0;l<r.length;l++){var u=r[l];u.observer.unobserve(u.instance)}}))}si.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,VS,t,void 0,void 0),t};function VS(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=S(t),e.push.apply(e,t.getClientRects());return!1}si.prototype.getRootNode=function(t){var e=y(this._fragmentFiber);return e===null?this:S(e).getRootNode(t)},si.prototype.compareDocumentPosition=function(t){var e=y(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];m(this._fragmentFiber.child,!1,Hh,i,void 0,void 0);var r=S(e);if(i.length===0){if(i=r,M(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=b(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=S(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=S(i[0]),l=S(i[i.length-1]);var u=M(this._fragmentFiber)?e.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=e.compareDocumentPosition(t),T=l.compareDocumentPosition(t),O=g&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=r&&u&&g&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||u&&l===t||O||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!u&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||kS(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function kS(t,e,i,r,l){var u=qt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===e||u.alternate===e)){i=!0;break t}u=u.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;t:{for(u=e,e=y(e);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==e&&u.alternate!==e)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!u)&&!(e=u===i)&&(e=I(i,u,q),e===null?e=!1:(m(e,!0,P,u,i),u=x,x=null,e=u!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!u)&&!(e=u===r)&&(e=I(r,u,q),e===null?e=!1:(m(e,!0,U,u,r),u=x,B=x=null,e=u!==null)),e):!1}function pv(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}si.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];m(this._fragmentFiber.child,!1,Hh,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=b(this._fragmentFiber);if(r=i?r[1]||r[0]||y(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=S(r),pv(t,i);return}if(r=S(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=S(l),pv(l,i)):S(l).scrollIntoView(t),r+=i?-1:1}};function XS(t,e){return t=S(t),mv(t,e),!1}function mv(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function gv(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,Cs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(u){for(var g=0,T=0;T<Ci.length;T++){var O=Ci[T];(O.fragmentInstance!==e||O.observer!==u||O.instance!==t)&&(Ci[g++]=O)}Ci.length=g,u.observe(t)}),mv(t,e))}function jS(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,Cs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(u){typeof u.rootMargin=="string"?GS(e,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Vh(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Vh(i),ge(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function qS(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[ke])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=vi(t.nextSibling),t===null)break}return null}function YS(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=vi(t.nextSibling),t===null))return null;return t}function _v(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=vi(t.nextSibling),t===null))return null;return t}function kh(t){return t.data==="$?"||t.data==="$~"}function Xh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function WS(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function vi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var jh=null;function vv(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return vi(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function xv(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function ZS(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function KS(t){rv(function(){rv(function(e){return t(e)})})}function yv(t,e,i){switch(e=Xo(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Sv(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Pe(t,e,r,null,bS,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Pi&&(t.onclick=null),ge(t)}function qh(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);ge(t)}var xi=new Map,Mv=new Set;function jo(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var pa=It.d;It.d={f:QS,r:JS,D:$S,C:tM,L:eM,m:nM,X:aM,S:iM,M:rM};function QS(){var t=pa.f(),e=Ec();return t||e}function JS(t){var e=Ze(t);e!==null&&e.tag===5&&e.type==="form"?Tg(e):pa.r(t)}var ws=typeof document>"u"?null:document;function Ev(t,e,i){var r=ws;if(r&&typeof e=="string"&&e){var l=fi(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),Mv.has(l)||(Mv.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),Nn(e,"link",t),Ye(e),r.head.appendChild(e)))}}function $S(t){pa.D(t),Ev("dns-prefetch",t,null)}function tM(t,e){pa.C(t,e),Ev("preconnect",t,e)}function eM(t,e,i){pa.L(t,e,i);var r=ws;if(r&&t&&e){var l='link[rel="preload"][as="'+fi(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+fi(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+fi(i.imageSizes)+'"]')):l+='[href="'+fi(t)+'"]';var u=l;switch(e){case"style":u=Ds(t);break;case"script":u=Ns(t)}if(!(xi.has(u)||(t=z({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),xi.set(u,t),r.querySelector(l)!==null||e==="style"&&r.querySelector(qo(u))||e==="script"&&r.querySelector(Yo(u))))){var g=r.createElement("link");Nn(g,"link",t),e==="style"&&(g[He]=!0,g.onload=g.onerror=function(){zn(g)}),Ye(g),r.head.appendChild(g)}}}function nM(t,e){pa.m(t,e);var i=ws;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+fi(r)+'"][href="'+fi(t)+'"]',u=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Ns(t)}if(!xi.has(u)&&(t=z({rel:"modulepreload",href:t},e),xi.set(u,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Yo(u)))return}r=i.createElement("link"),Nn(r,"link",t),Ye(r),i.head.appendChild(r)}}}function iM(t,e,i){pa.S(t,e,i);var r=ws;if(r&&t){var l=yn(r).hoistableStyles,u=Ds(t);e=e||"default";var g=l.get(u);if(!g){var T={loading:0,preload:null};if(g=r.querySelector(qo(u)))T.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":e},i),(i=xi.get(u))&&Yh(t,i);var O=g=r.createElement("link");Ye(O),Nn(O,"link",t),O._p=new Promise(function(W,at){O.onload=W,O.onerror=at}),O.addEventListener("load",function(){T.loading|=1}),O.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Dc(g,e,r)}g={type:"stylesheet",instance:g,count:1,state:T},l.set(u,g)}}}function aM(t,e){pa.X(t,e);var i=ws;if(i&&t){var r=yn(i).hoistableScripts,l=Ns(t),u=r.get(l);u||(u=i.querySelector(Yo(l)),u||(t=z({src:t,async:!0},e),(e=xi.get(l))&&Wh(t,e),u=i.createElement("script"),Ye(u),Nn(u,"link",t),i.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(l,u))}}function rM(t,e){pa.M(t,e);var i=ws;if(i&&t){var r=yn(i).hoistableScripts,l=Ns(t),u=r.get(l);u||(u=i.querySelector(Yo(l)),u||(t=z({src:t,async:!0,type:"module"},e),(e=xi.get(l))&&Wh(t,e),u=i.createElement("script"),Ye(u),Nn(u,"link",t),i.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(l,u))}}function Tv(t,e,i,r){var l=(l=L.current)?jo(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Ds(i.href),e=yn(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Ds(i.href);var u=yn(l).hoistableStyles,g=u.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,g),(u=l.querySelector(qo(t)))?u._p||(g.instance=u,g.state.loading=5):(u=xi.get(t),u||(u={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},xi.set(t,u)),sM(l,t,u,g.state))),e&&r===null)throw Error(s(528,""));return g}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=Ns(i),e=yn(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Ds(t){return'href="'+fi(t)+'"'}function qo(t){return'link[rel="stylesheet"]['+t+"]"}function bv(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function sM(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[He]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[He]=!0,e.onload=e.onerror=zn.bind(null,e),Nn(e,"link",i),Ye(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function Ns(t){return'[src="'+fi(t)+'"]'}function Yo(t){return"script[async]"+t}function Av(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+fi(i.href)+'"]');if(r)return e.instance=r,Ye(r),r;var l=z({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ye(r),Nn(r,"style",l),Dc(r,i.precedence,t),e.instance=r;case"stylesheet":l=Ds(i.href);var u=t.querySelector(qo(l));if(u)return e.state.loading|=4,e.instance=u,Ye(u),u;r=bv(i),(l=xi.get(l))&&Yh(r,l),u=(t.ownerDocument||t).createElement("link"),Ye(u);var g=u;return g._p=new Promise(function(T,O){g.onload=T,g.onerror=O}),Nn(u,"link",r),e.state.loading|=4,Dc(u,i.precedence,t),e.instance=u;case"script":return u=Ns(i.src),(l=t.querySelector(Yo(u)))?(e.instance=l,Ye(l),l):(r=i,(l=xi.get(u))&&(r=z({},i),Wh(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ye(l),Nn(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,Dc(r,i.precedence,t));return e.instance}function Dc(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,u=l,g=0;g<r.length;g++){var T=r[g];if(T.dataset.precedence===e)u=T;else if(u!==l)break}u?u.parentNode.insertBefore(t,u.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function Yh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Wh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Nc=null;function Rv(t,e,i){if(Nc===null){var r=new Map,l=Nc=new Map;l.set(i,r)}else l=Nc,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var u=i[l];if(!(u[ke]||u[bt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var g=u.getAttribute(e)||"";g=t+g;var T=r.get(g);T?T.push(u):r.set(g,[u])}}return r}function Zh(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function oM(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Cv(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function wv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Dv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Nv(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=Dv(e),t.suspenseyImages.push(e)),t=uM.bind(t),e.decode().then(t,t))}function lM(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Ds(r.href),u=e.querySelector(qo(l));if(u){e=u._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Wo.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=u,Ye(u);return}u=e.ownerDocument||e,r=bv(r),(l=xi.get(l))&&Yh(r,l),u=u.createElement("link"),Ye(u);var g=u;g._p=new Promise(function(T,O){g.onload=T,g.onerror=O}),Nn(u,"link",r),i.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=Wo.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var Uc=0;function cM(t,e){return t.stylesheets&&t.count===0&&Oc(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&Oc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+e);0<t.imgBytes&&Uc===0&&(Uc=62500*RS());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Oc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Uc?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function Uv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Oc(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function Wo(){this.count--,Uv(this)}function uM(){this.imgCount--,Uv(this)}var Lc=null;function Oc(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Lc=new Map,e.forEach(fM,t),Lc=null,Wo.call(t))}function fM(t,e){if(!(e.state.loading&4)){var i=Lc.get(t);if(i)var r=i.get(null);else{i=new Map,Lc.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var g=l[u];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(i.set(g.dataset.precedence,g),r=g)}r&&i.set(null,r)}l=e.instance,g=l.getAttribute("data-precedence"),u=i.get(g)||r,u===r&&i.set(null,l),i.set(g,l),this.count++,r=Wo.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),u?u.parentNode.insertBefore(l,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Us={$$typeof:ut,Provider:null,Consumer:null,_currentValue:re,_currentValue2:re,_threadCount:0};function hM(t,e,i,r,l,u,g,T,O){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=lo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=lo(0),this.hiddenUpdates=lo(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=O,this.transitionTypes=null,this.incompleteTransitions=new Map}function Lv(t,e,i,r,l,u,g,T,O,W,at,pt){return t=new hM(t,e,i,g,O,W,at,pt,T),e=1,u===!0&&(e|=24),u=Xn(3,null,null,e),t.current=u,u.stateNode=t,e=uf(),e.refCount++,t.pooledCache=e,e.refCount++,u.memoizedState={element:r,isDehydrated:i,cache:e},pf(u),t}function Ov(t){return t?(t=as,t):as}function zv(t,e,i,r,l,u){l=Ov(l),r.context===null?r.context=l:r.pendingContext=l,r=Pa(e),r.payload={element:i},u=u===void 0?null:u,u!==null&&(r.callback=u),i=Ba(t,r,e),i!==null&&(Wn(i,t,e),bo(i,t,e))}function Pv(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function Kh(t,e){Pv(t,e),(t=t.alternate)&&Pv(t,e)}function Bv(t){if(t.tag===13||t.tag===31){var e=gr(t,67108864);e!==null&&Wn(e,t,67108864),Kh(t,67108864)}}function Iv(t){if(t.tag===13||t.tag===31){var e=ri();e=ot(e);var i=gr(t,e);i!==null&&Wn(i,t,e),Kh(t,e)}}var Ls=!0;function dM(t,e,i,r){var l=Rt.T;Rt.T=null;var u=It.p;try{It.p=2,Qh(t,e,i,r)}finally{It.p=u,Rt.T=l}}function pM(t,e,i,r){var l=Rt.T;Rt.T=null;var u=It.p;try{It.p=8,Qh(t,e,i,r)}finally{It.p=u,Rt.T=l}}function Qh(t,e,i,r){if(Ls){var l=Jh(r);if(l===null)Uh(t,e,r,zc,i),Hv(t,r);else if(gM(l,t,e,i,r))r.stopPropagation();else if(Hv(t,r),e&4&&-1<mM.indexOf(t)){for(;l!==null;){var u=Ze(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var g=zi(u.pendingLanes);if(g!==0){var T=u;for(T.pendingLanes|=2,T.entangledLanes|=2;g;){var O=1<<31-On(g);T.entanglements[1]|=O,g&=~O}qi(u),(Ne&6)===0&&(yc=k()+500,Go(0))}}break;case 31:case 13:T=gr(u,2),T!==null&&Wn(T,u,2),Ec(),Kh(u,2)}if(u=Jh(r),u===null&&Uh(t,e,r,zc,i),u===l)break;l=u}l!==null&&r.stopPropagation()}else Uh(t,e,r,null,i)}}function Jh(t){return t=Pu(t),$h(t)}var zc=null;function $h(t){if(zc=null,t=qt(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=h(e),t!==null)return t;t=null}else if(i===31){if(t=d(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return zc=t,null}function Fv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(zt()){case ft:return 2;case vt:return 8;case Ot:case Pt:return 32;case oe:return 268435456;default:return 32}default:return 32}}var td=!1,Za=null,Ka=null,Qa=null,Zo=new Map,Ko=new Map,Ja=[],mM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Hv(t,e){switch(t){case"focusin":case"focusout":Za=null;break;case"dragenter":case"dragleave":Ka=null;break;case"mouseover":case"mouseout":Qa=null;break;case"pointerover":case"pointerout":Zo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ko.delete(e.pointerId)}}function Qo(t,e,i,r,l,u){return t===null||t.nativeEvent!==u?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:u,targetContainers:[l]},e!==null&&(e=Ze(e),e!==null&&Bv(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function gM(t,e,i,r,l){switch(e){case"focusin":return Za=Qo(Za,t,e,i,r,l),!0;case"dragenter":return Ka=Qo(Ka,t,e,i,r,l),!0;case"mouseover":return Qa=Qo(Qa,t,e,i,r,l),!0;case"pointerover":var u=l.pointerId;return Zo.set(u,Qo(Zo.get(u)||null,t,e,i,r,l)),!0;case"gotpointercapture":return u=l.pointerId,Ko.set(u,Qo(Ko.get(u)||null,t,e,i,r,l)),!0}return!1}function Gv(t){var e=qt(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=h(i),e!==null){t.blockedOn=e,Et(t.priority,function(){Iv(i)});return}}else if(e===31){if(e=d(i),e!==null){t.blockedOn=e,Et(t.priority,function(){Iv(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Pc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=Jh(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);zu=r,i.target.dispatchEvent(r),zu=null}else return e=Ze(i),e!==null&&Bv(e),t.blockedOn=i,!1;e.shift()}return!0}function Vv(t,e,i){Pc(t)&&i.delete(e)}function _M(){td=!1,Za!==null&&Pc(Za)&&(Za=null),Ka!==null&&Pc(Ka)&&(Ka=null),Qa!==null&&Pc(Qa)&&(Qa=null),Zo.forEach(Vv),Ko.forEach(Vv)}function Bc(t,e){t.blockedOn===e&&(t.blockedOn=null,td||(td=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,_M)))}var Ic=null;function kv(t){Ic!==t&&(Ic=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Ic===t&&(Ic=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if($h(r||i)===null)continue;break}var u=Ze(i);u!==null&&(t.splice(e,3),e-=3,zf(u,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Os(t){function e(O){return Bc(O,t)}Za!==null&&Bc(Za,t),Ka!==null&&Bc(Ka,t),Qa!==null&&Bc(Qa,t),Zo.forEach(e),Ko.forEach(e);for(var i=0;i<Ja.length;i++){var r=Ja[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Ja.length&&(i=Ja[0],i.blockedOn===null);)Gv(i),i.blockedOn===null&&Ja.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],u=i[r+1],g=l[Nt]||null;if(typeof u=="function")g||kv(i);else if(g){var T=null;if(u&&u.hasAttribute("formAction")){if(l=u,g=u[Nt]||null)T=g.formAction;else if($h(l)!==null)continue}else T=g.action;typeof T=="function"?i[r+1]=T:(i.splice(r,3),r-=3),kv(i)}}}function Xv(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function ed(t){this._internalRoot=t}Fc.prototype.render=ed.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=ri();zv(i,r,t,e,null,null)},Fc.prototype.unmount=ed.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;zv(t.current,2,null,t,null,null),Ec(),e[Jt]=null}};function Fc(t){this._internalRoot=t}Fc.prototype.unstable_scheduleHydration=function(t){if(t){var e=J();t={blockedOn:null,target:t,priority:e};for(var i=0;i<Ja.length&&e!==0&&e<Ja[i].priority;i++);Ja.splice(i,0,t),i===0&&Gv(t)}};var jv=n.version;if(jv!=="19.3.1")throw Error(s(527,jv,"19.3.1"));It.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=_(e),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var vM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Rt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hc.isDisabled&&Hc.supportsFiber)try{Te=Hc.inject(vM),qe=Hc}catch{}}return $o.createRoot=function(t,e){if(!c(t))throw Error(s(299));var i=!1,r="",l=Og,u=zg,g=Pg;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(u=e.onCaughtError),e.onRecoverableError!==void 0&&(g=e.onRecoverableError)),e=Lv(t,1,!1,null,null,i,r,null,l,u,g,Xv),t[Jt]=e.current,Nh(t),new ed(e)},$o.hydrateRoot=function(t,e,i){if(!c(t))throw Error(s(299));var r=!1,l="",u=Og,g=zg,T=Pg,O=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(u=i.onUncaughtError),i.onCaughtError!==void 0&&(g=i.onCaughtError),i.onRecoverableError!==void 0&&(T=i.onRecoverableError),i.formState!==void 0&&(O=i.formState)),e=Lv(t,1,!0,e,i??null,r,l,O,u,g,T,Xv),e.context=Ov(null),i=e.current,r=ri(),r=ot(r),l=Pa(r),l.callback=null,Ba(i,l,r),i=r,e.current.lanes=i,dr(e,i),qi(e),t[Jt]=e.current,Nh(t),new Fc(e)},$o.version="19.3.1",$o}var e0;function CM(){if(e0)return ad.exports;e0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),ad.exports=RM(),ad.exports}var wM=CM();/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DM=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),NM=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(n,a,s)=>s?s.toUpperCase():a.toLowerCase()),n0=o=>{const n=NM(o);return n.charAt(0).toUpperCase()+n.slice(1)},ox=(...o)=>o.filter((n,a,s)=>!!n&&n.trim()!==""&&s.indexOf(n)===a).join(" ").trim(),UM=o=>{for(const n in o)if(n.startsWith("aria-")||n==="role"||n==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var LM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OM=Ln.forwardRef(({color:o="currentColor",size:n=24,strokeWidth:a=2,absoluteStrokeWidth:s,className:c="",children:f,iconNode:h,...d},p)=>Ln.createElement("svg",{ref:p,...LM,width:n,height:n,stroke:o,strokeWidth:s?Number(a)*24/Number(n):a,className:ox("lucide",c),...!f&&!UM(d)&&{"aria-hidden":"true"},...d},[...h.map(([_,v])=>Ln.createElement(_,v)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rn=(o,n)=>{const a=Ln.forwardRef(({className:s,...c},f)=>Ln.createElement(OM,{ref:f,iconNode:n,className:ox(`lucide-${DM(n0(o))}`,`lucide-${o}`,s),...c}));return a.displayName=n0(o),a};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zM=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],PM=rn("arrow-up-right",zM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BM=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],IM=rn("award",BM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FM=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],HM=rn("book-open",FM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GM=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]],lx=rn("chart-column",GM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VM=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],kM=rn("check",VM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XM=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],i0=rn("copy",XM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Gc=rn("download",jM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qM=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],YM=rn("external-link",qM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],ZM=rn("globe",WM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],QM=rn("layers",KM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],a0=rn("mail",JM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $M=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],tE=rn("map-pin",$M);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eE=[["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 18h16",key:"19g7jn"}],["path",{d:"M4 6h16",key:"1o0s65"}]],nE=rn("menu",eE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iE=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],aE=rn("moon",iE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rE=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],sE=rn("phone",rE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oE=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],lE=rn("sun",oE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cE=[["path",{d:"M16 17h6v-6",key:"t6n2it"}],["path",{d:"m22 17-8.5-8.5-5 5L2 7",key:"x473p"}]],uE=rn("trending-down",cE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fE=[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]],hE=rn("trending-up",fE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dE=[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",key:"wrbu53"}],["path",{d:"M15 18H9",key:"1lyqi6"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",key:"lysw3i"}],["circle",{cx:"17",cy:"18",r:"2",key:"332jqn"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}]],cx=rn("truck",dE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pE=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],mE=rn("users",pE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gE=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],r0=rn("x",gE),Je={location:"Dhaka, Bangladesh",email:"fatin.ishti2000@gmail.com",phone:"+880 1303-143504",phoneHref:"tel:+8801303143504",linkedin:"https://linkedin.com/in/fatin-ishtihad-b5375b1b2",linkedinLabel:"linkedin.com/in/fatin-ishtihad",github:"https://github.com/Fatin203",githubLabel:"github.com/Fatin203",cvPdf:"./Fatin_Ishtihad_CV.pdf",portrait:"./images/portrait-outdoor.jpg"},_E=[{step:"01",code:"INGEST",title:"Data Collection & QA",desc:"Cleaning raw ERP, CSV, and operational datasets in Python & Excel to surface clean baselines.",tool:"Pandas · Excel · DBeaver"},{step:"02",code:"DIAGNOSE",title:"Margin & Flow Analysis",desc:"Identifying discount leakage, fulfillment bottlenecks, and cost drivers using EDA and Six Sigma thinking.",tool:"EDA · Lean Six Sigma"},{step:"03",code:"DEPLOY",title:"Dashboards & Web Build",desc:"Shipping interactive BI views (Plotly/Streamlit) and customer-facing web platforms like Dorkar365.com.",tool:"Streamlit · UX · Web"},{step:"04",code:"EXECUTE",title:"Leadership & Logistics",desc:"Coordinating teams, recruitment pipelines, vendors, and live flagship events from plan to wrap-up.",tool:"BIZ BEE · BUEDF"}],vE=[{tier:"0% (None)",profit:320988,margin:34,items:4798,positive:!0,note:"Core profit engine"},{tier:"1%–20%",profit:100785,margin:17.4,items:3803,positive:!0,note:"Healthy promotional band"},{tier:"21%–40%",profit:-35817,margin:-16.8,items:851,positive:!1,note:"Margin erosion zone"},{tier:">40% Heavy",profit:-99559,margin:-78.2,items:542,positive:!1,note:"Severe net financial loss"}],xE=[{mode:"Standard Class",days:5,volume:5968,profit:164089,pct:60},{mode:"Second Class",days:3.2,volume:1945,profit:57447,pct:19},{mode:"First Class",days:2.18,volume:1538,profit:48970,pct:15},{mode:"Same Day",days:.04,volume:543,profit:15892,pct:6}],yE=[{name:"Tables",value:"-$17.7K",discount:"26.1% avg discount"},{name:"Bookcases",value:"-$3.5K",discount:"21.1% avg discount"},{name:"Supplies",value:"-$1.2K",discount:"Over-discounted"}],SE=[{name:"Copiers",value:"+$55.6K",note:"Highest profit driver"},{name:"Phones",value:"+$44.5K",note:"Strong volume + margin"},{name:"Accessories",value:"+$41.9K",note:"Low discount erosion"}],ME=[{period:"Feb 2023 — Nov 2025",duration:"2 yrs 9 mos",role:"Assistant Director, Organizing & Management",org:"BRAC University Business Club (BIZ BEE)",location:"Dhaka, Bangladesh",summary:"Directed end-to-end event logistics, cross-functional committee operations, and structured talent recruitment for one of BRAC University’s largest business clubs.",bullets:['Designed and executed "BEE HUNT," a multi-stage recruitment evaluation combining structured interviews and analytical exams.',"Mentored incoming cohorts on corporate norms, skill development, and practical career mapping ahead of their first professional roles.","Orchestrated logistics and stakeholder networking across 17+ flagship university events, including HSBC Business Case Competition 2025, Biz Verse 2024, Brainics 2023, and Uddomi Ami 2023–2024."]},{period:"Feb 2023 — Dec 2024",duration:"1 yr 10 mos",role:"Senior Executive, Research & Publication",org:"BRAC University Entrepreneurship Development Forum (BUEDF)",location:"Dhaka, Bangladesh",summary:"Bridged editorial research, visual communication, and AI discourse across print magazine publications and digital event campaigns.",bullets:['Authored the lead feature "The Ethics of AI in Business: Balancing Progress with Responsibility" and co-published Entrova Edition 1.0 magazine.',"Managed social media copywriting and messaging strategy across major BUEDF event campaigns.","Designed promotional posters and campaign assets as part of the forum’s in-house creative team."]}],EE=[{school:"BRAC University",degree:"Bachelor of Business Administration (BBA)",focus:"Major in Supply Chain Management · Minor in Management Information Systems (MIS)",period:"Expected 2027",badge:"81 / 130 Credits"},{school:"Rajuk Uttara Model College (RUMC)",degree:"Higher Secondary Certificate (HSC)",focus:"Academic Distinction",period:"2018 – 2022",badge:"GPA 5.00"}],TE=[{issuer:"Council for Six Sigma Certification (CSSC)",title:"Six Sigma White Belt Certification",meta:"Dec 2026",credentialId:"ru42SjPIIS"},{issuer:"HP LIFE",title:"Effective Business Websites",meta:"Dec 2026",credentialId:"b3f82b9f-716d-49b3-aeba-1234d78c7cd5"},{issuer:"GP Academy",title:"AI & Machine Learning Fundamentals",meta:"Python · Data Analysis",credentialId:null},{issuer:"GP Academy",title:"Project-Based Excel & Career with AI",meta:"Pivot Tables · Dashboards · Complex Formulas",credentialId:null}],Or={name:"Sharhat Ahammed Kabir",title:"Deputy Manager, Supply Chain Management",company:"Meghna Group",phone:"+880 1847-348426",email:"sharhat@mohammadandsons.com"};function bE(){const[o,n]=Ln.useState("discount"),a=33e4;return w.jsxs("div",{className:"lab-panel",children:[w.jsxs("div",{className:"lab-toolbar",children:[w.jsxs("div",{className:"lab-title-group",children:[w.jsx("span",{className:"lab-badge mono",children:"INTERACTIVE EDA"}),w.jsx("span",{className:"lab-sub",children:"9,994 order lines · 5,009 orders · 2015–2018"})]}),w.jsxs("div",{className:"lab-tabs",role:"tablist","aria-label":"Superstore analytics view",children:[w.jsxs("button",{type:"button",role:"tab","aria-selected":o==="discount",className:`lab-tab ${o==="discount"?"active":""}`,onClick:()=>n("discount"),children:[w.jsx(lx,{size:14}),"Margin Erosion"]}),w.jsxs("button",{type:"button",role:"tab","aria-selected":o==="shipping",className:`lab-tab ${o==="shipping"?"active":""}`,onClick:()=>n("shipping"),children:[w.jsx(cx,{size:14}),"Shipping Modes"]})]})]}),o==="discount"?w.jsxs("div",{className:"lab-body",children:[w.jsxs("p",{className:"lab-insight",children:["Zero-discount orders generate ",w.jsx("strong",{children:"+$321.0K"})," profit at a"," ",w.jsx("strong",{children:"34.0% avg margin"}),". Discounting past 20% flips orders into"," ",w.jsx("strong",{className:"text-danger",children:"-$135.4K combined net loss"}),"."]}),w.jsx("div",{className:"bar-list",children:vE.map(s=>{const c=Math.max(8,Math.abs(s.profit)/a*100);return w.jsxs("div",{className:"bar-row",children:[w.jsxs("div",{className:"bar-meta",children:[w.jsx("span",{className:"bar-label",children:s.tier}),w.jsxs("span",{className:`bar-val mono ${s.positive?"pos":"neg"}`,children:[s.positive?"+":"-","$",Math.abs(s.profit/1e3).toFixed(1),"K",w.jsxs("span",{className:"bar-margin",children:[" ","(",s.margin>0?"+":"",s.margin,"% margin)"]})]})]}),w.jsx("div",{className:"bar-track",children:w.jsx("div",{className:`bar-fill ${s.positive?"pos":"neg"}`,style:{width:`${c}%`}})}),w.jsxs("div",{className:"bar-footnote",children:[w.jsx("span",{children:s.note}),w.jsxs("span",{className:"mono",children:[s.items.toLocaleString()," lines"]})]})]},s.tier)})}),w.jsxs("div",{className:"subcat-split",children:[w.jsxs("div",{className:"subcat-box",children:[w.jsxs("div",{className:"subcat-head neg",children:[w.jsx(uE,{size:14})," Loss-Making Sub-Categories"]}),yE.map(s=>w.jsxs("div",{className:"subcat-row",children:[w.jsx("span",{children:s.name}),w.jsx("span",{className:"mono neg",children:s.value})]},s.name))]}),w.jsxs("div",{className:"subcat-box",children:[w.jsxs("div",{className:"subcat-head pos",children:[w.jsx(hE,{size:14})," Top Profit Drivers"]}),SE.map(s=>w.jsxs("div",{className:"subcat-row",children:[w.jsx("span",{children:s.name}),w.jsx("span",{className:"mono pos",children:s.value})]},s.name))]})]})]}):w.jsxs("div",{className:"lab-body",children:[w.jsxs("p",{className:"lab-insight",children:[w.jsx("strong",{children:"Standard Class"})," handles ",w.jsx("strong",{children:"60% of volume"})," at a"," ",w.jsx("strong",{children:"5.0-day"})," avg lead time, while ",w.jsx("strong",{children:"Same Day"})," fulfills in"," ",w.jsx("strong",{className:"text-accent",children:"0.04 avg days"}),"."]}),w.jsx("div",{className:"ship-grid",children:xE.map(s=>w.jsxs("div",{className:"ship-card",children:[w.jsxs("div",{className:"ship-top",children:[w.jsx("span",{className:"ship-name",children:s.mode}),w.jsxs("span",{className:"mono ship-pct",children:[s.pct,"% share"]})]}),w.jsxs("div",{className:"ship-days mono",children:[s.days,w.jsx("span",{children:" avg days"})]}),w.jsx("div",{className:"ship-bar-bg",children:w.jsx("div",{className:"ship-bar-fill",style:{width:`${s.pct}%`}})}),w.jsxs("div",{className:"ship-bottom mono",children:[w.jsxs("span",{children:[s.volume.toLocaleString()," items"]}),w.jsxs("span",{children:["+$",(s.profit/1e3).toFixed(1),"K profit"]})]})]},s.mode))})]})]})}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cp="176",AE=0,s0=1,RE=2,ux=1,CE=2,ya=3,cr=0,Kn=1,Wi=2,or=0,Qs=1,o0=2,l0=3,c0=4,wE=5,kr=100,DE=101,NE=102,UE=103,LE=104,OE=200,zE=201,PE=202,BE=203,Hd=204,Gd=205,IE=206,FE=207,HE=208,GE=209,VE=210,kE=211,XE=212,jE=213,qE=214,Vd=0,kd=1,Xd=2,$s=3,jd=4,qd=5,Yd=6,Wd=7,fx=0,YE=1,WE=2,lr=0,ZE=1,KE=2,QE=3,JE=4,$E=5,tT=6,eT=7,hx=300,to=301,eo=302,Zd=303,Kd=304,bu=306,Qd=1e3,jr=1001,Jd=1002,Oi=1003,nT=1004,Vc=1005,Zi=1006,ld=1007,qr=1008,Ta=1009,dx=1010,px=1011,ll=1012,wp=1013,Yr=1014,Sa=1015,hl=1016,Dp=1017,Np=1018,cl=1020,mx=35902,gx=1021,_x=1022,Li=1023,ul=1026,fl=1027,vx=1028,Up=1029,xx=1030,Lp=1031,Op=1033,hu=33776,du=33777,pu=33778,mu=33779,$d=35840,tp=35841,ep=35842,np=35843,ip=36196,ap=37492,rp=37496,sp=37808,op=37809,lp=37810,cp=37811,up=37812,fp=37813,hp=37814,dp=37815,pp=37816,mp=37817,gp=37818,_p=37819,vp=37820,xp=37821,gu=36492,yp=36494,Sp=36495,yx=36283,Mp=36284,Ep=36285,Tp=36286,iT=3200,aT=3201,rT=0,sT=1,sr="",Si="srgb",no="srgb-linear",xu="linear",Fe="srgb",zs=7680,u0=519,oT=512,lT=513,cT=514,Sx=515,uT=516,fT=517,hT=518,dT=519,f0=35044,h0="300 es",Ma=2e3,yu=2001;class ao{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){const s=this._listeners;return s===void 0?!1:s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){const s=this._listeners;if(s===void 0)return;const c=s[n];if(c!==void 0){const f=c.indexOf(a);f!==-1&&c.splice(f,1)}}dispatchEvent(n){const a=this._listeners;if(a===void 0)return;const s=a[n.type];if(s!==void 0){n.target=this;const c=s.slice(0);for(let f=0,h=c.length;f<h;f++)c[f].call(this,n);n.target=null}}}const Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cd=Math.PI/180,bp=180/Math.PI;function dl(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Bn[o&255]+Bn[o>>8&255]+Bn[o>>16&255]+Bn[o>>24&255]+"-"+Bn[n&255]+Bn[n>>8&255]+"-"+Bn[n>>16&15|64]+Bn[n>>24&255]+"-"+Bn[a&63|128]+Bn[a>>8&255]+"-"+Bn[a>>16&255]+Bn[a>>24&255]+Bn[s&255]+Bn[s>>8&255]+Bn[s>>16&255]+Bn[s>>24&255]).toLowerCase()}function xe(o,n,a){return Math.max(n,Math.min(a,o))}function pT(o,n){return(o%n+n)%n}function ud(o,n,a){return(1-a)*o+a*n}function tl(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Zn(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Le{constructor(n=0,a=0){Le.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,c=n.elements;return this.x=c[0]*a+c[3]*s+c[6],this.y=c[1]*a+c[4]*s+c[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=xe(this.x,n.x,a.x),this.y=xe(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=xe(this.x,n,a),this.y=xe(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(xe(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(xe(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),c=Math.sin(a),f=this.x-n.x,h=this.y-n.y;return this.x=f*s-h*c+n.x,this.y=f*c+h*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(n,a,s,c,f,h,d,p,_){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,c,f,h,d,p,_)}set(n,a,s,c,f,h,d,p,_){const v=this.elements;return v[0]=n,v[1]=c,v[2]=d,v[3]=a,v[4]=f,v[5]=p,v[6]=s,v[7]=h,v[8]=_,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,c=a.elements,f=this.elements,h=s[0],d=s[3],p=s[6],_=s[1],v=s[4],m=s[7],y=s[2],M=s[5],b=s[8],E=c[0],S=c[3],x=c[6],B=c[1],P=c[4],U=c[7],q=c[2],I=c[5],z=c[8];return f[0]=h*E+d*B+p*q,f[3]=h*S+d*P+p*I,f[6]=h*x+d*U+p*z,f[1]=_*E+v*B+m*q,f[4]=_*S+v*P+m*I,f[7]=_*x+v*U+m*z,f[2]=y*E+M*B+b*q,f[5]=y*S+M*P+b*I,f[8]=y*x+M*U+b*z,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],c=n[2],f=n[3],h=n[4],d=n[5],p=n[6],_=n[7],v=n[8];return a*h*v-a*d*_-s*f*v+s*d*p+c*f*_-c*h*p}invert(){const n=this.elements,a=n[0],s=n[1],c=n[2],f=n[3],h=n[4],d=n[5],p=n[6],_=n[7],v=n[8],m=v*h-d*_,y=d*p-v*f,M=_*f-h*p,b=a*m+s*y+c*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/b;return n[0]=m*E,n[1]=(c*_-v*s)*E,n[2]=(d*s-c*h)*E,n[3]=y*E,n[4]=(v*a-c*p)*E,n[5]=(c*f-d*a)*E,n[6]=M*E,n[7]=(s*p-_*a)*E,n[8]=(h*a-s*f)*E,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,c,f,h,d){const p=Math.cos(f),_=Math.sin(f);return this.set(s*p,s*_,-s*(p*h+_*d)+h+n,-c*_,c*p,-c*(-_*h+p*d)+d+a,0,0,1),this}scale(n,a){return this.premultiply(fd.makeScale(n,a)),this}rotate(n){return this.premultiply(fd.makeRotation(-n)),this}translate(n,a){return this.premultiply(fd.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let c=0;c<9;c++)if(a[c]!==s[c])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const fd=new fe;function Mx(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function Su(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function mT(){const o=Su("canvas");return o.style.display="block",o}const d0={};function _u(o){o in d0||(d0[o]=!0,console.warn(o))}function gT(o,n,a){return new Promise(function(s,c){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:c();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}function _T(o){const n=o.elements;n[2]=.5*n[2]+.5*n[3],n[6]=.5*n[6]+.5*n[7],n[10]=.5*n[10]+.5*n[11],n[14]=.5*n[14]+.5*n[15]}function vT(o){const n=o.elements;n[11]===-1?(n[10]=-n[10]-1,n[14]=-n[14]):(n[10]=-n[10],n[14]=-n[14]+1)}const p0=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),m0=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xT(){const o={enabled:!0,workingColorSpace:no,spaces:{},convert:function(c,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Fe&&(c.r=Ea(c.r),c.g=Ea(c.g),c.b=Ea(c.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(c.applyMatrix3(this.spaces[f].toXYZ),c.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Fe&&(c.r=Js(c.r),c.g=Js(c.g),c.b=Js(c.b))),c},fromWorkingColorSpace:function(c,f){return this.convert(c,this.workingColorSpace,f)},toWorkingColorSpace:function(c,f){return this.convert(c,f,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===sr?xu:this.spaces[c].transfer},getLuminanceCoefficients:function(c,f=this.workingColorSpace){return c.fromArray(this.spaces[f].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,f,h){return c.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[no]:{primaries:n,whitePoint:s,transfer:xu,toXYZ:p0,fromXYZ:m0,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Si},outputColorSpaceConfig:{drawingBufferColorSpace:Si}},[Si]:{primaries:n,whitePoint:s,transfer:Fe,toXYZ:p0,fromXYZ:m0,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Si}}}),o}const we=xT();function Ea(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Js(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ps;class yT{static getDataURL(n,a="image/png"){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let s;if(n instanceof HTMLCanvasElement)s=n;else{Ps===void 0&&(Ps=Su("canvas")),Ps.width=n.width,Ps.height=n.height;const c=Ps.getContext("2d");n instanceof ImageData?c.putImageData(n,0,0):c.drawImage(n,0,0,n.width,n.height),s=Ps}return s.toDataURL(a)}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=Su("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const c=s.getImageData(0,0,n.width,n.height),f=c.data;for(let h=0;h<f.length;h++)f[h]=Ea(f[h]/255)*255;return s.putImageData(c,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(Ea(a[s]/255)*255):a[s]=Ea(a[s]);return{data:a,width:n.width,height:n.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let ST=0;class zp{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ST++}),this.uuid=dl(),this.data=n,this.dataReady=!0,this.version=0}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},c=this.data;if(c!==null){let f;if(Array.isArray(c)){f=[];for(let h=0,d=c.length;h<d;h++)c[h].isDataTexture?f.push(hd(c[h].image)):f.push(hd(c[h]))}else f=hd(c);s.url=f}return a||(n.images[this.uuid]=s),s}}function hd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?yT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let MT=0;class Qn extends ao{constructor(n=Qn.DEFAULT_IMAGE,a=Qn.DEFAULT_MAPPING,s=jr,c=jr,f=Zi,h=qr,d=Li,p=Ta,_=Qn.DEFAULT_ANISOTROPY,v=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:MT++}),this.uuid=dl(),this.name="",this.source=new zp(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=c,this.magFilter=f,this.minFilter=h,this.anisotropy=_,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.isTextureArray=n.isTextureArray,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==hx)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case Qd:n.x=n.x-Math.floor(n.x);break;case jr:n.x=n.x<0?0:1;break;case Jd:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case Qd:n.y=n.y-Math.floor(n.y);break;case jr:n.y=n.y<0?0:1;break;case Jd:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=hx;Qn.DEFAULT_ANISOTROPY=1;class an{constructor(n=0,a=0,s=0,c=1){an.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=c}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,c){return this.x=n,this.y=a,this.z=s,this.w=c,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,c=this.z,f=this.w,h=n.elements;return this.x=h[0]*a+h[4]*s+h[8]*c+h[12]*f,this.y=h[1]*a+h[5]*s+h[9]*c+h[13]*f,this.z=h[2]*a+h[6]*s+h[10]*c+h[14]*f,this.w=h[3]*a+h[7]*s+h[11]*c+h[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,c,f;const p=n.elements,_=p[0],v=p[4],m=p[8],y=p[1],M=p[5],b=p[9],E=p[2],S=p[6],x=p[10];if(Math.abs(v-y)<.01&&Math.abs(m-E)<.01&&Math.abs(b-S)<.01){if(Math.abs(v+y)<.1&&Math.abs(m+E)<.1&&Math.abs(b+S)<.1&&Math.abs(_+M+x-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const P=(_+1)/2,U=(M+1)/2,q=(x+1)/2,I=(v+y)/4,z=(m+E)/4,V=(b+S)/4;return P>U&&P>q?P<.01?(s=0,c=.707106781,f=.707106781):(s=Math.sqrt(P),c=I/s,f=z/s):U>q?U<.01?(s=.707106781,c=0,f=.707106781):(c=Math.sqrt(U),s=I/c,f=V/c):q<.01?(s=.707106781,c=.707106781,f=0):(f=Math.sqrt(q),s=z/f,c=V/f),this.set(s,c,f,a),this}let B=Math.sqrt((S-b)*(S-b)+(m-E)*(m-E)+(y-v)*(y-v));return Math.abs(B)<.001&&(B=1),this.x=(S-b)/B,this.y=(m-E)/B,this.z=(y-v)/B,this.w=Math.acos((_+M+x-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=xe(this.x,n.x,a.x),this.y=xe(this.y,n.y,a.y),this.z=xe(this.z,n.z,a.z),this.w=xe(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=xe(this.x,n,a),this.y=xe(this.y,n,a),this.z=xe(this.z,n,a),this.w=xe(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(xe(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ET extends ao{constructor(n=1,a=1,s={}){super(),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=s.depth?s.depth:1,this.scissor=new an(0,0,n,a),this.scissorTest=!1,this.viewport=new an(0,0,n,a);const c={width:n,height:a,depth:this.depth};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},s);const f=new Qn(c,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let c=0,f=this.textures.length;c<f;c++)this.textures[c].image.width=n,this.textures[c].image.height=a,this.textures[c].image.depth=s;this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let a=0,s=n.textures.length;a<s;a++){this.textures[a]=n.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const c=Object.assign({},n.textures[a].image);this.textures[a].source=new zp(c)}return this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wr extends ET{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class Ex extends Qn{constructor(n=null,a=1,s=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:c},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class TT extends Qn{constructor(n=null,a=1,s=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:c},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pl{constructor(n=0,a=0,s=0,c=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=c}static slerpFlat(n,a,s,c,f,h,d){let p=s[c+0],_=s[c+1],v=s[c+2],m=s[c+3];const y=f[h+0],M=f[h+1],b=f[h+2],E=f[h+3];if(d===0){n[a+0]=p,n[a+1]=_,n[a+2]=v,n[a+3]=m;return}if(d===1){n[a+0]=y,n[a+1]=M,n[a+2]=b,n[a+3]=E;return}if(m!==E||p!==y||_!==M||v!==b){let S=1-d;const x=p*y+_*M+v*b+m*E,B=x>=0?1:-1,P=1-x*x;if(P>Number.EPSILON){const q=Math.sqrt(P),I=Math.atan2(q,x*B);S=Math.sin(S*I)/q,d=Math.sin(d*I)/q}const U=d*B;if(p=p*S+y*U,_=_*S+M*U,v=v*S+b*U,m=m*S+E*U,S===1-d){const q=1/Math.sqrt(p*p+_*_+v*v+m*m);p*=q,_*=q,v*=q,m*=q}}n[a]=p,n[a+1]=_,n[a+2]=v,n[a+3]=m}static multiplyQuaternionsFlat(n,a,s,c,f,h){const d=s[c],p=s[c+1],_=s[c+2],v=s[c+3],m=f[h],y=f[h+1],M=f[h+2],b=f[h+3];return n[a]=d*b+v*m+p*M-_*y,n[a+1]=p*b+v*y+_*m-d*M,n[a+2]=_*b+v*M+d*y-p*m,n[a+3]=v*b-d*m-p*y-_*M,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,c){return this._x=n,this._y=a,this._z=s,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,c=n._y,f=n._z,h=n._order,d=Math.cos,p=Math.sin,_=d(s/2),v=d(c/2),m=d(f/2),y=p(s/2),M=p(c/2),b=p(f/2);switch(h){case"XYZ":this._x=y*v*m+_*M*b,this._y=_*M*m-y*v*b,this._z=_*v*b+y*M*m,this._w=_*v*m-y*M*b;break;case"YXZ":this._x=y*v*m+_*M*b,this._y=_*M*m-y*v*b,this._z=_*v*b-y*M*m,this._w=_*v*m+y*M*b;break;case"ZXY":this._x=y*v*m-_*M*b,this._y=_*M*m+y*v*b,this._z=_*v*b+y*M*m,this._w=_*v*m-y*M*b;break;case"ZYX":this._x=y*v*m-_*M*b,this._y=_*M*m+y*v*b,this._z=_*v*b-y*M*m,this._w=_*v*m+y*M*b;break;case"YZX":this._x=y*v*m+_*M*b,this._y=_*M*m+y*v*b,this._z=_*v*b-y*M*m,this._w=_*v*m-y*M*b;break;case"XZY":this._x=y*v*m-_*M*b,this._y=_*M*m-y*v*b,this._z=_*v*b+y*M*m,this._w=_*v*m+y*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,c=Math.sin(s);return this._x=n.x*c,this._y=n.y*c,this._z=n.z*c,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],c=a[4],f=a[8],h=a[1],d=a[5],p=a[9],_=a[2],v=a[6],m=a[10],y=s+d+m;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-_)*M,this._z=(h-c)*M}else if(s>d&&s>m){const M=2*Math.sqrt(1+s-d-m);this._w=(v-p)/M,this._x=.25*M,this._y=(c+h)/M,this._z=(f+_)/M}else if(d>m){const M=2*Math.sqrt(1+d-s-m);this._w=(f-_)/M,this._x=(c+h)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+m-s-d);this._w=(h-c)/M,this._x=(f+_)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<Number.EPSILON?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(xe(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const c=Math.min(1,a/s);return this.slerp(n,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,c=n._y,f=n._z,h=n._w,d=a._x,p=a._y,_=a._z,v=a._w;return this._x=s*v+h*d+c*_-f*p,this._y=c*v+h*p+f*d-s*_,this._z=f*v+h*_+s*p-c*d,this._w=h*v-s*d-c*p-f*_,this._onChangeCallback(),this}slerp(n,a){if(a===0)return this;if(a===1)return this.copy(n);const s=this._x,c=this._y,f=this._z,h=this._w;let d=h*n._w+s*n._x+c*n._y+f*n._z;if(d<0?(this._w=-n._w,this._x=-n._x,this._y=-n._y,this._z=-n._z,d=-d):this.copy(n),d>=1)return this._w=h,this._x=s,this._y=c,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-a;return this._w=M*h+a*this._w,this._x=M*s+a*this._x,this._y=M*c+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const _=Math.sqrt(p),v=Math.atan2(_,d),m=Math.sin((1-a)*v)/_,y=Math.sin(a*v)/_;return this._w=h*m+this._w*y,this._x=s*m+this._x*y,this._y=c*m+this._y*y,this._z=f*m+this._z*y,this._onChangeCallback(),this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),c=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(c*Math.sin(n),c*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class nt{constructor(n=0,a=0,s=0){nt.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(g0.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(g0.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,c=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*c,this.y=f[1]*a+f[4]*s+f[7]*c,this.z=f[2]*a+f[5]*s+f[8]*c,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,c=this.z,f=n.elements,h=1/(f[3]*a+f[7]*s+f[11]*c+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*c+f[12])*h,this.y=(f[1]*a+f[5]*s+f[9]*c+f[13])*h,this.z=(f[2]*a+f[6]*s+f[10]*c+f[14])*h,this}applyQuaternion(n){const a=this.x,s=this.y,c=this.z,f=n.x,h=n.y,d=n.z,p=n.w,_=2*(h*c-d*s),v=2*(d*a-f*c),m=2*(f*s-h*a);return this.x=a+p*_+h*m-d*v,this.y=s+p*v+d*_-f*m,this.z=c+p*m+f*v-h*_,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,c=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*c,this.y=f[1]*a+f[5]*s+f[9]*c,this.z=f[2]*a+f[6]*s+f[10]*c,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=xe(this.x,n.x,a.x),this.y=xe(this.y,n.y,a.y),this.z=xe(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=xe(this.x,n,a),this.y=xe(this.y,n,a),this.z=xe(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(xe(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,c=n.y,f=n.z,h=a.x,d=a.y,p=a.z;return this.x=c*p-f*d,this.y=f*h-s*p,this.z=s*d-c*h,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return dd.copy(this).projectOnVector(n),this.sub(dd)}reflect(n){return this.sub(dd.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(xe(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,c=this.z-n.z;return a*a+s*s+c*c}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const c=Math.sin(a)*n;return this.x=c*Math.sin(s),this.y=Math.cos(a)*n,this.z=c*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),c=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=c,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const dd=new nt,g0=new pl;class ml{constructor(n=new nt(1/0,1/0,1/0),a=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(wi.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(wi.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=wi.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)n.isMesh===!0?n.getVertexPosition(h,wi):wi.fromBufferAttribute(f,h),wi.applyMatrix4(n.matrixWorld),this.expandByPoint(wi);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),kc.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),kc.copy(s.boundingBox)),kc.applyMatrix4(n.matrixWorld),this.union(kc)}const c=n.children;for(let f=0,h=c.length;f<h;f++)this.expandByObject(c[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,wi),wi.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(el),Xc.subVectors(this.max,el),Bs.subVectors(n.a,el),Is.subVectors(n.b,el),Fs.subVectors(n.c,el),tr.subVectors(Is,Bs),er.subVectors(Fs,Is),zr.subVectors(Bs,Fs);let a=[0,-tr.z,tr.y,0,-er.z,er.y,0,-zr.z,zr.y,tr.z,0,-tr.x,er.z,0,-er.x,zr.z,0,-zr.x,-tr.y,tr.x,0,-er.y,er.x,0,-zr.y,zr.x,0];return!pd(a,Bs,Is,Fs,Xc)||(a=[1,0,0,0,1,0,0,0,1],!pd(a,Bs,Is,Fs,Xc))?!1:(jc.crossVectors(tr,er),a=[jc.x,jc.y,jc.z],pd(a,Bs,Is,Fs,Xc))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,wi).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(wi).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(ma),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}}const ma=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],wi=new nt,kc=new ml,Bs=new nt,Is=new nt,Fs=new nt,tr=new nt,er=new nt,zr=new nt,el=new nt,Xc=new nt,jc=new nt,Pr=new nt;function pd(o,n,a,s,c){for(let f=0,h=o.length-3;f<=h;f+=3){Pr.fromArray(o,f);const d=c.x*Math.abs(Pr.x)+c.y*Math.abs(Pr.y)+c.z*Math.abs(Pr.z),p=n.dot(Pr),_=a.dot(Pr),v=s.dot(Pr);if(Math.max(-Math.max(p,_,v),Math.min(p,_,v))>d)return!1}return!0}const bT=new ml,nl=new nt,md=new nt;class Au{constructor(n=new nt,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):bT.setFromPoints(n).getCenter(s);let c=0;for(let f=0,h=n.length;f<h;f++)c=Math.max(c,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(c),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;nl.subVectors(n,this.center);const a=nl.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),c=(s-this.radius)*.5;this.center.addScaledVector(nl,c/s),this.radius+=c}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(md.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(nl.copy(n.center).add(md)),this.expandByPoint(nl.copy(n.center).sub(md))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ga=new nt,gd=new nt,qc=new nt,nr=new nt,_d=new nt,Yc=new nt,vd=new nt;class Tx{constructor(n=new nt,a=new nt(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,ga)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=ga.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(ga.copy(this.origin).addScaledVector(this.direction,a),ga.distanceToSquared(n))}distanceSqToSegment(n,a,s,c){gd.copy(n).add(a).multiplyScalar(.5),qc.copy(a).sub(n).normalize(),nr.copy(this.origin).sub(gd);const f=n.distanceTo(a)*.5,h=-this.direction.dot(qc),d=nr.dot(this.direction),p=-nr.dot(qc),_=nr.lengthSq(),v=Math.abs(1-h*h);let m,y,M,b;if(v>0)if(m=h*p-d,y=h*d-p,b=f*v,m>=0)if(y>=-b)if(y<=b){const E=1/v;m*=E,y*=E,M=m*(m+h*y+2*d)+y*(h*m+y+2*p)+_}else y=f,m=Math.max(0,-(h*y+d)),M=-m*m+y*(y+2*p)+_;else y=-f,m=Math.max(0,-(h*y+d)),M=-m*m+y*(y+2*p)+_;else y<=-b?(m=Math.max(0,-(-h*f+d)),y=m>0?-f:Math.min(Math.max(-f,-p),f),M=-m*m+y*(y+2*p)+_):y<=b?(m=0,y=Math.min(Math.max(-f,-p),f),M=y*(y+2*p)+_):(m=Math.max(0,-(h*f+d)),y=m>0?f:Math.min(Math.max(-f,-p),f),M=-m*m+y*(y+2*p)+_);else y=h>0?-f:f,m=Math.max(0,-(h*y+d)),M=-m*m+y*(y+2*p)+_;return s&&s.copy(this.origin).addScaledVector(this.direction,m),c&&c.copy(gd).addScaledVector(qc,y),M}intersectSphere(n,a){ga.subVectors(n.center,this.origin);const s=ga.dot(this.direction),c=ga.dot(ga)-s*s,f=n.radius*n.radius;if(c>f)return null;const h=Math.sqrt(f-c),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,a):this.at(d,a)}intersectsSphere(n){return this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,c,f,h,d,p;const _=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,y=this.origin;return _>=0?(s=(n.min.x-y.x)*_,c=(n.max.x-y.x)*_):(s=(n.max.x-y.x)*_,c=(n.min.x-y.x)*_),v>=0?(f=(n.min.y-y.y)*v,h=(n.max.y-y.y)*v):(f=(n.max.y-y.y)*v,h=(n.min.y-y.y)*v),s>h||f>c||((f>s||isNaN(s))&&(s=f),(h<c||isNaN(c))&&(c=h),m>=0?(d=(n.min.z-y.z)*m,p=(n.max.z-y.z)*m):(d=(n.max.z-y.z)*m,p=(n.min.z-y.z)*m),s>p||d>c)||((d>s||s!==s)&&(s=d),(p<c||c!==c)&&(c=p),c<0)?null:this.at(s>=0?s:c,a)}intersectsBox(n){return this.intersectBox(n,ga)!==null}intersectTriangle(n,a,s,c,f){_d.subVectors(a,n),Yc.subVectors(s,n),vd.crossVectors(_d,Yc);let h=this.direction.dot(vd),d;if(h>0){if(c)return null;d=1}else if(h<0)d=-1,h=-h;else return null;nr.subVectors(this.origin,n);const p=d*this.direction.dot(Yc.crossVectors(nr,Yc));if(p<0)return null;const _=d*this.direction.dot(_d.cross(nr));if(_<0||p+_>h)return null;const v=-d*nr.dot(vd);return v<0?null:this.at(v/h,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class en{constructor(n,a,s,c,f,h,d,p,_,v,m,y,M,b,E,S){en.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,c,f,h,d,p,_,v,m,y,M,b,E,S)}set(n,a,s,c,f,h,d,p,_,v,m,y,M,b,E,S){const x=this.elements;return x[0]=n,x[4]=a,x[8]=s,x[12]=c,x[1]=f,x[5]=h,x[9]=d,x[13]=p,x[2]=_,x[6]=v,x[10]=m,x[14]=y,x[3]=M,x[7]=b,x[11]=E,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new en().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,c=1/Hs.setFromMatrixColumn(n,0).length(),f=1/Hs.setFromMatrixColumn(n,1).length(),h=1/Hs.setFromMatrixColumn(n,2).length();return a[0]=s[0]*c,a[1]=s[1]*c,a[2]=s[2]*c,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*h,a[9]=s[9]*h,a[10]=s[10]*h,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,c=n.y,f=n.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(c),_=Math.sin(c),v=Math.cos(f),m=Math.sin(f);if(n.order==="XYZ"){const y=h*v,M=h*m,b=d*v,E=d*m;a[0]=p*v,a[4]=-p*m,a[8]=_,a[1]=M+b*_,a[5]=y-E*_,a[9]=-d*p,a[2]=E-y*_,a[6]=b+M*_,a[10]=h*p}else if(n.order==="YXZ"){const y=p*v,M=p*m,b=_*v,E=_*m;a[0]=y+E*d,a[4]=b*d-M,a[8]=h*_,a[1]=h*m,a[5]=h*v,a[9]=-d,a[2]=M*d-b,a[6]=E+y*d,a[10]=h*p}else if(n.order==="ZXY"){const y=p*v,M=p*m,b=_*v,E=_*m;a[0]=y-E*d,a[4]=-h*m,a[8]=b+M*d,a[1]=M+b*d,a[5]=h*v,a[9]=E-y*d,a[2]=-h*_,a[6]=d,a[10]=h*p}else if(n.order==="ZYX"){const y=h*v,M=h*m,b=d*v,E=d*m;a[0]=p*v,a[4]=b*_-M,a[8]=y*_+E,a[1]=p*m,a[5]=E*_+y,a[9]=M*_-b,a[2]=-_,a[6]=d*p,a[10]=h*p}else if(n.order==="YZX"){const y=h*p,M=h*_,b=d*p,E=d*_;a[0]=p*v,a[4]=E-y*m,a[8]=b*m+M,a[1]=m,a[5]=h*v,a[9]=-d*v,a[2]=-_*v,a[6]=M*m+b,a[10]=y-E*m}else if(n.order==="XZY"){const y=h*p,M=h*_,b=d*p,E=d*_;a[0]=p*v,a[4]=-m,a[8]=_*v,a[1]=y*m+E,a[5]=h*v,a[9]=M*m-b,a[2]=b*m-M,a[6]=d*v,a[10]=E*m+y}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(AT,n,RT)}lookAt(n,a,s){const c=this.elements;return oi.subVectors(n,a),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),ir.crossVectors(s,oi),ir.lengthSq()===0&&(Math.abs(s.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),ir.crossVectors(s,oi)),ir.normalize(),Wc.crossVectors(oi,ir),c[0]=ir.x,c[4]=Wc.x,c[8]=oi.x,c[1]=ir.y,c[5]=Wc.y,c[9]=oi.y,c[2]=ir.z,c[6]=Wc.z,c[10]=oi.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,c=a.elements,f=this.elements,h=s[0],d=s[4],p=s[8],_=s[12],v=s[1],m=s[5],y=s[9],M=s[13],b=s[2],E=s[6],S=s[10],x=s[14],B=s[3],P=s[7],U=s[11],q=s[15],I=c[0],z=c[4],V=c[8],N=c[12],C=c[1],F=c[5],st=c[9],tt=c[13],ct=c[2],ut=c[6],X=c[10],rt=c[14],Z=c[3],xt=c[7],yt=c[11],Bt=c[15];return f[0]=h*I+d*C+p*ct+_*Z,f[4]=h*z+d*F+p*ut+_*xt,f[8]=h*V+d*st+p*X+_*yt,f[12]=h*N+d*tt+p*rt+_*Bt,f[1]=v*I+m*C+y*ct+M*Z,f[5]=v*z+m*F+y*ut+M*xt,f[9]=v*V+m*st+y*X+M*yt,f[13]=v*N+m*tt+y*rt+M*Bt,f[2]=b*I+E*C+S*ct+x*Z,f[6]=b*z+E*F+S*ut+x*xt,f[10]=b*V+E*st+S*X+x*yt,f[14]=b*N+E*tt+S*rt+x*Bt,f[3]=B*I+P*C+U*ct+q*Z,f[7]=B*z+P*F+U*ut+q*xt,f[11]=B*V+P*st+U*X+q*yt,f[15]=B*N+P*tt+U*rt+q*Bt,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],c=n[8],f=n[12],h=n[1],d=n[5],p=n[9],_=n[13],v=n[2],m=n[6],y=n[10],M=n[14],b=n[3],E=n[7],S=n[11],x=n[15];return b*(+f*p*m-c*_*m-f*d*y+s*_*y+c*d*M-s*p*M)+E*(+a*p*M-a*_*y+f*h*y-c*h*M+c*_*v-f*p*v)+S*(+a*_*m-a*d*M-f*h*m+s*h*M+f*d*v-s*_*v)+x*(-c*d*v-a*p*m+a*d*y+c*h*m-s*h*y+s*p*v)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const c=this.elements;return n.isVector3?(c[12]=n.x,c[13]=n.y,c[14]=n.z):(c[12]=n,c[13]=a,c[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],c=n[2],f=n[3],h=n[4],d=n[5],p=n[6],_=n[7],v=n[8],m=n[9],y=n[10],M=n[11],b=n[12],E=n[13],S=n[14],x=n[15],B=m*S*_-E*y*_+E*p*M-d*S*M-m*p*x+d*y*x,P=b*y*_-v*S*_-b*p*M+h*S*M+v*p*x-h*y*x,U=v*E*_-b*m*_+b*d*M-h*E*M-v*d*x+h*m*x,q=b*m*p-v*E*p-b*d*y+h*E*y+v*d*S-h*m*S,I=a*B+s*P+c*U+f*q;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/I;return n[0]=B*z,n[1]=(E*y*f-m*S*f-E*c*M+s*S*M+m*c*x-s*y*x)*z,n[2]=(d*S*f-E*p*f+E*c*_-s*S*_-d*c*x+s*p*x)*z,n[3]=(m*p*f-d*y*f-m*c*_+s*y*_+d*c*M-s*p*M)*z,n[4]=P*z,n[5]=(v*S*f-b*y*f+b*c*M-a*S*M-v*c*x+a*y*x)*z,n[6]=(b*p*f-h*S*f-b*c*_+a*S*_+h*c*x-a*p*x)*z,n[7]=(h*y*f-v*p*f+v*c*_-a*y*_-h*c*M+a*p*M)*z,n[8]=U*z,n[9]=(b*m*f-v*E*f-b*s*M+a*E*M+v*s*x-a*m*x)*z,n[10]=(h*E*f-b*d*f+b*s*_-a*E*_-h*s*x+a*d*x)*z,n[11]=(v*d*f-h*m*f-v*s*_+a*m*_+h*s*M-a*d*M)*z,n[12]=q*z,n[13]=(v*E*c-b*m*c+b*s*y-a*E*y-v*s*S+a*m*S)*z,n[14]=(b*d*c-h*E*c-b*s*p+a*E*p+h*s*S-a*d*S)*z,n[15]=(h*m*c-v*d*c+v*s*p-a*m*p-h*s*y+a*d*y)*z,this}scale(n){const a=this.elements,s=n.x,c=n.y,f=n.z;return a[0]*=s,a[4]*=c,a[8]*=f,a[1]*=s,a[5]*=c,a[9]*=f,a[2]*=s,a[6]*=c,a[10]*=f,a[3]*=s,a[7]*=c,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],c=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,c))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),c=Math.sin(a),f=1-s,h=n.x,d=n.y,p=n.z,_=f*h,v=f*d;return this.set(_*h+s,_*d-c*p,_*p+c*d,0,_*d+c*p,v*d+s,v*p-c*h,0,_*p-c*d,v*p+c*h,f*p*p+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,c,f,h){return this.set(1,s,f,0,n,1,h,0,a,c,1,0,0,0,0,1),this}compose(n,a,s){const c=this.elements,f=a._x,h=a._y,d=a._z,p=a._w,_=f+f,v=h+h,m=d+d,y=f*_,M=f*v,b=f*m,E=h*v,S=h*m,x=d*m,B=p*_,P=p*v,U=p*m,q=s.x,I=s.y,z=s.z;return c[0]=(1-(E+x))*q,c[1]=(M+U)*q,c[2]=(b-P)*q,c[3]=0,c[4]=(M-U)*I,c[5]=(1-(y+x))*I,c[6]=(S+B)*I,c[7]=0,c[8]=(b+P)*z,c[9]=(S-B)*z,c[10]=(1-(y+E))*z,c[11]=0,c[12]=n.x,c[13]=n.y,c[14]=n.z,c[15]=1,this}decompose(n,a,s){const c=this.elements;let f=Hs.set(c[0],c[1],c[2]).length();const h=Hs.set(c[4],c[5],c[6]).length(),d=Hs.set(c[8],c[9],c[10]).length();this.determinant()<0&&(f=-f),n.x=c[12],n.y=c[13],n.z=c[14],Di.copy(this);const _=1/f,v=1/h,m=1/d;return Di.elements[0]*=_,Di.elements[1]*=_,Di.elements[2]*=_,Di.elements[4]*=v,Di.elements[5]*=v,Di.elements[6]*=v,Di.elements[8]*=m,Di.elements[9]*=m,Di.elements[10]*=m,a.setFromRotationMatrix(Di),s.x=f,s.y=h,s.z=d,this}makePerspective(n,a,s,c,f,h,d=Ma){const p=this.elements,_=2*f/(a-n),v=2*f/(s-c),m=(a+n)/(a-n),y=(s+c)/(s-c);let M,b;if(d===Ma)M=-(h+f)/(h-f),b=-2*h*f/(h-f);else if(d===yu)M=-h/(h-f),b=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=v,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(n,a,s,c,f,h,d=Ma){const p=this.elements,_=1/(a-n),v=1/(s-c),m=1/(h-f),y=(a+n)*_,M=(s+c)*v;let b,E;if(d===Ma)b=(h+f)*m,E=-2*m;else if(d===yu)b=f*m,E=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*_,p[4]=0,p[8]=0,p[12]=-y,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=E,p[14]=-b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let c=0;c<16;c++)if(a[c]!==s[c])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const Hs=new nt,Di=new en,AT=new nt(0,0,0),RT=new nt(1,1,1),ir=new nt,Wc=new nt,oi=new nt,_0=new en,v0=new pl;class ba{constructor(n=0,a=0,s=0,c=ba.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=c}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,c=this._order){return this._x=n,this._y=a,this._z=s,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const c=n.elements,f=c[0],h=c[4],d=c[8],p=c[1],_=c[5],v=c[9],m=c[2],y=c[6],M=c[10];switch(a){case"XYZ":this._y=Math.asin(xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(y,_),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,_)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(xe(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,_)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-xe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,_));break;case"YZX":this._z=Math.asin(xe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,_),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,_),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return _0.makeRotationFromQuaternion(n),this.setFromRotationMatrix(_0,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return v0.setFromEuler(this),this.setFromQuaternion(v0,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ba.DEFAULT_ORDER="XYZ";class bx{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let CT=0;const x0=new nt,Gs=new pl,_a=new en,Zc=new nt,il=new nt,wT=new nt,DT=new pl,y0=new nt(1,0,0),S0=new nt(0,1,0),M0=new nt(0,0,1),E0={type:"added"},NT={type:"removed"},Vs={type:"childadded",child:null},xd={type:"childremoved",child:null};class Jn extends ao{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:CT++}),this.uuid=dl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jn.DEFAULT_UP.clone();const n=new nt,a=new ba,s=new pl,c=new nt(1,1,1);function f(){s.setFromEuler(a,!1)}function h(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new en},normalMatrix:{value:new fe}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=Jn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return Gs.setFromAxisAngle(n,a),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(n,a){return Gs.setFromAxisAngle(n,a),this.quaternion.premultiply(Gs),this}rotateX(n){return this.rotateOnAxis(y0,n)}rotateY(n){return this.rotateOnAxis(S0,n)}rotateZ(n){return this.rotateOnAxis(M0,n)}translateOnAxis(n,a){return x0.copy(n).applyQuaternion(this.quaternion),this.position.add(x0.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(y0,n)}translateY(n){return this.translateOnAxis(S0,n)}translateZ(n){return this.translateOnAxis(M0,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(_a.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?Zc.copy(n):Zc.set(n,a,s);const c=this.parent;this.updateWorldMatrix(!0,!1),il.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_a.lookAt(il,Zc,this.up):_a.lookAt(Zc,il,this.up),this.quaternion.setFromRotationMatrix(_a),c&&(_a.extractRotation(c.matrixWorld),Gs.setFromRotationMatrix(_a),this.quaternion.premultiply(Gs.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(E0),Vs.child=n,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(NT),xd.child=n,this.dispatchEvent(xd),xd.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),_a.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),_a.multiply(n.parent.matrixWorld)),n.applyMatrix4(_a),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(E0),Vs.child=n,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,c=this.children.length;s<c;s++){const h=this.children[s].getObjectByProperty(n,a);if(h!==void 0)return h}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,n,wT),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,DT,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,c=a.length;s<c;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,c=a.length;s<c;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,c=a.length;s<c;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const c={};c.uuid=this.uuid,c.type=this.type,this.name!==""&&(c.name=this.name),this.castShadow===!0&&(c.castShadow=!0),this.receiveShadow===!0&&(c.receiveShadow=!0),this.visible===!1&&(c.visible=!1),this.frustumCulled===!1&&(c.frustumCulled=!1),this.renderOrder!==0&&(c.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(c.matrixAutoUpdate=!1),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?{min:d.boundingBox.min.toArray(),max:d.boundingBox.max.toArray()}:void 0,boundingSphere:d.boundingSphere?{radius:d.boundingSphere.radius,center:d.boundingSphere.center.toArray()}:void 0})),c.instanceInfo=this._instanceInfo.map(d=>({...d})),c.availableInstanceIds=this._availableInstanceIds.slice(),c.availableGeometryIds=this._availableGeometryIds.slice(),c.nextIndexStart=this._nextIndexStart,c.nextVertexStart=this._nextVertexStart,c.geometryCount=this._geometryCount,c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.matricesTexture=this._matricesTexture.toJSON(n),c.indirectTexture=this._indirectTexture.toJSON(n),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(c.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(c.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(n)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=f(n.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let _=0,v=p.length;_<v;_++){const m=p[_];f(n.shapes,m)}else f(n.shapes,p)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,_=this.material.length;p<_;p++)d.push(f(n.materials,this.material[p]));c.material=d}else c.material=f(n.materials,this.material);if(this.children.length>0){c.children=[];for(let d=0;d<this.children.length;d++)c.children.push(this.children[d].toJSON(n).object)}if(this.animations.length>0){c.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];c.animations.push(f(n.animations,p))}}if(a){const d=h(n.geometries),p=h(n.materials),_=h(n.textures),v=h(n.images),m=h(n.shapes),y=h(n.skeletons),M=h(n.animations),b=h(n.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),_.length>0&&(s.textures=_),v.length>0&&(s.images=v),m.length>0&&(s.shapes=m),y.length>0&&(s.skeletons=y),M.length>0&&(s.animations=M),b.length>0&&(s.nodes=b)}return s.object=c,s;function h(d){const p=[];for(const _ in d){const v=d[_];delete v.metadata,p.push(v)}return p}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const c=n.children[s];this.add(c.clone())}return this}}Jn.DEFAULT_UP=new nt(0,1,0);Jn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ni=new nt,va=new nt,yd=new nt,xa=new nt,ks=new nt,Xs=new nt,T0=new nt,Sd=new nt,Md=new nt,Ed=new nt,Td=new an,bd=new an,Ad=new an;class Ui{constructor(n=new nt,a=new nt,s=new nt){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,c){c.subVectors(s,a),Ni.subVectors(n,a),c.cross(Ni);const f=c.lengthSq();return f>0?c.multiplyScalar(1/Math.sqrt(f)):c.set(0,0,0)}static getBarycoord(n,a,s,c,f){Ni.subVectors(c,a),va.subVectors(s,a),yd.subVectors(n,a);const h=Ni.dot(Ni),d=Ni.dot(va),p=Ni.dot(yd),_=va.dot(va),v=va.dot(yd),m=h*_-d*d;if(m===0)return f.set(0,0,0),null;const y=1/m,M=(_*p-d*v)*y,b=(h*v-d*p)*y;return f.set(1-M-b,b,M)}static containsPoint(n,a,s,c){return this.getBarycoord(n,a,s,c,xa)===null?!1:xa.x>=0&&xa.y>=0&&xa.x+xa.y<=1}static getInterpolation(n,a,s,c,f,h,d,p){return this.getBarycoord(n,a,s,c,xa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,xa.x),p.addScaledVector(h,xa.y),p.addScaledVector(d,xa.z),p)}static getInterpolatedAttribute(n,a,s,c,f,h){return Td.setScalar(0),bd.setScalar(0),Ad.setScalar(0),Td.fromBufferAttribute(n,a),bd.fromBufferAttribute(n,s),Ad.fromBufferAttribute(n,c),h.setScalar(0),h.addScaledVector(Td,f.x),h.addScaledVector(bd,f.y),h.addScaledVector(Ad,f.z),h}static isFrontFacing(n,a,s,c){return Ni.subVectors(s,a),va.subVectors(n,a),Ni.cross(va).dot(c)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,c){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[c]),this}setFromAttributeAndIndices(n,a,s,c){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,c),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return Ni.subVectors(this.c,this.b),va.subVectors(this.a,this.b),Ni.cross(va).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return Ui.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return Ui.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,c,f){return Ui.getInterpolation(n,this.a,this.b,this.c,a,s,c,f)}containsPoint(n){return Ui.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return Ui.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,c=this.b,f=this.c;let h,d;ks.subVectors(c,s),Xs.subVectors(f,s),Sd.subVectors(n,s);const p=ks.dot(Sd),_=Xs.dot(Sd);if(p<=0&&_<=0)return a.copy(s);Md.subVectors(n,c);const v=ks.dot(Md),m=Xs.dot(Md);if(v>=0&&m<=v)return a.copy(c);const y=p*m-v*_;if(y<=0&&p>=0&&v<=0)return h=p/(p-v),a.copy(s).addScaledVector(ks,h);Ed.subVectors(n,f);const M=ks.dot(Ed),b=Xs.dot(Ed);if(b>=0&&M<=b)return a.copy(f);const E=M*_-p*b;if(E<=0&&_>=0&&b<=0)return d=_/(_-b),a.copy(s).addScaledVector(Xs,d);const S=v*b-M*m;if(S<=0&&m-v>=0&&M-b>=0)return T0.subVectors(f,c),d=(m-v)/(m-v+(M-b)),a.copy(c).addScaledVector(T0,d);const x=1/(S+E+y);return h=E*x,d=y*x,a.copy(s).addScaledVector(ks,h).addScaledVector(Xs,d)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const Ax={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ar={h:0,s:0,l:0},Kc={h:0,s:0,l:0};function Rd(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class De{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const c=n;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=Si){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,we.toWorkingColorSpace(this,a),this}setRGB(n,a,s,c=we.workingColorSpace){return this.r=n,this.g=a,this.b=s,we.toWorkingColorSpace(this,c),this}setHSL(n,a,s,c=we.workingColorSpace){if(n=pT(n,1),a=xe(a,0,1),s=xe(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,h=2*s-f;this.r=Rd(h,f,n+1/3),this.g=Rd(h,f,n),this.b=Rd(h,f,n-1/3)}return we.toWorkingColorSpace(this,c),this}setStyle(n,a=Si){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+n+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const h=c[1],d=c[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+n)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=c[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(h===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=Si){const s=Ax[n.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=Ea(n.r),this.g=Ea(n.g),this.b=Ea(n.b),this}copyLinearToSRGB(n){return this.r=Js(n.r),this.g=Js(n.g),this.b=Js(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=Si){return we.fromWorkingColorSpace(In.copy(this),n),Math.round(xe(In.r*255,0,255))*65536+Math.round(xe(In.g*255,0,255))*256+Math.round(xe(In.b*255,0,255))}getHexString(n=Si){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=we.workingColorSpace){we.fromWorkingColorSpace(In.copy(this),a);const s=In.r,c=In.g,f=In.b,h=Math.max(s,c,f),d=Math.min(s,c,f);let p,_;const v=(d+h)/2;if(d===h)p=0,_=0;else{const m=h-d;switch(_=v<=.5?m/(h+d):m/(2-h-d),h){case s:p=(c-f)/m+(c<f?6:0);break;case c:p=(f-s)/m+2;break;case f:p=(s-c)/m+4;break}p/=6}return n.h=p,n.s=_,n.l=v,n}getRGB(n,a=we.workingColorSpace){return we.fromWorkingColorSpace(In.copy(this),a),n.r=In.r,n.g=In.g,n.b=In.b,n}getStyle(n=Si){we.fromWorkingColorSpace(In.copy(this),n);const a=In.r,s=In.g,c=In.b;return n!==Si?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(c*255)})`}offsetHSL(n,a,s){return this.getHSL(ar),this.setHSL(ar.h+n,ar.s+a,ar.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(ar),n.getHSL(Kc);const s=ud(ar.h,Kc.h,a),c=ud(ar.s,Kc.s,a),f=ud(ar.l,Kc.l,a);return this.setHSL(s,c,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,c=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*c,this.g=f[1]*a+f[4]*s+f[7]*c,this.b=f[2]*a+f[5]*s+f[8]*c,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const In=new De;De.NAMES=Ax;let UT=0;class gl extends ao{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:UT++}),this.uuid=dl(),this.name="",this.type="Material",this.blending=Qs,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hd,this.blendDst=Gd,this.blendEquation=kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const c=this[a];if(c===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(s):c&&c.isVector3&&s&&s.isVector3?c.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(s.blending=this.blending),this.side!==cr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Hd&&(s.blendSrc=this.blendSrc),this.blendDst!==Gd&&(s.blendDst=this.blendDst),this.blendEquation!==kr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==u0&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function c(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(a){const f=c(n.textures),h=c(n.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const c=a.length;s=new Array(c);for(let f=0;f!==c;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}}class Zs extends gl{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ba,this.combine=fx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const fn=new nt,Qc=new Le;let LT=0;class Ki{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:LT++}),this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=f0,this.updateRanges=[],this.gpuType=Sa,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let c=0,f=this.itemSize;c<f;c++)this.array[n+c]=a.array[s+c];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)Qc.fromBufferAttribute(this,a),Qc.applyMatrix3(n),this.setXY(a,Qc.x,Qc.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)fn.fromBufferAttribute(this,a),fn.applyMatrix3(n),this.setXYZ(a,fn.x,fn.y,fn.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)fn.fromBufferAttribute(this,a),fn.applyMatrix4(n),this.setXYZ(a,fn.x,fn.y,fn.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)fn.fromBufferAttribute(this,a),fn.applyNormalMatrix(n),this.setXYZ(a,fn.x,fn.y,fn.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)fn.fromBufferAttribute(this,a),fn.transformDirection(n),this.setXYZ(a,fn.x,fn.y,fn.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=tl(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=Zn(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=tl(a,this.array)),a}setX(n,a){return this.normalized&&(a=Zn(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=tl(a,this.array)),a}setY(n,a){return this.normalized&&(a=Zn(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=tl(a,this.array)),a}setZ(n,a){return this.normalized&&(a=Zn(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=tl(a,this.array)),a}setW(n,a){return this.normalized&&(a=Zn(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=Zn(a,this.array),s=Zn(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,c){return n*=this.itemSize,this.normalized&&(a=Zn(a,this.array),s=Zn(s,this.array),c=Zn(c,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=c,this}setXYZW(n,a,s,c,f){return n*=this.itemSize,this.normalized&&(a=Zn(a,this.array),s=Zn(s,this.array),c=Zn(c,this.array),f=Zn(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=c,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==f0&&(n.usage=this.usage),n}}class Rx extends Ki{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class Cx extends Ki{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class hn extends Ki{constructor(n,a,s){super(new Float32Array(n),a,s)}}let OT=0;const yi=new en,Cd=new Jn,js=new nt,li=new ml,al=new ml,Tn=new nt;class ui extends ao{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:OT++}),this.uuid=dl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(Mx(n)?Cx:Rx)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new fe().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(n),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return yi.makeRotationFromQuaternion(n),this.applyMatrix4(yi),this}rotateX(n){return yi.makeRotationX(n),this.applyMatrix4(yi),this}rotateY(n){return yi.makeRotationY(n),this.applyMatrix4(yi),this}rotateZ(n){return yi.makeRotationZ(n),this.applyMatrix4(yi),this}translate(n,a,s){return yi.makeTranslation(n,a,s),this.applyMatrix4(yi),this}scale(n,a,s){return yi.makeScale(n,a,s),this.applyMatrix4(yi),this}lookAt(n){return Cd.lookAt(n),Cd.updateMatrix(),this.applyMatrix4(Cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let c=0,f=n.length;c<f;c++){const h=n[c];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new hn(s,3))}else{const s=Math.min(n.length,a.count);for(let c=0;c<s;c++){const f=n[c];a.setXYZ(c,f.x,f.y,f.z||0)}n.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ml);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,c=a.length;s<c;s++){const f=a[s];li.setFromBufferAttribute(f),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Au);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(n){const s=this.boundingSphere.center;if(li.setFromBufferAttribute(n),a)for(let f=0,h=a.length;f<h;f++){const d=a[f];al.setFromBufferAttribute(d),this.morphTargetsRelative?(Tn.addVectors(li.min,al.min),li.expandByPoint(Tn),Tn.addVectors(li.max,al.max),li.expandByPoint(Tn)):(li.expandByPoint(al.min),li.expandByPoint(al.max))}li.getCenter(s);let c=0;for(let f=0,h=n.count;f<h;f++)Tn.fromBufferAttribute(n,f),c=Math.max(c,s.distanceToSquared(Tn));if(a)for(let f=0,h=a.length;f<h;f++){const d=a[f],p=this.morphTargetsRelative;for(let _=0,v=d.count;_<v;_++)Tn.fromBufferAttribute(d,_),p&&(js.fromBufferAttribute(n,_),Tn.add(js)),c=Math.max(c,s.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,c=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ki(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let V=0;V<s.count;V++)d[V]=new nt,p[V]=new nt;const _=new nt,v=new nt,m=new nt,y=new Le,M=new Le,b=new Le,E=new nt,S=new nt;function x(V,N,C){_.fromBufferAttribute(s,V),v.fromBufferAttribute(s,N),m.fromBufferAttribute(s,C),y.fromBufferAttribute(f,V),M.fromBufferAttribute(f,N),b.fromBufferAttribute(f,C),v.sub(_),m.sub(_),M.sub(y),b.sub(y);const F=1/(M.x*b.y-b.x*M.y);isFinite(F)&&(E.copy(v).multiplyScalar(b.y).addScaledVector(m,-M.y).multiplyScalar(F),S.copy(m).multiplyScalar(M.x).addScaledVector(v,-b.x).multiplyScalar(F),d[V].add(E),d[N].add(E),d[C].add(E),p[V].add(S),p[N].add(S),p[C].add(S))}let B=this.groups;B.length===0&&(B=[{start:0,count:n.count}]);for(let V=0,N=B.length;V<N;++V){const C=B[V],F=C.start,st=C.count;for(let tt=F,ct=F+st;tt<ct;tt+=3)x(n.getX(tt+0),n.getX(tt+1),n.getX(tt+2))}const P=new nt,U=new nt,q=new nt,I=new nt;function z(V){q.fromBufferAttribute(c,V),I.copy(q);const N=d[V];P.copy(N),P.sub(q.multiplyScalar(q.dot(N))).normalize(),U.crossVectors(I,N);const F=U.dot(p[V])<0?-1:1;h.setXYZW(V,P.x,P.y,P.z,F)}for(let V=0,N=B.length;V<N;++V){const C=B[V],F=C.start,st=C.count;for(let tt=F,ct=F+st;tt<ct;tt+=3)z(n.getX(tt+0)),z(n.getX(tt+1)),z(n.getX(tt+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ki(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let y=0,M=s.count;y<M;y++)s.setXYZ(y,0,0,0);const c=new nt,f=new nt,h=new nt,d=new nt,p=new nt,_=new nt,v=new nt,m=new nt;if(n)for(let y=0,M=n.count;y<M;y+=3){const b=n.getX(y+0),E=n.getX(y+1),S=n.getX(y+2);c.fromBufferAttribute(a,b),f.fromBufferAttribute(a,E),h.fromBufferAttribute(a,S),v.subVectors(h,f),m.subVectors(c,f),v.cross(m),d.fromBufferAttribute(s,b),p.fromBufferAttribute(s,E),_.fromBufferAttribute(s,S),d.add(v),p.add(v),_.add(v),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(E,p.x,p.y,p.z),s.setXYZ(S,_.x,_.y,_.z)}else for(let y=0,M=a.count;y<M;y+=3)c.fromBufferAttribute(a,y+0),f.fromBufferAttribute(a,y+1),h.fromBufferAttribute(a,y+2),v.subVectors(h,f),m.subVectors(c,f),v.cross(m),s.setXYZ(y+0,v.x,v.y,v.z),s.setXYZ(y+1,v.x,v.y,v.z),s.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)Tn.fromBufferAttribute(n,a),Tn.normalize(),n.setXYZ(a,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function n(d,p){const _=d.array,v=d.itemSize,m=d.normalized,y=new _.constructor(p.length*v);let M=0,b=0;for(let E=0,S=p.length;E<S;E++){d.isInterleavedBufferAttribute?M=p[E]*d.data.stride+d.offset:M=p[E]*v;for(let x=0;x<v;x++)y[b++]=_[M++]}return new Ki(y,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new ui,s=this.index.array,c=this.attributes;for(const d in c){const p=c[d],_=n(p,s);a.setAttribute(d,_)}const f=this.morphAttributes;for(const d in f){const p=[],_=f[d];for(let v=0,m=_.length;v<m;v++){const y=_[v],M=n(y,s);p.push(M)}a.morphAttributes[d]=p}a.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const _=h[d];a.addGroup(_.start,_.count,_.materialIndex)}return a}toJSON(){const n={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const _ in p)p[_]!==void 0&&(n[_]=p[_]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const p in s){const _=s[p];n.data.attributes[p]=_.toJSON(n.data)}const c={};let f=!1;for(const p in this.morphAttributes){const _=this.morphAttributes[p],v=[];for(let m=0,y=_.length;m<y;m++){const M=_[m];v.push(M.toJSON(n.data))}v.length>0&&(c[p]=v,f=!0)}f&&(n.data.morphAttributes=c,n.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(n.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(n.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone());const c=n.attributes;for(const _ in c){const v=c[_];this.setAttribute(_,v.clone(a))}const f=n.morphAttributes;for(const _ in f){const v=[],m=f[_];for(let y=0,M=m.length;y<M;y++)v.push(m[y].clone(a));this.morphAttributes[_]=v}this.morphTargetsRelative=n.morphTargetsRelative;const h=n.groups;for(let _=0,v=h.length;_<v;_++){const m=h[_];this.addGroup(m.start,m.count,m.materialIndex)}const d=n.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=n.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const b0=new en,Br=new Tx,Jc=new Au,A0=new nt,$c=new nt,tu=new nt,eu=new nt,wd=new nt,nu=new nt,R0=new nt,iu=new nt;class ci extends Jn{constructor(n=new ui,a=new Zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const c=a[s[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=c.length;f<h;f++){const d=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(n,a){const s=this.geometry,c=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;a.fromBufferAttribute(c,n);const d=this.morphTargetInfluences;if(f&&d){nu.set(0,0,0);for(let p=0,_=f.length;p<_;p++){const v=d[p],m=f[p];v!==0&&(wd.fromBufferAttribute(m,n),h?nu.addScaledVector(wd,v):nu.addScaledVector(wd.sub(a),v))}a.add(nu)}return a}raycast(n,a){const s=this.geometry,c=this.material,f=this.matrixWorld;c!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Jc.copy(s.boundingSphere),Jc.applyMatrix4(f),Br.copy(n.ray).recast(n.near),!(Jc.containsPoint(Br.origin)===!1&&(Br.intersectSphere(Jc,A0)===null||Br.origin.distanceToSquared(A0)>(n.far-n.near)**2))&&(b0.copy(f).invert(),Br.copy(n.ray).applyMatrix4(b0),!(s.boundingBox!==null&&Br.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,Br)))}_computeIntersections(n,a,s){let c;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,_=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,y=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,E=y.length;b<E;b++){const S=y[b],x=h[S.materialIndex],B=Math.max(S.start,M.start),P=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let U=B,q=P;U<q;U+=3){const I=d.getX(U),z=d.getX(U+1),V=d.getX(U+2);c=au(this,x,n,s,_,v,m,I,z,V),c&&(c.faceIndex=Math.floor(U/3),c.face.materialIndex=S.materialIndex,a.push(c))}}else{const b=Math.max(0,M.start),E=Math.min(d.count,M.start+M.count);for(let S=b,x=E;S<x;S+=3){const B=d.getX(S),P=d.getX(S+1),U=d.getX(S+2);c=au(this,h,n,s,_,v,m,B,P,U),c&&(c.faceIndex=Math.floor(S/3),a.push(c))}}else if(p!==void 0)if(Array.isArray(h))for(let b=0,E=y.length;b<E;b++){const S=y[b],x=h[S.materialIndex],B=Math.max(S.start,M.start),P=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let U=B,q=P;U<q;U+=3){const I=U,z=U+1,V=U+2;c=au(this,x,n,s,_,v,m,I,z,V),c&&(c.faceIndex=Math.floor(U/3),c.face.materialIndex=S.materialIndex,a.push(c))}}else{const b=Math.max(0,M.start),E=Math.min(p.count,M.start+M.count);for(let S=b,x=E;S<x;S+=3){const B=S,P=S+1,U=S+2;c=au(this,h,n,s,_,v,m,B,P,U),c&&(c.faceIndex=Math.floor(S/3),a.push(c))}}}}function zT(o,n,a,s,c,f,h,d){let p;if(n.side===Kn?p=s.intersectTriangle(h,f,c,!0,d):p=s.intersectTriangle(c,f,h,n.side===cr,d),p===null)return null;iu.copy(d),iu.applyMatrix4(o.matrixWorld);const _=a.ray.origin.distanceTo(iu);return _<a.near||_>a.far?null:{distance:_,point:iu.clone(),object:o}}function au(o,n,a,s,c,f,h,d,p,_){o.getVertexPosition(d,$c),o.getVertexPosition(p,tu),o.getVertexPosition(_,eu);const v=zT(o,n,a,s,$c,tu,eu,R0);if(v){const m=new nt;Ui.getBarycoord(R0,$c,tu,eu,m),c&&(v.uv=Ui.getInterpolatedAttribute(c,d,p,_,m,new Le)),f&&(v.uv1=Ui.getInterpolatedAttribute(f,d,p,_,m,new Le)),h&&(v.normal=Ui.getInterpolatedAttribute(h,d,p,_,m,new nt),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const y={a:d,b:p,c:_,normal:new nt,materialIndex:0};Ui.getNormal($c,tu,eu,y.normal),v.face=y,v.barycoord=m}return v}class _l extends ui{constructor(n=1,a=1,s=1,c=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:c,heightSegments:f,depthSegments:h};const d=this;c=Math.floor(c),f=Math.floor(f),h=Math.floor(h);const p=[],_=[],v=[],m=[];let y=0,M=0;b("z","y","x",-1,-1,s,a,n,h,f,0),b("z","y","x",1,-1,s,a,-n,h,f,1),b("x","z","y",1,1,n,s,a,c,h,2),b("x","z","y",1,-1,n,s,-a,c,h,3),b("x","y","z",1,-1,n,a,s,c,f,4),b("x","y","z",-1,-1,n,a,-s,c,f,5),this.setIndex(p),this.setAttribute("position",new hn(_,3)),this.setAttribute("normal",new hn(v,3)),this.setAttribute("uv",new hn(m,2));function b(E,S,x,B,P,U,q,I,z,V,N){const C=U/z,F=q/V,st=U/2,tt=q/2,ct=I/2,ut=z+1,X=V+1;let rt=0,Z=0;const xt=new nt;for(let yt=0;yt<X;yt++){const Bt=yt*F-tt;for(let Kt=0;Kt<ut;Kt++){const me=Kt*C-st;xt[E]=me*B,xt[S]=Bt*P,xt[x]=ct,_.push(xt.x,xt.y,xt.z),xt[E]=0,xt[S]=0,xt[x]=I>0?1:-1,v.push(xt.x,xt.y,xt.z),m.push(Kt/z),m.push(1-yt/V),rt+=1}}for(let yt=0;yt<V;yt++)for(let Bt=0;Bt<z;Bt++){const Kt=y+Bt+ut*yt,me=y+Bt+ut*(yt+1),D=y+(Bt+1)+ut*(yt+1),K=y+(Bt+1)+ut*yt;p.push(Kt,me,K),p.push(me,D,K),Z+=6}d.addGroup(M,Z,N),M+=Z,y+=rt}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new _l(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function io(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const c=o[a][s];c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)?c.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=c.clone():Array.isArray(c)?n[a][s]=c.slice():n[a][s]=c}}return n}function kn(o){const n={};for(let a=0;a<o.length;a++){const s=io(o[a]);for(const c in s)n[c]=s[c]}return n}function PT(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function wx(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:we.workingColorSpace}const BT={clone:io,merge:kn};var IT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,FT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ur extends gl{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=IT,this.fragmentShader=FT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=io(n.uniforms),this.uniformsGroups=PT(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const c in this.uniforms){const h=this.uniforms[c].value;h&&h.isTexture?a.uniforms[c]={type:"t",value:h.toJSON(n).uuid}:h&&h.isColor?a.uniforms[c]={type:"c",value:h.getHex()}:h&&h.isVector2?a.uniforms[c]={type:"v2",value:h.toArray()}:h&&h.isVector3?a.uniforms[c]={type:"v3",value:h.toArray()}:h&&h.isVector4?a.uniforms[c]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?a.uniforms[c]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?a.uniforms[c]={type:"m4",value:h.toArray()}:a.uniforms[c]={value:h}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const c in this.extensions)this.extensions[c]===!0&&(s[c]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class Dx extends Jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=Ma}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const rr=new nt,C0=new Le,w0=new Le;class Mi extends Dx{constructor(n=50,a=1,s=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=c,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=bp*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(cd*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return bp*2*Math.atan(Math.tan(cd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(rr.x,rr.y).multiplyScalar(-n/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(rr.x,rr.y).multiplyScalar(-n/rr.z)}getViewSize(n,a){return this.getViewBounds(n,C0,w0),a.subVectors(w0,C0)}setViewOffset(n,a,s,c,f,h){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=c,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(cd*.5*this.fov)/this.zoom,s=2*a,c=this.aspect*s,f=-.5*c;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,_=h.fullHeight;f+=h.offsetX*c/p,a-=h.offsetY*s/_,c*=h.width/p,s*=h.height/_}const d=this.filmOffset;d!==0&&(f+=n*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+c,a,a-s,n,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const qs=-90,Ys=1;class HT extends Jn{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const c=new Mi(qs,Ys,n,a);c.layers=this.layers,this.add(c);const f=new Mi(qs,Ys,n,a);f.layers=this.layers,this.add(f);const h=new Mi(qs,Ys,n,a);h.layers=this.layers,this.add(h);const d=new Mi(qs,Ys,n,a);d.layers=this.layers,this.add(d);const p=new Mi(qs,Ys,n,a);p.layers=this.layers,this.add(p);const _=new Mi(qs,Ys,n,a);_.layers=this.layers,this.add(_)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,c,f,h,d,p]=a;for(const _ of a)this.remove(_);if(n===Ma)s.up.set(0,1,0),s.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(n===yu)s.up.set(0,-1,0),s.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const _ of a)this.add(_),_.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:c}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,_,v]=this.children,m=n.getRenderTarget(),y=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),b=n.xr.enabled;n.xr.enabled=!1;const E=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,c),n.render(a,f),n.setRenderTarget(s,1,c),n.render(a,h),n.setRenderTarget(s,2,c),n.render(a,d),n.setRenderTarget(s,3,c),n.render(a,p),n.setRenderTarget(s,4,c),n.render(a,_),s.texture.generateMipmaps=E,n.setRenderTarget(s,5,c),n.render(a,v),n.setRenderTarget(m,y,M),n.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class Nx extends Qn{constructor(n=[],a=to,s,c,f,h,d,p,_,v){super(n,a,s,c,f,h,d,p,_,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class GT extends Wr{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},c=[s,s,s,s,s,s];this.texture=new Nx(c,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=a.generateMipmaps!==void 0?a.generateMipmaps:!1,this.texture.minFilter=a.minFilter!==void 0?a.minFilter:Zi}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},c=new _l(5,5,5),f=new ur({name:"CubemapFromEquirect",uniforms:io(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Kn,blending:or});f.uniforms.tEquirect.value=a;const h=new ci(c,f),d=a.minFilter;return a.minFilter===qr&&(a.minFilter=Zi),new HT(1,10,this).update(n,h),a.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(n,a=!0,s=!0,c=!0){const f=n.getRenderTarget();for(let h=0;h<6;h++)n.setRenderTarget(this,h),n.clear(a,s,c);n.setRenderTarget(f)}}class sl extends Jn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const VT={type:"move"};class Dd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let c=null,f=null,h=null;const d=this._targetRay,p=this._grip,_=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(_&&n.hand){h=!0;for(const E of n.hand.values()){const S=a.getJointPose(E,s),x=this._getHandJoint(_,E);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const v=_.joints["index-finger-tip"],m=_.joints["thumb-tip"],y=v.position.distanceTo(m.position),M=.02,b=.005;_.inputState.pinching&&y>M+b?(_.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!_.inputState.pinching&&y<=M-b&&(_.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else p!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(c=a.getPose(n.targetRaySpace,s),c===null&&f!==null&&(c=f),c!==null&&(d.matrix.fromArray(c.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,c.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(c.linearVelocity)):d.hasLinearVelocity=!1,c.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(c.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(VT)))}return d!==null&&(d.visible=c!==null),p!==null&&(p.visible=f!==null),_!==null&&(_.visible=h!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new sl;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}class Pp{constructor(n,a=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(n),this.density=a}clone(){return new Pp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class kT extends Jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ba,this.environmentIntensity=1,this.environmentRotation=new ba,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}const Nd=new nt,XT=new nt,jT=new fe;class Gr{constructor(n=new nt(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,c){return this.normal.set(n,a,s),this.constant=c,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const c=Nd.subVectors(s,a).cross(XT.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(c,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(Nd),c=this.normal.dot(s);if(c===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/c;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||jT.getNormalMatrix(n),c=this.coplanarPoint(Nd).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-c.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ir=new Au,ru=new nt;class Ux{constructor(n=new Gr,a=new Gr,s=new Gr,c=new Gr,f=new Gr,h=new Gr){this.planes=[n,a,s,c,f,h]}set(n,a,s,c,f,h){const d=this.planes;return d[0].copy(n),d[1].copy(a),d[2].copy(s),d[3].copy(c),d[4].copy(f),d[5].copy(h),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=Ma){const s=this.planes,c=n.elements,f=c[0],h=c[1],d=c[2],p=c[3],_=c[4],v=c[5],m=c[6],y=c[7],M=c[8],b=c[9],E=c[10],S=c[11],x=c[12],B=c[13],P=c[14],U=c[15];if(s[0].setComponents(p-f,y-_,S-M,U-x).normalize(),s[1].setComponents(p+f,y+_,S+M,U+x).normalize(),s[2].setComponents(p+h,y+v,S+b,U+B).normalize(),s[3].setComponents(p-h,y-v,S-b,U-B).normalize(),s[4].setComponents(p-d,y-m,S-E,U-P).normalize(),a===Ma)s[5].setComponents(p+d,y+m,S+E,U+P).normalize();else if(a===yu)s[5].setComponents(d,m,E,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Ir.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(n){return Ir.center.set(0,0,0),Ir.radius=.7071067811865476,Ir.applyMatrix4(n.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(n){const a=this.planes,s=n.center,c=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<c)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const c=a[s];if(ru.x=c.normal.x>0?n.max.x:n.min.x,ru.y=c.normal.y>0?n.max.y:n.min.y,ru.z=c.normal.z>0?n.max.z:n.min.z,c.distanceToPoint(ru)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Bp extends gl{constructor(n){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.linewidth=n.linewidth,this.linecap=n.linecap,this.linejoin=n.linejoin,this.fog=n.fog,this}}const Mu=new nt,Eu=new nt,D0=new en,rl=new Tx,su=new Au,Ud=new nt,N0=new nt;class Lx extends Jn{constructor(n=new ui,a=new Bp){super(),this.isLine=!0,this.type="Line",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}computeLineDistances(){const n=this.geometry;if(n.index===null){const a=n.attributes.position,s=[0];for(let c=1,f=a.count;c<f;c++)Mu.fromBufferAttribute(a,c-1),Eu.fromBufferAttribute(a,c),s[c]=s[c-1],s[c]+=Mu.distanceTo(Eu);n.setAttribute("lineDistance",new hn(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(n,a){const s=this.geometry,c=this.matrixWorld,f=n.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),su.copy(s.boundingSphere),su.applyMatrix4(c),su.radius+=f,n.ray.intersectsSphere(su)===!1)return;D0.copy(c).invert(),rl.copy(n.ray).applyMatrix4(D0);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,_=this.isLineSegments?2:1,v=s.index,y=s.attributes.position;if(v!==null){const M=Math.max(0,h.start),b=Math.min(v.count,h.start+h.count);for(let E=M,S=b-1;E<S;E+=_){const x=v.getX(E),B=v.getX(E+1),P=ou(this,n,rl,p,x,B,E);P&&a.push(P)}if(this.isLineLoop){const E=v.getX(b-1),S=v.getX(M),x=ou(this,n,rl,p,E,S,b-1);x&&a.push(x)}}else{const M=Math.max(0,h.start),b=Math.min(y.count,h.start+h.count);for(let E=M,S=b-1;E<S;E+=_){const x=ou(this,n,rl,p,E,E+1,E);x&&a.push(x)}if(this.isLineLoop){const E=ou(this,n,rl,p,b-1,M,b-1);E&&a.push(E)}}}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const c=a[s[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=c.length;f<h;f++){const d=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function ou(o,n,a,s,c,f,h){const d=o.geometry.attributes.position;if(Mu.fromBufferAttribute(d,c),Eu.fromBufferAttribute(d,f),a.distanceSqToSegment(Mu,Eu,Ud,N0)>s)return;Ud.applyMatrix4(o.matrixWorld);const _=n.ray.origin.distanceTo(Ud);if(!(_<n.near||_>n.far))return{distance:_,point:N0.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const U0=new nt,L0=new nt;class qT extends Lx{constructor(n,a){super(n,a),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const n=this.geometry;if(n.index===null){const a=n.attributes.position,s=[];for(let c=0,f=a.count;c<f;c+=2)U0.fromBufferAttribute(a,c),L0.fromBufferAttribute(a,c+1),s[c]=c===0?0:s[c-1],s[c+1]=s[c]+U0.distanceTo(L0);n.setAttribute("lineDistance",new hn(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ox extends Qn{constructor(n,a,s=Yr,c,f,h,d=Oi,p=Oi,_,v=ul){if(v!==ul&&v!==fl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,c,f,h,d,p,v,s,_),this.isDepthTexture=!0,this.image={width:n,height:a},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.source=new zp(Object.assign({},n.image)),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class Ip extends ui{constructor(n=1,a=1,s=1,c=32,f=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:n,radiusBottom:a,height:s,radialSegments:c,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:p};const _=this;c=Math.floor(c),f=Math.floor(f);const v=[],m=[],y=[],M=[];let b=0;const E=[],S=s/2;let x=0;B(),h===!1&&(n>0&&P(!0),a>0&&P(!1)),this.setIndex(v),this.setAttribute("position",new hn(m,3)),this.setAttribute("normal",new hn(y,3)),this.setAttribute("uv",new hn(M,2));function B(){const U=new nt,q=new nt;let I=0;const z=(a-n)/s;for(let V=0;V<=f;V++){const N=[],C=V/f,F=C*(a-n)+n;for(let st=0;st<=c;st++){const tt=st/c,ct=tt*p+d,ut=Math.sin(ct),X=Math.cos(ct);q.x=F*ut,q.y=-C*s+S,q.z=F*X,m.push(q.x,q.y,q.z),U.set(ut,z,X).normalize(),y.push(U.x,U.y,U.z),M.push(tt,1-C),N.push(b++)}E.push(N)}for(let V=0;V<c;V++)for(let N=0;N<f;N++){const C=E[N][V],F=E[N+1][V],st=E[N+1][V+1],tt=E[N][V+1];(n>0||N!==0)&&(v.push(C,F,tt),I+=3),(a>0||N!==f-1)&&(v.push(F,st,tt),I+=3)}_.addGroup(x,I,0),x+=I}function P(U){const q=b,I=new Le,z=new nt;let V=0;const N=U===!0?n:a,C=U===!0?1:-1;for(let st=1;st<=c;st++)m.push(0,S*C,0),y.push(0,C,0),M.push(.5,.5),b++;const F=b;for(let st=0;st<=c;st++){const ct=st/c*p+d,ut=Math.cos(ct),X=Math.sin(ct);z.x=N*X,z.y=S*C,z.z=N*ut,m.push(z.x,z.y,z.z),y.push(0,C,0),I.x=ut*.5+.5,I.y=X*.5*C+.5,M.push(I.x,I.y),b++}for(let st=0;st<c;st++){const tt=q+st,ct=F+st;U===!0?v.push(ct,ct+1,tt):v.push(ct+1,ct,tt),V+=3}_.addGroup(x,V,U===!0?1:2),x+=V}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Ip(n.radiusTop,n.radiusBottom,n.height,n.radialSegments,n.heightSegments,n.openEnded,n.thetaStart,n.thetaLength)}}class YT{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(n,a){const s=this.getUtoTmapping(n);return this.getPoint(s,a)}getPoints(n=5){const a=[];for(let s=0;s<=n;s++)a.push(this.getPoint(s/n));return a}getSpacedPoints(n=5){const a=[];for(let s=0;s<=n;s++)a.push(this.getPointAt(s/n));return a}getLength(){const n=this.getLengths();return n[n.length-1]}getLengths(n=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===n+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const a=[];let s,c=this.getPoint(0),f=0;a.push(0);for(let h=1;h<=n;h++)s=this.getPoint(h/n),f+=s.distanceTo(c),a.push(f),c=s;return this.cacheArcLengths=a,a}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(n,a=null){const s=this.getLengths();let c=0;const f=s.length;let h;a?h=a:h=n*s[f-1];let d=0,p=f-1,_;for(;d<=p;)if(c=Math.floor(d+(p-d)/2),_=s[c]-h,_<0)d=c+1;else if(_>0)p=c-1;else{p=c;break}if(c=p,s[c]===h)return c/(f-1);const v=s[c],y=s[c+1]-v,M=(h-v)/y;return(c+M)/(f-1)}getTangent(n,a){let c=n-1e-4,f=n+1e-4;c<0&&(c=0),f>1&&(f=1);const h=this.getPoint(c),d=this.getPoint(f),p=a||(h.isVector2?new Le:new nt);return p.copy(d).sub(h).normalize(),p}getTangentAt(n,a){const s=this.getUtoTmapping(n);return this.getTangent(s,a)}computeFrenetFrames(n,a=!1){const s=new nt,c=[],f=[],h=[],d=new nt,p=new en;for(let M=0;M<=n;M++){const b=M/n;c[M]=this.getTangentAt(b,new nt)}f[0]=new nt,h[0]=new nt;let _=Number.MAX_VALUE;const v=Math.abs(c[0].x),m=Math.abs(c[0].y),y=Math.abs(c[0].z);v<=_&&(_=v,s.set(1,0,0)),m<=_&&(_=m,s.set(0,1,0)),y<=_&&s.set(0,0,1),d.crossVectors(c[0],s).normalize(),f[0].crossVectors(c[0],d),h[0].crossVectors(c[0],f[0]);for(let M=1;M<=n;M++){if(f[M]=f[M-1].clone(),h[M]=h[M-1].clone(),d.crossVectors(c[M-1],c[M]),d.length()>Number.EPSILON){d.normalize();const b=Math.acos(xe(c[M-1].dot(c[M]),-1,1));f[M].applyMatrix4(p.makeRotationAxis(d,b))}h[M].crossVectors(c[M],f[M])}if(a===!0){let M=Math.acos(xe(f[0].dot(f[n]),-1,1));M/=n,c[0].dot(d.crossVectors(f[0],f[n]))>0&&(M=-M);for(let b=1;b<=n;b++)f[b].applyMatrix4(p.makeRotationAxis(c[b],M*b)),h[b].crossVectors(c[b],f[b])}return{tangents:c,normals:f,binormals:h}}clone(){return new this.constructor().copy(this)}copy(n){return this.arcLengthDivisions=n.arcLengthDivisions,this}toJSON(){const n={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return n.arcLengthDivisions=this.arcLengthDivisions,n.type=this.type,n}fromJSON(n){return this.arcLengthDivisions=n.arcLengthDivisions,this}}function WT(o,n){const a=1-o;return a*a*n}function ZT(o,n){return 2*(1-o)*o*n}function KT(o,n){return o*o*n}function Ld(o,n,a,s){return WT(o,n)+ZT(o,a)+KT(o,s)}class QT extends YT{constructor(n=new nt,a=new nt,s=new nt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=n,this.v1=a,this.v2=s}getPoint(n,a=new nt){const s=a,c=this.v0,f=this.v1,h=this.v2;return s.set(Ld(n,c.x,f.x,h.x),Ld(n,c.y,f.y,h.y),Ld(n,c.z,f.z,h.z)),s}copy(n){return super.copy(n),this.v0.copy(n.v0),this.v1.copy(n.v1),this.v2.copy(n.v2),this}toJSON(){const n=super.toJSON();return n.v0=this.v0.toArray(),n.v1=this.v1.toArray(),n.v2=this.v2.toArray(),n}fromJSON(n){return super.fromJSON(n),this.v0.fromArray(n.v0),this.v1.fromArray(n.v1),this.v2.fromArray(n.v2),this}}class Ru extends ui{constructor(n=1,a=1,s=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:c};const f=n/2,h=a/2,d=Math.floor(s),p=Math.floor(c),_=d+1,v=p+1,m=n/d,y=a/p,M=[],b=[],E=[],S=[];for(let x=0;x<v;x++){const B=x*y-h;for(let P=0;P<_;P++){const U=P*m-f;b.push(U,-B,0),E.push(0,0,1),S.push(P/d),S.push(1-x/p)}}for(let x=0;x<p;x++)for(let B=0;B<d;B++){const P=B+_*x,U=B+_*(x+1),q=B+1+_*(x+1),I=B+1+_*x;M.push(P,U,I),M.push(U,q,I)}this.setIndex(M),this.setAttribute("position",new hn(b,3)),this.setAttribute("normal",new hn(E,3)),this.setAttribute("uv",new hn(S,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Ru(n.width,n.height,n.widthSegments,n.heightSegments)}}class Fp extends ui{constructor(n=.5,a=1,s=32,c=1,f=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:n,outerRadius:a,thetaSegments:s,phiSegments:c,thetaStart:f,thetaLength:h},s=Math.max(3,s),c=Math.max(1,c);const d=[],p=[],_=[],v=[];let m=n;const y=(a-n)/c,M=new nt,b=new Le;for(let E=0;E<=c;E++){for(let S=0;S<=s;S++){const x=f+S/s*h;M.x=m*Math.cos(x),M.y=m*Math.sin(x),p.push(M.x,M.y,M.z),_.push(0,0,1),b.x=(M.x/a+1)/2,b.y=(M.y/a+1)/2,v.push(b.x,b.y)}m+=y}for(let E=0;E<c;E++){const S=E*(s+1);for(let x=0;x<s;x++){const B=x+S,P=B,U=B+s+1,q=B+s+2,I=B+1;d.push(P,U,I),d.push(U,q,I)}}this.setIndex(d),this.setAttribute("position",new hn(p,3)),this.setAttribute("normal",new hn(_,3)),this.setAttribute("uv",new hn(v,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Fp(n.innerRadius,n.outerRadius,n.thetaSegments,n.phiSegments,n.thetaStart,n.thetaLength)}}class Tu extends ui{constructor(n=1,a=32,s=16,c=0,f=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:n,widthSegments:a,heightSegments:s,phiStart:c,phiLength:f,thetaStart:h,thetaLength:d},a=Math.max(3,Math.floor(a)),s=Math.max(2,Math.floor(s));const p=Math.min(h+d,Math.PI);let _=0;const v=[],m=new nt,y=new nt,M=[],b=[],E=[],S=[];for(let x=0;x<=s;x++){const B=[],P=x/s;let U=0;x===0&&h===0?U=.5/a:x===s&&p===Math.PI&&(U=-.5/a);for(let q=0;q<=a;q++){const I=q/a;m.x=-n*Math.cos(c+I*f)*Math.sin(h+P*d),m.y=n*Math.cos(h+P*d),m.z=n*Math.sin(c+I*f)*Math.sin(h+P*d),b.push(m.x,m.y,m.z),y.copy(m).normalize(),E.push(y.x,y.y,y.z),S.push(I+U,1-P),B.push(_++)}v.push(B)}for(let x=0;x<s;x++)for(let B=0;B<a;B++){const P=v[x][B+1],U=v[x][B],q=v[x+1][B],I=v[x+1][B+1];(x!==0||h>0)&&M.push(P,U,I),(x!==s-1||p<Math.PI)&&M.push(U,q,I)}this.setIndex(M),this.setAttribute("position",new hn(b,3)),this.setAttribute("normal",new hn(E,3)),this.setAttribute("uv",new hn(S,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Tu(n.radius,n.widthSegments,n.heightSegments,n.phiStart,n.phiLength,n.thetaStart,n.thetaLength)}}class JT extends gl{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class $T extends gl{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class t1 extends Dx{constructor(n=-1,a=1,s=1,c=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=c,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,c,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=c,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,c=(this.top+this.bottom)/2;let f=s-n,h=s+n,d=c+a,p=c-a;if(this.view!==null&&this.view.enabled){const _=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=_*this.view.offsetX,h=f+_*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class e1 extends Mi{constructor(n=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=n}}class n1{constructor(n=!0){this.autoStart=n,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=O0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let n=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const a=O0();n=(a-this.oldTime)/1e3,this.oldTime=a,this.elapsedTime+=n}return n}}function O0(){return performance.now()}class i1 extends qT{constructor(n=10,a=10,s=4473924,c=8947848){s=new De(s),c=new De(c);const f=a/2,h=n/a,d=n/2,p=[],_=[];for(let y=0,M=0,b=-d;y<=a;y++,b+=h){p.push(-d,0,b,d,0,b),p.push(b,0,-d,b,0,d);const E=y===f?s:c;E.toArray(_,M),M+=3,E.toArray(_,M),M+=3,E.toArray(_,M),M+=3,E.toArray(_,M),M+=3}const v=new ui;v.setAttribute("position",new hn(p,3)),v.setAttribute("color",new hn(_,3));const m=new Bp({vertexColors:!0,toneMapped:!1});super(v,m),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function z0(o,n,a,s){const c=a1(s);switch(a){case gx:return o*n;case vx:return o*n/c.components*c.byteLength;case Up:return o*n/c.components*c.byteLength;case xx:return o*n*2/c.components*c.byteLength;case Lp:return o*n*2/c.components*c.byteLength;case _x:return o*n*3/c.components*c.byteLength;case Li:return o*n*4/c.components*c.byteLength;case Op:return o*n*4/c.components*c.byteLength;case hu:case du:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case pu:case mu:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case tp:case np:return Math.max(o,16)*Math.max(n,8)/4;case $d:case ep:return Math.max(o,8)*Math.max(n,8)/2;case ip:case ap:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case rp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case sp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case op:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case lp:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case cp:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case up:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case fp:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case hp:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case dp:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case pp:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case mp:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case gp:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case _p:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case vp:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case xp:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case gu:case yp:case Sp:return Math.ceil(o/4)*Math.ceil(n/4)*16;case yx:case Mp:return Math.ceil(o/4)*Math.ceil(n/4)*8;case Ep:case Tp:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function a1(o){switch(o){case Ta:case dx:return{byteLength:1,components:1};case ll:case px:case hl:return{byteLength:2,components:1};case Dp:case Np:return{byteLength:2,components:4};case Yr:case wp:case Sa:return{byteLength:4,components:1};case mx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zx(){let o=null,n=!1,a=null,s=null;function c(f,h){a(f,h),s=o.requestAnimationFrame(c)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(c),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function r1(o){const n=new WeakMap;function a(d,p){const _=d.array,v=d.usage,m=_.byteLength,y=o.createBuffer();o.bindBuffer(p,y),o.bufferData(p,_,v),d.onUploadCallback();let M;if(_ instanceof Float32Array)M=o.FLOAT;else if(_ instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(_ instanceof Int16Array)M=o.SHORT;else if(_ instanceof Uint32Array)M=o.UNSIGNED_INT;else if(_ instanceof Int32Array)M=o.INT;else if(_ instanceof Int8Array)M=o.BYTE;else if(_ instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:y,type:M,bytesPerElement:_.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,p,_){const v=p.array,m=p.updateRanges;if(o.bindBuffer(_,d),m.length===0)o.bufferSubData(_,0,v);else{m.sort((M,b)=>M.start-b.start);let y=0;for(let M=1;M<m.length;M++){const b=m[y],E=m[M];E.start<=b.start+b.count+1?b.count=Math.max(b.count,E.start+E.count-b.start):(++y,m[y]=E)}m.length=y+1;for(let M=0,b=m.length;M<b;M++){const E=m[M];o.bufferSubData(_,E.start*v.BYTES_PER_ELEMENT,v,E.start,E.count)}p.clearUpdateRanges()}p.onUploadCallback()}function c(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=n.get(d);p&&(o.deleteBuffer(p.buffer),n.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=n.get(d);(!v||v.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const _=n.get(d);if(_===void 0)n.set(d,a(d,p));else if(_.version<d.version){if(_.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(_.buffer,d,p),_.version=d.version}}return{get:c,remove:f,update:h}}var s1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,l1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,d1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,m1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,x1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,y1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,A1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,C1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,w1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,D1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,N1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,U1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P1="gl_FragColor = linearToOutputTexel( gl_FragColor );",B1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,F1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,H1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,k1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,W1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,J1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,$1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ib=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ab=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ob=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ub=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,db=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,mb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_b=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Mb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Tb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Db=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ub=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ob=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,zb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ib=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Vb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,kb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Xb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Yb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Zb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$b=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,tA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,eA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,nA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,iA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,aA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lA=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,hA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,dA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,pA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,mA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_A=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,yA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,SA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,MA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,EA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,TA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,AA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,RA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,CA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,DA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,NA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,UA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,OA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,PA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,BA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,IA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,he={alphahash_fragment:s1,alphahash_pars_fragment:o1,alphamap_fragment:l1,alphamap_pars_fragment:c1,alphatest_fragment:u1,alphatest_pars_fragment:f1,aomap_fragment:h1,aomap_pars_fragment:d1,batching_pars_vertex:p1,batching_vertex:m1,begin_vertex:g1,beginnormal_vertex:_1,bsdfs:v1,iridescence_fragment:x1,bumpmap_pars_fragment:y1,clipping_planes_fragment:S1,clipping_planes_pars_fragment:M1,clipping_planes_pars_vertex:E1,clipping_planes_vertex:T1,color_fragment:b1,color_pars_fragment:A1,color_pars_vertex:R1,color_vertex:C1,common:w1,cube_uv_reflection_fragment:D1,defaultnormal_vertex:N1,displacementmap_pars_vertex:U1,displacementmap_vertex:L1,emissivemap_fragment:O1,emissivemap_pars_fragment:z1,colorspace_fragment:P1,colorspace_pars_fragment:B1,envmap_fragment:I1,envmap_common_pars_fragment:F1,envmap_pars_fragment:H1,envmap_pars_vertex:G1,envmap_physical_pars_fragment:J1,envmap_vertex:V1,fog_vertex:k1,fog_pars_vertex:X1,fog_fragment:j1,fog_pars_fragment:q1,gradientmap_pars_fragment:Y1,lightmap_pars_fragment:W1,lights_lambert_fragment:Z1,lights_lambert_pars_fragment:K1,lights_pars_begin:Q1,lights_toon_fragment:$1,lights_toon_pars_fragment:tb,lights_phong_fragment:eb,lights_phong_pars_fragment:nb,lights_physical_fragment:ib,lights_physical_pars_fragment:ab,lights_fragment_begin:rb,lights_fragment_maps:sb,lights_fragment_end:ob,logdepthbuf_fragment:lb,logdepthbuf_pars_fragment:cb,logdepthbuf_pars_vertex:ub,logdepthbuf_vertex:fb,map_fragment:hb,map_pars_fragment:db,map_particle_fragment:pb,map_particle_pars_fragment:mb,metalnessmap_fragment:gb,metalnessmap_pars_fragment:_b,morphinstance_vertex:vb,morphcolor_vertex:xb,morphnormal_vertex:yb,morphtarget_pars_vertex:Sb,morphtarget_vertex:Mb,normal_fragment_begin:Eb,normal_fragment_maps:Tb,normal_pars_fragment:bb,normal_pars_vertex:Ab,normal_vertex:Rb,normalmap_pars_fragment:Cb,clearcoat_normal_fragment_begin:wb,clearcoat_normal_fragment_maps:Db,clearcoat_pars_fragment:Nb,iridescence_pars_fragment:Ub,opaque_fragment:Lb,packing:Ob,premultiplied_alpha_fragment:zb,project_vertex:Pb,dithering_fragment:Bb,dithering_pars_fragment:Ib,roughnessmap_fragment:Fb,roughnessmap_pars_fragment:Hb,shadowmap_pars_fragment:Gb,shadowmap_pars_vertex:Vb,shadowmap_vertex:kb,shadowmask_pars_fragment:Xb,skinbase_vertex:jb,skinning_pars_vertex:qb,skinning_vertex:Yb,skinnormal_vertex:Wb,specularmap_fragment:Zb,specularmap_pars_fragment:Kb,tonemapping_fragment:Qb,tonemapping_pars_fragment:Jb,transmission_fragment:$b,transmission_pars_fragment:tA,uv_pars_fragment:eA,uv_pars_vertex:nA,uv_vertex:iA,worldpos_vertex:aA,background_vert:rA,background_frag:sA,backgroundCube_vert:oA,backgroundCube_frag:lA,cube_vert:cA,cube_frag:uA,depth_vert:fA,depth_frag:hA,distanceRGBA_vert:dA,distanceRGBA_frag:pA,equirect_vert:mA,equirect_frag:gA,linedashed_vert:_A,linedashed_frag:vA,meshbasic_vert:xA,meshbasic_frag:yA,meshlambert_vert:SA,meshlambert_frag:MA,meshmatcap_vert:EA,meshmatcap_frag:TA,meshnormal_vert:bA,meshnormal_frag:AA,meshphong_vert:RA,meshphong_frag:CA,meshphysical_vert:wA,meshphysical_frag:DA,meshtoon_vert:NA,meshtoon_frag:UA,points_vert:LA,points_frag:OA,shadow_vert:zA,shadow_frag:PA,sprite_vert:BA,sprite_frag:IA},Ut={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Yi={basic:{uniforms:kn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:kn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new De(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:kn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:kn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:kn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new De(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:kn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:kn([Ut.points,Ut.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:kn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:kn([Ut.common,Ut.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:kn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:kn([Ut.sprite,Ut.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:kn([Ut.common,Ut.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:kn([Ut.lights,Ut.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Yi.physical={uniforms:kn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const lu={r:0,b:0,g:0},Fr=new ba,FA=new en;function HA(o,n,a,s,c,f,h){const d=new De(0);let p=f===!0?0:1,_,v,m=null,y=0,M=null;function b(P){let U=P.isScene===!0?P.background:null;return U&&U.isTexture&&(U=(P.backgroundBlurriness>0?a:n).get(U)),U}function E(P){let U=!1;const q=b(P);q===null?x(d,p):q&&q.isColor&&(x(q,1),U=!0);const I=o.xr.getEnvironmentBlendMode();I==="additive"?s.buffers.color.setClear(0,0,0,1,h):I==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||U)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(P,U){const q=b(U);q&&(q.isCubeTexture||q.mapping===bu)?(v===void 0&&(v=new ci(new _l(1,1,1),new ur({name:"BackgroundCubeMaterial",uniforms:io(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(I,z,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(v)),Fr.copy(U.backgroundRotation),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,q.isCubeTexture&&q.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),v.material.uniforms.envMap.value=q,v.material.uniforms.flipEnvMap.value=q.isCubeTexture&&q.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(FA.makeRotationFromEuler(Fr)),v.material.toneMapped=we.getTransfer(q.colorSpace)!==Fe,(m!==q||y!==q.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=q,y=q.version,M=o.toneMapping),v.layers.enableAll(),P.unshift(v,v.geometry,v.material,0,0,null)):q&&q.isTexture&&(_===void 0&&(_=new ci(new Ru(2,2),new ur({name:"BackgroundMaterial",uniforms:io(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),Object.defineProperty(_.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(_)),_.material.uniforms.t2D.value=q,_.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,_.material.toneMapped=we.getTransfer(q.colorSpace)!==Fe,q.matrixAutoUpdate===!0&&q.updateMatrix(),_.material.uniforms.uvTransform.value.copy(q.matrix),(m!==q||y!==q.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,m=q,y=q.version,M=o.toneMapping),_.layers.enableAll(),P.unshift(_,_.geometry,_.material,0,0,null))}function x(P,U){P.getRGB(lu,wx(o)),s.buffers.color.setClear(lu.r,lu.g,lu.b,U,h)}function B(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0)}return{getClearColor:function(){return d},setClearColor:function(P,U=1){d.set(P),p=U,x(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(P){p=P,x(d,p)},render:E,addToRenderList:S,dispose:B}}function GA(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},c=y(null);let f=c,h=!1;function d(C,F,st,tt,ct){let ut=!1;const X=m(tt,st,F);f!==X&&(f=X,_(f.object)),ut=M(C,tt,st,ct),ut&&b(C,tt,st,ct),ct!==null&&n.update(ct,o.ELEMENT_ARRAY_BUFFER),(ut||h)&&(h=!1,U(C,F,st,tt),ct!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(ct).buffer))}function p(){return o.createVertexArray()}function _(C){return o.bindVertexArray(C)}function v(C){return o.deleteVertexArray(C)}function m(C,F,st){const tt=st.wireframe===!0;let ct=s[C.id];ct===void 0&&(ct={},s[C.id]=ct);let ut=ct[F.id];ut===void 0&&(ut={},ct[F.id]=ut);let X=ut[tt];return X===void 0&&(X=y(p()),ut[tt]=X),X}function y(C){const F=[],st=[],tt=[];for(let ct=0;ct<a;ct++)F[ct]=0,st[ct]=0,tt[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:st,attributeDivisors:tt,object:C,attributes:{},index:null}}function M(C,F,st,tt){const ct=f.attributes,ut=F.attributes;let X=0;const rt=st.getAttributes();for(const Z in rt)if(rt[Z].location>=0){const yt=ct[Z];let Bt=ut[Z];if(Bt===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(Bt=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(Bt=C.instanceColor)),yt===void 0||yt.attribute!==Bt||Bt&&yt.data!==Bt.data)return!0;X++}return f.attributesNum!==X||f.index!==tt}function b(C,F,st,tt){const ct={},ut=F.attributes;let X=0;const rt=st.getAttributes();for(const Z in rt)if(rt[Z].location>=0){let yt=ut[Z];yt===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(yt=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(yt=C.instanceColor));const Bt={};Bt.attribute=yt,yt&&yt.data&&(Bt.data=yt.data),ct[Z]=Bt,X++}f.attributes=ct,f.attributesNum=X,f.index=tt}function E(){const C=f.newAttributes;for(let F=0,st=C.length;F<st;F++)C[F]=0}function S(C){x(C,0)}function x(C,F){const st=f.newAttributes,tt=f.enabledAttributes,ct=f.attributeDivisors;st[C]=1,tt[C]===0&&(o.enableVertexAttribArray(C),tt[C]=1),ct[C]!==F&&(o.vertexAttribDivisor(C,F),ct[C]=F)}function B(){const C=f.newAttributes,F=f.enabledAttributes;for(let st=0,tt=F.length;st<tt;st++)F[st]!==C[st]&&(o.disableVertexAttribArray(st),F[st]=0)}function P(C,F,st,tt,ct,ut,X){X===!0?o.vertexAttribIPointer(C,F,st,ct,ut):o.vertexAttribPointer(C,F,st,tt,ct,ut)}function U(C,F,st,tt){E();const ct=tt.attributes,ut=st.getAttributes(),X=F.defaultAttributeValues;for(const rt in ut){const Z=ut[rt];if(Z.location>=0){let xt=ct[rt];if(xt===void 0&&(rt==="instanceMatrix"&&C.instanceMatrix&&(xt=C.instanceMatrix),rt==="instanceColor"&&C.instanceColor&&(xt=C.instanceColor)),xt!==void 0){const yt=xt.normalized,Bt=xt.itemSize,Kt=n.get(xt);if(Kt===void 0)continue;const me=Kt.buffer,D=Kt.type,K=Kt.bytesPerElement,_t=D===o.INT||D===o.UNSIGNED_INT||xt.gpuType===wp;if(xt.isInterleavedBufferAttribute){const ht=xt.data,Tt=ht.stride,Vt=xt.offset;if(ht.isInstancedInterleavedBuffer){for(let Dt=0;Dt<Z.locationSize;Dt++)x(Z.location+Dt,ht.meshPerAttribute);C.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Dt=0;Dt<Z.locationSize;Dt++)S(Z.location+Dt);o.bindBuffer(o.ARRAY_BUFFER,me);for(let Dt=0;Dt<Z.locationSize;Dt++)P(Z.location+Dt,Bt/Z.locationSize,D,yt,Tt*K,(Vt+Bt/Z.locationSize*Dt)*K,_t)}else{if(xt.isInstancedBufferAttribute){for(let ht=0;ht<Z.locationSize;ht++)x(Z.location+ht,xt.meshPerAttribute);C.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ht=0;ht<Z.locationSize;ht++)S(Z.location+ht);o.bindBuffer(o.ARRAY_BUFFER,me);for(let ht=0;ht<Z.locationSize;ht++)P(Z.location+ht,Bt/Z.locationSize,D,yt,Bt*K,Bt/Z.locationSize*ht*K,_t)}}else if(X!==void 0){const yt=X[rt];if(yt!==void 0)switch(yt.length){case 2:o.vertexAttrib2fv(Z.location,yt);break;case 3:o.vertexAttrib3fv(Z.location,yt);break;case 4:o.vertexAttrib4fv(Z.location,yt);break;default:o.vertexAttrib1fv(Z.location,yt)}}}}B()}function q(){V();for(const C in s){const F=s[C];for(const st in F){const tt=F[st];for(const ct in tt)v(tt[ct].object),delete tt[ct];delete F[st]}delete s[C]}}function I(C){if(s[C.id]===void 0)return;const F=s[C.id];for(const st in F){const tt=F[st];for(const ct in tt)v(tt[ct].object),delete tt[ct];delete F[st]}delete s[C.id]}function z(C){for(const F in s){const st=s[F];if(st[C.id]===void 0)continue;const tt=st[C.id];for(const ct in tt)v(tt[ct].object),delete tt[ct];delete st[C.id]}}function V(){N(),h=!0,f!==c&&(f=c,_(f.object))}function N(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:V,resetDefaultState:N,dispose:q,releaseStatesOfGeometry:I,releaseStatesOfProgram:z,initAttributes:E,enableAttribute:S,disableUnusedAttributes:B}}function VA(o,n,a){let s;function c(_){s=_}function f(_,v){o.drawArrays(s,_,v),a.update(v,s,1)}function h(_,v,m){m!==0&&(o.drawArraysInstanced(s,_,v,m),a.update(v,s,m))}function d(_,v,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,_,0,v,0,m);let M=0;for(let b=0;b<m;b++)M+=v[b];a.update(M,s,1)}function p(_,v,m,y){if(m===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<_.length;b++)h(_[b],v[b],y[b]);else{M.multiDrawArraysInstancedWEBGL(s,_,0,v,0,y,0,m);let b=0;for(let E=0;E<m;E++)b+=v[E]*y[E];a.update(b,s,1)}}this.setMode=c,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function kA(o,n,a,s){let c;function f(){if(c!==void 0)return c;if(n.has("EXT_texture_filter_anisotropic")===!0){const z=n.get("EXT_texture_filter_anisotropic");c=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function h(z){return!(z!==Li&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const V=z===hl&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(z!==Ta&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Sa&&!V)}function p(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let _=a.precision!==void 0?a.precision:"highp";const v=p(_);v!==_&&(console.warn("THREE.WebGLRenderer:",_,"not supported, using",v,"instead."),_=v);const m=a.logarithmicDepthBuffer===!0,y=a.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),B=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),q=b>0,I=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:_,logarithmicDepthBuffer:m,reverseDepthBuffer:y,maxTextures:M,maxVertexTextures:b,maxTextureSize:E,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:B,maxVaryings:P,maxFragmentUniforms:U,vertexTextures:q,maxSamples:I}}function XA(o){const n=this;let a=null,s=0,c=!1,f=!1;const h=new Gr,d=new fe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,y){const M=m.length!==0||y||s!==0||c;return c=y,s=m.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,y){a=v(m,y,0)},this.setState=function(m,y,M){const b=m.clippingPlanes,E=m.clipIntersection,S=m.clipShadows,x=o.get(m);if(!c||b===null||b.length===0||f&&!S)f?v(null):_();else{const B=f?0:s,P=B*4;let U=x.clippingState||null;p.value=U,U=v(b,y,P,M);for(let q=0;q!==P;++q)U[q]=a[q];x.clippingState=U,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=B}};function _(){p.value!==a&&(p.value=a,p.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function v(m,y,M,b){const E=m!==null?m.length:0;let S=null;if(E!==0){if(S=p.value,b!==!0||S===null){const x=M+E*4,B=y.matrixWorldInverse;d.getNormalMatrix(B),(S===null||S.length<x)&&(S=new Float32Array(x));for(let P=0,U=M;P!==E;++P,U+=4)h.copy(m[P]).applyMatrix4(B,d),h.normal.toArray(S,U),S[U+3]=h.constant}p.value=S,p.needsUpdate=!0}return n.numPlanes=E,n.numIntersection=0,S}}function jA(o){let n=new WeakMap;function a(h,d){return d===Zd?h.mapping=to:d===Kd&&(h.mapping=eo),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Zd||d===Kd)if(n.has(h)){const p=n.get(h).texture;return a(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const _=new GT(p.height);return _.fromEquirectangularTexture(o,h),n.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function c(h){const d=h.target;d.removeEventListener("dispose",c);const p=n.get(d);p!==void 0&&(n.delete(d),p.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const Ks=4,P0=[.125,.215,.35,.446,.526,.582],Xr=20,Od=new t1,B0=new De;let zd=null,Pd=0,Bd=0,Id=!1;const Vr=(1+Math.sqrt(5))/2,Ws=1/Vr,I0=[new nt(-Vr,Ws,0),new nt(Vr,Ws,0),new nt(-Ws,0,Vr),new nt(Ws,0,Vr),new nt(0,Vr,-Ws),new nt(0,Vr,Ws),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)],qA=new nt;class F0{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,a=0,s=.1,c=100,f={}){const{size:h=256,position:d=qA}=f;zd=this._renderer.getRenderTarget(),Pd=this._renderer.getActiveCubeFace(),Bd=this._renderer.getActiveMipmapLevel(),Id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(n,s,c,p,d),a>0&&this._blur(p,0,0,a),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=V0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=G0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(zd,Pd,Bd),this._renderer.xr.enabled=Id,n.scissorTest=!1,cu(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===to||n.mapping===eo?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),zd=this._renderer.getRenderTarget(),Pd=this._renderer.getActiveCubeFace(),Bd=this._renderer.getActiveMipmapLevel(),Id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:Zi,minFilter:Zi,generateMipmaps:!1,type:hl,format:Li,colorSpace:no,depthBuffer:!1},c=H0(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=H0(n,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=YA(f)),this._blurMaterial=WA(f,n,a)}return c}_compileMaterial(n){const a=new ci(this._lodPlanes[0],n);this._renderer.compile(a,Od)}_sceneToCubeUV(n,a,s,c,f){const p=new Mi(90,1,a,s),_=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,y=m.autoClear,M=m.toneMapping;m.getClearColor(B0),m.toneMapping=lr,m.autoClear=!1;const b=new Zs({name:"PMREM.Background",side:Kn,depthWrite:!1,depthTest:!1}),E=new ci(new _l,b);let S=!1;const x=n.background;x?x.isColor&&(b.color.copy(x),n.background=null,S=!0):(b.color.copy(B0),S=!0);for(let B=0;B<6;B++){const P=B%3;P===0?(p.up.set(0,_[B],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x+v[B],f.y,f.z)):P===1?(p.up.set(0,0,_[B]),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y+v[B],f.z)):(p.up.set(0,_[B],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y,f.z+v[B]));const U=this._cubeSize;cu(c,P*U,B>2?U:0,U,U),m.setRenderTarget(c),S&&m.render(E,p),m.render(n,p)}E.geometry.dispose(),E.material.dispose(),m.toneMapping=M,m.autoClear=y,n.background=x}_textureToCubeUV(n,a){const s=this._renderer,c=n.mapping===to||n.mapping===eo;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=V0()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=G0());const f=c?this._cubemapMaterial:this._equirectMaterial,h=new ci(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=n;const p=this._cubeSize;cu(a,0,0,3*p,2*p),s.setRenderTarget(a),s.render(h,Od)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const c=this._lodPlanes.length;for(let f=1;f<c;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=I0[(c-f-1)%I0.length];this._blur(n,f-1,f,h,d)}a.autoClear=s}_blur(n,a,s,c,f){const h=this._pingPongRenderTarget;this._halfBlur(n,h,a,s,c,"latitudinal",f),this._halfBlur(h,n,s,s,c,"longitudinal",f)}_halfBlur(n,a,s,c,f,h,d){const p=this._renderer,_=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new ci(this._lodPlanes[c],_),y=_.uniforms,M=this._sizeLods[s]-1,b=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Xr-1),E=f/b,S=isFinite(f)?1+Math.floor(v*E):Xr;S>Xr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Xr}`);const x=[];let B=0;for(let z=0;z<Xr;++z){const V=z/E,N=Math.exp(-V*V/2);x.push(N),z===0?B+=N:z<S&&(B+=2*N)}for(let z=0;z<x.length;z++)x[z]=x[z]/B;y.envMap.value=n.texture,y.samples.value=S,y.weights.value=x,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:P}=this;y.dTheta.value=b,y.mipInt.value=P-s;const U=this._sizeLods[c],q=3*U*(c>P-Ks?c-P+Ks:0),I=4*(this._cubeSize-U);cu(a,q,I,3*U,2*U),p.setRenderTarget(a),p.render(m,Od)}}function YA(o){const n=[],a=[],s=[];let c=o;const f=o-Ks+1+P0.length;for(let h=0;h<f;h++){const d=Math.pow(2,c);a.push(d);let p=1/d;h>o-Ks?p=P0[h-o+Ks-1]:h===0&&(p=0),s.push(p);const _=1/(d-2),v=-_,m=1+_,y=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,b=6,E=3,S=2,x=1,B=new Float32Array(E*b*M),P=new Float32Array(S*b*M),U=new Float32Array(x*b*M);for(let I=0;I<M;I++){const z=I%3*2/3-1,V=I>2?0:-1,N=[z,V,0,z+2/3,V,0,z+2/3,V+1,0,z,V,0,z+2/3,V+1,0,z,V+1,0];B.set(N,E*b*I),P.set(y,S*b*I);const C=[I,I,I,I,I,I];U.set(C,x*b*I)}const q=new ui;q.setAttribute("position",new Ki(B,E)),q.setAttribute("uv",new Ki(P,S)),q.setAttribute("faceIndex",new Ki(U,x)),n.push(q),c>Ks&&c--}return{lodPlanes:n,sizeLods:a,sigmas:s}}function H0(o,n,a){const s=new Wr(o,n,a);return s.texture.mapping=bu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function cu(o,n,a,s,c){o.viewport.set(n,a,s,c),o.scissor.set(n,a,s,c)}function WA(o,n,a){const s=new Float32Array(Xr),c=new nt(0,1,0);return new ur({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Hp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:or,depthTest:!1,depthWrite:!1})}function G0(){return new ur({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:or,depthTest:!1,depthWrite:!1})}function V0(){return new ur({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:or,depthTest:!1,depthWrite:!1})}function Hp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ZA(o){let n=new WeakMap,a=null;function s(d){if(d&&d.isTexture){const p=d.mapping,_=p===Zd||p===Kd,v=p===to||p===eo;if(_||v){let m=n.get(d);const y=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return a===null&&(a=new F0(o)),m=_?a.fromEquirectangular(d,m):a.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return _&&M&&M.height>0||v&&M&&c(M)?(a===null&&(a=new F0(o)),m=_?a.fromEquirectangular(d):a.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function c(d){let p=0;const _=6;for(let v=0;v<_;v++)d[v]!==void 0&&p++;return p===_}function f(d){const p=d.target;p.removeEventListener("dispose",f);const _=n.get(p);_!==void 0&&(n.delete(p),_.dispose())}function h(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:h}}function KA(o){const n={};function a(s){if(n[s]!==void 0)return n[s];let c;switch(s){case"WEBGL_depth_texture":c=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":c=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":c=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":c=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:c=o.getExtension(s)}return n[s]=c,c}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const c=a(s);return c===null&&_u("THREE.WebGLRenderer: "+s+" extension not supported."),c}}}function QA(o,n,a,s){const c={},f=new WeakMap;function h(m){const y=m.target;y.index!==null&&n.remove(y.index);for(const b in y.attributes)n.remove(y.attributes[b]);y.removeEventListener("dispose",h),delete c[y.id];const M=f.get(y);M&&(n.remove(M),f.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,a.memory.geometries--}function d(m,y){return c[y.id]===!0||(y.addEventListener("dispose",h),c[y.id]=!0,a.memory.geometries++),y}function p(m){const y=m.attributes;for(const M in y)n.update(y[M],o.ARRAY_BUFFER)}function _(m){const y=[],M=m.index,b=m.attributes.position;let E=0;if(M!==null){const B=M.array;E=M.version;for(let P=0,U=B.length;P<U;P+=3){const q=B[P+0],I=B[P+1],z=B[P+2];y.push(q,I,I,z,z,q)}}else if(b!==void 0){const B=b.array;E=b.version;for(let P=0,U=B.length/3-1;P<U;P+=3){const q=P+0,I=P+1,z=P+2;y.push(q,I,I,z,z,q)}}else return;const S=new(Mx(y)?Cx:Rx)(y,1);S.version=E;const x=f.get(m);x&&n.remove(x),f.set(m,S)}function v(m){const y=f.get(m);if(y){const M=m.index;M!==null&&y.version<M.version&&_(m)}else _(m);return f.get(m)}return{get:d,update:p,getWireframeAttribute:v}}function JA(o,n,a){let s;function c(y){s=y}let f,h;function d(y){f=y.type,h=y.bytesPerElement}function p(y,M){o.drawElements(s,M,f,y*h),a.update(M,s,1)}function _(y,M,b){b!==0&&(o.drawElementsInstanced(s,M,f,y*h,b),a.update(M,s,b))}function v(y,M,b){if(b===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,y,0,b);let S=0;for(let x=0;x<b;x++)S+=M[x];a.update(S,s,1)}function m(y,M,b,E){if(b===0)return;const S=n.get("WEBGL_multi_draw");if(S===null)for(let x=0;x<y.length;x++)_(y[x]/h,M[x],E[x]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,f,y,0,E,0,b);let x=0;for(let B=0;B<b;B++)x+=M[B]*E[B];a.update(x,s,1)}}this.setMode=c,this.setIndex=d,this.render=p,this.renderInstances=_,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function $A(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(a.calls++,h){case o.TRIANGLES:a.triangles+=d*(f/3);break;case o.LINES:a.lines+=d*(f/2);break;case o.LINE_STRIP:a.lines+=d*(f-1);break;case o.LINE_LOOP:a.lines+=d*f;break;case o.POINTS:a.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function c(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:c,update:s}}function tR(o,n,a){const s=new WeakMap,c=new an;function f(h,d,p){const _=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let y=s.get(d);if(y===void 0||y.count!==m){let C=function(){V.dispose(),s.delete(d),d.removeEventListener("dispose",C)};var M=C;y!==void 0&&y.texture.dispose();const b=d.morphAttributes.position!==void 0,E=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],B=d.morphAttributes.normal||[],P=d.morphAttributes.color||[];let U=0;b===!0&&(U=1),E===!0&&(U=2),S===!0&&(U=3);let q=d.attributes.position.count*U,I=1;q>n.maxTextureSize&&(I=Math.ceil(q/n.maxTextureSize),q=n.maxTextureSize);const z=new Float32Array(q*I*4*m),V=new Ex(z,q,I,m);V.type=Sa,V.needsUpdate=!0;const N=U*4;for(let F=0;F<m;F++){const st=x[F],tt=B[F],ct=P[F],ut=q*I*4*F;for(let X=0;X<st.count;X++){const rt=X*N;b===!0&&(c.fromBufferAttribute(st,X),z[ut+rt+0]=c.x,z[ut+rt+1]=c.y,z[ut+rt+2]=c.z,z[ut+rt+3]=0),E===!0&&(c.fromBufferAttribute(tt,X),z[ut+rt+4]=c.x,z[ut+rt+5]=c.y,z[ut+rt+6]=c.z,z[ut+rt+7]=0),S===!0&&(c.fromBufferAttribute(ct,X),z[ut+rt+8]=c.x,z[ut+rt+9]=c.y,z[ut+rt+10]=c.z,z[ut+rt+11]=ct.itemSize===4?c.w:1)}}y={count:m,texture:V,size:new Le(q,I)},s.set(d,y),d.addEventListener("dispose",C)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,a);else{let b=0;for(let S=0;S<_.length;S++)b+=_[S];const E=d.morphTargetsRelative?1:1-b;p.getUniforms().setValue(o,"morphTargetBaseInfluence",E),p.getUniforms().setValue(o,"morphTargetInfluences",_)}p.getUniforms().setValue(o,"morphTargetsTexture",y.texture,a),p.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:f}}function eR(o,n,a,s){let c=new WeakMap;function f(p){const _=s.render.frame,v=p.geometry,m=n.get(p,v);if(c.get(m)!==_&&(n.update(m),c.set(m,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),c.get(p)!==_&&(a.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&a.update(p.instanceColor,o.ARRAY_BUFFER),c.set(p,_))),p.isSkinnedMesh){const y=p.skeleton;c.get(y)!==_&&(y.update(),c.set(y,_))}return m}function h(){c=new WeakMap}function d(p){const _=p.target;_.removeEventListener("dispose",d),a.remove(_.instanceMatrix),_.instanceColor!==null&&a.remove(_.instanceColor)}return{update:f,dispose:h}}const Px=new Qn,k0=new Ox(1,1),Bx=new Ex,Ix=new TT,Fx=new Nx,X0=[],j0=[],q0=new Float32Array(16),Y0=new Float32Array(9),W0=new Float32Array(4);function ro(o,n,a){const s=o[0];if(s<=0||s>0)return o;const c=n*a;let f=X0[c];if(f===void 0&&(f=new Float32Array(c),X0[c]=f),n!==0){s.toArray(f,0);for(let h=1,d=0;h!==n;++h)d+=a,o[h].toArray(f,d)}return f}function gn(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function _n(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function Cu(o,n){let a=j0[n];a===void 0&&(a=new Int32Array(n),j0[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function nR(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function iR(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(gn(a,n))return;o.uniform2fv(this.addr,n),_n(a,n)}}function aR(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(gn(a,n))return;o.uniform3fv(this.addr,n),_n(a,n)}}function rR(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(gn(a,n))return;o.uniform4fv(this.addr,n),_n(a,n)}}function sR(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(gn(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),_n(a,n)}else{if(gn(a,s))return;W0.set(s),o.uniformMatrix2fv(this.addr,!1,W0),_n(a,s)}}function oR(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(gn(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),_n(a,n)}else{if(gn(a,s))return;Y0.set(s),o.uniformMatrix3fv(this.addr,!1,Y0),_n(a,s)}}function lR(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(gn(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),_n(a,n)}else{if(gn(a,s))return;q0.set(s),o.uniformMatrix4fv(this.addr,!1,q0),_n(a,s)}}function cR(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function uR(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(gn(a,n))return;o.uniform2iv(this.addr,n),_n(a,n)}}function fR(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(gn(a,n))return;o.uniform3iv(this.addr,n),_n(a,n)}}function hR(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(gn(a,n))return;o.uniform4iv(this.addr,n),_n(a,n)}}function dR(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function pR(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(gn(a,n))return;o.uniform2uiv(this.addr,n),_n(a,n)}}function mR(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(gn(a,n))return;o.uniform3uiv(this.addr,n),_n(a,n)}}function gR(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(gn(a,n))return;o.uniform4uiv(this.addr,n),_n(a,n)}}function _R(o,n,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c);let f;this.type===o.SAMPLER_2D_SHADOW?(k0.compareFunction=Sx,f=k0):f=Px,a.setTexture2D(n||f,c)}function vR(o,n,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),a.setTexture3D(n||Ix,c)}function xR(o,n,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),a.setTextureCube(n||Fx,c)}function yR(o,n,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),a.setTexture2DArray(n||Bx,c)}function SR(o){switch(o){case 5126:return nR;case 35664:return iR;case 35665:return aR;case 35666:return rR;case 35674:return sR;case 35675:return oR;case 35676:return lR;case 5124:case 35670:return cR;case 35667:case 35671:return uR;case 35668:case 35672:return fR;case 35669:case 35673:return hR;case 5125:return dR;case 36294:return pR;case 36295:return mR;case 36296:return gR;case 35678:case 36198:case 36298:case 36306:case 35682:return _R;case 35679:case 36299:case 36307:return vR;case 35680:case 36300:case 36308:case 36293:return xR;case 36289:case 36303:case 36311:case 36292:return yR}}function MR(o,n){o.uniform1fv(this.addr,n)}function ER(o,n){const a=ro(n,this.size,2);o.uniform2fv(this.addr,a)}function TR(o,n){const a=ro(n,this.size,3);o.uniform3fv(this.addr,a)}function bR(o,n){const a=ro(n,this.size,4);o.uniform4fv(this.addr,a)}function AR(o,n){const a=ro(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function RR(o,n){const a=ro(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function CR(o,n){const a=ro(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function wR(o,n){o.uniform1iv(this.addr,n)}function DR(o,n){o.uniform2iv(this.addr,n)}function NR(o,n){o.uniform3iv(this.addr,n)}function UR(o,n){o.uniform4iv(this.addr,n)}function LR(o,n){o.uniform1uiv(this.addr,n)}function OR(o,n){o.uniform2uiv(this.addr,n)}function zR(o,n){o.uniform3uiv(this.addr,n)}function PR(o,n){o.uniform4uiv(this.addr,n)}function BR(o,n,a){const s=this.cache,c=n.length,f=Cu(a,c);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==c;++h)a.setTexture2D(n[h]||Px,f[h])}function IR(o,n,a){const s=this.cache,c=n.length,f=Cu(a,c);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==c;++h)a.setTexture3D(n[h]||Ix,f[h])}function FR(o,n,a){const s=this.cache,c=n.length,f=Cu(a,c);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==c;++h)a.setTextureCube(n[h]||Fx,f[h])}function HR(o,n,a){const s=this.cache,c=n.length,f=Cu(a,c);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==c;++h)a.setTexture2DArray(n[h]||Bx,f[h])}function GR(o){switch(o){case 5126:return MR;case 35664:return ER;case 35665:return TR;case 35666:return bR;case 35674:return AR;case 35675:return RR;case 35676:return CR;case 5124:case 35670:return wR;case 35667:case 35671:return DR;case 35668:case 35672:return NR;case 35669:case 35673:return UR;case 5125:return LR;case 36294:return OR;case 36295:return zR;case 36296:return PR;case 35678:case 36198:case 36298:case 36306:case 35682:return BR;case 35679:case 36299:case 36307:return IR;case 35680:case 36300:case 36308:case 36293:return FR;case 36289:case 36303:case 36311:case 36292:return HR}}class VR{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=SR(a.type)}}class kR{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=GR(a.type)}}class XR{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const c=this.seq;for(let f=0,h=c.length;f!==h;++f){const d=c[f];d.setValue(n,a[d.id],s)}}}const Fd=/(\w+)(\])?(\[|\.)?/g;function Z0(o,n){o.seq.push(n),o.map[n.id]=n}function jR(o,n,a){const s=o.name,c=s.length;for(Fd.lastIndex=0;;){const f=Fd.exec(s),h=Fd.lastIndex;let d=f[1];const p=f[2]==="]",_=f[3];if(p&&(d=d|0),_===void 0||_==="["&&h+2===c){Z0(a,_===void 0?new VR(d,o,n):new kR(d,o,n));break}else{let m=a.map[d];m===void 0&&(m=new XR(d),Z0(a,m)),a=m}}}class vu{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let c=0;c<s;++c){const f=n.getActiveUniform(a,c),h=n.getUniformLocation(a,f.name);jR(f,h,this)}}setValue(n,a,s,c){const f=this.map[a];f!==void 0&&f.setValue(n,s,c)}setOptional(n,a,s){const c=a[s];c!==void 0&&this.setValue(n,s,c)}static upload(n,a,s,c){for(let f=0,h=a.length;f!==h;++f){const d=a[f],p=s[d.id];p.needsUpdate!==!1&&d.setValue(n,p.value,c)}}static seqWithValue(n,a){const s=[];for(let c=0,f=n.length;c!==f;++c){const h=n[c];h.id in a&&s.push(h)}return s}}function K0(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const qR=37297;let YR=0;function WR(o,n){const a=o.split(`
`),s=[],c=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let h=c;h<f;h++){const d=h+1;s.push(`${d===n?">":" "} ${d}: ${a[h]}`)}return s.join(`
`)}const Q0=new fe;function ZR(o){we._getMatrix(Q0,we.workingColorSpace,o);const n=`mat3( ${Q0.elements.map(a=>a.toFixed(4))} )`;switch(we.getTransfer(o)){case xu:return[n,"LinearTransferOETF"];case Fe:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function J0(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),c=o.getShaderInfoLog(n).trim();if(s&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const h=parseInt(f[1]);return a.toUpperCase()+`

`+c+`

`+WR(o.getShaderSource(n),h)}else return c}function KR(o,n){const a=ZR(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function QR(o,n){let a;switch(n){case ZE:a="Linear";break;case KE:a="Reinhard";break;case QE:a="Cineon";break;case JE:a="ACESFilmic";break;case tT:a="AgX";break;case eT:a="Neutral";break;case $E:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const uu=new nt;function JR(){we.getLuminanceCoefficients(uu);const o=uu.x.toFixed(4),n=uu.y.toFixed(4),a=uu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $R(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ol).join(`
`)}function t2(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function e2(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let c=0;c<s;c++){const f=o.getActiveAttrib(n,c),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),a[h]={type:f.type,location:o.getAttribLocation(n,h),locationSize:d}}return a}function ol(o){return o!==""}function $0(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function tx(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const n2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ap(o){return o.replace(n2,a2)}const i2=new Map;function a2(o,n){let a=he[n];if(a===void 0){const s=i2.get(n);if(s!==void 0)a=he[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return Ap(a)}const r2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ex(o){return o.replace(r2,s2)}function s2(o,n,a,s){let c="";for(let f=parseInt(n);f<parseInt(a);f++)c+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return c}function nx(o){let n=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?n+=`
#define HIGH_PRECISION`:o.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function o2(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===ux?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===CE?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ya&&(n="SHADOWMAP_TYPE_VSM"),n}function l2(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case to:case eo:n="ENVMAP_TYPE_CUBE";break;case bu:n="ENVMAP_TYPE_CUBE_UV";break}return n}function c2(o){let n="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case eo:n="ENVMAP_MODE_REFRACTION";break}return n}function u2(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case fx:n="ENVMAP_BLENDING_MULTIPLY";break;case YE:n="ENVMAP_BLENDING_MIX";break;case WE:n="ENVMAP_BLENDING_ADD";break}return n}function f2(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function h2(o,n,a,s){const c=o.getContext(),f=a.defines;let h=a.vertexShader,d=a.fragmentShader;const p=o2(a),_=l2(a),v=c2(a),m=u2(a),y=f2(a),M=$R(a),b=t2(f),E=c.createProgram();let S,x,B=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(ol).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(ol).join(`
`),x.length>0&&(x+=`
`)):(S=[nx(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+v:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+p:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ol).join(`
`),x=[nx(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+_:"",a.envMap?"#define "+v:"",a.envMap?"#define "+m:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+p:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==lr?"#define TONE_MAPPING":"",a.toneMapping!==lr?he.tonemapping_pars_fragment:"",a.toneMapping!==lr?QR("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,KR("linearToOutputTexel",a.outputColorSpace),JR(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(ol).join(`
`)),h=Ap(h),h=$0(h,a),h=tx(h,a),d=Ap(d),d=$0(d,a),d=tx(d,a),h=ex(h),d=ex(d),a.isRawShaderMaterial!==!0&&(B=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",a.glslVersion===h0?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===h0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const P=B+S+h,U=B+x+d,q=K0(c,c.VERTEX_SHADER,P),I=K0(c,c.FRAGMENT_SHADER,U);c.attachShader(E,q),c.attachShader(E,I),a.index0AttributeName!==void 0?c.bindAttribLocation(E,0,a.index0AttributeName):a.morphTargets===!0&&c.bindAttribLocation(E,0,"position"),c.linkProgram(E);function z(F){if(o.debug.checkShaderErrors){const st=c.getProgramInfoLog(E).trim(),tt=c.getShaderInfoLog(q).trim(),ct=c.getShaderInfoLog(I).trim();let ut=!0,X=!0;if(c.getProgramParameter(E,c.LINK_STATUS)===!1)if(ut=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(c,E,q,I);else{const rt=J0(c,q,"vertex"),Z=J0(c,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(E,c.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+st+`
`+rt+`
`+Z)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(tt===""||ct==="")&&(X=!1);X&&(F.diagnostics={runnable:ut,programLog:st,vertexShader:{log:tt,prefix:S},fragmentShader:{log:ct,prefix:x}})}c.deleteShader(q),c.deleteShader(I),V=new vu(c,E),N=e2(c,E)}let V;this.getUniforms=function(){return V===void 0&&z(this),V};let N;this.getAttributes=function(){return N===void 0&&z(this),N};let C=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=c.getProgramParameter(E,qR)),C},this.destroy=function(){s.releaseStatesOfProgram(this),c.deleteProgram(E),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=YR++,this.cacheKey=n,this.usedTimes=1,this.program=E,this.vertexShader=q,this.fragmentShader=I,this}let d2=0;class p2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,c=this._getShaderStage(a),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(n);return h.has(c)===!1&&(h.add(c),c.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new m2(n),a.set(n,s)),s}}class m2{constructor(n){this.id=d2++,this.code=n,this.usedTimes=0}}function g2(o,n,a,s,c,f,h){const d=new bx,p=new p2,_=new Set,v=[],m=c.logarithmicDepthBuffer,y=c.vertexTextures;let M=c.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(N){return _.add(N),N===0?"uv":`uv${N}`}function S(N,C,F,st,tt){const ct=st.fog,ut=tt.geometry,X=N.isMeshStandardMaterial?st.environment:null,rt=(N.isMeshStandardMaterial?a:n).get(N.envMap||X),Z=rt&&rt.mapping===bu?rt.image.height:null,xt=b[N.type];N.precision!==null&&(M=c.getMaxPrecision(N.precision),M!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",M,"instead."));const yt=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Bt=yt!==void 0?yt.length:0;let Kt=0;ut.morphAttributes.position!==void 0&&(Kt=1),ut.morphAttributes.normal!==void 0&&(Kt=2),ut.morphAttributes.color!==void 0&&(Kt=3);let me,D,K,_t;if(xt){const Te=Yi[xt];me=Te.vertexShader,D=Te.fragmentShader}else me=N.vertexShader,D=N.fragmentShader,p.update(N),K=p.getVertexShaderID(N),_t=p.getFragmentShaderID(N);const ht=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),Vt=tt.isInstancedMesh===!0,Dt=tt.isBatchedMesh===!0,Rt=!!N.map,It=!!N.matcap,re=!!rt,G=!!N.aoMap,dn=!!N.lightMap,se=!!N.bumpMap,Qt=!!N.normalMap,Ct=!!N.displacementMap,ye=!!N.emissiveMap,jt=!!N.metalnessMap,L=!!N.roughnessMap,A=N.anisotropy>0,it=N.clearcoat>0,gt=N.dispersion>0,St=N.iridescence>0,mt=N.sheen>0,Xt=N.transmission>0,Lt=A&&!!N.anisotropyMap,Yt=it&&!!N.clearcoatMap,$t=it&&!!N.clearcoatNormalMap,Mt=it&&!!N.clearcoatRoughnessMap,Gt=St&&!!N.iridescenceMap,te=St&&!!N.iridescenceThicknessMap,ne=mt&&!!N.sheenColorMap,Ht=mt&&!!N.sheenRoughnessMap,pe=!!N.specularMap,le=!!N.specularColorMap,Be=!!N.specularIntensityMap,k=Xt&&!!N.transmissionMap,zt=Xt&&!!N.thicknessMap,ft=!!N.gradientMap,vt=!!N.alphaMap,Ot=N.alphaTest>0,Pt=!!N.alphaHash,oe=!!N.extensions;let We=lr;N.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(We=o.toneMapping);const vn={shaderID:xt,shaderType:N.type,shaderName:N.name,vertexShader:me,fragmentShader:D,defines:N.defines,customVertexShaderID:K,customFragmentShaderID:_t,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:M,batching:Dt,batchingColor:Dt&&tt._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&tt.instanceColor!==null,instancingMorph:Vt&&tt.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:ht===null?o.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:no,alphaToCoverage:!!N.alphaToCoverage,map:Rt,matcap:It,envMap:re,envMapMode:re&&rt.mapping,envMapCubeUVHeight:Z,aoMap:G,lightMap:dn,bumpMap:se,normalMap:Qt,displacementMap:y&&Ct,emissiveMap:ye,normalMapObjectSpace:Qt&&N.normalMapType===sT,normalMapTangentSpace:Qt&&N.normalMapType===rT,metalnessMap:jt,roughnessMap:L,anisotropy:A,anisotropyMap:Lt,clearcoat:it,clearcoatMap:Yt,clearcoatNormalMap:$t,clearcoatRoughnessMap:Mt,dispersion:gt,iridescence:St,iridescenceMap:Gt,iridescenceThicknessMap:te,sheen:mt,sheenColorMap:ne,sheenRoughnessMap:Ht,specularMap:pe,specularColorMap:le,specularIntensityMap:Be,transmission:Xt,transmissionMap:k,thicknessMap:zt,gradientMap:ft,opaque:N.transparent===!1&&N.blending===Qs&&N.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ot,alphaHash:Pt,combine:N.combine,mapUv:Rt&&E(N.map.channel),aoMapUv:G&&E(N.aoMap.channel),lightMapUv:dn&&E(N.lightMap.channel),bumpMapUv:se&&E(N.bumpMap.channel),normalMapUv:Qt&&E(N.normalMap.channel),displacementMapUv:Ct&&E(N.displacementMap.channel),emissiveMapUv:ye&&E(N.emissiveMap.channel),metalnessMapUv:jt&&E(N.metalnessMap.channel),roughnessMapUv:L&&E(N.roughnessMap.channel),anisotropyMapUv:Lt&&E(N.anisotropyMap.channel),clearcoatMapUv:Yt&&E(N.clearcoatMap.channel),clearcoatNormalMapUv:$t&&E(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&E(N.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&E(N.iridescenceMap.channel),iridescenceThicknessMapUv:te&&E(N.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&E(N.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&E(N.sheenRoughnessMap.channel),specularMapUv:pe&&E(N.specularMap.channel),specularColorMapUv:le&&E(N.specularColorMap.channel),specularIntensityMapUv:Be&&E(N.specularIntensityMap.channel),transmissionMapUv:k&&E(N.transmissionMap.channel),thicknessMapUv:zt&&E(N.thicknessMap.channel),alphaMapUv:vt&&E(N.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(Qt||A),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!ut.attributes.uv&&(Rt||vt),fog:!!ct,useFog:N.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Tt,skinning:tt.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:Bt,morphTextureStride:Kt,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:N.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:We,decodeVideoTexture:Rt&&N.map.isVideoTexture===!0&&we.getTransfer(N.map.colorSpace)===Fe,decodeVideoTextureEmissive:ye&&N.emissiveMap.isVideoTexture===!0&&we.getTransfer(N.emissiveMap.colorSpace)===Fe,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===Wi,flipSided:N.side===Kn,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:oe&&N.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&N.extensions.multiDraw===!0||Dt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return vn.vertexUv1s=_.has(1),vn.vertexUv2s=_.has(2),vn.vertexUv3s=_.has(3),_.clear(),vn}function x(N){const C=[];if(N.shaderID?C.push(N.shaderID):(C.push(N.customVertexShaderID),C.push(N.customFragmentShaderID)),N.defines!==void 0)for(const F in N.defines)C.push(F),C.push(N.defines[F]);return N.isRawShaderMaterial===!1&&(B(C,N),P(C,N),C.push(o.outputColorSpace)),C.push(N.customProgramCacheKey),C.join()}function B(N,C){N.push(C.precision),N.push(C.outputColorSpace),N.push(C.envMapMode),N.push(C.envMapCubeUVHeight),N.push(C.mapUv),N.push(C.alphaMapUv),N.push(C.lightMapUv),N.push(C.aoMapUv),N.push(C.bumpMapUv),N.push(C.normalMapUv),N.push(C.displacementMapUv),N.push(C.emissiveMapUv),N.push(C.metalnessMapUv),N.push(C.roughnessMapUv),N.push(C.anisotropyMapUv),N.push(C.clearcoatMapUv),N.push(C.clearcoatNormalMapUv),N.push(C.clearcoatRoughnessMapUv),N.push(C.iridescenceMapUv),N.push(C.iridescenceThicknessMapUv),N.push(C.sheenColorMapUv),N.push(C.sheenRoughnessMapUv),N.push(C.specularMapUv),N.push(C.specularColorMapUv),N.push(C.specularIntensityMapUv),N.push(C.transmissionMapUv),N.push(C.thicknessMapUv),N.push(C.combine),N.push(C.fogExp2),N.push(C.sizeAttenuation),N.push(C.morphTargetsCount),N.push(C.morphAttributeCount),N.push(C.numDirLights),N.push(C.numPointLights),N.push(C.numSpotLights),N.push(C.numSpotLightMaps),N.push(C.numHemiLights),N.push(C.numRectAreaLights),N.push(C.numDirLightShadows),N.push(C.numPointLightShadows),N.push(C.numSpotLightShadows),N.push(C.numSpotLightShadowsWithMaps),N.push(C.numLightProbes),N.push(C.shadowMapType),N.push(C.toneMapping),N.push(C.numClippingPlanes),N.push(C.numClipIntersection),N.push(C.depthPacking)}function P(N,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),N.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reverseDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),N.push(d.mask)}function U(N){const C=b[N.type];let F;if(C){const st=Yi[C];F=BT.clone(st.uniforms)}else F=N.uniforms;return F}function q(N,C){let F;for(let st=0,tt=v.length;st<tt;st++){const ct=v[st];if(ct.cacheKey===C){F=ct,++F.usedTimes;break}}return F===void 0&&(F=new h2(o,C,N,f),v.push(F)),F}function I(N){if(--N.usedTimes===0){const C=v.indexOf(N);v[C]=v[v.length-1],v.pop(),N.destroy()}}function z(N){p.remove(N)}function V(){p.dispose()}return{getParameters:S,getProgramCacheKey:x,getUniforms:U,acquireProgram:q,releaseProgram:I,releaseShaderCache:z,programs:v,dispose:V}}function _2(){let o=new WeakMap;function n(h){return o.has(h)}function a(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function c(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:c,dispose:f}}function v2(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function ix(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function ax(){const o=[];let n=0;const a=[],s=[],c=[];function f(){n=0,a.length=0,s.length=0,c.length=0}function h(m,y,M,b,E,S){let x=o[n];return x===void 0?(x={id:m.id,object:m,geometry:y,material:M,groupOrder:b,renderOrder:m.renderOrder,z:E,group:S},o[n]=x):(x.id=m.id,x.object=m,x.geometry=y,x.material=M,x.groupOrder=b,x.renderOrder=m.renderOrder,x.z=E,x.group=S),n++,x}function d(m,y,M,b,E,S){const x=h(m,y,M,b,E,S);M.transmission>0?s.push(x):M.transparent===!0?c.push(x):a.push(x)}function p(m,y,M,b,E,S){const x=h(m,y,M,b,E,S);M.transmission>0?s.unshift(x):M.transparent===!0?c.unshift(x):a.unshift(x)}function _(m,y){a.length>1&&a.sort(m||v2),s.length>1&&s.sort(y||ix),c.length>1&&c.sort(y||ix)}function v(){for(let m=n,y=o.length;m<y;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:s,transparent:c,init:f,push:d,unshift:p,finish:v,sort:_}}function x2(){let o=new WeakMap;function n(s,c){const f=o.get(s);let h;return f===void 0?(h=new ax,o.set(s,[h])):c>=f.length?(h=new ax,f.push(h)):h=f[c],h}function a(){o=new WeakMap}return{get:n,dispose:a}}function y2(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new nt,color:new De};break;case"SpotLight":a={position:new nt,direction:new nt,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new nt,color:new De,distance:0,decay:0};break;case"HemisphereLight":a={direction:new nt,skyColor:new De,groundColor:new De};break;case"RectAreaLight":a={color:new De,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return o[n.id]=a,a}}}function S2(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let M2=0;function E2(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function T2(o){const n=new y2,a=S2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let _=0;_<9;_++)s.probe.push(new nt);const c=new nt,f=new en,h=new en;function d(_){let v=0,m=0,y=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let M=0,b=0,E=0,S=0,x=0,B=0,P=0,U=0,q=0,I=0,z=0;_.sort(E2);for(let N=0,C=_.length;N<C;N++){const F=_[N],st=F.color,tt=F.intensity,ct=F.distance,ut=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)v+=st.r*tt,m+=st.g*tt,y+=st.b*tt;else if(F.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(F.sh.coefficients[X],tt);z++}else if(F.isDirectionalLight){const X=n.get(F);if(X.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const rt=F.shadow,Z=a.get(F);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,s.directionalShadow[M]=Z,s.directionalShadowMap[M]=ut,s.directionalShadowMatrix[M]=F.shadow.matrix,B++}s.directional[M]=X,M++}else if(F.isSpotLight){const X=n.get(F);X.position.setFromMatrixPosition(F.matrixWorld),X.color.copy(st).multiplyScalar(tt),X.distance=ct,X.coneCos=Math.cos(F.angle),X.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),X.decay=F.decay,s.spot[E]=X;const rt=F.shadow;if(F.map&&(s.spotLightMap[q]=F.map,q++,rt.updateMatrices(F),F.castShadow&&I++),s.spotLightMatrix[E]=rt.matrix,F.castShadow){const Z=a.get(F);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,s.spotShadow[E]=Z,s.spotShadowMap[E]=ut,U++}E++}else if(F.isRectAreaLight){const X=n.get(F);X.color.copy(st).multiplyScalar(tt),X.halfWidth.set(F.width*.5,0,0),X.halfHeight.set(0,F.height*.5,0),s.rectArea[S]=X,S++}else if(F.isPointLight){const X=n.get(F);if(X.color.copy(F.color).multiplyScalar(F.intensity),X.distance=F.distance,X.decay=F.decay,F.castShadow){const rt=F.shadow,Z=a.get(F);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,Z.shadowCameraNear=rt.camera.near,Z.shadowCameraFar=rt.camera.far,s.pointShadow[b]=Z,s.pointShadowMap[b]=ut,s.pointShadowMatrix[b]=F.shadow.matrix,P++}s.point[b]=X,b++}else if(F.isHemisphereLight){const X=n.get(F);X.skyColor.copy(F.color).multiplyScalar(tt),X.groundColor.copy(F.groundColor).multiplyScalar(tt),s.hemi[x]=X,x++}}S>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ut.LTC_FLOAT_1,s.rectAreaLTC2=Ut.LTC_FLOAT_2):(s.rectAreaLTC1=Ut.LTC_HALF_1,s.rectAreaLTC2=Ut.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=m,s.ambient[2]=y;const V=s.hash;(V.directionalLength!==M||V.pointLength!==b||V.spotLength!==E||V.rectAreaLength!==S||V.hemiLength!==x||V.numDirectionalShadows!==B||V.numPointShadows!==P||V.numSpotShadows!==U||V.numSpotMaps!==q||V.numLightProbes!==z)&&(s.directional.length=M,s.spot.length=E,s.rectArea.length=S,s.point.length=b,s.hemi.length=x,s.directionalShadow.length=B,s.directionalShadowMap.length=B,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=U,s.spotShadowMap.length=U,s.directionalShadowMatrix.length=B,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=U+q-I,s.spotLightMap.length=q,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=z,V.directionalLength=M,V.pointLength=b,V.spotLength=E,V.rectAreaLength=S,V.hemiLength=x,V.numDirectionalShadows=B,V.numPointShadows=P,V.numSpotShadows=U,V.numSpotMaps=q,V.numLightProbes=z,s.version=M2++)}function p(_,v){let m=0,y=0,M=0,b=0,E=0;const S=v.matrixWorldInverse;for(let x=0,B=_.length;x<B;x++){const P=_[x];if(P.isDirectionalLight){const U=s.directional[m];U.direction.setFromMatrixPosition(P.matrixWorld),c.setFromMatrixPosition(P.target.matrixWorld),U.direction.sub(c),U.direction.transformDirection(S),m++}else if(P.isSpotLight){const U=s.spot[M];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(S),U.direction.setFromMatrixPosition(P.matrixWorld),c.setFromMatrixPosition(P.target.matrixWorld),U.direction.sub(c),U.direction.transformDirection(S),M++}else if(P.isRectAreaLight){const U=s.rectArea[b];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(S),h.identity(),f.copy(P.matrixWorld),f.premultiply(S),h.extractRotation(f),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),U.halfWidth.applyMatrix4(h),U.halfHeight.applyMatrix4(h),b++}else if(P.isPointLight){const U=s.point[y];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(S),y++}else if(P.isHemisphereLight){const U=s.hemi[E];U.direction.setFromMatrixPosition(P.matrixWorld),U.direction.transformDirection(S),E++}}}return{setup:d,setupView:p,state:s}}function rx(o){const n=new T2(o),a=[],s=[];function c(v){_.camera=v,a.length=0,s.length=0}function f(v){a.push(v)}function h(v){s.push(v)}function d(){n.setup(a)}function p(v){n.setupView(a,v)}const _={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:c,state:_,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function b2(o){let n=new WeakMap;function a(c,f=0){const h=n.get(c);let d;return h===void 0?(d=new rx(o),n.set(c,[d])):f>=h.length?(d=new rx(o),h.push(d)):d=h[f],d}function s(){n=new WeakMap}return{get:a,dispose:s}}const A2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function C2(o,n,a){let s=new Ux;const c=new Le,f=new Le,h=new an,d=new JT({depthPacking:aT}),p=new $T,_={},v=a.maxTextureSize,m={[cr]:Kn,[Kn]:cr,[Wi]:Wi},y=new ur({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:A2,fragmentShader:R2}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const b=new ui;b.setAttribute("position",new Ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new ci(b,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ux;let x=this.type;this.render=function(I,z,V){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||I.length===0)return;const N=o.getRenderTarget(),C=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),st=o.state;st.setBlending(or),st.buffers.color.setClear(1,1,1,1),st.buffers.depth.setTest(!0),st.setScissorTest(!1);const tt=x!==ya&&this.type===ya,ct=x===ya&&this.type!==ya;for(let ut=0,X=I.length;ut<X;ut++){const rt=I[ut],Z=rt.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;c.copy(Z.mapSize);const xt=Z.getFrameExtents();if(c.multiply(xt),f.copy(Z.mapSize),(c.x>v||c.y>v)&&(c.x>v&&(f.x=Math.floor(v/xt.x),c.x=f.x*xt.x,Z.mapSize.x=f.x),c.y>v&&(f.y=Math.floor(v/xt.y),c.y=f.y*xt.y,Z.mapSize.y=f.y)),Z.map===null||tt===!0||ct===!0){const Bt=this.type!==ya?{minFilter:Oi,magFilter:Oi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Wr(c.x,c.y,Bt),Z.map.texture.name=rt.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const yt=Z.getViewportCount();for(let Bt=0;Bt<yt;Bt++){const Kt=Z.getViewport(Bt);h.set(f.x*Kt.x,f.y*Kt.y,f.x*Kt.z,f.y*Kt.w),st.viewport(h),Z.updateMatrices(rt,Bt),s=Z.getFrustum(),U(z,V,Z.camera,rt,this.type)}Z.isPointLightShadow!==!0&&this.type===ya&&B(Z,V),Z.needsUpdate=!1}x=this.type,S.needsUpdate=!1,o.setRenderTarget(N,C,F)};function B(I,z){const V=n.update(E);y.defines.VSM_SAMPLES!==I.blurSamples&&(y.defines.VSM_SAMPLES=I.blurSamples,M.defines.VSM_SAMPLES=I.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Wr(c.x,c.y)),y.uniforms.shadow_pass.value=I.map.texture,y.uniforms.resolution.value=I.mapSize,y.uniforms.radius.value=I.radius,o.setRenderTarget(I.mapPass),o.clear(),o.renderBufferDirect(z,null,V,y,E,null),M.uniforms.shadow_pass.value=I.mapPass.texture,M.uniforms.resolution.value=I.mapSize,M.uniforms.radius.value=I.radius,o.setRenderTarget(I.map),o.clear(),o.renderBufferDirect(z,null,V,M,E,null)}function P(I,z,V,N){let C=null;const F=V.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(F!==void 0)C=F;else if(C=V.isPointLight===!0?p:d,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const st=C.uuid,tt=z.uuid;let ct=_[st];ct===void 0&&(ct={},_[st]=ct);let ut=ct[tt];ut===void 0&&(ut=C.clone(),ct[tt]=ut,z.addEventListener("dispose",q)),C=ut}if(C.visible=z.visible,C.wireframe=z.wireframe,N===ya?C.side=z.shadowSide!==null?z.shadowSide:z.side:C.side=z.shadowSide!==null?z.shadowSide:m[z.side],C.alphaMap=z.alphaMap,C.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,C.map=z.map,C.clipShadows=z.clipShadows,C.clippingPlanes=z.clippingPlanes,C.clipIntersection=z.clipIntersection,C.displacementMap=z.displacementMap,C.displacementScale=z.displacementScale,C.displacementBias=z.displacementBias,C.wireframeLinewidth=z.wireframeLinewidth,C.linewidth=z.linewidth,V.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const st=o.properties.get(C);st.light=V}return C}function U(I,z,V,N,C){if(I.visible===!1)return;if(I.layers.test(z.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&C===ya)&&(!I.frustumCulled||s.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,I.matrixWorld);const tt=n.update(I),ct=I.material;if(Array.isArray(ct)){const ut=tt.groups;for(let X=0,rt=ut.length;X<rt;X++){const Z=ut[X],xt=ct[Z.materialIndex];if(xt&&xt.visible){const yt=P(I,xt,N,C);I.onBeforeShadow(o,I,z,V,tt,yt,Z),o.renderBufferDirect(V,null,tt,yt,I,Z),I.onAfterShadow(o,I,z,V,tt,yt,Z)}}}else if(ct.visible){const ut=P(I,ct,N,C);I.onBeforeShadow(o,I,z,V,tt,ut,null),o.renderBufferDirect(V,null,tt,ut,I,null),I.onAfterShadow(o,I,z,V,tt,ut,null)}}const st=I.children;for(let tt=0,ct=st.length;tt<ct;tt++)U(st[tt],z,V,N,C)}function q(I){I.target.removeEventListener("dispose",q);for(const V in _){const N=_[V],C=I.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}const w2={[Vd]:kd,[Xd]:Yd,[jd]:Wd,[$s]:qd,[kd]:Vd,[Yd]:Xd,[Wd]:jd,[qd]:$s};function D2(o,n){function a(){let k=!1;const zt=new an;let ft=null;const vt=new an(0,0,0,0);return{setMask:function(Ot){ft!==Ot&&!k&&(o.colorMask(Ot,Ot,Ot,Ot),ft=Ot)},setLocked:function(Ot){k=Ot},setClear:function(Ot,Pt,oe,We,vn){vn===!0&&(Ot*=We,Pt*=We,oe*=We),zt.set(Ot,Pt,oe,We),vt.equals(zt)===!1&&(o.clearColor(Ot,Pt,oe,We),vt.copy(zt))},reset:function(){k=!1,ft=null,vt.set(-1,0,0,0)}}}function s(){let k=!1,zt=!1,ft=null,vt=null,Ot=null;return{setReversed:function(Pt){if(zt!==Pt){const oe=n.get("EXT_clip_control");Pt?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),zt=Pt;const We=Ot;Ot=null,this.setClear(We)}},getReversed:function(){return zt},setTest:function(Pt){Pt?ht(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(Pt){ft!==Pt&&!k&&(o.depthMask(Pt),ft=Pt)},setFunc:function(Pt){if(zt&&(Pt=w2[Pt]),vt!==Pt){switch(Pt){case Vd:o.depthFunc(o.NEVER);break;case kd:o.depthFunc(o.ALWAYS);break;case Xd:o.depthFunc(o.LESS);break;case $s:o.depthFunc(o.LEQUAL);break;case jd:o.depthFunc(o.EQUAL);break;case qd:o.depthFunc(o.GEQUAL);break;case Yd:o.depthFunc(o.GREATER);break;case Wd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}vt=Pt}},setLocked:function(Pt){k=Pt},setClear:function(Pt){Ot!==Pt&&(zt&&(Pt=1-Pt),o.clearDepth(Pt),Ot=Pt)},reset:function(){k=!1,ft=null,vt=null,Ot=null,zt=!1}}}function c(){let k=!1,zt=null,ft=null,vt=null,Ot=null,Pt=null,oe=null,We=null,vn=null;return{setTest:function(Te){k||(Te?ht(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(Te){zt!==Te&&!k&&(o.stencilMask(Te),zt=Te)},setFunc:function(Te,qe,xn){(ft!==Te||vt!==qe||Ot!==xn)&&(o.stencilFunc(Te,qe,xn),ft=Te,vt=qe,Ot=xn)},setOp:function(Te,qe,xn){(Pt!==Te||oe!==qe||We!==xn)&&(o.stencilOp(Te,qe,xn),Pt=Te,oe=qe,We=xn)},setLocked:function(Te){k=Te},setClear:function(Te){vn!==Te&&(o.clearStencil(Te),vn=Te)},reset:function(){k=!1,zt=null,ft=null,vt=null,Ot=null,Pt=null,oe=null,We=null,vn=null}}}const f=new a,h=new s,d=new c,p=new WeakMap,_=new WeakMap;let v={},m={},y=new WeakMap,M=[],b=null,E=!1,S=null,x=null,B=null,P=null,U=null,q=null,I=null,z=new De(0,0,0),V=0,N=!1,C=null,F=null,st=null,tt=null,ct=null;const ut=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,rt=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=rt>=1):Z.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=rt>=2);let xt=null,yt={};const Bt=o.getParameter(o.SCISSOR_BOX),Kt=o.getParameter(o.VIEWPORT),me=new an().fromArray(Bt),D=new an().fromArray(Kt);function K(k,zt,ft,vt){const Ot=new Uint8Array(4),Pt=o.createTexture();o.bindTexture(k,Pt),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let oe=0;oe<ft;oe++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(zt,0,o.RGBA,1,1,vt,0,o.RGBA,o.UNSIGNED_BYTE,Ot):o.texImage2D(zt+oe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ot);return Pt}const _t={};_t[o.TEXTURE_2D]=K(o.TEXTURE_2D,o.TEXTURE_2D,1),_t[o.TEXTURE_CUBE_MAP]=K(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[o.TEXTURE_2D_ARRAY]=K(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),_t[o.TEXTURE_3D]=K(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ht(o.DEPTH_TEST),h.setFunc($s),se(!1),Qt(s0),ht(o.CULL_FACE),G(or);function ht(k){v[k]!==!0&&(o.enable(k),v[k]=!0)}function Tt(k){v[k]!==!1&&(o.disable(k),v[k]=!1)}function Vt(k,zt){return m[k]!==zt?(o.bindFramebuffer(k,zt),m[k]=zt,k===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=zt),k===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=zt),!0):!1}function Dt(k,zt){let ft=M,vt=!1;if(k){ft=y.get(zt),ft===void 0&&(ft=[],y.set(zt,ft));const Ot=k.textures;if(ft.length!==Ot.length||ft[0]!==o.COLOR_ATTACHMENT0){for(let Pt=0,oe=Ot.length;Pt<oe;Pt++)ft[Pt]=o.COLOR_ATTACHMENT0+Pt;ft.length=Ot.length,vt=!0}}else ft[0]!==o.BACK&&(ft[0]=o.BACK,vt=!0);vt&&o.drawBuffers(ft)}function Rt(k){return b!==k?(o.useProgram(k),b=k,!0):!1}const It={[kr]:o.FUNC_ADD,[DE]:o.FUNC_SUBTRACT,[NE]:o.FUNC_REVERSE_SUBTRACT};It[UE]=o.MIN,It[LE]=o.MAX;const re={[OE]:o.ZERO,[zE]:o.ONE,[PE]:o.SRC_COLOR,[Hd]:o.SRC_ALPHA,[VE]:o.SRC_ALPHA_SATURATE,[HE]:o.DST_COLOR,[IE]:o.DST_ALPHA,[BE]:o.ONE_MINUS_SRC_COLOR,[Gd]:o.ONE_MINUS_SRC_ALPHA,[GE]:o.ONE_MINUS_DST_COLOR,[FE]:o.ONE_MINUS_DST_ALPHA,[kE]:o.CONSTANT_COLOR,[XE]:o.ONE_MINUS_CONSTANT_COLOR,[jE]:o.CONSTANT_ALPHA,[qE]:o.ONE_MINUS_CONSTANT_ALPHA};function G(k,zt,ft,vt,Ot,Pt,oe,We,vn,Te){if(k===or){E===!0&&(Tt(o.BLEND),E=!1);return}if(E===!1&&(ht(o.BLEND),E=!0),k!==wE){if(k!==S||Te!==N){if((x!==kr||U!==kr)&&(o.blendEquation(o.FUNC_ADD),x=kr,U=kr),Te)switch(k){case Qs:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case o0:o.blendFunc(o.ONE,o.ONE);break;case l0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case c0:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Qs:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case o0:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case l0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case c0:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}B=null,P=null,q=null,I=null,z.set(0,0,0),V=0,S=k,N=Te}return}Ot=Ot||zt,Pt=Pt||ft,oe=oe||vt,(zt!==x||Ot!==U)&&(o.blendEquationSeparate(It[zt],It[Ot]),x=zt,U=Ot),(ft!==B||vt!==P||Pt!==q||oe!==I)&&(o.blendFuncSeparate(re[ft],re[vt],re[Pt],re[oe]),B=ft,P=vt,q=Pt,I=oe),(We.equals(z)===!1||vn!==V)&&(o.blendColor(We.r,We.g,We.b,vn),z.copy(We),V=vn),S=k,N=!1}function dn(k,zt){k.side===Wi?Tt(o.CULL_FACE):ht(o.CULL_FACE);let ft=k.side===Kn;zt&&(ft=!ft),se(ft),k.blending===Qs&&k.transparent===!1?G(or):G(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),h.setFunc(k.depthFunc),h.setTest(k.depthTest),h.setMask(k.depthWrite),f.setMask(k.colorWrite);const vt=k.stencilWrite;d.setTest(vt),vt&&(d.setMask(k.stencilWriteMask),d.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),d.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ye(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ht(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function se(k){C!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),C=k)}function Qt(k){k!==AE?(ht(o.CULL_FACE),k!==F&&(k===s0?o.cullFace(o.BACK):k===RE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),F=k}function Ct(k){k!==st&&(X&&o.lineWidth(k),st=k)}function ye(k,zt,ft){k?(ht(o.POLYGON_OFFSET_FILL),(tt!==zt||ct!==ft)&&(o.polygonOffset(zt,ft),tt=zt,ct=ft)):Tt(o.POLYGON_OFFSET_FILL)}function jt(k){k?ht(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function L(k){k===void 0&&(k=o.TEXTURE0+ut-1),xt!==k&&(o.activeTexture(k),xt=k)}function A(k,zt,ft){ft===void 0&&(xt===null?ft=o.TEXTURE0+ut-1:ft=xt);let vt=yt[ft];vt===void 0&&(vt={type:void 0,texture:void 0},yt[ft]=vt),(vt.type!==k||vt.texture!==zt)&&(xt!==ft&&(o.activeTexture(ft),xt=ft),o.bindTexture(k,zt||_t[k]),vt.type=k,vt.texture=zt)}function it(){const k=yt[xt];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function gt(){try{o.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{o.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{o.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xt(){try{o.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{o.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Yt(){try{o.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $t(){try{o.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{o.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Gt(){try{o.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{o.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(k){me.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),me.copy(k))}function Ht(k){D.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),D.copy(k))}function pe(k,zt){let ft=_.get(zt);ft===void 0&&(ft=new WeakMap,_.set(zt,ft));let vt=ft.get(k);vt===void 0&&(vt=o.getUniformBlockIndex(zt,k.name),ft.set(k,vt))}function le(k,zt){const vt=_.get(zt).get(k);p.get(zt)!==vt&&(o.uniformBlockBinding(zt,vt,k.__bindingPointIndex),p.set(zt,vt))}function Be(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},xt=null,yt={},m={},y=new WeakMap,M=[],b=null,E=!1,S=null,x=null,B=null,P=null,U=null,q=null,I=null,z=new De(0,0,0),V=0,N=!1,C=null,F=null,st=null,tt=null,ct=null,me.set(0,0,o.canvas.width,o.canvas.height),D.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ht,disable:Tt,bindFramebuffer:Vt,drawBuffers:Dt,useProgram:Rt,setBlending:G,setMaterial:dn,setFlipSided:se,setCullFace:Qt,setLineWidth:Ct,setPolygonOffset:ye,setScissorTest:jt,activeTexture:L,bindTexture:A,unbindTexture:it,compressedTexImage2D:gt,compressedTexImage3D:St,texImage2D:Gt,texImage3D:te,updateUBOMapping:pe,uniformBlockBinding:le,texStorage2D:$t,texStorage3D:Mt,texSubImage2D:mt,texSubImage3D:Xt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Yt,scissor:ne,viewport:Ht,reset:Be}}function N2(o,n,a,s,c,f,h){const d=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new Le,v=new WeakMap;let m;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(L,A){return M?new OffscreenCanvas(L,A):Su("canvas")}function E(L,A,it){let gt=1;const St=jt(L);if((St.width>it||St.height>it)&&(gt=it/Math.max(St.width,St.height)),gt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const mt=Math.floor(gt*St.width),Xt=Math.floor(gt*St.height);m===void 0&&(m=b(mt,Xt));const Lt=A?b(mt,Xt):m;return Lt.width=mt,Lt.height=Xt,Lt.getContext("2d").drawImage(L,0,0,mt,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+mt+"x"+Xt+")."),Lt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),L;return L}function S(L){return L.generateMipmaps}function x(L){o.generateMipmap(L)}function B(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(L,A,it,gt,St=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let mt=A;if(A===o.RED&&(it===o.FLOAT&&(mt=o.R32F),it===o.HALF_FLOAT&&(mt=o.R16F),it===o.UNSIGNED_BYTE&&(mt=o.R8)),A===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(mt=o.R8UI),it===o.UNSIGNED_SHORT&&(mt=o.R16UI),it===o.UNSIGNED_INT&&(mt=o.R32UI),it===o.BYTE&&(mt=o.R8I),it===o.SHORT&&(mt=o.R16I),it===o.INT&&(mt=o.R32I)),A===o.RG&&(it===o.FLOAT&&(mt=o.RG32F),it===o.HALF_FLOAT&&(mt=o.RG16F),it===o.UNSIGNED_BYTE&&(mt=o.RG8)),A===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(mt=o.RG8UI),it===o.UNSIGNED_SHORT&&(mt=o.RG16UI),it===o.UNSIGNED_INT&&(mt=o.RG32UI),it===o.BYTE&&(mt=o.RG8I),it===o.SHORT&&(mt=o.RG16I),it===o.INT&&(mt=o.RG32I)),A===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(mt=o.RGB8UI),it===o.UNSIGNED_SHORT&&(mt=o.RGB16UI),it===o.UNSIGNED_INT&&(mt=o.RGB32UI),it===o.BYTE&&(mt=o.RGB8I),it===o.SHORT&&(mt=o.RGB16I),it===o.INT&&(mt=o.RGB32I)),A===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(mt=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(mt=o.RGBA16UI),it===o.UNSIGNED_INT&&(mt=o.RGBA32UI),it===o.BYTE&&(mt=o.RGBA8I),it===o.SHORT&&(mt=o.RGBA16I),it===o.INT&&(mt=o.RGBA32I)),A===o.RGB&&it===o.UNSIGNED_INT_5_9_9_9_REV&&(mt=o.RGB9_E5),A===o.RGBA){const Xt=St?xu:we.getTransfer(gt);it===o.FLOAT&&(mt=o.RGBA32F),it===o.HALF_FLOAT&&(mt=o.RGBA16F),it===o.UNSIGNED_BYTE&&(mt=Xt===Fe?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT_4_4_4_4&&(mt=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(mt=o.RGB5_A1)}return(mt===o.R16F||mt===o.R32F||mt===o.RG16F||mt===o.RG32F||mt===o.RGBA16F||mt===o.RGBA32F)&&n.get("EXT_color_buffer_float"),mt}function U(L,A){let it;return L?A===null||A===Yr||A===cl?it=o.DEPTH24_STENCIL8:A===Sa?it=o.DEPTH32F_STENCIL8:A===ll&&(it=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Yr||A===cl?it=o.DEPTH_COMPONENT24:A===Sa?it=o.DEPTH_COMPONENT32F:A===ll&&(it=o.DEPTH_COMPONENT16),it}function q(L,A){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Oi&&L.minFilter!==Zi?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function I(L){const A=L.target;A.removeEventListener("dispose",I),V(A),A.isVideoTexture&&v.delete(A)}function z(L){const A=L.target;A.removeEventListener("dispose",z),C(A)}function V(L){const A=s.get(L);if(A.__webglInit===void 0)return;const it=L.source,gt=y.get(it);if(gt){const St=gt[A.__cacheKey];St.usedTimes--,St.usedTimes===0&&N(L),Object.keys(gt).length===0&&y.delete(it)}s.remove(L)}function N(L){const A=s.get(L);o.deleteTexture(A.__webglTexture);const it=L.source,gt=y.get(it);delete gt[A.__cacheKey],h.memory.textures--}function C(L){const A=s.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),s.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(A.__webglFramebuffer[gt]))for(let St=0;St<A.__webglFramebuffer[gt].length;St++)o.deleteFramebuffer(A.__webglFramebuffer[gt][St]);else o.deleteFramebuffer(A.__webglFramebuffer[gt]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[gt])}else{if(Array.isArray(A.__webglFramebuffer))for(let gt=0;gt<A.__webglFramebuffer.length;gt++)o.deleteFramebuffer(A.__webglFramebuffer[gt]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let gt=0;gt<A.__webglColorRenderbuffer.length;gt++)A.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[gt]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const it=L.textures;for(let gt=0,St=it.length;gt<St;gt++){const mt=s.get(it[gt]);mt.__webglTexture&&(o.deleteTexture(mt.__webglTexture),h.memory.textures--),s.remove(it[gt])}s.remove(L)}let F=0;function st(){F=0}function tt(){const L=F;return L>=c.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+c.maxTextures),F+=1,L}function ct(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function ut(L,A){const it=s.get(L);if(L.isVideoTexture&&Ct(L),L.isRenderTargetTexture===!1&&L.version>0&&it.__version!==L.version){const gt=L.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(it,L,A);return}}a.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+A)}function X(L,A){const it=s.get(L);if(L.version>0&&it.__version!==L.version){D(it,L,A);return}a.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+A)}function rt(L,A){const it=s.get(L);if(L.version>0&&it.__version!==L.version){D(it,L,A);return}a.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+A)}function Z(L,A){const it=s.get(L);if(L.version>0&&it.__version!==L.version){K(it,L,A);return}a.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+A)}const xt={[Qd]:o.REPEAT,[jr]:o.CLAMP_TO_EDGE,[Jd]:o.MIRRORED_REPEAT},yt={[Oi]:o.NEAREST,[nT]:o.NEAREST_MIPMAP_NEAREST,[Vc]:o.NEAREST_MIPMAP_LINEAR,[Zi]:o.LINEAR,[ld]:o.LINEAR_MIPMAP_NEAREST,[qr]:o.LINEAR_MIPMAP_LINEAR},Bt={[oT]:o.NEVER,[dT]:o.ALWAYS,[lT]:o.LESS,[Sx]:o.LEQUAL,[cT]:o.EQUAL,[hT]:o.GEQUAL,[uT]:o.GREATER,[fT]:o.NOTEQUAL};function Kt(L,A){if(A.type===Sa&&n.has("OES_texture_float_linear")===!1&&(A.magFilter===Zi||A.magFilter===ld||A.magFilter===Vc||A.magFilter===qr||A.minFilter===Zi||A.minFilter===ld||A.minFilter===Vc||A.minFilter===qr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,xt[A.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,xt[A.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,xt[A.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,yt[A.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,yt[A.minFilter]),A.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,Bt[A.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Oi||A.minFilter!==Vc&&A.minFilter!==qr||A.type===Sa&&n.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const it=n.get("EXT_texture_filter_anisotropic");o.texParameterf(L,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,c.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function me(L,A){let it=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",I));const gt=A.source;let St=y.get(gt);St===void 0&&(St={},y.set(gt,St));const mt=ct(A);if(mt!==L.__cacheKey){St[mt]===void 0&&(St[mt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,it=!0),St[mt].usedTimes++;const Xt=St[L.__cacheKey];Xt!==void 0&&(St[L.__cacheKey].usedTimes--,Xt.usedTimes===0&&N(A)),L.__cacheKey=mt,L.__webglTexture=St[mt].texture}return it}function D(L,A,it){let gt=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(gt=o.TEXTURE_3D);const St=me(L,A),mt=A.source;a.bindTexture(gt,L.__webglTexture,o.TEXTURE0+it);const Xt=s.get(mt);if(mt.version!==Xt.__version||St===!0){a.activeTexture(o.TEXTURE0+it);const Lt=we.getPrimaries(we.workingColorSpace),Yt=A.colorSpace===sr?null:we.getPrimaries(A.colorSpace),$t=A.colorSpace===sr||Lt===Yt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let Mt=E(A.image,!1,c.maxTextureSize);Mt=ye(A,Mt);const Gt=f.convert(A.format,A.colorSpace),te=f.convert(A.type);let ne=P(A.internalFormat,Gt,te,A.colorSpace,A.isVideoTexture);Kt(gt,A);let Ht;const pe=A.mipmaps,le=A.isVideoTexture!==!0,Be=Xt.__version===void 0||St===!0,k=mt.dataReady,zt=q(A,Mt);if(A.isDepthTexture)ne=U(A.format===fl,A.type),Be&&(le?a.texStorage2D(o.TEXTURE_2D,1,ne,Mt.width,Mt.height):a.texImage2D(o.TEXTURE_2D,0,ne,Mt.width,Mt.height,0,Gt,te,null));else if(A.isDataTexture)if(pe.length>0){le&&Be&&a.texStorage2D(o.TEXTURE_2D,zt,ne,pe[0].width,pe[0].height);for(let ft=0,vt=pe.length;ft<vt;ft++)Ht=pe[ft],le?k&&a.texSubImage2D(o.TEXTURE_2D,ft,0,0,Ht.width,Ht.height,Gt,te,Ht.data):a.texImage2D(o.TEXTURE_2D,ft,ne,Ht.width,Ht.height,0,Gt,te,Ht.data);A.generateMipmaps=!1}else le?(Be&&a.texStorage2D(o.TEXTURE_2D,zt,ne,Mt.width,Mt.height),k&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Gt,te,Mt.data)):a.texImage2D(o.TEXTURE_2D,0,ne,Mt.width,Mt.height,0,Gt,te,Mt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){le&&Be&&a.texStorage3D(o.TEXTURE_2D_ARRAY,zt,ne,pe[0].width,pe[0].height,Mt.depth);for(let ft=0,vt=pe.length;ft<vt;ft++)if(Ht=pe[ft],A.format!==Li)if(Gt!==null)if(le){if(k)if(A.layerUpdates.size>0){const Ot=z0(Ht.width,Ht.height,A.format,A.type);for(const Pt of A.layerUpdates){const oe=Ht.data.subarray(Pt*Ot/Ht.data.BYTES_PER_ELEMENT,(Pt+1)*Ot/Ht.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,Pt,Ht.width,Ht.height,1,Gt,oe)}A.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Ht.width,Ht.height,Mt.depth,Gt,Ht.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ft,ne,Ht.width,Ht.height,Mt.depth,0,Ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?k&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Ht.width,Ht.height,Mt.depth,Gt,te,Ht.data):a.texImage3D(o.TEXTURE_2D_ARRAY,ft,ne,Ht.width,Ht.height,Mt.depth,0,Gt,te,Ht.data)}else{le&&Be&&a.texStorage2D(o.TEXTURE_2D,zt,ne,pe[0].width,pe[0].height);for(let ft=0,vt=pe.length;ft<vt;ft++)Ht=pe[ft],A.format!==Li?Gt!==null?le?k&&a.compressedTexSubImage2D(o.TEXTURE_2D,ft,0,0,Ht.width,Ht.height,Gt,Ht.data):a.compressedTexImage2D(o.TEXTURE_2D,ft,ne,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?k&&a.texSubImage2D(o.TEXTURE_2D,ft,0,0,Ht.width,Ht.height,Gt,te,Ht.data):a.texImage2D(o.TEXTURE_2D,ft,ne,Ht.width,Ht.height,0,Gt,te,Ht.data)}else if(A.isDataArrayTexture)if(le){if(Be&&a.texStorage3D(o.TEXTURE_2D_ARRAY,zt,ne,Mt.width,Mt.height,Mt.depth),k)if(A.layerUpdates.size>0){const ft=z0(Mt.width,Mt.height,A.format,A.type);for(const vt of A.layerUpdates){const Ot=Mt.data.subarray(vt*ft/Mt.data.BYTES_PER_ELEMENT,(vt+1)*ft/Mt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,vt,Mt.width,Mt.height,1,Gt,te,Ot)}A.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Gt,te,Mt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,ne,Mt.width,Mt.height,Mt.depth,0,Gt,te,Mt.data);else if(A.isData3DTexture)le?(Be&&a.texStorage3D(o.TEXTURE_3D,zt,ne,Mt.width,Mt.height,Mt.depth),k&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Gt,te,Mt.data)):a.texImage3D(o.TEXTURE_3D,0,ne,Mt.width,Mt.height,Mt.depth,0,Gt,te,Mt.data);else if(A.isFramebufferTexture){if(Be)if(le)a.texStorage2D(o.TEXTURE_2D,zt,ne,Mt.width,Mt.height);else{let ft=Mt.width,vt=Mt.height;for(let Ot=0;Ot<zt;Ot++)a.texImage2D(o.TEXTURE_2D,Ot,ne,ft,vt,0,Gt,te,null),ft>>=1,vt>>=1}}else if(pe.length>0){if(le&&Be){const ft=jt(pe[0]);a.texStorage2D(o.TEXTURE_2D,zt,ne,ft.width,ft.height)}for(let ft=0,vt=pe.length;ft<vt;ft++)Ht=pe[ft],le?k&&a.texSubImage2D(o.TEXTURE_2D,ft,0,0,Gt,te,Ht):a.texImage2D(o.TEXTURE_2D,ft,ne,Gt,te,Ht);A.generateMipmaps=!1}else if(le){if(Be){const ft=jt(Mt);a.texStorage2D(o.TEXTURE_2D,zt,ne,ft.width,ft.height)}k&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Gt,te,Mt)}else a.texImage2D(o.TEXTURE_2D,0,ne,Gt,te,Mt);S(A)&&x(gt),Xt.__version=mt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function K(L,A,it){if(A.image.length!==6)return;const gt=me(L,A),St=A.source;a.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+it);const mt=s.get(St);if(St.version!==mt.__version||gt===!0){a.activeTexture(o.TEXTURE0+it);const Xt=we.getPrimaries(we.workingColorSpace),Lt=A.colorSpace===sr?null:we.getPrimaries(A.colorSpace),Yt=A.colorSpace===sr||Xt===Lt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);const $t=A.isCompressedTexture||A.image[0].isCompressedTexture,Mt=A.image[0]&&A.image[0].isDataTexture,Gt=[];for(let vt=0;vt<6;vt++)!$t&&!Mt?Gt[vt]=E(A.image[vt],!0,c.maxCubemapSize):Gt[vt]=Mt?A.image[vt].image:A.image[vt],Gt[vt]=ye(A,Gt[vt]);const te=Gt[0],ne=f.convert(A.format,A.colorSpace),Ht=f.convert(A.type),pe=P(A.internalFormat,ne,Ht,A.colorSpace),le=A.isVideoTexture!==!0,Be=mt.__version===void 0||gt===!0,k=St.dataReady;let zt=q(A,te);Kt(o.TEXTURE_CUBE_MAP,A);let ft;if($t){le&&Be&&a.texStorage2D(o.TEXTURE_CUBE_MAP,zt,pe,te.width,te.height);for(let vt=0;vt<6;vt++){ft=Gt[vt].mipmaps;for(let Ot=0;Ot<ft.length;Ot++){const Pt=ft[Ot];A.format!==Li?ne!==null?le?k&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,0,0,Pt.width,Pt.height,ne,Pt.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,pe,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?k&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,0,0,Pt.width,Pt.height,ne,Ht,Pt.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,pe,Pt.width,Pt.height,0,ne,Ht,Pt.data)}}}else{if(ft=A.mipmaps,le&&Be){ft.length>0&&zt++;const vt=jt(Gt[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,zt,pe,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Mt){le?k&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Gt[vt].width,Gt[vt].height,ne,Ht,Gt[vt].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pe,Gt[vt].width,Gt[vt].height,0,ne,Ht,Gt[vt].data);for(let Ot=0;Ot<ft.length;Ot++){const oe=ft[Ot].image[vt].image;le?k&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,0,0,oe.width,oe.height,ne,Ht,oe.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,pe,oe.width,oe.height,0,ne,Ht,oe.data)}}else{le?k&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ne,Ht,Gt[vt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pe,ne,Ht,Gt[vt]);for(let Ot=0;Ot<ft.length;Ot++){const Pt=ft[Ot];le?k&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,0,0,ne,Ht,Pt.image[vt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,pe,ne,Ht,Pt.image[vt])}}}S(A)&&x(o.TEXTURE_CUBE_MAP),mt.__version=St.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function _t(L,A,it,gt,St,mt){const Xt=f.convert(it.format,it.colorSpace),Lt=f.convert(it.type),Yt=P(it.internalFormat,Xt,Lt,it.colorSpace),$t=s.get(A),Mt=s.get(it);if(Mt.__renderTarget=A,!$t.__hasExternalTextures){const Gt=Math.max(1,A.width>>mt),te=Math.max(1,A.height>>mt);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?a.texImage3D(St,mt,Yt,Gt,te,A.depth,0,Xt,Lt,null):a.texImage2D(St,mt,Yt,Gt,te,0,Xt,Lt,null)}a.bindFramebuffer(o.FRAMEBUFFER,L),Qt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,St,Mt.__webglTexture,0,se(A)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,St,Mt.__webglTexture,mt),a.bindFramebuffer(o.FRAMEBUFFER,null)}function ht(L,A,it){if(o.bindRenderbuffer(o.RENDERBUFFER,L),A.depthBuffer){const gt=A.depthTexture,St=gt&&gt.isDepthTexture?gt.type:null,mt=U(A.stencilBuffer,St),Xt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=se(A);Qt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Lt,mt,A.width,A.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt,mt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,mt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Xt,o.RENDERBUFFER,L)}else{const gt=A.textures;for(let St=0;St<gt.length;St++){const mt=gt[St],Xt=f.convert(mt.format,mt.colorSpace),Lt=f.convert(mt.type),Yt=P(mt.internalFormat,Xt,Lt,mt.colorSpace),$t=se(A);it&&Qt(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,$t,Yt,A.width,A.height):Qt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,$t,Yt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Yt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Tt(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=s.get(A.depthTexture);gt.__renderTarget=A,(!gt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ut(A.depthTexture,0);const St=gt.__webglTexture,mt=se(A);if(A.depthTexture.format===ul)Qt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(A.depthTexture.format===fl)Qt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function Vt(L){const A=s.get(L),it=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const gt=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),gt){const St=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,gt.removeEventListener("dispose",St)};gt.addEventListener("dispose",St),A.__depthDisposeCallback=St}A.__boundDepthTexture=gt}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");const gt=L.texture.mipmaps;gt&&gt.length>0?Tt(A.__webglFramebuffer[0],L):Tt(A.__webglFramebuffer,L)}else if(it){A.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(a.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[gt]),A.__webglDepthbuffer[gt]===void 0)A.__webglDepthbuffer[gt]=o.createRenderbuffer(),ht(A.__webglDepthbuffer[gt],L,!1);else{const St=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=A.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,mt)}}else{const gt=L.texture.mipmaps;if(gt&&gt.length>0?a.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),ht(A.__webglDepthbuffer,L,!1);else{const St=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,mt)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Dt(L,A,it){const gt=s.get(L);A!==void 0&&_t(gt.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&Vt(L)}function Rt(L){const A=L.texture,it=s.get(L),gt=s.get(A);L.addEventListener("dispose",z);const St=L.textures,mt=L.isWebGLCubeRenderTarget===!0,Xt=St.length>1;if(Xt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=A.version,h.memory.textures++),mt){it.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(A.mipmaps&&A.mipmaps.length>0){it.__webglFramebuffer[Lt]=[];for(let Yt=0;Yt<A.mipmaps.length;Yt++)it.__webglFramebuffer[Lt][Yt]=o.createFramebuffer()}else it.__webglFramebuffer[Lt]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){it.__webglFramebuffer=[];for(let Lt=0;Lt<A.mipmaps.length;Lt++)it.__webglFramebuffer[Lt]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(Xt)for(let Lt=0,Yt=St.length;Lt<Yt;Lt++){const $t=s.get(St[Lt]);$t.__webglTexture===void 0&&($t.__webglTexture=o.createTexture(),h.memory.textures++)}if(L.samples>0&&Qt(L)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Lt=0;Lt<St.length;Lt++){const Yt=St[Lt];it.__webglColorRenderbuffer[Lt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[Lt]);const $t=f.convert(Yt.format,Yt.colorSpace),Mt=f.convert(Yt.type),Gt=P(Yt.internalFormat,$t,Mt,Yt.colorSpace,L.isXRRenderTarget===!0),te=se(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,te,Gt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,it.__webglColorRenderbuffer[Lt])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),ht(it.__webglDepthRenderbuffer,L,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(mt){a.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),Kt(o.TEXTURE_CUBE_MAP,A);for(let Lt=0;Lt<6;Lt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Yt=0;Yt<A.mipmaps.length;Yt++)_t(it.__webglFramebuffer[Lt][Yt],L,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Yt);else _t(it.__webglFramebuffer[Lt],L,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);S(A)&&x(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Xt){for(let Lt=0,Yt=St.length;Lt<Yt;Lt++){const $t=St[Lt],Mt=s.get($t);a.bindTexture(o.TEXTURE_2D,Mt.__webglTexture),Kt(o.TEXTURE_2D,$t),_t(it.__webglFramebuffer,L,$t,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,0),S($t)&&x(o.TEXTURE_2D)}a.unbindTexture()}else{let Lt=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Lt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Lt,gt.__webglTexture),Kt(Lt,A),A.mipmaps&&A.mipmaps.length>0)for(let Yt=0;Yt<A.mipmaps.length;Yt++)_t(it.__webglFramebuffer[Yt],L,A,o.COLOR_ATTACHMENT0,Lt,Yt);else _t(it.__webglFramebuffer,L,A,o.COLOR_ATTACHMENT0,Lt,0);S(A)&&x(Lt),a.unbindTexture()}L.depthBuffer&&Vt(L)}function It(L){const A=L.textures;for(let it=0,gt=A.length;it<gt;it++){const St=A[it];if(S(St)){const mt=B(L),Xt=s.get(St).__webglTexture;a.bindTexture(mt,Xt),x(mt),a.unbindTexture()}}}const re=[],G=[];function dn(L){if(L.samples>0){if(Qt(L)===!1){const A=L.textures,it=L.width,gt=L.height;let St=o.COLOR_BUFFER_BIT;const mt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Xt=s.get(L),Lt=A.length>1;if(Lt)for(let $t=0;$t<A.length;$t++)a.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer);const Yt=L.texture.mipmaps;Yt&&Yt.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let $t=0;$t<A.length;$t++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),Lt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[$t]);const Mt=s.get(A[$t]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Mt,0)}o.blitFramebuffer(0,0,it,gt,0,0,it,gt,St,o.NEAREST),p===!0&&(re.length=0,G.length=0,re.push(o.COLOR_ATTACHMENT0+$t),L.depthBuffer&&L.resolveDepthBuffer===!1&&(re.push(mt),G.push(mt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,G)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,re))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Lt)for(let $t=0;$t<A.length;$t++){a.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[$t]);const Mt=s.get(A[$t]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.TEXTURE_2D,Mt,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&p){const A=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function se(L){return Math.min(c.maxSamples,L.samples)}function Qt(L){const A=s.get(L);return L.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ct(L){const A=h.render.frame;v.get(L)!==A&&(v.set(L,A),L.update())}function ye(L,A){const it=L.colorSpace,gt=L.format,St=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||it!==no&&it!==sr&&(we.getTransfer(it)===Fe?(gt!==Li||St!==Ta)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),A}function jt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(_.width=L.naturalWidth||L.width,_.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(_.width=L.displayWidth,_.height=L.displayHeight):(_.width=L.width,_.height=L.height),_}this.allocateTextureUnit=tt,this.resetTextureUnits=st,this.setTexture2D=ut,this.setTexture2DArray=X,this.setTexture3D=rt,this.setTextureCube=Z,this.rebindTextures=Dt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Qt}function U2(o,n){function a(s,c=sr){let f;const h=we.getTransfer(c);if(s===Ta)return o.UNSIGNED_BYTE;if(s===Dp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Np)return o.UNSIGNED_SHORT_5_5_5_1;if(s===mx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===dx)return o.BYTE;if(s===px)return o.SHORT;if(s===ll)return o.UNSIGNED_SHORT;if(s===wp)return o.INT;if(s===Yr)return o.UNSIGNED_INT;if(s===Sa)return o.FLOAT;if(s===hl)return o.HALF_FLOAT;if(s===gx)return o.ALPHA;if(s===_x)return o.RGB;if(s===Li)return o.RGBA;if(s===ul)return o.DEPTH_COMPONENT;if(s===fl)return o.DEPTH_STENCIL;if(s===vx)return o.RED;if(s===Up)return o.RED_INTEGER;if(s===xx)return o.RG;if(s===Lp)return o.RG_INTEGER;if(s===Op)return o.RGBA_INTEGER;if(s===hu||s===du||s===pu||s===mu)if(h===Fe)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===hu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===du)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===pu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===mu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===hu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===du)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===pu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===mu)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===$d||s===tp||s===ep||s===np)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===$d)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===tp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===ep)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===np)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===ip||s===ap||s===rp)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===ip||s===ap)return h===Fe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===rp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===sp||s===op||s===lp||s===cp||s===up||s===fp||s===hp||s===dp||s===pp||s===mp||s===gp||s===_p||s===vp||s===xp)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===sp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===op)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===lp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===cp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===up)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===fp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===hp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===dp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===pp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===mp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===gp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===_p)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===vp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===xp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===gu||s===yp||s===Sp)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===gu)return h===Fe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===yp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Sp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===yx||s===Mp||s===Ep||s===Tp)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===gu)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Mp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ep)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Tp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===cl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const L2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class z2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a,s){if(this.texture===null){const c=new Qn,f=n.properties.get(c);f.__webglTexture=a.texture,(a.depthNear!==s.depthNear||a.depthFar!==s.depthFar)&&(this.depthNear=a.depthNear,this.depthFar=a.depthFar),this.texture=c}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new ur({vertexShader:L2,fragmentShader:O2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new ci(new Ru(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class P2 extends ao{constructor(n,a){super();const s=this;let c=null,f=1,h=null,d="local-floor",p=1,_=null,v=null,m=null,y=null,M=null,b=null;const E=new z2,S=a.getContextAttributes();let x=null,B=null;const P=[],U=[],q=new Le;let I=null;const z=new Mi;z.viewport=new an;const V=new Mi;V.viewport=new an;const N=[z,V],C=new e1;let F=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let K=P[D];return K===void 0&&(K=new Dd,P[D]=K),K.getTargetRaySpace()},this.getControllerGrip=function(D){let K=P[D];return K===void 0&&(K=new Dd,P[D]=K),K.getGripSpace()},this.getHand=function(D){let K=P[D];return K===void 0&&(K=new Dd,P[D]=K),K.getHandSpace()};function tt(D){const K=U.indexOf(D.inputSource);if(K===-1)return;const _t=P[K];_t!==void 0&&(_t.update(D.inputSource,D.frame,_||h),_t.dispatchEvent({type:D.type,data:D.inputSource}))}function ct(){c.removeEventListener("select",tt),c.removeEventListener("selectstart",tt),c.removeEventListener("selectend",tt),c.removeEventListener("squeeze",tt),c.removeEventListener("squeezestart",tt),c.removeEventListener("squeezeend",tt),c.removeEventListener("end",ct),c.removeEventListener("inputsourceschange",ut);for(let D=0;D<P.length;D++){const K=U[D];K!==null&&(U[D]=null,P[D].disconnect(K))}F=null,st=null,E.reset(),n.setRenderTarget(x),M=null,y=null,m=null,c=null,B=null,me.stop(),s.isPresenting=!1,n.setPixelRatio(I),n.setSize(q.width,q.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){f=D,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){d=D,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||h},this.setReferenceSpace=function(D){_=D},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return m},this.getFrame=function(){return b},this.getSession=function(){return c},this.setSession=async function(D){if(c=D,c!==null){if(x=n.getRenderTarget(),c.addEventListener("select",tt),c.addEventListener("selectstart",tt),c.addEventListener("selectend",tt),c.addEventListener("squeeze",tt),c.addEventListener("squeezestart",tt),c.addEventListener("squeezeend",tt),c.addEventListener("end",ct),c.addEventListener("inputsourceschange",ut),S.xrCompatible!==!0&&await a.makeXRCompatible(),I=n.getPixelRatio(),n.getSize(q),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,ht=null,Tt=null;S.depth&&(Tt=S.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,_t=S.stencil?fl:ul,ht=S.stencil?cl:Yr);const Vt={colorFormat:a.RGBA8,depthFormat:Tt,scaleFactor:f};m=new XRWebGLBinding(c,a),y=m.createProjectionLayer(Vt),c.updateRenderState({layers:[y]}),n.setPixelRatio(1),n.setSize(y.textureWidth,y.textureHeight,!1),B=new Wr(y.textureWidth,y.textureHeight,{format:Li,type:Ta,depthTexture:new Ox(y.textureWidth,y.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:S.stencil,colorSpace:n.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const _t={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(c,a,_t),c.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),B=new Wr(M.framebufferWidth,M.framebufferHeight,{format:Li,type:Ta,colorSpace:n.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(p),_=null,h=await c.requestReferenceSpace(d),me.setContext(c),me.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function ut(D){for(let K=0;K<D.removed.length;K++){const _t=D.removed[K],ht=U.indexOf(_t);ht>=0&&(U[ht]=null,P[ht].disconnect(_t))}for(let K=0;K<D.added.length;K++){const _t=D.added[K];let ht=U.indexOf(_t);if(ht===-1){for(let Vt=0;Vt<P.length;Vt++)if(Vt>=U.length){U.push(_t),ht=Vt;break}else if(U[Vt]===null){U[Vt]=_t,ht=Vt;break}if(ht===-1)break}const Tt=P[ht];Tt&&Tt.connect(_t)}}const X=new nt,rt=new nt;function Z(D,K,_t){X.setFromMatrixPosition(K.matrixWorld),rt.setFromMatrixPosition(_t.matrixWorld);const ht=X.distanceTo(rt),Tt=K.projectionMatrix.elements,Vt=_t.projectionMatrix.elements,Dt=Tt[14]/(Tt[10]-1),Rt=Tt[14]/(Tt[10]+1),It=(Tt[9]+1)/Tt[5],re=(Tt[9]-1)/Tt[5],G=(Tt[8]-1)/Tt[0],dn=(Vt[8]+1)/Vt[0],se=Dt*G,Qt=Dt*dn,Ct=ht/(-G+dn),ye=Ct*-G;if(K.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(ye),D.translateZ(Ct),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),Tt[10]===-1)D.projectionMatrix.copy(K.projectionMatrix),D.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const jt=Dt+Ct,L=Rt+Ct,A=se-ye,it=Qt+(ht-ye),gt=It*Rt/L*jt,St=re*Rt/L*jt;D.projectionMatrix.makePerspective(A,it,gt,St,jt,L),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function xt(D,K){K===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(K.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(c===null)return;let K=D.near,_t=D.far;E.texture!==null&&(E.depthNear>0&&(K=E.depthNear),E.depthFar>0&&(_t=E.depthFar)),C.near=V.near=z.near=K,C.far=V.far=z.far=_t,(F!==C.near||st!==C.far)&&(c.updateRenderState({depthNear:C.near,depthFar:C.far}),F=C.near,st=C.far),z.layers.mask=D.layers.mask|2,V.layers.mask=D.layers.mask|4,C.layers.mask=z.layers.mask|V.layers.mask;const ht=D.parent,Tt=C.cameras;xt(C,ht);for(let Vt=0;Vt<Tt.length;Vt++)xt(Tt[Vt],ht);Tt.length===2?Z(C,z,V):C.projectionMatrix.copy(z.projectionMatrix),yt(D,C,ht)};function yt(D,K,_t){_t===null?D.matrix.copy(K.matrixWorld):(D.matrix.copy(_t.matrixWorld),D.matrix.invert(),D.matrix.multiply(K.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(K.projectionMatrix),D.projectionMatrixInverse.copy(K.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=bp*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(y===null&&M===null))return p},this.setFoveation=function(D){p=D,y!==null&&(y.fixedFoveation=D),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=D)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(C)};let Bt=null;function Kt(D,K){if(v=K.getViewerPose(_||h),b=K,v!==null){const _t=v.views;M!==null&&(n.setRenderTargetFramebuffer(B,M.framebuffer),n.setRenderTarget(B));let ht=!1;_t.length!==C.cameras.length&&(C.cameras.length=0,ht=!0);for(let Dt=0;Dt<_t.length;Dt++){const Rt=_t[Dt];let It=null;if(M!==null)It=M.getViewport(Rt);else{const G=m.getViewSubImage(y,Rt);It=G.viewport,Dt===0&&(n.setRenderTargetTextures(B,G.colorTexture,G.depthStencilTexture),n.setRenderTarget(B))}let re=N[Dt];re===void 0&&(re=new Mi,re.layers.enable(Dt),re.viewport=new an,N[Dt]=re),re.matrix.fromArray(Rt.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Rt.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(It.x,It.y,It.width,It.height),Dt===0&&(C.matrix.copy(re.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ht===!0&&C.cameras.push(re)}const Tt=c.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&m){const Dt=m.getDepthInformation(_t[0]);Dt&&Dt.isValid&&Dt.texture&&E.init(n,Dt,c.renderState)}}for(let _t=0;_t<P.length;_t++){const ht=U[_t],Tt=P[_t];ht!==null&&Tt!==void 0&&Tt.update(ht,K,_||h)}Bt&&Bt(D,K),K.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:K}),b=null}const me=new zx;me.setAnimationLoop(Kt),this.setAnimationLoop=function(D){Bt=D},this.dispose=function(){}}}const Hr=new ba,B2=new en;function I2(o,n){function a(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function s(S,x){x.color.getRGB(S.fogColor.value,wx(o)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function c(S,x,B,P,U){x.isMeshBasicMaterial||x.isMeshLambertMaterial?f(S,x):x.isMeshToonMaterial?(f(S,x),m(S,x)):x.isMeshPhongMaterial?(f(S,x),v(S,x)):x.isMeshStandardMaterial?(f(S,x),y(S,x),x.isMeshPhysicalMaterial&&M(S,x,U)):x.isMeshMatcapMaterial?(f(S,x),b(S,x)):x.isMeshDepthMaterial?f(S,x):x.isMeshDistanceMaterial?(f(S,x),E(S,x)):x.isMeshNormalMaterial?f(S,x):x.isLineBasicMaterial?(h(S,x),x.isLineDashedMaterial&&d(S,x)):x.isPointsMaterial?p(S,x,B,P):x.isSpriteMaterial?_(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function f(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,a(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,a(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,a(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===Kn&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,a(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===Kn&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,a(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,a(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,a(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const B=n.get(x),P=B.envMap,U=B.envMapRotation;P&&(S.envMap.value=P,Hr.copy(U),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),S.envMapRotation.value.setFromMatrix4(B2.makeRotationFromEuler(Hr)),S.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,a(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,a(x.aoMap,S.aoMapTransform))}function h(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,a(x.map,S.mapTransform))}function d(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function p(S,x,B,P){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*B,S.scale.value=P*.5,x.map&&(S.map.value=x.map,a(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,a(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function _(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,a(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,a(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function v(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function m(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function y(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,a(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,a(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function M(S,x,B){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,a(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,a(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,a(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,a(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,a(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Kn&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,a(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,a(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=B.texture,S.transmissionSamplerSize.value.set(B.width,B.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,a(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,a(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,a(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,a(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,a(x.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,x){x.matcap&&(S.matcap.value=x.matcap)}function E(S,x){const B=n.get(x).light;S.referencePosition.value.setFromMatrixPosition(B.matrixWorld),S.nearDistance.value=B.shadow.camera.near,S.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:c}}function F2(o,n,a,s){let c={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(B,P){const U=P.program;s.uniformBlockBinding(B,U)}function _(B,P){let U=c[B.id];U===void 0&&(b(B),U=v(B),c[B.id]=U,B.addEventListener("dispose",S));const q=P.program;s.updateUBOMapping(B,q);const I=n.render.frame;f[B.id]!==I&&(y(B),f[B.id]=I)}function v(B){const P=m();B.__bindingPointIndex=P;const U=o.createBuffer(),q=B.__size,I=B.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,q,I),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,U),U}function m(){for(let B=0;B<d;B++)if(h.indexOf(B)===-1)return h.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(B){const P=c[B.id],U=B.uniforms,q=B.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let I=0,z=U.length;I<z;I++){const V=Array.isArray(U[I])?U[I]:[U[I]];for(let N=0,C=V.length;N<C;N++){const F=V[N];if(M(F,I,N,q)===!0){const st=F.__offset,tt=Array.isArray(F.value)?F.value:[F.value];let ct=0;for(let ut=0;ut<tt.length;ut++){const X=tt[ut],rt=E(X);typeof X=="number"||typeof X=="boolean"?(F.__data[0]=X,o.bufferSubData(o.UNIFORM_BUFFER,st+ct,F.__data)):X.isMatrix3?(F.__data[0]=X.elements[0],F.__data[1]=X.elements[1],F.__data[2]=X.elements[2],F.__data[3]=0,F.__data[4]=X.elements[3],F.__data[5]=X.elements[4],F.__data[6]=X.elements[5],F.__data[7]=0,F.__data[8]=X.elements[6],F.__data[9]=X.elements[7],F.__data[10]=X.elements[8],F.__data[11]=0):(X.toArray(F.__data,ct),ct+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,st,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(B,P,U,q){const I=B.value,z=P+"_"+U;if(q[z]===void 0)return typeof I=="number"||typeof I=="boolean"?q[z]=I:q[z]=I.clone(),!0;{const V=q[z];if(typeof I=="number"||typeof I=="boolean"){if(V!==I)return q[z]=I,!0}else if(V.equals(I)===!1)return V.copy(I),!0}return!1}function b(B){const P=B.uniforms;let U=0;const q=16;for(let z=0,V=P.length;z<V;z++){const N=Array.isArray(P[z])?P[z]:[P[z]];for(let C=0,F=N.length;C<F;C++){const st=N[C],tt=Array.isArray(st.value)?st.value:[st.value];for(let ct=0,ut=tt.length;ct<ut;ct++){const X=tt[ct],rt=E(X),Z=U%q,xt=Z%rt.boundary,yt=Z+xt;U+=xt,yt!==0&&q-yt<rt.storage&&(U+=q-yt),st.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),st.__offset=U,U+=rt.storage}}}const I=U%q;return I>0&&(U+=q-I),B.__size=U,B.__cache={},this}function E(B){const P={boundary:0,storage:0};return typeof B=="number"||typeof B=="boolean"?(P.boundary=4,P.storage=4):B.isVector2?(P.boundary=8,P.storage=8):B.isVector3||B.isColor?(P.boundary=16,P.storage=12):B.isVector4?(P.boundary=16,P.storage=16):B.isMatrix3?(P.boundary=48,P.storage=48):B.isMatrix4?(P.boundary=64,P.storage=64):B.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B),P}function S(B){const P=B.target;P.removeEventListener("dispose",S);const U=h.indexOf(P.__bindingPointIndex);h.splice(U,1),o.deleteBuffer(c[P.id]),delete c[P.id],delete f[P.id]}function x(){for(const B in c)o.deleteBuffer(c[B]);h=[],c={},f={}}return{bind:p,update:_,dispose:x}}class H2{constructor(n={}){const{canvas:a=mT(),context:s=null,depth:c=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:_=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:y=!1}=n;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const b=new Uint32Array(4),E=new Int32Array(4);let S=null,x=null;const B=[],P=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=lr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let q=!1;this._outputColorSpace=Si;let I=0,z=0,V=null,N=-1,C=null;const F=new an,st=new an;let tt=null;const ct=new De(0);let ut=0,X=a.width,rt=a.height,Z=1,xt=null,yt=null;const Bt=new an(0,0,X,rt),Kt=new an(0,0,X,rt);let me=!1;const D=new Ux;let K=!1,_t=!1;const ht=new en,Tt=new en,Vt=new nt,Dt=new an,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let It=!1;function re(){return V===null?Z:1}let G=s;function dn(R,Q){return a.getContext(R,Q)}try{const R={alpha:!0,depth:c,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:_,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${Cp}`),a.addEventListener("webglcontextlost",vt,!1),a.addEventListener("webglcontextrestored",Ot,!1),a.addEventListener("webglcontextcreationerror",Pt,!1),G===null){const Q="webgl2";if(G=dn(Q,R),G===null)throw dn(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let se,Qt,Ct,ye,jt,L,A,it,gt,St,mt,Xt,Lt,Yt,$t,Mt,Gt,te,ne,Ht,pe,le,Be,k;function zt(){se=new KA(G),se.init(),le=new U2(G,se),Qt=new kA(G,se,n,le),Ct=new D2(G,se),Qt.reverseDepthBuffer&&y&&Ct.buffers.depth.setReversed(!0),ye=new $A(G),jt=new _2,L=new N2(G,se,Ct,jt,Qt,le,ye),A=new jA(U),it=new ZA(U),gt=new r1(G),Be=new GA(G,gt),St=new QA(G,gt,ye,Be),mt=new eR(G,St,gt,ye),ne=new tR(G,Qt,L),Mt=new XA(jt),Xt=new g2(U,A,it,se,Qt,Be,Mt),Lt=new I2(U,jt),Yt=new x2,$t=new b2(se),te=new HA(U,A,it,Ct,mt,M,p),Gt=new C2(U,mt,Qt),k=new F2(G,ye,Qt,Ct),Ht=new VA(G,se,ye),pe=new JA(G,se,ye),ye.programs=Xt.programs,U.capabilities=Qt,U.extensions=se,U.properties=jt,U.renderLists=Yt,U.shadowMap=Gt,U.state=Ct,U.info=ye}zt();const ft=new P2(U,G);this.xr=ft,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const R=se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(R){R!==void 0&&(Z=R,this.setSize(X,rt,!1))},this.getSize=function(R){return R.set(X,rt)},this.setSize=function(R,Q,ot=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=R,rt=Q,a.width=Math.floor(R*Z),a.height=Math.floor(Q*Z),ot===!0&&(a.style.width=R+"px",a.style.height=Q+"px"),this.setViewport(0,0,R,Q)},this.getDrawingBufferSize=function(R){return R.set(X*Z,rt*Z).floor()},this.setDrawingBufferSize=function(R,Q,ot){X=R,rt=Q,Z=ot,a.width=Math.floor(R*ot),a.height=Math.floor(Q*ot),this.setViewport(0,0,R,Q)},this.getCurrentViewport=function(R){return R.copy(F)},this.getViewport=function(R){return R.copy(Bt)},this.setViewport=function(R,Q,ot,lt){R.isVector4?Bt.set(R.x,R.y,R.z,R.w):Bt.set(R,Q,ot,lt),Ct.viewport(F.copy(Bt).multiplyScalar(Z).round())},this.getScissor=function(R){return R.copy(Kt)},this.setScissor=function(R,Q,ot,lt){R.isVector4?Kt.set(R.x,R.y,R.z,R.w):Kt.set(R,Q,ot,lt),Ct.scissor(st.copy(Kt).multiplyScalar(Z).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(R){Ct.setScissorTest(me=R)},this.setOpaqueSort=function(R){xt=R},this.setTransparentSort=function(R){yt=R},this.getClearColor=function(R){return R.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(R=!0,Q=!0,ot=!0){let lt=0;if(R){let J=!1;if(V!==null){const Et=V.texture.format;J=Et===Op||Et===Lp||Et===Up}if(J){const Et=V.texture.type,At=Et===Ta||Et===Yr||Et===ll||Et===cl||Et===Dp||Et===Np,bt=te.getClearColor(),Nt=te.getClearAlpha(),Jt=bt.r,ie=bt.g,Zt=bt.b;At?(b[0]=Jt,b[1]=ie,b[2]=Zt,b[3]=Nt,G.clearBufferuiv(G.COLOR,0,b)):(E[0]=Jt,E[1]=ie,E[2]=Zt,E[3]=Nt,G.clearBufferiv(G.COLOR,0,E))}else lt|=G.COLOR_BUFFER_BIT}Q&&(lt|=G.DEPTH_BUFFER_BIT),ot&&(lt|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",vt,!1),a.removeEventListener("webglcontextrestored",Ot,!1),a.removeEventListener("webglcontextcreationerror",Pt,!1),te.dispose(),Yt.dispose(),$t.dispose(),jt.dispose(),A.dispose(),it.dispose(),mt.dispose(),Be.dispose(),k.dispose(),Xt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",On),ft.removeEventListener("sessionend",vl),Qi.stop()};function vt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),q=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),q=!1;const R=ye.autoReset,Q=Gt.enabled,ot=Gt.autoUpdate,lt=Gt.needsUpdate,J=Gt.type;zt(),ye.autoReset=R,Gt.enabled=Q,Gt.autoUpdate=ot,Gt.needsUpdate=lt,Gt.type=J}function Pt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){const Q=R.target;Q.removeEventListener("dispose",oe),We(Q)}function We(R){vn(R),jt.remove(R)}function vn(R){const Q=jt.get(R).programs;Q!==void 0&&(Q.forEach(function(ot){Xt.releaseProgram(ot)}),R.isShaderMaterial&&Xt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Q,ot,lt,J,Et){Q===null&&(Q=Rt);const At=J.isMesh&&J.matrixWorld.determinant()<0,bt=wu(R,Q,ot,lt,J);Ct.setMaterial(lt,At);let Nt=ot.index,Jt=1;if(lt.wireframe===!0){if(Nt=St.getWireframeAttribute(ot),Nt===void 0)return;Jt=2}const ie=ot.drawRange,Zt=ot.attributes.position;let be=ie.start*Jt,Re=(ie.start+ie.count)*Jt;Et!==null&&(be=Math.max(be,Et.start*Jt),Re=Math.min(Re,(Et.start+Et.count)*Jt)),Nt!==null?(be=Math.max(be,0),Re=Math.min(Re,Nt.count)):Zt!=null&&(be=Math.max(be,0),Re=Math.min(Re,Zt.count));const ke=Re-be;if(ke<0||ke===1/0)return;Be.setup(J,lt,bt,ot,Nt);let He,ge=Ht;if(Nt!==null&&(He=gt.get(Nt),ge=pe,ge.setIndex(He)),J.isMesh)lt.wireframe===!0?(Ct.setLineWidth(lt.wireframeLinewidth*re()),ge.setMode(G.LINES)):ge.setMode(G.TRIANGLES);else if(J.isLine){let qt=lt.linewidth;qt===void 0&&(qt=1),Ct.setLineWidth(qt*re()),J.isLineSegments?ge.setMode(G.LINES):J.isLineLoop?ge.setMode(G.LINE_LOOP):ge.setMode(G.LINE_STRIP)}else J.isPoints?ge.setMode(G.POINTS):J.isSprite&&ge.setMode(G.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)_u("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))ge.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const qt=J._multiDrawStarts,Ze=J._multiDrawCounts,Se=J._multiDrawCount,yn=Nt?gt.get(Nt).bytesPerElement:1,Ye=jt.get(lt).currentProgram.getUniforms();for(let zn=0;zn<Se;zn++)Ye.setValue(G,"_gl_DrawID",zn),ge.render(qt[zn]/yn,Ze[zn])}else if(J.isInstancedMesh)ge.renderInstances(be,ke,J.count);else if(ot.isInstancedBufferGeometry){const qt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Ze=Math.min(ot.instanceCount,qt);ge.renderInstances(be,ke,Ze)}else ge.render(be,ke)};function Te(R,Q,ot){R.transparent===!0&&R.side===Wi&&R.forceSinglePass===!1?(R.side=Kn,R.needsUpdate=!0,$i(R,Q,ot),R.side=cr,R.needsUpdate=!0,$i(R,Q,ot),R.side=Wi):$i(R,Q,ot)}this.compile=function(R,Q,ot=null){ot===null&&(ot=R),x=$t.get(ot),x.init(Q),P.push(x),ot.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),R!==ot&&R.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),x.setupLights();const lt=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Et=J.material;if(Et)if(Array.isArray(Et))for(let At=0;At<Et.length;At++){const bt=Et[At];Te(bt,ot,J),lt.add(bt)}else Te(Et,ot,J),lt.add(Et)}),x=P.pop(),lt},this.compileAsync=function(R,Q,ot=null){const lt=this.compile(R,Q,ot);return new Promise(J=>{function Et(){if(lt.forEach(function(At){jt.get(At).currentProgram.isReady()&&lt.delete(At)}),lt.size===0){J(R);return}setTimeout(Et,10)}se.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let qe=null;function xn(R){qe&&qe(R)}function On(){Qi.stop()}function vl(){Qi.start()}const Qi=new zx;Qi.setAnimationLoop(xn),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(R){qe=R,ft.setAnimationLoop(R),R===null?Qi.stop():Qi.start()},ft.addEventListener("sessionstart",On),ft.addEventListener("sessionend",vl),this.render=function(R,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(Q),Q=ft.getCamera()),R.isScene===!0&&R.onBeforeRender(U,R,Q,V),x=$t.get(R,P.length),x.init(Q),P.push(x),Tt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),D.setFromProjectionMatrix(Tt),_t=this.localClippingEnabled,K=Mt.init(this.clippingPlanes,_t),S=Yt.get(R,B.length),S.init(),B.push(S),ft.enabled===!0&&ft.isPresenting===!0){const Et=U.xr.getDepthSensingMesh();Et!==null&&so(Et,Q,-1/0,U.sortObjects)}so(R,Q,0,U.sortObjects),S.finish(),U.sortObjects===!0&&S.sort(xt,yt),It=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,It&&te.addToRenderList(S,R),this.info.render.frame++,K===!0&&Mt.beginShadows();const ot=x.state.shadowsArray;Gt.render(ot,R,Q),K===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=S.opaque,J=S.transmissive;if(x.setupLights(),Q.isArrayCamera){const Et=Q.cameras;if(J.length>0)for(let At=0,bt=Et.length;At<bt;At++){const Nt=Et[At];hr(lt,J,R,Nt)}It&&te.render(R);for(let At=0,bt=Et.length;At<bt;At++){const Nt=Et[At];fr(S,R,Nt,Nt.viewport)}}else J.length>0&&hr(lt,J,R,Q),It&&te.render(R),fr(S,R,Q);V!==null&&z===0&&(L.updateMultisampleRenderTarget(V),L.updateRenderTargetMipmap(V)),R.isScene===!0&&R.onAfterRender(U,R,Q),Be.resetDefaultState(),N=-1,C=null,P.pop(),P.length>0?(x=P[P.length-1],K===!0&&Mt.setGlobalState(U.clippingPlanes,x.state.camera)):x=null,B.pop(),B.length>0?S=B[B.length-1]:S=null};function so(R,Q,ot,lt){if(R.visible===!1)return;if(R.layers.test(Q.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Q);else if(R.isLight)x.pushLight(R),R.castShadow&&x.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||D.intersectsSprite(R)){lt&&Dt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Tt);const At=mt.update(R),bt=R.material;bt.visible&&S.push(R,At,bt,ot,Dt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||D.intersectsObject(R))){const At=mt.update(R),bt=R.material;if(lt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Dt.copy(At.boundingSphere.center)),Dt.applyMatrix4(R.matrixWorld).applyMatrix4(Tt)),Array.isArray(bt)){const Nt=At.groups;for(let Jt=0,ie=Nt.length;Jt<ie;Jt++){const Zt=Nt[Jt],be=bt[Zt.materialIndex];be&&be.visible&&S.push(R,At,be,ot,Dt.z,Zt)}}else bt.visible&&S.push(R,At,bt,ot,Dt.z,null)}}const Et=R.children;for(let At=0,bt=Et.length;At<bt;At++)so(Et[At],Q,ot,lt)}function fr(R,Q,ot,lt){const J=R.opaque,Et=R.transmissive,At=R.transparent;x.setupLightsView(ot),K===!0&&Mt.setGlobalState(U.clippingPlanes,ot),lt&&Ct.viewport(F.copy(lt)),J.length>0&&Ji(J,Q,ot),Et.length>0&&Ji(Et,Q,ot),At.length>0&&Ji(At,Q,ot),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function hr(R,Q,ot,lt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[lt.id]===void 0&&(x.state.transmissionRenderTarget[lt.id]=new Wr(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?hl:Ta,minFilter:qr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));const Et=x.state.transmissionRenderTarget[lt.id],At=lt.viewport||F;Et.setSize(At.z*U.transmissionResolutionScale,At.w*U.transmissionResolutionScale);const bt=U.getRenderTarget();U.setRenderTarget(Et),U.getClearColor(ct),ut=U.getClearAlpha(),ut<1&&U.setClearColor(16777215,.5),U.clear(),It&&te.render(ot);const Nt=U.toneMapping;U.toneMapping=lr;const Jt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),x.setupLightsView(lt),K===!0&&Mt.setGlobalState(U.clippingPlanes,lt),Ji(R,ot,lt),L.updateMultisampleRenderTarget(Et),L.updateRenderTargetMipmap(Et),se.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Zt=0,be=Q.length;Zt<be;Zt++){const Re=Q[Zt],ke=Re.object,He=Re.geometry,ge=Re.material,qt=Re.group;if(ge.side===Wi&&ke.layers.test(lt.layers)){const Ze=ge.side;ge.side=Kn,ge.needsUpdate=!0,zi(ke,ot,lt,He,ge,qt),ge.side=Ze,ge.needsUpdate=!0,ie=!0}}ie===!0&&(L.updateMultisampleRenderTarget(Et),L.updateRenderTargetMipmap(Et))}U.setRenderTarget(bt),U.setClearColor(ct,ut),Jt!==void 0&&(lt.viewport=Jt),U.toneMapping=Nt}function Ji(R,Q,ot){const lt=Q.isScene===!0?Q.overrideMaterial:null;for(let J=0,Et=R.length;J<Et;J++){const At=R[J],bt=At.object,Nt=At.geometry,Jt=At.group;let ie=At.material;ie.allowOverride===!0&&lt!==null&&(ie=lt),bt.layers.test(ot.layers)&&zi(bt,Q,ot,Nt,ie,Jt)}}function zi(R,Q,ot,lt,J,Et){R.onBeforeRender(U,Q,ot,lt,J,Et),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(U,Q,ot,lt,R,Et),J.transparent===!0&&J.side===Wi&&J.forceSinglePass===!1?(J.side=Kn,J.needsUpdate=!0,U.renderBufferDirect(ot,Q,lt,J,R,Et),J.side=cr,J.needsUpdate=!0,U.renderBufferDirect(ot,Q,lt,J,R,Et),J.side=Wi):U.renderBufferDirect(ot,Q,lt,J,R,Et),R.onAfterRender(U,Q,ot,lt,J,Et)}function $i(R,Q,ot){Q.isScene!==!0&&(Q=Rt);const lt=jt.get(R),J=x.state.lights,Et=x.state.shadowsArray,At=J.state.version,bt=Xt.getParameters(R,J.state,Et,Q,ot),Nt=Xt.getProgramCacheKey(bt);let Jt=lt.programs;lt.environment=R.isMeshStandardMaterial?Q.environment:null,lt.fog=Q.fog,lt.envMap=(R.isMeshStandardMaterial?it:A).get(R.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&R.envMap===null?Q.environmentRotation:R.envMapRotation,Jt===void 0&&(R.addEventListener("dispose",oe),Jt=new Map,lt.programs=Jt);let ie=Jt.get(Nt);if(ie!==void 0){if(lt.currentProgram===ie&&lt.lightsStateVersion===At)return oo(R,bt),ie}else bt.uniforms=Xt.getUniforms(R),R.onBeforeCompile(bt,U),ie=Xt.acquireProgram(bt,Nt),Jt.set(Nt,ie),lt.uniforms=bt.uniforms;const Zt=lt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Zt.clippingPlanes=Mt.uniform),oo(R,bt),lt.needsLights=lo(R),lt.lightsStateVersion=At,lt.needsLights&&(Zt.ambientLightColor.value=J.state.ambient,Zt.lightProbe.value=J.state.probe,Zt.directionalLights.value=J.state.directional,Zt.directionalLightShadows.value=J.state.directionalShadow,Zt.spotLights.value=J.state.spot,Zt.spotLightShadows.value=J.state.spotShadow,Zt.rectAreaLights.value=J.state.rectArea,Zt.ltc_1.value=J.state.rectAreaLTC1,Zt.ltc_2.value=J.state.rectAreaLTC2,Zt.pointLights.value=J.state.point,Zt.pointLightShadows.value=J.state.pointShadow,Zt.hemisphereLights.value=J.state.hemi,Zt.directionalShadowMap.value=J.state.directionalShadowMap,Zt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Zt.spotShadowMap.value=J.state.spotShadowMap,Zt.spotLightMatrix.value=J.state.spotLightMatrix,Zt.spotLightMap.value=J.state.spotLightMap,Zt.pointShadowMap.value=J.state.pointShadowMap,Zt.pointShadowMatrix.value=J.state.pointShadowMatrix),lt.currentProgram=ie,lt.uniformsList=null,ie}function Aa(R){if(R.uniformsList===null){const Q=R.currentProgram.getUniforms();R.uniformsList=vu.seqWithValue(Q.seq,R.uniforms)}return R.uniformsList}function oo(R,Q){const ot=jt.get(R);ot.outputColorSpace=Q.outputColorSpace,ot.batching=Q.batching,ot.batchingColor=Q.batchingColor,ot.instancing=Q.instancing,ot.instancingColor=Q.instancingColor,ot.instancingMorph=Q.instancingMorph,ot.skinning=Q.skinning,ot.morphTargets=Q.morphTargets,ot.morphNormals=Q.morphNormals,ot.morphColors=Q.morphColors,ot.morphTargetsCount=Q.morphTargetsCount,ot.numClippingPlanes=Q.numClippingPlanes,ot.numIntersection=Q.numClipIntersection,ot.vertexAlphas=Q.vertexAlphas,ot.vertexTangents=Q.vertexTangents,ot.toneMapping=Q.toneMapping}function wu(R,Q,ot,lt,J){Q.isScene!==!0&&(Q=Rt),L.resetTextureUnits();const Et=Q.fog,At=lt.isMeshStandardMaterial?Q.environment:null,bt=V===null?U.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:no,Nt=(lt.isMeshStandardMaterial?it:A).get(lt.envMap||At),Jt=lt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ie=!!ot.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Zt=!!ot.morphAttributes.position,be=!!ot.morphAttributes.normal,Re=!!ot.morphAttributes.color;let ke=lr;lt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ke=U.toneMapping);const He=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,ge=He!==void 0?He.length:0,qt=jt.get(lt),Ze=x.state.lights;if(K===!0&&(_t===!0||R!==C)){const bn=R===C&&lt.id===N;Mt.setState(lt,R,bn)}let Se=!1;lt.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Ze.state.version||qt.outputColorSpace!==bt||J.isBatchedMesh&&qt.batching===!1||!J.isBatchedMesh&&qt.batching===!0||J.isBatchedMesh&&qt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&qt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&qt.instancing===!1||!J.isInstancedMesh&&qt.instancing===!0||J.isSkinnedMesh&&qt.skinning===!1||!J.isSkinnedMesh&&qt.skinning===!0||J.isInstancedMesh&&qt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&qt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&qt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&qt.instancingMorph===!1&&J.morphTexture!==null||qt.envMap!==Nt||lt.fog===!0&&qt.fog!==Et||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==Mt.numPlanes||qt.numIntersection!==Mt.numIntersection)||qt.vertexAlphas!==Jt||qt.vertexTangents!==ie||qt.morphTargets!==Zt||qt.morphNormals!==be||qt.morphColors!==Re||qt.toneMapping!==ke||qt.morphTargetsCount!==ge)&&(Se=!0):(Se=!0,qt.__version=lt.version);let yn=qt.currentProgram;Se===!0&&(yn=$i(lt,Q,J));let Ye=!1,zn=!1,Ra=!1;const Ge=yn.getUniforms(),sn=qt.uniforms;if(Ct.useProgram(yn.program)&&(Ye=!0,zn=!0,Ra=!0),lt.id!==N&&(N=lt.id,zn=!0),Ye||C!==R){Ct.buffers.depth.getReversed()?(ht.copy(R.projectionMatrix),_T(ht),vT(ht),Ge.setValue(G,"projectionMatrix",ht)):Ge.setValue(G,"projectionMatrix",R.projectionMatrix),Ge.setValue(G,"viewMatrix",R.matrixWorldInverse);const An=Ge.map.cameraPosition;An!==void 0&&An.setValue(G,Vt.setFromMatrixPosition(R.matrixWorld)),Qt.logarithmicDepthBuffer&&Ge.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Ge.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,zn=!0,Ra=!0)}if(J.isSkinnedMesh){Ge.setOptional(G,J,"bindMatrix"),Ge.setOptional(G,J,"bindMatrixInverse");const bn=J.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Ge.setValue(G,"boneTexture",bn.boneTexture,L))}J.isBatchedMesh&&(Ge.setOptional(G,J,"batchingTexture"),Ge.setValue(G,"batchingTexture",J._matricesTexture,L),Ge.setOptional(G,J,"batchingIdTexture"),Ge.setValue(G,"batchingIdTexture",J._indirectTexture,L),Ge.setOptional(G,J,"batchingColorTexture"),J._colorsTexture!==null&&Ge.setValue(G,"batchingColorTexture",J._colorsTexture,L));const pn=ot.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&ne.update(J,ot,yn),(zn||qt.receiveShadow!==J.receiveShadow)&&(qt.receiveShadow=J.receiveShadow,Ge.setValue(G,"receiveShadow",J.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(sn.envMap.value=Nt,sn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&Q.environment!==null&&(sn.envMapIntensity.value=Q.environmentIntensity),zn&&(Ge.setValue(G,"toneMappingExposure",U.toneMappingExposure),qt.needsLights&&xl(sn,Ra),Et&&lt.fog===!0&&Lt.refreshFogUniforms(sn,Et),Lt.refreshMaterialUniforms(sn,lt,Z,rt,x.state.transmissionRenderTarget[R.id]),vu.upload(G,Aa(qt),sn,L)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(vu.upload(G,Aa(qt),sn,L),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Ge.setValue(G,"center",J.center),Ge.setValue(G,"modelViewMatrix",J.modelViewMatrix),Ge.setValue(G,"normalMatrix",J.normalMatrix),Ge.setValue(G,"modelMatrix",J.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const bn=lt.uniformsGroups;for(let An=0,Zr=bn.length;An<Zr;An++){const ta=bn[An];k.update(ta,yn),k.bind(ta,yn)}}return yn}function xl(R,Q){R.ambientLightColor.needsUpdate=Q,R.lightProbe.needsUpdate=Q,R.directionalLights.needsUpdate=Q,R.directionalLightShadows.needsUpdate=Q,R.pointLights.needsUpdate=Q,R.pointLightShadows.needsUpdate=Q,R.spotLights.needsUpdate=Q,R.spotLightShadows.needsUpdate=Q,R.rectAreaLights.needsUpdate=Q,R.hemisphereLights.needsUpdate=Q}function lo(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(R,Q,ot){const lt=jt.get(R);lt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),jt.get(R.texture).__webglTexture=Q,jt.get(R.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:ot,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Q){const ot=jt.get(R);ot.__webglFramebuffer=Q,ot.__useDefaultFramebuffer=Q===void 0};const dr=G.createFramebuffer();this.setRenderTarget=function(R,Q=0,ot=0){V=R,I=Q,z=ot;let lt=!0,J=null,Et=!1,At=!1;if(R){const Nt=jt.get(R);if(Nt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(G.FRAMEBUFFER,null),lt=!1;else if(Nt.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(Nt.__hasExternalTextures)L.rebindTextures(R,jt.get(R.texture).__webglTexture,jt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Zt=R.depthTexture;if(Nt.__boundDepthTexture!==Zt){if(Zt!==null&&jt.has(Zt)&&(R.width!==Zt.image.width||R.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}const Jt=R.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(At=!0);const ie=jt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ie[Q])?J=ie[Q][ot]:J=ie[Q],Et=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?J=jt.get(R).__webglMultisampledFramebuffer:Array.isArray(ie)?J=ie[ot]:J=ie,F.copy(R.viewport),st.copy(R.scissor),tt=R.scissorTest}else F.copy(Bt).multiplyScalar(Z).floor(),st.copy(Kt).multiplyScalar(Z).floor(),tt=me;if(ot!==0&&(J=dr),Ct.bindFramebuffer(G.FRAMEBUFFER,J)&&lt&&Ct.drawBuffers(R,J),Ct.viewport(F),Ct.scissor(st),Ct.setScissorTest(tt),Et){const Nt=jt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Nt.__webglTexture,ot)}else if(At){const Nt=jt.get(R.texture),Jt=Q;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Nt.__webglTexture,ot,Jt)}else if(R!==null&&ot!==0){const Nt=jt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Nt.__webglTexture,ot)}N=-1},this.readRenderTargetPixels=function(R,Q,ot,lt,J,Et,At){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At]),bt){Ct.bindFramebuffer(G.FRAMEBUFFER,bt);try{const Nt=R.texture,Jt=Nt.format,ie=Nt.type;if(!Qt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=R.width-lt&&ot>=0&&ot<=R.height-J&&G.readPixels(Q,ot,lt,J,le.convert(Jt),le.convert(ie),Et)}finally{const Nt=V!==null?jt.get(V).__webglFramebuffer:null;Ct.bindFramebuffer(G.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(R,Q,ot,lt,J,Et,At){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At]),bt)if(Q>=0&&Q<=R.width-lt&&ot>=0&&ot<=R.height-J){Ct.bindFramebuffer(G.FRAMEBUFFER,bt);const Nt=R.texture,Jt=Nt.format,ie=Nt.type;if(!Qt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Zt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Zt),G.bufferData(G.PIXEL_PACK_BUFFER,Et.byteLength,G.STREAM_READ),G.readPixels(Q,ot,lt,J,le.convert(Jt),le.convert(ie),0);const be=V!==null?jt.get(V).__webglFramebuffer:null;Ct.bindFramebuffer(G.FRAMEBUFFER,be);const Re=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await gT(G,Re,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Zt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Et),G.deleteBuffer(Zt),G.deleteSync(Re),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Q=null,ot=0){const lt=Math.pow(2,-ot),J=Math.floor(R.image.width*lt),Et=Math.floor(R.image.height*lt),At=Q!==null?Q.x:0,bt=Q!==null?Q.y:0;L.setTexture2D(R,0),G.copyTexSubImage2D(G.TEXTURE_2D,ot,0,0,At,bt,J,Et),Ct.unbindTexture()};const Du=G.createFramebuffer(),yl=G.createFramebuffer();this.copyTextureToTexture=function(R,Q,ot=null,lt=null,J=0,Et=null){Et===null&&(J!==0?(_u("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=J,J=0):Et=0);let At,bt,Nt,Jt,ie,Zt,be,Re,ke;const He=R.isCompressedTexture?R.mipmaps[Et]:R.image;if(ot!==null)At=ot.max.x-ot.min.x,bt=ot.max.y-ot.min.y,Nt=ot.isBox3?ot.max.z-ot.min.z:1,Jt=ot.min.x,ie=ot.min.y,Zt=ot.isBox3?ot.min.z:0;else{const pn=Math.pow(2,-J);At=Math.floor(He.width*pn),bt=Math.floor(He.height*pn),R.isDataArrayTexture?Nt=He.depth:R.isData3DTexture?Nt=Math.floor(He.depth*pn):Nt=1,Jt=0,ie=0,Zt=0}lt!==null?(be=lt.x,Re=lt.y,ke=lt.z):(be=0,Re=0,ke=0);const ge=le.convert(Q.format),qt=le.convert(Q.type);let Ze;Q.isData3DTexture?(L.setTexture3D(Q,0),Ze=G.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(L.setTexture2DArray(Q,0),Ze=G.TEXTURE_2D_ARRAY):(L.setTexture2D(Q,0),Ze=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Q.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Q.unpackAlignment);const Se=G.getParameter(G.UNPACK_ROW_LENGTH),yn=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Ye=G.getParameter(G.UNPACK_SKIP_PIXELS),zn=G.getParameter(G.UNPACK_SKIP_ROWS),Ra=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,He.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,He.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Jt),G.pixelStorei(G.UNPACK_SKIP_ROWS,ie),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Zt);const Ge=R.isDataArrayTexture||R.isData3DTexture,sn=Q.isDataArrayTexture||Q.isData3DTexture;if(R.isDepthTexture){const pn=jt.get(R),bn=jt.get(Q),An=jt.get(pn.__renderTarget),Zr=jt.get(bn.__renderTarget);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,An.__webglFramebuffer),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,Zr.__webglFramebuffer);for(let ta=0;ta<Nt;ta++)Ge&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,jt.get(R).__webglTexture,J,Zt+ta),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,jt.get(Q).__webglTexture,Et,ke+ta)),G.blitFramebuffer(Jt,ie,At,bt,be,Re,At,bt,G.DEPTH_BUFFER_BIT,G.NEAREST);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||jt.has(R)){const pn=jt.get(R),bn=jt.get(Q);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,Du),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,yl);for(let An=0;An<Nt;An++)Ge?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,pn.__webglTexture,J,Zt+An):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,pn.__webglTexture,J),sn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,bn.__webglTexture,Et,ke+An):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,bn.__webglTexture,Et),J!==0?G.blitFramebuffer(Jt,ie,At,bt,be,Re,At,bt,G.COLOR_BUFFER_BIT,G.NEAREST):sn?G.copyTexSubImage3D(Ze,Et,be,Re,ke+An,Jt,ie,At,bt):G.copyTexSubImage2D(Ze,Et,be,Re,Jt,ie,At,bt);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else sn?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Ze,Et,be,Re,ke,At,bt,Nt,ge,qt,He.data):Q.isCompressedArrayTexture?G.compressedTexSubImage3D(Ze,Et,be,Re,ke,At,bt,Nt,ge,He.data):G.texSubImage3D(Ze,Et,be,Re,ke,At,bt,Nt,ge,qt,He):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Et,be,Re,At,bt,ge,qt,He.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Et,be,Re,He.width,He.height,ge,He.data):G.texSubImage2D(G.TEXTURE_2D,Et,be,Re,At,bt,ge,qt,He);G.pixelStorei(G.UNPACK_ROW_LENGTH,Se),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,yn),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ye),G.pixelStorei(G.UNPACK_SKIP_ROWS,zn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ra),Et===0&&Q.generateMipmaps&&G.generateMipmap(Ze),Ct.unbindTexture()},this.copyTextureToTexture3D=function(R,Q,ot=null,lt=null,J=0){return _u('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Q,ot,lt,J)},this.initRenderTarget=function(R){jt.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),Ct.unbindTexture()},this.resetState=function(){I=0,z=0,V=null,Ct.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ma}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorSpace=we._getDrawingBufferColorSpace(n),a.unpackColorSpace=we._getUnpackColorSpace()}}function G2({theme:o}){const n=Ln.useRef(null);return Ln.useEffect(()=>{const a=n.current;if(!a)return;const s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,c=o==="light";let f;try{f=new H2({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return}const h=a.clientWidth||window.innerWidth,d=a.clientHeight||window.innerHeight;f.setSize(h,d),f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.setClearColor(0,0),a.appendChild(f.domElement);const p=new kT;p.fog=new Pp(c?16447990:921878,.055);const _=new Mi(42,h/d,.1,80);_.position.set(0,5.4,13),_.lookAt(0,-.8,0);const v=new sl;v.position.set(0,-2.1,-2.5),p.add(v);const m=new i1(34,34,c?9741240:1981010,c?14078925:1450028);m.material.transparent=!0,m.material.opacity=c?.34:.36,v.add(m);const y=c?165063:3718648,M=c?366185:1096065,b=c?14251782:16096779,E=[[-6.8,0,-2.5,y],[-3.4,0,1.4,M],[-1,0,-3.6,y],[1.8,0,.6,b],[4.4,0,-2.8,M],[7,0,1.3,y],[.2,0,3.3,y],[-4.9,0,3.8,b],[3.6,0,3.5,M]],S=[],x=new Tu(.095,12,12),B=new Ip(.015,.015,1,8);E.forEach(([tt,ct,ut,X],rt)=>{const Z=.5+rt%4*.34,xt=new nt(tt,ct+Z,ut);S.push(xt);const yt=new ci(x,new Zs({color:X,transparent:!0,opacity:c?.68:.78}));yt.position.copy(xt),v.add(yt);const Bt=new ci(B,new Zs({color:X,transparent:!0,opacity:c?.24:.25}));Bt.scale.y=Z,Bt.position.set(tt,Z/2,ut),v.add(Bt);const Kt=new ci(new Fp(.2,.24,24),new Zs({color:X,transparent:!0,opacity:c?.26:.28,side:Wi}));Kt.rotation.x=-Math.PI/2,Kt.position.set(tt,.02,ut),v.add(Kt)});const P=[],U=new Tu(.048,8,8);[[0,1,y],[1,3,M],[3,4,b],[4,5,M],[0,2,y],[2,4,y],[1,6,M],[6,3,y],[7,1,b],[6,8,M],[8,5,y]].forEach(([tt,ct,ut],X)=>{const rt=S[tt],Z=S[ct],xt=rt.clone().add(Z).multiplyScalar(.5);xt.y+=1.35+X%3*.42;const yt=new QT(rt,xt,Z),Bt=yt.getPoints(32),Kt=new ui().setFromPoints(Bt),me=new Lx(Kt,new Bp({color:ut,transparent:!0,opacity:c?.26:.24}));v.add(me);const D=new ci(U,new Zs({color:c?y:14742270}));v.add(D),P.push({curve:yt,mesh:D,speed:.12+X%4*.03,offset:X*.17%1})});const I={x:0,y:0},z={x:0,y:0},V=tt=>{I.x=(tt.clientX/window.innerWidth-.5)*2,I.y=(tt.clientY/window.innerHeight-.5)*2},N=()=>{if(!a)return;const tt=a.clientWidth||window.innerWidth,ct=a.clientHeight||window.innerHeight;_.aspect=tt/ct,_.updateProjectionMatrix(),f.setSize(tt,ct)};window.addEventListener("mousemove",V,{passive:!0}),window.addEventListener("resize",N);const C=new n1;let F=0;const st=()=>{const tt=C.getElapsedTime();z.x+=(I.x-z.x)*.03,z.y+=(I.y-z.y)*.03,s||(v.rotation.y=Math.sin(tt*.06)*.07+z.x*.06,_.position.y=5.4-z.y*.35,_.lookAt(0,-.8,0),P.forEach(ct=>{const ut=(tt*ct.speed+ct.offset)%1;ct.mesh.position.copy(ct.curve.getPoint(ut))})),f.render(p,_),F=requestAnimationFrame(st)};return st(),()=>{cancelAnimationFrame(F),window.removeEventListener("mousemove",V),window.removeEventListener("resize",N),f.dispose(),a.contains(f.domElement)&&a.removeChild(f.domElement)}},[o]),w.jsx("div",{ref:n,className:"bg-scene-canvas","aria-hidden":"true"})}const sx=[{id:"superstore",title:"US Superstore Retail Profit & Operations Analytics",category:"Data Analytics",year:"Dec 2026",summary:"End-to-end Python exploratory data analysis and 5-page interactive Streamlit & Plotly dashboard uncovering discount-driven margin erosion and shipping lead times.",highlights:["Analyzed 9,994 order line items (5,009 orders) identifying -$135.4K net loss from >20% discounting vs. 34.0% avg margin on zero-discount orders.","Benchmarked fulfillment lead times across Standard (5.0d), First Class (2.18d), and Same Day (0.04d) modes.","Built 13 interactive visualizations plus a searchable CSV data explorer."],tags:["Python","Pandas","Plotly","Streamlit","EDA"],href:"https://github.com/Fatin203/superstore-retail-profit-analytics",linkLabel:"View GitHub Repo",hasLab:!0,featured:!0},{id:"dorkar365",title:"Dorkar365.com — Domestic Travel & Marketplace Platform",category:"Web & Product",year:"Dec 2026",summary:"Built and launched a multi-vertical web platform for Cox’s Bazar, Bandarban, and domestic travel marketplace services in Bangladesh.",highlights:["610+ verified properties with 45–60 minute front-desk room verification and bKash/Nagad checkout flow.","Live coastal tide (Joar-Bhata) and weather telemetry integrated into the landing experience.","Applied structured UX architecture and mobile-first customer journey design."],tags:["Web Design","UX Architecture","Digital Strategy","Marketplace"],href:"https://dorkar365.com",linkLabel:"Visit dorkar365.com",image:"./images/dorkar365-home.png",featured:!0},{id:"beehunt",title:"BEE HUNT — Multi-Stage Recruitment & Evaluation Pipeline",category:"Leadership",year:"2023 – 2025",summary:"Designed and led the structured talent selection process for BRAC University Business Club (BIZ BEE) alongside 17+ flagship campus events.",highlights:["Built a repeatable evaluation pipeline spanning written exams, panel interviews, and onboarding.","Mentored incoming student cohorts on corporate norms, skill development, and career mapping.","Coordinated logistics & stakeholders for HSBC Business Case Competition 2025 and Biz Verse 2024."],tags:["Operations","Recruitment Design","Event Logistics","Mentorship"]},{id:"entrova",title:"“The Ethics of AI in Business” — Entrova Edition 1.0",category:"Research",year:"2024",summary:"Authored the lead editorial feature on balancing AI progress with corporate responsibility and co-published Entrova Edition 1.0 for BUEDF.",highlights:["Examined governance, accountability, and responsible AI adoption in modern enterprises.","Collaborated across editorial, research, and in-house design teams to ship the print magazine.","Managed digital copywriting and promotional assets for BUEDF event campaigns."],tags:["AI Ethics","Research & Publication","Editorial","Campaign Design"]}],V2=[{src:"./images/event-shorttour.jpg",title:"BIZ BEE Short Tour 2025",caption:"Full organizing committee retreat — the team behind 17+ university events.",span:"large"},{src:"./images/event-bizverse.jpg",title:"Biz Verse 2024 — Committee Stage",caption:"National Business Communication Competition logistics & committee wrap-up.",span:"normal"},{src:"./images/dorkar365-home.png",title:"Dorkar365.com Live Homepage",caption:"Live Cox’s Bazar & Bandarban travel marketplace with 610+ verified stays.",span:"normal"}],k2=["HSBC Business Case Competition 2025 — Organizing & Logistics (BIZ BEE)","Bank Asia Presents Biz Verse 2024 — Committee Operations & Stakeholder Coordination","Brainics 2023 — Flagship Case Competition Logistics (BIZ BEE)","Uddomi Ami 2023–2024 — Entrepreneurship Event Execution","BEE HUNT Recruitment — Multi-Stage Evaluation & Onboarding Lead","Entrova Edition 1.0 — Lead Feature Author & Co-Publisher (BUEDF)"],X2=[{title:"Supply Chain & Operations",icon:cx,items:["Supply Chain Management","Procurement Basics","Lean Six Sigma (White Belt)","Process Improvement","Fulfillment Lead-Time Analysis","Event & Vendor Logistics"]},{title:"Data Analytics & BI",icon:lx,items:["Python (Pandas, NumPy)","Plotly & Streamlit","Microsoft Excel (Expert)","Pivot Tables & Dashboards","DBeaver & Data Studio","Exploratory Data Analysis"]},{title:"Web & Digital Strategy",icon:ZM,items:["Website Architecture","Marketplace UX Design","Customer Journey Mapping","Digital Marketing","Campaign Copywriting","Poster & Visual Design"]},{title:"Leadership & Languages",icon:mE,items:["Cross-Functional Leadership","Team Mentorship","Research & Publication","Bangla (Native)","English (Fluent)","Hindi (Conversational)"]}],fu=[{id:"about",label:"About"},{id:"experience",label:"Experience"},{id:"projects",label:"Projects"},{id:"involvement",label:"Involvement"},{id:"skills",label:"Skills"},{id:"credentials",label:"Credentials"},{id:"contact",label:"Contact"}];function j2(){const[o,n]=Ln.useState(()=>{try{const E=localStorage.getItem("fatin-theme");if(E==="light"||E==="dark")return E}catch{}return"dark"}),[a,s]=Ln.useState("about"),[c,f]=Ln.useState(!1),[h,d]=Ln.useState("All"),[p,_]=Ln.useState(null),[v,m]=Ln.useState(null);Ln.useEffect(()=>{document.documentElement.setAttribute("data-theme",o);try{localStorage.setItem("fatin-theme",o)}catch{}},[o]),Ln.useEffect(()=>{const E=()=>{const S=window.scrollY+140;for(let x=fu.length-1;x>=0;x--){const B=document.getElementById(fu[x].id);if(B&&B.offsetTop<=S){s(fu[x].id);return}}};return window.addEventListener("scroll",E,{passive:!0}),E(),()=>window.removeEventListener("scroll",E)},[]);const y=E=>{m(E),setTimeout(()=>m(S=>S===E?null:S),2600)},M=async(E,S)=>{try{await navigator.clipboard.writeText(S),y(`Copied ${E}: ${S}`)}catch{y(`${E}: ${S}`)}},b=h==="All"?sx:sx.filter(E=>E.category===h);return w.jsxs("div",{className:"site-root",children:[w.jsx("div",{className:"bg-blueprint","aria-hidden":"true"}),w.jsx(G2,{theme:o}),w.jsx("nav",{className:"site-nav","aria-label":"Main navigation",children:w.jsxs("div",{className:"nav-inner",children:[w.jsxs("div",{className:"nav-left",children:[w.jsx("a",{href:"#top",className:"nav-brand",children:"Fatin Ishtihad"}),w.jsxs("span",{className:"avail-pill",children:[w.jsx("span",{className:"avail-dot"}),"Available for Roles"]})]}),w.jsxs("div",{className:`nav-right ${c?"open":""}`,children:[w.jsx("div",{className:"nav-links",children:fu.map(E=>w.jsx("a",{href:`#${E.id}`,className:a===E.id?"active":"",onClick:()=>f(!1),children:E.label},E.id))}),w.jsxs("div",{className:"nav-controls",children:[w.jsx("a",{href:Je.linkedin,target:"_blank",rel:"noreferrer",className:"icon-btn mono","aria-label":"LinkedIn",title:"LinkedIn",children:"in"}),w.jsx("a",{href:Je.github,target:"_blank",rel:"noreferrer",className:"icon-btn mono","aria-label":"GitHub",title:"GitHub",children:"gh"}),w.jsx("button",{type:"button",className:"icon-btn",onClick:()=>n(E=>E==="dark"?"light":"dark"),"aria-label":o==="dark"?"Switch to light mode":"Switch to dark mode",title:o==="dark"?"Switch to light mode":"Switch to dark mode",children:o==="dark"?w.jsx(lE,{size:15}):w.jsx(aE,{size:15})}),w.jsxs("a",{href:Je.cvPdf,download:!0,className:"nav-resume-btn",children:[w.jsx(Gc,{size:14}),"Resume"]})]})]}),w.jsx("button",{type:"button",className:"mobile-menu-btn",onClick:()=>f(E=>!E),"aria-label":"Toggle menu",children:c?w.jsx(r0,{size:20}):w.jsx(nE,{size:20})})]})}),w.jsx("header",{id:"top",className:"hero",children:w.jsxs("div",{className:"hero-inner",children:[w.jsxs("div",{className:"hero-copy",children:[w.jsxs("div",{className:"hero-kicker",children:[w.jsx(tE,{size:13}),w.jsx("span",{children:"DHAKA, BANGLADESH · SCM & MIS"})]}),w.jsx("h1",{children:"Fatin Ishtihad"}),w.jsx("p",{className:"hero-bio",children:"Supply Chain Management undergraduate & MIS minor at BRAC University. I combine Python data analytics, live web product building, and hands-on club operations to turn messy workflows into measurable business impact."}),w.jsxs("div",{className:"hero-metrics",children:[w.jsxs("div",{children:[w.jsx("strong",{children:"81/130"}),w.jsx("span",{children:"BBA CREDITS COMPLETED"})]}),w.jsxs("div",{children:[w.jsx("strong",{children:"9,994"}),w.jsx("span",{children:"RETAIL ORDERS ANALYZED"})]}),w.jsxs("div",{children:[w.jsx("strong",{children:"17+"}),w.jsx("span",{children:"FLAGSHIP EVENTS RUN"})]})]}),w.jsxs("div",{className:"hero-cta-row",children:[w.jsxs("a",{href:Je.cvPdf,download:!0,className:"btn-accent",children:[w.jsx(Gc,{size:15})," Download Resume"]}),w.jsxs("a",{href:Je.linkedin,target:"_blank",rel:"noreferrer",className:"btn-linkedin",children:[w.jsx("span",{className:"mono",style:{fontWeight:700},children:"in"})," LinkedIn"]}),w.jsxs("a",{href:"#contact",className:"btn-neutral",children:[w.jsx(a0,{size:15})," Get in Touch"]})]})]}),w.jsx("div",{className:"hero-portrait-col",children:w.jsxs("div",{className:"portrait-frame",children:[w.jsx("img",{src:Je.portrait,alt:"Fatin Ishtihad"}),w.jsx("span",{className:"portrait-tag",children:"DHAKA · SCM & DATA ANALYTICS"})]})})]})}),w.jsxs("main",{children:[w.jsxs("section",{id:"about",className:"section",children:[w.jsxs("div",{className:"section-head",children:[w.jsx("span",{className:"section-kicker",children:"BACKGROUND & APPROACH"}),w.jsx("h2",{children:"About Me"})]}),w.jsxs("div",{className:"about-card",children:[w.jsxs("p",{children:["I’m an analytical BBA undergraduate at ",w.jsx("strong",{children:"BRAC University"})," majoring in"," ",w.jsx("strong",{children:"Supply Chain Management"})," with a minor in"," ",w.jsx("strong",{children:"Management Information Systems (MIS)"}),". I’m interested in the bridge between operational reality and clean data—whether that means uncovering"," ",w.jsx("strong",{children:"-$135.4K in discount-driven margin erosion"})," in Python, shipping a live domestic travel marketplace at ",w.jsx("strong",{children:"Dorkar365.com"}),", or managing logistics for flagship university competitions."]}),w.jsxs("p",{children:["Over nearly three years with ",w.jsx("strong",{children:"BIZ BEE"})," (Assistant Director of Organizing & Management) and ",w.jsx("strong",{children:"BUEDF"})," (Senior Executive of Research & Publication), I’ve learned to lead cross-functional teams under pressure while keeping documentation, communication, and execution tight. I’m currently seeking internships or entry-level roles (onsite in Dhaka or remote) in"," ",w.jsx("strong",{children:"Supply Chain Analytics, Operations, Procurement, or Data Analysis"}),"."]}),w.jsxs("div",{className:"about-actions",children:[w.jsxs("a",{href:Je.cvPdf,target:"_blank",rel:"noreferrer",className:"btn-subtle",children:[w.jsx(Gc,{size:14})," View Full Resume (PDF)"]}),w.jsxs("a",{href:Je.github,target:"_blank",rel:"noreferrer",className:"btn-link",children:["Explore GitHub ",w.jsx(PM,{size:15})]})]})]}),w.jsxs("div",{className:"pipeline-subhead",children:[w.jsx(QM,{size:15}),w.jsx("span",{children:"HOW I WORK — DATA TO EXECUTION PIPELINE"})]}),w.jsx("div",{className:"pipeline-grid",children:_E.map(E=>w.jsxs("div",{className:"pipeline-card",children:[w.jsxs("div",{className:"pipe-step mono",children:[E.step," · ",E.code]}),w.jsx("h3",{children:E.title}),w.jsx("p",{children:E.desc}),w.jsx("div",{className:"pipe-tool mono",children:E.tool})]},E.step))})]}),w.jsxs("section",{id:"experience",className:"section",children:[w.jsxs("div",{className:"section-head",children:[w.jsx("span",{className:"section-kicker",children:"LEADERSHIP & OPERATIONS"}),w.jsx("h2",{children:"Experience & Leadership"})]}),w.jsx("div",{className:"stack-list",children:ME.map(E=>w.jsxs("article",{className:"entry-card",children:[w.jsxs("div",{className:"entry-top",children:[w.jsxs("div",{children:[w.jsx("h3",{children:E.role}),w.jsxs("div",{className:"entry-org",children:[E.org," · ",w.jsx("span",{children:E.location})]})]}),w.jsx("span",{className:"date-pill mono",children:E.period})]}),w.jsx("p",{className:"entry-summary",children:E.summary}),w.jsx("ul",{className:"entry-bullets",children:E.bullets.map(S=>w.jsx("li",{children:S},S))})]},E.org))}),w.jsxs("div",{className:"section-head",style:{marginTop:"3.5rem"},children:[w.jsx("span",{className:"section-kicker",children:"ACADEMIC FOUNDATION"}),w.jsx("h2",{children:"Education"})]}),w.jsx("div",{className:"stack-list",children:EE.map(E=>w.jsxs("article",{className:"entry-card",children:[w.jsxs("div",{className:"entry-top",children:[w.jsxs("div",{children:[w.jsx("h3",{children:E.degree}),w.jsx("div",{className:"entry-org",children:E.school})]}),w.jsx("span",{className:"date-pill mono",children:E.period})]}),w.jsxs("p",{className:"entry-summary",children:[E.focus," — ",w.jsx("strong",{children:E.badge})]})]},E.school))})]}),w.jsxs("section",{id:"projects",className:"section",children:[w.jsxs("div",{className:"section-head",children:[w.jsx("span",{className:"section-kicker",children:"ANALYTICS, WEB & INITIATIVES"}),w.jsx("h2",{children:"Featured Projects & Work"})]}),w.jsx("div",{className:"filter-bar",role:"tablist","aria-label":"Filter projects by category",children:["All","Data Analytics","Web & Product","Leadership","Research"].map(E=>w.jsx("button",{type:"button",role:"tab","aria-selected":h===E,className:`filter-pill ${h===E?"active":""}`,onClick:()=>d(E),children:E},E))}),w.jsx("div",{className:"projects-grid",children:b.map(E=>w.jsxs("article",{className:`project-card ${E.hasLab?"full-span":""} ${E.featured?"featured-card":""}`,children:[E.image&&w.jsxs("button",{type:"button",className:"project-banner-btn",onClick:()=>_({src:E.image,title:E.title,caption:E.summary}),"aria-label":`Inspect ${E.title} screenshot`,children:[w.jsx("img",{src:E.image,alt:E.title,loading:"lazy"}),w.jsx("span",{className:"banner-hint mono",children:"Click to expand"})]}),w.jsxs("div",{className:"project-body",children:[w.jsxs("div",{className:"project-meta",children:[w.jsx("span",{className:"project-cat",children:E.category}),w.jsx("span",{className:"mono project-year",children:E.year})]}),w.jsxs("div",{className:"project-title-row",children:[w.jsx("h3",{children:E.title}),E.href&&w.jsxs("a",{href:E.href,target:"_blank",rel:"noreferrer",className:"project-ext-link",children:[E.linkLabel," ",w.jsx(YM,{size:14})]})]}),w.jsx("p",{className:"project-summary",children:E.summary}),w.jsx("ul",{className:"project-highlights",children:E.highlights.map(S=>w.jsx("li",{children:S},S))}),E.hasLab&&w.jsx("div",{style:{marginTop:"1.25rem"},children:w.jsx(bE,{})}),w.jsx("div",{className:"tag-row",children:E.tags.map(S=>w.jsx("span",{className:"tag-pill",children:S},S))})]})]},E.id))})]}),w.jsxs("section",{id:"involvement",className:"section",children:[w.jsxs("div",{className:"section-head",children:[w.jsx("span",{className:"section-kicker",children:"GALLERY & COMMUNITY"}),w.jsx("h2",{children:"Field Proof & Campus Involvement"})]}),w.jsx("div",{className:"photo-grid",children:V2.map(E=>w.jsxs("button",{type:"button",className:`photo-tile ${E.span==="large"?"photo-large":""}`,onClick:()=>_(E),children:[w.jsx("img",{src:E.src,alt:E.title,loading:"lazy"}),w.jsxs("div",{className:"photo-overlay",children:[w.jsx("strong",{children:E.title}),w.jsx("span",{children:E.caption})]}),w.jsx("span",{className:"photo-hint mono",children:"Click to expand"})]},E.title))}),w.jsxs("div",{className:"events-subblock",children:[w.jsxs("h3",{children:[w.jsx(HM,{size:17})," Key Flagship Events & Publications"]}),w.jsx("ul",{className:"event-list",children:k2.map(E=>w.jsx("li",{children:E},E))})]})]}),w.jsxs("section",{id:"skills",className:"section",children:[w.jsxs("div",{className:"section-head",children:[w.jsx("span",{className:"section-kicker",children:"CAPABILITIES"}),w.jsx("h2",{children:"Skills & Competencies"})]}),w.jsx("div",{className:"skills-grid",children:X2.map(E=>{const S=E.icon;return w.jsxs("div",{className:"skill-card",children:[w.jsxs("div",{className:"skill-card-head",children:[w.jsx("span",{className:"skill-icon",children:w.jsx(S,{size:18})}),w.jsx("h3",{children:E.title})]}),w.jsx("div",{className:"skill-pills",children:E.items.map(x=>w.jsx("span",{className:"skill-pill",children:x},x))})]},E.title)})})]}),w.jsxs("section",{id:"credentials",className:"section",children:[w.jsxs("div",{className:"section-head",children:[w.jsx("span",{className:"section-kicker",children:"PROFESSIONAL VALIDATION"}),w.jsx("h2",{children:"Credentials & Certifications"})]}),w.jsx("div",{className:"stack-list",children:TE.map(E=>w.jsxs("div",{className:"credential-card",children:[w.jsxs("div",{children:[w.jsx("h3",{children:E.title}),w.jsx("div",{className:"cred-issuer",children:E.issuer}),w.jsxs("div",{className:"cred-meta mono",children:[E.meta,E.credentialId?` · Credential ID: ${E.credentialId}`:""]})]}),w.jsxs("span",{className:"verified-pill",children:[w.jsx(IM,{size:13})," Certified"]})]},E.title))})]}),w.jsxs("section",{id:"contact",className:"section",children:[w.jsxs("div",{className:"section-head",children:[w.jsx("span",{className:"section-kicker",children:"GET IN TOUCH"}),w.jsx("h2",{children:"Let’s Work Together"})]}),w.jsxs("div",{className:"contact-card",children:[w.jsxs("div",{className:"contact-left",children:[w.jsx("h3",{children:"Direct Communication"}),w.jsx("p",{children:"Open to internships and entry-level roles (onsite in Dhaka or remote) in Supply Chain Analytics, Operations, Procurement, and Data Analysis."}),w.jsxs("div",{className:"channel-list",children:[w.jsxs("div",{className:"channel-row",children:[w.jsxs("div",{children:[w.jsx("span",{className:"channel-label",children:"Email Address"}),w.jsx("strong",{children:Je.email})]}),w.jsxs("div",{className:"channel-actions",children:[w.jsx("button",{type:"button",className:"icon-btn",onClick:()=>M("Email",Je.email),"aria-label":"Copy email",title:"Copy email",children:w.jsx(i0,{size:14})}),w.jsx("a",{href:`mailto:${Je.email}`,className:"icon-btn","aria-label":"Send email",title:"Open mail client",children:w.jsx(a0,{size:14})})]})]}),w.jsxs("div",{className:"channel-row",children:[w.jsxs("div",{children:[w.jsx("span",{className:"channel-label",children:"Phone / WhatsApp"}),w.jsx("strong",{children:Je.phone})]}),w.jsxs("div",{className:"channel-actions",children:[w.jsx("button",{type:"button",className:"icon-btn",onClick:()=>M("Phone",Je.phone),"aria-label":"Copy phone",title:"Copy phone",children:w.jsx(i0,{size:14})}),w.jsx("a",{href:Je.phoneHref,className:"icon-btn","aria-label":"Call phone",title:"Call",children:w.jsx(sE,{size:14})})]})]}),w.jsxs("div",{className:"channel-row",children:[w.jsxs("div",{children:[w.jsx("span",{className:"channel-label",children:"LinkedIn & GitHub"}),w.jsxs("strong",{children:[Je.linkedinLabel," · ",Je.githubLabel]})]}),w.jsxs("div",{className:"channel-actions",children:[w.jsx("a",{href:Je.linkedin,target:"_blank",rel:"noreferrer",className:"icon-btn mono",title:"LinkedIn",children:"in"}),w.jsx("a",{href:Je.github,target:"_blank",rel:"noreferrer",className:"icon-btn mono",title:"GitHub",children:"gh"})]})]}),w.jsxs("div",{className:"channel-row",children:[w.jsxs("div",{children:[w.jsx("span",{className:"channel-label",children:"Location"}),w.jsx("strong",{children:Je.location})]}),w.jsx("span",{className:"channel-badge mono",children:"GMT+6"})]})]})]}),w.jsxs("div",{className:"contact-right",children:[w.jsxs("div",{className:"ref-card",children:[w.jsx("span",{className:"section-kicker",children:"PROFESSIONAL REFERENCE"}),w.jsx("h4",{children:Or.name}),w.jsxs("p",{className:"ref-role",children:[Or.title,w.jsx("br",{}),w.jsx("strong",{children:Or.company})]}),w.jsxs("div",{className:"ref-links mono",children:[w.jsx("a",{href:`tel:${Or.phone.replace(/\s+/g,"")}`,children:Or.phone}),w.jsx("a",{href:`mailto:${Or.email}`,children:Or.email})]})]}),w.jsxs("div",{className:"resume-callout",children:[w.jsx("p",{children:"Prefer a 1-page printable summary?"}),w.jsxs("a",{href:Je.cvPdf,download:!0,className:"btn-accent",style:{width:"100%",justifyContent:"center"},children:[w.jsx(Gc,{size:15})," Download Fatin_Ishtihad_CV.pdf"]})]})]})]})]})]}),w.jsx("footer",{className:"site-footer",children:w.jsxs("div",{className:"footer-inner",children:[w.jsxs("div",{className:"footer-links",children:[w.jsx("a",{href:"#top",children:"Back to top ↑"}),w.jsx("a",{href:"#about",children:"About"}),w.jsx("a",{href:"#experience",children:"Experience"}),w.jsx("a",{href:"#projects",children:"Projects"}),w.jsx("a",{href:Je.cvPdf,download:!0,children:"Resume"}),w.jsx("a",{href:Je.linkedin,target:"_blank",rel:"noreferrer",children:"LinkedIn"}),w.jsx("a",{href:Je.github,target:"_blank",rel:"noreferrer",children:"GitHub"})]}),w.jsx("p",{className:"footer-copy",children:"© 2026 Fatin Ishtihad · Supply Chain Management & Data Analytics · Built for GitHub Pages"})]})}),p&&w.jsx("div",{className:"lightbox-backdrop",onClick:()=>_(null),role:"dialog","aria-modal":"true",children:w.jsxs("div",{className:"lightbox-box",onClick:E=>E.stopPropagation(),children:[w.jsx("button",{type:"button",className:"lightbox-close",onClick:()=>_(null),"aria-label":"Close preview",children:w.jsx(r0,{size:18})}),w.jsx("img",{src:p.src,alt:p.title}),w.jsxs("div",{className:"lightbox-cap",children:[w.jsx("strong",{children:p.title}),w.jsx("p",{children:p.caption})]})]})}),v&&w.jsxs("div",{className:"toast-banner",role:"status","aria-live":"polite",children:[w.jsx(kM,{size:15,className:"toast-icon"}),w.jsx("span",{children:v})]})]})}wM.createRoot(document.getElementById("root")).render(w.jsx(Ln.StrictMode,{children:w.jsx(j2,{})}));
