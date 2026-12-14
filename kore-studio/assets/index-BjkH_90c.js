(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))r(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function a(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(c){if(c.ep)return;c.ep=!0;const f=a(c);fetch(c.href,f)}})();var th={exports:{}},al={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Y_;function CM(){if(Y_)return al;Y_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function a(r,c,f){var d=null;if(f!==void 0&&(d=""+f),c.key!==void 0&&(d=""+c.key),"key"in c){f={};for(var h in c)h!=="key"&&(f[h]=c[h])}else f=c;return c=f.ref,{$$typeof:o,type:r,key:d,ref:c!==void 0?c:null,props:f}}return al.Fragment=e,al.jsx=a,al.jsxs=a,al}var W_;function wM(){return W_||(W_=1,th.exports=CM()),th.exports}var D=wM(),eh={exports:{}},ie={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Z_;function DM(){if(Z_)return ie;Z_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),_=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),M=Symbol.iterator;function A(U){return U===null||typeof U!="object"?null:(U=M&&U[M]||U["@@iterator"],typeof U=="function"?U:null)}var N={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,x={};function P(U,Z,mt){this.props=U,this.context=Z,this.refs=x,this.updater=mt||N}P.prototype.isReactComponent={},P.prototype.setState=function(U,Z){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,Z,"setState")},P.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function z(){}z.prototype=P.prototype;function w(U,Z,mt){this.props=U,this.context=Z,this.refs=x,this.updater=mt||N}var V=w.prototype=new z;V.constructor=w,S(V,P.prototype),V.isPureReactComponent=!0;var H=Array.isArray;function I(){}var O={H:null,A:null,T:null,S:null},R=Object.prototype.hasOwnProperty;function T(U,Z,mt){var ut=mt.ref;return{$$typeof:o,type:U,key:Z,ref:ut!==void 0?ut:null,props:mt}}function L(U,Z){return T(U.type,Z,U.props)}function nt(U){return typeof U=="object"&&U!==null&&U.$$typeof===o}function lt(U){var Z={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(mt){return Z[mt]})}var _t=/\/+/g;function ht(U,Z){return typeof U=="object"&&U!==null&&U.key!=null?lt(""+U.key):Z.toString(36)}function q(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(I,I):(U.status="pending",U.then(function(Z){U.status==="pending"&&(U.status="fulfilled",U.value=Z)},function(Z){U.status==="pending"&&(U.status="rejected",U.reason=Z)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function st(U,Z,mt,ut,bt){var Dt=typeof U;(Dt==="undefined"||Dt==="boolean")&&(U=null);var Ft=!1;if(U===null)Ft=!0;else switch(Dt){case"bigint":case"string":case"number":Ft=!0;break;case"object":switch(U.$$typeof){case o:case e:Ft=!0;break;case v:return Ft=U._init,st(Ft(U._payload),Z,mt,ut,bt)}}if(Ft)return bt=bt(U),Ft=ut===""?"."+ht(U,0):ut,H(bt)?(mt="",Ft!=null&&(mt=Ft.replace(_t,"$&/")+"/"),st(bt,Z,mt,"",function(Le){return Le})):bt!=null&&(nt(bt)&&(bt=L(bt,mt+(bt.key==null||U&&U.key===bt.key?"":(""+bt.key).replace(_t,"$&/")+"/")+Ft)),Z.push(bt)),1;Ft=0;var Tt=ut===""?".":ut+":";if(H(U))for(var At=0;At<U.length;At++)ut=U[At],Dt=Tt+ht(ut,At),Ft+=st(ut,Z,mt,Dt,bt);else if(At=A(U),typeof At=="function")for(U=At.call(U),At=0;!(ut=U.next()).done;)ut=ut.value,Dt=Tt+ht(ut,At++),Ft+=st(ut,Z,mt,Dt,bt);else if(Dt==="object"){if(typeof U.then=="function")return st(q(U),Z,mt,ut,bt);throw Z=String(U),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.")}return Ft}function J(U,Z,mt){if(U==null)return U;var ut=[],bt=0;return st(U,ut,"","",function(Dt){return Z.call(mt,Dt,bt++)}),ut}function yt(U){if(U._status===-1){var Z=U._result,mt=Z();mt.then(function(ut){(U._status===0||U._status===-1)&&(U._status=1,U._result=ut,mt.status===void 0&&(mt.status="fulfilled",mt.value=ut))},function(ut){(U._status===0||U._status===-1)&&(U._status=2,U._result=ut,mt.status===void 0&&(mt.status="rejected",mt.reason=ut))}),U._status===-1&&(U._status=0,U._result=mt)}if(U._status===1)return U._result.default;throw U._result}var St=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(Z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)};function Vt(U){var Z=O.T,mt={};mt.types=Z!==null?Z.types:null,O.T=mt;try{var ut=U(),bt=O.S;bt!==null&&bt(mt,ut),typeof ut=="object"&&ut!==null&&typeof ut.then=="function"&&ut.then(I,St)}catch(Dt){St(Dt)}finally{Z!==null&&mt.types!==null&&(Z.types=mt.types),O.T=Z}}function ne(U){var Z=O.T;if(Z!==null){var mt=Z.types;mt===null?Z.types=[U]:mt.indexOf(U)===-1&&mt.push(U)}else Vt(ne.bind(null,U))}var Me={map:J,forEach:function(U,Z,mt){J(U,function(){Z.apply(this,arguments)},mt)},count:function(U){var Z=0;return J(U,function(){Z++}),Z},toArray:function(U){return J(U,function(Z){return Z})||[]},only:function(U){if(!nt(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return ie.Activity=g,ie.Children=Me,ie.Component=P,ie.Fragment=a,ie.Profiler=c,ie.PureComponent=w,ie.StrictMode=r,ie.Suspense=p,ie.ViewTransition=y,ie.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=O,ie.__COMPILER_RUNTIME={__proto__:null,c:function(U){return O.H.useMemoCache(U)}},ie.addTransitionType=ne,ie.cache=function(U){return function(){return U.apply(null,arguments)}},ie.cacheSignal=function(){return null},ie.cloneElement=function(U,Z,mt){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var ut=S({},U.props),bt=U.key;if(Z!=null)for(Dt in Z.key!==void 0&&(bt=""+Z.key),Z)!R.call(Z,Dt)||Dt==="key"||Dt==="__self"||Dt==="__source"||Dt==="ref"&&Z.ref===void 0||(ut[Dt]=Z[Dt]);var Dt=arguments.length-2;if(Dt===1)ut.children=mt;else if(1<Dt){for(var Ft=Array(Dt),Tt=0;Tt<Dt;Tt++)Ft[Tt]=arguments[Tt+2];ut.children=Ft}return T(U.type,bt,ut)},ie.createContext=function(U){return U={$$typeof:d,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:f,_context:U},U},ie.createElement=function(U,Z,mt){var ut,bt={},Dt=null;if(Z!=null)for(ut in Z.key!==void 0&&(Dt=""+Z.key),Z)R.call(Z,ut)&&ut!=="key"&&ut!=="__self"&&ut!=="__source"&&(bt[ut]=Z[ut]);var Ft=arguments.length-2;if(Ft===1)bt.children=mt;else if(1<Ft){for(var Tt=Array(Ft),At=0;At<Ft;At++)Tt[At]=arguments[At+2];bt.children=Tt}if(U&&U.defaultProps)for(ut in Ft=U.defaultProps,Ft)bt[ut]===void 0&&(bt[ut]=Ft[ut]);return T(U,Dt,bt)},ie.createRef=function(){return{current:null}},ie.forwardRef=function(U){return{$$typeof:h,render:U}},ie.isValidElement=nt,ie.lazy=function(U){return{$$typeof:v,_payload:{_status:-1,_result:U},_init:yt}},ie.memo=function(U,Z){return{$$typeof:_,type:U,compare:Z===void 0?null:Z}},ie.startTransition=Vt,ie.unstable_useCacheRefresh=function(){return O.H.useCacheRefresh()},ie.use=function(U){return O.H.use(U)},ie.useActionState=function(U,Z,mt){return O.H.useActionState(U,Z,mt)},ie.useCallback=function(U,Z){return O.H.useCallback(U,Z)},ie.useContext=function(U){return O.H.useContext(U)},ie.useDebugValue=function(){},ie.useDeferredValue=function(U,Z){return O.H.useDeferredValue(U,Z)},ie.useEffect=function(U,Z){return O.H.useEffect(U,Z)},ie.useEffectEvent=function(U){return O.H.useEffectEvent(U)},ie.useId=function(){return O.H.useId()},ie.useImperativeHandle=function(U,Z,mt){return O.H.useImperativeHandle(U,Z,mt)},ie.useInsertionEffect=function(U,Z){return O.H.useInsertionEffect(U,Z)},ie.useLayoutEffect=function(U,Z){return O.H.useLayoutEffect(U,Z)},ie.useMemo=function(U,Z){return O.H.useMemo(U,Z)},ie.useOptimistic=function(U,Z){return O.H.useOptimistic(U,Z)},ie.useReducer=function(U,Z,mt){return O.H.useReducer(U,Z,mt)},ie.useRef=function(U){return O.H.useRef(U)},ie.useState=function(U){return O.H.useState(U)},ie.useSyncExternalStore=function(U,Z,mt){return O.H.useSyncExternalStore(U,Z,mt)},ie.useTransition=function(){return O.H.useTransition()},ie.version="19.3.1",ie}var K_;function Rp(){return K_||(K_=1,eh.exports=DM()),eh.exports}var Ce=Rp(),nh={exports:{}},sl={},ih={exports:{}},ah={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Q_;function NM(){return Q_||(Q_=1,(function(o){function e(q,st){var J=q.length;q.push(st);t:for(;0<J;){var yt=J-1>>>1,St=q[yt];if(0<c(St,st))q[yt]=st,q[J]=St,J=yt;else break t}}function a(q){return q.length===0?null:q[0]}function r(q){if(q.length===0)return null;var st=q[0],J=q.pop();if(J!==st){q[0]=J;t:for(var yt=0,St=q.length,Vt=St>>>1;yt<Vt;){var ne=2*(yt+1)-1,Me=q[ne],U=ne+1,Z=q[U];if(0>c(Me,J))U<St&&0>c(Z,Me)?(q[yt]=Z,q[U]=J,yt=U):(q[yt]=Me,q[ne]=J,yt=ne);else if(U<St&&0>c(Z,J))q[yt]=Z,q[U]=J,yt=U;else break t}}return st}function c(q,st){var J=q.sortIndex-st.sortIndex;return J!==0?J:q.id-st.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],_=[],v=1,g=null,y=3,M=!1,A=!1,N=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,z=typeof setImmediate<"u"?setImmediate:null;function w(q){for(var st=a(_);st!==null;){if(st.callback===null)r(_);else if(st.startTime<=q)r(_),st.sortIndex=st.expirationTime,e(p,st);else break;st=a(_)}}function V(q){if(N=!1,w(q),!A)if(a(p)!==null)A=!0,H||(H=!0,nt());else{var st=a(_);st!==null&&ht(V,st.startTime-q)}}var H=!1,I=-1,O=5,R=-1;function T(){return S?!0:!(o.unstable_now()-R<O)}function L(){if(S=!1,H){var q=o.unstable_now();R=q;var st=!0;try{t:{A=!1,N&&(N=!1,P(I),I=-1),M=!0;var J=y;try{e:{for(w(q),g=a(p);g!==null&&!(g.expirationTime>q&&T());){var yt=g.callback;if(typeof yt=="function"){g.callback=null,y=g.priorityLevel;var St=yt(g.expirationTime<=q);if(q=o.unstable_now(),typeof St=="function"){g.callback=St,w(q),st=!0;break e}g===a(p)&&r(p),w(q)}else r(p);g=a(p)}if(g!==null)st=!0;else{var Vt=a(_);Vt!==null&&ht(V,Vt.startTime-q),st=!1}}break t}finally{g=null,y=J,M=!1}st=void 0}}finally{st?nt():H=!1}}}var nt;if(typeof z=="function")nt=function(){z(L)};else if(typeof MessageChannel<"u"){var lt=new MessageChannel,_t=lt.port2;lt.port1.onmessage=L,nt=function(){_t.postMessage(null)}}else nt=function(){x(L,0)};function ht(q,st){I=x(function(){q(o.unstable_now())},st)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):O=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(q){switch(y){case 1:case 2:case 3:var st=3;break;default:st=y}var J=y;y=st;try{return q()}finally{y=J}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(q,st){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var J=y;y=q;try{return st()}finally{y=J}},o.unstable_scheduleCallback=function(q,st,J){var yt=o.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?yt+J:yt):J=yt,q){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=J+St,q={id:v++,callback:st,priorityLevel:q,startTime:J,expirationTime:St,sortIndex:-1},J>yt?(q.sortIndex=J,e(_,q),a(p)===null&&q===a(_)&&(N?(P(I),I=-1):N=!0,ht(V,J-yt))):(q.sortIndex=St,e(p,q),A||M||(A=!0,H||(H=!0,nt()))),q},o.unstable_shouldYield=T,o.unstable_wrapCallback=function(q){var st=y;return function(){var J=y;y=st;try{return q.apply(this,arguments)}finally{y=J}}}})(ah)),ah}var J_;function UM(){return J_||(J_=1,ih.exports=NM()),ih.exports}var sh={exports:{}},wn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $_;function LM(){if($_)return wn;$_=1;var o=Rp();function e(v){var g="https://react.dev/errors/"+v;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)g+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+v+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var r={d:{f:a,r:function(){throw Error(e(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},c=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,g,y){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:M==null?null:M===d?d:""+M,children:v,containerInfo:g,implementation:y}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _(v,g){if(v==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return wn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,wn.browser=function(v){return{$$typeof:f,_reason:v}},wn.createPortal=function(v,g){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return h(v,g,null,y)},wn.flushSync=function(v){var g=p.T,y=r.p;try{if(p.T=null,r.p=2,v)return v()}finally{p.T=g,r.p=y,r.d.f()}},wn.preconnect=function(v,g){typeof v=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,r.d.C(v,g))},wn.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},wn.preinit=function(v,g){if(typeof v=="string"&&g&&typeof g.as=="string"){var y=g.as,M=_(y,g.crossOrigin),A=typeof g.integrity=="string"?g.integrity:void 0,N=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;y==="style"?r.d.S(v,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:M,integrity:A,fetchPriority:N}):y==="script"&&r.d.X(v,{crossOrigin:M,integrity:A,fetchPriority:N,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},wn.preinitModule=function(v,g){if(typeof v=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var y=_(g.as,g.crossOrigin);r.d.M(v,{crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&r.d.M(v)},wn.preload=function(v,g){if(typeof v=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var y=g.as,M=_(y,g.crossOrigin);r.d.L(v,y,{crossOrigin:M,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},wn.preloadModule=function(v,g){if(typeof v=="string")if(g){var y=_(g.as,g.crossOrigin);r.d.m(v,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else r.d.m(v)},wn.requestFormReset=function(v){r.d.r(v)},wn.unstable_batchedUpdates=function(v,g){return v(g)},wn.useFormState=function(v,g,y){return p.H.useFormState(v,g,y)},wn.useFormStatus=function(){return p.H.useHostTransitionStatus()},wn.version="19.3.1",wn}var tv;function OM(){if(tv)return sh.exports;tv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),sh.exports=LM(),sh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ev;function zM(){if(ev)return sl;ev=1;var o=UM(),e=Rp(),a=OM();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)n+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,i=n;i&&!i.alternate;)n=i,(n.flags&4098)!==0&&(t=n.return),i=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(r(188))}function _(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var i=t,s=n;;){var l=i.return;if(l===null)break;var u=l.alternate;if(u===null){if(s=l.return,s!==null){i=s;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===i)return p(l),t;if(u===s)return p(l),n;u=u.sibling}throw Error(r(188))}if(i.return!==s.return)i=l,s=u;else{for(var m=!1,E=l.child;E;){if(E===i){m=!0,i=l,s=u;break}if(E===s){m=!0,s=l,i=u;break}E=E.sibling}if(!m){for(E=u.child;E;){if(E===i){m=!0,i=u,s=l;break}if(E===s){m=!0,s=u,i=l;break}E=E.sibling}if(!m)throw Error(r(189))}}if(i.alternate!==s)throw Error(r(190))}if(i.tag!==3)throw Error(r(188));return i.stateNode.current===i?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function g(t,n,i,s,l,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,s,l,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,i,s,l,u))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function A(t){var n=[null,null],i=y(t);return i===null||N(n,t,i.child,{foundSelf:!1}),n}function N(t,n,i,s){for(;i!==null;){if(i===n)s.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(s.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&N(t,n,i.child,s))return!0;i=i.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var x=null,P=null;function z(t,n,i){return t===i?!0:t===n?(x=t,!0):!1}function w(t,n,i){return t===i?(P=t,!1):t===n?(P!==null&&(x=t),!0):!1}function V(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function H(t,n,i){for(var s=0,l=t;l;l=i(l))s++;l=0;for(var u=n;u;u=i(u))l++;for(;0<s-l;)t=i(t),s--;for(;0<l-s;)n=i(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=i(t),n=i(n)}return null}var I=Object.assign,O=Symbol.for("react.element"),R=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),L=Symbol.for("react.fragment"),nt=Symbol.for("react.strict_mode"),lt=Symbol.for("react.profiler"),_t=Symbol.for("react.consumer"),ht=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),st=Symbol.for("react.suspense"),J=Symbol.for("react.suspense_list"),yt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Vt=Symbol.for("react.activity"),ne=Symbol.for("react.legacy_hidden"),Me=Symbol.for("react.memo_cache_sentinel"),U=Symbol.for("react.view_transition"),Z=Symbol.for("react.recoverable"),mt=Symbol.iterator;function ut(t){return t===null||typeof t!="object"?null:(t=mt&&t[mt]||t["@@iterator"],typeof t=="function"?t:null)}var bt=Symbol.for("react.client.reference");function Dt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===bt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case L:return"Fragment";case lt:return"Profiler";case nt:return"StrictMode";case st:return"Suspense";case J:return"SuspenseList";case Vt:return"Activity";case U:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case T:return"Portal";case ht:return t.displayName||"Context";case _t:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case yt:return n=t.displayName||null,n!==null?n:Dt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return Dt(t(n))}catch{}}return null}var Ft=Array.isArray,Tt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,At=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Le={pending:!1,data:null,method:null,action:null},j=[],dn=-1;function ae(t){return{current:t}}function Qt(t){0>dn||(t.current=j[dn],j[dn]=null,dn--)}function Rt(t,n){dn++,j[dn]=t.current,t.current=n}var ve=ae(null),Yt=ae(null),B=ae(null),b=ae(null);function it(t,n){switch(Rt(B,n),Rt(Yt,t),Rt(ve,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?n_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=n_(n),t=i_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Qt(ve),Rt(ve,t)}function gt(){Qt(ve),Qt(Yt),Qt(B)}function xt(t){var n=t.memoizedState;n!==null&&(Lr._currentValue=n.memoizedState,Rt(b,t)),n=ve.current;var i=i_(n,t.type);n!==i&&(Rt(Yt,t),Rt(ve,i))}function pt(t){Yt.current===t&&(Qt(ve),Qt(Yt)),b.current===t&&(Qt(b),Lr._currentValue=Le)}var kt,Ot;function Pt(t){if(kt===void 0)try{throw Error()}catch(i){var n=i.stack.trim().match(/\n( *(at )?)/);kt=n&&n[1]||"",Ot=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+kt+t+Ot}var he=!1;function Et(t,n){if(!t||he)return"";he=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var dt=function(){throw Error()};if(Object.defineProperty(dt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(dt,[])}catch(Ct){var k=Ct}Reflect.construct(t,[],dt)}else{try{dt.call()}catch(Ct){k=Ct}dt=!1;try{var et=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),dt=!0,new t}finally{dt&&(et!==void 0?Object.defineProperty(t.prototype,"props",et):delete t.prototype.props)}}}else{try{throw Error()}catch(Ct){k=Ct}(dt=t())&&typeof dt.catch=="function"&&dt.catch(function(){})}}catch(Ct){if(Ct&&k&&typeof Ct.stack=="string")return[Ct.stack,k.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=s.DetermineComponentFrameRoot(),m=u[0],E=u[1];if(m&&E){var F=m.split(`
`),W=E.split(`
`);for(l=s=0;s<F.length&&!F[s].includes("DetermineComponentFrameRoot");)s++;for(;l<W.length&&!W[l].includes("DetermineComponentFrameRoot");)l++;if(s===F.length||l===W.length)for(s=F.length-1,l=W.length-1;1<=s&&0<=l&&F[s]!==W[l];)l--;for(;1<=s&&0<=l;s--,l--)if(F[s]!==W[l]){if(s!==1||l!==1)do if(s--,l--,0>l||F[s]!==W[l]){var at=`
`+F[s].replace(" at new "," at ");return t.displayName&&at.includes("<anonymous>")&&(at=at.replace("<anonymous>",t.displayName)),at}while(1<=s&&0<=l);break}}}finally{he=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?Pt(i):""}function jt(t,n){switch(t.tag){case 26:case 27:case 5:return Pt(t.type);case 16:return Pt("Lazy");case 13:return t.child!==n&&n!==null?Pt("Suspense Fallback"):Pt("Suspense");case 19:return Pt("SuspenseList");case 0:case 15:return Et(t.type,!1);case 11:return Et(t.type.render,!1);case 1:return Et(t.type,!0);case 31:return Pt("Activity");case 30:return Pt("ViewTransition");default:return""}}function Jt(t){try{var n="",i=null;do n+=jt(t,i),i=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var ee=Object.prototype.hasOwnProperty,Gt=o.unstable_scheduleCallback,de=o.unstable_cancelCallback,re=o.unstable_shouldYield,Fe=o.unstable_requestPaint,X=o.unstable_now,zt=o.unstable_getCurrentPriorityLevel,ct=o.unstable_ImmediatePriority,vt=o.unstable_UserBlockingPriority,Bt=o.unstable_NormalPriority,It=o.unstable_LowPriority,se=o.unstable_IdlePriority,Ke=o.log,gn=o.unstable_setDisableYieldValue,Ee=null,We=null;function _n(t){if(typeof Ke=="function"&&gn(t),We&&typeof We.setStrictMode=="function")try{We.setStrictMode(Ee,t)}catch{}}var Dn=Math.clz32?Math.clz32:ho,yl=Math.log,Ji=Math.LN2;function ho(t){return t>>>=0,t===0?32:31-(yl(t)/Ji|0)|0}var ds=256,hs=262144,$i=4194304;function Bi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ta(t,n,i){var s=t.pendingLanes;if(s===0)return 0;var l=0,u=t.suspendedLanes,m=t.pingedLanes;t=t.warmLanes;var E=s&134217727;return E!==0?(s=E&~u,s!==0?l=Bi(s):(m&=E,m!==0?l=Bi(m):i||(i=E&~t,i!==0&&(l=Bi(i))))):(E=s&~u,E!==0?l=Bi(E):m!==0?l=Bi(m):i||(i=s&~t,i!==0&&(l=Bi(i)))),l===0?0:n!==0&&n!==l&&(n&u)===0&&(u=l&-l,i=n&-n,u>=i||u===32&&(i&4194048)!==0)?n:l}function Aa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function po(t,n){(n&8)!==0&&(n|=n&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=n;0<i;){var s=31-Dn(i),l=1<<s;n|=t[s],i&=~l}return n}function Ru(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Sl(){var t=$i;return $i<<=1,($i&62914560)===0&&($i=4194304),t}function mo(t){for(var n=[],i=0;31>i;i++)n.push(t);return n}function ps(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Cu(t,n,i,s,l,u){var m=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var E=t.entanglements,F=t.expirationTimes,W=t.hiddenUpdates;for(i=m&~i;0<i;){var at=31-Dn(i),dt=1<<at;E[at]=0,F[at]=-1;var k=W[at];if(k!==null)for(W[at]=null,at=0;at<k.length;at++){var et=k[at];et!==null&&(et.lane&=-536870913)}i&=~dt}s!==0&&C(t,s,0),u!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=u&~(m&~n))}function C(t,n,i){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Dn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|i&261930}function K(t,n){var i=t.entangledLanes|=n;for(t=t.entanglements;i;){var s=31-Dn(i),l=1<<s;l&n|t[s]&n&&(t[s]|=n),i&=~l}}function rt(t,n){var i=n&-n;return i=(i&42)!==0?1:ot(i),(i&(t.suspendedLanes|n))!==0?0:i}function ot(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Q(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Mt(){var t=At.p;return t!==0?t:(t=window.event,t===void 0?32:H_(t.type))}function Nt(t,n){var i=At.p;try{return At.p=t,n()}finally{At.p=i}}var Ut=Math.random().toString(36).slice(2),wt="__reactFiber$"+Ut,qt="__reactProps$"+Ut,$t="__reactContainer$"+Ut,Kt="__reactEvents$"+Ut,Te="__reactListeners$"+Ut,we="__reactHandles$"+Ut,$e="__reactResources$"+Ut,He="__reactMarker$"+Ut,pe="__reactLoad$"+Ut;function Zt(t){delete t[wt],delete t[qt],delete t[Te],delete t[we]}function Ze(t){var n;if(n=t[wt])return n;for(var i=t.parentNode;i;){if(n=i[$t]||i[wt]){if(i=n.alternate,n.child!==null||i!==null&&i.child!==null)for(t=y_(t);t!==null;){if(i=t[wt])return i;t=y_(t)}return n}t=i,i=t.parentNode}return null}function me(t){if(t=t[wt]||t[$t]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function En(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function Kn(t){var n=t[$e];return n||(n=t[$e]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function De(t){t[He]=!0}function Ra(t){t[pe]=void 0}var Xe=new Set,zn={};function rn(t,n){en(t,n),en(t+"Capture",n)}function en(t,n){for(zn[t]=n,t=0;t<n.length;t++)Xe.add(n[t])}var Nn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ks={},Pi={};function Yx(t){return ee.call(Pi,t)?!0:ee.call(Ks,t)?!1:Nn.test(t)?Pi[t]=!0:(Ks[t]=!0,!1)}var Ne=!1;function Vp(){var t=Ne;return Ne=!1,t}function Ml(t,n,i){if(Yx(n))if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,i)}}function El(t,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,i)}}function ea(t,n,i,s){if(s===null)t.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(n,i,s)}}function Qn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function jp(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Wx(t,n,i){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,u=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(m){i=""+m,u.call(this,m)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return i},setValue:function(m){i=""+m},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function wu(t){if(!t._valueTracker){var n=jp(t)?"checked":"value";t._valueTracker=Wx(t,n,""+t[n])}}function Xp(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var i=n.getValue(),s="";return t&&(s=jp(t)?t.checked?"true":"false":t.value),t=s,t!==i?(n.setValue(t),!0):!1}var Zx=/[\n"\\]/g;function ui(t){return t.replace(Zx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Du(t,n,i,s,l,u,m,E){t.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?t.type=m:t.removeAttribute("type"),n!=null?m==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Qn(n)):t.value!==""+Qn(n)&&(t.value=""+Qn(n)):m!=="submit"&&m!=="reset"||t.removeAttribute("value"),n!=null?m==="number"&&t.value==n?Nu(t,Qn(t.value)):Nu(t,Qn(n)):i!=null?Nu(t,Qn(i)):s!=null&&t.removeAttribute("value"),l==null&&u!=null&&(t.defaultChecked=!!u),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+Qn(E):t.removeAttribute("name")}function kp(t,n,i,s,l,u,m,E){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||i!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){wu(t);return}i=i!=null?""+Qn(i):"",n=n!=null?""+Qn(n):i,E||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=E?t.checked:!!s,t.defaultChecked=!!s,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(t.name=m),wu(t)}function Nu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Qs(t,n,i,s){if(t=t.options,n){n={};for(var l=0;l<i.length;l++)n["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=n.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&s&&(t[i].defaultSelected=!0)}else{for(i=""+Qn(i),n=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function qp(t,n,i){if(n!=null&&(n=""+Qn(n),n!==t.value&&(t.value=n),i==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=i!=null?""+Qn(i):""}function Yp(t,n,i,s){if(n==null){if(s!=null){if(i!=null)throw Error(r(92));if(Ft(s)){if(1<s.length)throw Error(r(93));s=s[0]}i=s}i==null&&(i=""),n=i}i=Qn(n),t.defaultValue=i,s=t.textContent,s===i&&s!==""&&s!==null&&(t.value=s),wu(t)}function Js(t,n){if(n){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=n;return}}t.textContent=n}var Kx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Wp(t,n,i){var s=n.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,i):typeof i!="number"||i===0||Kx.has(n)?n==="float"?t.cssFloat=i:t[n]=(""+i).trim():t[n]=i+"px"}function Zp(t,n,i){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,i!=null){for(var s in i)!i.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",Ne=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&i[l]!==s&&(Wp(t,l,s),Ne=!0)}else for(var u in n)n.hasOwnProperty(u)&&Wp(t,u,n[u])}function Uu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Qx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Jx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Tl(t){return Jx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ii(){}var Lu=null;function Ou(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var $s=null,tr=null;function Kp(t){var n=me(t);if(n&&(t=n.stateNode)){var i=t[qt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Du(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),n=i.name,i.type==="radio"&&n!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+ui(""+n)+'"][type="radio"]'),n=0;n<i.length;n++){var s=i[n];if(s!==t&&s.form===t.form){var l=s[qt]||null;if(!l)throw Error(r(90));Du(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<i.length;n++)s=i[n],s.form===t.form&&Xp(s)}break t;case"textarea":qp(t,i.value,i.defaultValue);break t;case"select":n=i.value,n!=null&&Qs(t,!!i.multiple,n,!1)}}}var zu=!1;function Qp(t,n,i){if(zu)return t(n,i);zu=!0;try{var s=t(n);return s}finally{if(zu=!1,($s!==null||tr!==null)&&(Tc(),$s&&(n=$s,t=tr,tr=$s=null,Kp(n),t)))for(n=0;n<t.length;n++)Kp(t[n])}}function go(t,n){var i=t.stateNode;if(i===null)return null;var s=i[qt]||null;if(s===null)return null;i=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(r(231,n,typeof i));return i}var na=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Bu=!1;if(na)try{var _o={};Object.defineProperty(_o,"passive",{get:function(){Bu=!0}}),window.addEventListener("test",_o,_o),window.removeEventListener("test",_o,_o)}catch{Bu=!1}var Ca=null,Pu=null,bl=null;function Jp(){if(bl)return bl;var t,n=Pu,i=n.length,s,l="value"in Ca?Ca.value:Ca.textContent,u=l.length;for(t=0;t<i&&n[t]===l[t];t++);var m=i-t;for(s=1;s<=m&&n[i-s]===l[u-s];s++);return bl=l.slice(t,1<s?1-s:void 0)}function Al(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Rl(){return!0}function $p(){return!1}function Bn(t){function n(i,s,l,u,m){this._reactName=i,this._targetInst=l,this.type=s,this.nativeEvent=u,this.target=m,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(i=t[E],this[E]=i?i(u):u[E]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Rl:$p,this.isPropagationStopped=$p,this}return I(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Rl)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Rl)},persist:function(){},isPersistent:Rl}),n}var wa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Cl=Bn(wa),vo=I({},wa,{view:0,detail:0}),$x=Bn(vo),Iu,Fu,xo,wl=I({},vo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Gu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==xo&&(xo&&t.type==="mousemove"?(Iu=t.screenX-xo.screenX,Fu=t.screenY-xo.screenY):Fu=Iu=0,xo=t),Iu)},movementY:function(t){return"movementY"in t?t.movementY:Fu}}),tm=Bn(wl),ty=I({},wl,{dataTransfer:0}),ey=Bn(ty),ny=I({},vo,{relatedTarget:0}),Hu=Bn(ny),iy=I({},wa,{animationName:0,elapsedTime:0,pseudoElement:0}),ay=Bn(iy),sy=I({},wa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),ry=Bn(sy),oy=I({},wa,{data:0}),em=Bn(oy),ly={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},uy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function fy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=uy[t])?!!n[t]:!1}function Gu(){return fy}var dy=I({},vo,{key:function(t){if(t.key){var n=ly[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Al(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?cy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Gu,charCode:function(t){return t.type==="keypress"?Al(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Al(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),hy=Bn(dy),py=I({},wl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),nm=Bn(py),my=I({},wa,{submitter:0}),gy=Bn(my),_y=I({},vo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Gu}),vy=Bn(_y),xy=I({},wa,{propertyName:0,elapsedTime:0,pseudoElement:0}),yy=Bn(xy),Sy=I({},wl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),My=Bn(Sy),Ey=I({},wa,{newState:0,oldState:0,source:0}),Ty=Bn(Ey),by=[9,13,27,32],Vu=na&&"CompositionEvent"in window,yo=null;na&&"documentMode"in document&&(yo=document.documentMode);var Ay=na&&"TextEvent"in window&&!yo,im=na&&(!Vu||yo&&8<yo&&11>=yo),am=" ",sm=!1;function rm(t,n){switch(t){case"keyup":return by.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function om(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var er=!1;function Ry(t,n){switch(t){case"compositionend":return om(n);case"keypress":return n.which!==32?null:(sm=!0,am);case"textInput":return t=n.data,t===am&&sm?null:t;default:return null}}function Cy(t,n){if(er)return t==="compositionend"||!Vu&&rm(t,n)?(t=Jp(),bl=Pu=Ca=null,er=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return im&&n.locale!=="ko"?null:n.data;default:return null}}var wy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function lm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!wy[t.type]:n==="textarea"}function cm(t,n,i,s){$s?tr?tr.push(s):tr=[s]:$s=s,n=Dc(n,"onChange"),0<n.length&&(i=new Cl("onChange","change",null,i,s),t.push({event:i,listeners:n}))}var So=null,Mo=null;function Dy(t){K0(t,0)}function Dl(t){var n=En(t);if(Xp(n))return t}function um(t,n){if(t==="change")return n}var fm=!1;if(na){var ju;if(na){var Xu="oninput"in document;if(!Xu){var dm=document.createElement("div");dm.setAttribute("oninput","return;"),Xu=typeof dm.oninput=="function"}ju=Xu}else ju=!1;fm=ju&&(!document.documentMode||9<document.documentMode)}function hm(){So&&(So.detachEvent("onpropertychange",pm),Mo=So=null)}function pm(t){if(t.propertyName==="value"&&Dl(Mo)){var n=[];cm(n,Mo,t,Ou(t)),Qp(Dy,n)}}function Ny(t,n,i){t==="focusin"?(hm(),So=n,Mo=i,So.attachEvent("onpropertychange",pm)):t==="focusout"&&hm()}function Uy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Dl(Mo)}function Ly(t,n){if(t==="click")return Dl(n)}function Oy(t,n){if(t==="input"||t==="change")return Dl(n)}function zy(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Jn=typeof Object.is=="function"?Object.is:zy;function Eo(t,n){if(Jn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var i=Object.keys(t),s=Object.keys(n);if(i.length!==s.length)return!1;for(s=0;s<i.length;s++){var l=i[s];if(!ee.call(n,l)||!Jn(t[l],n[l]))return!1}return!0}function ku(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function mm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function gm(t,n){var i=mm(t);t=0;for(var s;i;){if(i.nodeType===3){if(s=t+i.textContent.length,t<=n&&s>=n)return{node:i,offset:n-t};t=s}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=mm(i)}}function _m(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?_m(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function vm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=ku(t.document);n instanceof t.HTMLIFrameElement;){try{var i=typeof n.contentWindow.location.href=="string"}catch{i=!1}if(i)t=n.contentWindow;else break;n=ku(t.document)}return n}function qu(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var By=na&&"documentMode"in document&&11>=document.documentMode,nr=null,Yu=null,To=null,Wu=!1;function xm(t,n,i){var s=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Wu||nr==null||nr!==ku(s)||(s=nr,"selectionStart"in s&&qu(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),To&&Eo(To,s)||(To=s,s=Dc(Yu,"onSelect"),0<s.length&&(n=new Cl("onSelect","select",null,n,i),t.push({event:n,listeners:s}),n.target=nr)))}function ms(t,n){var i={};return i[t.toLowerCase()]=n.toLowerCase(),i["Webkit"+t]="webkit"+n,i["Moz"+t]="moz"+n,i}var ir={animationend:ms("Animation","AnimationEnd"),animationiteration:ms("Animation","AnimationIteration"),animationstart:ms("Animation","AnimationStart"),transitionrun:ms("Transition","TransitionRun"),transitionstart:ms("Transition","TransitionStart"),transitioncancel:ms("Transition","TransitionCancel"),transitionend:ms("Transition","TransitionEnd")},Zu={},ym={};na&&(ym=document.createElement("div").style,"AnimationEvent"in window||(delete ir.animationend.animation,delete ir.animationiteration.animation,delete ir.animationstart.animation),"TransitionEvent"in window||delete ir.transitionend.transition);function gs(t){if(Zu[t])return Zu[t];if(!ir[t])return t;var n=ir[t],i;for(i in n)if(n.hasOwnProperty(i)&&i in ym)return Zu[t]=n[i];return t}var Sm=gs("animationend"),Mm=gs("animationiteration"),Em=gs("animationstart"),Py=gs("transitionrun"),Iy=gs("transitionstart"),Fy=gs("transitioncancel"),Tm=gs("transitionend"),bm=new Map,Ku="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ku.push("scrollEnd");function Si(t,n){bm.set(t,n),rn(n,[t])}var Hy=0;function ia(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=bi.identifierPrefix;var i=Hy++;return t="_"+t+"t_"+i.toString(32)+"_",n.autoName=t}function Am(t){if(t==null||typeof t=="string")return t;var n=null,i=Er;if(i!==null)for(var s=0;s<i.length;s++){var l=t[i[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function aa(t,n){return t=Am(t),n=Am(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Nl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},fi=[],ar=0,Qu=0;function Ul(){for(var t=ar,n=Qu=ar=0;n<t;){var i=fi[n];fi[n++]=null;var s=fi[n];fi[n++]=null;var l=fi[n];fi[n++]=null;var u=fi[n];if(fi[n++]=null,s!==null&&l!==null){var m=s.pending;m===null?l.next=l:(l.next=m.next,m.next=l),s.pending=l}u!==0&&Rm(i,l,u)}}function Ll(t,n,i,s){fi[ar++]=t,fi[ar++]=n,fi[ar++]=i,fi[ar++]=s,Qu|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function Ju(t,n,i,s){return Ll(t,n,i,s),Ol(t)}function _s(t,n){return Ll(t,null,null,n),Ol(t)}function Rm(t,n,i){t.lanes|=i;var s=t.alternate;s!==null&&(s.lanes|=i);for(var l=!1,u=t.return;u!==null;)u.childLanes|=i,s=u.alternate,s!==null&&(s.childLanes|=i),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(l=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,l&&n!==null&&(l=31-Dn(i),t=u.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=i|536870912),u):null}function Ol(t){if(50<qo)throw qo=0,Ec=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var sr={};function Gy(t,n,i,s){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vn(t,n,i,s){return new Gy(t,n,i,s)}function $u(t){return t=t.prototype,!(!t||!t.isReactComponent)}function sa(t,n){var i=t.alternate;return i===null?(i=Vn(t.tag,n,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=n,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,n=t.dependencies,i.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function Cm(t,n){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,n=i.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function zl(t,n,i,s,l,u){var m=0;if(s=t,typeof s=="function")$u(s)&&(m=1);else if(typeof s=="string")m=mM(t,i,ve.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Vt:return t=Vn(31,i,n,l),t.elementType=Vt,t.lanes=u,t;case L:return vs(i.children,l,u,n);case nt:m=8,l|=24;break;case lt:return t=Vn(12,i,n,l|2),t.elementType=lt,t.lanes=u,t;case st:return t=Vn(13,i,n,l),t.elementType=st,t.lanes=u,t;case J:return t=Vn(19,i,n,l),t.elementType=J,t.lanes=u,t;case ne:case U:return t=l|32,t=Vn(30,i,n,t),t.elementType=U,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case ht:m=10;break t;case _t:m=9;break t;case q:m=11;break t;case yt:m=14;break t;case St:m=16,s=null;break t}m=29,i=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Vn(m,i,n,l),n.elementType=t,n.type=s,n.lanes=u,n}function vs(t,n,i,s){return t=Vn(7,t,s,n),t.lanes=i,t}function tf(t,n,i){return t=Vn(6,t,null,n),t.lanes=i,t}function wm(t){var n=Vn(18,null,null,0);return n.stateNode=t,n}function ef(t,n,i){return n=Vn(4,t.children!==null?t.children:[],t.key,n),n.lanes=i,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Dm=new WeakMap;function di(t,n){if(typeof t=="object"&&t!==null){var i=Dm.get(t);return i!==void 0?i:(n={value:t,source:n,stack:Jt(n)},Dm.set(t,n),n)}return{value:t,source:n,stack:Jt(n)}}var rr=[],or=0,Bl=null,bo=0,hi=[],pi=0,Da=null,Fi=1,Hi="";function ra(t,n){rr[or++]=bo,rr[or++]=Bl,Bl=t,bo=n}function Nm(t,n,i){hi[pi++]=Fi,hi[pi++]=Hi,hi[pi++]=Da,Da=t;var s=Fi;t=Hi;var l=32-Dn(s)-1;s&=~(1<<l),i+=1;var u=32-Dn(n)+l;if(30<u){var m=l-l%5;u=(s&(1<<m)-1).toString(32),s>>=m,l-=m,Fi=1<<32-Dn(n)+l|i<<l|s,Hi=u+t}else Fi=1<<u|i<<l|s,Hi=t}function Pl(t){t.return!==null&&(ra(t,1),Nm(t,1,0))}function nf(t){for(;t===Bl;)Bl=rr[--or],rr[or]=null,bo=rr[--or],rr[or]=null;for(;t===Da;)Da=hi[--pi],hi[pi]=null,Hi=hi[--pi],hi[pi]=null,Fi=hi[--pi],hi[pi]=null}function Um(t,n){hi[pi++]=Fi,hi[pi++]=Hi,hi[pi++]=Da,Fi=n.id,Hi=n.overflow,Da=t}var vn=null,qe=null,fe=!1,Na=null,mi=!1,af=Error(r(519));function Ua(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ao(di(n,t)),af}function Lm(t){var n=t.stateNode,i=t.type,s=t.memoizedProps;switch(n[wt]=t,n[qt]=s,i){case"dialog":_e("cancel",n),_e("close",n);break;case"iframe":case"object":case"embed":_e("load",n);break;case"video":case"audio":for(i=0;i<Wo.length;i++)_e(Wo[i],n);break;case"source":_e("error",n);break;case"img":case"image":case"link":_e("error",n),_e("load",n);break;case"details":_e("toggle",n);break;case"input":_e("invalid",n),kp(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":_e("invalid",n);break;case"textarea":_e("invalid",n),Yp(n,s.value,s.defaultValue,s.children)}i=s.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||n.textContent===""+i||s.suppressHydrationWarning===!0||t_(n.textContent,i)?(s.popover!=null&&(_e("beforetoggle",n),_e("toggle",n)),s.onScroll!=null&&_e("scroll",n),s.onScrollEnd!=null&&_e("scrollend",n),s.onClick!=null&&(n.onclick=Ii),n=!0):n=!1,n||Ua(t,!0)}function Il(t){for(vn=t.return;vn;)switch(vn.tag){case 5:case 31:case 13:mi=!1;return;case 27:case 3:mi=!0;return;default:vn=vn.return}}function lr(t){if(t!==vn)return!1;if(!fe)return Il(t),fe=!0,!1;var n=t.tag,i;if((i=n!==3&&n!==27)&&((i=n===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Od(t.type,t.memoizedProps)),i=!i),i&&qe&&Ua(t),Il(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));qe=x_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));qe=x_(t)}else n===27?(n=qe,Wa(t.type)?(t=jd,jd=null,qe=t):qe=n):qe=vn?_i(t.stateNode.nextSibling):null;return!0}function xs(){qe=vn=null,fe=!1}function sf(){var t=Na;return t!==null&&(kn===null?kn=t:kn.push.apply(kn,t),Na=null),t}function Ao(t){Na===null?Na=[t]:Na.push(t)}var rf=ae(null),ys=null,oa=null;function La(t,n,i){Rt(rf,n._currentValue),n._currentValue=i}function la(t){t._currentValue=rf.current,Qt(rf)}function Fl(t,n,i){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===i)break;t=t.return}}function of(t,n,i,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var u=l.dependencies;if(u!==null){var m=l.child;u=u.firstContext;t:for(;u!==null;){var E=u;u=l;for(var F=0;F<n.length;F++)if(E.context===n[F]){u.lanes|=i,E=u.alternate,E!==null&&(E.lanes|=i),Fl(u.return,i,t),s||(m=null);break t}u=E.next}}else if(l.tag===18){if(m=l.return,m===null)throw Error(r(341));m.lanes|=i,u=m.alternate,u!==null&&(u.lanes|=i),Fl(m,i,t),m=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,m=l.alternate,m!==null&&(m.lanes|=i),Fl(l.return,i,t),m=l.child,m=m!==null?m.sibling:null):m=l.child;if(m!==null)m.return=l;else for(m=l;m!==null;){if(m===t){m=null;break}if(l=m.sibling,l!==null){l.return=m.return,m=l;break}m=m.return}l=m}}function Ss(t,n,i,s){t=null;for(var l=n,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var m=l.alternate;if(m===null)throw Error(r(387));if(m=m.memoizedProps,m!==null){var E=l.type;Jn(l.pendingProps.value,m.value)||(t!==null?t.push(E):t=[E])}}else if(l===b.current){if(m=l.alternate,m===null)throw Error(r(387));m.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Lr):t=[Lr])}l=l.return}return t!==null&&of(n,t,i,s),n.flags|=262144,t!==null}function Hl(t){for(t=t.firstContext;t!==null;){if(!Jn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ms(t){ys=t,oa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Tn(t){return Om(ys,t)}function Gl(t,n){return ys===null&&Ms(t),Om(t,n)}function Om(t,n){var i=n._currentValue;if(n={context:n,memoizedValue:i,next:null},oa===null){if(t===null)throw Error(r(308));oa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else oa=oa.next=n;return i}var Vy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(i,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(i){return i()})}},jy=o.unstable_scheduleCallback,Xy=o.unstable_NormalPriority,on={$$typeof:ht,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function lf(){return{controller:new Vy,data:new Map,refCount:0}}function Ro(t){t.refCount--,t.refCount===0&&jy(Xy,function(){t.controller.abort()})}function zm(t,n){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];i.indexOf(s)===-1&&i.push(s)}}}var Co=null;function ky(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var wo=null,cf=0,Es=0,cr=null;function qy(t,n){if(wo===null){var i=wo=[];cf=0,Es=bd(),cr={status:"pending",value:void 0,then:function(s){i.push(s)}}}return cf++,n.then(Bm,Bm),n}function Bm(){if(--cf===0&&(Co=null,wo!==null)){cr!==null&&(cr.status="fulfilled");var t=wo;wo=null,Es=0,cr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Yy(t,n){var i=[],s={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<i.length;l++)(0,i[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),s}var Pm=Tt.S;Tt.S=function(t,n){if(w0=X(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&qy(t,n),Co!==null)for(var i=Rr;i!==null;)zm(i,Co),i=i.next;if(i=t.types,i!==null){for(var s=Rr;s!==null;)zm(s,i),s=s.next;if(Es!==0){s=Co,s===null&&(s=Co=[]);for(var l=0;l<i.length;l++){var u=i[l];s.indexOf(u)===-1&&s.push(u)}}}Pm!==null&&Pm(t,n)};var Ts=ae(null);function uf(){var t=Ts.current;return t!==null?t:ke.pooledCache}function Vl(t,n){n===null?Rt(Ts,Ts.current):Rt(Ts,n.pool)}function Im(){var t=uf();return t===null?null:{parent:on._currentValue,pool:t}}var ur=Error(r(460)),ff=Error(r(474)),jl=Error(r(542)),Xl={then:function(){}};function Fm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Hm(t,n,i){switch(i=t[i],i===void 0?t.push(n):i!==n&&(n.then(Ii,Ii),n=i),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Vm(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Ii,Ii);else{if(t=ke,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Vm(t),t}throw As=n,ur}}function bs(t){try{var n=t._init;return n(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(As=i,ur):i}}var As=null;function Gm(){if(As===null)throw Error(r(459));var t=As;return As=null,t}function Vm(t){if(t===ur||t===jl)throw Error(r(483))}var fr=null,Do=0;function kl(t){var n=Do;return Do+=1,fr===null&&(fr=[]),Hm(fr,t,n)}function Oa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function ql(t,n){throw n.$$typeof===O?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function jm(t){function n(Y,G){if(t){var $=Y.deletions;$===null?(Y.deletions=[G],Y.flags|=16):$.push(G)}}function i(Y,G){if(!t)return null;for(;G!==null;)n(Y,G),G=G.sibling;return null}function s(Y){for(var G=new Map;Y!==null;)Y.key===null?G.set(Y.index,Y):G.set(Y.key,Y),Y=Y.sibling;return G}function l(Y,G){return Y=sa(Y,G),Y.index=0,Y.sibling=null,Y}function u(Y,G,$){return Y.index=$,t?($=Y.alternate,$!==null?($=$.index,$<G?(Y.flags|=2,G):$):(Y.flags|=134217730,G)):(Y.flags|=1048576,G)}function m(Y){return t&&Y.alternate===null&&(Y.flags|=134217730),Y}function E(Y,G,$,ft){return G===null||G.tag!==6?(G=tf($,Y.mode,ft),G.return=Y,G):(G=l(G,$),G.return=Y,G)}function F(Y,G,$,ft){var Ht=$.type;return Ht===L?(Y=at(Y,G,$.props.children,ft,$.key),Oa(Y,$),Y):G!==null&&(G.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===St&&bs(Ht)===G.type)?(G=l(G,$.props),Oa(G,$),G.return=Y,G):(G=zl($.type,$.key,$.props,null,Y.mode,ft),Oa(G,$),G.return=Y,G)}function W(Y,G,$,ft){return G===null||G.tag!==4||G.stateNode.containerInfo!==$.containerInfo||G.stateNode.implementation!==$.implementation?(G=ef($,Y.mode,ft),G.return=Y,G):(G=l(G,$.children||[]),G.return=Y,G)}function at(Y,G,$,ft,Ht){return G===null||G.tag!==7?(G=vs($,Y.mode,ft,Ht),G.return=Y,G):(G=l(G,$),G.return=Y,G)}function dt(Y,G,$){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=tf(""+G,Y.mode,$),G.return=Y,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case R:return $=zl(G.type,G.key,G.props,null,Y.mode,$),Oa($,G),$.return=Y,$;case T:return G=ef(G,Y.mode,$),G.return=Y,G;case St:return G=bs(G),dt(Y,G,$)}if(Ft(G)||ut(G))return G=vs(G,Y.mode,$,null),G.return=Y,G;if(typeof G.then=="function")return dt(Y,kl(G),$);if(G.$$typeof===ht)return dt(Y,Gl(Y,G),$);ql(Y,G)}return null}function k(Y,G,$,ft){var Ht=G!==null?G.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return Ht!==null?null:E(Y,G,""+$,ft);if(typeof $=="object"&&$!==null){switch($.$$typeof){case R:return $.key===Ht?F(Y,G,$,ft):null;case T:return $.key===Ht?W(Y,G,$,ft):null;case St:return $=bs($),k(Y,G,$,ft)}if(Ft($)||ut($))return Ht!==null?null:at(Y,G,$,ft,null);if(typeof $.then=="function")return k(Y,G,kl($),ft);if($.$$typeof===ht)return k(Y,G,Gl(Y,$),ft);ql(Y,$)}return null}function et(Y,G,$,ft,Ht){if(typeof ft=="string"&&ft!==""||typeof ft=="number"||typeof ft=="bigint")return Y=Y.get($)||null,E(G,Y,""+ft,Ht);if(typeof ft=="object"&&ft!==null){switch(ft.$$typeof){case R:return Y=Y.get(ft.key===null?$:ft.key)||null,F(G,Y,ft,Ht);case T:return Y=Y.get(ft.key===null?$:ft.key)||null,W(G,Y,ft,Ht);case St:return ft=bs(ft),et(Y,G,$,ft,Ht)}if(Ft(ft)||ut(ft))return Y=Y.get($)||null,at(G,Y,ft,Ht,null);if(typeof ft.then=="function")return et(Y,G,$,kl(ft),Ht);if(ft.$$typeof===ht)return et(Y,G,$,Gl(G,ft),Ht);ql(G,ft)}return null}function Ct(Y,G,$,ft){for(var Ht=null,ye=null,Wt=G,te=G=0,un=null;Wt!==null&&te<$.length;te++){Wt.index>te?(un=Wt,Wt=null):un=Wt.sibling;var Re=k(Y,Wt,$[te],ft);if(Re===null){Wt===null&&(Wt=un);break}t&&Wt&&Re.alternate===null&&n(Y,Wt),G=u(Re,G,te),ye===null?Ht=Re:ye.sibling=Re,ye=Re,Wt=un}if(te===$.length)return i(Y,Wt),fe&&ra(Y,te),Ht;if(Wt===null){for(;te<$.length;te++)Wt=dt(Y,$[te],ft),Wt!==null&&(G=u(Wt,G,te),ye===null?Ht=Wt:ye.sibling=Wt,ye=Wt);return fe&&ra(Y,te),Ht}for(Wt=s(Wt);te<$.length;te++)un=et(Wt,Y,te,$[te],ft),un!==null&&(t&&(Re=un.alternate,Re!==null&&Wt.delete(Re.key===null?te:Re.key)),G=u(un,G,te),ye===null?Ht=un:ye.sibling=un,ye=un);return t&&Wt.forEach(function($a){return n(Y,$a)}),fe&&ra(Y,te),Ht}function Xt(Y,G,$,ft){if($==null)throw Error(r(151));for(var Ht=null,ye=null,Wt=G,te=G=0,un=null,Re=$.next();Wt!==null&&!Re.done;te++,Re=$.next()){Wt.index>te?(un=Wt,Wt=null):un=Wt.sibling;var $a=k(Y,Wt,Re.value,ft);if($a===null){Wt===null&&(Wt=un);break}t&&Wt&&$a.alternate===null&&n(Y,Wt),G=u($a,G,te),ye===null?Ht=$a:ye.sibling=$a,ye=$a,Wt=un}if(Re.done)return i(Y,Wt),fe&&ra(Y,te),Ht;if(Wt===null){for(;!Re.done;te++,Re=$.next())Re=dt(Y,Re.value,ft),Re!==null&&(G=u(Re,G,te),ye===null?Ht=Re:ye.sibling=Re,ye=Re);return fe&&ra(Y,te),Ht}for(Wt=s(Wt);!Re.done;te++,Re=$.next())Re=et(Wt,Y,te,Re.value,ft),Re!==null&&(t&&(un=Re.alternate,un!==null&&Wt.delete(un.key===null?te:un.key)),G=u(Re,G,te),ye===null?Ht=Re:ye.sibling=Re,ye=Re);return t&&Wt.forEach(function(RM){return n(Y,RM)}),fe&&ra(Y,te),Ht}function le(Y,G,$,ft){if(typeof $=="object"&&$!==null&&$.type===L&&$.key===null&&$.props.ref===void 0&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case R:t:{for(var Ht=$.key;G!==null;){if(G.key===Ht){if(Ht=$.type,Ht===L){if(G.tag===7){i(Y,G.sibling),ft=l(G,$.props.children),Oa(ft,$),ft.return=Y,Y=ft;break t}}else if(G.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===St&&bs(Ht)===G.type){i(Y,G.sibling),ft=l(G,$.props),Oa(ft,$),ft.return=Y,Y=ft;break t}i(Y,G);break}else n(Y,G);G=G.sibling}$.type===L?(ft=vs($.props.children,Y.mode,ft,$.key),Oa(ft,$),ft.return=Y,Y=ft):(ft=zl($.type,$.key,$.props,null,Y.mode,ft),Oa(ft,$),ft.return=Y,Y=ft)}return m(Y);case T:t:{for(Ht=$.key;G!==null;){if(G.key===Ht)if(G.tag===4&&G.stateNode.containerInfo===$.containerInfo&&G.stateNode.implementation===$.implementation){i(Y,G.sibling),ft=l(G,$.children||[]),ft.return=Y,Y=ft;break t}else{i(Y,G);break}else n(Y,G);G=G.sibling}ft=ef($,Y.mode,ft),ft.return=Y,Y=ft}return m(Y);case St:return $=bs($),le(Y,G,$,ft)}if(Ft($))return Ct(Y,G,$,ft);if(ut($)){if(Ht=ut($),typeof Ht!="function")throw Error(r(150));return $=Ht.call($),Xt(Y,G,$,ft)}if(typeof $.then=="function")return le(Y,G,kl($),ft);if($.$$typeof===ht)return le(Y,G,Gl(Y,$),ft);ql(Y,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,G!==null&&G.tag===6?(i(Y,G.sibling),ft=l(G,$),ft.return=Y,Y=ft):(i(Y,G),ft=tf($,Y.mode,ft),ft.return=Y,Y=ft),m(Y)):i(Y,G)}return function(Y,G,$,ft){try{Do=0;var Ht=le(Y,G,$,ft);return fr=null,Ht}catch(Wt){if(Wt===ur||Wt===jl)throw Wt;var ye=Vn(29,Wt,null,Y.mode);return ye.lanes=ft,ye.return=Y,ye}finally{}}}var Rs=jm(!0),Xm=jm(!1),za=!1;function df(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function hf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ba(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Pa(t,n,i){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Oe&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=Ol(t),Rm(t,null,i),n}return Ll(t,s,n,i),Ol(t)}function No(t,n,i){if(n=n.updateQueue,n!==null&&(n=n.shared,(i&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,i|=s,n.lanes=i,K(t,i)}}function pf(t,n){var i=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,i===s)){var l=null,u=null;if(i=i.firstBaseUpdate,i!==null){do{var m={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};u===null?l=u=m:u=u.next=m,i=i.next}while(i!==null);u===null?l=u=n:u=u.next=n}else l=u=n;i={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:s.shared,callbacks:s.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=n:t.next=n,i.lastBaseUpdate=n}var mf=!1;function Uo(){if(mf){var t=cr;if(t!==null)throw t}}function Lo(t,n,i,s){mf=!1;var l=t.updateQueue;za=!1;var u=l.firstBaseUpdate,m=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var F=E,W=F.next;F.next=null,m===null?u=W:m.next=W,m=F;var at=t.alternate;at!==null&&(at=at.updateQueue,E=at.lastBaseUpdate,E!==m&&(E===null?at.firstBaseUpdate=W:E.next=W,at.lastBaseUpdate=F))}if(u!==null){var dt=l.baseState;m=0,at=W=F=null,E=u;do{var k=E.lane&-536870913,et=k!==E.lane;if(et?(xe&k)===k:(s&k)===k){k!==0&&k===Es&&(mf=!0),at!==null&&(at=at.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Ct=t,Xt=E;k=n;var le=i;switch(Xt.tag){case 1:if(Ct=Xt.payload,typeof Ct=="function"){dt=Ct.call(le,dt,k);break t}dt=Ct;break t;case 3:Ct.flags=Ct.flags&-65537|128;case 0:if(Ct=Xt.payload,k=typeof Ct=="function"?Ct.call(le,dt,k):Ct,k==null)break t;dt=I({},dt,k);break t;case 2:za=!0}}k=E.callback,k!==null&&(t.flags|=64,et&&(t.flags|=8192),et=l.callbacks,et===null?l.callbacks=[k]:et.push(k))}else et={lane:k,tag:E.tag,payload:E.payload,callback:E.callback,next:null},at===null?(W=at=et,F=dt):at=at.next=et,m|=k;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;et=E,E=et.next,et.next=null,l.lastBaseUpdate=et,l.shared.pending=null}}while(!0);at===null&&(F=dt),l.baseState=F,l.firstBaseUpdate=W,l.lastBaseUpdate=at,u===null&&(l.shared.lanes=0),Xa|=m,t.lanes=m,t.memoizedState=dt}}function km(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function qm(t,n){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)km(i[t],n)}var Ia=ae(null),Yl=ae(0);function Ym(t,n){t=ha,Rt(Yl,t),Rt(Ia,n),ha=t|n.baseLanes}function gf(){Rt(Yl,ha),Rt(Ia,Ia.current)}function _f(){ha=Yl.current,Qt(Ia),Qt(Yl)}var bn=ae(null),Un=null;function Fa(t){var n=t.alternate;Rt(An,An.current&1),Rt(bn,t),Un===null&&(n===null||Ia.current!==null||n.memoizedState!==null)&&(Un=t)}function vf(t){Rt(An,An.current),Rt(bn,t),Un===null&&(Un=t)}function Wm(t){t.tag===22?(Rt(An,An.current),Rt(bn,t),Un===null&&(Un=t)):Ha()}function Ha(){Rt(An,An.current),Rt(bn,bn.current)}function $n(t){Qt(bn),Un===t&&(Un=null),Qt(An)}var An=ae(0);function Oo(t,n){Rt(bn,bn.current),Rt(An,n)}function xf(t){Qt(An),Qt(bn),Un===t&&(Un=null)}function Wl(t){for(var n=t;n!==null;){if(n.tag===13){var i=n.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Gd(i)||Vd(i)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ca=0,oe=null,Ge=null,ln=null,Zl=!1,dr=!1,Cs=!1,Kl=0,zo=0,hr=null,Wy=0;function nn(){throw Error(r(321))}function yf(t,n){if(n===null)return!1;for(var i=0;i<n.length&&i<t.length;i++)if(!Jn(t[i],n[i]))return!1;return!0}function Sf(t,n,i,s,l,u){return ca=u,oe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Tt.H=t===null||t.memoizedState===null?Ng:Ug,Cs=!1,u=i(s,l),Cs=!1,dr&&(u=Km(n,i,s,l)),Zm(t),u}function Zm(t){Tt.H=ic;var n=Ge!==null&&Ge.next!==null;if(ca=0,ln=Ge=oe=null,Zl=!1,zo=0,hr=null,n)throw Error(r(300));t===null||cn||(t=t.dependencies,t!==null&&Hl(t)&&(cn=!0))}function Km(t,n,i,s){oe=t;var l=0;do{if(dr&&(hr=null),zo=0,dr=!1,25<=l)throw Error(r(301));if(l+=1,ln=Ge=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Tt.H=nS,u=n(i,s)}while(dr);return u}function Zy(){var t=Tt.H,n=t.useState()[0];return n=typeof n.then=="function"?Bo(n):n,t=t.useState()[0],(Ge!==null?Ge.memoizedState:null)!==t&&(oe.flags|=1024),n}function Mf(){var t=Kl!==0;return Kl=0,t}function Ef(t,n,i){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~i}function Tf(t){if(Zl){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Zl=!1}ca=0,ln=Ge=oe=null,dr=!1,zo=Kl=0,hr=null}function Pn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?oe.memoizedState=ln=t:ln=ln.next=t,ln}function sn(){if(Ge===null){var t=oe.alternate;t=t!==null?t.memoizedState:null}else t=Ge.next;var n=ln===null?oe.memoizedState:ln.next;if(n!==null)ln=n,Ge=t;else{if(t===null)throw oe.alternate===null?Error(r(467)):Error(r(310));Ge=t,t={memoizedState:Ge.memoizedState,baseState:Ge.baseState,baseQueue:Ge.baseQueue,queue:Ge.queue,next:null},ln===null?oe.memoizedState=ln=t:ln=ln.next=t}return ln}function Ql(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Bo(t){var n=zo;return zo+=1,hr===null&&(hr=[]),t=Hm(hr,t,n),n=oe,(ln===null?n.memoizedState:ln.next)===null&&(n=n.alternate,Tt.H=n===null||n.memoizedState===null?Ng:Ug),t}function Jl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Bo(t);if(t.$$typeof===Z)return;if(t.$$typeof===ht)return Tn(t)}throw Error(r(438,String(t)))}function bf(t){var n=null,i=oe.updateQueue;if(i!==null&&(n=i.memoCache),n==null){var s=oe.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),i===null&&(i=Ql(),oe.updateQueue=i),i.memoCache=n,i=n.data[n.index],i===void 0)for(i=n.data[n.index]=Array(t),s=0;s<t;s++)i[s]=Me;return n.index++,i}function ua(t,n){return typeof n=="function"?n(t):n}function $l(t){var n=sn();return Af(n,Ge,t)}function Af(t,n,i){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=i;var l=t.baseQueue,u=s.pending;if(u!==null){if(l!==null){var m=l.next;l.next=u.next,u.next=m}n.baseQueue=l=u,s.pending=null}if(u=t.baseState,l===null)t.memoizedState=u;else{n=l.next;var E=m=null,F=null,W=n,at=!1;do{var dt=W.lane&-536870913;if(dt!==W.lane?(xe&dt)===dt:(ca&dt)===dt){var k=W.revertLane;if(k===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null}),dt===Es&&(at=!0);else if((ca&k)===k){W=W.next,k===Es&&(at=!0);continue}else dt={lane:0,revertLane:W.revertLane,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},F===null?(E=F=dt,m=u):F=F.next=dt,oe.lanes|=k,Xa|=k;dt=W.action,Cs&&i(u,dt),u=W.hasEagerState?W.eagerState:i(u,dt)}else k={lane:dt,revertLane:W.revertLane,gesture:W.gesture,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},F===null?(E=F=k,m=u):F=F.next=k,oe.lanes|=dt,Xa|=dt;W=W.next}while(W!==null&&W!==n);if(F===null?m=u:F.next=E,!Jn(u,t.memoizedState)&&(cn=!0,at&&(i=cr,i!==null)))throw i;t.memoizedState=u,t.baseState=m,t.baseQueue=F,s.lastRenderedState=u}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Rf(t){var n=sn(),i=n.queue;if(i===null)throw Error(r(311));i.lastRenderedReducer=t;var s=i.dispatch,l=i.pending,u=n.memoizedState;if(l!==null){i.pending=null;var m=l=l.next;do u=t(u,m.action),m=m.next;while(m!==l);Jn(u,n.memoizedState)||(cn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),i.lastRenderedState=u}return[u,s]}function Qm(t,n,i){var s=oe,l=sn(),u=fe;if(u){if(i===void 0)throw Error(r(407));i=i()}else i=n();var m=!Jn((Ge||l).memoizedState,i);if(m&&(l.memoizedState=i,cn=!0),l=l.queue,Df(tg.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||m||ln!==null&&(ln.memoizedState.tag&1)!==0,pr(t?9:8,{destroy:void 0},$m.bind(null,s,l,i,n),null),t){if(s.flags|=2048,ke===null)throw Error(r(349));u||(ca&127)!==0||Jm(s,n,i)}return i}function Jm(t,n,i){t.flags|=16384,t={getSnapshot:n,value:i},n=oe.updateQueue,n===null?(n=Ql(),oe.updateQueue=n,n.stores=[t]):(i=n.stores,i===null?n.stores=[t]:i.push(t))}function $m(t,n,i,s){n.value=i,n.getSnapshot=s,eg(n)&&ng(t)}function tg(t,n,i){return i(function(){eg(n)&&ng(t)})}function eg(t){var n=t.getSnapshot;t=t.value;try{var i=n();return!Jn(t,i)}catch{return!0}}function ng(t){var n=_s(t,2);n!==null&&qn(n,t,2)}function Cf(t){var n=Pn();if(typeof t=="function"){var i=t;if(t=i(),Cs){_n(!0);try{i()}finally{_n(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ua,lastRenderedState:t},n}function ig(t,n,i,s){return t.baseState=i,Af(t,Ge,typeof s=="function"?s:ua)}function Ky(t,n,i,s,l){if(nc(t))throw Error(r(485));if(t=n.action,t!==null){var u={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){u.listeners.push(m)}};Tt.T!==null?i(!0):u.isTransition=!1,s(u),i=n.pending,i===null?(u.next=n.pending=u,ag(n,u)):(u.next=i.next,n.pending=i.next=u)}}function ag(t,n){var i=n.action,s=n.payload,l=t.state;if(n.isTransition){var u=Tt.T,m={};m.types=u!==null?u.types:null,Tt.T=m;try{var E=i(l,s),F=Tt.S;F!==null&&F(m,E),sg(t,n,E)}catch(W){wf(t,n,W)}finally{u!==null&&m.types!==null&&(u.types=m.types),Tt.T=u}}else try{u=i(l,s),sg(t,n,u)}catch(W){wf(t,n,W)}}function sg(t,n,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(s){rg(t,n,s)},function(s){return wf(t,n,s)}):rg(t,n,i)}function rg(t,n,i){n.status="fulfilled",n.value=i,og(n),t.state=i,n=t.pending,n!==null&&(i=n.next,i===n?t.pending=null:(i=i.next,n.next=i,ag(t,i)))}function wf(t,n,i){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=i,og(n),n=n.next;while(n!==s)}t.action=null}function og(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function lg(t,n){return n}function cg(t,n){if(fe){var i=ke.formState;if(i!==null){t:{var s=oe;if(fe){if(qe){e:{for(var l=qe,u=mi;l.nodeType!==8;){if(!u){l=null;break e}if(l=_i(l.nextSibling),l===null){l=null;break e}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){qe=_i(l.nextSibling),s=l.data==="F!";break t}}Ua(s)}s=!1}s&&(n=i[0])}}return i=Pn(),i.memoizedState=i.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:lg,lastRenderedState:n},i.queue=s,i=Cg.bind(null,oe,s),s.dispatch=i,s=Cf(!1),u=zf.bind(null,oe,!1,s.queue),s=Pn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,i=Ky.bind(null,oe,l,u,i),l.dispatch=i,s.memoizedState=t,[n,i,!1]}function ug(t){var n=sn();return fg(n,Ge,t)}function fg(t,n,i){if(n=Af(t,n,lg)[0],t=$l(ua)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Bo(n)}catch(m){throw m===ur?jl:m}else s=n;n=sn();var l=n.queue,u=l.dispatch;return i!==n.memoizedState&&(oe.flags|=2048,pr(9,{destroy:void 0},Qy.bind(null,l,i),null)),[s,u,t]}function Qy(t,n){t.action=n}function dg(t){var n=sn(),i=Ge;if(i!==null)return fg(n,i,t);sn(),n=n.memoizedState,i=sn();var s=i.queue.dispatch;return i.memoizedState=t,[n,s,!1]}function pr(t,n,i,s){return t={tag:t,create:i,deps:s,inst:n,next:null},n=oe.updateQueue,n===null&&(n=Ql(),oe.updateQueue=n),i=n.lastEffect,i===null?n.lastEffect=t.next=t:(s=i.next,i.next=t,t.next=s,n.lastEffect=t),t}function hg(){return sn().memoizedState}function tc(t,n,i,s){var l=Pn();oe.flags|=t,l.memoizedState=pr(1|n,{destroy:void 0},i,s===void 0?null:s)}function ec(t,n,i,s){var l=sn();s=s===void 0?null:s;var u=l.memoizedState.inst;Ge!==null&&s!==null&&yf(s,Ge.memoizedState.deps)?l.memoizedState=pr(n,u,i,s):(oe.flags|=t,l.memoizedState=pr(1|n,u,i,s))}function pg(t,n){tc(8390656,8,t,n)}function Df(t,n){ec(2048,8,t,n)}function Jy(t){oe.flags|=4;var n=oe.updateQueue;if(n===null)n=Ql(),oe.updateQueue=n,n.events=[t];else{var i=n.events;i===null?n.events=[t]:i.push(t)}}function mg(t){var n=sn().memoizedState;return Jy({ref:n,nextImpl:t}),function(){if((Oe&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function gg(t,n){return ec(4,2,t,n)}function _g(t,n){return ec(4,4,t,n)}function vg(t,n){if(typeof n=="function"){t=t();var i=n(t);return function(){typeof i=="function"?i():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function xg(t,n,i){i=i!=null?i.concat([t]):null,ec(4,4,vg.bind(null,n,t),i)}function Nf(){}function yg(t,n){var i=sn();n=n===void 0?null:n;var s=i.memoizedState;return n!==null&&yf(n,s[1])?s[0]:(i.memoizedState=[t,n],t)}function Sg(t,n){var i=sn();n=n===void 0?null:n;var s=i.memoizedState;if(n!==null&&yf(n,s[1]))return s[0];if(s=t(),Cs){_n(!0);try{t()}finally{_n(!1)}}return i.memoizedState=[s,n],s}function Uf(t,n,i){return i===void 0||(ca&1073741824)!==0&&(xe&261930)===0?t.memoizedState=n:(t.memoizedState=i,t=N0(),oe.lanes|=t,Xa|=t,i)}function Mg(t,n,i,s){return Jn(i,n)?i:Ia.current!==null?(t=Uf(t,i,s),Jn(t,n)||(cn=!0),t):(ca&106)===0||(ca&1073741824)!==0&&(xe&261930)===0?(cn=!0,t.memoizedState=i):(t=N0(),oe.lanes|=t,Xa|=t,n)}function Eg(t,n,i,s,l){var u=At.p;At.p=u!==0&&8>u?u:8;var m=Tt.T,E={};E.types=m!==null?m.types:null,Tt.T=E,zf(t,!1,n,i);try{var F=l(),W=Tt.S;if(W!==null&&W(E,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var at=Yy(F,s);Po(t,n,at,ii(t))}else Po(t,n,s,ii(t))}catch(dt){Po(t,n,{then:function(){},status:"rejected",reason:dt},ii())}finally{At.p=u,m!==null&&E.types!==null&&(m.types=E.types),Tt.T=m}}function $y(){}function Lf(t,n,i,s){if(t.tag!==5)throw Error(r(476));var l=Tg(t).queue;Eg(t,l,n,Le,i===null?$y:function(){return bg(t),i(s)})}function Tg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Le,baseState:Le,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ua,lastRenderedState:Le},next:null};var i={};return n.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ua,lastRenderedState:i},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function bg(t){var n=Tg(t);n.next===null&&(n=t.alternate.memoizedState),Po(t,n.next.queue,{},ii())}function Of(){return Tn(Lr)}function Ag(){return sn().memoizedState}function Rg(){return sn().memoizedState}function tS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var i=ii();t=Ba(i);var s=Pa(n,t,i);s!==null&&(qn(s,n,i),No(s,n,i)),n={cache:lf()},t.payload=n;return}n=n.return}}function eS(t,n,i){var s=ii();i={lane:s,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},nc(t)?wg(n,i):(i=Ju(t,n,i,s),i!==null&&(qn(i,t,s),Dg(i,n,s)))}function Cg(t,n,i){var s=ii();Po(t,n,i,s)}function Po(t,n,i,s){var l={lane:s,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(nc(t))wg(n,l);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var m=n.lastRenderedState,E=u(m,i);if(l.hasEagerState=!0,l.eagerState=E,Jn(E,m))return Ll(t,n,l,0),ke===null&&Ul(),!1}catch{}finally{}if(i=Ju(t,n,l,s),i!==null)return qn(i,t,s),Dg(i,n,s),!0}return!1}function zf(t,n,i,s){if(s={lane:2,revertLane:bd(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},nc(t)){if(n)throw Error(r(479))}else n=Ju(t,i,s,2),n!==null&&qn(n,t,2)}function nc(t){var n=t.alternate;return t===oe||n!==null&&n===oe}function wg(t,n){dr=Zl=!0;var i=t.pending;i===null?n.next=n:(n.next=i.next,i.next=n),t.pending=n}function Dg(t,n,i){if((i&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,i|=s,n.lanes=i,K(t,i)}}var ic={readContext:Tn,use:Jl,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn,useEffectEvent:nn},Ng={readContext:Tn,use:Jl,useCallback:function(t,n){return Pn().memoizedState=[t,n===void 0?null:n],t},useContext:Tn,useEffect:pg,useImperativeHandle:function(t,n,i){i=i!=null?i.concat([t]):null,tc(4194308,4,vg.bind(null,n,t),i)},useLayoutEffect:function(t,n){return tc(4194308,4,t,n)},useInsertionEffect:function(t,n){tc(4,2,t,n)},useMemo:function(t,n){var i=Pn();n=n===void 0?null:n;var s=t();if(Cs){_n(!0);try{t()}finally{_n(!1)}}return i.memoizedState=[s,n],s},useReducer:function(t,n,i){var s=Pn();if(i!==void 0){var l=i(n);if(Cs){_n(!0);try{i(n)}finally{_n(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=eS.bind(null,oe,t),[s.memoizedState,t]},useRef:function(t){var n=Pn();return t={current:t},n.memoizedState=t},useState:function(t){t=Cf(t);var n=t.queue,i=Cg.bind(null,oe,n);return n.dispatch=i,[t.memoizedState,i]},useDebugValue:Nf,useDeferredValue:function(t,n){var i=Pn();return Uf(i,t,n)},useTransition:function(){var t=Cf(!1);return t=Eg.bind(null,oe,t.queue,!0,!1),Pn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,i){var s=oe,l=Pn();if(fe){if(i===void 0)throw Error(r(407));i=i()}else{if(i=n(),ke===null)throw Error(r(349));(xe&127)!==0||Jm(s,n,i)}l.memoizedState=i;var u={value:i,getSnapshot:n};return l.queue=u,pg(tg.bind(null,s,u,t),[t]),s.flags|=2048,pr(9,{destroy:void 0},$m.bind(null,s,u,i,n),null),i},useId:function(){var t=Pn(),n=ke.identifierPrefix;if(fe){var i=Hi,s=Fi;i=(s&~(1<<32-Dn(s)-1)).toString(32)+i,n="_"+n+"R_"+i,i=Kl++,0<i&&(n+="H"+i.toString(32)),n+="_"}else i=Wy++,n="_"+n+"r_"+i.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Of,useFormState:cg,useActionState:cg,useOptimistic:function(t){var n=Pn();n.memoizedState=n.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=i,n=zf.bind(null,oe,!0,i),i.dispatch=n,[t,n]},useMemoCache:bf,useCacheRefresh:function(){return Pn().memoizedState=tS.bind(null,oe)},useEffectEvent:function(t){var n=Pn(),i={impl:t};return n.memoizedState=i,function(){if((Oe&2)!==0)throw Error(r(440));return i.impl.apply(void 0,arguments)}}},Ug={readContext:Tn,use:Jl,useCallback:yg,useContext:Tn,useEffect:Df,useImperativeHandle:xg,useInsertionEffect:gg,useLayoutEffect:_g,useMemo:Sg,useReducer:$l,useRef:hg,useState:function(){return $l(ua)},useDebugValue:Nf,useDeferredValue:function(t,n){var i=sn();return Mg(i,Ge.memoizedState,t,n)},useTransition:function(){var t=$l(ua)[0],n=sn().memoizedState;return[typeof t=="boolean"?t:Bo(t),n]},useSyncExternalStore:Qm,useId:Ag,useHostTransitionStatus:Of,useFormState:ug,useActionState:ug,useOptimistic:function(t,n){var i=sn();return ig(i,Ge,t,n)},useMemoCache:bf,useCacheRefresh:Rg,useEffectEvent:mg},nS={readContext:Tn,use:Jl,useCallback:yg,useContext:Tn,useEffect:Df,useImperativeHandle:xg,useInsertionEffect:gg,useLayoutEffect:_g,useMemo:Sg,useReducer:Rf,useRef:hg,useState:function(){return Rf(ua)},useDebugValue:Nf,useDeferredValue:function(t,n){var i=sn();return Ge===null?Uf(i,t,n):Mg(i,Ge.memoizedState,t,n)},useTransition:function(){var t=Rf(ua)[0],n=sn().memoizedState;return[typeof t=="boolean"?t:Bo(t),n]},useSyncExternalStore:Qm,useId:Ag,useHostTransitionStatus:Of,useFormState:dg,useActionState:dg,useOptimistic:function(t,n){var i=sn();return Ge!==null?ig(i,Ge,t,n):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:bf,useCacheRefresh:Rg,useEffectEvent:mg};function Bf(t,n,i,s){n=t.memoizedState,i=i(s,n),i=i==null?n:I({},n,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Pf={enqueueSetState:function(t,n,i){t=t._reactInternals;var s=ii(),l=Ba(s);l.payload=n,i!=null&&(l.callback=i),n=Pa(t,l,s),n!==null&&(qn(n,t,s),No(n,t,s))},enqueueReplaceState:function(t,n,i){t=t._reactInternals;var s=ii(),l=Ba(s);l.tag=1,l.payload=n,i!=null&&(l.callback=i),n=Pa(t,l,s),n!==null&&(qn(n,t,s),No(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var i=ii(),s=Ba(i);s.tag=2,n!=null&&(s.callback=n),n=Pa(t,s,i),n!==null&&(qn(n,t,i),No(n,t,i))}};function Lg(t,n,i,s,l,u,m){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,u,m):n.prototype&&n.prototype.isPureReactComponent?!Eo(i,s)||!Eo(l,u):!0}function Og(t,n,i,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(i,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(i,s),n.state!==t&&Pf.enqueueReplaceState(n,n.state,null)}function ws(t,n){var i=n;if("ref"in n){i={};for(var s in n)s!=="ref"&&(i[s]=n[s])}if(t=t.defaultProps){i===n&&(i=I({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function zg(t){Nl(t)}function Bg(t){console.error(t)}function Pg(t){Nl(t)}function ac(t,n){try{var i=t.onUncaughtError;i(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function Ig(t,n,i){try{var s=t.onCaughtError;s(i.value,{componentStack:i.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function If(t,n,i){return i=Ba(i),i.tag=3,i.payload={element:null},i.callback=function(){ac(t,n)},i}function Fg(t){return t=Ba(t),t.tag=3,t}function Hg(t,n,i,s){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var u=s.value;t.payload=function(){return l(u)},t.callback=function(){Ig(n,i,s)}}var m=i.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(t.callback=function(){Ig(n,i,s),typeof l!="function"&&(ka===null?ka=new Set([this]):ka.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function iS(t,n,i,s,l){if(i.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=i.alternate,n!==null&&Ss(n,i,l,!0),i=bn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Un===null?bc():i.alternate===null&&an===0&&(an=3),i.flags&=-257,i.flags|=65536,i.lanes=l,s===Xl?i.flags|=16384:(n=i.updateQueue,n===null?i.updateQueue=new Set([s]):n.add(s),Md(t,s,l)),!1;case 22:return i.flags|=65536,s===Xl?i.flags|=16384:(n=i.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},i.updateQueue=n):(i=n.retryQueue,i===null?n.retryQueue=new Set([s]):i.add(s)),Md(t,s,l)),!1}throw Error(r(435,i.tag))}return Md(t,s,l),bc(),!1}if(fe)return n=bn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==af&&(t=Error(r(422),{cause:s}),Ao(di(t,i)))):(s!==af&&(n=Error(r(423),{cause:s}),Ao(di(n,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=di(s,i),l=If(t.stateNode,s,l),pf(t,l),an!==4&&(an=2)),!1;var u=Error(r(520),{cause:s});if(u=di(u,i),ko===null?ko=[u]:ko.push(u),an!==4&&(an=2),n===null)return!0;s=di(s,i),i=n;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=If(i.stateNode,s,t),pf(i,t),!1;case 1:if(n=i.type,u=i.stateNode,(i.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(ka===null||!ka.has(u))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Fg(l),Hg(l,t,i,s),pf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Ff=Error(r(461)),cn=!1;function hn(t,n,i,s){n.child=t===null?Xm(n,null,i,s):Rs(n,t.child,i,s)}function Gg(t,n,i,s,l){i=i.render;var u=n.ref;if("ref"in s){var m={};for(var E in s)E!=="ref"&&(m[E]=s[E])}else m=s;return Ms(n),s=Sf(t,n,i,m,u,l),E=Mf(),t!==null&&!cn?(Ef(t,n,l),fa(t,n,l)):(fe&&E&&Pl(n),n.flags|=1,hn(t,n,s,l),n.child)}function Vg(t,n,i,s,l){if(t===null){var u=i.type;return typeof u=="function"&&!$u(u)&&u.defaultProps===void 0&&i.compare===null?(n.tag=15,n.type=u,jg(t,n,u,s,l)):(t=zl(i.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!Yf(t,l)){var m=u.memoizedProps;if(i=i.compare,i=i!==null?i:Eo,i(m,s)&&t.ref===n.ref)return fa(t,n,l)}return n.flags|=1,t=sa(u,s),t.ref=n.ref,t.return=n,n.child=t}function jg(t,n,i,s,l){if(t!==null){var u=t.memoizedProps;if(Eo(u,s)&&t.ref===n.ref)if(cn=!1,n.pendingProps=s=u,Yf(t,l))(t.flags&131072)!==0&&(cn=!0);else return n.lanes=t.lanes,fa(t,n,l)}return Hf(t,n,i,s,l)}function Xg(t,n,i,s){var l=s.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|i:i,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~u}else s=0,n.child=null;return kg(t,n,u,i,s)}if((i&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Vl(n,u!==null?u.cachePool:null),u!==null?Ym(n,u):gf(),Wm(n);else return s=n.lanes=536870912,kg(t,n,u!==null?u.baseLanes|i:i,i,s)}else u!==null?(Vl(n,u.cachePool),Ym(n,u),Ha(),n.memoizedState=null):(t!==null&&Vl(n,null),gf(),Ha());return hn(t,n,l,i),n.child}function Io(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function kg(t,n,i,s,l){var u=uf();return u=u===null?null:{parent:on._currentValue,pool:u},n.memoizedState={baseLanes:i,cachePool:u},t!==null&&Vl(n,null),gf(),Wm(n),t!==null&&Ss(t,n,s,!0),n.childLanes=l,null}function sc(t,n){return n=rc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function qg(t,n,i){return Rs(n,t.child,null,i),t=sc(n,n.pendingProps),t.flags|=2,$n(n),n.memoizedState=null,t}function aS(t,n,i){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(fe){if(s.mode==="hidden")return t=sc(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Io(null,t);if(vf(n),(t=qe)?(t=v_(t,mi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Da!==null?{id:Fi,overflow:Hi}:null,retryLane:536870912,hydrationErrors:null},i=wm(t),i.return=n,n.child=i,vn=n,qe=null)):t=null,t===null)throw Ua(n);return n.lanes=536870912,null}return sc(n,s)}var u=t.memoizedState;if(u!==null){var m=u.dehydrated;if(vf(n),l)if(n.flags&256)n.flags&=-257,n=qg(t,n,i);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(cn||Ss(t,n,i,!1),l=(i&t.childLanes)!==0,cn||l){if(Ia.current===null){if(s=ke,s!==null&&(m=rt(s,i),m!==0&&m!==u.retryLane))throw u.retryLane=m,_s(t,m),qn(s,t,m),Ff;bc()}n=qg(t,n,i)}else t=u.treeContext,qe=_i(m.nextSibling),vn=n,fe=!0,Na=null,mi=!1,t!==null&&Um(n,t),n=sc(n,s),n.flags|=134221824;return n}return t=sa(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function mr(t,n){var i=n.ref;if(i===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(r(284));(t===null||t.ref!==i)&&(n.flags|=4194816)}}function Hf(t,n,i,s,l){return Ms(n),i=Sf(t,n,i,s,void 0,l),s=Mf(),t!==null&&!cn?(Ef(t,n,l),fa(t,n,l)):(fe&&s&&Pl(n),n.flags|=1,hn(t,n,i,l),n.child)}function Yg(t,n,i,s,l,u){return Ms(n),n.updateQueue=null,i=Km(n,s,i,l),Zm(t),s=Mf(),t!==null&&!cn?(Ef(t,n,u),fa(t,n,u)):(fe&&s&&Pl(n),n.flags|=1,hn(t,n,i,u),n.child)}function Wg(t,n,i,s,l){if(Ms(n),n.stateNode===null){var u=sr,m=i.contextType;typeof m=="object"&&m!==null&&(u=Tn(m)),u=new i(s,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Pf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=s,u.state=n.memoizedState,u.refs={},df(n),m=i.contextType,u.context=typeof m=="object"&&m!==null?Tn(m):sr,u.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(Bf(n,i,m,s),u.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(m=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),m!==u.state&&Pf.enqueueReplaceState(u,u.state,null),Lo(n,s,u,l),Uo(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){u=n.stateNode;var E=n.memoizedProps,F=ws(i,E);u.props=F;var W=u.context,at=i.contextType;m=sr,typeof at=="object"&&at!==null&&(m=Tn(at));var dt=i.getDerivedStateFromProps;at=typeof dt=="function"||typeof u.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,at||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(E||W!==m)&&Og(n,u,s,m),za=!1;var k=n.memoizedState;u.state=k,Lo(n,s,u,l),Uo(),W=n.memoizedState,E||k!==W||za?(typeof dt=="function"&&(Bf(n,i,dt,s),W=n.memoizedState),(F=za||Lg(n,i,F,s,k,W,m))?(at||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=W),u.props=s,u.state=W,u.context=m,s=F):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{u=n.stateNode,hf(t,n),m=n.memoizedProps,at=ws(i,m),u.props=at,dt=n.pendingProps,k=u.context,W=i.contextType,F=sr,typeof W=="object"&&W!==null&&(F=Tn(W)),E=i.getDerivedStateFromProps,(W=typeof E=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(m!==dt||k!==F)&&Og(n,u,s,F),za=!1,k=n.memoizedState,u.state=k,Lo(n,s,u,l),Uo();var et=n.memoizedState;m!==dt||k!==et||za||t!==null&&t.dependencies!==null&&Hl(t.dependencies)?(typeof E=="function"&&(Bf(n,i,E,s),et=n.memoizedState),(at=za||Lg(n,i,at,s,k,et,F)||t!==null&&t.dependencies!==null&&Hl(t.dependencies))?(W||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(s,et,F),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(s,et,F)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||m===t.memoizedProps&&k===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&k===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=et),u.props=s,u.state=et,u.context=F,s=at):(typeof u.componentDidUpdate!="function"||m===t.memoizedProps&&k===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&k===t.memoizedState||(n.flags|=1024),s=!1)}return u=s,mr(t,n),s=(n.flags&128)!==0,u||s?(u=n.stateNode,i=s&&typeof i.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&s?(n.child=Rs(n,t.child,null,l),n.child=Rs(n,null,i,l)):hn(t,n,i,l),n.memoizedState=u.state,t=n.child):t=fa(t,n,l),t}function Zg(t,n,i,s){return xs(),n.flags|=256,hn(t,n,i,s),n.child}var Gf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Vf(t){return{baseLanes:t,cachePool:Im()}}function jf(t,n,i){return t=t!==null?t.childLanes&~i:0,n&&(t|=ni),t}function Kg(t,n,i){var s=n.pendingProps,l=!1,u=(n.flags&128)!==0,m;if((m=u)||(m=t!==null&&t.memoizedState===null?!1:(An.current&2)!==0),m&&(l=!0,n.flags&=-129),m=(n.flags&32)!==0,n.flags&=-33,t===null){if(fe){if(l?Fa(n):Ha(),(t=qe)?(t=v_(t,mi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Da!==null?{id:Fi,overflow:Hi}:null,retryLane:536870912,hydrationErrors:null},i=wm(t),i.return=n,n.child=i,vn=n,qe=null)):t=null,t===null)throw Ua(n);return Vd(t)?n.lanes=32:n.lanes=536870912,null}return u=s.children,s=s.fallback,l?(Ha(),l=n.mode,u=rc({mode:"hidden",children:u},l),s=vs(s,l,i,null),u.return=n,s.return=n,u.sibling=s,n.child=u,s=n.child,s.memoizedState=Vf(i),s.childLanes=jf(t,m,i),n.memoizedState=Gf,Io(null,s)):(Fa(n),Xf(n,u))}var E=t.memoizedState;if(E!==null){var F=E.dehydrated;if(F!==null)return sS(t,n,u,m,s,F,E,i)}return l?(Ha(),l=s.fallback,u=n.mode,E=t.child,F=E.sibling,s=sa(E,{mode:"hidden",children:s.children}),s.subtreeFlags=E.subtreeFlags&1206910976,F!==null?l=sa(F,l):(l=vs(l,u,i,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,Io(null,s),s=n.child,l=t.child.memoizedState,l===null?l=Vf(i):(u=l.cachePool,u!==null?(E=on._currentValue,u=u.parent!==E?{parent:E,pool:E}:u):u=Im(),l={baseLanes:l.baseLanes|i,cachePool:u}),s.memoizedState=l,s.childLanes=jf(t,m,i),n.memoizedState=Gf,Io(t.child,s)):(Fa(n),i=t.child,t=i.sibling,i=sa(i,{mode:"visible",children:s.children}),i.return=n,i.sibling=null,t!==null&&(m=n.deletions,m===null?(n.deletions=[t],n.flags|=16):m.push(t)),n.child=i,n.memoizedState=null,i)}function Xf(t,n){return n=rc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function rc(t,n){return t=Vn(22,t,null,n),t.lanes=0,t}function oc(t,n,i){return Rs(n,t.child,null,i),t=Xf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function sS(t,n,i,s,l,u,m,E){if(i)return n.flags&256?(Fa(n),n.flags&=-257,oc(t,n,E)):n.memoizedState!==null?(Ha(),n.child=t.child,n.flags|=128,null):(Ha(),u=l.fallback,m=n.mode,l=rc({mode:"visible",children:l.children},m),u=vs(u,m,E,null),u.flags|=2,l.return=n,u.return=n,l.sibling=u,n.child=l,Rs(n,t.child,null,E),l=n.child,l.memoizedState=Vf(E),l.childLanes=jf(t,s,E),n.memoizedState=Gf,Io(null,l));if(Fa(n),Vd(u)){if(s=u.nextSibling&&u.nextSibling.dataset,s)var F=s.dgst;return s=F,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,Ao({value:l,source:null,stack:null})),oc(t,n,E)}if(cn||Ss(t,n,E,!1),s=(E&t.childLanes)!==0,cn||s){if(Ia.current!==null)return oc(t,n,E);if(s=ke,s!==null&&(l=rt(s,E),l!==0&&l!==m.retryLane))throw m.retryLane=l,_s(t,l),qn(s,t,l),Ff;return Gd(u)||bc(),oc(t,n,E)}return Gd(u)?(n.flags|=192,n.child=t.child,null):(t=m.treeContext,qe=_i(u.nextSibling),vn=n,fe=!0,Na=null,mi=!1,t!==null&&Um(n,t),n=Xf(n,l.children),n.flags|=134221824,n)}function Qg(t,n,i){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Fl(t.return,n,i)}function Jg(t){for(var n=null;t!==null;){var i=t.alternate;i!==null&&Wl(i)===null&&(n=t),t=t.sibling}return n}function lc(t,n,i,s,l,u){var m=t.memoizedState;m===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:i,tailMode:l,treeForkCount:u}:(m.isBackwards=n,m.rendering=null,m.renderingStartTime=0,m.last=s,m.tail=i,m.tailMode=l,m.treeForkCount=u)}function kf(t){var n=t.child;for(t.child=null;n!==null;){var i=n.sibling;n.sibling=t.child,t.child=n,n=i}}function qf(t,n,i){var s=n.pendingProps,l=s.revealOrder,u=s.tail;s=s.children;var m=An.current;if(n.flags&128)return Oo(n,m),null;var E=(m&2)!==0;if(E?(m=m&1|2,n.flags|=128):m&=1,Oo(n,m),l==="backwards"&&t!==null?(kf(t),hn(t,n,s,i),kf(t)):hn(t,n,s,i),s=fe?bo:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Qg(t,i,n);else if(t.tag===19)Qg(t,i,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=Jg(n.child),i===null?(l=n.child,n.child=null):(l=i.sibling,i.sibling=null,kf(n)),lc(n,!0,l,null,u,s);break;case"unstable_legacy-backwards":for(i=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&Wl(t)===null){n.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}lc(n,!0,i,null,u,s);break;case"together":lc(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:i=Jg(n.child),i===null?(l=n.child,n.child=null):(l=i.sibling,i.sibling=null),lc(n,!1,l,i,u,s)}return n.child}function $g(t,n,i){var s=n.pendingProps;return La(n,n.type,s.value),hn(t,n,s.children,i),n.child}function fa(t,n,i){if(t!==null&&(n.dependencies=t.dependencies),Xa|=n.lanes,(i&n.childLanes)===0)if(t!==null){if(Ss(t,n,i,!1),(i&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,i=sa(t,t.pendingProps),n.child=i,i.return=n;t.sibling!==null;)t=t.sibling,i=i.sibling=sa(t,t.pendingProps),i.return=n;i.sibling=null}return n.child}function Yf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Hl(t)))}function rS(t,n,i){switch(n.tag){case 3:it(n,n.stateNode.containerInfo),La(n,on,t.memoizedState.cache),xs();break;case 27:case 5:xt(n);break;case 4:it(n,n.stateNode.containerInfo);break;case 10:La(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,vf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Fa(n),n.flags|=128,null;s=Ss(t,n,i,!1);var l=n.child.childLanes;return s||(i&l)!==0?Kg(t,n,i):(Fa(n),t=fa(t,n,i),t!==null?t.sibling:null)}Fa(n);break;case 19:if(n.flags&128)return qf(t,n,i);if(l=(t.flags&128)!==0,s=(i&n.childLanes)!==0,s||(Ss(t,n,i,!1),s=(i&n.childLanes)!==0),l){if(s)return qf(t,n,i);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Oo(n,An.current),s)break;return null;case 22:return n.lanes=0,Xg(t,n,i,n.pendingProps);case 24:La(n,on,t.memoizedState.cache)}return fa(t,n,i)}function t0(t,n,i){if(t!==null)if(t.memoizedProps!==n.pendingProps)cn=!0;else{if(!Yf(t,i)&&(n.flags&128)===0)return cn=!1,rS(t,n,i);cn=(t.flags&131072)!==0}else cn=!1,fe&&(n.flags&1048576)!==0&&Nm(n,bo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=bs(n.elementType),n.type=t,typeof t=="function")$u(t)?(s=ws(t,s),n.tag=1,n=Wg(null,n,t,s,i)):(n.tag=0,n=Hf(null,n,t,s,i));else{if(t!=null){var l=t.$$typeof;if(l===q){n.tag=11,n=Gg(null,n,t,s,i);break t}else if(l===yt){n.tag=14,n=Vg(null,n,t,s,i);break t}else if(l===ht){n.tag=10,n.type=t,n=$g(null,n,i);break t}}throw n=Dt(t)||t,Error(r(306,n,""))}}return n;case 0:return Hf(t,n,n.type,n.pendingProps,i);case 1:return s=n.type,l=ws(s,n.pendingProps),Wg(t,n,s,l,i);case 3:t:{if(it(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var u=n.memoizedState;l=u.element,hf(t,n),Lo(n,s,null,i);var m=n.memoizedState;if(s=m.cache,La(n,on,s),s!==u.cache&&of(n,[on],i,!0),Uo(),s=m.element,u.isDehydrated)if(u={element:s,isDehydrated:!1,cache:m.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=Zg(t,n,s,i);break t}else if(s!==l){l=di(Error(r(424)),n),Ao(l),n=Zg(t,n,s,i);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(qe=_i(t.firstChild),vn=n,fe=!0,Na=null,mi=!0,i=Xm(n,null,s,i),n.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(xs(),s===l){n=fa(t,n,i);break t}hn(t,n,s,i)}n=n.child}return n;case 26:return mr(t,n),t===null?(i=b_(n.type,null,n.pendingProps,null))?n.memoizedState=i:fe||(n.stateNode=a_(n.type,n.pendingProps,B.current,n)):n.memoizedState=b_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return xt(n),t===null&&fe&&(s=n.stateNode=S_(n.type,n.pendingProps,B.current),vn=n,mi=!0,l=qe,Wa(n.type)?(jd=l,qe=_i(s.firstChild)):qe=l),hn(t,n,n.pendingProps.children,i),mr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&fe&&((l=s=qe)&&(s=tM(s,n.type,n.pendingProps,mi),s!==null?(n.stateNode=s,vn=n,qe=_i(s.firstChild),mi=!1,l=!0):l=!1),l||Ua(n)),xt(n),l=n.type,u=n.pendingProps,m=t!==null?t.memoizedProps:null,s=u.children,Od(l,u)?s=null:m!==null&&Od(l,m)&&(n.flags|=32),n.memoizedState!==null&&(l=Sf(t,n,Zy,null,null,i),Lr._currentValue=l),mr(t,n),hn(t,n,s,i),n.child;case 6:return t===null&&fe&&((t=i=qe)&&(i=eM(i,n.pendingProps,mi),i!==null?(n.stateNode=i,vn=n,qe=null,t=!0):t=!1),t||Ua(n)),null;case 13:return Kg(t,n,i);case 4:return it(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Rs(n,null,s,i):hn(t,n,s,i),n.child;case 11:return Gg(t,n,n.type,n.pendingProps,i);case 7:return s=n.pendingProps,mr(t,n),hn(t,n,s,i),n.child;case 8:return hn(t,n,n.pendingProps.children,i),n.child;case 12:return hn(t,n,n.pendingProps.children,i),n.child;case 10:return $g(t,n,i);case 9:return l=n.type._context,s=n.pendingProps.children,Ms(n),l=Tn(l),s=s(l),n.flags|=1,hn(t,n,s,i),n.child;case 14:return Vg(t,n,n.type,n.pendingProps,i);case 15:return jg(t,n,n.type,n.pendingProps,i);case 19:return qf(t,n,i);case 31:return aS(t,n,i);case 22:return Xg(t,n,i,n.pendingProps);case 24:return Ms(n),s=Tn(on),t===null?(l=uf(),l===null&&(l=ke,u=lf(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=i),l=u),n.memoizedState={parent:s,cache:l},df(n),La(n,on,l)):((t.lanes&i)!==0&&(hf(t,n),Lo(n,null,null,i),Uo()),l=t.memoizedState,u=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),La(n,on,s)):(s=u.cache,La(n,on,s),s!==l.cache&&of(n,[on],i,!0))),hn(t,n,n.pendingProps.children,i),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:fe&&Pl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:mr(t,n),hn(t,n,s.children,i),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function da(t){t.flags|=4}function Wf(t,n,i,s,l){var u;if((u=(t.mode&32)!==0)&&(u=i===null?w_(n,s):w_(n,s)&&(s.src!==i.src||s.srcSet!==i.srcSet)),u){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(z0())t.flags|=8192;else throw As=Xl,ff}else t.flags&=-16777217}function e0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!D_(n))if(z0())t.flags|=8192;else throw As=Xl,ff}function cc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Sl():536870912,t.lanes|=n,yr|=n)}function Fo(t,n){if(!fe)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t.tail=null:i.sibling=null}}function Ye(t){var n=t.alternate!==null&&t.alternate.child===t.child,i=0,s=0;if(n)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=i,n}function oS(t,n,i){var s=n.pendingProps;switch(nf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ye(n),null;case 1:return Ye(n),null;case 3:return i=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),la(on),gt(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(lr(n)?da(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,sf())),Ye(n),null;case 26:var l=n.type,u=n.memoizedState;return t===null?(da(n),u!==null?(Ye(n),e0(n,u)):(Ye(n),Wf(n,l,null,s,i))):u?u!==t.memoizedState?(da(n),Ye(n),e0(n,u)):(Ye(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&da(n),Ye(n),Wf(n,l,t,s,i)),null;case 27:if(pt(n),i=B.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&da(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ye(n),n.subtreeFlags&=-33554433,null}t=ve.current,lr(n)?Lm(n):(t=S_(l,s,i),n.stateNode=t,da(n))}return Ye(n),n.subtreeFlags&=-33554433,null;case 5:if(pt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&da(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ye(n),n.subtreeFlags&=-33554433,null}if(u=ve.current,lr(n))Lm(n);else{var m=Ko(B.current);switch(u){case 1:u=m.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=m.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=m.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof s.is=="string"?m.createElement("select",{is:s.is}):m.createElement("select"),s.multiple?u.multiple=!0:s.size&&(u.size=s.size);break;default:u=typeof s.is=="string"?m.createElement(l,{is:s.is}):m.createElement(l)}}u[wt]=n,u[qt]=s;t:for(m=n.child;m!==null;){if(m.tag===5||m.tag===6)u.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===n)break t;for(;m.sibling===null;){if(m.return===null||m.return===n)break t;m=m.return}m.sibling.return=m.return,m=m.sibling}n.stateNode=u;t:switch(Cn(u,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&da(n)}}return Ye(n),n.subtreeFlags&=-33554433,Wf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,i),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&da(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=B.current,lr(n)){if(t=n.stateNode,i=n.memoizedProps,s=null,l=vn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[wt]=n,t=!!(t.nodeValue===i||s!==null&&s.suppressHydrationWarning===!0||t_(t.nodeValue,i)),t||Ua(n,!0)}else t=Ko(t).createTextNode(s),t[wt]=n,n.stateNode=t}return Ye(n),null;case 31:if(i=n.memoizedState,t===null||t.memoizedState!==null){if(s=lr(n),i!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[wt]=n}else xs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ye(n),t=!1}else i=sf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return n.flags&256?($n(n),n):($n(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Ye(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=lr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[wt]=n}else xs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ye(n),l=!1}else l=sf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?($n(n),n):($n(n),null)}return $n(n),(n.flags&128)!==0?(n.lanes=i,n):(i=s!==null,t=t!==null&&t.memoizedState!==null,i&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),u=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(u=s.memoizedState.cachePool.pool),u!==l&&(s.flags|=2048)),i!==t&&i&&(n.child.flags|=8192),cc(n,n.updateQueue),Ye(n),null);case 4:return gt(),t===null&&wd(n.stateNode.containerInfo),n.flags|=67108864,Ye(n),null;case 10:return la(n.type),Ye(n),null;case 19:if(xf(n),s=n.memoizedState,s===null)return Ye(n),null;if(l=(n.flags&128)!==0,u=s.rendering,u===null)if(l)Fo(s,!1);else{if(an!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=Wl(t),u!==null){for(n.flags|=128,Fo(s,!1),t=u.updateQueue,n.updateQueue=t,cc(n,t),n.subtreeFlags=0,t=i,i=n.child;i!==null;)Cm(i,t),i=i.sibling;return Oo(n,An.current&1|2),fe&&ra(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&X()>Sc&&(n.flags|=128,l=!0,Fo(s,!1),n.lanes=4194304)}else{if(!l)if(t=Wl(u),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,cc(n,t),Fo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!u.alternate&&!fe)return Ye(n),null}else 2*X()-s.renderingStartTime>Sc&&i!==536870912&&(n.flags|=128,l=!0,Fo(s,!1),n.lanes=4194304);s.isBackwards?(u.sibling=n.child,n.child=u):(t=s.last,t!==null?t.sibling=u:n.child=u,s.last=u)}if(s.tail!==null){t=s.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=X(),t.sibling=null,u=An.current,u=l?u&1|2:u&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!i||fe?Oo(n,u):(i=u,Rt(bn,n),Rt(An,i),Un===null&&(Un=n)),fe&&ra(n,s.treeForkCount),t}return Ye(n),null;case 22:case 23:return $n(n),_f(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(i&536870912)!==0&&(n.flags&128)===0&&(Ye(n),n.subtreeFlags&6&&(n.flags|=8192)):Ye(n),i=n.updateQueue,i!==null&&cc(n,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==i&&(n.flags|=2048),t!==null&&Qt(Ts),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),n.memoizedState.cache!==i&&(n.flags|=2048),la(on),Ye(n),null;case 25:return null;case 30:return n.flags|=33554432,Ye(n),null}throw Error(r(156,n.tag))}function lS(t,n){switch(nf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return la(on),gt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return pt(n),null;case 31:if(n.memoizedState!==null){if($n(n),n.alternate===null)throw Error(r(340));xs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if($n(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));xs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return xf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return gt(),null;case 10:return la(n.type),null;case 22:case 23:return $n(n),_f(),t!==null&&Qt(Ts),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return la(on),null;case 25:return null;default:return null}}function n0(t,n){switch(nf(n),n.tag){case 3:la(on),gt();break;case 26:case 27:case 5:pt(n);break;case 4:gt();break;case 31:n.memoizedState!==null&&$n(n);break;case 13:$n(n);break;case 19:xf(n);break;case 10:la(n.type);break;case 22:case 23:$n(n),_f(),t!==null&&Qt(Ts);break;case 24:la(on)}}function Ho(t,n){try{var i=n.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var l=s.next;i=l;do{if((i.tag&t)===t){s=void 0;var u=i.create,m=i.inst;s=u(),m.destroy=s}i=i.next}while(i!==l)}}catch(E){Pe(n,n.return,E)}}function Ga(t,n,i){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var u=l.next;s=u;do{if((s.tag&t)===t){var m=s.inst,E=m.destroy;if(E!==void 0){m.destroy=void 0,l=n;var F=i,W=E;try{W()}catch(at){Pe(l,F,at)}}}s=s.next}while(s!==u)}}catch(at){Pe(n,n.return,at)}}function i0(t){var n=t.updateQueue;if(n!==null){var i=t.stateNode;try{qm(n,i)}catch(s){Pe(t,t.return,s)}}}function a0(t,n,i){i.props=ws(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(s){Pe(t,n,s)}}function Gi(t,n){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,u=ia(t.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=f_(u)),s=l.ref;break;case 7:if(t.stateNode===null){var m=new ai(t);g(t.child,!1,JS,m,void 0,void 0),t.stateNode=m}s=t.stateNode;break;default:s=t.stateNode}typeof i=="function"?t.refCleanup=i(s):i.current=s}}catch(E){Pe(t,n,E)}}function Rn(t,n){var i=t.ref,s=t.refCleanup;if(i!==null)if(typeof s=="function")try{s()}catch(l){Pe(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Pe(t,n,l)}else i.current=null}function uc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var i=0;i<n.length;i++)__(t.stateNode,n[i])}function s0(t){for(var n=t.return;n!==null&&(Kf(n)&&__(t.stateNode,n.stateNode),!Zf(n));)n=n.return}function Go(t){for(var n=t.return;n!==null&&(Kf(n)&&$S(t.stateNode,n.stateNode),!Zf(n));)n=n.return}function Zf(t){return t.tag===5||t.tag===3||t.tag===27}function Kf(t){return t&&t.tag===7&&t.stateNode!==null}function Qf(t){var n=t.type,i=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":i.autoFocus&&s.focus();break t;case"img":i.src?s.src=i.src:i.srcSet&&(s.srcset=i.srcSet)}}catch(l){Pe(t,t.return,l)}}function Jf(t,n,i){try{var s=t.stateNode;OS(s,t.type,i,n),s[qt]=n}catch(l){Pe(t,t.return,l)}}function r0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Wa(t.type)||t.tag===4}function $f(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||r0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Wa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function td(t,n,i,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,n):(n=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,n.appendChild(l),i=i._reactRootContainer,i!=null||n.onclick!==null||(n.onclick=Ii)),uc(t,s),Ne=!0;else if(l!==4&&(l===27&&(uc(t,s),s=null,Wa(t.type)&&(i=t.stateNode,n=null)),t=t.child,t!==null))for(td(t,n,i,s),t=t.sibling;t!==null;)td(t,n,i,s),t=t.sibling}function fc(t,n,i,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?i.insertBefore(l,n):i.appendChild(l),uc(t,s),Ne=!0;else if(l!==4&&(l===27&&(uc(t,s),s=null,Wa(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(fc(t,n,i,s),t=t.sibling;t!==null;)fc(t,n,i,s),t=t.sibling}function o0(t){var n=t.stateNode,i=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Cn(n,s,i),n[wt]=t,n[qt]=i}catch(u){Pe(t,t.return,u)}}var dc=!1,ti=null;function l0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(dc=!0)}var Vi=null;function c0(){var t=Vi;return Vi=null,t}var jn=0;function gr(t,n,i,s,l){return jn=0,u0(t.child,n,i,s,l)}function u0(t,n,i,s,l){for(var u=!1;t!==null;){if(t.tag===5){var m=t.stateNode;if(s!==null){var E=Pd(m);s.push(E),E.view&&(u=!0)}else u||Pd(m).view&&(u=!0);dc=!0,c_(m,jn===0?n:n+"_"+jn,i),jn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||u0(t.child,n,i,s,l)&&(u=!0));t=t.sibling}return u}function ji(t,n){for(;t!==null;)t.tag===5?u_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ji(t.child,n)),t=t.sibling}function hc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(hc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var i=n.name;n=aa(n.default,n.share),n!=="none"&&(gr(t,i,n,null,!1)||ji(t.child,!1))}t=t.sibling}}function ed(t,n){if(t.tag===30){var i=t.stateNode,s=t.memoizedProps,l=ia(s,i),u=aa(s.default,i.paired?s.share:s.enter);u!=="none"?gr(t,l,u,null,!1)?(hc(t),i.paired||n||Tr(t,s.onEnter)):ji(t.child,!1):hc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ed(t,n),t=t.sibling;else hc(t)}function nd(t){if(ti!==null&&ti.size!==0){var n=ti;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,s=i.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var u=aa(i.default,i.share);if(u!=="none"&&(gr(t,s,u,null,!1)?(u=t.stateNode,l.paired=u,u.paired=l,Tr(t,i.onShare)):ji(t.child,!1)),n.delete(s),n.size===0)break}}}nd(t)}t=t.sibling}}}function id(t){if(t.tag===30){var n=t.memoizedProps,i=ia(n,t.stateNode),s=ti!==null?ti.get(i):void 0,l=aa(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(gr(t,i,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,ti.delete(i),Tr(t,n.onShare)):Tr(t,n.onExit):ji(t.child,!1)),ti!==null&&nd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)id(t),t=t.sibling;else ti!==null&&nd(t)}function f0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,i=ia(n,t.stateNode);n=aa(n.default,n.update),t.flags&=-5,n!=="none"&&gr(t,i,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&f0(t);t=t.sibling}}function ad(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ji(t.child,!1))}ad(t)}t=t.sibling}}function pc(t){if(t.tag===30)t.stateNode.paired=null,ji(t.child,!1),ad(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)pc(t),t=t.sibling;else ad(t)}function d0(t){for(t=t.child;t!==null;)t.tag===30?ji(t.child,!1):(t.subtreeFlags&33554432)!==0&&d0(t),t=t.sibling}function sd(t,n,i,s,l,u,m){for(var E=!1;n!==null;){if(n.tag===5){var F=n.stateNode;if(u!==null&&jn<u.length){var W=u[jn],at=Pd(F);(W.view||at.view)&&(E=!0);var dt;if(dt=(t.flags&4)===0)if(at.clip)dt=!0;else{dt=W.rect;var k=at.rect;dt=dt.y!==k.y||dt.x!==k.x||dt.height!==k.height||dt.width!==k.width}dt&&(t.flags|=4),at.abs?at=!W.abs:(W=W.rect,at=at.rect,at=W.height!==at.height||W.width!==at.width),at&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&c_(F,jn===0?i:i+"_"+jn,l),E&&(t.flags&4)!==0||(Vi===null&&(Vi=[]),Vi.push(F,jn===0?s:s+"_"+jn,n.memoizedProps)),jn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&m?t.flags|=n.flags&32:sd(t,n.child,i,s,l,u,m)&&(E=!0));n=n.sibling}return E}function h0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,s=t.stateNode,l=ia(i,s),u=aa(i.default,i.update),m;m=t.memoizedState,t.memoizedState=null,s=t;var E=t.child;jn=0,l=sd(s,E,l,l,u,m,!1),(t.flags&4)!==0&&l&&Tr(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&h0(t);t=t.sibling}}var xn=!1,ze=!1,Xi=!1,rd=!1,p0=typeof WeakSet=="function"?WeakSet:Set,yn=null,ki=!1,Vo=!1,mc=!1,od=!1;function cS(t,n,i){if(t=t.containerInfo,Ud=Or,t=vm(t),qu(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var u=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{s.nodeType,m.nodeType}catch{s=null;break t}var E=0,F=-1,W=-1,at=0,dt=0,k=t,et=null;e:for(;;){for(var Ct;k!==s||u!==0&&k.nodeType!==3||(F=E+u),k!==m||l!==0&&k.nodeType!==3||(W=E+l),k.nodeType===3&&(E+=k.nodeValue.length),(Ct=k.firstChild)!==null;)et=k,k=Ct;for(;;){if(k===t)break e;if(et===s&&++at===u&&(F=E),et===m&&++dt===l&&(W=E),(Ct=k.nextSibling)!==null)break;k=et,et=k.parentNode}k=Ct}s=F===-1||W===-1?null:{start:F,end:W}}else s=null}s=s||{start:0,end:0}}else s=null;for(Ld={focusedElem:t,selectionRange:s},Or=!1,i=(i&335544064)===i,yn=n,n=i?9270:1024;yn!==null;){if(t=yn,i&&(s=t.deletions,s!==null))for(u=0;u<s.length;u++)i&&id(s[u]);if(t.alternate===null&&(t.flags&2)!==0)i&&l0(t),gc(i);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&i&&id(s),gc(i);continue}else if(s!==null&&s.memoizedState!==null){i&&l0(t),gc(i);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,yn=s):(i&&f0(t),gc(i))}}ti=null}function gc(t){for(;yn!==null;){var n=yn,i=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){i=void 0,l=s.memoizedProps,s=s.memoizedState;var u=n.stateNode;try{var m=ws(n.type,l);i=u.getSnapshotBeforeUpdate(m,s),u.__reactInternalSnapshotBeforeUpdate=i}catch(E){Pe(n,n.return,E)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,i=s.nodeType,i===9)Hd(s);else if(i===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Hd(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&s!==null&&(i=ia(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=aa(l.default,l.update),l!=="none"&&gr(s,i,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,yn=s;break}yn=n.return}}function m0(t,n,i){var s=i.flags;switch(i.tag){case 0:case 11:case 15:qi(t,i),s&4&&Ho(5,i);break;case 1:if(qi(t,i),s&4)if(t=i.stateNode,n===null)try{t.componentDidMount()}catch(m){Pe(i,i.return,m)}else{var l=ws(i.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(m){Pe(i,i.return,m)}}s&64&&i0(i),s&512&&Gi(i,i.return);break;case 3:if(qi(t,i),s&64&&(t=i.updateQueue,t!==null)){if(n=null,i.child!==null)switch(i.child.tag){case 27:case 5:n=i.child.stateNode;break;case 1:n=i.child.stateNode}try{qm(t,n)}catch(m){Pe(i,i.return,m)}}break;case 27:n===null&&s&4&&o0(i);case 26:case 5:qi(t,i),n===null&&s&4&&Qf(i),s&512&&Gi(i,i.return);break;case 12:qi(t,i);break;case 31:qi(t,i),s&4&&x0(t,i);break;case 13:qi(t,i),s&4&&y0(t,i),s&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=SS.bind(null,i),nM(t,i))));break;case 22:if(s=i.memoizedState!==null||xn,!s){var u=n!==null&&n.memoizedState!==null||ze;n=xn,l=ze,xn=s,(ze=u)&&!l?(s=2,(i.subtreeFlags&8772)!==0&&(s|=1),Ti(t,i,s)):qi(t,i),xn=n,ze=l}break;case 30:qi(t,i),s&512&&Gi(i,i.return);break;case 7:s&512&&Gi(i,i.return);default:qi(t,i)}}function ld(t,n){for(t=t.child;t!==null;)g0(t,n),t=t.sibling}function g0(t,n){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(n){var s=i.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,u=t.memoizedProps.style,m=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(F){Pe(t,t.return,F)}cd(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ne=!0}catch(F){Pe(t,t.return,F)}break;case 18:try{var E=t.stateNode;n?l_(E,!0):l_(t.stateNode,!1)}catch(F){Pe(t,t.return,F)}break;case 22:case 23:t.memoizedState===null&&ld(t,n);break;default:ld(t,n)}}function cd(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,s=n;switch(i.tag){case 4:g0(i,s);break t;case 22:i.memoizedState===null&&cd(i,s);break t;default:cd(i,s)}}t=t.sibling}}function _0(t){var n=t.alternate;n!==null&&(t.alternate=null,_0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Zt(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Qe=null,Xn=!1;function Mi(t,n,i){for(i=i.child;i!==null;)v0(t,n,i),i=i.sibling}function v0(t,n,i){if(We&&typeof We.onCommitFiberUnmount=="function")try{We.onCommitFiberUnmount(Ee,i)}catch{}switch(i.tag){case 26:ze||Rn(i,n),Mi(t,n,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!ze&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:ze||Rn(i,n),Go(i);var s=Qe,l=Xn;Wa(i.type)&&(Qe=i.stateNode,Xn=!1),Mi(t,n,i),M_(i.stateNode,i.type,i.memoizedProps),Qe=s,Xn=l;break;case 5:ze||Rn(i,n),Go(i);case 6:if(i.tag===6&&Go(i),s=Qe,l=Xn,Qe=null,Mi(t,n,i),Qe=s,Xn=l,Qe!==null)if(Xn)try{(Qe.nodeType===9?Qe.body:Qe.nodeName==="HTML"?Qe.ownerDocument.body:Qe).removeChild(i.stateNode),Ne=!0}catch(u){Pe(i,n,u)}else try{Qe.removeChild(i.stateNode),Ne=!0}catch(u){Pe(i,n,u)}break;case 18:Qe!==null&&(Xn?(t=Qe,o_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),zr(t)):o_(Qe,i.stateNode));break;case 4:s=Qe,l=Xn,Qe=i.stateNode.containerInfo,Xn=!0,Mi(t,n,i),Qe=s,Xn=l;break;case 0:case 11:case 14:case 15:Ga(2,i,n),ze||Ga(4,i,n),Mi(t,n,i);break;case 1:ze||(Rn(i,n),s=i.stateNode,typeof s.componentWillUnmount=="function"&&a0(i,n,s)),Mi(t,n,i);break;case 21:Mi(t,n,i);break;case 22:ze=(s=ze)||i.memoizedState!==null,Mi(t,n,i),ze=s;break;case 30:Rn(i,n),Mi(t,n,i);break;case 7:ze||Rn(i,n),Mi(t,n,i);break;default:Mi(t,n,i)}}function x0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{zr(t)}catch(i){Pe(n,n.return,i)}}}function y0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{zr(t)}catch(i){Pe(n,n.return,i)}}function uS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new p0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new p0),n;default:throw Error(r(435,t.tag))}}function _c(t,n){var i=uS(t);n.forEach(function(s){if(!i.has(s)){i.add(s);var l=MS.bind(null,t,s);s.then(l,l)}})}function In(t,n,i){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var u=s[l],m=t,E=n,F=E;t:for(;F!==null;){switch(F.tag){case 27:if(Wa(F.type)){Qe=F.stateNode,Xn=!1;break t}break;case 5:Qe=F.stateNode,Xn=!1;break t;case 3:case 4:Qe=F.stateNode.containerInfo,Xn=!0;break t}F=F.return}if(Qe===null)throw Error(r(160));v0(m,E,u),Qe=null,Xn=!1,m=u.alternate,m!==null&&(m.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)S0(n,t,i),n=n.sibling}var Ei=null;function S0(t,n,i){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var u=0;u<s.length;u++){var m=s[u];m.ref.impl=m.nextImpl}In(n,t,i),Fn(t),l&4&&(Ga(3,t,t.return),Ho(3,t),Ga(5,t,t.return));break;case 1:In(n,t,i),Fn(t),l&512&&(ze||s===null||Rn(s,s.return)),l&64&&xn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?n:i.concat(n))));break;case 26:if(u=Ei,In(n,t,i),Fn(t),l&512&&(ze||s===null||Rn(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,i=t.memoizedState,s===null)if(i===null)if(t.stateNode===null)if(xn)t.stateNode=a_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,i=t.memoizedProps,l=u.ownerDocument||u;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[He]||s[wt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),Cn(s,n,i),s[wt]=t,De(s),n=s;break t;case"link":if(u=C_("link","href",l).get(n+(i.href||""))){for(m=0;m<u.length;m++)if(s=u[m],s.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&s.getAttribute("rel")===(i.rel==null?null:i.rel)&&s.getAttribute("title")===(i.title==null?null:i.title)&&s.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){u.splice(m,1);break e}}s=l.createElement(n),Cn(s,n,i),l.head.appendChild(s);break;case"meta":if(u=C_("meta","content",l).get(n+(i.content||""))){for(m=0;m<u.length;m++)if(s=u[m],s.getAttribute("content")===(i.content==null?null:""+i.content)&&s.getAttribute("name")===(i.name==null?null:i.name)&&s.getAttribute("property")===(i.property==null?null:i.property)&&s.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&s.getAttribute("charset")===(i.charSet==null?null:i.charSet)){u.splice(m,1);break e}}s=l.createElement(n),Cn(s,n,i),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[wt]=t,De(s),n=s}t.stateNode=n}else xn||Yd(u,t.type,t.stateNode);else t.stateNode=R_(u,i,t.memoizedProps);else l!==i?(l===null?(n=s.stateNode,n===null||ze||n.parentNode.removeChild(n)):l.count--,i===null?xn||Yd(u,t.type,t.stateNode):R_(u,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Jf(t,t.memoizedProps,s.memoizedProps);break;case 27:In(n,t,i),Fn(t),l&512&&(ze||s===null||Rn(s,s.return)),s!==null&&l&4&&Jf(t,t.memoizedProps,s.memoizedProps);break;case 5:if(u=Xi,Xi=!1,In(n,t,i),Xi=u,Fn(t),l&512&&(ze||s===null||Rn(s,s.return)),t.flags&32){n=t.stateNode;try{Js(n,""),Ne=!0}catch(at){Pe(t,t.return,at)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,Jf(t,n,s!==null?s.memoizedProps:n)),l&1024&&(rd=!0);break;case 6:if(In(n,t,i),Fn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,i=t.stateNode;try{i.nodeValue=n,Ne=!0}catch(at){Pe(t,t.return,at)}}break;case 3:if(Ne=!1,Uc=null,u=Ei,Ei=Qo(n.containerInfo),In(n,t,i),Ei=u,Fn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{zr(n.containerInfo)}catch(at){Pe(t,t.return,at)}rd&&(rd=!1,M0(t)),Ne=!1;break;case 4:l=Xi,Xi=xn,s=Vp(),u=Ei,Ei=Qo(t.stateNode.containerInfo),In(n,t,i),Fn(t),Ei=u,Ne&&Vo&&(mc=!0),Ne=s,Xi=l;break;case 12:In(n,t,i),Fn(t);break;case 31:In(n,t,i),Fn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,_c(t,n)));break;case 13:In(n,t,i),Fn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(yc=X()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,_c(t,n)));break;case 22:u=t.memoizedState!==null,m=s!==null&&s.memoizedState!==null;var E=xn,F=ze,W=Xi;xn=E||u,Xi=W||u,ze=F||m,In(n,t,i),ze=F,Xi=W,xn=E,Fn(t),l&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||s===null||m||xn||ze||(n=m||ze,i=xn,s=ze,xn=u||xn,ze=n,Va(t,2),xn=i,ze=s),!u&&Xi||ld(t,u)),l&4&&(n=t.updateQueue,n!==null&&(i=n.retryQueue,i!==null&&(n.retryQueue=null,_c(t,i))));break;case 19:In(n,t,i),Fn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,_c(t,n)));break;case 30:l&512&&(ze||s===null||Rn(s,s.return)),l=Vp(),u=Vo,m=(i&335544064)===i,E=t.memoizedProps,Vo=m&&aa(E.default,E.update)!=="none",In(n,t,i),Fn(t),m&&s!==null&&Ne&&(t.flags|=4),Vo=u,Ne=l;break;case 21:break;case 7:l&512&&(ze||s===null||Rn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:In(n,t,i),Fn(t)}}function Fn(t){var n=t.flags;if(n&2){try{for(var i,s=t.return;s!==null;){if(r0(s)){i=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(Kf(l)){var u=l.stateNode;s===null?s=[u]:s.push(u)}if(Zf(l))break;l=l.return}var m=s;if(i==null)throw Error(r(160));switch(i.tag){case 27:var E=i.stateNode,F=$f(t);fc(t,F,E,m);break;case 5:var W=i.stateNode;i.flags&32&&(Js(W,""),i.flags&=-33);var at=$f(t);fc(t,at,W,m);break;case 3:case 4:var dt=i.stateNode.containerInfo,k=$f(t);td(t,k,dt,m);break;default:throw Error(r(161))}}catch(et){Pe(t,t.return,et)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function M0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;M0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Or=!0,n.reset(),Or=!1),t=t.sibling}}function _r(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)E0(n,t),n=n.sibling;else h0(n)}function E0(t,n){var i=t.alternate;if(i===null)ed(t,!1);else switch(t.tag){case 3:if(od=ki=!1,c0(),_r(n,t),!ki&&!mc){if(t=Vi,t!==null)for(var s=0;s<t.length;s+=3){i=t[s];var l=t[s+1];u_(i,t[s+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),od=!0}Vi=null;break;case 5:_r(n,t);break;case 4:s=ki,ki=!1,_r(n,t),ki&&(mc=!0),ki=s;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?ed(t,!1):_r(n,t));break;case 30:s=ki,l=c0(),ki=!1,_r(n,t),ki&&(t.flags|=4);var u=t.memoizedProps,m=t.stateNode;n=ia(u,m),m=ia(i.memoizedProps,m);var E=aa(u.default,u.update);E==="none"?n=!1:(u=i.memoizedState,i.memoizedState=null,i=t.child,jn=0,n=sd(t,i,n,m,E,u,!0),jn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Tr(t,t.memoizedProps.onUpdate),Vi=l):l!==null&&(l.push.apply(l,Vi),Vi=l),ki=(t.flags&32)!==0?!0:s;break;default:_r(n,t)}}function qi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)m0(t,n.alternate,n),n=n.sibling}function Va(t,n){for(t=t.child;t!==null;){var i=t,s=n;switch(i.tag){case 0:case 11:case 14:case 15:Ga(4,i,i.return),Va(i,s);break;case 1:Rn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&a0(i,i.return,l),Va(i,s);break;case 27:(s&2)!==0&&M_(i.stateNode,i.type,i.memoizedProps);case 5:Rn(i,i.return),i.tag!==5&&i.tag!==27||Go(i),Va(i,s);break;case 6:Go(i);break;case 26:Rn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||ze||l.parentNode.removeChild(l),Va(i,s);break;case 22:i.memoizedState===null&&Va(i,s);break;case 30:Rn(i,i.return),Va(i,s);break;case 7:Rn(i,i.return);default:Va(i,s)}t=t.sibling}}function Ti(t,n,i){for(i=(n.subtreeFlags&8772)!==0?i:i&-2,n=n.child;n!==null;){var s=n.alternate,l=t,u=n,m=u.flags,E=(i&1)!==0;switch(u.tag){case 0:case 11:case 15:Ti(l,u,i),Ho(4,u);break;case 1:if(Ti(l,u,i),s=u,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(at){Pe(s,s.return,at)}if(s=u,l=s.updateQueue,l!==null){var F=s.stateNode;try{var W=l.shared.hiddenCallbacks;if(W!==null)for(l.shared.hiddenCallbacks=null,l=0;l<W.length;l++)km(W[l],F)}catch(at){Pe(s,s.return,at)}}E&&m&64&&i0(u),Gi(u,u.return);break;case 27:(i&2)!==0&&o0(u);case 5:u.tag!==5&&u.tag!==27||s0(u),Ti(l,u,i),E&&s===null&&m&4&&Qf(u),Gi(u,u.return);break;case 6:s0(u);break;case 26:F=u.stateNode,u.memoizedState!==null||F===null||xn||Yd(Qo(F.ownerDocument),u.type,F),Ti(l,u,i),E&&s===null&&m&4&&Qf(u),Gi(u,u.return);break;case 12:Ti(l,u,i);break;case 31:Ti(l,u,i),E&&m&4&&x0(l,u);break;case 13:Ti(l,u,i),E&&m&4&&y0(l,u);break;case 22:u.memoizedState===null&&Ti(l,u,i),Gi(u,u.return);break;case 30:Ti(l,u,i),Gi(u,u.return);break;case 7:Gi(u,u.return);default:Ti(l,u,i)}n=n.sibling}}function ud(t,n){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&Ro(i))}function fd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Ro(t))}function gi(t,n,i,s){var l=(i&335544064)===i;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)T0(t,n,i,s),n=n.sibling;else l&&d0(n)}function T0(t,n,i,s){var l=(i&335544064)===i;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&pc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:gi(t,n,i,s),u&2048&&Ho(9,n);break;case 1:gi(t,n,i,s);break;case 3:gi(t,n,i,s),l&&od&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Ro(u)));break;case 12:if(u&2048){gi(t,n,i,s),u=n.stateNode;try{var m=n.memoizedProps,E=m.id,F=m.onPostCommit;typeof F=="function"&&F(E,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(W){Pe(n,n.return,W)}}else gi(t,n,i,s);break;case 31:gi(t,n,i,s);break;case 13:gi(t,n,i,s);break;case 23:break;case 22:m=n.stateNode,E=n.alternate,n.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&pc(E),m._visibility&2?gi(t,n,i,s):jo(t,n)):(l&&E!==null&&E.memoizedState!==null&&pc(n),m._visibility&2?gi(t,n,i,s):(m._visibility|=2,vr(t,n,i,s,(n.subtreeFlags&10256)!==0||!1))),u&2048&&ud(E,n);break;case 24:gi(t,n,i,s),u&2048&&fd(n.alternate,n);break;case 30:l&&(u=n.alternate,u!==null&&(ji(u.child,!0),ji(n.child,!0))),gi(t,n,i,s);break;default:gi(t,n,i,s)}}function vr(t,n,i,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,m=n,E=i,F=s,W=m.flags;switch(m.tag){case 0:case 11:case 15:vr(u,m,E,F,l),Ho(8,m);break;case 23:break;case 22:var at=m.stateNode;m.memoizedState!==null?at._visibility&2?vr(u,m,E,F,l):jo(u,m):(at._visibility|=2,vr(u,m,E,F,l)),l&&W&2048&&ud(m.alternate,m);break;case 24:vr(u,m,E,F,l),l&&W&2048&&fd(m.alternate,m);break;default:vr(u,m,E,F,l)}n=n.sibling}}function jo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var i=t,s=n,l=s.flags;switch(s.tag){case 22:jo(i,s),l&2048&&ud(s.alternate,s);break;case 24:jo(i,s),l&2048&&fd(s.alternate,s);break;default:jo(i,s)}n=n.sibling}}var Ds=8192;function Ns(t,n,i){if(t.subtreeFlags&Ds)for(t=t.child;t!==null;)b0(t,n,i),t=t.sibling}function b0(t,n,i){switch(t.tag){case 26:Ns(t,n,i),t.flags&Ds&&(t.memoizedState!==null?gM(i,Ei,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&U_(i,t)));break;case 5:Ns(t,n,i),t.flags&Ds&&(t=t.stateNode,(n&335544128)===n&&U_(i,t));break;case 3:case 4:var s=Ei;Ei=Qo(t.stateNode.containerInfo),Ns(t,n,i),Ei=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Ds,Ds=16777216,Ns(t,n,i),Ds=s):Ns(t,n,i));break;case 30:if((t.flags&Ds)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,ti===null&&(ti=new Map),ti.set(s,l)}Ns(t,n,i);break;default:Ns(t,n,i)}}function A0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Xo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];yn=s,C0(s,t)}A0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)R0(t),t=t.sibling}function R0(t){switch(t.tag){case 0:case 11:case 15:Xo(t),t.flags&2048&&Ga(9,t,t.return);break;case 3:Xo(t);break;case 12:Xo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,vc(t)):Xo(t);break;default:Xo(t)}}function vc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];yn=s,C0(s,t)}A0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ga(8,n,n.return),vc(n);break;case 22:i=n.stateNode,i._visibility&2&&(i._visibility&=-3,vc(n));break;default:vc(n)}t=t.sibling}}function C0(t,n){for(;yn!==null;){var i=yn;switch(i.tag){case 0:case 11:case 15:Ga(8,i,n);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var s=i.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Ro(i.memoizedState.cache)}if(s=i.child,s!==null)s.return=i,yn=s;else t:for(i=t;yn!==null;){s=yn;var l=s.sibling,u=s.return;if(_0(s),s===i){yn=null;break t}if(l!==null){l.return=u,yn=l;break t}yn=u}}}var fS={getCacheForType:function(t){var n=Tn(on),i=n.data.get(t);return i===void 0&&(i=t(),n.data.set(t,i)),i},cacheSignal:function(){return Tn(on).controller.signal}},dS=typeof WeakMap=="function"?WeakMap:Map,Oe=0,ke=null,ge=null,xe=0,Be=0,ei=null,ja=!1,xr=!1,dd=!1,ha=0,an=0,Xa=0,Us=0,xc=0,ni=0,yr=0,ko=null,kn=null,hd=!1,yc=0,w0=0,Sc=1/0,Mc=null,ka=null,tn=0,bi=null,Ls=null,Yi=0,pd=0,md=null,D0=null,Sr=null,Mr=null,Er=null,qo=0,Ec=null;function ii(){return(Oe&2)!==0&&xe!==0?xe&-xe:Tt.T!==null?bd():Mt()}function N0(){if(ni===0)if((xe&536870912)===0||fe){var t=hs;hs<<=1,(hs&3932160)===0&&(hs=262144),ni=t}else ni=536870912;return t=bn.current,t!==null&&(t.flags|=32),ni}function Tr(t,n){if(n!=null){var i=t.stateNode,s=i.ref;s===null&&(s=i.ref=f_(ia(t.memoizedProps,i))),Mr===null&&(Mr=[]),Mr.push(n.bind(null,s))}}function qn(t,n,i){(t===ke&&(Be===2||Be===9)||t.cancelPendingCommit!==null)&&(br(t,0),qa(t,xe,ni,!1)),ps(t,i),((Oe&2)===0||t!==ke)&&(t===ke&&((Oe&2)===0&&(Us|=i),an===4&&qa(t,xe,ni,!1)),Wi(t))}function U0(t,n,i){if((Oe&6)!==0)throw Error(r(327));var s=!i&&(n&127)===0&&(n&t.expiredLanes)===0||Aa(t,n),l=s?mS(t,n):_d(t,n,!0),u=s;do{if(l===0){xr&&!s&&qa(t,n,0,!1);break}else{if(i=t.current.alternate,u&&!hS(i)){l=_d(t,n,!1),u=!1;continue}if(l===2){if(u=n,t.errorRecoveryDisabledLanes&u)var m=0;else m=t.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){n=m;t:{var E=t;l=ko;var F=E.current.memoizedState.isDehydrated;if(F&&(br(E,m).flags|=256),m=_d(E,m,!1),m!==2&&m!==6){if(dd&&!F){E.errorRecoveryDisabledLanes|=u,Us|=u,l=4;break t}u=kn,kn=l,u!==null&&(kn===null?kn=u:kn.push.apply(kn,u))}l=m}if(u=!1,l!==2)continue}}if(l===1){br(t,0),qa(t,n,0,!0);break}t:{switch(s=t,u=l,u){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:qa(s,n,ni,!ja);break t;case 2:kn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=yc+300-X(),10<l)){if(qa(s,n,ni,!ja),ta(s,0,!0)!==0)break t;Yi=n,s.timeoutHandle=Bd(L0.bind(null,s,i,kn,Mc,hd,n,ni,Us,yr,ja,u,"Throttled",-0,0),l);break t}L0(s,i,kn,Mc,hd,n,ni,Us,yr,ja,u,null,-0,0)}}break}while(!0);Wi(t)}function L0(t,n,i,s,l,u,m,E,F,W,at,dt,k,et){t.timeoutHandle=-1;var Ct=n.subtreeFlags,Xt=(u&335544064)===u;if(dt=null,(Xt||Ct&8192||(Ct&16785408)===16785408)&&(dt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ii},ti=null,b0(n,u,dt),Xt&&(Ct=dt,Xt=t.containerInfo,Xt=(Xt.nodeType===9?Xt:Xt.ownerDocument).__reactViewTransition,Xt!=null&&(Ct.count++,Ct.waitingForViewTransition=!0,Ct=tl.bind(Ct),Xt.finished.then(Ct,Ct))),Ct=(u&62914560)===u?yc-X():(u&4194048)===u?w0-X():0,Ct=_M(dt,Ct),Ct!==null)){Yi=u,t.cancelPendingCommit=Ct(G0.bind(null,t,n,u,i,s,l,m,E,F,W,at,dt,null,k,et)),qa(t,u,m,!W);return}G0(t,n,u,i,s,l,m,E,F,W,at,dt)}function hS(t){for(var n=t;;){var i=n.tag;if((i===0||i===11||i===15)&&n.flags&16384&&(i=n.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var s=0;s<i.length;s++){var l=i[s],u=l.getSnapshot;l=l.value;try{if(!Jn(u(),l))return!1}catch{return!1}}if(i=n.child,n.subtreeFlags&16384&&i!==null)i.return=n,n=i;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function qa(t,n,i,s){n=po(t,n),n&=~xc,n&=~Us,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var u=31-Dn(l),m=1<<u;s[u]=-1,l&=~m}i!==0&&C(t,i,n)}function Tc(){return(Oe&6)===0?(Yo(0),!1):!0}function gd(){if(ge!==null){if(Be===0)var t=ge.return;else t=ge,oa=ys=null,Tf(t),fr=null,Do=0,t=ge;for(;t!==null;)n0(t.alternate,t),t=t.return;ge=null}}function br(t,n){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,PS(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),Yi=0,gd(),ke=t,ge=i=sa(t.current,null),xe=n,Be=0,ei=null,ja=!1,xr=Aa(t,n),dd=!1,yr=ni=xc=Us=Xa=an=0,kn=ko=null,hd=!1,ha=po(t,n),Ul(),i}function O0(t,n){oe=null,Tt.H=ic,n===ur||n===jl?(n=Gm(),Be=3):n===ff?(n=Gm(),Be=4):Be=n===Ff?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ei=n,ge===null&&(an=1,ac(t,di(n,t.current)))}function z0(){var t=bn.current;return t===null?!0:(xe&4194048)===xe?Un===null:(xe&62914560)===xe||(xe&536870912)!==0?t===Un:!1}function B0(){var t=Tt.H;return Tt.H=ic,t===null?ic:t}function P0(){var t=Tt.A;return Tt.A=fS,t}function bc(){an=4,ja||(xe&4194048)!==xe&&bn.current!==null||(xr=!0),(Xa&134217727)===0&&(Us&134217727)===0||ke===null||qa(ke,xe,ni,!1)}function _d(t,n,i){var s=Oe;Oe|=2;var l=B0(),u=P0();(ke!==t||xe!==n)&&(Mc=null,br(t,n)),n=!1;var m=an;t:do try{if(Be!==0&&ge!==null){var E=ge,F=ei;switch(Be){case 8:gd(),m=6;break t;case 3:case 2:case 9:case 6:bn.current===null&&(n=!0);var W=Be;if(Be=0,ei=null,Ar(t,E,F,W),i&&xr){m=0;break t}break;default:W=Be,Be=0,ei=null,Ar(t,E,F,W)}}pS(),m=an;break}catch(at){O0(t,at)}while(!0);return n&&t.shellSuspendCounter++,oa=ys=null,Oe=s,Tt.H=l,Tt.A=u,ge===null&&(ke=null,xe=0,Ul()),m}function pS(){for(;ge!==null;)I0(ge)}function mS(t,n){var i=Oe;Oe|=2;var s=B0(),l=P0();ke!==t||xe!==n?(Mc=null,Sc=X()+500,br(t,n)):xr=Aa(t,n);t:do try{if(Be!==0&&ge!==null){n=ge;var u=ei;e:switch(Be){case 1:Be=0,ei=null,Ar(t,n,u,1);break;case 2:case 9:if(Fm(u)){Be=0,ei=null,F0(n);break}n=function(){Be!==2&&Be!==9||ke!==t||(Be=7),Wi(t)},u.then(n,n);break t;case 3:Be=7;break t;case 4:Be=5;break t;case 7:Fm(u)?(Be=0,ei=null,F0(n)):(Be=0,ei=null,Ar(t,n,u,7));break;case 5:var m=null;switch(ge.tag){case 26:m=ge.memoizedState;case 5:case 27:var E=ge;if(m?D_(m):E.stateNode.complete){Be=0,ei=null;var F=E.sibling;if(F!==null)ge=F;else{var W=E.return;W!==null?(ge=W,Ac(W)):ge=null}break e}}Be=0,ei=null,Ar(t,n,u,5);break;case 6:Be=0,ei=null,Ar(t,n,u,6);break;case 8:gd(),an=6;break t;default:throw Error(r(462))}}gS();break}catch(at){O0(t,at)}while(!0);return oa=ys=null,Tt.H=s,Tt.A=l,Oe=i,ge!==null?0:(ke=null,xe=0,Ul(),an)}function gS(){for(;ge!==null&&!re();)I0(ge)}function I0(t){var n=t0(t.alternate,t,ha);t.memoizedProps=t.pendingProps,n===null?Ac(t):ge=n}function F0(t){var n=t,i=n.alternate;switch(n.tag){case 15:case 0:n=Yg(i,n,n.pendingProps,n.type,void 0,xe);break;case 11:n=Yg(i,n,n.pendingProps,n.type.render,n.ref,xe);break;case 5:Tf(n);var s=n;s===vn&&(fe?(Il(s),s.tag===5&&s.stateNode!=null&&(qe=s.stateNode)):(Il(s),fe=!0));default:n0(i,n),n=ge=Cm(n,ha),n=t0(i,n,ha)}t.memoizedProps=t.pendingProps,n===null?Ac(t):ge=n}function Ar(t,n,i,s){oa=ys=null,Tf(n),fr=null,Do=0;var l=n.return;try{if(iS(t,l,n,i,xe)){an=1,ac(t,di(i,t.current)),ge=null;return}}catch(u){if(l!==null)throw ge=l,u;an=1,ac(t,di(i,t.current)),ge=null;return}n.flags&32768?(fe||s===1?t=!0:xr||(xe&536870912)!==0?t=!1:(ja=t=!0,(s===2||s===9||s===3||s===6)&&(s=bn.current,s!==null&&s.tag===13&&(s.flags|=16384))),H0(n,t)):Ac(n)}function Ac(t){var n=t;do{if((n.flags&32768)!==0){H0(n,ja);return}t=n.return;var i=oS(n.alternate,n,ha);if(i!==null){ge=i;return}if(n=n.sibling,n!==null){ge=n;return}ge=n=t}while(n!==null);an===0&&(an=5)}function H0(t,n){do{var i=lS(t.alternate,t);if(i!==null){i.flags&=32767,ge=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!n&&(t=t.sibling,t!==null)){ge=t;return}ge=t=i}while(t!==null);an=6,ge=null}function G0(t,n,i,s,l,u,m,E,F,W,at,dt){t.cancelPendingCommit=null;do Rc();while(tn!==0);if((Oe&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===ke&&(ge=ke=null,xe=0),Ls=n,bi=t,Yi=i,md=l,D0=s,_S(t,n,i,m,E,F,dt)}}function _S(t,n,i,s,l,u,m){var E=n.lanes|n.childLanes;if(pd=E,E|=Qu,Cu(t,i,E,s,l,u),Mr=null,(i&335544064)===i?(Er=ky(t),s=10262):(Er=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,ES(Bt,function(){return Sd(),null})):(t.callbackNode=null,t.callbackPriority=0),dc=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Tt.T,Tt.T=null,l=At.p,At.p=2,u=Oe,Oe|=4;try{cS(t,n,i)}finally{Oe=u,At.p=l,Tt.T=s}}tn=1,dc?Sr=jS(m,t.containerInfo,Er,vd,xd,xS,yd,Sd,vS):(vd(),xd(),yd())}function vS(t){if(tn!==0){var n=bi.onRecoverableError;n(t,{componentStack:null})}}function xS(){tn===3&&(tn=0,E0(Ls,bi),tn=4)}function vd(){if(tn===1){tn=0;var t=bi,n=Ls,i=Yi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Tt.T,Tt.T=null;var l=At.p;At.p=2;var u=Oe;Oe|=4;try{Vo=mc=!1,S0(n,t,i),i=Ld;var m=vm(t.containerInfo),E=i.focusedElem,F=i.selectionRange;if(m!==E&&E&&E.ownerDocument&&_m(E.ownerDocument.documentElement,E)){if(F!==null&&qu(E)){var W=F.start,at=F.end;if(at===void 0&&(at=W),"selectionStart"in E)E.selectionStart=W,E.selectionEnd=Math.min(at,E.value.length);else{var dt=E.ownerDocument||document,k=dt&&dt.defaultView||window;if(k.getSelection){var et=k.getSelection(),Ct=E.textContent.length,Xt=Math.min(F.start,Ct),le=F.end===void 0?Xt:Math.min(F.end,Ct);!et.extend&&Xt>le&&(m=le,le=Xt,Xt=m);var Y=gm(E,Xt),G=gm(E,le);if(Y&&G&&(et.rangeCount!==1||et.anchorNode!==Y.node||et.anchorOffset!==Y.offset||et.focusNode!==G.node||et.focusOffset!==G.offset)){var $=dt.createRange();$.setStart(Y.node,Y.offset),et.removeAllRanges(),Xt>le?(et.addRange($),et.extend(G.node,G.offset)):($.setEnd(G.node,G.offset),et.addRange($))}}}}for(dt=[],et=E;et=et.parentNode;)et.nodeType===1&&dt.push({element:et,left:et.scrollLeft,top:et.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<dt.length;E++){var ft=dt[E];ft.element.scrollLeft=ft.left,ft.element.scrollTop=ft.top}}Or=!!Ud,Ld=Ud=null}finally{Oe=u,At.p=l,Tt.T=s}}t.current=n,tn=2}}function xd(){if(tn===2){tn=0;var t=bi,n=Ls,i=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||i){i=Tt.T,Tt.T=null;var s=At.p;At.p=2;var l=Oe;Oe|=4;try{m0(t,n.alternate,n)}finally{Oe=l,At.p=s,Tt.T=i}}tn=3}}function yd(){if(tn===4||tn===3){tn=0;var t=Sr;Sr=null,Fe();var n=bi,i=Ls,s=Yi,l=D0,u=(s&335544064)===s?10262:10256;if((i.subtreeFlags&u)!==0||(i.flags&u)!==0?tn=5:(tn=0,Ls=bi=null,V0(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(ka=null),Q(s),i=i.stateNode,We&&typeof We.onCommitFiberRoot=="function")try{We.onCommitFiberRoot(Ee,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Tt.T,u=At.p,At.p=2,Tt.T=null;try{for(var m=n.onRecoverableError,E=0;E<l.length;E++){var F=l[E];m(F.value,{componentStack:F.stack})}}finally{Tt.T=i,At.p=u}}if(l=Mr,m=Er,Er=null,l!==null&&(Mr=null,m===null&&(m=[]),t!==null))for(F=0;F<l.length;F++)i=(0,l[F])(m),i!==void 0&&t.finished.finally(i);(Yi&3)!==0&&Rc(),Wi(n),u=n.pendingLanes,(s&261930)!==0&&(u&42)!==0?n===Ec?qo++:(qo=0,Ec=n):(qo=0,Ec=null),Yo(0)}}function V0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Ro(n)))}function Rc(){return Sr!==null&&(Sr.skipTransition(),Sr=null),vd(),xd(),yd(),Sd()}function Sd(){if(tn!==5)return!1;var t=bi,n=pd;pd=0;var i=Q(Yi),s=Tt.T,l=At.p;try{At.p=32>i?32:i,Tt.T=null,i=md,md=null;var u=bi,m=Yi;if(tn=0,Ls=bi=null,Yi=0,(Oe&6)!==0)throw Error(r(331));var E=Oe;if(Oe|=4,R0(u.current),T0(u,u.current,m,i),Oe=E,Yo(0,!1),We&&typeof We.onPostCommitFiberRoot=="function")try{We.onPostCommitFiberRoot(Ee,u)}catch{}return!0}finally{At.p=l,Tt.T=s,V0(t,n)}}function j0(t,n,i){n=di(i,n),n=If(t.stateNode,n,2),t=Pa(t,n,2),t!==null&&(ps(t,2),Wi(t))}function Pe(t,n,i){if(t.tag===3)j0(t,t,i);else for(;n!==null;){if(n.tag===3){j0(n,t,i);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(ka===null||!ka.has(s))){t=di(i,t),i=Fg(2),s=Pa(n,i,2),s!==null&&(Hg(i,s,n,t),ps(s,2),Wi(s));break}}n=n.return}}function Md(t,n,i){var s=t.pingCache;if(s===null){s=t.pingCache=new dS;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(i)||(dd=!0,l.add(i),t=yS.bind(null,t,n,i),n.then(t,t))}function yS(t,n,i){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,ke===t&&(xe&i)===i&&((an===4||an===3&&(xe&62914560)===xe&&300>X()-yc)&&(Oe&2)===0?br(t,0):xc|=i,yr===xe&&(yr=0)),Wi(t)}function X0(t,n){n===0&&(n=Sl()),t=_s(t,n),t!==null&&(ps(t,n),Wi(t))}function SS(t){var n=t.memoizedState,i=0;n!==null&&(i=n.retryLane),X0(t,i)}function MS(t,n){var i=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),X0(t,i)}function ES(t,n){return Gt(t,n)}var Rr=null,Cr=null,Ed=!1,Cc=!1,Td=!1,Ya=0;function Wi(t){t!==Cr&&t.next===null&&(Cr===null?Rr=Cr=t:Cr=Cr.next=t),Cc=!0,Ed||(Ed=!0,bS())}function Yo(t,n){if(!Td&&Cc){Td=!0;do for(var i=!1,s=Rr;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var u=0;else{var m=s.suspendedLanes,E=s.pingedLanes;u=(1<<31-Dn(42|t)+1)-1,u&=l&~(m&~E),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(i=!0,W0(s,u))}else u=xe,u=ta(s,s===ke?u:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(u&3)===0||Aa(s,u)||(i=!0,W0(s,u));s=s.next}while(i);Td=!1}}function TS(){k0()}function k0(){Cc=Ed=!1;var t=0;Ya!==0&&BS()&&(t=Ya);for(var n=X(),i=null,s=Rr;s!==null;){var l=s.next,u=q0(s,n);u===0?(s.next=null,i===null?Rr=l:i.next=l,l===null&&(Cr=i)):(i=s,(t!==0||(u&3)!==0)&&(Cc=!0)),s=l}tn!==0&&tn!==5||Yo(t),Ya!==0&&(Ya=0)}function q0(t,n){for(var i=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var m=31-Dn(u),E=1<<m,F=l[m];F===-1?((E&i)===0||(E&s)!==0)&&(l[m]=Ru(E,n)):F<=n&&(t.expiredLanes|=E),u&=~E}if(n=ke,i=xe,i=ta(t,t===n?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,i===0||t===n&&(Be===2||Be===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&de(s),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Aa(t,i)){if(n=i&-i,n===t.callbackPriority)return n;switch(s!==null&&de(s),Q(i)){case 2:case 8:i=vt;break;case 32:i=Bt;break;case 268435456:i=se;break;default:i=Bt}return s=Y0.bind(null,t),i=Gt(i,s),t.callbackPriority=n,t.callbackNode=i,n}return s!==null&&s!==null&&de(s),t.callbackPriority=2,t.callbackNode=null,2}function Y0(t,n){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(Rc()&&t.callbackNode!==i)return null;var s=xe;return s=ta(t,t===ke?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(U0(t,s,n),q0(t,X()),t.callbackNode!=null&&t.callbackNode===i?Y0.bind(null,t):null)}function W0(t,n){if(Rc())return null;U0(t,n,!0)}function bS(){IS(function(){(Oe&6)!==0?Gt(ct,TS):k0()})}function bd(){if(Ya===0){var t=Es;t===0&&(t=ds,ds<<=1,(ds&261888)===0&&(ds=256)),Ya=t}return Ya}function Z0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Tl(t)}function AS(t,n,i,s,l){if(n==="submit"&&i&&i.stateNode===l){var u=Z0((l[qt]||null).action),m=s.submitter;m&&(n=(n=m[qt]||null)?Z0(n.formAction):m.getAttribute("formAction"),n!==null&&(u=n,m=null));var E=new Cl("action","action",null,s,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Ya!==0){var F=new FormData(l,m);Lf(i,{pending:!0,data:F,method:l.method,action:u},null,F)}}else typeof u=="function"&&(E.preventDefault(),F=new FormData(l,m),Lf(i,{pending:!0,data:F,method:l.method,action:u},u,F))},currentTarget:l}]})}}for(var Ad=0;Ad<Ku.length;Ad++){var Rd=Ku[Ad],RS=Rd.toLowerCase(),CS=Rd[0].toUpperCase()+Rd.slice(1);Si(RS,"on"+CS)}Si(Sm,"onAnimationEnd"),Si(Mm,"onAnimationIteration"),Si(Em,"onAnimationStart"),Si("dblclick","onDoubleClick"),Si("focusin","onFocus"),Si("focusout","onBlur"),Si(Py,"onTransitionRun"),Si(Iy,"onTransitionStart"),Si(Fy,"onTransitionCancel"),Si(Tm,"onTransitionEnd"),en("onMouseEnter",["mouseout","mouseover"]),en("onMouseLeave",["mouseout","mouseover"]),en("onPointerEnter",["pointerout","pointerover"]),en("onPointerLeave",["pointerout","pointerover"]),rn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),rn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),rn("onBeforeInput",["compositionend","keypress","textInput","paste"]),rn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),rn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),rn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Wo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),wS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Wo));function K0(t,n){n=(n&4)!==0;for(var i=0;i<t.length;i++){var s=t[i],l=s.event;s=s.listeners;t:{var u=void 0;if(n)for(var m=s.length-1;0<=m;m--){var E=s[m],F=E.instance,W=E.currentTarget;if(E=E.listener,F!==u&&l.isPropagationStopped())break t;u=E,l.currentTarget=W;try{u(l)}catch(at){Nl(at)}l.currentTarget=null,u=F}else for(m=0;m<s.length;m++){if(E=s[m],F=E.instance,W=E.currentTarget,E=E.listener,F!==u&&l.isPropagationStopped())break t;u=E,l.currentTarget=W;try{u(l)}catch(at){Nl(at)}l.currentTarget=null,u=F}}}}function _e(t,n){var i=n[Kt];i===void 0&&(i=n[Kt]=new Set);var s=t+"__bubble";i.has(s)||(Q0(n,t,2,!1),i.add(s))}function Cd(t,n,i){var s=0;n&&(s|=4),Q0(i,t,s,n)}var wc="_reactListening"+Math.random().toString(36).slice(2);function wd(t){if(!t[wc]){t[wc]=!0,Xe.forEach(function(i){i!=="selectionchange"&&(wS.has(i)||Cd(i,!1,t),Cd(i,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[wc]||(n[wc]=!0,Cd("selectionchange",!1,n))}}function Q0(t,n,i,s){switch(H_(n)){case 2:var l=SM;break;case 8:l=MM;break;default:l=Zd}i=l.bind(null,n,i,t),l=void 0,!Bu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,i,{capture:!0,passive:l}):t.addEventListener(n,i,!0):l!==void 0?t.addEventListener(n,i,{passive:l}):t.addEventListener(n,i,!1)}function Dd(t,n,i,s,l){var u=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var m=s.tag;if(m===3||m===4){var E=s.stateNode.containerInfo;if(E===l)break;if(m===4)for(m=s.return;m!==null;){var F=m.tag;if((F===3||F===4)&&m.stateNode.containerInfo===l)return;m=m.return}for(;E!==null;){if(m=Ze(E),m===null)return;if(F=m.tag,F===5||F===6||F===26||F===27){s=u=m;continue t}E=E.parentNode}}s=s.return}Qp(function(){var W=u,at=Ou(i),dt=[];t:{var k=bm.get(t);if(k!==void 0){var et=Cl,Ct=t;switch(t){case"keypress":if(Al(i)===0)break t;case"keydown":case"keyup":et=hy;break;case"focusin":Ct="focus",et=Hu;break;case"focusout":Ct="blur",et=Hu;break;case"beforeblur":case"afterblur":et=Hu;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=tm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=ey;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=vy;break;case Sm:case Mm:case Em:et=ay;break;case Tm:et=yy;break;case"scroll":case"scrollend":et=$x;break;case"wheel":et=My;break;case"copy":case"cut":case"paste":et=ry;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=nm;break;case"submit":et=gy;break;case"toggle":case"beforetoggle":et=Ty}var Xt=(n&4)!==0,le=!Xt&&(t==="scroll"||t==="scrollend"),Y=Xt?k!==null?k+"Capture":null:k;Xt=[];for(var G=W,$;G!==null;){var ft=G;if($=ft.stateNode,ft=ft.tag,ft!==5&&ft!==26&&ft!==27||$===null||Y===null||(ft=go(G,Y),ft!=null&&Xt.push(Zo(G,ft,$))),le)break;G=G.return}0<Xt.length&&(k=new et(k,Ct,null,i,at),dt.push({event:k,listeners:Xt}))}}if((n&7)===0){t:{if(et=t==="mouseover"||t==="pointerover",k=t==="mouseout"||t==="pointerout",et&&i!==Lu&&(Ct=i.relatedTarget||i.fromElement)&&(Ze(Ct)||Ct[$t]))break t;(k||et)&&(Ct=at.window===at?at:(et=at.ownerDocument)?et.defaultView||et.parentWindow:window,k?(et=i.relatedTarget||i.toElement,k=W,et=et?Ze(et):null,et!==null&&(le=f(et),Xt=et.tag,et!==le||Xt!==5&&Xt!==27&&Xt!==6)&&(et=null)):(k=null,et=W),k!==et&&(Xt=tm,ft="onMouseLeave",Y="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(Xt=nm,ft="onPointerLeave",Y="onPointerEnter",G="pointer"),le=k==null?Ct:En(k),$=et==null?Ct:En(et),Ct=new Xt(ft,G+"leave",k,i,at),Ct.target=le,Ct.relatedTarget=$,ft=null,Ze(at)===W&&(Xt=new Xt(Y,G+"enter",et,i,at),Xt.target=$,Xt.relatedTarget=le,ft=Xt),le=ft,Xt=k&&et?H(k,et,DS):null,k!==null&&J0(dt,Ct,k,Xt,!1),et!==null&&le!==null&&J0(dt,le,et,Xt,!0)))}t:{if(k=W?En(W):window,et=k.nodeName&&k.nodeName.toLowerCase(),et==="select"||et==="input"&&k.type==="file")var Ht=um;else if(lm(k))if(fm)Ht=Oy;else{Ht=Uy;var ye=Ny}else et=k.nodeName,!et||et.toLowerCase()!=="input"||k.type!=="checkbox"&&k.type!=="radio"?W&&Uu(W.elementType)&&(Ht=um):Ht=Ly;if(Ht&&(Ht=Ht(t,W))){cm(dt,Ht,i,at);break t}ye&&ye(t,k,W)}switch(ye=W?En(W):window,t){case"focusin":(lm(ye)||ye.contentEditable==="true")&&(nr=ye,Yu=W,To=null);break;case"focusout":To=Yu=nr=null;break;case"mousedown":Wu=!0;break;case"contextmenu":case"mouseup":case"dragend":Wu=!1,xm(dt,i,at);break;case"selectionchange":if(By)break;case"keydown":case"keyup":xm(dt,i,at)}var Wt;if(Vu)t:{switch(t){case"compositionstart":var te="onCompositionStart";break t;case"compositionend":te="onCompositionEnd";break t;case"compositionupdate":te="onCompositionUpdate";break t}te=void 0}else er?rm(t,i)&&(te="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(te="onCompositionStart");te&&(im&&i.locale!=="ko"&&(er||te!=="onCompositionStart"?te==="onCompositionEnd"&&er&&(Wt=Jp()):(Ca=at,Pu="value"in Ca?Ca.value:Ca.textContent,er=!0)),ye=Dc(W,te),0<ye.length&&(te=new em(te,t,null,i,at),dt.push({event:te,listeners:ye}),Wt?te.data=Wt:(Wt=om(i),Wt!==null&&(te.data=Wt)))),(Wt=Ay?Ry(t,i):Cy(t,i))&&(te=Dc(W,"onBeforeInput"),0<te.length&&(ye=new em("onBeforeInput","beforeinput",null,i,at),dt.push({event:ye,listeners:te}),ye.data=Wt)),AS(dt,t,W,i,at)}K0(dt,n)})}function Zo(t,n,i){return{instance:t,listener:n,currentTarget:i}}function Dc(t,n){for(var i=n+"Capture",s=[];t!==null;){var l=t,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=go(t,i),l!=null&&s.unshift(Zo(t,l,u)),l=go(t,n),l!=null&&s.push(Zo(t,l,u))),t.tag===3)return s;t=t.return}return[]}function DS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function J0(t,n,i,s,l){for(var u=n._reactName,m=[];i!==null&&i!==s;){var E=i,F=E.alternate,W=E.stateNode;if(E=E.tag,F!==null&&F===s)break;E!==5&&E!==26&&E!==27||W===null||(F=W,l?(W=go(i,u),W!=null&&m.unshift(Zo(i,W,F))):l||(W=go(i,u),W!=null&&m.push(Zo(i,W,F)))),i=i.return}m.length!==0&&t.push({event:n,listeners:m})}var NS=/\r\n?/g,US=/\u0000|\uFFFD/g;function $0(t){return(typeof t=="string"?t:""+t).replace(NS,`
`).replace(US,"")}function t_(t,n){return n=$0(n),$0(t)===n}function Ie(t,n,i,s,l,u){switch(i){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||Js(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&Js(t,""+s);else return;break;case"className":El(t,"class",s);break;case"tabIndex":El(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":El(t,i,s);break;case"style":Zp(t,s,u);return;case"data":if(n!=="object"){El(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||i!=="href")){t.removeAttribute(i);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(i);break}s=Tl(s),t.setAttribute(i,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(i==="formAction"?(n!=="input"&&Ie(t,n,"name",l.name,l,null),Ie(t,n,"formEncType",l.formEncType,l,null),Ie(t,n,"formMethod",l.formMethod,l,null),Ie(t,n,"formTarget",l.formTarget,l,null)):(Ie(t,n,"encType",l.encType,l,null),Ie(t,n,"method",l.method,l,null),Ie(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(i);break}s=Tl(s),t.setAttribute(i,s);break;case"onClick":s!=null&&(t.onclick=Ii);return;case"onScroll":s!=null&&_e("scroll",t);return;case"onScrollEnd":s!=null&&_e("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(i=s.__html,i!=null){if(l.children!=null)throw Error(r(60));(u!=null?u.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}i=Tl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(i,s):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":s===!0?t.setAttribute(i,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(i,s):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(i,s):t.removeAttribute(i);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(i):t.setAttribute(i,s);break;case"popover":_e("beforetoggle",t),_e("toggle",t),Ml(t,"popover",s);break;case"xlinkActuate":ea(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ea(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ea(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ea(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ea(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ea(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ea(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ea(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ea(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Ml(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=Qx.get(i)||i,Ml(t,i,s);else return}Ne=!0}function Nd(t,n,i,s,l,u){switch(i){case"style":Zp(t,s,u);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(i=s.__html,i!=null){if(l.children!=null)throw Error(r(60));(u!=null?u.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"children":if(typeof s=="string")Js(t,s);else if(typeof s=="number"||typeof s=="bigint")Js(t,""+s);else return;break;case"onScroll":s!=null&&_e("scroll",t);return;case"onScrollEnd":s!=null&&_e("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Ii);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!zn.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),u=i.slice(2,l?i.length-7:void 0),n=t[qt]||null,n=n!=null?n[i]:null,typeof n=="function"&&t.removeEventListener(u,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(u,s,l);break t}Ne=!0,i in t?t[i]=s:s===!0?t.setAttribute(i,""):Ml(t,i,s)}return}Ne=!0}function Cn(t,n,i){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":_e("error",t),_e("load",t);var s=!1,l=!1,u;for(u in i)if(i.hasOwnProperty(u)){var m=i[u];if(m!=null)switch(u){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ie(t,n,u,m,i,null)}}l&&Ie(t,n,"srcSet",i.srcSet,i,null),s&&Ie(t,n,"src",i.src,i,null);return;case"input":_e("invalid",t);var E=u=m=l=null,F=null,W=null;for(s in i)if(i.hasOwnProperty(s)){var at=i[s];if(at!=null)switch(s){case"name":l=at;break;case"type":m=at;break;case"checked":F=at;break;case"defaultChecked":W=at;break;case"value":u=at;break;case"defaultValue":E=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(r(137,n));break;default:Ie(t,n,s,at,i,null)}}kp(t,u,E,F,W,m,l,!1);return;case"select":_e("invalid",t),s=m=u=null;for(l in i)if(i.hasOwnProperty(l)&&(E=i[l],E!=null))switch(l){case"value":u=E;break;case"defaultValue":m=E;break;case"multiple":s=E;default:Ie(t,n,l,E,i,null)}n=u,i=m,t.multiple=!!s,n!=null?Qs(t,!!s,n,!1):i!=null&&Qs(t,!!s,i,!0);return;case"textarea":_e("invalid",t),u=l=s=null;for(m in i)if(i.hasOwnProperty(m)&&(E=i[m],E!=null))switch(m){case"value":s=E;break;case"defaultValue":l=E;break;case"children":u=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:Ie(t,n,m,E,i,null)}Yp(t,s,l,u);return;case"option":for(F in i)if(i.hasOwnProperty(F)&&(s=i[F],s!=null))switch(F){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Ie(t,n,F,s,i,null)}return;case"dialog":_e("beforetoggle",t),_e("toggle",t),_e("cancel",t),_e("close",t);break;case"iframe":case"object":_e("load",t);break;case"video":case"audio":for(s=0;s<Wo.length;s++)_e(Wo[s],t);break;case"image":_e("error",t),_e("load",t);break;case"details":_e("toggle",t);break;case"embed":case"source":case"link":_e("error",t),_e("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(W in i)if(i.hasOwnProperty(W)&&(s=i[W],s!=null))switch(W){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ie(t,n,W,s,i,null)}return;default:if(Uu(n)){for(at in i)i.hasOwnProperty(at)&&(s=i[at],s!==void 0&&Nd(t,n,at,s,i,void 0));return}}for(E in i)i.hasOwnProperty(E)&&(s=i[E],s!=null&&Ie(t,n,E,s,i,null))}var LS={};function OS(t,n,i,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,m=null,E=null,F=null,W=null,at=null;for(et in i){var dt=i[et];if(i.hasOwnProperty(et)&&dt!=null)switch(et){case"checked":break;case"value":break;case"defaultValue":F=dt;default:s.hasOwnProperty(et)||Ie(t,n,et,null,s,dt)}}for(var k in s){var et=s[k];if(dt=i[k],s.hasOwnProperty(k)&&(et!=null||dt!=null))switch(k){case"type":et!==dt&&(Ne=!0),u=et;break;case"name":et!==dt&&(Ne=!0),l=et;break;case"checked":et!==dt&&(Ne=!0),W=et;break;case"defaultChecked":et!==dt&&(Ne=!0),at=et;break;case"value":et!==dt&&(Ne=!0),m=et;break;case"defaultValue":et!==dt&&(Ne=!0),E=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(r(137,n));break;default:et!==dt&&Ie(t,n,k,et,s,dt)}}Du(t,m,E,F,W,at,u,l);return;case"select":et=m=E=k=null;for(u in i)if(F=i[u],i.hasOwnProperty(u)&&F!=null)switch(u){case"value":break;case"multiple":et=F;default:s.hasOwnProperty(u)||Ie(t,n,u,null,s,F)}for(l in s)if(u=s[l],F=i[l],s.hasOwnProperty(l)&&(u!=null||F!=null))switch(l){case"value":u!==F&&(Ne=!0),k=u;break;case"defaultValue":u!==F&&(Ne=!0),E=u;break;case"multiple":u!==F&&(Ne=!0),m=u;default:u!==F&&Ie(t,n,l,u,s,F)}n=E,i=m,s=et,k!=null?Qs(t,!!i,k,!1):!!s!=!!i&&(n!=null?Qs(t,!!i,n,!0):Qs(t,!!i,i?[]:"",!1));return;case"textarea":et=k=null;for(E in i)if(l=i[E],i.hasOwnProperty(E)&&l!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ie(t,n,E,null,s,l)}for(m in s)if(l=s[m],u=i[m],s.hasOwnProperty(m)&&(l!=null||u!=null))switch(m){case"value":l!==u&&(Ne=!0),k=l;break;case"defaultValue":l!==u&&(Ne=!0),et=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==u&&Ie(t,n,m,l,s,u)}qp(t,k,et);return;case"option":for(var Ct in i)if(k=i[Ct],i.hasOwnProperty(Ct)&&k!=null&&!s.hasOwnProperty(Ct))switch(Ct){case"selected":t.selected=!1;break;default:Ie(t,n,Ct,null,s,k)}for(F in s)if(k=s[F],et=i[F],s.hasOwnProperty(F)&&k!==et&&(k!=null||et!=null))switch(F){case"selected":k!==et&&(Ne=!0),t.selected=k&&typeof k!="function"&&typeof k!="symbol";break;default:Ie(t,n,F,k,s,et)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Xt in i)k=i[Xt],i.hasOwnProperty(Xt)&&k!=null&&!s.hasOwnProperty(Xt)&&Ie(t,n,Xt,null,s,k);for(W in s)if(k=s[W],et=i[W],s.hasOwnProperty(W)&&k!==et&&(k!=null||et!=null))switch(W){case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(r(137,n));break;default:Ie(t,n,W,k,s,et)}return;default:if(Uu(n)){for(var le in i)k=i[le],i.hasOwnProperty(le)&&k!==void 0&&!s.hasOwnProperty(le)&&Nd(t,n,le,void 0,s,k);for(at in s)k=s[at],et=i[at],!s.hasOwnProperty(at)||k===et||k===void 0&&et===void 0||Nd(t,n,at,k,s,et);return}}for(var Y in i)k=i[Y],i.hasOwnProperty(Y)&&k!=null&&!s.hasOwnProperty(Y)&&Ie(t,n,Y,null,s,k);for(dt in s)k=s[dt],et=i[dt],!s.hasOwnProperty(dt)||k===et||k==null&&et==null||Ie(t,n,dt,k,s,et)}function e_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function zS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,i=performance.getEntriesByType("resource"),s=0;s<i.length;s++){var l=i[s],u=l.transferSize,m=l.initiatorType,E=l.duration;if(u&&E&&e_(m)){for(m=0,E=l.responseEnd,s+=1;s<i.length;s++){var F=i[s],W=F.startTime;if(W>E)break;var at=F.transferSize,dt=F.initiatorType;at&&e_(dt)&&(F=F.responseEnd,m+=at*(F<E?1:(E-W)/(F-W)))}if(--s,n+=8*(u+m)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Ud=null,Ld=null;function Ko(t){return t.nodeType===9?t:t.ownerDocument}function n_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function i_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function a_(t,n,i,s){return i=Ko(i).createElement(t),i[wt]=s,i[qt]=n,Cn(i,t,n),De(i),i}function Od(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var zd=null;function BS(){var t=window.event;return t&&t.type==="popstate"?t===zd?!1:(zd=t,!0):(zd=null,!1)}var Bd=typeof setTimeout=="function"?setTimeout:void 0,PS=typeof clearTimeout=="function"?clearTimeout:void 0,s_=typeof Promise=="function"?Promise:void 0,r_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Bd,IS=typeof queueMicrotask=="function"?queueMicrotask:typeof s_<"u"?function(t){return s_.resolve(null).then(t).catch(FS)}:Bd;function FS(t){setTimeout(function(){throw t})}function Wa(t){return t==="head"}function o_(t,n){var i=n,s=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(s===0){t.removeChild(l),zr(n);return}s--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")s++;else if(i==="html")Xd(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,Xd(i);for(var u=i.firstChild;u;){var m=u.nextSibling,E=u.nodeName;u[He]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&u.rel.toLowerCase()==="stylesheet"||i.removeChild(u),u=m}}else i==="body"&&Xd(t.ownerDocument.body);i=l}while(i);zr(n)}function l_(t,n){var i=t;t=0;do{var s=i.nextSibling;if(i.nodeType===1?n?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(n?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),s&&s.nodeType===8)if(i=s.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=s}while(i)}function c_(t,n,i){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var u=n[l];0<u.width&&0<u.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function u_(t,n){t=t.style,n=n.style;var i=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(i=n.display,t.display=i==null||typeof i=="boolean"?"":i,i=n.margin,i!=null?t.margin=i:(i=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function HS(t,n,i){return i=i.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Pd(t){var n=t.getBoundingClientRect(),i=getComputedStyle(t);return HS(n,i,t)}function GS(t){return t.documentElement.clientHeight}function VS(t){this.addEventListener("load",t),this.addEventListener("error",t)}function jS(t,n,i,s,l,u,m,E,F){var W=n.nodeType===9?n:n.ownerDocument;try{var at=W.startViewTransition({update:function(){var k=W.defaultView,et=k.navigation&&k.navigation.transition,Ct=W.fonts.status;s();var Xt=[];if(Ct==="loaded"&&(GS(W),W.fonts.status==="loading"&&Xt.push(W.fonts.ready)),Ct=Xt.length,t!==null)for(var le=t.suspenseyImages,Y=0,G=0;G<le.length;G++){var $=le[G];if(!$.complete){var ft=$.getBoundingClientRect();if(0<ft.bottom&&0<ft.right&&ft.top<k.innerHeight&&ft.left<k.innerWidth){if(Y+=N_($),Y>Lc){Xt.length=Ct;break}$=new Promise(VS.bind($)),Xt.push($)}}}if(0<Xt.length)return k=Promise.race([Promise.all(Xt),new Promise(function(Ht){return setTimeout(Ht,500)})]).then(l,l),(et?Promise.allSettled([et.finished,k]):k).then(u,u);if(l(),et)return et.finished.then(u,u);u()},types:i});W.__reactViewTransition=at;var dt=[];return at.ready.then(function(){for(var k=W.documentElement.getAnimations({subtree:!0}),et=0;et<k.length;et++){var Ct=k[et],Xt=Ct.effect,le=Xt.pseudoElement;if(le!=null&&le.startsWith("::view-transition")){dt.push(Ct),Ct=Xt.getKeyframes();for(var Y=le=void 0,G=!0,$=0;$<Ct.length;$++){var ft=Ct[$],Ht=ft.width;if(le===void 0)le=Ht;else if(le!==Ht){G=!1;break}if(Ht=ft.height,Y===void 0)Y=Ht;else if(Y!==Ht){G=!1;break}delete ft.width,delete ft.height,ft.transform==="none"&&delete ft.transform}G&&le!==void 0&&Y!==void 0&&(Xt.setKeyframes(Ct),G=getComputedStyle(Xt.target,Xt.pseudoElement),G.width!==le||G.height!==Y)&&(G=Ct[0],G.width=le,G.height=Y,G=Ct[Ct.length-1],G.width=le,G.height=Y,Xt.setKeyframes(Ct))}}m()},function(k){W.__reactViewTransition===at&&(W.__reactViewTransition=null);try{if(typeof k=="object"&&k!==null)switch(k.name){case"InvalidStateError":(k.message==="View transition was skipped because document visibility state is hidden."||k.message==="Skipping view transition because document visibility state has become hidden."||k.message==="Skipping view transition because viewport size changed."||k.message==="Transition was aborted because of invalid state")&&(k=null)}k!==null&&F(k)}finally{s(),l(),m()}}),at.finished.finally(function(){for(var k=0;k<dt.length;k++)dt[k].cancel();W.__reactViewTransition===at&&(W.__reactViewTransition=null),E()}),at}catch{return s(),l(),m(),null}}function Os(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Os.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:I({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Os.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,i=t.getAnimations({subtree:!0}),s=[],l=0;l<i.length;l++){var u=i[l].effect;u!==null&&u.target===t&&u.pseudoElement===n&&s.push(i[l])}return s},Os.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function f_(t){return{name:t,group:new Os("group",t),imagePair:new Os("image-pair",t),old:new Os("old",t),new:new Os("new",t)}}function ai(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ai.prototype.addEventListener=function(t,n,i){var s=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(s=i.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(h_(u,t,n,i)===-1){var m=this,E=n;i!=null&&typeof i!="boolean"&&i.once===!0&&(E=function(F){m.removeEventListener(t,n,i),typeof n=="function"?n.call(this,F):n.handleEvent(F)}),s!==null&&(l=m.removeEventListener.bind(m,t,n,i),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=wr(i),u.push({type:t,listener:n,optionsOrUseCapture:i,attachedListener:E,cleanup:l}),g(this._fragmentFiber.child,!1,XS,t,E,s)}this._eventListeners=u}};function XS(t,n,i,s){return S(t).addEventListener(n,i,s),!1}ai.prototype.removeEventListener=function(t,n,i){var s=this._eventListeners;if(s!==null&&(n=h_(s,t,n,i),n!==-1)){var l=s[n];i=l.attachedListener;var u=l.cleanup;l=wr(l.optionsOrUseCapture),g(this._fragmentFiber.child,!1,kS,t,i,l),s.splice(n,1),u!==null&&u()}};function kS(t,n,i,s){return S(t).removeEventListener(n,i,s),!1}function wr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function d_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function h_(t,n,i,s){if(t.length===0)return-1;s=d_(s);for(var l=0;l<t.length;l++){var u=t[l];if(u.type===n&&u.listener===i&&d_(u.optionsOrUseCapture)===s)return l}return-1}ai.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=S(n);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var u=i[l];s.addEventListener(u.type,u.attachedListener,wr(u.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),i)for(l=0;l<i.length;l++)u=i[l],s.removeEventListener(u.type,u.attachedListener,wr(u.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},ai.prototype.focus=function(t){g(this._fragmentFiber.child,!0,p_,t,void 0,void 0)};function p_(t,n){return t.tag===6?!1:(t=S(t),iM(t,n))}ai.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,Id,n,void 0,void 0);for(var i=n.length-1;0<=i&&!p_(n[i],t);i--);};function Id(t,n){return n.push(t),!1}ai.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=S(t),t=Ko(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,qS,t,void 0,void 0))};function qS(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ai.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,YS,t,void 0,void 0)};function YS(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}ai.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,WS,t,void 0,void 0);for(var i=n=0;i<Ai.length;i++){var s=Ai[i];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Ai[n++]=s}Ai.length=n}};function WS(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Ai=[],Fd=!1;function ZS(t,n,i){Ai.push({fragmentInstance:t,observer:n,instance:i}),Fd||(Fd=!0,aM(function(){Fd=!1;var s=Ai;Ai=[];for(var l=0;l<s.length;l++){var u=s[l];u.observer.unobserve(u.instance)}}))}ai.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,KS,t,void 0,void 0),t};function KS(t,n){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),n.push.apply(n,i.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}ai.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},ai.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];g(this._fragmentFiber.child,!1,Id,i,void 0,void 0);var s=S(n);if(i.length===0){if(i=s,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(i=n)}n=this._fragmentFiber;var l=s=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=A(n)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=S(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(i[0]),l=S(i[i.length-1]);var u=M(this._fragmentFiber)?n.parentElement:s;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var m=n.compareDocumentPosition(t),E=l.compareDocumentPosition(t),F=m&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=s&&u&&m&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||u&&l===t||F||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!u&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:m,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||QS(n,this._fragmentFiber,i[0],i[i.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function QS(t,n,i,s,l){var u=Ze(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){i=!0;break t}u=u.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;t:{for(u=n,n=y(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===i)&&(n=H(i,u,V),n===null?n=!1:(g(n,!0,z,u,i),u=x,x=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===s)&&(n=H(s,u,V),n===null?n=!1:(g(n,!0,w,u,s),u=x,P=x=null,n=u!==null)),n):!1}function m_(t,n){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ai.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];g(this._fragmentFiber.child,!1,Id,n,void 0,void 0);var i=t!==!1;if(n.length===0){var s=A(this._fragmentFiber);if(s=i?s[1]||s[0]||y(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=S(s),m_(t,i);return}if(s=S(s),s.nodeType!==9){if(s.nodeType===11){i="host"in s?s.host:null,i!==null&&i.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=i?n.length-1:0;s!==(i?-1:n.length);){var l=n[s];l.tag===6?(l=S(l),m_(l,i)):S(l).scrollIntoView(t),s+=i?-1:1}};function JS(t,n){return t=S(t),g_(t,n),!1}function g_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function __(t,n){var i=n._eventListeners;if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];t.addEventListener(l.type,l.attachedListener,wr(l.optionsOrUseCapture))}t.nodeType!==3&&(i=n._observers,i!==null&&i.forEach(function(u){for(var m=0,E=0;E<Ai.length;E++){var F=Ai[E];(F.fragmentInstance!==n||F.observer!==u||F.instance!==t)&&(Ai[m++]=F)}Ai.length=m,u.observe(t)}),g_(t,n))}function $S(t,n){var i=n._eventListeners;if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];t.removeEventListener(l.type,l.attachedListener,wr(l.optionsOrUseCapture))}t.nodeType!==3&&(i=n._observers,i!==null&&i.forEach(function(u){typeof u.rootMargin=="string"?ZS(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Hd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var i=n;switch(n=n.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Hd(i),Zt(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function tM(t,n,i,s){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[He])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=_i(t.nextSibling),t===null)break}return null}function eM(t,n,i){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=_i(t.nextSibling),t===null))return null;return t}function v_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=_i(t.nextSibling),t===null))return null;return t}function Gd(t){return t.data==="$?"||t.data==="$~"}function Vd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function nM(t,n){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||i.readyState!=="loading")n();else{var s=function(){n(),i.removeEventListener("DOMContentLoaded",s)};i.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function _i(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var jd=null;function x_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(n===0)return _i(t.nextSibling);n--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||n++}t=t.nextSibling}return null}function y_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(n===0)return t;n--}else i!=="/$"&&i!=="/&"||n++}t=t.previousSibling}return null}function iM(t,n){function i(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return s}function aM(t){r_(function(){r_(function(n){return t(n)})})}function S_(t,n,i){switch(n=Ko(i),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function M_(t,n,i){for(var s in i){var l=i[s];i.hasOwnProperty(s)&&l!=null&&Ie(t,n,s,null,LS,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ii&&(t.onclick=null),Zt(t)}function Xd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Zt(t)}var vi=new Map,E_=new Set;function Qo(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var pa=At.d;At.d={f:sM,r:rM,D:oM,C:lM,L:cM,m:uM,X:dM,S:fM,M:hM};function sM(){var t=pa.f(),n=Tc();return t||n}function rM(t){var n=me(t);n!==null&&n.tag===5&&n.type==="form"?bg(n):pa.r(t)}var Dr=typeof document>"u"?null:document;function T_(t,n,i){var s=Dr;if(s&&typeof n=="string"&&n){var l=ui(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),E_.has(l)||(E_.add(l),t={rel:t,crossOrigin:i,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),Cn(n,"link",t),De(n),s.head.appendChild(n)))}}function oM(t){pa.D(t),T_("dns-prefetch",t,null)}function lM(t,n){pa.C(t,n),T_("preconnect",t,n)}function cM(t,n,i){pa.L(t,n,i);var s=Dr;if(s&&t&&n){var l='link[rel="preload"][as="'+ui(n)+'"]';n==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+ui(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+ui(i.imageSizes)+'"]')):l+='[href="'+ui(t)+'"]';var u=l;switch(n){case"style":u=Nr(t);break;case"script":u=Ur(t)}if(!(vi.has(u)||(t=I({rel:"preload",href:n==="image"&&i&&i.imageSrcSet?void 0:t,as:n},i),vi.set(u,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(Jo(u))||n==="script"&&s.querySelector($o(u))))){var m=s.createElement("link");Cn(m,"link",t),n==="style"&&(m[pe]=!0,m.onload=m.onerror=function(){Ra(m)}),De(m),s.head.appendChild(m)}}}function uM(t,n){pa.m(t,n);var i=Dr;if(i&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+ui(s)+'"][href="'+ui(t)+'"]',u=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Ur(t)}if(!vi.has(u)&&(t=I({rel:"modulepreload",href:t},n),vi.set(u,t),i.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector($o(u)))return}s=i.createElement("link"),Cn(s,"link",t),De(s),i.head.appendChild(s)}}}function fM(t,n,i){pa.S(t,n,i);var s=Dr;if(s&&t){var l=Kn(s).hoistableStyles,u=Nr(t);n=n||"default";var m=l.get(u);if(!m){var E={loading:0,preload:null};if(m=s.querySelector(Jo(u)))E.loading=5;else{t=I({rel:"stylesheet",href:t,"data-precedence":n},i),(i=vi.get(u))&&kd(t,i);var F=m=s.createElement("link");De(F),Cn(F,"link",t),F._p=new Promise(function(W,at){F.onload=W,F.onerror=at}),F.addEventListener("load",function(){E.loading|=1}),F.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Nc(m,n,s)}m={type:"stylesheet",instance:m,count:1,state:E},l.set(u,m)}}}function dM(t,n){pa.X(t,n);var i=Dr;if(i&&t){var s=Kn(i).hoistableScripts,l=Ur(t),u=s.get(l);u||(u=i.querySelector($o(l)),u||(t=I({src:t,async:!0},n),(n=vi.get(l))&&qd(t,n),u=i.createElement("script"),De(u),Cn(u,"link",t),i.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(l,u))}}function hM(t,n){pa.M(t,n);var i=Dr;if(i&&t){var s=Kn(i).hoistableScripts,l=Ur(t),u=s.get(l);u||(u=i.querySelector($o(l)),u||(t=I({src:t,async:!0,type:"module"},n),(n=vi.get(l))&&qd(t,n),u=i.createElement("script"),De(u),Cn(u,"link",t),i.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(l,u))}}function b_(t,n,i,s){var l=(l=B.current)?Qo(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Nr(i.href),n=Kn(l).hoistableStyles,s=n.get(i),s||(s={type:"style",instance:null,count:0,state:null},n.set(i,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Nr(i.href);var u=Kn(l).hoistableStyles,m=u.get(t);if(m||(l=l.ownerDocument||l,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,m),(u=l.querySelector(Jo(t)))?u._p||(m.instance=u,m.state.loading=5):(u=vi.get(t),u||(u={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},vi.set(t,u)),pM(l,t,u,m.state))),n&&s===null)throw Error(r(528,""));return m}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=i.async,i=i.src,typeof i=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(i=Ur(i),n=Kn(l).hoistableScripts,s=n.get(i),s||(s={type:"script",instance:null,count:0,state:null},n.set(i,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Nr(t){return'href="'+ui(t)+'"'}function Jo(t){return'link[rel="stylesheet"]['+t+"]"}function A_(t){return I({},t,{"data-precedence":t.precedence,precedence:null})}function pM(t,n,i,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[pe]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[pe]=!0,n.onload=n.onerror=Ra.bind(null,n),Cn(n,"link",i),De(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Ur(t){return'[src="'+ui(t)+'"]'}function $o(t){return"script[async]"+t}function R_(t,n,i){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+ui(i.href)+'"]');if(s)return n.instance=s,De(s),s;var l=I({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),De(s),Cn(s,"style",l),Nc(s,i.precedence,t),n.instance=s;case"stylesheet":l=Nr(i.href);var u=t.querySelector(Jo(l));if(u)return n.state.loading|=4,n.instance=u,De(u),u;s=A_(i),(l=vi.get(l))&&kd(s,l),u=(t.ownerDocument||t).createElement("link"),De(u);var m=u;return m._p=new Promise(function(E,F){m.onload=E,m.onerror=F}),Cn(u,"link",s),n.state.loading|=4,Nc(u,i.precedence,t),n.instance=u;case"script":return u=Ur(i.src),(l=t.querySelector($o(u)))?(n.instance=l,De(l),l):(s=i,(l=vi.get(u))&&(s=I({},i),qd(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),De(l),Cn(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Nc(s,i.precedence,t));return n.instance}function Nc(t,n,i){for(var s=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,u=l,m=0;m<s.length;m++){var E=s[m];if(E.dataset.precedence===n)u=E;else if(u!==l)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=i.nodeType===9?i.head:i,n.insertBefore(t,n.firstChild))}function kd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function qd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Uc=null;function C_(t,n,i){if(Uc===null){var s=new Map,l=Uc=new Map;l.set(i,s)}else l=Uc,s=l.get(i),s||(s=new Map,l.set(i,s));if(s.has(t))return s;for(s.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var u=i[l];if(!(u[He]||u[wt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var m=u.getAttribute(n)||"";m=t+m;var E=s.get(m);E?E.push(u):s.set(m,[u])}}return s}function Yd(t,n,i){t=t.ownerDocument||t,t.head.insertBefore(i,n==="title"?t.querySelector("head > title"):null)}function mM(t,n,i){if(i===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function w_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function D_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function N_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function U_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=N_(n),t.suspenseyImages.push(n)),t=vM.bind(t),n.decode().then(t,t))}function gM(t,n,i,s){if(i.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Nr(s.href),u=n.querySelector(Jo(l));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=tl.bind(t),n.then(t,t)),i.state.loading|=4,i.instance=u,De(u);return}u=n.ownerDocument||n,s=A_(s),(l=vi.get(l))&&kd(s,l),u=u.createElement("link"),De(u);var m=u;m._p=new Promise(function(E,F){m.onload=E,m.onerror=F}),Cn(u,"link",s),i.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,n),(n=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=tl.bind(t),n.addEventListener("load",i),n.addEventListener("error",i))}}var Lc=0;function _M(t,n){return t.stylesheets&&t.count===0&&zc(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var s=setTimeout(function(){if(t.stylesheets&&zc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&Lc===0&&(Lc=62500*zS());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&zc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Lc?50:800)+n);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function L_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)zc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function tl(){this.count--,L_(this)}function vM(){this.imgCount--,L_(this)}var Oc=null;function zc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Oc=new Map,n.forEach(xM,t),Oc=null,tl.call(t))}function xM(t,n){if(!(n.state.loading&4)){var i=Oc.get(t);if(i)var s=i.get(null);else{i=new Map,Oc.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var m=l[u];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(i.set(m.dataset.precedence,m),s=m)}s&&i.set(null,s)}l=n.instance,m=l.getAttribute("data-precedence"),u=i.get(m)||s,u===s&&i.set(null,l),i.set(m,l),this.count++,s=tl.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),u?u.parentNode.insertBefore(l,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Lr={$$typeof:ht,Provider:null,Consumer:null,_currentValue:Le,_currentValue2:Le,_threadCount:0};function yM(t,n,i,s,l,u,m,E,F){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=mo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=mo(0),this.hiddenUpdates=mo(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.transitionTypes=null,this.incompleteTransitions=new Map}function O_(t,n,i,s,l,u,m,E,F,W,at,dt){return t=new yM(t,n,i,m,F,W,at,dt,E),n=1,u===!0&&(n|=24),u=Vn(3,null,null,n),t.current=u,u.stateNode=t,n=lf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:s,isDehydrated:i,cache:n},df(u),t}function z_(t){return t?(t=sr,t):sr}function B_(t,n,i,s,l,u){l=z_(l),s.context===null?s.context=l:s.pendingContext=l,s=Ba(n),s.payload={element:i},u=u===void 0?null:u,u!==null&&(s.callback=u),i=Pa(t,s,n),i!==null&&(qn(i,t,n),No(i,t,n))}function P_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<n?i:n}}function Wd(t,n){P_(t,n),(t=t.alternate)&&P_(t,n)}function I_(t){if(t.tag===13||t.tag===31){var n=_s(t,67108864);n!==null&&qn(n,t,67108864),Wd(t,67108864)}}function F_(t){if(t.tag===13||t.tag===31){var n=ii();n=ot(n);var i=_s(t,n);i!==null&&qn(i,t,n),Wd(t,n)}}var Or=!0;function SM(t,n,i,s){var l=Tt.T;Tt.T=null;var u=At.p;try{At.p=2,Zd(t,n,i,s)}finally{At.p=u,Tt.T=l}}function MM(t,n,i,s){var l=Tt.T;Tt.T=null;var u=At.p;try{At.p=8,Zd(t,n,i,s)}finally{At.p=u,Tt.T=l}}function Zd(t,n,i,s){if(Or){var l=Kd(s);if(l===null)Dd(t,n,s,Bc,i),G_(t,s);else if(TM(l,t,n,i,s))s.stopPropagation();else if(G_(t,s),n&4&&-1<EM.indexOf(t)){for(;l!==null;){var u=me(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var m=Bi(u.pendingLanes);if(m!==0){var E=u;for(E.pendingLanes|=2,E.entangledLanes|=2;m;){var F=1<<31-Dn(m);E.entanglements[1]|=F,m&=~F}Wi(u),(Oe&6)===0&&(Sc=X()+500,Yo(0))}}break;case 31:case 13:E=_s(u,2),E!==null&&qn(E,u,2),Tc(),Wd(u,2)}if(u=Kd(s),u===null&&Dd(t,n,s,Bc,i),u===l)break;l=u}l!==null&&s.stopPropagation()}else Dd(t,n,s,null,i)}}function Kd(t){return t=Ou(t),Qd(t)}var Bc=null;function Qd(t){if(Bc=null,t=Ze(t),t!==null){var n=f(t);if(n===null)t=null;else{var i=n.tag;if(i===13){if(t=d(n),t!==null)return t;t=null}else if(i===31){if(t=h(n),t!==null)return t;t=null}else if(i===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Bc=t,null}function H_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(zt()){case ct:return 2;case vt:return 8;case Bt:case It:return 32;case se:return 268435456;default:return 32}default:return 32}}var Jd=!1,Za=null,Ka=null,Qa=null,el=new Map,nl=new Map,Ja=[],EM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function G_(t,n){switch(t){case"focusin":case"focusout":Za=null;break;case"dragenter":case"dragleave":Ka=null;break;case"mouseover":case"mouseout":Qa=null;break;case"pointerover":case"pointerout":el.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":nl.delete(n.pointerId)}}function il(t,n,i,s,l,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:i,eventSystemFlags:s,nativeEvent:u,targetContainers:[l]},n!==null&&(n=me(n),n!==null&&I_(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function TM(t,n,i,s,l){switch(n){case"focusin":return Za=il(Za,t,n,i,s,l),!0;case"dragenter":return Ka=il(Ka,t,n,i,s,l),!0;case"mouseover":return Qa=il(Qa,t,n,i,s,l),!0;case"pointerover":var u=l.pointerId;return el.set(u,il(el.get(u)||null,t,n,i,s,l)),!0;case"gotpointercapture":return u=l.pointerId,nl.set(u,il(nl.get(u)||null,t,n,i,s,l)),!0}return!1}function V_(t){var n=Ze(t.target);if(n!==null){var i=f(n);if(i!==null){if(n=i.tag,n===13){if(n=d(i),n!==null){t.blockedOn=n,Nt(t.priority,function(){F_(i)});return}}else if(n===31){if(n=h(i),n!==null){t.blockedOn=n,Nt(t.priority,function(){F_(i)});return}}else if(n===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Pc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var i=Kd(t.nativeEvent);if(i===null){i=t.nativeEvent;var s=new i.constructor(i.type,i);Lu=s,i.target.dispatchEvent(s),Lu=null}else return n=me(i),n!==null&&I_(n),t.blockedOn=i,!1;n.shift()}return!0}function j_(t,n,i){Pc(t)&&i.delete(n)}function bM(){Jd=!1,Za!==null&&Pc(Za)&&(Za=null),Ka!==null&&Pc(Ka)&&(Ka=null),Qa!==null&&Pc(Qa)&&(Qa=null),el.forEach(j_),nl.forEach(j_)}function Ic(t,n){t.blockedOn===n&&(t.blockedOn=null,Jd||(Jd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,bM)))}var Fc=null;function X_(t){Fc!==t&&(Fc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Fc===t&&(Fc=null);for(var n=0;n<t.length;n+=3){var i=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(Qd(s||i)===null)continue;break}var u=me(i);u!==null&&(t.splice(n,3),n-=3,Lf(u,{pending:!0,data:l,method:i.method,action:s},s,l))}}))}function zr(t){function n(F){return Ic(F,t)}Za!==null&&Ic(Za,t),Ka!==null&&Ic(Ka,t),Qa!==null&&Ic(Qa,t),el.forEach(n),nl.forEach(n);for(var i=0;i<Ja.length;i++){var s=Ja[i];s.blockedOn===t&&(s.blockedOn=null)}for(;0<Ja.length&&(i=Ja[0],i.blockedOn===null);)V_(i),i.blockedOn===null&&Ja.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(s=0;s<i.length;s+=3){var l=i[s],u=i[s+1],m=l[qt]||null;if(typeof u=="function")m||X_(i);else if(m){var E=null;if(u&&u.hasAttribute("formAction")){if(l=u,m=u[qt]||null)E=m.formAction;else if(Qd(l)!==null)continue}else E=m.action;typeof E=="function"?i[s+1]=E:(i.splice(s,3),s-=3),X_(i)}}}function k_(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(m){return l=m})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(i,20)}function i(){if(!s&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(i,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function $d(t){this._internalRoot=t}Hc.prototype.render=$d.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var i=n.current,s=ii();B_(i,s,t,n,null,null)},Hc.prototype.unmount=$d.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;B_(t.current,2,null,t,null,null),Tc(),n[$t]=null}};function Hc(t){this._internalRoot=t}Hc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Mt();t={blockedOn:null,target:t,priority:n};for(var i=0;i<Ja.length&&n!==0&&n<Ja[i].priority;i++);Ja.splice(i,0,t),i===0&&V_(t)}};var q_=e.version;if(q_!=="19.3.1")throw Error(r(527,q_,"19.3.1"));At.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=_(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var AM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Tt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Gc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Gc.isDisabled&&Gc.supportsFiber)try{Ee=Gc.inject(AM),We=Gc}catch{}}return sl.createRoot=function(t,n){if(!c(t))throw Error(r(299));var i=!1,s="",l=zg,u=Bg,m=Pg;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(m=n.onRecoverableError)),n=O_(t,1,!1,null,null,i,s,null,l,u,m,k_),t[$t]=n.current,wd(t),new $d(n)},sl.hydrateRoot=function(t,n,i){if(!c(t))throw Error(r(299));var s=!1,l="",u=zg,m=Bg,E=Pg,F=null;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(u=i.onUncaughtError),i.onCaughtError!==void 0&&(m=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.formState!==void 0&&(F=i.formState)),n=O_(t,1,!0,n,i??null,s,l,F,u,m,E,k_),n.context=z_(null),i=n.current,s=ii(),s=ot(s),l=Ba(s),l.callback=null,Pa(i,l,s),i=s,n.current.lanes=i,ps(n,i),Wi(n),t[$t]=n.current,wd(t),new Hc(n)},sl.version="19.3.1",sl}var nv;function BM(){if(nv)return nh.exports;nv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),nh.exports=zM(),nh.exports}var PM=BM();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cp="171",IM=0,iv=1,FM=2,ux=1,HM=2,ya=3,us=0,Wn=1,Sa=2,ls=0,Jr=1,av=2,sv=3,rv=4,GM=5,js=100,VM=101,jM=102,XM=103,kM=104,qM=200,YM=201,WM=202,ZM=203,Ih=204,Fh=205,KM=206,QM=207,JM=208,$M=209,tE=210,eE=211,nE=212,iE=213,aE=214,Hh=0,Gh=1,Vh=2,eo=3,jh=4,Xh=5,kh=6,qh=7,fx=0,sE=1,rE=2,cs=0,oE=1,lE=2,cE=3,uE=4,fE=5,dE=6,hE=7,dx=300,no=301,io=302,Yh=303,Wh=304,Mu=306,Zh=1e3,qs=1001,Kh=1002,Li=1003,pE=1004,Vc=1005,Ki=1006,rh=1007,Ys=1008,ba=1009,hx=1010,px=1011,ml=1012,wp=1013,Ws=1014,Ma=1015,gl=1016,Dp=1017,Np=1018,ao=1020,mx=35902,gx=1021,_x=1022,Ui=1023,vx=1024,xx=1025,$r=1026,so=1027,yx=1028,Up=1029,Sx=1030,Lp=1031,Op=1033,du=33776,hu=33777,pu=33778,mu=33779,Qh=35840,Jh=35841,$h=35842,tp=35843,ep=36196,np=37492,ip=37496,ap=37808,sp=37809,rp=37810,op=37811,lp=37812,cp=37813,up=37814,fp=37815,dp=37816,hp=37817,pp=37818,mp=37819,gp=37820,_p=37821,gu=36492,vp=36494,xp=36495,Mx=36283,yp=36284,Sp=36285,Mp=36286,mE=3200,gE=3201,Ex=0,_E=1,rs="",oi="srgb",ro="srgb-linear",vu="linear",Ve="srgb",Br=7680,ov=519,vE=512,xE=513,yE=514,Tx=515,SE=516,ME=517,EE=518,TE=519,lv=35044,cv="300 es",Ea=2e3,xu=2001;class lo{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(a)===-1&&r[e].push(a)}hasEventListener(e,a){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(a)!==-1}removeEventListener(e,a){if(this._listeners===void 0)return;const c=this._listeners[e];if(c!==void 0){const f=c.indexOf(a);f!==-1&&c.splice(f,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const c=r.slice(0);for(let f=0,d=c.length;f<d;f++)c[f].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oh=Math.PI/180,Ep=180/Math.PI;function _l(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Ln[o&255]+Ln[o>>8&255]+Ln[o>>16&255]+Ln[o>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[a&63|128]+Ln[a>>8&255]+"-"+Ln[a>>16&255]+Ln[a>>24&255]+Ln[r&255]+Ln[r>>8&255]+Ln[r>>16&255]+Ln[r>>24&255]).toLowerCase()}function Se(o,e,a){return Math.max(e,Math.min(a,o))}function bE(o,e){return(o%e+e)%e}function lh(o,e,a){return(1-a)*o+a*e}function rl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Yn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Ae{constructor(e=0,a=0){Ae.prototype.isVector2=!0,this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const a=this.x,r=this.y,c=e.elements;return this.x=c[0]*a+c[3]*r+c[6],this.y=c[1]*a+c[4]*r+c[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=Se(this.x,e.x,a.x),this.y=Se(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=Se(this.x,e,a),this.y=Se(this.y,e,a),this}clampLength(e,a){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Se(r,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;const r=this.dot(e)/a;return Math.acos(Se(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const a=this.x-e.x,r=this.y-e.y;return a*a+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,r){return this.x=e.x+(a.x-e.x)*r,this.y=e.y+(a.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){const r=Math.cos(a),c=Math.sin(a),f=this.x-e.x,d=this.y-e.y;return this.x=f*r-d*c+e.x,this.y=f*c+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ce{constructor(e,a,r,c,f,d,h,p,_){ce.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,r,c,f,d,h,p,_)}set(e,a,r,c,f,d,h,p,_){const v=this.elements;return v[0]=e,v[1]=c,v[2]=h,v[3]=a,v[4]=f,v[5]=p,v[6]=r,v[7]=d,v[8]=_,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const a=this.elements,r=e.elements;return a[0]=r[0],a[1]=r[1],a[2]=r[2],a[3]=r[3],a[4]=r[4],a[5]=r[5],a[6]=r[6],a[7]=r[7],a[8]=r[8],this}extractBasis(e,a,r){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){const r=e.elements,c=a.elements,f=this.elements,d=r[0],h=r[3],p=r[6],_=r[1],v=r[4],g=r[7],y=r[2],M=r[5],A=r[8],N=c[0],S=c[3],x=c[6],P=c[1],z=c[4],w=c[7],V=c[2],H=c[5],I=c[8];return f[0]=d*N+h*P+p*V,f[3]=d*S+h*z+p*H,f[6]=d*x+h*w+p*I,f[1]=_*N+v*P+g*V,f[4]=_*S+v*z+g*H,f[7]=_*x+v*w+g*I,f[2]=y*N+M*P+A*V,f[5]=y*S+M*z+A*H,f[8]=y*x+M*w+A*I,this}multiplyScalar(e){const a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){const e=this.elements,a=e[0],r=e[1],c=e[2],f=e[3],d=e[4],h=e[5],p=e[6],_=e[7],v=e[8];return a*d*v-a*h*_-r*f*v+r*h*p+c*f*_-c*d*p}invert(){const e=this.elements,a=e[0],r=e[1],c=e[2],f=e[3],d=e[4],h=e[5],p=e[6],_=e[7],v=e[8],g=v*d-h*_,y=h*p-v*f,M=_*f-d*p,A=a*g+r*y+c*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const N=1/A;return e[0]=g*N,e[1]=(c*_-v*r)*N,e[2]=(h*r-c*d)*N,e[3]=y*N,e[4]=(v*a-c*p)*N,e[5]=(c*f-h*a)*N,e[6]=M*N,e[7]=(r*p-_*a)*N,e[8]=(d*a-r*f)*N,this}transpose(){let e;const a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,r,c,f,d,h){const p=Math.cos(f),_=Math.sin(f);return this.set(r*p,r*_,-r*(p*d+_*h)+d+e,-c*_,c*p,-c*(-_*d+p*h)+h+a,0,0,1),this}scale(e,a){return this.premultiply(ch.makeScale(e,a)),this}rotate(e){return this.premultiply(ch.makeRotation(-e)),this}translate(e,a){return this.premultiply(ch.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){const a=Math.cos(e),r=Math.sin(e);return this.set(a,-r,0,r,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){const a=this.elements,r=e.elements;for(let c=0;c<9;c++)if(a[c]!==r[c])return!1;return!0}fromArray(e,a=0){for(let r=0;r<9;r++)this.elements[r]=e[r+a];return this}toArray(e=[],a=0){const r=this.elements;return e[a]=r[0],e[a+1]=r[1],e[a+2]=r[2],e[a+3]=r[3],e[a+4]=r[4],e[a+5]=r[5],e[a+6]=r[6],e[a+7]=r[7],e[a+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ch=new ce;function bx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function yu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function AE(){const o=yu("canvas");return o.style.display="block",o}const uv={};function Kr(o){o in uv||(uv[o]=!0,console.warn(o))}function RE(o,e,a){return new Promise(function(r,c){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:c();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:r()}}setTimeout(f,a)})}function CE(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function wE(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const fv=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dv=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function DE(){const o={enabled:!0,workingColorSpace:ro,spaces:{},convert:function(c,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===Ve&&(c.r=Ta(c.r),c.g=Ta(c.g),c.b=Ta(c.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(c.applyMatrix3(this.spaces[f].toXYZ),c.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Ve&&(c.r=to(c.r),c.g=to(c.g),c.b=to(c.b))),c},fromWorkingColorSpace:function(c,f){return this.convert(c,this.workingColorSpace,f)},toWorkingColorSpace:function(c,f){return this.convert(c,f,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===rs?vu:this.spaces[c].transfer},getLuminanceCoefficients:function(c,f=this.workingColorSpace){return c.fromArray(this.spaces[f].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,f,d){return c.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[ro]:{primaries:e,whitePoint:r,transfer:vu,toXYZ:fv,fromXYZ:dv,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:e,whitePoint:r,transfer:Ve,toXYZ:fv,fromXYZ:dv,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),o}const Ue=DE();function Ta(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function to(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Pr;class NE{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{Pr===void 0&&(Pr=yu("canvas")),Pr.width=e.width,Pr.height=e.height;const r=Pr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),a=Pr}return a.width>2048||a.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),a.toDataURL("image/jpeg",.6)):a.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const a=yu("canvas");a.width=e.width,a.height=e.height;const r=a.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const c=r.getImageData(0,0,e.width,e.height),f=c.data;for(let d=0;d<f.length;d++)f[d]=Ta(f[d]/255)*255;return r.putImageData(c,0,0),a}else if(e.data){const a=e.data.slice(0);for(let r=0;r<a.length;r++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[r]=Math.floor(Ta(a[r]/255)*255):a[r]=Ta(a[r]);return{data:a,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let UE=0;class Ax{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:UE++}),this.uuid=_l(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},c=this.data;if(c!==null){let f;if(Array.isArray(c)){f=[];for(let d=0,h=c.length;d<h;d++)c[d].isDataTexture?f.push(uh(c[d].image)):f.push(uh(c[d]))}else f=uh(c);r.url=f}return a||(e.images[this.uuid]=r),r}}function uh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?NE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let LE=0;class Zn extends lo{constructor(e=Zn.DEFAULT_IMAGE,a=Zn.DEFAULT_MAPPING,r=qs,c=qs,f=Ki,d=Ys,h=Ui,p=ba,_=Zn.DEFAULT_ANISOTROPY,v=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:LE++}),this.uuid=_l(),this.name="",this.source=new Ax(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=r,this.wrapT=c,this.magFilter=f,this.minFilter=d,this.anisotropy=_,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),a||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zh:e.x=e.x-Math.floor(e.x);break;case qs:e.x=e.x<0?0:1;break;case Kh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zh:e.y=e.y-Math.floor(e.y);break;case qs:e.y=e.y<0?0:1;break;case Kh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=dx;Zn.DEFAULT_ANISOTROPY=1;class je{constructor(e=0,a=0,r=0,c=1){je.prototype.isVector4=!0,this.x=e,this.y=a,this.z=r,this.w=c}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,r,c){return this.x=e,this.y=a,this.z=r,this.w=c,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const a=this.x,r=this.y,c=this.z,f=this.w,d=e.elements;return this.x=d[0]*a+d[4]*r+d[8]*c+d[12]*f,this.y=d[1]*a+d[5]*r+d[9]*c+d[13]*f,this.z=d[2]*a+d[6]*r+d[10]*c+d[14]*f,this.w=d[3]*a+d[7]*r+d[11]*c+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,r,c,f;const p=e.elements,_=p[0],v=p[4],g=p[8],y=p[1],M=p[5],A=p[9],N=p[2],S=p[6],x=p[10];if(Math.abs(v-y)<.01&&Math.abs(g-N)<.01&&Math.abs(A-S)<.01){if(Math.abs(v+y)<.1&&Math.abs(g+N)<.1&&Math.abs(A+S)<.1&&Math.abs(_+M+x-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const z=(_+1)/2,w=(M+1)/2,V=(x+1)/2,H=(v+y)/4,I=(g+N)/4,O=(A+S)/4;return z>w&&z>V?z<.01?(r=0,c=.707106781,f=.707106781):(r=Math.sqrt(z),c=H/r,f=I/r):w>V?w<.01?(r=.707106781,c=0,f=.707106781):(c=Math.sqrt(w),r=H/c,f=O/c):V<.01?(r=.707106781,c=.707106781,f=0):(f=Math.sqrt(V),r=I/f,c=O/f),this.set(r,c,f,a),this}let P=Math.sqrt((S-A)*(S-A)+(g-N)*(g-N)+(y-v)*(y-v));return Math.abs(P)<.001&&(P=1),this.x=(S-A)/P,this.y=(g-N)/P,this.z=(y-v)/P,this.w=Math.acos((_+M+x-1)/2),this}setFromMatrixPosition(e){const a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=Se(this.x,e.x,a.x),this.y=Se(this.y,e.y,a.y),this.z=Se(this.z,e.z,a.z),this.w=Se(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=Se(this.x,e,a),this.y=Se(this.y,e,a),this.z=Se(this.z,e,a),this.w=Se(this.w,e,a),this}clampLength(e,a){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Se(r,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,r){return this.x=e.x+(a.x-e.x)*r,this.y=e.y+(a.y-e.y)*r,this.z=e.z+(a.z-e.z)*r,this.w=e.w+(a.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class OE extends lo{constructor(e=1,a=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=1,this.scissor=new je(0,0,e,a),this.scissorTest=!1,this.viewport=new je(0,0,e,a);const c={width:e,height:a,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const f=new Zn(c,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);f.flipY=!1,f.generateMipmaps=r.generateMipmaps,f.internalFormat=r.internalFormat,this.textures=[];const d=r.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,a,r=1){if(this.width!==e||this.height!==a||this.depth!==r){this.width=e,this.height=a,this.depth=r;for(let c=0,f=this.textures.length;c<f;c++)this.textures[c].image.width=e,this.textures[c].image.height=a,this.textures[c].image.depth=r;this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,c=e.textures.length;r<c;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const a=Object.assign({},e.texture.image);return this.texture.source=new Ax(a),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zs extends OE{constructor(e=1,a=1,r={}){super(e,a,r),this.isWebGLRenderTarget=!0}}class Rx extends Zn{constructor(e=null,a=1,r=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:r,depth:c},this.magFilter=Li,this.minFilter=Li,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zE extends Zn{constructor(e=null,a=1,r=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:r,depth:c},this.magFilter=Li,this.minFilter=Li,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vl{constructor(e=0,a=0,r=0,c=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=r,this._w=c}static slerpFlat(e,a,r,c,f,d,h){let p=r[c+0],_=r[c+1],v=r[c+2],g=r[c+3];const y=f[d+0],M=f[d+1],A=f[d+2],N=f[d+3];if(h===0){e[a+0]=p,e[a+1]=_,e[a+2]=v,e[a+3]=g;return}if(h===1){e[a+0]=y,e[a+1]=M,e[a+2]=A,e[a+3]=N;return}if(g!==N||p!==y||_!==M||v!==A){let S=1-h;const x=p*y+_*M+v*A+g*N,P=x>=0?1:-1,z=1-x*x;if(z>Number.EPSILON){const V=Math.sqrt(z),H=Math.atan2(V,x*P);S=Math.sin(S*H)/V,h=Math.sin(h*H)/V}const w=h*P;if(p=p*S+y*w,_=_*S+M*w,v=v*S+A*w,g=g*S+N*w,S===1-h){const V=1/Math.sqrt(p*p+_*_+v*v+g*g);p*=V,_*=V,v*=V,g*=V}}e[a]=p,e[a+1]=_,e[a+2]=v,e[a+3]=g}static multiplyQuaternionsFlat(e,a,r,c,f,d){const h=r[c],p=r[c+1],_=r[c+2],v=r[c+3],g=f[d],y=f[d+1],M=f[d+2],A=f[d+3];return e[a]=h*A+v*g+p*M-_*y,e[a+1]=p*A+v*y+_*g-h*M,e[a+2]=_*A+v*M+h*y-p*g,e[a+3]=v*A-h*g-p*y-_*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,r,c){return this._x=e,this._y=a,this._z=r,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){const r=e._x,c=e._y,f=e._z,d=e._order,h=Math.cos,p=Math.sin,_=h(r/2),v=h(c/2),g=h(f/2),y=p(r/2),M=p(c/2),A=p(f/2);switch(d){case"XYZ":this._x=y*v*g+_*M*A,this._y=_*M*g-y*v*A,this._z=_*v*A+y*M*g,this._w=_*v*g-y*M*A;break;case"YXZ":this._x=y*v*g+_*M*A,this._y=_*M*g-y*v*A,this._z=_*v*A-y*M*g,this._w=_*v*g+y*M*A;break;case"ZXY":this._x=y*v*g-_*M*A,this._y=_*M*g+y*v*A,this._z=_*v*A+y*M*g,this._w=_*v*g-y*M*A;break;case"ZYX":this._x=y*v*g-_*M*A,this._y=_*M*g+y*v*A,this._z=_*v*A-y*M*g,this._w=_*v*g+y*M*A;break;case"YZX":this._x=y*v*g+_*M*A,this._y=_*M*g+y*v*A,this._z=_*v*A-y*M*g,this._w=_*v*g-y*M*A;break;case"XZY":this._x=y*v*g-_*M*A,this._y=_*M*g-y*v*A,this._z=_*v*A+y*M*g,this._w=_*v*g+y*M*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){const r=a/2,c=Math.sin(r);return this._x=e.x*c,this._y=e.y*c,this._z=e.z*c,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const a=e.elements,r=a[0],c=a[4],f=a[8],d=a[1],h=a[5],p=a[9],_=a[2],v=a[6],g=a[10],y=r+h+g;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-_)*M,this._z=(d-c)*M}else if(r>h&&r>g){const M=2*Math.sqrt(1+r-h-g);this._w=(v-p)/M,this._x=.25*M,this._y=(c+d)/M,this._z=(f+_)/M}else if(h>g){const M=2*Math.sqrt(1+h-r-g);this._w=(f-_)/M,this._x=(c+d)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+g-r-h);this._w=(d-c)/M,this._x=(f+_)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let r=e.dot(a)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Se(this.dot(e),-1,1)))}rotateTowards(e,a){const r=this.angleTo(e);if(r===0)return this;const c=Math.min(1,a/r);return this.slerp(e,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){const r=e._x,c=e._y,f=e._z,d=e._w,h=a._x,p=a._y,_=a._z,v=a._w;return this._x=r*v+d*h+c*_-f*p,this._y=c*v+d*p+f*h-r*_,this._z=f*v+d*_+r*p-c*h,this._w=d*v-r*h-c*p-f*_,this._onChangeCallback(),this}slerp(e,a){if(a===0)return this;if(a===1)return this.copy(e);const r=this._x,c=this._y,f=this._z,d=this._w;let h=d*e._w+r*e._x+c*e._y+f*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=r,this._y=c,this._z=f,this;const p=1-h*h;if(p<=Number.EPSILON){const M=1-a;return this._w=M*d+a*this._w,this._x=M*r+a*this._x,this._y=M*c+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const _=Math.sqrt(p),v=Math.atan2(_,h),g=Math.sin((1-a)*v)/_,y=Math.sin(a*v)/_;return this._w=d*g+this._w*y,this._x=r*g+this._x*y,this._y=c*g+this._y*y,this._z=f*g+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,a,r){return this.copy(e).slerp(a,r)}random(){const e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),r=Math.random(),c=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(c*Math.sin(e),c*Math.cos(e),f*Math.sin(a),f*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class tt{constructor(e=0,a=0,r=0){tt.prototype.isVector3=!0,this.x=e,this.y=a,this.z=r}set(e,a,r){return r===void 0&&(r=this.z),this.x=e,this.y=a,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(hv.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(hv.setFromAxisAngle(e,a))}applyMatrix3(e){const a=this.x,r=this.y,c=this.z,f=e.elements;return this.x=f[0]*a+f[3]*r+f[6]*c,this.y=f[1]*a+f[4]*r+f[7]*c,this.z=f[2]*a+f[5]*r+f[8]*c,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const a=this.x,r=this.y,c=this.z,f=e.elements,d=1/(f[3]*a+f[7]*r+f[11]*c+f[15]);return this.x=(f[0]*a+f[4]*r+f[8]*c+f[12])*d,this.y=(f[1]*a+f[5]*r+f[9]*c+f[13])*d,this.z=(f[2]*a+f[6]*r+f[10]*c+f[14])*d,this}applyQuaternion(e){const a=this.x,r=this.y,c=this.z,f=e.x,d=e.y,h=e.z,p=e.w,_=2*(d*c-h*r),v=2*(h*a-f*c),g=2*(f*r-d*a);return this.x=a+p*_+d*g-h*v,this.y=r+p*v+h*_-f*g,this.z=c+p*g+f*v-d*_,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const a=this.x,r=this.y,c=this.z,f=e.elements;return this.x=f[0]*a+f[4]*r+f[8]*c,this.y=f[1]*a+f[5]*r+f[9]*c,this.z=f[2]*a+f[6]*r+f[10]*c,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=Se(this.x,e.x,a.x),this.y=Se(this.y,e.y,a.y),this.z=Se(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=Se(this.x,e,a),this.y=Se(this.y,e,a),this.z=Se(this.z,e,a),this}clampLength(e,a){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Se(r,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,r){return this.x=e.x+(a.x-e.x)*r,this.y=e.y+(a.y-e.y)*r,this.z=e.z+(a.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){const r=e.x,c=e.y,f=e.z,d=a.x,h=a.y,p=a.z;return this.x=c*p-f*h,this.y=f*d-r*p,this.z=r*h-c*d,this}projectOnVector(e){const a=e.lengthSq();if(a===0)return this.set(0,0,0);const r=e.dot(this)/a;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return fh.copy(this).projectOnVector(e),this.sub(fh)}reflect(e){return this.sub(fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;const r=this.dot(e)/a;return Math.acos(Se(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const a=this.x-e.x,r=this.y-e.y,c=this.z-e.z;return a*a+r*r+c*c}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,r){const c=Math.sin(a)*e;return this.x=c*Math.sin(r),this.y=Math.cos(a)*e,this.z=c*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,r){return this.x=e*Math.sin(a),this.y=r,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){const a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){const a=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),c=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=r,this.z=c,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,a=Math.random()*2-1,r=Math.sqrt(1-a*a);return this.x=r*Math.cos(e),this.y=a,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fh=new tt,hv=new vl;class xl{constructor(e=new tt(1/0,1/0,1/0),a=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,r=e.length;a<r;a+=3)this.expandByPoint(Ri.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,r=e.count;a<r;a++)this.expandByPoint(Ri.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,r=e.length;a<r;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){const r=Ri.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(a===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Ri):Ri.fromBufferAttribute(f,d),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),jc.copy(r.boundingBox)),jc.applyMatrix4(e.matrixWorld),this.union(jc)}const c=e.children;for(let f=0,d=c.length;f<d;f++)this.expandByObject(c[f],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,r;return e.normal.x>0?(a=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),a<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ol),Xc.subVectors(this.max,ol),Ir.subVectors(e.a,ol),Fr.subVectors(e.b,ol),Hr.subVectors(e.c,ol),ts.subVectors(Fr,Ir),es.subVectors(Hr,Fr),zs.subVectors(Ir,Hr);let a=[0,-ts.z,ts.y,0,-es.z,es.y,0,-zs.z,zs.y,ts.z,0,-ts.x,es.z,0,-es.x,zs.z,0,-zs.x,-ts.y,ts.x,0,-es.y,es.x,0,-zs.y,zs.x,0];return!dh(a,Ir,Fr,Hr,Xc)||(a=[1,0,0,0,1,0,0,0,1],!dh(a,Ir,Fr,Hr,Xc))?!1:(kc.crossVectors(ts,es),a=[kc.x,kc.y,kc.z],dh(a,Ir,Fr,Hr,Xc))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ma),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ma=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Ri=new tt,jc=new xl,Ir=new tt,Fr=new tt,Hr=new tt,ts=new tt,es=new tt,zs=new tt,ol=new tt,Xc=new tt,kc=new tt,Bs=new tt;function dh(o,e,a,r,c){for(let f=0,d=o.length-3;f<=d;f+=3){Bs.fromArray(o,f);const h=c.x*Math.abs(Bs.x)+c.y*Math.abs(Bs.y)+c.z*Math.abs(Bs.z),p=e.dot(Bs),_=a.dot(Bs),v=r.dot(Bs);if(Math.max(-Math.max(p,_,v),Math.min(p,_,v))>h)return!1}return!0}const BE=new xl,ll=new tt,hh=new tt;class Eu{constructor(e=new tt,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){const r=this.center;a!==void 0?r.copy(a):BE.setFromPoints(e).getCenter(r);let c=0;for(let f=0,d=e.length;f<d;f++)c=Math.max(c,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(c),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){const r=this.center.distanceToSquared(e);return a.copy(e),r>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ll.subVectors(e,this.center);const a=ll.lengthSq();if(a>this.radius*this.radius){const r=Math.sqrt(a),c=(r-this.radius)*.5;this.center.addScaledVector(ll,c/r),this.radius+=c}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ll.copy(e.center).add(hh)),this.expandByPoint(ll.copy(e.center).sub(hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ga=new tt,ph=new tt,qc=new tt,ns=new tt,mh=new tt,Yc=new tt,gh=new tt;class Cx{constructor(e=new tt,a=new tt(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ga)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);const r=a.dot(this.direction);return r<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const a=ga.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(ga.copy(this.origin).addScaledVector(this.direction,a),ga.distanceToSquared(e))}distanceSqToSegment(e,a,r,c){ph.copy(e).add(a).multiplyScalar(.5),qc.copy(a).sub(e).normalize(),ns.copy(this.origin).sub(ph);const f=e.distanceTo(a)*.5,d=-this.direction.dot(qc),h=ns.dot(this.direction),p=-ns.dot(qc),_=ns.lengthSq(),v=Math.abs(1-d*d);let g,y,M,A;if(v>0)if(g=d*p-h,y=d*h-p,A=f*v,g>=0)if(y>=-A)if(y<=A){const N=1/v;g*=N,y*=N,M=g*(g+d*y+2*h)+y*(d*g+y+2*p)+_}else y=f,g=Math.max(0,-(d*y+h)),M=-g*g+y*(y+2*p)+_;else y=-f,g=Math.max(0,-(d*y+h)),M=-g*g+y*(y+2*p)+_;else y<=-A?(g=Math.max(0,-(-d*f+h)),y=g>0?-f:Math.min(Math.max(-f,-p),f),M=-g*g+y*(y+2*p)+_):y<=A?(g=0,y=Math.min(Math.max(-f,-p),f),M=y*(y+2*p)+_):(g=Math.max(0,-(d*f+h)),y=g>0?f:Math.min(Math.max(-f,-p),f),M=-g*g+y*(y+2*p)+_);else y=d>0?-f:f,g=Math.max(0,-(d*y+h)),M=-g*g+y*(y+2*p)+_;return r&&r.copy(this.origin).addScaledVector(this.direction,g),c&&c.copy(ph).addScaledVector(qc,y),M}intersectSphere(e,a){ga.subVectors(e.center,this.origin);const r=ga.dot(this.direction),c=ga.dot(ga)-r*r,f=e.radius*e.radius;if(c>f)return null;const d=Math.sqrt(f-c),h=r-d,p=r+d;return p<0?null:h<0?this.at(p,a):this.at(h,a)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/a;return r>=0?r:null}intersectPlane(e,a){const r=this.distanceToPlane(e);return r===null?null:this.at(r,a)}intersectsPlane(e){const a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let r,c,f,d,h,p;const _=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,y=this.origin;return _>=0?(r=(e.min.x-y.x)*_,c=(e.max.x-y.x)*_):(r=(e.max.x-y.x)*_,c=(e.min.x-y.x)*_),v>=0?(f=(e.min.y-y.y)*v,d=(e.max.y-y.y)*v):(f=(e.max.y-y.y)*v,d=(e.min.y-y.y)*v),r>d||f>c||((f>r||isNaN(r))&&(r=f),(d<c||isNaN(c))&&(c=d),g>=0?(h=(e.min.z-y.z)*g,p=(e.max.z-y.z)*g):(h=(e.max.z-y.z)*g,p=(e.min.z-y.z)*g),r>p||h>c)||((h>r||r!==r)&&(r=h),(p<c||c!==c)&&(c=p),c<0)?null:this.at(r>=0?r:c,a)}intersectsBox(e){return this.intersectBox(e,ga)!==null}intersectTriangle(e,a,r,c,f){mh.subVectors(a,e),Yc.subVectors(r,e),gh.crossVectors(mh,Yc);let d=this.direction.dot(gh),h;if(d>0){if(c)return null;h=1}else if(d<0)h=-1,d=-d;else return null;ns.subVectors(this.origin,e);const p=h*this.direction.dot(Yc.crossVectors(ns,Yc));if(p<0)return null;const _=h*this.direction.dot(mh.cross(ns));if(_<0||p+_>d)return null;const v=-h*ns.dot(gh);return v<0?null:this.at(v/d,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Je{constructor(e,a,r,c,f,d,h,p,_,v,g,y,M,A,N,S){Je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,r,c,f,d,h,p,_,v,g,y,M,A,N,S)}set(e,a,r,c,f,d,h,p,_,v,g,y,M,A,N,S){const x=this.elements;return x[0]=e,x[4]=a,x[8]=r,x[12]=c,x[1]=f,x[5]=d,x[9]=h,x[13]=p,x[2]=_,x[6]=v,x[10]=g,x[14]=y,x[3]=M,x[7]=A,x[11]=N,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(e){const a=this.elements,r=e.elements;return a[0]=r[0],a[1]=r[1],a[2]=r[2],a[3]=r[3],a[4]=r[4],a[5]=r[5],a[6]=r[6],a[7]=r[7],a[8]=r[8],a[9]=r[9],a[10]=r[10],a[11]=r[11],a[12]=r[12],a[13]=r[13],a[14]=r[14],a[15]=r[15],this}copyPosition(e){const a=this.elements,r=e.elements;return a[12]=r[12],a[13]=r[13],a[14]=r[14],this}setFromMatrix3(e){const a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,r){return e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,a,r){return this.set(e.x,a.x,r.x,0,e.y,a.y,r.y,0,e.z,a.z,r.z,0,0,0,0,1),this}extractRotation(e){const a=this.elements,r=e.elements,c=1/Gr.setFromMatrixColumn(e,0).length(),f=1/Gr.setFromMatrixColumn(e,1).length(),d=1/Gr.setFromMatrixColumn(e,2).length();return a[0]=r[0]*c,a[1]=r[1]*c,a[2]=r[2]*c,a[3]=0,a[4]=r[4]*f,a[5]=r[5]*f,a[6]=r[6]*f,a[7]=0,a[8]=r[8]*d,a[9]=r[9]*d,a[10]=r[10]*d,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){const a=this.elements,r=e.x,c=e.y,f=e.z,d=Math.cos(r),h=Math.sin(r),p=Math.cos(c),_=Math.sin(c),v=Math.cos(f),g=Math.sin(f);if(e.order==="XYZ"){const y=d*v,M=d*g,A=h*v,N=h*g;a[0]=p*v,a[4]=-p*g,a[8]=_,a[1]=M+A*_,a[5]=y-N*_,a[9]=-h*p,a[2]=N-y*_,a[6]=A+M*_,a[10]=d*p}else if(e.order==="YXZ"){const y=p*v,M=p*g,A=_*v,N=_*g;a[0]=y+N*h,a[4]=A*h-M,a[8]=d*_,a[1]=d*g,a[5]=d*v,a[9]=-h,a[2]=M*h-A,a[6]=N+y*h,a[10]=d*p}else if(e.order==="ZXY"){const y=p*v,M=p*g,A=_*v,N=_*g;a[0]=y-N*h,a[4]=-d*g,a[8]=A+M*h,a[1]=M+A*h,a[5]=d*v,a[9]=N-y*h,a[2]=-d*_,a[6]=h,a[10]=d*p}else if(e.order==="ZYX"){const y=d*v,M=d*g,A=h*v,N=h*g;a[0]=p*v,a[4]=A*_-M,a[8]=y*_+N,a[1]=p*g,a[5]=N*_+y,a[9]=M*_-A,a[2]=-_,a[6]=h*p,a[10]=d*p}else if(e.order==="YZX"){const y=d*p,M=d*_,A=h*p,N=h*_;a[0]=p*v,a[4]=N-y*g,a[8]=A*g+M,a[1]=g,a[5]=d*v,a[9]=-h*v,a[2]=-_*v,a[6]=M*g+A,a[10]=y-N*g}else if(e.order==="XZY"){const y=d*p,M=d*_,A=h*p,N=h*_;a[0]=p*v,a[4]=-g,a[8]=_*v,a[1]=y*g+N,a[5]=d*v,a[9]=M*g-A,a[2]=A*g-M,a[6]=h*v,a[10]=N*g+y}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(PE,e,IE)}lookAt(e,a,r){const c=this.elements;return si.subVectors(e,a),si.lengthSq()===0&&(si.z=1),si.normalize(),is.crossVectors(r,si),is.lengthSq()===0&&(Math.abs(r.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),is.crossVectors(r,si)),is.normalize(),Wc.crossVectors(si,is),c[0]=is.x,c[4]=Wc.x,c[8]=si.x,c[1]=is.y,c[5]=Wc.y,c[9]=si.y,c[2]=is.z,c[6]=Wc.z,c[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){const r=e.elements,c=a.elements,f=this.elements,d=r[0],h=r[4],p=r[8],_=r[12],v=r[1],g=r[5],y=r[9],M=r[13],A=r[2],N=r[6],S=r[10],x=r[14],P=r[3],z=r[7],w=r[11],V=r[15],H=c[0],I=c[4],O=c[8],R=c[12],T=c[1],L=c[5],nt=c[9],lt=c[13],_t=c[2],ht=c[6],q=c[10],st=c[14],J=c[3],yt=c[7],St=c[11],Vt=c[15];return f[0]=d*H+h*T+p*_t+_*J,f[4]=d*I+h*L+p*ht+_*yt,f[8]=d*O+h*nt+p*q+_*St,f[12]=d*R+h*lt+p*st+_*Vt,f[1]=v*H+g*T+y*_t+M*J,f[5]=v*I+g*L+y*ht+M*yt,f[9]=v*O+g*nt+y*q+M*St,f[13]=v*R+g*lt+y*st+M*Vt,f[2]=A*H+N*T+S*_t+x*J,f[6]=A*I+N*L+S*ht+x*yt,f[10]=A*O+N*nt+S*q+x*St,f[14]=A*R+N*lt+S*st+x*Vt,f[3]=P*H+z*T+w*_t+V*J,f[7]=P*I+z*L+w*ht+V*yt,f[11]=P*O+z*nt+w*q+V*St,f[15]=P*R+z*lt+w*st+V*Vt,this}multiplyScalar(e){const a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){const e=this.elements,a=e[0],r=e[4],c=e[8],f=e[12],d=e[1],h=e[5],p=e[9],_=e[13],v=e[2],g=e[6],y=e[10],M=e[14],A=e[3],N=e[7],S=e[11],x=e[15];return A*(+f*p*g-c*_*g-f*h*y+r*_*y+c*h*M-r*p*M)+N*(+a*p*M-a*_*y+f*d*y-c*d*M+c*_*v-f*p*v)+S*(+a*_*g-a*h*M-f*d*g+r*d*M+f*h*v-r*_*v)+x*(-c*h*v-a*p*g+a*h*y+c*d*g-r*d*y+r*p*v)}transpose(){const e=this.elements;let a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,r){const c=this.elements;return e.isVector3?(c[12]=e.x,c[13]=e.y,c[14]=e.z):(c[12]=e,c[13]=a,c[14]=r),this}invert(){const e=this.elements,a=e[0],r=e[1],c=e[2],f=e[3],d=e[4],h=e[5],p=e[6],_=e[7],v=e[8],g=e[9],y=e[10],M=e[11],A=e[12],N=e[13],S=e[14],x=e[15],P=g*S*_-N*y*_+N*p*M-h*S*M-g*p*x+h*y*x,z=A*y*_-v*S*_-A*p*M+d*S*M+v*p*x-d*y*x,w=v*N*_-A*g*_+A*h*M-d*N*M-v*h*x+d*g*x,V=A*g*p-v*N*p-A*h*y+d*N*y+v*h*S-d*g*S,H=a*P+r*z+c*w+f*V;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/H;return e[0]=P*I,e[1]=(N*y*f-g*S*f-N*c*M+r*S*M+g*c*x-r*y*x)*I,e[2]=(h*S*f-N*p*f+N*c*_-r*S*_-h*c*x+r*p*x)*I,e[3]=(g*p*f-h*y*f-g*c*_+r*y*_+h*c*M-r*p*M)*I,e[4]=z*I,e[5]=(v*S*f-A*y*f+A*c*M-a*S*M-v*c*x+a*y*x)*I,e[6]=(A*p*f-d*S*f-A*c*_+a*S*_+d*c*x-a*p*x)*I,e[7]=(d*y*f-v*p*f+v*c*_-a*y*_-d*c*M+a*p*M)*I,e[8]=w*I,e[9]=(A*g*f-v*N*f-A*r*M+a*N*M+v*r*x-a*g*x)*I,e[10]=(d*N*f-A*h*f+A*r*_-a*N*_-d*r*x+a*h*x)*I,e[11]=(v*h*f-d*g*f-v*r*_+a*g*_+d*r*M-a*h*M)*I,e[12]=V*I,e[13]=(v*N*c-A*g*c+A*r*y-a*N*y-v*r*S+a*g*S)*I,e[14]=(A*h*c-d*N*c-A*r*p+a*N*p+d*r*S-a*h*S)*I,e[15]=(d*g*c-v*h*c+v*r*p-a*g*p-d*r*y+a*h*y)*I,this}scale(e){const a=this.elements,r=e.x,c=e.y,f=e.z;return a[0]*=r,a[4]*=c,a[8]*=f,a[1]*=r,a[5]*=c,a[9]*=f,a[2]*=r,a[6]*=c,a[10]*=f,a[3]*=r,a[7]*=c,a[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],c=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,r,c))}makeTranslation(e,a,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,r,0,0,0,1),this}makeRotationX(e){const a=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,a,-r,0,0,r,a,0,0,0,0,1),this}makeRotationY(e){const a=Math.cos(e),r=Math.sin(e);return this.set(a,0,r,0,0,1,0,0,-r,0,a,0,0,0,0,1),this}makeRotationZ(e){const a=Math.cos(e),r=Math.sin(e);return this.set(a,-r,0,0,r,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){const r=Math.cos(a),c=Math.sin(a),f=1-r,d=e.x,h=e.y,p=e.z,_=f*d,v=f*h;return this.set(_*d+r,_*h-c*p,_*p+c*h,0,_*h+c*p,v*h+r,v*p-c*d,0,_*p-c*h,v*p+c*d,f*p*p+r,0,0,0,0,1),this}makeScale(e,a,r){return this.set(e,0,0,0,0,a,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,a,r,c,f,d){return this.set(1,r,f,0,e,1,d,0,a,c,1,0,0,0,0,1),this}compose(e,a,r){const c=this.elements,f=a._x,d=a._y,h=a._z,p=a._w,_=f+f,v=d+d,g=h+h,y=f*_,M=f*v,A=f*g,N=d*v,S=d*g,x=h*g,P=p*_,z=p*v,w=p*g,V=r.x,H=r.y,I=r.z;return c[0]=(1-(N+x))*V,c[1]=(M+w)*V,c[2]=(A-z)*V,c[3]=0,c[4]=(M-w)*H,c[5]=(1-(y+x))*H,c[6]=(S+P)*H,c[7]=0,c[8]=(A+z)*I,c[9]=(S-P)*I,c[10]=(1-(y+N))*I,c[11]=0,c[12]=e.x,c[13]=e.y,c[14]=e.z,c[15]=1,this}decompose(e,a,r){const c=this.elements;let f=Gr.set(c[0],c[1],c[2]).length();const d=Gr.set(c[4],c[5],c[6]).length(),h=Gr.set(c[8],c[9],c[10]).length();this.determinant()<0&&(f=-f),e.x=c[12],e.y=c[13],e.z=c[14],Ci.copy(this);const _=1/f,v=1/d,g=1/h;return Ci.elements[0]*=_,Ci.elements[1]*=_,Ci.elements[2]*=_,Ci.elements[4]*=v,Ci.elements[5]*=v,Ci.elements[6]*=v,Ci.elements[8]*=g,Ci.elements[9]*=g,Ci.elements[10]*=g,a.setFromRotationMatrix(Ci),r.x=f,r.y=d,r.z=h,this}makePerspective(e,a,r,c,f,d,h=Ea){const p=this.elements,_=2*f/(a-e),v=2*f/(r-c),g=(a+e)/(a-e),y=(r+c)/(r-c);let M,A;if(h===Ea)M=-(d+f)/(d-f),A=-2*d*f/(d-f);else if(h===xu)M=-d/(d-f),A=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=_,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=v,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=A,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,a,r,c,f,d,h=Ea){const p=this.elements,_=1/(a-e),v=1/(r-c),g=1/(d-f),y=(a+e)*_,M=(r+c)*v;let A,N;if(h===Ea)A=(d+f)*g,N=-2*g;else if(h===xu)A=f*g,N=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*_,p[4]=0,p[8]=0,p[12]=-y,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=N,p[14]=-A,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const a=this.elements,r=e.elements;for(let c=0;c<16;c++)if(a[c]!==r[c])return!1;return!0}fromArray(e,a=0){for(let r=0;r<16;r++)this.elements[r]=e[r+a];return this}toArray(e=[],a=0){const r=this.elements;return e[a]=r[0],e[a+1]=r[1],e[a+2]=r[2],e[a+3]=r[3],e[a+4]=r[4],e[a+5]=r[5],e[a+6]=r[6],e[a+7]=r[7],e[a+8]=r[8],e[a+9]=r[9],e[a+10]=r[10],e[a+11]=r[11],e[a+12]=r[12],e[a+13]=r[13],e[a+14]=r[14],e[a+15]=r[15],e}}const Gr=new tt,Ci=new Je,PE=new tt(0,0,0),IE=new tt(1,1,1),is=new tt,Wc=new tt,si=new tt,pv=new Je,mv=new vl;class Qi{constructor(e=0,a=0,r=0,c=Qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=r,this._order=c}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,r,c=this._order){return this._x=e,this._y=a,this._z=r,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,r=!0){const c=e.elements,f=c[0],d=c[4],h=c[8],p=c[1],_=c[5],v=c[9],g=c[2],y=c[6],M=c[10];switch(a){case"XYZ":this._y=Math.asin(Se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(y,_),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(p,_)):(this._y=Math.atan2(-g,f),this._z=0);break;case"ZXY":this._x=Math.asin(Se(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-g,M),this._z=Math.atan2(-d,_)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-Se(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-d,_));break;case"YZX":this._z=Math.asin(Se(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,_),this._y=Math.atan2(-g,f)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,_),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,r){return pv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pv,a,r)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return mv.setFromEuler(this),this.setFromQuaternion(mv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qi.DEFAULT_ORDER="XYZ";class wx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let FE=0;const gv=new tt,Vr=new vl,_a=new Je,Zc=new tt,cl=new tt,HE=new tt,GE=new vl,_v=new tt(1,0,0),vv=new tt(0,1,0),xv=new tt(0,0,1),yv={type:"added"},VE={type:"removed"},jr={type:"childadded",child:null},_h={type:"childremoved",child:null};class Gn extends lo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:FE++}),this.uuid=_l(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gn.DEFAULT_UP.clone();const e=new tt,a=new Qi,r=new vl,c=new tt(1,1,1);function f(){r.setFromEuler(a,!1)}function d(){a.setFromQuaternion(r,void 0,!1)}a._onChange(f),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new Je},normalMatrix:{value:new ce}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=Gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return Vr.setFromAxisAngle(e,a),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(e,a){return Vr.setFromAxisAngle(e,a),this.quaternion.premultiply(Vr),this}rotateX(e){return this.rotateOnAxis(_v,e)}rotateY(e){return this.rotateOnAxis(vv,e)}rotateZ(e){return this.rotateOnAxis(xv,e)}translateOnAxis(e,a){return gv.copy(e).applyQuaternion(this.quaternion),this.position.add(gv.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(_v,e)}translateY(e){return this.translateOnAxis(vv,e)}translateZ(e){return this.translateOnAxis(xv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_a.copy(this.matrixWorld).invert())}lookAt(e,a,r){e.isVector3?Zc.copy(e):Zc.set(e,a,r);const c=this.parent;this.updateWorldMatrix(!0,!1),cl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_a.lookAt(cl,Zc,this.up):_a.lookAt(Zc,cl,this.up),this.quaternion.setFromRotationMatrix(_a),c&&(_a.extractRotation(c.matrixWorld),Vr.setFromRotationMatrix(_a),this.quaternion.premultiply(Vr.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yv),jr.child=e,this.dispatchEvent(jr),jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(VE),_h.child=e,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_a.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_a.multiply(e.parent.matrixWorld)),e.applyMatrix4(_a),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yv),jr.child=e,this.dispatchEvent(jr),jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let r=0,c=this.children.length;r<c;r++){const d=this.children[r].getObjectByProperty(e,a);if(d!==void 0)return d}}getObjectsByProperty(e,a,r=[]){this[e]===a&&r.push(this);const c=this.children;for(let f=0,d=c.length;f<d;f++)c[f].getObjectsByProperty(e,a,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,e,HE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,GE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(e){e(this);const a=this.children;for(let r=0,c=a.length;r<c;r++)a[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const a=this.children;for(let r=0,c=a.length;r<c;r++)a[r].traverseVisible(e)}traverseAncestors(e){const a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const a=this.children;for(let r=0,c=a.length;r<c;r++)a[r].updateMatrixWorld(e)}updateWorldMatrix(e,a){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const c=this.children;for(let f=0,d=c.length;f<d;f++)c[f].updateWorldMatrix(!1,!0)}}toJSON(e){const a=e===void 0||typeof e=="string",r={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const c={};c.uuid=this.uuid,c.type=this.type,this.name!==""&&(c.name=this.name),this.castShadow===!0&&(c.castShadow=!0),this.receiveShadow===!0&&(c.receiveShadow=!0),this.visible===!1&&(c.visible=!1),this.frustumCulled===!1&&(c.frustumCulled=!1),this.renderOrder!==0&&(c.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(c.matrixAutoUpdate=!1),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.visibility=this._visibility,c.active=this._active,c.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.geometryCount=this._geometryCount,c.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(c.boundingSphere={center:c.boundingSphere.center.toArray(),radius:c.boundingSphere.radius}),this.boundingBox!==null&&(c.boundingBox={min:c.boundingBox.min.toArray(),max:c.boundingBox.max.toArray()}));function f(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let _=0,v=p.length;_<v;_++){const g=p[_];f(e.shapes,g)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,_=this.material.length;p<_;p++)h.push(f(e.materials,this.material[p]));c.material=h}else c.material=f(e.materials,this.material);if(this.children.length>0){c.children=[];for(let h=0;h<this.children.length;h++)c.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){c.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];c.animations.push(f(e.animations,p))}}if(a){const h=d(e.geometries),p=d(e.materials),_=d(e.textures),v=d(e.images),g=d(e.shapes),y=d(e.skeletons),M=d(e.animations),A=d(e.nodes);h.length>0&&(r.geometries=h),p.length>0&&(r.materials=p),_.length>0&&(r.textures=_),v.length>0&&(r.images=v),g.length>0&&(r.shapes=g),y.length>0&&(r.skeletons=y),M.length>0&&(r.animations=M),A.length>0&&(r.nodes=A)}return r.object=c,r;function d(h){const p=[];for(const _ in h){const v=h[_];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let r=0;r<e.children.length;r++){const c=e.children[r];this.add(c.clone())}return this}}Gn.DEFAULT_UP=new tt(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wi=new tt,va=new tt,vh=new tt,xa=new tt,Xr=new tt,kr=new tt,Sv=new tt,xh=new tt,yh=new tt,Sh=new tt,Mh=new je,Eh=new je,Th=new je;class Ni{constructor(e=new tt,a=new tt,r=new tt){this.a=e,this.b=a,this.c=r}static getNormal(e,a,r,c){c.subVectors(r,a),wi.subVectors(e,a),c.cross(wi);const f=c.lengthSq();return f>0?c.multiplyScalar(1/Math.sqrt(f)):c.set(0,0,0)}static getBarycoord(e,a,r,c,f){wi.subVectors(c,a),va.subVectors(r,a),vh.subVectors(e,a);const d=wi.dot(wi),h=wi.dot(va),p=wi.dot(vh),_=va.dot(va),v=va.dot(vh),g=d*_-h*h;if(g===0)return f.set(0,0,0),null;const y=1/g,M=(_*p-h*v)*y,A=(d*v-h*p)*y;return f.set(1-M-A,A,M)}static containsPoint(e,a,r,c){return this.getBarycoord(e,a,r,c,xa)===null?!1:xa.x>=0&&xa.y>=0&&xa.x+xa.y<=1}static getInterpolation(e,a,r,c,f,d,h,p){return this.getBarycoord(e,a,r,c,xa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,xa.x),p.addScaledVector(d,xa.y),p.addScaledVector(h,xa.z),p)}static getInterpolatedAttribute(e,a,r,c,f,d){return Mh.setScalar(0),Eh.setScalar(0),Th.setScalar(0),Mh.fromBufferAttribute(e,a),Eh.fromBufferAttribute(e,r),Th.fromBufferAttribute(e,c),d.setScalar(0),d.addScaledVector(Mh,f.x),d.addScaledVector(Eh,f.y),d.addScaledVector(Th,f.z),d}static isFrontFacing(e,a,r,c){return wi.subVectors(r,a),va.subVectors(e,a),wi.cross(va).dot(c)<0}set(e,a,r){return this.a.copy(e),this.b.copy(a),this.c.copy(r),this}setFromPointsAndIndices(e,a,r,c){return this.a.copy(e[a]),this.b.copy(e[r]),this.c.copy(e[c]),this}setFromAttributeAndIndices(e,a,r,c){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,c),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),va.subVectors(this.a,this.b),wi.cross(va).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return Ni.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,r,c,f){return Ni.getInterpolation(e,this.a,this.b,this.c,a,r,c,f)}containsPoint(e){return Ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){const r=this.a,c=this.b,f=this.c;let d,h;Xr.subVectors(c,r),kr.subVectors(f,r),xh.subVectors(e,r);const p=Xr.dot(xh),_=kr.dot(xh);if(p<=0&&_<=0)return a.copy(r);yh.subVectors(e,c);const v=Xr.dot(yh),g=kr.dot(yh);if(v>=0&&g<=v)return a.copy(c);const y=p*g-v*_;if(y<=0&&p>=0&&v<=0)return d=p/(p-v),a.copy(r).addScaledVector(Xr,d);Sh.subVectors(e,f);const M=Xr.dot(Sh),A=kr.dot(Sh);if(A>=0&&M<=A)return a.copy(f);const N=M*_-p*A;if(N<=0&&_>=0&&A<=0)return h=_/(_-A),a.copy(r).addScaledVector(kr,h);const S=v*A-M*g;if(S<=0&&g-v>=0&&M-A>=0)return Sv.subVectors(f,c),h=(g-v)/(g-v+(M-A)),a.copy(c).addScaledVector(Sv,h);const x=1/(S+N+y);return d=N*x,h=y*x,a.copy(r).addScaledVector(Xr,d).addScaledVector(kr,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Dx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Kc={h:0,s:0,l:0};function bh(o,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(e-o)*6*a:a<1/2?e:a<2/3?o+(e-o)*6*(2/3-a):o}class be{constructor(e,a,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,r)}set(e,a,r){if(a===void 0&&r===void 0){const c=e;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(e,a,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ue.toWorkingColorSpace(this,a),this}setRGB(e,a,r,c=Ue.workingColorSpace){return this.r=e,this.g=a,this.b=r,Ue.toWorkingColorSpace(this,c),this}setHSL(e,a,r,c=Ue.workingColorSpace){if(e=bE(e,1),a=Se(a,0,1),r=Se(r,0,1),a===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+a):r+a-r*a,d=2*r-f;this.r=bh(d,f,e+1/3),this.g=bh(d,f,e),this.b=bh(d,f,e-1/3)}return Ue.toWorkingColorSpace(this,c),this}setStyle(e,a=oi){function r(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=c[1],h=c[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=c[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(d===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=oi){const r=Dx[e.toLowerCase()];return r!==void 0?this.setHex(r,a):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}copyLinearToSRGB(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return Ue.fromWorkingColorSpace(On.copy(this),e),Math.round(Se(On.r*255,0,255))*65536+Math.round(Se(On.g*255,0,255))*256+Math.round(Se(On.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=Ue.workingColorSpace){Ue.fromWorkingColorSpace(On.copy(this),a);const r=On.r,c=On.g,f=On.b,d=Math.max(r,c,f),h=Math.min(r,c,f);let p,_;const v=(h+d)/2;if(h===d)p=0,_=0;else{const g=d-h;switch(_=v<=.5?g/(d+h):g/(2-d-h),d){case r:p=(c-f)/g+(c<f?6:0);break;case c:p=(f-r)/g+2;break;case f:p=(r-c)/g+4;break}p/=6}return e.h=p,e.s=_,e.l=v,e}getRGB(e,a=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(On.copy(this),a),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=oi){Ue.fromWorkingColorSpace(On.copy(this),e);const a=On.r,r=On.g,c=On.b;return e!==oi?`color(${e} ${a.toFixed(3)} ${r.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(r*255)},${Math.round(c*255)})`}offsetHSL(e,a,r){return this.getHSL(as),this.setHSL(as.h+e,as.s+a,as.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,r){return this.r=e.r+(a.r-e.r)*r,this.g=e.g+(a.g-e.g)*r,this.b=e.b+(a.b-e.b)*r,this}lerpHSL(e,a){this.getHSL(as),e.getHSL(Kc);const r=lh(as.h,Kc.h,a),c=lh(as.s,Kc.s,a),f=lh(as.l,Kc.l,a);return this.setHSL(r,c,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const a=this.r,r=this.g,c=this.b,f=e.elements;return this.r=f[0]*a+f[3]*r+f[6]*c,this.g=f[1]*a+f[4]*r+f[7]*c,this.b=f[2]*a+f[5]*r+f[8]*c,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new be;be.NAMES=Dx;let jE=0;class co extends lo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jE++}),this.uuid=_l(),this.name="",this.type="Material",this.blending=Jr,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ih,this.blendDst=Fh,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ov,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Br,this.stencilZFail=Br,this.stencilZPass=Br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const a in e){const r=e[a];if(r===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const c=this[a];if(c===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(r):c&&c.isVector3&&r&&r.isVector3?c.copy(r):this[a]=r}}toJSON(e){const a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Jr&&(r.blending=this.blending),this.side!==us&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Ih&&(r.blendSrc=this.blendSrc),this.blendDst!==Fh&&(r.blendDst=this.blendDst),this.blendEquation!==js&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==eo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ov&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Br&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Br&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Br&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function c(f){const d=[];for(const h in f){const p=f[h];delete p.metadata,d.push(p)}return d}if(a){const f=c(e.textures),d=c(e.images);f.length>0&&(r.textures=f),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const a=e.clippingPlanes;let r=null;if(a!==null){const c=a.length;r=new Array(c);for(let f=0;f!==c;++f)r[f]=a[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Su extends co{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=fx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const fn=new tt,Qc=new Ae;class Oi{constructor(e,a,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=r,this.usage=lv,this.updateRanges=[],this.gpuType=Ma,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,a,r){e*=this.itemSize,r*=a.itemSize;for(let c=0,f=this.itemSize;c<f;c++)this.array[e+c]=a.array[r+c];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,r=this.count;a<r;a++)Qc.fromBufferAttribute(this,a),Qc.applyMatrix3(e),this.setXY(a,Qc.x,Qc.y);else if(this.itemSize===3)for(let a=0,r=this.count;a<r;a++)fn.fromBufferAttribute(this,a),fn.applyMatrix3(e),this.setXYZ(a,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let a=0,r=this.count;a<r;a++)fn.fromBufferAttribute(this,a),fn.applyMatrix4(e),this.setXYZ(a,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let a=0,r=this.count;a<r;a++)fn.fromBufferAttribute(this,a),fn.applyNormalMatrix(e),this.setXYZ(a,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let a=0,r=this.count;a<r;a++)fn.fromBufferAttribute(this,a),fn.transformDirection(e),this.setXYZ(a,fn.x,fn.y,fn.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let r=this.array[e*this.itemSize+a];return this.normalized&&(r=rl(r,this.array)),r}setComponent(e,a,r){return this.normalized&&(r=Yn(r,this.array)),this.array[e*this.itemSize+a]=r,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=rl(a,this.array)),a}setX(e,a){return this.normalized&&(a=Yn(a,this.array)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=rl(a,this.array)),a}setY(e,a){return this.normalized&&(a=Yn(a,this.array)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=rl(a,this.array)),a}setZ(e,a){return this.normalized&&(a=Yn(a,this.array)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=rl(a,this.array)),a}setW(e,a){return this.normalized&&(a=Yn(a,this.array)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,r){return e*=this.itemSize,this.normalized&&(a=Yn(a,this.array),r=Yn(r,this.array)),this.array[e+0]=a,this.array[e+1]=r,this}setXYZ(e,a,r,c){return e*=this.itemSize,this.normalized&&(a=Yn(a,this.array),r=Yn(r,this.array),c=Yn(c,this.array)),this.array[e+0]=a,this.array[e+1]=r,this.array[e+2]=c,this}setXYZW(e,a,r,c,f){return e*=this.itemSize,this.normalized&&(a=Yn(a,this.array),r=Yn(r,this.array),c=Yn(c,this.array),f=Yn(f,this.array)),this.array[e+0]=a,this.array[e+1]=r,this.array[e+2]=c,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lv&&(e.usage=this.usage),e}}class Nx extends Oi{constructor(e,a,r){super(new Uint16Array(e),a,r)}}class Ux extends Oi{constructor(e,a,r){super(new Uint32Array(e),a,r)}}class ci extends Oi{constructor(e,a,r){super(new Float32Array(e),a,r)}}let XE=0;const xi=new Je,Ah=new Gn,qr=new tt,ri=new xl,ul=new xl,Sn=new tt;class zi extends lo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:XE++}),this.uuid=_l(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bx(e)?Ux:Nx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,r=0){this.groups.push({start:e,count:a,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new ce().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(e),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,a,r){return xi.makeTranslation(e,a,r),this.applyMatrix4(xi),this}scale(e,a,r){return xi.makeScale(e,a,r),this.applyMatrix4(xi),this}lookAt(e){return Ah.lookAt(e),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(e){const a=this.getAttribute("position");if(a===void 0){const r=[];for(let c=0,f=e.length;c<f;c++){const d=e[c];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new ci(r,3))}else{const r=Math.min(e.length,a.count);for(let c=0;c<r;c++){const f=e[c];a.setXYZ(c,f.x,f.y,f.z||0)}e.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xl);const e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let r=0,c=a.length;r<c;r++){const f=a[r];ri.setFromBufferAttribute(f),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Eu);const e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(e){const r=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),a)for(let f=0,d=a.length;f<d;f++){const h=a[f];ul.setFromBufferAttribute(h),this.morphTargetsRelative?(Sn.addVectors(ri.min,ul.min),ri.expandByPoint(Sn),Sn.addVectors(ri.max,ul.max),ri.expandByPoint(Sn)):(ri.expandByPoint(ul.min),ri.expandByPoint(ul.max))}ri.getCenter(r);let c=0;for(let f=0,d=e.count;f<d;f++)Sn.fromBufferAttribute(e,f),c=Math.max(c,r.distanceToSquared(Sn));if(a)for(let f=0,d=a.length;f<d;f++){const h=a[f],p=this.morphTargetsRelative;for(let _=0,v=h.count;_<v;_++)Sn.fromBufferAttribute(h,_),p&&(qr.fromBufferAttribute(e,_),Sn.add(qr)),c=Math.max(c,r.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=a.position,c=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oi(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),h=[],p=[];for(let O=0;O<r.count;O++)h[O]=new tt,p[O]=new tt;const _=new tt,v=new tt,g=new tt,y=new Ae,M=new Ae,A=new Ae,N=new tt,S=new tt;function x(O,R,T){_.fromBufferAttribute(r,O),v.fromBufferAttribute(r,R),g.fromBufferAttribute(r,T),y.fromBufferAttribute(f,O),M.fromBufferAttribute(f,R),A.fromBufferAttribute(f,T),v.sub(_),g.sub(_),M.sub(y),A.sub(y);const L=1/(M.x*A.y-A.x*M.y);isFinite(L)&&(N.copy(v).multiplyScalar(A.y).addScaledVector(g,-M.y).multiplyScalar(L),S.copy(g).multiplyScalar(M.x).addScaledVector(v,-A.x).multiplyScalar(L),h[O].add(N),h[R].add(N),h[T].add(N),p[O].add(S),p[R].add(S),p[T].add(S))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let O=0,R=P.length;O<R;++O){const T=P[O],L=T.start,nt=T.count;for(let lt=L,_t=L+nt;lt<_t;lt+=3)x(e.getX(lt+0),e.getX(lt+1),e.getX(lt+2))}const z=new tt,w=new tt,V=new tt,H=new tt;function I(O){V.fromBufferAttribute(c,O),H.copy(V);const R=h[O];z.copy(R),z.sub(V.multiplyScalar(V.dot(R))).normalize(),w.crossVectors(H,R);const L=w.dot(p[O])<0?-1:1;d.setXYZW(O,z.x,z.y,z.z,L)}for(let O=0,R=P.length;O<R;++O){const T=P[O],L=T.start,nt=T.count;for(let lt=L,_t=L+nt;lt<_t;lt+=3)I(e.getX(lt+0)),I(e.getX(lt+1)),I(e.getX(lt+2))}}computeVertexNormals(){const e=this.index,a=this.getAttribute("position");if(a!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Oi(new Float32Array(a.count*3),3),this.setAttribute("normal",r);else for(let y=0,M=r.count;y<M;y++)r.setXYZ(y,0,0,0);const c=new tt,f=new tt,d=new tt,h=new tt,p=new tt,_=new tt,v=new tt,g=new tt;if(e)for(let y=0,M=e.count;y<M;y+=3){const A=e.getX(y+0),N=e.getX(y+1),S=e.getX(y+2);c.fromBufferAttribute(a,A),f.fromBufferAttribute(a,N),d.fromBufferAttribute(a,S),v.subVectors(d,f),g.subVectors(c,f),v.cross(g),h.fromBufferAttribute(r,A),p.fromBufferAttribute(r,N),_.fromBufferAttribute(r,S),h.add(v),p.add(v),_.add(v),r.setXYZ(A,h.x,h.y,h.z),r.setXYZ(N,p.x,p.y,p.z),r.setXYZ(S,_.x,_.y,_.z)}else for(let y=0,M=a.count;y<M;y+=3)c.fromBufferAttribute(a,y+0),f.fromBufferAttribute(a,y+1),d.fromBufferAttribute(a,y+2),v.subVectors(d,f),g.subVectors(c,f),v.cross(g),r.setXYZ(y+0,v.x,v.y,v.z),r.setXYZ(y+1,v.x,v.y,v.z),r.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let a=0,r=e.count;a<r;a++)Sn.fromBufferAttribute(e,a),Sn.normalize(),e.setXYZ(a,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(h,p){const _=h.array,v=h.itemSize,g=h.normalized,y=new _.constructor(p.length*v);let M=0,A=0;for(let N=0,S=p.length;N<S;N++){h.isInterleavedBufferAttribute?M=p[N]*h.data.stride+h.offset:M=p[N]*v;for(let x=0;x<v;x++)y[A++]=_[M++]}return new Oi(y,v,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new zi,r=this.index.array,c=this.attributes;for(const h in c){const p=c[h],_=e(p,r);a.setAttribute(h,_)}const f=this.morphAttributes;for(const h in f){const p=[],_=f[h];for(let v=0,g=_.length;v<g;v++){const y=_[v],M=e(y,r);p.push(M)}a.morphAttributes[h]=p}a.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const _=d[h];a.addGroup(_.start,_.count,_.materialIndex)}return a}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const _ in p)p[_]!==void 0&&(e[_]=p[_]);return e}e.data={attributes:{}};const a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const r=this.attributes;for(const p in r){const _=r[p];e.data.attributes[p]=_.toJSON(e.data)}const c={};let f=!1;for(const p in this.morphAttributes){const _=this.morphAttributes[p],v=[];for(let g=0,y=_.length;g<y;g++){const M=_[g];v.push(M.toJSON(e.data))}v.length>0&&(c[p]=v,f=!0)}f&&(e.data.morphAttributes=c,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(a));const c=e.attributes;for(const _ in c){const v=c[_];this.setAttribute(_,v.clone(a))}const f=e.morphAttributes;for(const _ in f){const v=[],g=f[_];for(let y=0,M=g.length;y<M;y++)v.push(g[y].clone(a));this.morphAttributes[_]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let _=0,v=d.length;_<v;_++){const g=d[_];this.addGroup(g.start,g.count,g.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mv=new Je,Ps=new Cx,Jc=new Eu,Ev=new tt,$c=new tt,tu=new tt,eu=new tt,Rh=new tt,nu=new tt,Tv=new tt,iu=new tt;class yi extends Gn{constructor(e=new zi,a=new Su){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,r=Object.keys(a);if(r.length>0){const c=a[r[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=c.length;f<d;f++){const h=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,a){const r=this.geometry,c=r.attributes.position,f=r.morphAttributes.position,d=r.morphTargetsRelative;a.fromBufferAttribute(c,e);const h=this.morphTargetInfluences;if(f&&h){nu.set(0,0,0);for(let p=0,_=f.length;p<_;p++){const v=h[p],g=f[p];v!==0&&(Rh.fromBufferAttribute(g,e),d?nu.addScaledVector(Rh,v):nu.addScaledVector(Rh.sub(a),v))}a.add(nu)}return a}raycast(e,a){const r=this.geometry,c=this.material,f=this.matrixWorld;c!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Jc.copy(r.boundingSphere),Jc.applyMatrix4(f),Ps.copy(e.ray).recast(e.near),!(Jc.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(Jc,Ev)===null||Ps.origin.distanceToSquared(Ev)>(e.far-e.near)**2))&&(Mv.copy(f).invert(),Ps.copy(e.ray).applyMatrix4(Mv),!(r.boundingBox!==null&&Ps.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,a,Ps)))}_computeIntersections(e,a,r){let c;const f=this.geometry,d=this.material,h=f.index,p=f.attributes.position,_=f.attributes.uv,v=f.attributes.uv1,g=f.attributes.normal,y=f.groups,M=f.drawRange;if(h!==null)if(Array.isArray(d))for(let A=0,N=y.length;A<N;A++){const S=y[A],x=d[S.materialIndex],P=Math.max(S.start,M.start),z=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let w=P,V=z;w<V;w+=3){const H=h.getX(w),I=h.getX(w+1),O=h.getX(w+2);c=au(this,x,e,r,_,v,g,H,I,O),c&&(c.faceIndex=Math.floor(w/3),c.face.materialIndex=S.materialIndex,a.push(c))}}else{const A=Math.max(0,M.start),N=Math.min(h.count,M.start+M.count);for(let S=A,x=N;S<x;S+=3){const P=h.getX(S),z=h.getX(S+1),w=h.getX(S+2);c=au(this,d,e,r,_,v,g,P,z,w),c&&(c.faceIndex=Math.floor(S/3),a.push(c))}}else if(p!==void 0)if(Array.isArray(d))for(let A=0,N=y.length;A<N;A++){const S=y[A],x=d[S.materialIndex],P=Math.max(S.start,M.start),z=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let w=P,V=z;w<V;w+=3){const H=w,I=w+1,O=w+2;c=au(this,x,e,r,_,v,g,H,I,O),c&&(c.faceIndex=Math.floor(w/3),c.face.materialIndex=S.materialIndex,a.push(c))}}else{const A=Math.max(0,M.start),N=Math.min(p.count,M.start+M.count);for(let S=A,x=N;S<x;S+=3){const P=S,z=S+1,w=S+2;c=au(this,d,e,r,_,v,g,P,z,w),c&&(c.faceIndex=Math.floor(S/3),a.push(c))}}}}function kE(o,e,a,r,c,f,d,h){let p;if(e.side===Wn?p=r.intersectTriangle(d,f,c,!0,h):p=r.intersectTriangle(c,f,d,e.side===us,h),p===null)return null;iu.copy(h),iu.applyMatrix4(o.matrixWorld);const _=a.ray.origin.distanceTo(iu);return _<a.near||_>a.far?null:{distance:_,point:iu.clone(),object:o}}function au(o,e,a,r,c,f,d,h,p,_){o.getVertexPosition(h,$c),o.getVertexPosition(p,tu),o.getVertexPosition(_,eu);const v=kE(o,e,a,r,$c,tu,eu,Tv);if(v){const g=new tt;Ni.getBarycoord(Tv,$c,tu,eu,g),c&&(v.uv=Ni.getInterpolatedAttribute(c,h,p,_,g,new Ae)),f&&(v.uv1=Ni.getInterpolatedAttribute(f,h,p,_,g,new Ae)),d&&(v.normal=Ni.getInterpolatedAttribute(d,h,p,_,g,new tt),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const y={a:h,b:p,c:_,normal:new tt,materialIndex:0};Ni.getNormal($c,tu,eu,y.normal),v.face=y,v.barycoord=g}return v}class uo extends zi{constructor(e=1,a=1,r=1,c=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:r,widthSegments:c,heightSegments:f,depthSegments:d};const h=this;c=Math.floor(c),f=Math.floor(f),d=Math.floor(d);const p=[],_=[],v=[],g=[];let y=0,M=0;A("z","y","x",-1,-1,r,a,e,d,f,0),A("z","y","x",1,-1,r,a,-e,d,f,1),A("x","z","y",1,1,e,r,a,c,d,2),A("x","z","y",1,-1,e,r,-a,c,d,3),A("x","y","z",1,-1,e,a,r,c,f,4),A("x","y","z",-1,-1,e,a,-r,c,f,5),this.setIndex(p),this.setAttribute("position",new ci(_,3)),this.setAttribute("normal",new ci(v,3)),this.setAttribute("uv",new ci(g,2));function A(N,S,x,P,z,w,V,H,I,O,R){const T=w/I,L=V/O,nt=w/2,lt=V/2,_t=H/2,ht=I+1,q=O+1;let st=0,J=0;const yt=new tt;for(let St=0;St<q;St++){const Vt=St*L-lt;for(let ne=0;ne<ht;ne++){const Me=ne*T-nt;yt[N]=Me*P,yt[S]=Vt*z,yt[x]=_t,_.push(yt.x,yt.y,yt.z),yt[N]=0,yt[S]=0,yt[x]=H>0?1:-1,v.push(yt.x,yt.y,yt.z),g.push(ne/I),g.push(1-St/O),st+=1}}for(let St=0;St<O;St++)for(let Vt=0;Vt<I;Vt++){const ne=y+Vt+ht*St,Me=y+Vt+ht*(St+1),U=y+(Vt+1)+ht*(St+1),Z=y+(Vt+1)+ht*St;p.push(ne,Me,Z),p.push(Me,U,Z),J+=6}h.addGroup(M,J,R),M+=J,y+=st}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function oo(o){const e={};for(const a in o){e[a]={};for(const r in o[a]){const c=o[a][r];c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)?c.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][r]=null):e[a][r]=c.clone():Array.isArray(c)?e[a][r]=c.slice():e[a][r]=c}}return e}function Hn(o){const e={};for(let a=0;a<o.length;a++){const r=oo(o[a]);for(const c in r)e[c]=r[c]}return e}function qE(o){const e=[];for(let a=0;a<o.length;a++)e.push(o[a].clone());return e}function Lx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ue.workingColorSpace}const YE={clone:oo,merge:Hn};var WE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ZE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fs extends co{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=WE,this.fragmentShader=ZE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oo(e.uniforms),this.uniformsGroups=qE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(const c in this.uniforms){const d=this.uniforms[c].value;d&&d.isTexture?a.uniforms[c]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?a.uniforms[c]={type:"c",value:d.getHex()}:d&&d.isVector2?a.uniforms[c]={type:"v2",value:d.toArray()}:d&&d.isVector3?a.uniforms[c]={type:"v3",value:d.toArray()}:d&&d.isVector4?a.uniforms[c]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?a.uniforms[c]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?a.uniforms[c]={type:"m4",value:d.toArray()}:a.uniforms[c]={value:d}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const r={};for(const c in this.extensions)this.extensions[c]===!0&&(r[c]=!0);return Object.keys(r).length>0&&(a.extensions=r),a}}class Ox extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Ea}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,a){super.updateWorldMatrix(e,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ss=new tt,bv=new Ae,Av=new Ae;class li extends Ox{constructor(e=50,a=1,r=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=c,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const a=.5*this.getFilmHeight()/e;this.fov=Ep*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(oh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ep*2*Math.atan(Math.tan(oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,r){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,a){return this.getViewBounds(e,bv,Av),a.subVectors(Av,bv)}setViewOffset(e,a,r,c,f,d){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let a=e*Math.tan(oh*.5*this.fov)/this.zoom,r=2*a,c=this.aspect*r,f=-.5*c;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,_=d.fullHeight;f+=d.offsetX*c/p,a-=d.offsetY*r/_,c*=d.width/p,r*=d.height/_}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+c,a,a-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const Yr=-90,Wr=1;class KE extends Gn{constructor(e,a,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const c=new li(Yr,Wr,e,a);c.layers=this.layers,this.add(c);const f=new li(Yr,Wr,e,a);f.layers=this.layers,this.add(f);const d=new li(Yr,Wr,e,a);d.layers=this.layers,this.add(d);const h=new li(Yr,Wr,e,a);h.layers=this.layers,this.add(h);const p=new li(Yr,Wr,e,a);p.layers=this.layers,this.add(p);const _=new li(Yr,Wr,e,a);_.layers=this.layers,this.add(_)}updateCoordinateSystem(){const e=this.coordinateSystem,a=this.children.concat(),[r,c,f,d,h,p]=a;for(const _ of a)this.remove(_);if(e===Ea)r.up.set(0,1,0),r.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===xu)r.up.set(0,-1,0),r.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const _ of a)this.add(_),_.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:c}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,p,_,v]=this.children,g=e.getRenderTarget(),y=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;const N=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,c),e.render(a,f),e.setRenderTarget(r,1,c),e.render(a,d),e.setRenderTarget(r,2,c),e.render(a,h),e.setRenderTarget(r,3,c),e.render(a,p),e.setRenderTarget(r,4,c),e.render(a,_),r.texture.generateMipmaps=N,e.setRenderTarget(r,5,c),e.render(a,v),e.setRenderTarget(g,y,M),e.xr.enabled=A,r.texture.needsPMREMUpdate=!0}}class zx extends Zn{constructor(e,a,r,c,f,d,h,p,_,v){e=e!==void 0?e:[],a=a!==void 0?a:no,super(e,a,r,c,f,d,h,p,_,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class QE extends Zs{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},c=[r,r,r,r,r,r];this.texture=new zx(c,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=a.generateMipmaps!==void 0?a.generateMipmaps:!1,this.texture.minFilter=a.minFilter!==void 0?a.minFilter:Ki}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new uo(5,5,5),f=new fs({name:"CubemapFromEquirect",uniforms:oo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Wn,blending:ls});f.uniforms.tEquirect.value=a;const d=new yi(c,f),h=a.minFilter;return a.minFilter===Ys&&(a.minFilter=Ki),new KE(1,10,this).update(e,d),a.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,a,r,c){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(a,r,c);e.setRenderTarget(f)}}class JE extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}const Ch=new tt,$E=new tt,t1=new ce;class Gs{constructor(e=new tt(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,r,c){return this.normal.set(e,a,r),this.constant=c,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,r){const c=Ch.subVectors(r,a).cross($E.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(c,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a){const r=e.delta(Ch),c=this.normal.dot(r);if(c===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/c;return f<0||f>1?null:a.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const a=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return a<0&&r>0||r<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){const r=a||t1.getNormalMatrix(e),c=this.coplanarPoint(Ch).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-c.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Is=new Eu,su=new tt;class zp{constructor(e=new Gs,a=new Gs,r=new Gs,c=new Gs,f=new Gs,d=new Gs){this.planes=[e,a,r,c,f,d]}set(e,a,r,c,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(a),h[2].copy(r),h[3].copy(c),h[4].copy(f),h[5].copy(d),this}copy(e){const a=this.planes;for(let r=0;r<6;r++)a[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,a=Ea){const r=this.planes,c=e.elements,f=c[0],d=c[1],h=c[2],p=c[3],_=c[4],v=c[5],g=c[6],y=c[7],M=c[8],A=c[9],N=c[10],S=c[11],x=c[12],P=c[13],z=c[14],w=c[15];if(r[0].setComponents(p-f,y-_,S-M,w-x).normalize(),r[1].setComponents(p+f,y+_,S+M,w+x).normalize(),r[2].setComponents(p+d,y+v,S+A,w+P).normalize(),r[3].setComponents(p-d,y-v,S-A,w-P).normalize(),r[4].setComponents(p-h,y-g,S-N,w-z).normalize(),a===Ea)r[5].setComponents(p+h,y+g,S+N,w+z).normalize();else if(a===xu)r[5].setComponents(h,g,N,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Is.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(e){return Is.center.set(0,0,0),Is.radius=.7071067811865476,Is.applyMatrix4(e.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(e){const a=this.planes,r=e.center,c=-e.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(r)<c)return!1;return!0}intersectsBox(e){const a=this.planes;for(let r=0;r<6;r++){const c=a[r];if(su.x=c.normal.x>0?e.max.x:e.min.x,su.y=c.normal.y>0?e.max.y:e.min.y,su.z=c.normal.z>0?e.max.z:e.min.z,c.distanceToPoint(su)<0)return!1}return!0}containsPoint(e){const a=this.planes;for(let r=0;r<6;r++)if(a[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Bx extends co{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Rv=new Je,Tp=new Cx,ru=new Eu,ou=new tt;class e1 extends Gn{constructor(e=new zi,a=new Bx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=a,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,a){const r=this.geometry,c=this.matrixWorld,f=e.params.Points.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),ru.copy(r.boundingSphere),ru.applyMatrix4(c),ru.radius+=f,e.ray.intersectsSphere(ru)===!1)return;Rv.copy(c).invert(),Tp.copy(e.ray).applyMatrix4(Rv);const h=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,_=r.index,g=r.attributes.position;if(_!==null){const y=Math.max(0,d.start),M=Math.min(_.count,d.start+d.count);for(let A=y,N=M;A<N;A++){const S=_.getX(A);ou.fromBufferAttribute(g,S),Cv(ou,S,p,c,e,a,this)}}else{const y=Math.max(0,d.start),M=Math.min(g.count,d.start+d.count);for(let A=y,N=M;A<N;A++)ou.fromBufferAttribute(g,A),Cv(ou,A,p,c,e,a,this)}}updateMorphTargets(){const a=this.geometry.morphAttributes,r=Object.keys(a);if(r.length>0){const c=a[r[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=c.length;f<d;f++){const h=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}}function Cv(o,e,a,r,c,f,d){const h=Tp.distanceSqToPoint(o);if(h<a){const p=new tt;Tp.closestPointToPoint(o,p),p.applyMatrix4(r);const _=c.ray.origin.distanceTo(p);if(_<c.near||_>c.far)return;f.push({distance:_,distanceToRay:Math.sqrt(h),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:d})}}class dl extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Px extends Zn{constructor(e,a,r,c,f,d,h,p,_,v=$r){if(v!==$r&&v!==so)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&v===$r&&(r=Ws),r===void 0&&v===so&&(r=ao),super(null,c,f,d,h,p,v,r,_),this.isDepthTexture=!0,this.image={width:e,height:a},this.magFilter=h!==void 0?h:Li,this.minFilter=p!==void 0?p:Li,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const a=super.toJSON(e);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class Tu extends zi{constructor(e=[],a=[],r=1,c=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:a,radius:r,detail:c};const f=[],d=[];h(c),_(r),v(),this.setAttribute("position",new ci(f,3)),this.setAttribute("normal",new ci(f.slice(),3)),this.setAttribute("uv",new ci(d,2)),c===0?this.computeVertexNormals():this.normalizeNormals();function h(P){const z=new tt,w=new tt,V=new tt;for(let H=0;H<a.length;H+=3)M(a[H+0],z),M(a[H+1],w),M(a[H+2],V),p(z,w,V,P)}function p(P,z,w,V){const H=V+1,I=[];for(let O=0;O<=H;O++){I[O]=[];const R=P.clone().lerp(w,O/H),T=z.clone().lerp(w,O/H),L=H-O;for(let nt=0;nt<=L;nt++)nt===0&&O===H?I[O][nt]=R:I[O][nt]=R.clone().lerp(T,nt/L)}for(let O=0;O<H;O++)for(let R=0;R<2*(H-O)-1;R++){const T=Math.floor(R/2);R%2===0?(y(I[O][T+1]),y(I[O+1][T]),y(I[O][T])):(y(I[O][T+1]),y(I[O+1][T+1]),y(I[O+1][T]))}}function _(P){const z=new tt;for(let w=0;w<f.length;w+=3)z.x=f[w+0],z.y=f[w+1],z.z=f[w+2],z.normalize().multiplyScalar(P),f[w+0]=z.x,f[w+1]=z.y,f[w+2]=z.z}function v(){const P=new tt;for(let z=0;z<f.length;z+=3){P.x=f[z+0],P.y=f[z+1],P.z=f[z+2];const w=S(P)/2/Math.PI+.5,V=x(P)/Math.PI+.5;d.push(w,1-V)}A(),g()}function g(){for(let P=0;P<d.length;P+=6){const z=d[P+0],w=d[P+2],V=d[P+4],H=Math.max(z,w,V),I=Math.min(z,w,V);H>.9&&I<.1&&(z<.2&&(d[P+0]+=1),w<.2&&(d[P+2]+=1),V<.2&&(d[P+4]+=1))}}function y(P){f.push(P.x,P.y,P.z)}function M(P,z){const w=P*3;z.x=e[w+0],z.y=e[w+1],z.z=e[w+2]}function A(){const P=new tt,z=new tt,w=new tt,V=new tt,H=new Ae,I=new Ae,O=new Ae;for(let R=0,T=0;R<f.length;R+=9,T+=6){P.set(f[R+0],f[R+1],f[R+2]),z.set(f[R+3],f[R+4],f[R+5]),w.set(f[R+6],f[R+7],f[R+8]),H.set(d[T+0],d[T+1]),I.set(d[T+2],d[T+3]),O.set(d[T+4],d[T+5]),V.copy(P).add(z).add(w).divideScalar(3);const L=S(V);N(H,T+0,P,L),N(I,T+2,z,L),N(O,T+4,w,L)}}function N(P,z,w,V){V<0&&P.x===1&&(d[z]=P.x-1),w.x===0&&w.z===0&&(d[z]=V/2/Math.PI+.5)}function S(P){return Math.atan2(P.z,-P.x)}function x(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tu(e.vertices,e.indices,e.radius,e.details)}}class Bp extends Tu{constructor(e=1,a=0){const r=(1+Math.sqrt(5))/2,c=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],f=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(c,f,e,a),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:a}}static fromJSON(e){return new Bp(e.radius,e.detail)}}class Pp extends Tu{constructor(e=1,a=0){const r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],c=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,c,e,a),this.type="OctahedronGeometry",this.parameters={radius:e,detail:a}}static fromJSON(e){return new Pp(e.radius,e.detail)}}class bu extends zi{constructor(e=1,a=1,r=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:r,heightSegments:c};const f=e/2,d=a/2,h=Math.floor(r),p=Math.floor(c),_=h+1,v=p+1,g=e/h,y=a/p,M=[],A=[],N=[],S=[];for(let x=0;x<v;x++){const P=x*y-d;for(let z=0;z<_;z++){const w=z*g-f;A.push(w,-P,0),N.push(0,0,1),S.push(z/h),S.push(1-x/p)}}for(let x=0;x<p;x++)for(let P=0;P<h;P++){const z=P+_*x,w=P+_*(x+1),V=P+1+_*(x+1),H=P+1+_*x;M.push(z,w,H),M.push(w,V,H)}this.setIndex(M),this.setAttribute("position",new ci(A,3)),this.setAttribute("normal",new ci(N,3)),this.setAttribute("uv",new ci(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bu(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ip extends zi{constructor(e=1,a=.4,r=12,c=48,f=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:a,radialSegments:r,tubularSegments:c,arc:f},r=Math.floor(r),c=Math.floor(c);const d=[],h=[],p=[],_=[],v=new tt,g=new tt,y=new tt;for(let M=0;M<=r;M++)for(let A=0;A<=c;A++){const N=A/c*f,S=M/r*Math.PI*2;g.x=(e+a*Math.cos(S))*Math.cos(N),g.y=(e+a*Math.cos(S))*Math.sin(N),g.z=a*Math.sin(S),h.push(g.x,g.y,g.z),v.x=e*Math.cos(N),v.y=e*Math.sin(N),y.subVectors(g,v).normalize(),p.push(y.x,y.y,y.z),_.push(A/c),_.push(M/r)}for(let M=1;M<=r;M++)for(let A=1;A<=c;A++){const N=(c+1)*M+A-1,S=(c+1)*(M-1)+A-1,x=(c+1)*(M-1)+A,P=(c+1)*M+A;d.push(N,S,P),d.push(S,x,P)}this.setIndex(d),this.setAttribute("position",new ci(h,3)),this.setAttribute("normal",new ci(p,3)),this.setAttribute("uv",new ci(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ip(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class n1 extends co{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ex,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wv extends n1{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(a){this.ior=(1+.4*a)/(1-.4*a)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class i1 extends co{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class a1 extends co{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ix extends Gn{constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=a}dispose(){}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,this.groundColor!==void 0&&(a.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(a.object.distance=this.distance),this.angle!==void 0&&(a.object.angle=this.angle),this.decay!==void 0&&(a.object.decay=this.decay),this.penumbra!==void 0&&(a.object.penumbra=this.penumbra),this.shadow!==void 0&&(a.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(a.object.target=this.target.uuid),a}}const wh=new Je,Dv=new tt,Nv=new tt;class s1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zp,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const a=this.camera,r=this.matrix;Dv.setFromMatrixPosition(e.matrixWorld),a.position.copy(Dv),Nv.setFromMatrixPosition(e.target.matrixWorld),a.lookAt(Nv),a.updateMatrixWorld(),wh.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Uv=new Je,fl=new tt,Dh=new tt;class r1 extends s1{constructor(){super(new li(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ae(4,2),this._viewportCount=6,this._viewports=[new je(2,1,1,1),new je(0,1,1,1),new je(3,1,1,1),new je(1,1,1,1),new je(3,0,1,1),new je(1,0,1,1)],this._cubeDirections=[new tt(1,0,0),new tt(-1,0,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,1,0),new tt(0,-1,0)],this._cubeUps=[new tt(0,1,0),new tt(0,1,0),new tt(0,1,0),new tt(0,1,0),new tt(0,0,1),new tt(0,0,-1)]}updateMatrices(e,a=0){const r=this.camera,c=this.matrix,f=e.distance||r.far;f!==r.far&&(r.far=f,r.updateProjectionMatrix()),fl.setFromMatrixPosition(e.matrixWorld),r.position.copy(fl),Dh.copy(r.position),Dh.add(this._cubeDirections[a]),r.up.copy(this._cubeUps[a]),r.lookAt(Dh),r.updateMatrixWorld(),c.makeTranslation(-fl.x,-fl.y,-fl.z),Uv.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uv)}}class Lv extends Ix{constructor(e,a,r=0,c=2){super(e,a),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=c,this.shadow=new r1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,a){return super.copy(e,a),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class o1 extends Ox{constructor(e=-1,a=1,r=1,c=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=r,this.bottom=c,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,r,c,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,c=(this.top+this.bottom)/2;let f=r-e,d=r+e,h=c+a,p=c-a;if(this.view!==null&&this.view.enabled){const _=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=_*this.view.offsetX,d=f+_*this.view.width,h-=v*this.view.offsetY,p=h-v*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class l1 extends Ix{constructor(e,a){super(e,a),this.isAmbientLight=!0,this.type="AmbientLight"}}class c1 extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class u1{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ov(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const a=Ov();e=(a-this.oldTime)/1e3,this.oldTime=a,this.elapsedTime+=e}return e}}function Ov(){return performance.now()}function zv(o,e,a,r){const c=f1(r);switch(a){case gx:return o*e;case vx:return o*e;case xx:return o*e*2;case yx:return o*e/c.components*c.byteLength;case Up:return o*e/c.components*c.byteLength;case Sx:return o*e*2/c.components*c.byteLength;case Lp:return o*e*2/c.components*c.byteLength;case _x:return o*e*3/c.components*c.byteLength;case Ui:return o*e*4/c.components*c.byteLength;case Op:return o*e*4/c.components*c.byteLength;case du:case hu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case pu:case mu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Jh:case tp:return Math.max(o,16)*Math.max(e,8)/4;case Qh:case $h:return Math.max(o,8)*Math.max(e,8)/2;case ep:case np:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case ip:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case ap:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case sp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case rp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case op:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case lp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case cp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case up:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case fp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case dp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case hp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case pp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case mp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case gp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case _p:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case gu:case vp:case xp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Mx:case yp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Sp:case Mp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function f1(o){switch(o){case ba:case hx:return{byteLength:1,components:1};case ml:case px:case gl:return{byteLength:2,components:1};case Dp:case Np:return{byteLength:2,components:4};case Ws:case wp:case Ma:return{byteLength:4,components:1};case mx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cp);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fx(){let o=null,e=!1,a=null,r=null;function c(f,d){a(f,d),r=o.requestAnimationFrame(c)}return{start:function(){e!==!0&&a!==null&&(r=o.requestAnimationFrame(c),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function d1(o){const e=new WeakMap;function a(h,p){const _=h.array,v=h.usage,g=_.byteLength,y=o.createBuffer();o.bindBuffer(p,y),o.bufferData(p,_,v),h.onUploadCallback();let M;if(_ instanceof Float32Array)M=o.FLOAT;else if(_ instanceof Uint16Array)h.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(_ instanceof Int16Array)M=o.SHORT;else if(_ instanceof Uint32Array)M=o.UNSIGNED_INT;else if(_ instanceof Int32Array)M=o.INT;else if(_ instanceof Int8Array)M=o.BYTE;else if(_ instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:y,type:M,bytesPerElement:_.BYTES_PER_ELEMENT,version:h.version,size:g}}function r(h,p,_){const v=p.array,g=p.updateRanges;if(o.bindBuffer(_,h),g.length===0)o.bufferSubData(_,0,v);else{g.sort((M,A)=>M.start-A.start);let y=0;for(let M=1;M<g.length;M++){const A=g[y],N=g[M];N.start<=A.start+A.count+1?A.count=Math.max(A.count,N.start+N.count-A.start):(++y,g[y]=N)}g.length=y+1;for(let M=0,A=g.length;M<A;M++){const N=g[M];o.bufferSubData(_,N.start*v.BYTES_PER_ELEMENT,v,N.start,N.count)}p.clearUpdateRanges()}p.onUploadCallback()}function c(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(o.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const _=e.get(h);if(_===void 0)e.set(h,a(h,p));else if(_.version<h.version){if(_.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(_.buffer,h,p),_.version=h.version}}return{get:c,remove:f,update:d}}var h1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p1=`#ifdef USE_ALPHAHASH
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
#endif`,m1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x1=`#ifdef USE_AOMAP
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
#endif`,y1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S1=`#ifdef USE_BATCHING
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
#endif`,M1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A1=`#ifdef USE_IRIDESCENCE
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
#endif`,R1=`#ifdef USE_BUMPMAP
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
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,z1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,B1=`#define PI 3.141592653589793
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
} // validated`,P1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,I1=`vec3 transformedNormal = objectNormal;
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
#endif`,F1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j1="gl_FragColor = linearToOutputTexel( gl_FragColor );",X1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k1=`#ifdef USE_ENVMAP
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
#endif`,q1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Y1=`#ifdef USE_ENVMAP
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
#endif`,W1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tT=`#ifdef USE_GRADIENTMAP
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
}`,eT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aT=`uniform bool receiveShadow;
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
#endif`,sT=`#ifdef USE_ENVMAP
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
#endif`,rT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,oT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uT=`PhysicalMaterial material;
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
#endif`,fT=`struct PhysicalMaterial {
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
}`,dT=`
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
#endif`,hT=`#if defined( RE_IndirectDiffuse )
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
#endif`,pT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_T=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ST=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,MT=`#if defined( USE_POINTS_UV )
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
#endif`,ET=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,TT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,AT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,RT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CT=`#ifdef USE_MORPHTARGETS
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
#endif`,wT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,NT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,UT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zT=`#ifdef USE_NORMALMAP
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
#endif`,BT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,PT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,IT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,FT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,HT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,GT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,VT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,XT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,YT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,WT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ZT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,KT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,QT=`float getShadowMask() {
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
}`,JT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$T=`#ifdef USE_SKINNING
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
#endif`,tb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eb=`#ifdef USE_SKINNING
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
#endif`,nb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ib=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ab=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rb=`#ifdef USE_TRANSMISSION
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
#endif`,ob=`#ifdef USE_TRANSMISSION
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
#endif`,lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const db=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hb=`uniform sampler2D t2D;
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
}`,pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_b=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vb=`#include <common>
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
}`,xb=`#if DEPTH_PACKING == 3200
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
}`,yb=`#define DISTANCE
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
}`,Sb=`#define DISTANCE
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
}`,Mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tb=`uniform float scale;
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
}`,bb=`uniform vec3 diffuse;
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
}`,Ab=`#include <common>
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
}`,Rb=`uniform vec3 diffuse;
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
}`,Cb=`#define LAMBERT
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
}`,wb=`#define LAMBERT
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
}`,Db=`#define MATCAP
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
}`,Nb=`#define MATCAP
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
}`,Ub=`#define NORMAL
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
}`,Lb=`#define NORMAL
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
}`,Ob=`#define PHONG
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
}`,zb=`#define PHONG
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
}`,Bb=`#define STANDARD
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
}`,Pb=`#define STANDARD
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
}`,Ib=`#define TOON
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
}`,Fb=`#define TOON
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
}`,Hb=`uniform float size;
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
}`,Gb=`uniform vec3 diffuse;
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
}`,Vb=`#include <common>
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
}`,jb=`uniform vec3 color;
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
}`,Xb=`uniform float rotation;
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
}`,kb=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:h1,alphahash_pars_fragment:p1,alphamap_fragment:m1,alphamap_pars_fragment:g1,alphatest_fragment:_1,alphatest_pars_fragment:v1,aomap_fragment:x1,aomap_pars_fragment:y1,batching_pars_vertex:S1,batching_vertex:M1,begin_vertex:E1,beginnormal_vertex:T1,bsdfs:b1,iridescence_fragment:A1,bumpmap_pars_fragment:R1,clipping_planes_fragment:C1,clipping_planes_pars_fragment:w1,clipping_planes_pars_vertex:D1,clipping_planes_vertex:N1,color_fragment:U1,color_pars_fragment:L1,color_pars_vertex:O1,color_vertex:z1,common:B1,cube_uv_reflection_fragment:P1,defaultnormal_vertex:I1,displacementmap_pars_vertex:F1,displacementmap_vertex:H1,emissivemap_fragment:G1,emissivemap_pars_fragment:V1,colorspace_fragment:j1,colorspace_pars_fragment:X1,envmap_fragment:k1,envmap_common_pars_fragment:q1,envmap_pars_fragment:Y1,envmap_pars_vertex:W1,envmap_physical_pars_fragment:sT,envmap_vertex:Z1,fog_vertex:K1,fog_pars_vertex:Q1,fog_fragment:J1,fog_pars_fragment:$1,gradientmap_pars_fragment:tT,lightmap_pars_fragment:eT,lights_lambert_fragment:nT,lights_lambert_pars_fragment:iT,lights_pars_begin:aT,lights_toon_fragment:rT,lights_toon_pars_fragment:oT,lights_phong_fragment:lT,lights_phong_pars_fragment:cT,lights_physical_fragment:uT,lights_physical_pars_fragment:fT,lights_fragment_begin:dT,lights_fragment_maps:hT,lights_fragment_end:pT,logdepthbuf_fragment:mT,logdepthbuf_pars_fragment:gT,logdepthbuf_pars_vertex:_T,logdepthbuf_vertex:vT,map_fragment:xT,map_pars_fragment:yT,map_particle_fragment:ST,map_particle_pars_fragment:MT,metalnessmap_fragment:ET,metalnessmap_pars_fragment:TT,morphinstance_vertex:bT,morphcolor_vertex:AT,morphnormal_vertex:RT,morphtarget_pars_vertex:CT,morphtarget_vertex:wT,normal_fragment_begin:DT,normal_fragment_maps:NT,normal_pars_fragment:UT,normal_pars_vertex:LT,normal_vertex:OT,normalmap_pars_fragment:zT,clearcoat_normal_fragment_begin:BT,clearcoat_normal_fragment_maps:PT,clearcoat_pars_fragment:IT,iridescence_pars_fragment:FT,opaque_fragment:HT,packing:GT,premultiplied_alpha_fragment:VT,project_vertex:jT,dithering_fragment:XT,dithering_pars_fragment:kT,roughnessmap_fragment:qT,roughnessmap_pars_fragment:YT,shadowmap_pars_fragment:WT,shadowmap_pars_vertex:ZT,shadowmap_vertex:KT,shadowmask_pars_fragment:QT,skinbase_vertex:JT,skinning_pars_vertex:$T,skinning_vertex:tb,skinnormal_vertex:eb,specularmap_fragment:nb,specularmap_pars_fragment:ib,tonemapping_fragment:ab,tonemapping_pars_fragment:sb,transmission_fragment:rb,transmission_pars_fragment:ob,uv_pars_fragment:lb,uv_pars_vertex:cb,uv_vertex:ub,worldpos_vertex:fb,background_vert:db,background_frag:hb,backgroundCube_vert:pb,backgroundCube_frag:mb,cube_vert:gb,cube_frag:_b,depth_vert:vb,depth_frag:xb,distanceRGBA_vert:yb,distanceRGBA_frag:Sb,equirect_vert:Mb,equirect_frag:Eb,linedashed_vert:Tb,linedashed_frag:bb,meshbasic_vert:Ab,meshbasic_frag:Rb,meshlambert_vert:Cb,meshlambert_frag:wb,meshmatcap_vert:Db,meshmatcap_frag:Nb,meshnormal_vert:Ub,meshnormal_frag:Lb,meshphong_vert:Ob,meshphong_frag:zb,meshphysical_vert:Bb,meshphysical_frag:Pb,meshtoon_vert:Ib,meshtoon_frag:Fb,points_vert:Hb,points_frag:Gb,shadow_vert:Vb,shadow_frag:jb,sprite_vert:Xb,sprite_frag:kb},Lt={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Zi={basic:{uniforms:Hn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Hn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new be(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Hn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Hn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Hn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new be(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Hn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Hn([Lt.points,Lt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Hn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Hn([Lt.common,Lt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Hn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Hn([Lt.sprite,Lt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:Hn([Lt.common,Lt.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:Hn([Lt.lights,Lt.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Zi.physical={uniforms:Hn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const lu={r:0,b:0,g:0},Fs=new Qi,qb=new Je;function Yb(o,e,a,r,c,f,d){const h=new be(0);let p=f===!0?0:1,_,v,g=null,y=0,M=null;function A(z){let w=z.isScene===!0?z.background:null;return w&&w.isTexture&&(w=(z.backgroundBlurriness>0?a:e).get(w)),w}function N(z){let w=!1;const V=A(z);V===null?x(h,p):V&&V.isColor&&(x(V,1),w=!0);const H=o.xr.getEnvironmentBlendMode();H==="additive"?r.buffers.color.setClear(0,0,0,1,d):H==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(o.autoClear||w)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(z,w){const V=A(w);V&&(V.isCubeTexture||V.mapping===Mu)?(v===void 0&&(v=new yi(new uo(1,1,1),new fs({name:"BackgroundCubeMaterial",uniforms:oo(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(H,I,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(v)),Fs.copy(w.backgroundRotation),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),v.material.uniforms.envMap.value=V,v.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(qb.makeRotationFromEuler(Fs)),v.material.toneMapped=Ue.getTransfer(V.colorSpace)!==Ve,(g!==V||y!==V.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,g=V,y=V.version,M=o.toneMapping),v.layers.enableAll(),z.unshift(v,v.geometry,v.material,0,0,null)):V&&V.isTexture&&(_===void 0&&(_=new yi(new bu(2,2),new fs({name:"BackgroundMaterial",uniforms:oo(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),Object.defineProperty(_.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(_)),_.material.uniforms.t2D.value=V,_.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,_.material.toneMapped=Ue.getTransfer(V.colorSpace)!==Ve,V.matrixAutoUpdate===!0&&V.updateMatrix(),_.material.uniforms.uvTransform.value.copy(V.matrix),(g!==V||y!==V.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,g=V,y=V.version,M=o.toneMapping),_.layers.enableAll(),z.unshift(_,_.geometry,_.material,0,0,null))}function x(z,w){z.getRGB(lu,Lx(o)),r.buffers.color.setClear(lu.r,lu.g,lu.b,w,d)}function P(){v!==void 0&&(v.geometry.dispose(),v.material.dispose()),_!==void 0&&(_.geometry.dispose(),_.material.dispose())}return{getClearColor:function(){return h},setClearColor:function(z,w=1){h.set(z),p=w,x(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(z){p=z,x(h,p)},render:N,addToRenderList:S,dispose:P}}function Wb(o,e){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},c=y(null);let f=c,d=!1;function h(T,L,nt,lt,_t){let ht=!1;const q=g(lt,nt,L);f!==q&&(f=q,_(f.object)),ht=M(T,lt,nt,_t),ht&&A(T,lt,nt,_t),_t!==null&&e.update(_t,o.ELEMENT_ARRAY_BUFFER),(ht||d)&&(d=!1,w(T,L,nt,lt),_t!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(_t).buffer))}function p(){return o.createVertexArray()}function _(T){return o.bindVertexArray(T)}function v(T){return o.deleteVertexArray(T)}function g(T,L,nt){const lt=nt.wireframe===!0;let _t=r[T.id];_t===void 0&&(_t={},r[T.id]=_t);let ht=_t[L.id];ht===void 0&&(ht={},_t[L.id]=ht);let q=ht[lt];return q===void 0&&(q=y(p()),ht[lt]=q),q}function y(T){const L=[],nt=[],lt=[];for(let _t=0;_t<a;_t++)L[_t]=0,nt[_t]=0,lt[_t]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:nt,attributeDivisors:lt,object:T,attributes:{},index:null}}function M(T,L,nt,lt){const _t=f.attributes,ht=L.attributes;let q=0;const st=nt.getAttributes();for(const J in st)if(st[J].location>=0){const St=_t[J];let Vt=ht[J];if(Vt===void 0&&(J==="instanceMatrix"&&T.instanceMatrix&&(Vt=T.instanceMatrix),J==="instanceColor"&&T.instanceColor&&(Vt=T.instanceColor)),St===void 0||St.attribute!==Vt||Vt&&St.data!==Vt.data)return!0;q++}return f.attributesNum!==q||f.index!==lt}function A(T,L,nt,lt){const _t={},ht=L.attributes;let q=0;const st=nt.getAttributes();for(const J in st)if(st[J].location>=0){let St=ht[J];St===void 0&&(J==="instanceMatrix"&&T.instanceMatrix&&(St=T.instanceMatrix),J==="instanceColor"&&T.instanceColor&&(St=T.instanceColor));const Vt={};Vt.attribute=St,St&&St.data&&(Vt.data=St.data),_t[J]=Vt,q++}f.attributes=_t,f.attributesNum=q,f.index=lt}function N(){const T=f.newAttributes;for(let L=0,nt=T.length;L<nt;L++)T[L]=0}function S(T){x(T,0)}function x(T,L){const nt=f.newAttributes,lt=f.enabledAttributes,_t=f.attributeDivisors;nt[T]=1,lt[T]===0&&(o.enableVertexAttribArray(T),lt[T]=1),_t[T]!==L&&(o.vertexAttribDivisor(T,L),_t[T]=L)}function P(){const T=f.newAttributes,L=f.enabledAttributes;for(let nt=0,lt=L.length;nt<lt;nt++)L[nt]!==T[nt]&&(o.disableVertexAttribArray(nt),L[nt]=0)}function z(T,L,nt,lt,_t,ht,q){q===!0?o.vertexAttribIPointer(T,L,nt,_t,ht):o.vertexAttribPointer(T,L,nt,lt,_t,ht)}function w(T,L,nt,lt){N();const _t=lt.attributes,ht=nt.getAttributes(),q=L.defaultAttributeValues;for(const st in ht){const J=ht[st];if(J.location>=0){let yt=_t[st];if(yt===void 0&&(st==="instanceMatrix"&&T.instanceMatrix&&(yt=T.instanceMatrix),st==="instanceColor"&&T.instanceColor&&(yt=T.instanceColor)),yt!==void 0){const St=yt.normalized,Vt=yt.itemSize,ne=e.get(yt);if(ne===void 0)continue;const Me=ne.buffer,U=ne.type,Z=ne.bytesPerElement,mt=U===o.INT||U===o.UNSIGNED_INT||yt.gpuType===wp;if(yt.isInterleavedBufferAttribute){const ut=yt.data,bt=ut.stride,Dt=yt.offset;if(ut.isInstancedInterleavedBuffer){for(let Ft=0;Ft<J.locationSize;Ft++)x(J.location+Ft,ut.meshPerAttribute);T.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ft=0;Ft<J.locationSize;Ft++)S(J.location+Ft);o.bindBuffer(o.ARRAY_BUFFER,Me);for(let Ft=0;Ft<J.locationSize;Ft++)z(J.location+Ft,Vt/J.locationSize,U,St,bt*Z,(Dt+Vt/J.locationSize*Ft)*Z,mt)}else{if(yt.isInstancedBufferAttribute){for(let ut=0;ut<J.locationSize;ut++)x(J.location+ut,yt.meshPerAttribute);T.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let ut=0;ut<J.locationSize;ut++)S(J.location+ut);o.bindBuffer(o.ARRAY_BUFFER,Me);for(let ut=0;ut<J.locationSize;ut++)z(J.location+ut,Vt/J.locationSize,U,St,Vt*Z,Vt/J.locationSize*ut*Z,mt)}}else if(q!==void 0){const St=q[st];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(J.location,St);break;case 3:o.vertexAttrib3fv(J.location,St);break;case 4:o.vertexAttrib4fv(J.location,St);break;default:o.vertexAttrib1fv(J.location,St)}}}}P()}function V(){O();for(const T in r){const L=r[T];for(const nt in L){const lt=L[nt];for(const _t in lt)v(lt[_t].object),delete lt[_t];delete L[nt]}delete r[T]}}function H(T){if(r[T.id]===void 0)return;const L=r[T.id];for(const nt in L){const lt=L[nt];for(const _t in lt)v(lt[_t].object),delete lt[_t];delete L[nt]}delete r[T.id]}function I(T){for(const L in r){const nt=r[L];if(nt[T.id]===void 0)continue;const lt=nt[T.id];for(const _t in lt)v(lt[_t].object),delete lt[_t];delete nt[T.id]}}function O(){R(),d=!0,f!==c&&(f=c,_(f.object))}function R(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:O,resetDefaultState:R,dispose:V,releaseStatesOfGeometry:H,releaseStatesOfProgram:I,initAttributes:N,enableAttribute:S,disableUnusedAttributes:P}}function Zb(o,e,a){let r;function c(_){r=_}function f(_,v){o.drawArrays(r,_,v),a.update(v,r,1)}function d(_,v,g){g!==0&&(o.drawArraysInstanced(r,_,v,g),a.update(v,r,g))}function h(_,v,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,_,0,v,0,g);let M=0;for(let A=0;A<g;A++)M+=v[A];a.update(M,r,1)}function p(_,v,g,y){if(g===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let A=0;A<_.length;A++)d(_[A],v[A],y[A]);else{M.multiDrawArraysInstancedWEBGL(r,_,0,v,0,y,0,g);let A=0;for(let N=0;N<g;N++)A+=v[N]*y[N];a.update(A,r,1)}}this.setMode=c,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function Kb(o,e,a,r){let c;function f(){if(c!==void 0)return c;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");c=o.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function d(I){return!(I!==Ui&&r.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(I){const O=I===gl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==ba&&r.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Ma&&!O)}function p(I){if(I==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let _=a.precision!==void 0?a.precision:"highp";const v=p(_);v!==_&&(console.warn("THREE.WebGLRenderer:",_,"not supported, using",v,"instead."),_=v);const g=a.logarithmicDepthBuffer===!0,y=a.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),N=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),P=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),z=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=A>0,H=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:_,logarithmicDepthBuffer:g,reverseDepthBuffer:y,maxTextures:M,maxVertexTextures:A,maxTextureSize:N,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:P,maxVaryings:z,maxFragmentUniforms:w,vertexTextures:V,maxSamples:H}}function Qb(o){const e=this;let a=null,r=0,c=!1,f=!1;const d=new Gs,h=new ce,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,y){const M=g.length!==0||y||r!==0||c;return c=y,r=g.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(g,y){a=v(g,y,0)},this.setState=function(g,y,M){const A=g.clippingPlanes,N=g.clipIntersection,S=g.clipShadows,x=o.get(g);if(!c||A===null||A.length===0||f&&!S)f?v(null):_();else{const P=f?0:r,z=P*4;let w=x.clippingState||null;p.value=w,w=v(A,y,z,M);for(let V=0;V!==z;++V)w[V]=a[V];x.clippingState=w,this.numIntersection=N?this.numPlanes:0,this.numPlanes+=P}};function _(){p.value!==a&&(p.value=a,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(g,y,M,A){const N=g!==null?g.length:0;let S=null;if(N!==0){if(S=p.value,A!==!0||S===null){const x=M+N*4,P=y.matrixWorldInverse;h.getNormalMatrix(P),(S===null||S.length<x)&&(S=new Float32Array(x));for(let z=0,w=M;z!==N;++z,w+=4)d.copy(g[z]).applyMatrix4(P,h),d.normal.toArray(S,w),S[w+3]=d.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=N,e.numIntersection=0,S}}function Jb(o){let e=new WeakMap;function a(d,h){return h===Yh?d.mapping=no:h===Wh&&(d.mapping=io),d}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===Yh||h===Wh)if(e.has(d)){const p=e.get(d).texture;return a(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const _=new QE(p.height);return _.fromEquirectangularTexture(o,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function c(d){const h=d.target;h.removeEventListener("dispose",c);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const Qr=4,Bv=[.125,.215,.35,.446,.526,.582],Xs=20,Nh=new o1,Pv=new be;let Uh=null,Lh=0,Oh=0,zh=!1;const Vs=(1+Math.sqrt(5))/2,Zr=1/Vs,Iv=[new tt(-Vs,Zr,0),new tt(Vs,Zr,0),new tt(-Zr,0,Vs),new tt(Zr,0,Vs),new tt(0,Vs,-Zr),new tt(0,Vs,Zr),new tt(-1,1,-1),new tt(1,1,-1),new tt(-1,1,1),new tt(1,1,1)];class Fv{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,a=0,r=.1,c=100){Uh=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Oh=this._renderer.getActiveMipmapLevel(),zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,r,c,f),a>0&&this._blur(f,0,0,a),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uh,Lh,Oh),this._renderer.xr.enabled=zh,e.scissorTest=!1,cu(e,0,0,e.width,e.height)}_fromTexture(e,a){e.mapping===no||e.mapping===io?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uh=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Oh=this._renderer.getActiveMipmapLevel(),zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=a||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,r={magFilter:Ki,minFilter:Ki,generateMipmaps:!1,type:gl,format:Ui,colorSpace:ro,depthBuffer:!1},c=Hv(e,a,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hv(e,a,r);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$b(f)),this._blurMaterial=tA(f,e,a)}return c}_compileMaterial(e){const a=new yi(this._lodPlanes[0],e);this._renderer.compile(a,Nh)}_sceneToCubeUV(e,a,r,c){const h=new li(90,1,a,r),p=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],v=this._renderer,g=v.autoClear,y=v.toneMapping;v.getClearColor(Pv),v.toneMapping=cs,v.autoClear=!1;const M=new Su({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),A=new yi(new uo,M);let N=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,N=!0):(M.color.copy(Pv),N=!0);for(let x=0;x<6;x++){const P=x%3;P===0?(h.up.set(0,p[x],0),h.lookAt(_[x],0,0)):P===1?(h.up.set(0,0,p[x]),h.lookAt(0,_[x],0)):(h.up.set(0,p[x],0),h.lookAt(0,0,_[x]));const z=this._cubeSize;cu(c,P*z,x>2?z:0,z,z),v.setRenderTarget(c),N&&v.render(A,h),v.render(e,h)}A.geometry.dispose(),A.material.dispose(),v.toneMapping=y,v.autoClear=g,e.background=S}_textureToCubeUV(e,a){const r=this._renderer,c=e.mapping===no||e.mapping===io;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gv());const f=c?this._cubemapMaterial:this._equirectMaterial,d=new yi(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=e;const p=this._cubeSize;cu(a,0,0,3*p,2*p),r.setRenderTarget(a),r.render(d,Nh)}_applyPMREM(e){const a=this._renderer,r=a.autoClear;a.autoClear=!1;const c=this._lodPlanes.length;for(let f=1;f<c;f++){const d=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),h=Iv[(c-f-1)%Iv.length];this._blur(e,f-1,f,d,h)}a.autoClear=r}_blur(e,a,r,c,f){const d=this._pingPongRenderTarget;this._halfBlur(e,d,a,r,c,"latitudinal",f),this._halfBlur(d,e,r,r,c,"longitudinal",f)}_halfBlur(e,a,r,c,f,d,h){const p=this._renderer,_=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,g=new yi(this._lodPlanes[c],_),y=_.uniforms,M=this._sizeLods[r]-1,A=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Xs-1),N=f/A,S=isFinite(f)?1+Math.floor(v*N):Xs;S>Xs&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Xs}`);const x=[];let P=0;for(let I=0;I<Xs;++I){const O=I/N,R=Math.exp(-O*O/2);x.push(R),I===0?P+=R:I<S&&(P+=2*R)}for(let I=0;I<x.length;I++)x[I]=x[I]/P;y.envMap.value=e.texture,y.samples.value=S,y.weights.value=x,y.latitudinal.value=d==="latitudinal",h&&(y.poleAxis.value=h);const{_lodMax:z}=this;y.dTheta.value=A,y.mipInt.value=z-r;const w=this._sizeLods[c],V=3*w*(c>z-Qr?c-z+Qr:0),H=4*(this._cubeSize-w);cu(a,V,H,3*w,2*w),p.setRenderTarget(a),p.render(g,Nh)}}function $b(o){const e=[],a=[],r=[];let c=o;const f=o-Qr+1+Bv.length;for(let d=0;d<f;d++){const h=Math.pow(2,c);a.push(h);let p=1/h;d>o-Qr?p=Bv[d-o+Qr-1]:d===0&&(p=0),r.push(p);const _=1/(h-2),v=-_,g=1+_,y=[v,v,g,v,g,g,v,v,g,g,v,g],M=6,A=6,N=3,S=2,x=1,P=new Float32Array(N*A*M),z=new Float32Array(S*A*M),w=new Float32Array(x*A*M);for(let H=0;H<M;H++){const I=H%3*2/3-1,O=H>2?0:-1,R=[I,O,0,I+2/3,O,0,I+2/3,O+1,0,I,O,0,I+2/3,O+1,0,I,O+1,0];P.set(R,N*A*H),z.set(y,S*A*H);const T=[H,H,H,H,H,H];w.set(T,x*A*H)}const V=new zi;V.setAttribute("position",new Oi(P,N)),V.setAttribute("uv",new Oi(z,S)),V.setAttribute("faceIndex",new Oi(w,x)),e.push(V),c>Qr&&c--}return{lodPlanes:e,sizeLods:a,sigmas:r}}function Hv(o,e,a){const r=new Zs(o,e,a);return r.texture.mapping=Mu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function cu(o,e,a,r,c){o.viewport.set(e,a,r,c),o.scissor.set(e,a,r,c)}function tA(o,e,a){const r=new Float32Array(Xs),c=new tt(0,1,0);return new fs({name:"SphericalGaussianBlur",defines:{n:Xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Fp(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Gv(){return new fs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fp(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Vv(){return new fs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Fp(){return`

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
	`}function eA(o){let e=new WeakMap,a=null;function r(h){if(h&&h.isTexture){const p=h.mapping,_=p===Yh||p===Wh,v=p===no||p===io;if(_||v){let g=e.get(h);const y=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return a===null&&(a=new Fv(o)),g=_?a.fromEquirectangular(h,g):a.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{const M=h.image;return _&&M&&M.height>0||v&&M&&c(M)?(a===null&&(a=new Fv(o)),g=_?a.fromEquirectangular(h):a.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",f),g.texture):null}}}return h}function c(h){let p=0;const _=6;for(let v=0;v<_;v++)h[v]!==void 0&&p++;return p===_}function f(h){const p=h.target;p.removeEventListener("dispose",f);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function d(){e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:r,dispose:d}}function nA(o){const e={};function a(r){if(e[r]!==void 0)return e[r];let c;switch(r){case"WEBGL_depth_texture":c=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":c=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":c=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":c=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:c=o.getExtension(r)}return e[r]=c,c}return{has:function(r){return a(r)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(r){const c=a(r);return c===null&&Kr("THREE.WebGLRenderer: "+r+" extension not supported."),c}}}function iA(o,e,a,r){const c={},f=new WeakMap;function d(g){const y=g.target;y.index!==null&&e.remove(y.index);for(const A in y.attributes)e.remove(y.attributes[A]);y.removeEventListener("dispose",d),delete c[y.id];const M=f.get(y);M&&(e.remove(M),f.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,a.memory.geometries--}function h(g,y){return c[y.id]===!0||(y.addEventListener("dispose",d),c[y.id]=!0,a.memory.geometries++),y}function p(g){const y=g.attributes;for(const M in y)e.update(y[M],o.ARRAY_BUFFER)}function _(g){const y=[],M=g.index,A=g.attributes.position;let N=0;if(M!==null){const P=M.array;N=M.version;for(let z=0,w=P.length;z<w;z+=3){const V=P[z+0],H=P[z+1],I=P[z+2];y.push(V,H,H,I,I,V)}}else if(A!==void 0){const P=A.array;N=A.version;for(let z=0,w=P.length/3-1;z<w;z+=3){const V=z+0,H=z+1,I=z+2;y.push(V,H,H,I,I,V)}}else return;const S=new(bx(y)?Ux:Nx)(y,1);S.version=N;const x=f.get(g);x&&e.remove(x),f.set(g,S)}function v(g){const y=f.get(g);if(y){const M=g.index;M!==null&&y.version<M.version&&_(g)}else _(g);return f.get(g)}return{get:h,update:p,getWireframeAttribute:v}}function aA(o,e,a){let r;function c(y){r=y}let f,d;function h(y){f=y.type,d=y.bytesPerElement}function p(y,M){o.drawElements(r,M,f,y*d),a.update(M,r,1)}function _(y,M,A){A!==0&&(o.drawElementsInstanced(r,M,f,y*d,A),a.update(M,r,A))}function v(y,M,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,f,y,0,A);let S=0;for(let x=0;x<A;x++)S+=M[x];a.update(S,r,1)}function g(y,M,A,N){if(A===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let x=0;x<y.length;x++)_(y[x]/d,M[x],N[x]);else{S.multiDrawElementsInstancedWEBGL(r,M,0,f,y,0,N,0,A);let x=0;for(let P=0;P<A;P++)x+=M[P]*N[P];a.update(x,r,1)}}this.setMode=c,this.setIndex=h,this.render=p,this.renderInstances=_,this.renderMultiDraw=v,this.renderMultiDrawInstances=g}function sA(o){const e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,d,h){switch(a.calls++,d){case o.TRIANGLES:a.triangles+=h*(f/3);break;case o.LINES:a.lines+=h*(f/2);break;case o.LINE_STRIP:a.lines+=h*(f-1);break;case o.LINE_LOOP:a.lines+=h*f;break;case o.POINTS:a.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function c(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:c,update:r}}function rA(o,e,a){const r=new WeakMap,c=new je;function f(d,h,p){const _=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=v!==void 0?v.length:0;let y=r.get(h);if(y===void 0||y.count!==g){let T=function(){O.dispose(),r.delete(h),h.removeEventListener("dispose",T)};var M=T;y!==void 0&&y.texture.dispose();const A=h.morphAttributes.position!==void 0,N=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],P=h.morphAttributes.normal||[],z=h.morphAttributes.color||[];let w=0;A===!0&&(w=1),N===!0&&(w=2),S===!0&&(w=3);let V=h.attributes.position.count*w,H=1;V>e.maxTextureSize&&(H=Math.ceil(V/e.maxTextureSize),V=e.maxTextureSize);const I=new Float32Array(V*H*4*g),O=new Rx(I,V,H,g);O.type=Ma,O.needsUpdate=!0;const R=w*4;for(let L=0;L<g;L++){const nt=x[L],lt=P[L],_t=z[L],ht=V*H*4*L;for(let q=0;q<nt.count;q++){const st=q*R;A===!0&&(c.fromBufferAttribute(nt,q),I[ht+st+0]=c.x,I[ht+st+1]=c.y,I[ht+st+2]=c.z,I[ht+st+3]=0),N===!0&&(c.fromBufferAttribute(lt,q),I[ht+st+4]=c.x,I[ht+st+5]=c.y,I[ht+st+6]=c.z,I[ht+st+7]=0),S===!0&&(c.fromBufferAttribute(_t,q),I[ht+st+8]=c.x,I[ht+st+9]=c.y,I[ht+st+10]=c.z,I[ht+st+11]=_t.itemSize===4?c.w:1)}}y={count:g,texture:O,size:new Ae(V,H)},r.set(h,y),h.addEventListener("dispose",T)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,a);else{let A=0;for(let S=0;S<_.length;S++)A+=_[S];const N=h.morphTargetsRelative?1:1-A;p.getUniforms().setValue(o,"morphTargetBaseInfluence",N),p.getUniforms().setValue(o,"morphTargetInfluences",_)}p.getUniforms().setValue(o,"morphTargetsTexture",y.texture,a),p.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:f}}function oA(o,e,a,r){let c=new WeakMap;function f(p){const _=r.render.frame,v=p.geometry,g=e.get(p,v);if(c.get(g)!==_&&(e.update(g),c.set(g,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),c.get(p)!==_&&(a.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&a.update(p.instanceColor,o.ARRAY_BUFFER),c.set(p,_))),p.isSkinnedMesh){const y=p.skeleton;c.get(y)!==_&&(y.update(),c.set(y,_))}return g}function d(){c=new WeakMap}function h(p){const _=p.target;_.removeEventListener("dispose",h),a.remove(_.instanceMatrix),_.instanceColor!==null&&a.remove(_.instanceColor)}return{update:f,dispose:d}}const Hx=new Zn,jv=new Px(1,1),Gx=new Rx,Vx=new zE,jx=new zx,Xv=[],kv=[],qv=new Float32Array(16),Yv=new Float32Array(9),Wv=new Float32Array(4);function fo(o,e,a){const r=o[0];if(r<=0||r>0)return o;const c=e*a;let f=Xv[c];if(f===void 0&&(f=new Float32Array(c),Xv[c]=f),e!==0){r.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=a,o[d].toArray(f,h)}return f}function pn(o,e){if(o.length!==e.length)return!1;for(let a=0,r=o.length;a<r;a++)if(o[a]!==e[a])return!1;return!0}function mn(o,e){for(let a=0,r=e.length;a<r;a++)o[a]=e[a]}function Au(o,e){let a=kv[e];a===void 0&&(a=new Int32Array(e),kv[e]=a);for(let r=0;r!==e;++r)a[r]=o.allocateTextureUnit();return a}function lA(o,e){const a=this.cache;a[0]!==e&&(o.uniform1f(this.addr,e),a[0]=e)}function cA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(pn(a,e))return;o.uniform2fv(this.addr,e),mn(a,e)}}function uA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(pn(a,e))return;o.uniform3fv(this.addr,e),mn(a,e)}}function fA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(pn(a,e))return;o.uniform4fv(this.addr,e),mn(a,e)}}function dA(o,e){const a=this.cache,r=e.elements;if(r===void 0){if(pn(a,e))return;o.uniformMatrix2fv(this.addr,!1,e),mn(a,e)}else{if(pn(a,r))return;Wv.set(r),o.uniformMatrix2fv(this.addr,!1,Wv),mn(a,r)}}function hA(o,e){const a=this.cache,r=e.elements;if(r===void 0){if(pn(a,e))return;o.uniformMatrix3fv(this.addr,!1,e),mn(a,e)}else{if(pn(a,r))return;Yv.set(r),o.uniformMatrix3fv(this.addr,!1,Yv),mn(a,r)}}function pA(o,e){const a=this.cache,r=e.elements;if(r===void 0){if(pn(a,e))return;o.uniformMatrix4fv(this.addr,!1,e),mn(a,e)}else{if(pn(a,r))return;qv.set(r),o.uniformMatrix4fv(this.addr,!1,qv),mn(a,r)}}function mA(o,e){const a=this.cache;a[0]!==e&&(o.uniform1i(this.addr,e),a[0]=e)}function gA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(pn(a,e))return;o.uniform2iv(this.addr,e),mn(a,e)}}function _A(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(pn(a,e))return;o.uniform3iv(this.addr,e),mn(a,e)}}function vA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(pn(a,e))return;o.uniform4iv(this.addr,e),mn(a,e)}}function xA(o,e){const a=this.cache;a[0]!==e&&(o.uniform1ui(this.addr,e),a[0]=e)}function yA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(pn(a,e))return;o.uniform2uiv(this.addr,e),mn(a,e)}}function SA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(pn(a,e))return;o.uniform3uiv(this.addr,e),mn(a,e)}}function MA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(pn(a,e))return;o.uniform4uiv(this.addr,e),mn(a,e)}}function EA(o,e,a){const r=this.cache,c=a.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c);let f;this.type===o.SAMPLER_2D_SHADOW?(jv.compareFunction=Tx,f=jv):f=Hx,a.setTexture2D(e||f,c)}function TA(o,e,a){const r=this.cache,c=a.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),a.setTexture3D(e||Vx,c)}function bA(o,e,a){const r=this.cache,c=a.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),a.setTextureCube(e||jx,c)}function AA(o,e,a){const r=this.cache,c=a.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),a.setTexture2DArray(e||Gx,c)}function RA(o){switch(o){case 5126:return lA;case 35664:return cA;case 35665:return uA;case 35666:return fA;case 35674:return dA;case 35675:return hA;case 35676:return pA;case 5124:case 35670:return mA;case 35667:case 35671:return gA;case 35668:case 35672:return _A;case 35669:case 35673:return vA;case 5125:return xA;case 36294:return yA;case 36295:return SA;case 36296:return MA;case 35678:case 36198:case 36298:case 36306:case 35682:return EA;case 35679:case 36299:case 36307:return TA;case 35680:case 36300:case 36308:case 36293:return bA;case 36289:case 36303:case 36311:case 36292:return AA}}function CA(o,e){o.uniform1fv(this.addr,e)}function wA(o,e){const a=fo(e,this.size,2);o.uniform2fv(this.addr,a)}function DA(o,e){const a=fo(e,this.size,3);o.uniform3fv(this.addr,a)}function NA(o,e){const a=fo(e,this.size,4);o.uniform4fv(this.addr,a)}function UA(o,e){const a=fo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function LA(o,e){const a=fo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function OA(o,e){const a=fo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function zA(o,e){o.uniform1iv(this.addr,e)}function BA(o,e){o.uniform2iv(this.addr,e)}function PA(o,e){o.uniform3iv(this.addr,e)}function IA(o,e){o.uniform4iv(this.addr,e)}function FA(o,e){o.uniform1uiv(this.addr,e)}function HA(o,e){o.uniform2uiv(this.addr,e)}function GA(o,e){o.uniform3uiv(this.addr,e)}function VA(o,e){o.uniform4uiv(this.addr,e)}function jA(o,e,a){const r=this.cache,c=e.length,f=Au(a,c);pn(r,f)||(o.uniform1iv(this.addr,f),mn(r,f));for(let d=0;d!==c;++d)a.setTexture2D(e[d]||Hx,f[d])}function XA(o,e,a){const r=this.cache,c=e.length,f=Au(a,c);pn(r,f)||(o.uniform1iv(this.addr,f),mn(r,f));for(let d=0;d!==c;++d)a.setTexture3D(e[d]||Vx,f[d])}function kA(o,e,a){const r=this.cache,c=e.length,f=Au(a,c);pn(r,f)||(o.uniform1iv(this.addr,f),mn(r,f));for(let d=0;d!==c;++d)a.setTextureCube(e[d]||jx,f[d])}function qA(o,e,a){const r=this.cache,c=e.length,f=Au(a,c);pn(r,f)||(o.uniform1iv(this.addr,f),mn(r,f));for(let d=0;d!==c;++d)a.setTexture2DArray(e[d]||Gx,f[d])}function YA(o){switch(o){case 5126:return CA;case 35664:return wA;case 35665:return DA;case 35666:return NA;case 35674:return UA;case 35675:return LA;case 35676:return OA;case 5124:case 35670:return zA;case 35667:case 35671:return BA;case 35668:case 35672:return PA;case 35669:case 35673:return IA;case 5125:return FA;case 36294:return HA;case 36295:return GA;case 36296:return VA;case 35678:case 36198:case 36298:case 36306:case 35682:return jA;case 35679:case 36299:case 36307:return XA;case 35680:case 36300:case 36308:case 36293:return kA;case 36289:case 36303:case 36311:case 36292:return qA}}class WA{constructor(e,a,r){this.id=e,this.addr=r,this.cache=[],this.type=a.type,this.setValue=RA(a.type)}}class ZA{constructor(e,a,r){this.id=e,this.addr=r,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=YA(a.type)}}class KA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,r){const c=this.seq;for(let f=0,d=c.length;f!==d;++f){const h=c[f];h.setValue(e,a[h.id],r)}}}const Bh=/(\w+)(\])?(\[|\.)?/g;function Zv(o,e){o.seq.push(e),o.map[e.id]=e}function QA(o,e,a){const r=o.name,c=r.length;for(Bh.lastIndex=0;;){const f=Bh.exec(r),d=Bh.lastIndex;let h=f[1];const p=f[2]==="]",_=f[3];if(p&&(h=h|0),_===void 0||_==="["&&d+2===c){Zv(a,_===void 0?new WA(h,o,e):new ZA(h,o,e));break}else{let g=a.map[h];g===void 0&&(g=new KA(h),Zv(a,g)),a=g}}}class _u{constructor(e,a){this.seq=[],this.map={};const r=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let c=0;c<r;++c){const f=e.getActiveUniform(a,c),d=e.getUniformLocation(a,f.name);QA(f,d,this)}}setValue(e,a,r,c){const f=this.map[a];f!==void 0&&f.setValue(e,r,c)}setOptional(e,a,r){const c=a[r];c!==void 0&&this.setValue(e,r,c)}static upload(e,a,r,c){for(let f=0,d=a.length;f!==d;++f){const h=a[f],p=r[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,c)}}static seqWithValue(e,a){const r=[];for(let c=0,f=e.length;c!==f;++c){const d=e[c];d.id in a&&r.push(d)}return r}}function Kv(o,e,a){const r=o.createShader(e);return o.shaderSource(r,a),o.compileShader(r),r}const JA=37297;let $A=0;function t2(o,e){const a=o.split(`
`),r=[],c=Math.max(e-6,0),f=Math.min(e+6,a.length);for(let d=c;d<f;d++){const h=d+1;r.push(`${h===e?">":" "} ${h}: ${a[d]}`)}return r.join(`
`)}const Qv=new ce;function e2(o){Ue._getMatrix(Qv,Ue.workingColorSpace,o);const e=`mat3( ${Qv.elements.map(a=>a.toFixed(4))} )`;switch(Ue.getTransfer(o)){case vu:return[e,"LinearTransferOETF"];case Ve:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Jv(o,e,a){const r=o.getShaderParameter(e,o.COMPILE_STATUS),c=o.getShaderInfoLog(e).trim();if(r&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const d=parseInt(f[1]);return a.toUpperCase()+`

`+c+`

`+t2(o.getShaderSource(e),d)}else return c}function n2(o,e){const a=e2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function i2(o,e){let a;switch(e){case oE:a="Linear";break;case lE:a="Reinhard";break;case cE:a="Cineon";break;case uE:a="ACESFilmic";break;case dE:a="AgX";break;case hE:a="Neutral";break;case fE:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const uu=new tt;function a2(){Ue.getLuminanceCoefficients(uu);const o=uu.x.toFixed(4),e=uu.y.toFixed(4),a=uu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hl).join(`
`)}function r2(o){const e=[];for(const a in o){const r=o[a];r!==!1&&e.push("#define "+a+" "+r)}return e.join(`
`)}function o2(o,e){const a={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let c=0;c<r;c++){const f=o.getActiveAttrib(e,c),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),a[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return a}function hl(o){return o!==""}function $v(o,e){const a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const l2=/^[ \t]*#include +<([\w\d./]+)>/gm;function bp(o){return o.replace(l2,u2)}const c2=new Map;function u2(o,e){let a=ue[e];if(a===void 0){const r=c2.get(e);if(r!==void 0)a=ue[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return bp(a)}const f2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ex(o){return o.replace(f2,d2)}function d2(o,e,a,r){let c="";for(let f=parseInt(e);f<parseInt(a);f++)c+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return c}function nx(o){let e=`precision ${o.precision} float;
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
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function h2(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===ux?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===HM?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ya&&(e="SHADOWMAP_TYPE_VSM"),e}function p2(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case no:case io:e="ENVMAP_TYPE_CUBE";break;case Mu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function m2(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case io:e="ENVMAP_MODE_REFRACTION";break}return e}function g2(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case fx:e="ENVMAP_BLENDING_MULTIPLY";break;case sE:e="ENVMAP_BLENDING_MIX";break;case rE:e="ENVMAP_BLENDING_ADD";break}return e}function _2(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const a=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:r,maxMip:a}}function v2(o,e,a,r){const c=o.getContext(),f=a.defines;let d=a.vertexShader,h=a.fragmentShader;const p=h2(a),_=p2(a),v=m2(a),g=g2(a),y=_2(a),M=s2(a),A=r2(f),N=c.createProgram();let S,x,P=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A].filter(hl).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A].filter(hl).join(`
`),x.length>0&&(x+=`
`)):(S=[nx(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+v:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+p:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hl).join(`
`),x=[nx(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+_:"",a.envMap?"#define "+v:"",a.envMap?"#define "+g:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+p:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==cs?"#define TONE_MAPPING":"",a.toneMapping!==cs?ue.tonemapping_pars_fragment:"",a.toneMapping!==cs?i2("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,n2("linearToOutputTexel",a.outputColorSpace),a2(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(hl).join(`
`)),d=bp(d),d=$v(d,a),d=tx(d,a),h=bp(h),h=$v(h,a),h=tx(h,a),d=ex(d),h=ex(h),a.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",a.glslVersion===cv?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===cv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const z=P+S+d,w=P+x+h,V=Kv(c,c.VERTEX_SHADER,z),H=Kv(c,c.FRAGMENT_SHADER,w);c.attachShader(N,V),c.attachShader(N,H),a.index0AttributeName!==void 0?c.bindAttribLocation(N,0,a.index0AttributeName):a.morphTargets===!0&&c.bindAttribLocation(N,0,"position"),c.linkProgram(N);function I(L){if(o.debug.checkShaderErrors){const nt=c.getProgramInfoLog(N).trim(),lt=c.getShaderInfoLog(V).trim(),_t=c.getShaderInfoLog(H).trim();let ht=!0,q=!0;if(c.getProgramParameter(N,c.LINK_STATUS)===!1)if(ht=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(c,N,V,H);else{const st=Jv(c,V,"vertex"),J=Jv(c,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(N,c.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+nt+`
`+st+`
`+J)}else nt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",nt):(lt===""||_t==="")&&(q=!1);q&&(L.diagnostics={runnable:ht,programLog:nt,vertexShader:{log:lt,prefix:S},fragmentShader:{log:_t,prefix:x}})}c.deleteShader(V),c.deleteShader(H),O=new _u(c,N),R=o2(c,N)}let O;this.getUniforms=function(){return O===void 0&&I(this),O};let R;this.getAttributes=function(){return R===void 0&&I(this),R};let T=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=c.getProgramParameter(N,JA)),T},this.destroy=function(){r.releaseStatesOfProgram(this),c.deleteProgram(N),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=$A++,this.cacheKey=e,this.usedTimes=1,this.program=N,this.vertexShader=V,this.fragmentShader=H,this}let x2=0;class y2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const a=e.vertexShader,r=e.fragmentShader,c=this._getShaderStage(a),f=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(c)===!1&&(d.add(c),c.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(e){const a=this.materialCache.get(e);for(const r of a)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const a=this.materialCache;let r=a.get(e);return r===void 0&&(r=new Set,a.set(e,r)),r}_getShaderStage(e){const a=this.shaderCache;let r=a.get(e);return r===void 0&&(r=new S2(e),a.set(e,r)),r}}class S2{constructor(e){this.id=x2++,this.code=e,this.usedTimes=0}}function M2(o,e,a,r,c,f,d){const h=new wx,p=new y2,_=new Set,v=[],g=c.logarithmicDepthBuffer,y=c.vertexTextures;let M=c.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function N(R){return _.add(R),R===0?"uv":`uv${R}`}function S(R,T,L,nt,lt){const _t=nt.fog,ht=lt.geometry,q=R.isMeshStandardMaterial?nt.environment:null,st=(R.isMeshStandardMaterial?a:e).get(R.envMap||q),J=st&&st.mapping===Mu?st.image.height:null,yt=A[R.type];R.precision!==null&&(M=c.getMaxPrecision(R.precision),M!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",M,"instead."));const St=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Vt=St!==void 0?St.length:0;let ne=0;ht.morphAttributes.position!==void 0&&(ne=1),ht.morphAttributes.normal!==void 0&&(ne=2),ht.morphAttributes.color!==void 0&&(ne=3);let Me,U,Z,mt;if(yt){const Ee=Zi[yt];Me=Ee.vertexShader,U=Ee.fragmentShader}else Me=R.vertexShader,U=R.fragmentShader,p.update(R),Z=p.getVertexShaderID(R),mt=p.getFragmentShaderID(R);const ut=o.getRenderTarget(),bt=o.state.buffers.depth.getReversed(),Dt=lt.isInstancedMesh===!0,Ft=lt.isBatchedMesh===!0,Tt=!!R.map,At=!!R.matcap,Le=!!st,j=!!R.aoMap,dn=!!R.lightMap,ae=!!R.bumpMap,Qt=!!R.normalMap,Rt=!!R.displacementMap,ve=!!R.emissiveMap,Yt=!!R.metalnessMap,B=!!R.roughnessMap,b=R.anisotropy>0,it=R.clearcoat>0,gt=R.dispersion>0,xt=R.iridescence>0,pt=R.sheen>0,kt=R.transmission>0,Ot=b&&!!R.anisotropyMap,Pt=it&&!!R.clearcoatMap,he=it&&!!R.clearcoatNormalMap,Et=it&&!!R.clearcoatRoughnessMap,jt=xt&&!!R.iridescenceMap,Jt=xt&&!!R.iridescenceThicknessMap,ee=pt&&!!R.sheenColorMap,Gt=pt&&!!R.sheenRoughnessMap,de=!!R.specularMap,re=!!R.specularColorMap,Fe=!!R.specularIntensityMap,X=kt&&!!R.transmissionMap,zt=kt&&!!R.thicknessMap,ct=!!R.gradientMap,vt=!!R.alphaMap,Bt=R.alphaTest>0,It=!!R.alphaHash,se=!!R.extensions;let Ke=cs;R.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Ke=o.toneMapping);const gn={shaderID:yt,shaderType:R.type,shaderName:R.name,vertexShader:Me,fragmentShader:U,defines:R.defines,customVertexShaderID:Z,customFragmentShaderID:mt,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:M,batching:Ft,batchingColor:Ft&&lt._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&lt.instanceColor!==null,instancingMorph:Dt&&lt.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:ut===null?o.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:ro,alphaToCoverage:!!R.alphaToCoverage,map:Tt,matcap:At,envMap:Le,envMapMode:Le&&st.mapping,envMapCubeUVHeight:J,aoMap:j,lightMap:dn,bumpMap:ae,normalMap:Qt,displacementMap:y&&Rt,emissiveMap:ve,normalMapObjectSpace:Qt&&R.normalMapType===_E,normalMapTangentSpace:Qt&&R.normalMapType===Ex,metalnessMap:Yt,roughnessMap:B,anisotropy:b,anisotropyMap:Ot,clearcoat:it,clearcoatMap:Pt,clearcoatNormalMap:he,clearcoatRoughnessMap:Et,dispersion:gt,iridescence:xt,iridescenceMap:jt,iridescenceThicknessMap:Jt,sheen:pt,sheenColorMap:ee,sheenRoughnessMap:Gt,specularMap:de,specularColorMap:re,specularIntensityMap:Fe,transmission:kt,transmissionMap:X,thicknessMap:zt,gradientMap:ct,opaque:R.transparent===!1&&R.blending===Jr&&R.alphaToCoverage===!1,alphaMap:vt,alphaTest:Bt,alphaHash:It,combine:R.combine,mapUv:Tt&&N(R.map.channel),aoMapUv:j&&N(R.aoMap.channel),lightMapUv:dn&&N(R.lightMap.channel),bumpMapUv:ae&&N(R.bumpMap.channel),normalMapUv:Qt&&N(R.normalMap.channel),displacementMapUv:Rt&&N(R.displacementMap.channel),emissiveMapUv:ve&&N(R.emissiveMap.channel),metalnessMapUv:Yt&&N(R.metalnessMap.channel),roughnessMapUv:B&&N(R.roughnessMap.channel),anisotropyMapUv:Ot&&N(R.anisotropyMap.channel),clearcoatMapUv:Pt&&N(R.clearcoatMap.channel),clearcoatNormalMapUv:he&&N(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&N(R.clearcoatRoughnessMap.channel),iridescenceMapUv:jt&&N(R.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&N(R.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&N(R.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&N(R.sheenRoughnessMap.channel),specularMapUv:de&&N(R.specularMap.channel),specularColorMapUv:re&&N(R.specularColorMap.channel),specularIntensityMapUv:Fe&&N(R.specularIntensityMap.channel),transmissionMapUv:X&&N(R.transmissionMap.channel),thicknessMapUv:zt&&N(R.thicknessMap.channel),alphaMapUv:vt&&N(R.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&(Qt||b),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,pointsUvs:lt.isPoints===!0&&!!ht.attributes.uv&&(Tt||vt),fog:!!_t,useFog:R.fog===!0,fogExp2:!!_t&&_t.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:bt,skinning:lt.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:Vt,morphTextureStride:ne,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:R.dithering,shadowMapEnabled:o.shadowMap.enabled&&L.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Tt&&R.map.isVideoTexture===!0&&Ue.getTransfer(R.map.colorSpace)===Ve,decodeVideoTextureEmissive:ve&&R.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(R.emissiveMap.colorSpace)===Ve,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Sa,flipSided:R.side===Wn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:se&&R.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&R.extensions.multiDraw===!0||Ft)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return gn.vertexUv1s=_.has(1),gn.vertexUv2s=_.has(2),gn.vertexUv3s=_.has(3),_.clear(),gn}function x(R){const T=[];if(R.shaderID?T.push(R.shaderID):(T.push(R.customVertexShaderID),T.push(R.customFragmentShaderID)),R.defines!==void 0)for(const L in R.defines)T.push(L),T.push(R.defines[L]);return R.isRawShaderMaterial===!1&&(P(T,R),z(T,R),T.push(o.outputColorSpace)),T.push(R.customProgramCacheKey),T.join()}function P(R,T){R.push(T.precision),R.push(T.outputColorSpace),R.push(T.envMapMode),R.push(T.envMapCubeUVHeight),R.push(T.mapUv),R.push(T.alphaMapUv),R.push(T.lightMapUv),R.push(T.aoMapUv),R.push(T.bumpMapUv),R.push(T.normalMapUv),R.push(T.displacementMapUv),R.push(T.emissiveMapUv),R.push(T.metalnessMapUv),R.push(T.roughnessMapUv),R.push(T.anisotropyMapUv),R.push(T.clearcoatMapUv),R.push(T.clearcoatNormalMapUv),R.push(T.clearcoatRoughnessMapUv),R.push(T.iridescenceMapUv),R.push(T.iridescenceThicknessMapUv),R.push(T.sheenColorMapUv),R.push(T.sheenRoughnessMapUv),R.push(T.specularMapUv),R.push(T.specularColorMapUv),R.push(T.specularIntensityMapUv),R.push(T.transmissionMapUv),R.push(T.thicknessMapUv),R.push(T.combine),R.push(T.fogExp2),R.push(T.sizeAttenuation),R.push(T.morphTargetsCount),R.push(T.morphAttributeCount),R.push(T.numDirLights),R.push(T.numPointLights),R.push(T.numSpotLights),R.push(T.numSpotLightMaps),R.push(T.numHemiLights),R.push(T.numRectAreaLights),R.push(T.numDirLightShadows),R.push(T.numPointLightShadows),R.push(T.numSpotLightShadows),R.push(T.numSpotLightShadowsWithMaps),R.push(T.numLightProbes),R.push(T.shadowMapType),R.push(T.toneMapping),R.push(T.numClippingPlanes),R.push(T.numClipIntersection),R.push(T.depthPacking)}function z(R,T){h.disableAll(),T.supportsVertexTextures&&h.enable(0),T.instancing&&h.enable(1),T.instancingColor&&h.enable(2),T.instancingMorph&&h.enable(3),T.matcap&&h.enable(4),T.envMap&&h.enable(5),T.normalMapObjectSpace&&h.enable(6),T.normalMapTangentSpace&&h.enable(7),T.clearcoat&&h.enable(8),T.iridescence&&h.enable(9),T.alphaTest&&h.enable(10),T.vertexColors&&h.enable(11),T.vertexAlphas&&h.enable(12),T.vertexUv1s&&h.enable(13),T.vertexUv2s&&h.enable(14),T.vertexUv3s&&h.enable(15),T.vertexTangents&&h.enable(16),T.anisotropy&&h.enable(17),T.alphaHash&&h.enable(18),T.batching&&h.enable(19),T.dispersion&&h.enable(20),T.batchingColor&&h.enable(21),R.push(h.mask),h.disableAll(),T.fog&&h.enable(0),T.useFog&&h.enable(1),T.flatShading&&h.enable(2),T.logarithmicDepthBuffer&&h.enable(3),T.reverseDepthBuffer&&h.enable(4),T.skinning&&h.enable(5),T.morphTargets&&h.enable(6),T.morphNormals&&h.enable(7),T.morphColors&&h.enable(8),T.premultipliedAlpha&&h.enable(9),T.shadowMapEnabled&&h.enable(10),T.doubleSided&&h.enable(11),T.flipSided&&h.enable(12),T.useDepthPacking&&h.enable(13),T.dithering&&h.enable(14),T.transmission&&h.enable(15),T.sheen&&h.enable(16),T.opaque&&h.enable(17),T.pointsUvs&&h.enable(18),T.decodeVideoTexture&&h.enable(19),T.decodeVideoTextureEmissive&&h.enable(20),T.alphaToCoverage&&h.enable(21),R.push(h.mask)}function w(R){const T=A[R.type];let L;if(T){const nt=Zi[T];L=YE.clone(nt.uniforms)}else L=R.uniforms;return L}function V(R,T){let L;for(let nt=0,lt=v.length;nt<lt;nt++){const _t=v[nt];if(_t.cacheKey===T){L=_t,++L.usedTimes;break}}return L===void 0&&(L=new v2(o,T,R,f),v.push(L)),L}function H(R){if(--R.usedTimes===0){const T=v.indexOf(R);v[T]=v[v.length-1],v.pop(),R.destroy()}}function I(R){p.remove(R)}function O(){p.dispose()}return{getParameters:S,getProgramCacheKey:x,getUniforms:w,acquireProgram:V,releaseProgram:H,releaseShaderCache:I,programs:v,dispose:O}}function E2(){let o=new WeakMap;function e(d){return o.has(d)}function a(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function r(d){o.delete(d)}function c(d,h,p){o.get(d)[h]=p}function f(){o=new WeakMap}return{has:e,get:a,remove:r,update:c,dispose:f}}function T2(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function ix(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function ax(){const o=[];let e=0;const a=[],r=[],c=[];function f(){e=0,a.length=0,r.length=0,c.length=0}function d(g,y,M,A,N,S){let x=o[e];return x===void 0?(x={id:g.id,object:g,geometry:y,material:M,groupOrder:A,renderOrder:g.renderOrder,z:N,group:S},o[e]=x):(x.id=g.id,x.object=g,x.geometry=y,x.material=M,x.groupOrder=A,x.renderOrder=g.renderOrder,x.z=N,x.group=S),e++,x}function h(g,y,M,A,N,S){const x=d(g,y,M,A,N,S);M.transmission>0?r.push(x):M.transparent===!0?c.push(x):a.push(x)}function p(g,y,M,A,N,S){const x=d(g,y,M,A,N,S);M.transmission>0?r.unshift(x):M.transparent===!0?c.unshift(x):a.unshift(x)}function _(g,y){a.length>1&&a.sort(g||T2),r.length>1&&r.sort(y||ix),c.length>1&&c.sort(y||ix)}function v(){for(let g=e,y=o.length;g<y;g++){const M=o[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:r,transparent:c,init:f,push:h,unshift:p,finish:v,sort:_}}function b2(){let o=new WeakMap;function e(r,c){const f=o.get(r);let d;return f===void 0?(d=new ax,o.set(r,[d])):c>=f.length?(d=new ax,f.push(d)):d=f[c],d}function a(){o=new WeakMap}return{get:e,dispose:a}}function A2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let a;switch(e.type){case"DirectionalLight":a={direction:new tt,color:new be};break;case"SpotLight":a={position:new tt,direction:new tt,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new tt,color:new be,distance:0,decay:0};break;case"HemisphereLight":a={direction:new tt,skyColor:new be,groundColor:new be};break;case"RectAreaLight":a={color:new be,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return o[e.id]=a,a}}}function R2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let a;switch(e.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=a,a}}}let C2=0;function w2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function D2(o){const e=new A2,a=R2(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let _=0;_<9;_++)r.probe.push(new tt);const c=new tt,f=new Je,d=new Je;function h(_){let v=0,g=0,y=0;for(let R=0;R<9;R++)r.probe[R].set(0,0,0);let M=0,A=0,N=0,S=0,x=0,P=0,z=0,w=0,V=0,H=0,I=0;_.sort(w2);for(let R=0,T=_.length;R<T;R++){const L=_[R],nt=L.color,lt=L.intensity,_t=L.distance,ht=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)v+=nt.r*lt,g+=nt.g*lt,y+=nt.b*lt;else if(L.isLightProbe){for(let q=0;q<9;q++)r.probe[q].addScaledVector(L.sh.coefficients[q],lt);I++}else if(L.isDirectionalLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const st=L.shadow,J=a.get(L);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,r.directionalShadow[M]=J,r.directionalShadowMap[M]=ht,r.directionalShadowMatrix[M]=L.shadow.matrix,P++}r.directional[M]=q,M++}else if(L.isSpotLight){const q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(nt).multiplyScalar(lt),q.distance=_t,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,r.spot[N]=q;const st=L.shadow;if(L.map&&(r.spotLightMap[V]=L.map,V++,st.updateMatrices(L),L.castShadow&&H++),r.spotLightMatrix[N]=st.matrix,L.castShadow){const J=a.get(L);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,r.spotShadow[N]=J,r.spotShadowMap[N]=ht,w++}N++}else if(L.isRectAreaLight){const q=e.get(L);q.color.copy(nt).multiplyScalar(lt),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),r.rectArea[S]=q,S++}else if(L.isPointLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const st=L.shadow,J=a.get(L);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,J.shadowCameraNear=st.camera.near,J.shadowCameraFar=st.camera.far,r.pointShadow[A]=J,r.pointShadowMap[A]=ht,r.pointShadowMatrix[A]=L.shadow.matrix,z++}r.point[A]=q,A++}else if(L.isHemisphereLight){const q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(lt),q.groundColor.copy(L.groundColor).multiplyScalar(lt),r.hemi[x]=q,x++}}S>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Lt.LTC_FLOAT_1,r.rectAreaLTC2=Lt.LTC_FLOAT_2):(r.rectAreaLTC1=Lt.LTC_HALF_1,r.rectAreaLTC2=Lt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=g,r.ambient[2]=y;const O=r.hash;(O.directionalLength!==M||O.pointLength!==A||O.spotLength!==N||O.rectAreaLength!==S||O.hemiLength!==x||O.numDirectionalShadows!==P||O.numPointShadows!==z||O.numSpotShadows!==w||O.numSpotMaps!==V||O.numLightProbes!==I)&&(r.directional.length=M,r.spot.length=N,r.rectArea.length=S,r.point.length=A,r.hemi.length=x,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.pointShadow.length=z,r.pointShadowMap.length=z,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=P,r.pointShadowMatrix.length=z,r.spotLightMatrix.length=w+V-H,r.spotLightMap.length=V,r.numSpotLightShadowsWithMaps=H,r.numLightProbes=I,O.directionalLength=M,O.pointLength=A,O.spotLength=N,O.rectAreaLength=S,O.hemiLength=x,O.numDirectionalShadows=P,O.numPointShadows=z,O.numSpotShadows=w,O.numSpotMaps=V,O.numLightProbes=I,r.version=C2++)}function p(_,v){let g=0,y=0,M=0,A=0,N=0;const S=v.matrixWorldInverse;for(let x=0,P=_.length;x<P;x++){const z=_[x];if(z.isDirectionalLight){const w=r.directional[g];w.direction.setFromMatrixPosition(z.matrixWorld),c.setFromMatrixPosition(z.target.matrixWorld),w.direction.sub(c),w.direction.transformDirection(S),g++}else if(z.isSpotLight){const w=r.spot[M];w.position.setFromMatrixPosition(z.matrixWorld),w.position.applyMatrix4(S),w.direction.setFromMatrixPosition(z.matrixWorld),c.setFromMatrixPosition(z.target.matrixWorld),w.direction.sub(c),w.direction.transformDirection(S),M++}else if(z.isRectAreaLight){const w=r.rectArea[A];w.position.setFromMatrixPosition(z.matrixWorld),w.position.applyMatrix4(S),d.identity(),f.copy(z.matrixWorld),f.premultiply(S),d.extractRotation(f),w.halfWidth.set(z.width*.5,0,0),w.halfHeight.set(0,z.height*.5,0),w.halfWidth.applyMatrix4(d),w.halfHeight.applyMatrix4(d),A++}else if(z.isPointLight){const w=r.point[y];w.position.setFromMatrixPosition(z.matrixWorld),w.position.applyMatrix4(S),y++}else if(z.isHemisphereLight){const w=r.hemi[N];w.direction.setFromMatrixPosition(z.matrixWorld),w.direction.transformDirection(S),N++}}}return{setup:h,setupView:p,state:r}}function sx(o){const e=new D2(o),a=[],r=[];function c(v){_.camera=v,a.length=0,r.length=0}function f(v){a.push(v)}function d(v){r.push(v)}function h(){e.setup(a)}function p(v){e.setupView(a,v)}const _={lightsArray:a,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:c,state:_,setupLights:h,setupLightsView:p,pushLight:f,pushShadow:d}}function N2(o){let e=new WeakMap;function a(c,f=0){const d=e.get(c);let h;return d===void 0?(h=new sx(o),e.set(c,[h])):f>=d.length?(h=new sx(o),d.push(h)):h=d[f],h}function r(){e=new WeakMap}return{get:a,dispose:r}}const U2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L2=`uniform sampler2D shadow_pass;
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
}`;function O2(o,e,a){let r=new zp;const c=new Ae,f=new Ae,d=new je,h=new i1({depthPacking:gE}),p=new a1,_={},v=a.maxTextureSize,g={[us]:Wn,[Wn]:us,[Sa]:Sa},y=new fs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:U2,fragmentShader:L2}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const A=new zi;A.setAttribute("position",new Oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const N=new yi(A,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ux;let x=this.type;this.render=function(H,I,O){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||H.length===0)return;const R=o.getRenderTarget(),T=o.getActiveCubeFace(),L=o.getActiveMipmapLevel(),nt=o.state;nt.setBlending(ls),nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);const lt=x!==ya&&this.type===ya,_t=x===ya&&this.type!==ya;for(let ht=0,q=H.length;ht<q;ht++){const st=H[ht],J=st.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;c.copy(J.mapSize);const yt=J.getFrameExtents();if(c.multiply(yt),f.copy(J.mapSize),(c.x>v||c.y>v)&&(c.x>v&&(f.x=Math.floor(v/yt.x),c.x=f.x*yt.x,J.mapSize.x=f.x),c.y>v&&(f.y=Math.floor(v/yt.y),c.y=f.y*yt.y,J.mapSize.y=f.y)),J.map===null||lt===!0||_t===!0){const Vt=this.type!==ya?{minFilter:Li,magFilter:Li}:{};J.map!==null&&J.map.dispose(),J.map=new Zs(c.x,c.y,Vt),J.map.texture.name=st.name+".shadowMap",J.camera.updateProjectionMatrix()}o.setRenderTarget(J.map),o.clear();const St=J.getViewportCount();for(let Vt=0;Vt<St;Vt++){const ne=J.getViewport(Vt);d.set(f.x*ne.x,f.y*ne.y,f.x*ne.z,f.y*ne.w),nt.viewport(d),J.updateMatrices(st,Vt),r=J.getFrustum(),w(I,O,J.camera,st,this.type)}J.isPointLightShadow!==!0&&this.type===ya&&P(J,O),J.needsUpdate=!1}x=this.type,S.needsUpdate=!1,o.setRenderTarget(R,T,L)};function P(H,I){const O=e.update(N);y.defines.VSM_SAMPLES!==H.blurSamples&&(y.defines.VSM_SAMPLES=H.blurSamples,M.defines.VSM_SAMPLES=H.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),H.mapPass===null&&(H.mapPass=new Zs(c.x,c.y)),y.uniforms.shadow_pass.value=H.map.texture,y.uniforms.resolution.value=H.mapSize,y.uniforms.radius.value=H.radius,o.setRenderTarget(H.mapPass),o.clear(),o.renderBufferDirect(I,null,O,y,N,null),M.uniforms.shadow_pass.value=H.mapPass.texture,M.uniforms.resolution.value=H.mapSize,M.uniforms.radius.value=H.radius,o.setRenderTarget(H.map),o.clear(),o.renderBufferDirect(I,null,O,M,N,null)}function z(H,I,O,R){let T=null;const L=O.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(L!==void 0)T=L;else if(T=O.isPointLight===!0?p:h,o.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const nt=T.uuid,lt=I.uuid;let _t=_[nt];_t===void 0&&(_t={},_[nt]=_t);let ht=_t[lt];ht===void 0&&(ht=T.clone(),_t[lt]=ht,I.addEventListener("dispose",V)),T=ht}if(T.visible=I.visible,T.wireframe=I.wireframe,R===ya?T.side=I.shadowSide!==null?I.shadowSide:I.side:T.side=I.shadowSide!==null?I.shadowSide:g[I.side],T.alphaMap=I.alphaMap,T.alphaTest=I.alphaTest,T.map=I.map,T.clipShadows=I.clipShadows,T.clippingPlanes=I.clippingPlanes,T.clipIntersection=I.clipIntersection,T.displacementMap=I.displacementMap,T.displacementScale=I.displacementScale,T.displacementBias=I.displacementBias,T.wireframeLinewidth=I.wireframeLinewidth,T.linewidth=I.linewidth,O.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const nt=o.properties.get(T);nt.light=O}return T}function w(H,I,O,R,T){if(H.visible===!1)return;if(H.layers.test(I.layers)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&T===ya)&&(!H.frustumCulled||r.intersectsObject(H))){H.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,H.matrixWorld);const lt=e.update(H),_t=H.material;if(Array.isArray(_t)){const ht=lt.groups;for(let q=0,st=ht.length;q<st;q++){const J=ht[q],yt=_t[J.materialIndex];if(yt&&yt.visible){const St=z(H,yt,R,T);H.onBeforeShadow(o,H,I,O,lt,St,J),o.renderBufferDirect(O,null,lt,St,H,J),H.onAfterShadow(o,H,I,O,lt,St,J)}}}else if(_t.visible){const ht=z(H,_t,R,T);H.onBeforeShadow(o,H,I,O,lt,ht,null),o.renderBufferDirect(O,null,lt,ht,H,null),H.onAfterShadow(o,H,I,O,lt,ht,null)}}const nt=H.children;for(let lt=0,_t=nt.length;lt<_t;lt++)w(nt[lt],I,O,R,T)}function V(H){H.target.removeEventListener("dispose",V);for(const O in _){const R=_[O],T=H.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}const z2={[Hh]:Gh,[Vh]:kh,[jh]:qh,[eo]:Xh,[Gh]:Hh,[kh]:Vh,[qh]:jh,[Xh]:eo};function B2(o,e){function a(){let X=!1;const zt=new je;let ct=null;const vt=new je(0,0,0,0);return{setMask:function(Bt){ct!==Bt&&!X&&(o.colorMask(Bt,Bt,Bt,Bt),ct=Bt)},setLocked:function(Bt){X=Bt},setClear:function(Bt,It,se,Ke,gn){gn===!0&&(Bt*=Ke,It*=Ke,se*=Ke),zt.set(Bt,It,se,Ke),vt.equals(zt)===!1&&(o.clearColor(Bt,It,se,Ke),vt.copy(zt))},reset:function(){X=!1,ct=null,vt.set(-1,0,0,0)}}}function r(){let X=!1,zt=!1,ct=null,vt=null,Bt=null;return{setReversed:function(It){if(zt!==It){const se=e.get("EXT_clip_control");zt?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);const Ke=Bt;Bt=null,this.setClear(Ke)}zt=It},getReversed:function(){return zt},setTest:function(It){It?ut(o.DEPTH_TEST):bt(o.DEPTH_TEST)},setMask:function(It){ct!==It&&!X&&(o.depthMask(It),ct=It)},setFunc:function(It){if(zt&&(It=z2[It]),vt!==It){switch(It){case Hh:o.depthFunc(o.NEVER);break;case Gh:o.depthFunc(o.ALWAYS);break;case Vh:o.depthFunc(o.LESS);break;case eo:o.depthFunc(o.LEQUAL);break;case jh:o.depthFunc(o.EQUAL);break;case Xh:o.depthFunc(o.GEQUAL);break;case kh:o.depthFunc(o.GREATER);break;case qh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}vt=It}},setLocked:function(It){X=It},setClear:function(It){Bt!==It&&(zt&&(It=1-It),o.clearDepth(It),Bt=It)},reset:function(){X=!1,ct=null,vt=null,Bt=null,zt=!1}}}function c(){let X=!1,zt=null,ct=null,vt=null,Bt=null,It=null,se=null,Ke=null,gn=null;return{setTest:function(Ee){X||(Ee?ut(o.STENCIL_TEST):bt(o.STENCIL_TEST))},setMask:function(Ee){zt!==Ee&&!X&&(o.stencilMask(Ee),zt=Ee)},setFunc:function(Ee,We,_n){(ct!==Ee||vt!==We||Bt!==_n)&&(o.stencilFunc(Ee,We,_n),ct=Ee,vt=We,Bt=_n)},setOp:function(Ee,We,_n){(It!==Ee||se!==We||Ke!==_n)&&(o.stencilOp(Ee,We,_n),It=Ee,se=We,Ke=_n)},setLocked:function(Ee){X=Ee},setClear:function(Ee){gn!==Ee&&(o.clearStencil(Ee),gn=Ee)},reset:function(){X=!1,zt=null,ct=null,vt=null,Bt=null,It=null,se=null,Ke=null,gn=null}}}const f=new a,d=new r,h=new c,p=new WeakMap,_=new WeakMap;let v={},g={},y=new WeakMap,M=[],A=null,N=!1,S=null,x=null,P=null,z=null,w=null,V=null,H=null,I=new be(0,0,0),O=0,R=!1,T=null,L=null,nt=null,lt=null,_t=null;const ht=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,st=0;const J=o.getParameter(o.VERSION);J.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(J)[1]),q=st>=1):J.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),q=st>=2);let yt=null,St={};const Vt=o.getParameter(o.SCISSOR_BOX),ne=o.getParameter(o.VIEWPORT),Me=new je().fromArray(Vt),U=new je().fromArray(ne);function Z(X,zt,ct,vt){const Bt=new Uint8Array(4),It=o.createTexture();o.bindTexture(X,It),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let se=0;se<ct;se++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(zt,0,o.RGBA,1,1,vt,0,o.RGBA,o.UNSIGNED_BYTE,Bt):o.texImage2D(zt+se,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Bt);return It}const mt={};mt[o.TEXTURE_2D]=Z(o.TEXTURE_2D,o.TEXTURE_2D,1),mt[o.TEXTURE_CUBE_MAP]=Z(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[o.TEXTURE_2D_ARRAY]=Z(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),mt[o.TEXTURE_3D]=Z(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),ut(o.DEPTH_TEST),d.setFunc(eo),ae(!1),Qt(iv),ut(o.CULL_FACE),j(ls);function ut(X){v[X]!==!0&&(o.enable(X),v[X]=!0)}function bt(X){v[X]!==!1&&(o.disable(X),v[X]=!1)}function Dt(X,zt){return g[X]!==zt?(o.bindFramebuffer(X,zt),g[X]=zt,X===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=zt),X===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=zt),!0):!1}function Ft(X,zt){let ct=M,vt=!1;if(X){ct=y.get(zt),ct===void 0&&(ct=[],y.set(zt,ct));const Bt=X.textures;if(ct.length!==Bt.length||ct[0]!==o.COLOR_ATTACHMENT0){for(let It=0,se=Bt.length;It<se;It++)ct[It]=o.COLOR_ATTACHMENT0+It;ct.length=Bt.length,vt=!0}}else ct[0]!==o.BACK&&(ct[0]=o.BACK,vt=!0);vt&&o.drawBuffers(ct)}function Tt(X){return A!==X?(o.useProgram(X),A=X,!0):!1}const At={[js]:o.FUNC_ADD,[VM]:o.FUNC_SUBTRACT,[jM]:o.FUNC_REVERSE_SUBTRACT};At[XM]=o.MIN,At[kM]=o.MAX;const Le={[qM]:o.ZERO,[YM]:o.ONE,[WM]:o.SRC_COLOR,[Ih]:o.SRC_ALPHA,[tE]:o.SRC_ALPHA_SATURATE,[JM]:o.DST_COLOR,[KM]:o.DST_ALPHA,[ZM]:o.ONE_MINUS_SRC_COLOR,[Fh]:o.ONE_MINUS_SRC_ALPHA,[$M]:o.ONE_MINUS_DST_COLOR,[QM]:o.ONE_MINUS_DST_ALPHA,[eE]:o.CONSTANT_COLOR,[nE]:o.ONE_MINUS_CONSTANT_COLOR,[iE]:o.CONSTANT_ALPHA,[aE]:o.ONE_MINUS_CONSTANT_ALPHA};function j(X,zt,ct,vt,Bt,It,se,Ke,gn,Ee){if(X===ls){N===!0&&(bt(o.BLEND),N=!1);return}if(N===!1&&(ut(o.BLEND),N=!0),X!==GM){if(X!==S||Ee!==R){if((x!==js||w!==js)&&(o.blendEquation(o.FUNC_ADD),x=js,w=js),Ee)switch(X){case Jr:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case av:o.blendFunc(o.ONE,o.ONE);break;case sv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case rv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Jr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case av:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case sv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case rv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}P=null,z=null,V=null,H=null,I.set(0,0,0),O=0,S=X,R=Ee}return}Bt=Bt||zt,It=It||ct,se=se||vt,(zt!==x||Bt!==w)&&(o.blendEquationSeparate(At[zt],At[Bt]),x=zt,w=Bt),(ct!==P||vt!==z||It!==V||se!==H)&&(o.blendFuncSeparate(Le[ct],Le[vt],Le[It],Le[se]),P=ct,z=vt,V=It,H=se),(Ke.equals(I)===!1||gn!==O)&&(o.blendColor(Ke.r,Ke.g,Ke.b,gn),I.copy(Ke),O=gn),S=X,R=!1}function dn(X,zt){X.side===Sa?bt(o.CULL_FACE):ut(o.CULL_FACE);let ct=X.side===Wn;zt&&(ct=!ct),ae(ct),X.blending===Jr&&X.transparent===!1?j(ls):j(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),d.setFunc(X.depthFunc),d.setTest(X.depthTest),d.setMask(X.depthWrite),f.setMask(X.colorWrite);const vt=X.stencilWrite;h.setTest(vt),vt&&(h.setMask(X.stencilWriteMask),h.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),h.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),ve(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ut(o.SAMPLE_ALPHA_TO_COVERAGE):bt(o.SAMPLE_ALPHA_TO_COVERAGE)}function ae(X){T!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),T=X)}function Qt(X){X!==IM?(ut(o.CULL_FACE),X!==L&&(X===iv?o.cullFace(o.BACK):X===FM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):bt(o.CULL_FACE),L=X}function Rt(X){X!==nt&&(q&&o.lineWidth(X),nt=X)}function ve(X,zt,ct){X?(ut(o.POLYGON_OFFSET_FILL),(lt!==zt||_t!==ct)&&(o.polygonOffset(zt,ct),lt=zt,_t=ct)):bt(o.POLYGON_OFFSET_FILL)}function Yt(X){X?ut(o.SCISSOR_TEST):bt(o.SCISSOR_TEST)}function B(X){X===void 0&&(X=o.TEXTURE0+ht-1),yt!==X&&(o.activeTexture(X),yt=X)}function b(X,zt,ct){ct===void 0&&(yt===null?ct=o.TEXTURE0+ht-1:ct=yt);let vt=St[ct];vt===void 0&&(vt={type:void 0,texture:void 0},St[ct]=vt),(vt.type!==X||vt.texture!==zt)&&(yt!==ct&&(o.activeTexture(ct),yt=ct),o.bindTexture(X,zt||mt[X]),vt.type=X,vt.texture=zt)}function it(){const X=St[yt];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function gt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pt(){try{o.texSubImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function kt(){try{o.texSubImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ot(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function he(){try{o.texStorage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Et(){try{o.texStorage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function jt(){try{o.texImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Jt(){try{o.texImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ee(X){Me.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),Me.copy(X))}function Gt(X){U.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),U.copy(X))}function de(X,zt){let ct=_.get(zt);ct===void 0&&(ct=new WeakMap,_.set(zt,ct));let vt=ct.get(X);vt===void 0&&(vt=o.getUniformBlockIndex(zt,X.name),ct.set(X,vt))}function re(X,zt){const vt=_.get(zt).get(X);p.get(zt)!==vt&&(o.uniformBlockBinding(zt,vt,X.__bindingPointIndex),p.set(zt,vt))}function Fe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},yt=null,St={},g={},y=new WeakMap,M=[],A=null,N=!1,S=null,x=null,P=null,z=null,w=null,V=null,H=null,I=new be(0,0,0),O=0,R=!1,T=null,L=null,nt=null,lt=null,_t=null,Me.set(0,0,o.canvas.width,o.canvas.height),U.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:ut,disable:bt,bindFramebuffer:Dt,drawBuffers:Ft,useProgram:Tt,setBlending:j,setMaterial:dn,setFlipSided:ae,setCullFace:Qt,setLineWidth:Rt,setPolygonOffset:ve,setScissorTest:Yt,activeTexture:B,bindTexture:b,unbindTexture:it,compressedTexImage2D:gt,compressedTexImage3D:xt,texImage2D:jt,texImage3D:Jt,updateUBOMapping:de,uniformBlockBinding:re,texStorage2D:he,texStorage3D:Et,texSubImage2D:pt,texSubImage3D:kt,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Pt,scissor:ee,viewport:Gt,reset:Fe}}function P2(o,e,a,r,c,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new Ae,v=new WeakMap;let g;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(B,b){return M?new OffscreenCanvas(B,b):yu("canvas")}function N(B,b,it){let gt=1;const xt=Yt(B);if((xt.width>it||xt.height>it)&&(gt=it/Math.max(xt.width,xt.height)),gt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){const pt=Math.floor(gt*xt.width),kt=Math.floor(gt*xt.height);g===void 0&&(g=A(pt,kt));const Ot=b?A(pt,kt):g;return Ot.width=pt,Ot.height=kt,Ot.getContext("2d").drawImage(B,0,0,pt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+pt+"x"+kt+")."),Ot}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),B;return B}function S(B){return B.generateMipmaps}function x(B){o.generateMipmap(B)}function P(B){return B.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?o.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function z(B,b,it,gt,xt=!1){if(B!==null){if(o[B]!==void 0)return o[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let pt=b;if(b===o.RED&&(it===o.FLOAT&&(pt=o.R32F),it===o.HALF_FLOAT&&(pt=o.R16F),it===o.UNSIGNED_BYTE&&(pt=o.R8)),b===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.R8UI),it===o.UNSIGNED_SHORT&&(pt=o.R16UI),it===o.UNSIGNED_INT&&(pt=o.R32UI),it===o.BYTE&&(pt=o.R8I),it===o.SHORT&&(pt=o.R16I),it===o.INT&&(pt=o.R32I)),b===o.RG&&(it===o.FLOAT&&(pt=o.RG32F),it===o.HALF_FLOAT&&(pt=o.RG16F),it===o.UNSIGNED_BYTE&&(pt=o.RG8)),b===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.RG8UI),it===o.UNSIGNED_SHORT&&(pt=o.RG16UI),it===o.UNSIGNED_INT&&(pt=o.RG32UI),it===o.BYTE&&(pt=o.RG8I),it===o.SHORT&&(pt=o.RG16I),it===o.INT&&(pt=o.RG32I)),b===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),it===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),it===o.UNSIGNED_INT&&(pt=o.RGB32UI),it===o.BYTE&&(pt=o.RGB8I),it===o.SHORT&&(pt=o.RGB16I),it===o.INT&&(pt=o.RGB32I)),b===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),it===o.UNSIGNED_INT&&(pt=o.RGBA32UI),it===o.BYTE&&(pt=o.RGBA8I),it===o.SHORT&&(pt=o.RGBA16I),it===o.INT&&(pt=o.RGBA32I)),b===o.RGB&&it===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),b===o.RGBA){const kt=xt?vu:Ue.getTransfer(gt);it===o.FLOAT&&(pt=o.RGBA32F),it===o.HALF_FLOAT&&(pt=o.RGBA16F),it===o.UNSIGNED_BYTE&&(pt=kt===Ve?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),pt}function w(B,b){let it;return B?b===null||b===Ws||b===ao?it=o.DEPTH24_STENCIL8:b===Ma?it=o.DEPTH32F_STENCIL8:b===ml&&(it=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ws||b===ao?it=o.DEPTH_COMPONENT24:b===Ma?it=o.DEPTH_COMPONENT32F:b===ml&&(it=o.DEPTH_COMPONENT16),it}function V(B,b){return S(B)===!0||B.isFramebufferTexture&&B.minFilter!==Li&&B.minFilter!==Ki?Math.log2(Math.max(b.width,b.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?b.mipmaps.length:1}function H(B){const b=B.target;b.removeEventListener("dispose",H),O(b),b.isVideoTexture&&v.delete(b)}function I(B){const b=B.target;b.removeEventListener("dispose",I),T(b)}function O(B){const b=r.get(B);if(b.__webglInit===void 0)return;const it=B.source,gt=y.get(it);if(gt){const xt=gt[b.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&R(B),Object.keys(gt).length===0&&y.delete(it)}r.remove(B)}function R(B){const b=r.get(B);o.deleteTexture(b.__webglTexture);const it=B.source,gt=y.get(it);delete gt[b.__cacheKey],d.memory.textures--}function T(B){const b=r.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),r.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(b.__webglFramebuffer[gt]))for(let xt=0;xt<b.__webglFramebuffer[gt].length;xt++)o.deleteFramebuffer(b.__webglFramebuffer[gt][xt]);else o.deleteFramebuffer(b.__webglFramebuffer[gt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[gt])}else{if(Array.isArray(b.__webglFramebuffer))for(let gt=0;gt<b.__webglFramebuffer.length;gt++)o.deleteFramebuffer(b.__webglFramebuffer[gt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let gt=0;gt<b.__webglColorRenderbuffer.length;gt++)b.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[gt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const it=B.textures;for(let gt=0,xt=it.length;gt<xt;gt++){const pt=r.get(it[gt]);pt.__webglTexture&&(o.deleteTexture(pt.__webglTexture),d.memory.textures--),r.remove(it[gt])}r.remove(B)}let L=0;function nt(){L=0}function lt(){const B=L;return B>=c.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+c.maxTextures),L+=1,B}function _t(B){const b=[];return b.push(B.wrapS),b.push(B.wrapT),b.push(B.wrapR||0),b.push(B.magFilter),b.push(B.minFilter),b.push(B.anisotropy),b.push(B.internalFormat),b.push(B.format),b.push(B.type),b.push(B.generateMipmaps),b.push(B.premultiplyAlpha),b.push(B.flipY),b.push(B.unpackAlignment),b.push(B.colorSpace),b.join()}function ht(B,b){const it=r.get(B);if(B.isVideoTexture&&Rt(B),B.isRenderTargetTexture===!1&&B.version>0&&it.__version!==B.version){const gt=B.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(it,B,b);return}}a.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+b)}function q(B,b){const it=r.get(B);if(B.version>0&&it.__version!==B.version){U(it,B,b);return}a.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+b)}function st(B,b){const it=r.get(B);if(B.version>0&&it.__version!==B.version){U(it,B,b);return}a.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+b)}function J(B,b){const it=r.get(B);if(B.version>0&&it.__version!==B.version){Z(it,B,b);return}a.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+b)}const yt={[Zh]:o.REPEAT,[qs]:o.CLAMP_TO_EDGE,[Kh]:o.MIRRORED_REPEAT},St={[Li]:o.NEAREST,[pE]:o.NEAREST_MIPMAP_NEAREST,[Vc]:o.NEAREST_MIPMAP_LINEAR,[Ki]:o.LINEAR,[rh]:o.LINEAR_MIPMAP_NEAREST,[Ys]:o.LINEAR_MIPMAP_LINEAR},Vt={[vE]:o.NEVER,[TE]:o.ALWAYS,[xE]:o.LESS,[Tx]:o.LEQUAL,[yE]:o.EQUAL,[EE]:o.GEQUAL,[SE]:o.GREATER,[ME]:o.NOTEQUAL};function ne(B,b){if(b.type===Ma&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Ki||b.magFilter===rh||b.magFilter===Vc||b.magFilter===Ys||b.minFilter===Ki||b.minFilter===rh||b.minFilter===Vc||b.minFilter===Ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(B,o.TEXTURE_WRAP_S,yt[b.wrapS]),o.texParameteri(B,o.TEXTURE_WRAP_T,yt[b.wrapT]),(B===o.TEXTURE_3D||B===o.TEXTURE_2D_ARRAY)&&o.texParameteri(B,o.TEXTURE_WRAP_R,yt[b.wrapR]),o.texParameteri(B,o.TEXTURE_MAG_FILTER,St[b.magFilter]),o.texParameteri(B,o.TEXTURE_MIN_FILTER,St[b.minFilter]),b.compareFunction&&(o.texParameteri(B,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(B,o.TEXTURE_COMPARE_FUNC,Vt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Li||b.minFilter!==Vc&&b.minFilter!==Ys||b.type===Ma&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const it=e.get("EXT_texture_filter_anisotropic");o.texParameterf(B,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,c.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function Me(B,b){let it=!1;B.__webglInit===void 0&&(B.__webglInit=!0,b.addEventListener("dispose",H));const gt=b.source;let xt=y.get(gt);xt===void 0&&(xt={},y.set(gt,xt));const pt=_t(b);if(pt!==B.__cacheKey){xt[pt]===void 0&&(xt[pt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,it=!0),xt[pt].usedTimes++;const kt=xt[B.__cacheKey];kt!==void 0&&(xt[B.__cacheKey].usedTimes--,kt.usedTimes===0&&R(b)),B.__cacheKey=pt,B.__webglTexture=xt[pt].texture}return it}function U(B,b,it){let gt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(gt=o.TEXTURE_3D);const xt=Me(B,b),pt=b.source;a.bindTexture(gt,B.__webglTexture,o.TEXTURE0+it);const kt=r.get(pt);if(pt.version!==kt.__version||xt===!0){a.activeTexture(o.TEXTURE0+it);const Ot=Ue.getPrimaries(Ue.workingColorSpace),Pt=b.colorSpace===rs?null:Ue.getPrimaries(b.colorSpace),he=b.colorSpace===rs||Ot===Pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Et=N(b.image,!1,c.maxTextureSize);Et=ve(b,Et);const jt=f.convert(b.format,b.colorSpace),Jt=f.convert(b.type);let ee=z(b.internalFormat,jt,Jt,b.colorSpace,b.isVideoTexture);ne(gt,b);let Gt;const de=b.mipmaps,re=b.isVideoTexture!==!0,Fe=kt.__version===void 0||xt===!0,X=pt.dataReady,zt=V(b,Et);if(b.isDepthTexture)ee=w(b.format===so,b.type),Fe&&(re?a.texStorage2D(o.TEXTURE_2D,1,ee,Et.width,Et.height):a.texImage2D(o.TEXTURE_2D,0,ee,Et.width,Et.height,0,jt,Jt,null));else if(b.isDataTexture)if(de.length>0){re&&Fe&&a.texStorage2D(o.TEXTURE_2D,zt,ee,de[0].width,de[0].height);for(let ct=0,vt=de.length;ct<vt;ct++)Gt=de[ct],re?X&&a.texSubImage2D(o.TEXTURE_2D,ct,0,0,Gt.width,Gt.height,jt,Jt,Gt.data):a.texImage2D(o.TEXTURE_2D,ct,ee,Gt.width,Gt.height,0,jt,Jt,Gt.data);b.generateMipmaps=!1}else re?(Fe&&a.texStorage2D(o.TEXTURE_2D,zt,ee,Et.width,Et.height),X&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Et.width,Et.height,jt,Jt,Et.data)):a.texImage2D(o.TEXTURE_2D,0,ee,Et.width,Et.height,0,jt,Jt,Et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){re&&Fe&&a.texStorage3D(o.TEXTURE_2D_ARRAY,zt,ee,de[0].width,de[0].height,Et.depth);for(let ct=0,vt=de.length;ct<vt;ct++)if(Gt=de[ct],b.format!==Ui)if(jt!==null)if(re){if(X)if(b.layerUpdates.size>0){const Bt=zv(Gt.width,Gt.height,b.format,b.type);for(const It of b.layerUpdates){const se=Gt.data.subarray(It*Bt/Gt.data.BYTES_PER_ELEMENT,(It+1)*Bt/Gt.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,It,Gt.width,Gt.height,1,jt,se)}b.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,Gt.width,Gt.height,Et.depth,jt,Gt.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ct,ee,Gt.width,Gt.height,Et.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?X&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,Gt.width,Gt.height,Et.depth,jt,Jt,Gt.data):a.texImage3D(o.TEXTURE_2D_ARRAY,ct,ee,Gt.width,Gt.height,Et.depth,0,jt,Jt,Gt.data)}else{re&&Fe&&a.texStorage2D(o.TEXTURE_2D,zt,ee,de[0].width,de[0].height);for(let ct=0,vt=de.length;ct<vt;ct++)Gt=de[ct],b.format!==Ui?jt!==null?re?X&&a.compressedTexSubImage2D(o.TEXTURE_2D,ct,0,0,Gt.width,Gt.height,jt,Gt.data):a.compressedTexImage2D(o.TEXTURE_2D,ct,ee,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?X&&a.texSubImage2D(o.TEXTURE_2D,ct,0,0,Gt.width,Gt.height,jt,Jt,Gt.data):a.texImage2D(o.TEXTURE_2D,ct,ee,Gt.width,Gt.height,0,jt,Jt,Gt.data)}else if(b.isDataArrayTexture)if(re){if(Fe&&a.texStorage3D(o.TEXTURE_2D_ARRAY,zt,ee,Et.width,Et.height,Et.depth),X)if(b.layerUpdates.size>0){const ct=zv(Et.width,Et.height,b.format,b.type);for(const vt of b.layerUpdates){const Bt=Et.data.subarray(vt*ct/Et.data.BYTES_PER_ELEMENT,(vt+1)*ct/Et.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,vt,Et.width,Et.height,1,jt,Jt,Bt)}b.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,jt,Jt,Et.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,ee,Et.width,Et.height,Et.depth,0,jt,Jt,Et.data);else if(b.isData3DTexture)re?(Fe&&a.texStorage3D(o.TEXTURE_3D,zt,ee,Et.width,Et.height,Et.depth),X&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,jt,Jt,Et.data)):a.texImage3D(o.TEXTURE_3D,0,ee,Et.width,Et.height,Et.depth,0,jt,Jt,Et.data);else if(b.isFramebufferTexture){if(Fe)if(re)a.texStorage2D(o.TEXTURE_2D,zt,ee,Et.width,Et.height);else{let ct=Et.width,vt=Et.height;for(let Bt=0;Bt<zt;Bt++)a.texImage2D(o.TEXTURE_2D,Bt,ee,ct,vt,0,jt,Jt,null),ct>>=1,vt>>=1}}else if(de.length>0){if(re&&Fe){const ct=Yt(de[0]);a.texStorage2D(o.TEXTURE_2D,zt,ee,ct.width,ct.height)}for(let ct=0,vt=de.length;ct<vt;ct++)Gt=de[ct],re?X&&a.texSubImage2D(o.TEXTURE_2D,ct,0,0,jt,Jt,Gt):a.texImage2D(o.TEXTURE_2D,ct,ee,jt,Jt,Gt);b.generateMipmaps=!1}else if(re){if(Fe){const ct=Yt(Et);a.texStorage2D(o.TEXTURE_2D,zt,ee,ct.width,ct.height)}X&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,jt,Jt,Et)}else a.texImage2D(o.TEXTURE_2D,0,ee,jt,Jt,Et);S(b)&&x(gt),kt.__version=pt.version,b.onUpdate&&b.onUpdate(b)}B.__version=b.version}function Z(B,b,it){if(b.image.length!==6)return;const gt=Me(B,b),xt=b.source;a.bindTexture(o.TEXTURE_CUBE_MAP,B.__webglTexture,o.TEXTURE0+it);const pt=r.get(xt);if(xt.version!==pt.__version||gt===!0){a.activeTexture(o.TEXTURE0+it);const kt=Ue.getPrimaries(Ue.workingColorSpace),Ot=b.colorSpace===rs?null:Ue.getPrimaries(b.colorSpace),Pt=b.colorSpace===rs||kt===Ot?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const he=b.isCompressedTexture||b.image[0].isCompressedTexture,Et=b.image[0]&&b.image[0].isDataTexture,jt=[];for(let vt=0;vt<6;vt++)!he&&!Et?jt[vt]=N(b.image[vt],!0,c.maxCubemapSize):jt[vt]=Et?b.image[vt].image:b.image[vt],jt[vt]=ve(b,jt[vt]);const Jt=jt[0],ee=f.convert(b.format,b.colorSpace),Gt=f.convert(b.type),de=z(b.internalFormat,ee,Gt,b.colorSpace),re=b.isVideoTexture!==!0,Fe=pt.__version===void 0||gt===!0,X=xt.dataReady;let zt=V(b,Jt);ne(o.TEXTURE_CUBE_MAP,b);let ct;if(he){re&&Fe&&a.texStorage2D(o.TEXTURE_CUBE_MAP,zt,de,Jt.width,Jt.height);for(let vt=0;vt<6;vt++){ct=jt[vt].mipmaps;for(let Bt=0;Bt<ct.length;Bt++){const It=ct[Bt];b.format!==Ui?ee!==null?re?X&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Bt,0,0,It.width,It.height,ee,It.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Bt,de,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?X&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Bt,0,0,It.width,It.height,ee,Gt,It.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Bt,de,It.width,It.height,0,ee,Gt,It.data)}}}else{if(ct=b.mipmaps,re&&Fe){ct.length>0&&zt++;const vt=Yt(jt[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,zt,de,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Et){re?X&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,jt[vt].width,jt[vt].height,ee,Gt,jt[vt].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,de,jt[vt].width,jt[vt].height,0,ee,Gt,jt[vt].data);for(let Bt=0;Bt<ct.length;Bt++){const se=ct[Bt].image[vt].image;re?X&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Bt+1,0,0,se.width,se.height,ee,Gt,se.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Bt+1,de,se.width,se.height,0,ee,Gt,se.data)}}else{re?X&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ee,Gt,jt[vt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,de,ee,Gt,jt[vt]);for(let Bt=0;Bt<ct.length;Bt++){const It=ct[Bt];re?X&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Bt+1,0,0,ee,Gt,It.image[vt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Bt+1,de,ee,Gt,It.image[vt])}}}S(b)&&x(o.TEXTURE_CUBE_MAP),pt.__version=xt.version,b.onUpdate&&b.onUpdate(b)}B.__version=b.version}function mt(B,b,it,gt,xt,pt){const kt=f.convert(it.format,it.colorSpace),Ot=f.convert(it.type),Pt=z(it.internalFormat,kt,Ot,it.colorSpace),he=r.get(b),Et=r.get(it);if(Et.__renderTarget=b,!he.__hasExternalTextures){const jt=Math.max(1,b.width>>pt),Jt=Math.max(1,b.height>>pt);xt===o.TEXTURE_3D||xt===o.TEXTURE_2D_ARRAY?a.texImage3D(xt,pt,Pt,jt,Jt,b.depth,0,kt,Ot,null):a.texImage2D(xt,pt,Pt,jt,Jt,0,kt,Ot,null)}a.bindFramebuffer(o.FRAMEBUFFER,B),Qt(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,xt,Et.__webglTexture,0,ae(b)):(xt===o.TEXTURE_2D||xt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,xt,Et.__webglTexture,pt),a.bindFramebuffer(o.FRAMEBUFFER,null)}function ut(B,b,it){if(o.bindRenderbuffer(o.RENDERBUFFER,B),b.depthBuffer){const gt=b.depthTexture,xt=gt&&gt.isDepthTexture?gt.type:null,pt=w(b.stencilBuffer,xt),kt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=ae(b);Qt(b)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ot,pt,b.width,b.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ot,pt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,pt,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,kt,o.RENDERBUFFER,B)}else{const gt=b.textures;for(let xt=0;xt<gt.length;xt++){const pt=gt[xt],kt=f.convert(pt.format,pt.colorSpace),Ot=f.convert(pt.type),Pt=z(pt.internalFormat,kt,Ot,pt.colorSpace),he=ae(b);it&&Qt(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,he,Pt,b.width,b.height):Qt(b)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,he,Pt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Pt,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function bt(B,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,B),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=r.get(b.depthTexture);gt.__renderTarget=b,(!gt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ht(b.depthTexture,0);const xt=gt.__webglTexture,pt=ae(b);if(b.depthTexture.format===$r)Qt(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0);else if(b.depthTexture.format===so)Qt(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function Dt(B){const b=r.get(B),it=B.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==B.depthTexture){const gt=B.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),gt){const xt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,gt.removeEventListener("dispose",xt)};gt.addEventListener("dispose",xt),b.__depthDisposeCallback=xt}b.__boundDepthTexture=gt}if(B.depthTexture&&!b.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");bt(b.__webglFramebuffer,B)}else if(it){b.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(a.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[gt]),b.__webglDepthbuffer[gt]===void 0)b.__webglDepthbuffer[gt]=o.createRenderbuffer(),ut(b.__webglDepthbuffer[gt],B,!1);else{const xt=B.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=b.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,pt)}}else if(a.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),ut(b.__webglDepthbuffer,B,!1);else{const gt=B.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,xt=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,xt),o.framebufferRenderbuffer(o.FRAMEBUFFER,gt,o.RENDERBUFFER,xt)}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Ft(B,b,it){const gt=r.get(B);b!==void 0&&mt(gt.__webglFramebuffer,B,B.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&Dt(B)}function Tt(B){const b=B.texture,it=r.get(B),gt=r.get(b);B.addEventListener("dispose",I);const xt=B.textures,pt=B.isWebGLCubeRenderTarget===!0,kt=xt.length>1;if(kt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=b.version,d.memory.textures++),pt){it.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(b.mipmaps&&b.mipmaps.length>0){it.__webglFramebuffer[Ot]=[];for(let Pt=0;Pt<b.mipmaps.length;Pt++)it.__webglFramebuffer[Ot][Pt]=o.createFramebuffer()}else it.__webglFramebuffer[Ot]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){it.__webglFramebuffer=[];for(let Ot=0;Ot<b.mipmaps.length;Ot++)it.__webglFramebuffer[Ot]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(kt)for(let Ot=0,Pt=xt.length;Ot<Pt;Ot++){const he=r.get(xt[Ot]);he.__webglTexture===void 0&&(he.__webglTexture=o.createTexture(),d.memory.textures++)}if(B.samples>0&&Qt(B)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Ot=0;Ot<xt.length;Ot++){const Pt=xt[Ot];it.__webglColorRenderbuffer[Ot]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[Ot]);const he=f.convert(Pt.format,Pt.colorSpace),Et=f.convert(Pt.type),jt=z(Pt.internalFormat,he,Et,Pt.colorSpace,B.isXRRenderTarget===!0),Jt=ae(B);o.renderbufferStorageMultisample(o.RENDERBUFFER,Jt,jt,B.width,B.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,it.__webglColorRenderbuffer[Ot])}o.bindRenderbuffer(o.RENDERBUFFER,null),B.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),ut(it.__webglDepthRenderbuffer,B,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(pt){a.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),ne(o.TEXTURE_CUBE_MAP,b);for(let Ot=0;Ot<6;Ot++)if(b.mipmaps&&b.mipmaps.length>0)for(let Pt=0;Pt<b.mipmaps.length;Pt++)mt(it.__webglFramebuffer[Ot][Pt],B,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Pt);else mt(it.__webglFramebuffer[Ot],B,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);S(b)&&x(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(kt){for(let Ot=0,Pt=xt.length;Ot<Pt;Ot++){const he=xt[Ot],Et=r.get(he);a.bindTexture(o.TEXTURE_2D,Et.__webglTexture),ne(o.TEXTURE_2D,he),mt(it.__webglFramebuffer,B,he,o.COLOR_ATTACHMENT0+Ot,o.TEXTURE_2D,0),S(he)&&x(o.TEXTURE_2D)}a.unbindTexture()}else{let Ot=o.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Ot=B.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Ot,gt.__webglTexture),ne(Ot,b),b.mipmaps&&b.mipmaps.length>0)for(let Pt=0;Pt<b.mipmaps.length;Pt++)mt(it.__webglFramebuffer[Pt],B,b,o.COLOR_ATTACHMENT0,Ot,Pt);else mt(it.__webglFramebuffer,B,b,o.COLOR_ATTACHMENT0,Ot,0);S(b)&&x(Ot),a.unbindTexture()}B.depthBuffer&&Dt(B)}function At(B){const b=B.textures;for(let it=0,gt=b.length;it<gt;it++){const xt=b[it];if(S(xt)){const pt=P(B),kt=r.get(xt).__webglTexture;a.bindTexture(pt,kt),x(pt),a.unbindTexture()}}}const Le=[],j=[];function dn(B){if(B.samples>0){if(Qt(B)===!1){const b=B.textures,it=B.width,gt=B.height;let xt=o.COLOR_BUFFER_BIT;const pt=B.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,kt=r.get(B),Ot=b.length>1;if(Ot)for(let Pt=0;Pt<b.length;Pt++)a.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Pt=0;Pt<b.length;Pt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(xt|=o.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(xt|=o.STENCIL_BUFFER_BIT)),Ot){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,kt.__webglColorRenderbuffer[Pt]);const he=r.get(b[Pt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,he,0)}o.blitFramebuffer(0,0,it,gt,0,0,it,gt,xt,o.NEAREST),p===!0&&(Le.length=0,j.length=0,Le.push(o.COLOR_ATTACHMENT0+Pt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(Le.push(pt),j.push(pt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,j)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Le))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ot)for(let Pt=0;Pt<b.length;Pt++){a.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,kt.__webglColorRenderbuffer[Pt]);const he=r.get(b[Pt]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,he,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&p){const b=B.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function ae(B){return Math.min(c.maxSamples,B.samples)}function Qt(B){const b=r.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Rt(B){const b=d.render.frame;v.get(B)!==b&&(v.set(B,b),B.update())}function ve(B,b){const it=B.colorSpace,gt=B.format,xt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||it!==ro&&it!==rs&&(Ue.getTransfer(it)===Ve?(gt!==Ui||xt!==ba)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),b}function Yt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(_.width=B.naturalWidth||B.width,_.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(_.width=B.displayWidth,_.height=B.displayHeight):(_.width=B.width,_.height=B.height),_}this.allocateTextureUnit=lt,this.resetTextureUnits=nt,this.setTexture2D=ht,this.setTexture2DArray=q,this.setTexture3D=st,this.setTextureCube=J,this.rebindTextures=Ft,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Qt}function I2(o,e){function a(r,c=rs){let f;const d=Ue.getTransfer(c);if(r===ba)return o.UNSIGNED_BYTE;if(r===Dp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Np)return o.UNSIGNED_SHORT_5_5_5_1;if(r===mx)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===hx)return o.BYTE;if(r===px)return o.SHORT;if(r===ml)return o.UNSIGNED_SHORT;if(r===wp)return o.INT;if(r===Ws)return o.UNSIGNED_INT;if(r===Ma)return o.FLOAT;if(r===gl)return o.HALF_FLOAT;if(r===gx)return o.ALPHA;if(r===_x)return o.RGB;if(r===Ui)return o.RGBA;if(r===vx)return o.LUMINANCE;if(r===xx)return o.LUMINANCE_ALPHA;if(r===$r)return o.DEPTH_COMPONENT;if(r===so)return o.DEPTH_STENCIL;if(r===yx)return o.RED;if(r===Up)return o.RED_INTEGER;if(r===Sx)return o.RG;if(r===Lp)return o.RG_INTEGER;if(r===Op)return o.RGBA_INTEGER;if(r===du||r===hu||r===pu||r===mu)if(d===Ve)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===du)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===hu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===pu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===mu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===du)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===hu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===pu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===mu)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Qh||r===Jh||r===$h||r===tp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===Qh)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Jh)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===$h)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===tp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ep||r===np||r===ip)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===ep||r===np)return d===Ve?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===ip)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ap||r===sp||r===rp||r===op||r===lp||r===cp||r===up||r===fp||r===dp||r===hp||r===pp||r===mp||r===gp||r===_p)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===ap)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===sp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===rp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===op)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===lp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===cp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===up)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===fp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===dp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===hp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===pp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===mp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===gp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===_p)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===gu||r===vp||r===xp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===gu)return d===Ve?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===vp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===xp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Mx||r===yp||r===Sp||r===Mp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===gu)return f.COMPRESSED_RED_RGTC1_EXT;if(r===yp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Sp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Mp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ao?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:a}}const F2={type:"move"};class Ph{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const a=this._hand;if(a)for(const r of e.hand.values())this._getHandJoint(a,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,r){let c=null,f=null,d=null;const h=this._targetRay,p=this._grip,_=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(_&&e.hand){d=!0;for(const N of e.hand.values()){const S=a.getJointPose(N,r),x=this._getHandJoint(_,N);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const v=_.joints["index-finger-tip"],g=_.joints["thumb-tip"],y=v.position.distanceTo(g.position),M=.02,A=.005;_.inputState.pinching&&y>M+A?(_.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!_.inputState.pinching&&y<=M-A&&(_.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=a.getPose(e.gripSpace,r),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(c=a.getPose(e.targetRaySpace,r),c===null&&f!==null&&(c=f),c!==null&&(h.matrix.fromArray(c.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,c.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(c.linearVelocity)):h.hasLinearVelocity=!1,c.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(c.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(F2)))}return h!==null&&(h.visible=c!==null),p!==null&&(p.visible=f!==null),_!==null&&(_.visible=d!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){const r=new dl;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[a.jointName]=r,e.add(r)}return e.joints[a.jointName]}}const H2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G2=`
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

}`;class V2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a,r){if(this.texture===null){const c=new Zn,f=e.properties.get(c);f.__webglTexture=a.texture,(a.depthNear!=r.depthNear||a.depthFar!=r.depthFar)&&(this.depthNear=a.depthNear,this.depthFar=a.depthFar),this.texture=c}}getMesh(e){if(this.texture!==null&&this.mesh===null){const a=e.cameras[0].viewport,r=new fs({vertexShader:H2,fragmentShader:G2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new yi(new bu(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class j2 extends lo{constructor(e,a){super();const r=this;let c=null,f=1,d=null,h="local-floor",p=1,_=null,v=null,g=null,y=null,M=null,A=null;const N=new V2,S=a.getContextAttributes();let x=null,P=null;const z=[],w=[],V=new Ae;let H=null;const I=new li;I.viewport=new je;const O=new li;O.viewport=new je;const R=[I,O],T=new c1;let L=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let Z=z[U];return Z===void 0&&(Z=new Ph,z[U]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(U){let Z=z[U];return Z===void 0&&(Z=new Ph,z[U]=Z),Z.getGripSpace()},this.getHand=function(U){let Z=z[U];return Z===void 0&&(Z=new Ph,z[U]=Z),Z.getHandSpace()};function lt(U){const Z=w.indexOf(U.inputSource);if(Z===-1)return;const mt=z[Z];mt!==void 0&&(mt.update(U.inputSource,U.frame,_||d),mt.dispatchEvent({type:U.type,data:U.inputSource}))}function _t(){c.removeEventListener("select",lt),c.removeEventListener("selectstart",lt),c.removeEventListener("selectend",lt),c.removeEventListener("squeeze",lt),c.removeEventListener("squeezestart",lt),c.removeEventListener("squeezeend",lt),c.removeEventListener("end",_t),c.removeEventListener("inputsourceschange",ht);for(let U=0;U<z.length;U++){const Z=w[U];Z!==null&&(w[U]=null,z[U].disconnect(Z))}L=null,nt=null,N.reset(),e.setRenderTarget(x),M=null,y=null,g=null,c=null,P=null,Me.stop(),r.isPresenting=!1,e.setPixelRatio(H),e.setSize(V.width,V.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){f=U,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){h=U,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||d},this.setReferenceSpace=function(U){_=U},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return g},this.getFrame=function(){return A},this.getSession=function(){return c},this.setSession=async function(U){if(c=U,c!==null){if(x=e.getRenderTarget(),c.addEventListener("select",lt),c.addEventListener("selectstart",lt),c.addEventListener("selectend",lt),c.addEventListener("squeeze",lt),c.addEventListener("squeezestart",lt),c.addEventListener("squeezeend",lt),c.addEventListener("end",_t),c.addEventListener("inputsourceschange",ht),S.xrCompatible!==!0&&await a.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(V),c.renderState.layers===void 0){const Z={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(c,a,Z),c.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),P=new Zs(M.framebufferWidth,M.framebufferHeight,{format:Ui,type:ba,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let Z=null,mt=null,ut=null;S.depth&&(ut=S.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,Z=S.stencil?so:$r,mt=S.stencil?ao:Ws);const bt={colorFormat:a.RGBA8,depthFormat:ut,scaleFactor:f};g=new XRWebGLBinding(c,a),y=g.createProjectionLayer(bt),c.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),P=new Zs(y.textureWidth,y.textureHeight,{format:Ui,type:ba,depthTexture:new Px(y.textureWidth,y.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(p),_=null,d=await c.requestReferenceSpace(h),Me.setContext(c),Me.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return N.getDepthTexture()};function ht(U){for(let Z=0;Z<U.removed.length;Z++){const mt=U.removed[Z],ut=w.indexOf(mt);ut>=0&&(w[ut]=null,z[ut].disconnect(mt))}for(let Z=0;Z<U.added.length;Z++){const mt=U.added[Z];let ut=w.indexOf(mt);if(ut===-1){for(let Dt=0;Dt<z.length;Dt++)if(Dt>=w.length){w.push(mt),ut=Dt;break}else if(w[Dt]===null){w[Dt]=mt,ut=Dt;break}if(ut===-1)break}const bt=z[ut];bt&&bt.connect(mt)}}const q=new tt,st=new tt;function J(U,Z,mt){q.setFromMatrixPosition(Z.matrixWorld),st.setFromMatrixPosition(mt.matrixWorld);const ut=q.distanceTo(st),bt=Z.projectionMatrix.elements,Dt=mt.projectionMatrix.elements,Ft=bt[14]/(bt[10]-1),Tt=bt[14]/(bt[10]+1),At=(bt[9]+1)/bt[5],Le=(bt[9]-1)/bt[5],j=(bt[8]-1)/bt[0],dn=(Dt[8]+1)/Dt[0],ae=Ft*j,Qt=Ft*dn,Rt=ut/(-j+dn),ve=Rt*-j;if(Z.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(ve),U.translateZ(Rt),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),bt[10]===-1)U.projectionMatrix.copy(Z.projectionMatrix),U.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Yt=Ft+Rt,B=Tt+Rt,b=ae-ve,it=Qt+(ut-ve),gt=At*Tt/B*Yt,xt=Le*Tt/B*Yt;U.projectionMatrix.makePerspective(b,it,gt,xt,Yt,B),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function yt(U,Z){Z===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(Z.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(c===null)return;let Z=U.near,mt=U.far;N.texture!==null&&(N.depthNear>0&&(Z=N.depthNear),N.depthFar>0&&(mt=N.depthFar)),T.near=O.near=I.near=Z,T.far=O.far=I.far=mt,(L!==T.near||nt!==T.far)&&(c.updateRenderState({depthNear:T.near,depthFar:T.far}),L=T.near,nt=T.far),I.layers.mask=U.layers.mask|2,O.layers.mask=U.layers.mask|4,T.layers.mask=I.layers.mask|O.layers.mask;const ut=U.parent,bt=T.cameras;yt(T,ut);for(let Dt=0;Dt<bt.length;Dt++)yt(bt[Dt],ut);bt.length===2?J(T,I,O):T.projectionMatrix.copy(I.projectionMatrix),St(U,T,ut)};function St(U,Z,mt){mt===null?U.matrix.copy(Z.matrixWorld):(U.matrix.copy(mt.matrixWorld),U.matrix.invert(),U.matrix.multiply(Z.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(Z.projectionMatrix),U.projectionMatrixInverse.copy(Z.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Ep*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(y===null&&M===null))return p},this.setFoveation=function(U){p=U,y!==null&&(y.fixedFoveation=U),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=U)},this.hasDepthSensing=function(){return N.texture!==null},this.getDepthSensingMesh=function(){return N.getMesh(T)};let Vt=null;function ne(U,Z){if(v=Z.getViewerPose(_||d),A=Z,v!==null){const mt=v.views;M!==null&&(e.setRenderTargetFramebuffer(P,M.framebuffer),e.setRenderTarget(P));let ut=!1;mt.length!==T.cameras.length&&(T.cameras.length=0,ut=!0);for(let Dt=0;Dt<mt.length;Dt++){const Ft=mt[Dt];let Tt=null;if(M!==null)Tt=M.getViewport(Ft);else{const Le=g.getViewSubImage(y,Ft);Tt=Le.viewport,Dt===0&&(e.setRenderTargetTextures(P,Le.colorTexture,y.ignoreDepthValues?void 0:Le.depthStencilTexture),e.setRenderTarget(P))}let At=R[Dt];At===void 0&&(At=new li,At.layers.enable(Dt),At.viewport=new je,R[Dt]=At),At.matrix.fromArray(Ft.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(Ft.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),Dt===0&&(T.matrix.copy(At.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ut===!0&&T.cameras.push(At)}const bt=c.enabledFeatures;if(bt&&bt.includes("depth-sensing")){const Dt=g.getDepthInformation(mt[0]);Dt&&Dt.isValid&&Dt.texture&&N.init(e,Dt,c.renderState)}}for(let mt=0;mt<z.length;mt++){const ut=w[mt],bt=z[mt];ut!==null&&bt!==void 0&&bt.update(ut,Z,_||d)}Vt&&Vt(U,Z),Z.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:Z}),A=null}const Me=new Fx;Me.setAnimationLoop(ne),this.setAnimationLoop=function(U){Vt=U},this.dispose=function(){}}}const Hs=new Qi,X2=new Je;function k2(o,e){function a(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function r(S,x){x.color.getRGB(S.fogColor.value,Lx(o)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function c(S,x,P,z,w){x.isMeshBasicMaterial||x.isMeshLambertMaterial?f(S,x):x.isMeshToonMaterial?(f(S,x),g(S,x)):x.isMeshPhongMaterial?(f(S,x),v(S,x)):x.isMeshStandardMaterial?(f(S,x),y(S,x),x.isMeshPhysicalMaterial&&M(S,x,w)):x.isMeshMatcapMaterial?(f(S,x),A(S,x)):x.isMeshDepthMaterial?f(S,x):x.isMeshDistanceMaterial?(f(S,x),N(S,x)):x.isMeshNormalMaterial?f(S,x):x.isLineBasicMaterial?(d(S,x),x.isLineDashedMaterial&&h(S,x)):x.isPointsMaterial?p(S,x,P,z):x.isSpriteMaterial?_(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function f(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,a(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,a(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,a(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===Wn&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,a(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===Wn&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,a(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,a(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,a(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const P=e.get(x),z=P.envMap,w=P.envMapRotation;z&&(S.envMap.value=z,Hs.copy(w),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),S.envMapRotation.value.setFromMatrix4(X2.makeRotationFromEuler(Hs)),S.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,a(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,a(x.aoMap,S.aoMapTransform))}function d(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,a(x.map,S.mapTransform))}function h(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function p(S,x,P,z){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*P,S.scale.value=z*.5,x.map&&(S.map.value=x.map,a(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,a(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function _(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,a(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,a(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function v(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function g(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function y(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,a(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,a(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function M(S,x,P){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,a(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,a(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,a(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,a(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,a(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Wn&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,a(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,a(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=P.texture,S.transmissionSamplerSize.value.set(P.width,P.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,a(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,a(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,a(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,a(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,a(x.specularIntensityMap,S.specularIntensityMapTransform))}function A(S,x){x.matcap&&(S.matcap.value=x.matcap)}function N(S,x){const P=e.get(x).light;S.referencePosition.value.setFromMatrixPosition(P.matrixWorld),S.nearDistance.value=P.shadow.camera.near,S.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:c}}function q2(o,e,a,r){let c={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(P,z){const w=z.program;r.uniformBlockBinding(P,w)}function _(P,z){let w=c[P.id];w===void 0&&(A(P),w=v(P),c[P.id]=w,P.addEventListener("dispose",S));const V=z.program;r.updateUBOMapping(P,V);const H=e.render.frame;f[P.id]!==H&&(y(P),f[P.id]=H)}function v(P){const z=g();P.__bindingPointIndex=z;const w=o.createBuffer(),V=P.__size,H=P.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,V,H),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,z,w),w}function g(){for(let P=0;P<h;P++)if(d.indexOf(P)===-1)return d.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(P){const z=c[P.id],w=P.uniforms,V=P.__cache;o.bindBuffer(o.UNIFORM_BUFFER,z);for(let H=0,I=w.length;H<I;H++){const O=Array.isArray(w[H])?w[H]:[w[H]];for(let R=0,T=O.length;R<T;R++){const L=O[R];if(M(L,H,R,V)===!0){const nt=L.__offset,lt=Array.isArray(L.value)?L.value:[L.value];let _t=0;for(let ht=0;ht<lt.length;ht++){const q=lt[ht],st=N(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,nt+_t,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,_t),_t+=st.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,nt,L.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(P,z,w,V){const H=P.value,I=z+"_"+w;if(V[I]===void 0)return typeof H=="number"||typeof H=="boolean"?V[I]=H:V[I]=H.clone(),!0;{const O=V[I];if(typeof H=="number"||typeof H=="boolean"){if(O!==H)return V[I]=H,!0}else if(O.equals(H)===!1)return O.copy(H),!0}return!1}function A(P){const z=P.uniforms;let w=0;const V=16;for(let I=0,O=z.length;I<O;I++){const R=Array.isArray(z[I])?z[I]:[z[I]];for(let T=0,L=R.length;T<L;T++){const nt=R[T],lt=Array.isArray(nt.value)?nt.value:[nt.value];for(let _t=0,ht=lt.length;_t<ht;_t++){const q=lt[_t],st=N(q),J=w%V,yt=J%st.boundary,St=J+yt;w+=yt,St!==0&&V-St<st.storage&&(w+=V-St),nt.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),nt.__offset=w,w+=st.storage}}}const H=w%V;return H>0&&(w+=V-H),P.__size=w,P.__cache={},this}function N(P){const z={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(z.boundary=4,z.storage=4):P.isVector2?(z.boundary=8,z.storage=8):P.isVector3||P.isColor?(z.boundary=16,z.storage=12):P.isVector4?(z.boundary=16,z.storage=16):P.isMatrix3?(z.boundary=48,z.storage=48):P.isMatrix4?(z.boundary=64,z.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),z}function S(P){const z=P.target;z.removeEventListener("dispose",S);const w=d.indexOf(z.__bindingPointIndex);d.splice(w,1),o.deleteBuffer(c[z.id]),delete c[z.id],delete f[z.id]}function x(){for(const P in c)o.deleteBuffer(c[P]);d=[],c={},f={}}return{bind:p,update:_,dispose:x}}class Y2{constructor(e={}){const{canvas:a=AE(),context:r=null,depth:c=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:_=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=d;const A=new Uint32Array(4),N=new Int32Array(4);let S=null,x=null;const P=[],z=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=oi,this.toneMapping=cs,this.toneMappingExposure=1;const w=this;let V=!1,H=0,I=0,O=null,R=-1,T=null;const L=new je,nt=new je;let lt=null;const _t=new be(0);let ht=0,q=a.width,st=a.height,J=1,yt=null,St=null;const Vt=new je(0,0,q,st),ne=new je(0,0,q,st);let Me=!1;const U=new zp;let Z=!1,mt=!1;const ut=new Je,bt=new Je,Dt=new tt,Ft=new je,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let At=!1;function Le(){return O===null?J:1}let j=r;function dn(C,K){return a.getContext(C,K)}try{const C={alpha:!0,depth:c,stencil:f,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:_,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${Cp}`),a.addEventListener("webglcontextlost",vt,!1),a.addEventListener("webglcontextrestored",Bt,!1),a.addEventListener("webglcontextcreationerror",It,!1),j===null){const K="webgl2";if(j=dn(K,C),j===null)throw dn(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ae,Qt,Rt,ve,Yt,B,b,it,gt,xt,pt,kt,Ot,Pt,he,Et,jt,Jt,ee,Gt,de,re,Fe,X;function zt(){ae=new nA(j),ae.init(),re=new I2(j,ae),Qt=new Kb(j,ae,e,re),Rt=new B2(j,ae),Qt.reverseDepthBuffer&&y&&Rt.buffers.depth.setReversed(!0),ve=new sA(j),Yt=new E2,B=new P2(j,ae,Rt,Yt,Qt,re,ve),b=new Jb(w),it=new eA(w),gt=new d1(j),Fe=new Wb(j,gt),xt=new iA(j,gt,ve,Fe),pt=new oA(j,xt,gt,ve),ee=new rA(j,Qt,B),Et=new Qb(Yt),kt=new M2(w,b,it,ae,Qt,Fe,Et),Ot=new k2(w,Yt),Pt=new b2,he=new N2(ae),Jt=new Yb(w,b,it,Rt,pt,M,p),jt=new O2(w,pt,Qt),X=new q2(j,ve,Qt,Rt),Gt=new Zb(j,ae,ve),de=new aA(j,ae,ve),ve.programs=kt.programs,w.capabilities=Qt,w.extensions=ae,w.properties=Yt,w.renderLists=Pt,w.shadowMap=jt,w.state=Rt,w.info=ve}zt();const ct=new j2(w,j);this.xr=ct,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const C=ae.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ae.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(C){C!==void 0&&(J=C,this.setSize(q,st,!1))},this.getSize=function(C){return C.set(q,st)},this.setSize=function(C,K,rt=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=C,st=K,a.width=Math.floor(C*J),a.height=Math.floor(K*J),rt===!0&&(a.style.width=C+"px",a.style.height=K+"px"),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(q*J,st*J).floor()},this.setDrawingBufferSize=function(C,K,rt){q=C,st=K,J=rt,a.width=Math.floor(C*rt),a.height=Math.floor(K*rt),this.setViewport(0,0,C,K)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(Vt)},this.setViewport=function(C,K,rt,ot){C.isVector4?Vt.set(C.x,C.y,C.z,C.w):Vt.set(C,K,rt,ot),Rt.viewport(L.copy(Vt).multiplyScalar(J).round())},this.getScissor=function(C){return C.copy(ne)},this.setScissor=function(C,K,rt,ot){C.isVector4?ne.set(C.x,C.y,C.z,C.w):ne.set(C,K,rt,ot),Rt.scissor(nt.copy(ne).multiplyScalar(J).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(C){Rt.setScissorTest(Me=C)},this.setOpaqueSort=function(C){yt=C},this.setTransparentSort=function(C){St=C},this.getClearColor=function(C){return C.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(C=!0,K=!0,rt=!0){let ot=0;if(C){let Q=!1;if(O!==null){const Mt=O.texture.format;Q=Mt===Op||Mt===Lp||Mt===Up}if(Q){const Mt=O.texture.type,Nt=Mt===ba||Mt===Ws||Mt===ml||Mt===ao||Mt===Dp||Mt===Np,Ut=Jt.getClearColor(),wt=Jt.getClearAlpha(),qt=Ut.r,$t=Ut.g,Kt=Ut.b;Nt?(A[0]=qt,A[1]=$t,A[2]=Kt,A[3]=wt,j.clearBufferuiv(j.COLOR,0,A)):(N[0]=qt,N[1]=$t,N[2]=Kt,N[3]=wt,j.clearBufferiv(j.COLOR,0,N))}else ot|=j.COLOR_BUFFER_BIT}K&&(ot|=j.DEPTH_BUFFER_BIT),rt&&(ot|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",vt,!1),a.removeEventListener("webglcontextrestored",Bt,!1),a.removeEventListener("webglcontextcreationerror",It,!1),Jt.dispose(),Pt.dispose(),he.dispose(),Yt.dispose(),b.dispose(),it.dispose(),pt.dispose(),Fe.dispose(),X.dispose(),kt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Dn),ct.removeEventListener("sessionend",yl),Ji.stop()};function vt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const C=ve.autoReset,K=jt.enabled,rt=jt.autoUpdate,ot=jt.needsUpdate,Q=jt.type;zt(),ve.autoReset=C,jt.enabled=K,jt.autoUpdate=rt,jt.needsUpdate=ot,jt.type=Q}function It(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function se(C){const K=C.target;K.removeEventListener("dispose",se),Ke(K)}function Ke(C){gn(C),Yt.remove(C)}function gn(C){const K=Yt.get(C).programs;K!==void 0&&(K.forEach(function(rt){kt.releaseProgram(rt)}),C.isShaderMaterial&&kt.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,rt,ot,Q,Mt){K===null&&(K=Tt);const Nt=Q.isMesh&&Q.matrixWorld.determinant()<0,Ut=Ru(C,K,rt,ot,Q);Rt.setMaterial(ot,Nt);let wt=rt.index,qt=1;if(ot.wireframe===!0){if(wt=xt.getWireframeAttribute(rt),wt===void 0)return;qt=2}const $t=rt.drawRange,Kt=rt.attributes.position;let Te=$t.start*qt,we=($t.start+$t.count)*qt;Mt!==null&&(Te=Math.max(Te,Mt.start*qt),we=Math.min(we,(Mt.start+Mt.count)*qt)),wt!==null?(Te=Math.max(Te,0),we=Math.min(we,wt.count)):Kt!=null&&(Te=Math.max(Te,0),we=Math.min(we,Kt.count));const $e=we-Te;if($e<0||$e===1/0)return;Fe.setup(Q,ot,Ut,rt,wt);let He,pe=Gt;if(wt!==null&&(He=gt.get(wt),pe=de,pe.setIndex(He)),Q.isMesh)ot.wireframe===!0?(Rt.setLineWidth(ot.wireframeLinewidth*Le()),pe.setMode(j.LINES)):pe.setMode(j.TRIANGLES);else if(Q.isLine){let Zt=ot.linewidth;Zt===void 0&&(Zt=1),Rt.setLineWidth(Zt*Le()),Q.isLineSegments?pe.setMode(j.LINES):Q.isLineLoop?pe.setMode(j.LINE_LOOP):pe.setMode(j.LINE_STRIP)}else Q.isPoints?pe.setMode(j.POINTS):Q.isSprite&&pe.setMode(j.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)pe.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))pe.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Zt=Q._multiDrawStarts,Ze=Q._multiDrawCounts,me=Q._multiDrawCount,En=wt?gt.get(wt).bytesPerElement:1,Kn=Yt.get(ot).currentProgram.getUniforms();for(let De=0;De<me;De++)Kn.setValue(j,"_gl_DrawID",De),pe.render(Zt[De]/En,Ze[De])}else if(Q.isInstancedMesh)pe.renderInstances(Te,$e,Q.count);else if(rt.isInstancedBufferGeometry){const Zt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ze=Math.min(rt.instanceCount,Zt);pe.renderInstances(Te,$e,Ze)}else pe.render(Te,$e)};function Ee(C,K,rt){C.transparent===!0&&C.side===Sa&&C.forceSinglePass===!1?(C.side=Wn,C.needsUpdate=!0,ta(C,K,rt),C.side=us,C.needsUpdate=!0,ta(C,K,rt),C.side=Sa):ta(C,K,rt)}this.compile=function(C,K,rt=null){rt===null&&(rt=C),x=he.get(rt),x.init(K),z.push(x),rt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(x.pushLight(Q),Q.castShadow&&x.pushShadow(Q))}),C!==rt&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(x.pushLight(Q),Q.castShadow&&x.pushShadow(Q))}),x.setupLights();const ot=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Mt=Q.material;if(Mt)if(Array.isArray(Mt))for(let Nt=0;Nt<Mt.length;Nt++){const Ut=Mt[Nt];Ee(Ut,rt,Q),ot.add(Ut)}else Ee(Mt,rt,Q),ot.add(Mt)}),z.pop(),x=null,ot},this.compileAsync=function(C,K,rt=null){const ot=this.compile(C,K,rt);return new Promise(Q=>{function Mt(){if(ot.forEach(function(Nt){Yt.get(Nt).currentProgram.isReady()&&ot.delete(Nt)}),ot.size===0){Q(C);return}setTimeout(Mt,10)}ae.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let We=null;function _n(C){We&&We(C)}function Dn(){Ji.stop()}function yl(){Ji.start()}const Ji=new Fx;Ji.setAnimationLoop(_n),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(C){We=C,ct.setAnimationLoop(C),C===null?Ji.stop():Ji.start()},ct.addEventListener("sessionstart",Dn),ct.addEventListener("sessionend",yl),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(K),K=ct.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,K,O),x=he.get(C,z.length),x.init(K),z.push(x),bt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),U.setFromProjectionMatrix(bt),mt=this.localClippingEnabled,Z=Et.init(this.clippingPlanes,mt),S=Pt.get(C,P.length),S.init(),P.push(S),ct.enabled===!0&&ct.isPresenting===!0){const Mt=w.xr.getDepthSensingMesh();Mt!==null&&ho(Mt,K,-1/0,w.sortObjects)}ho(C,K,0,w.sortObjects),S.finish(),w.sortObjects===!0&&S.sort(yt,St),At=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,At&&Jt.addToRenderList(S,C),this.info.render.frame++,Z===!0&&Et.beginShadows();const rt=x.state.shadowsArray;jt.render(rt,C,K),Z===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=S.opaque,Q=S.transmissive;if(x.setupLights(),K.isArrayCamera){const Mt=K.cameras;if(Q.length>0)for(let Nt=0,Ut=Mt.length;Nt<Ut;Nt++){const wt=Mt[Nt];hs(ot,Q,C,wt)}At&&Jt.render(C);for(let Nt=0,Ut=Mt.length;Nt<Ut;Nt++){const wt=Mt[Nt];ds(S,C,wt,wt.viewport)}}else Q.length>0&&hs(ot,Q,C,K),At&&Jt.render(C),ds(S,C,K);O!==null&&(B.updateMultisampleRenderTarget(O),B.updateRenderTargetMipmap(O)),C.isScene===!0&&C.onAfterRender(w,C,K),Fe.resetDefaultState(),R=-1,T=null,z.pop(),z.length>0?(x=z[z.length-1],Z===!0&&Et.setGlobalState(w.clippingPlanes,x.state.camera)):x=null,P.pop(),P.length>0?S=P[P.length-1]:S=null};function ho(C,K,rt,ot){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)rt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)x.pushLight(C),C.castShadow&&x.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||U.intersectsSprite(C)){ot&&Ft.setFromMatrixPosition(C.matrixWorld).applyMatrix4(bt);const Nt=pt.update(C),Ut=C.material;Ut.visible&&S.push(C,Nt,Ut,rt,Ft.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||U.intersectsObject(C))){const Nt=pt.update(C),Ut=C.material;if(ot&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ft.copy(C.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Ft.copy(Nt.boundingSphere.center)),Ft.applyMatrix4(C.matrixWorld).applyMatrix4(bt)),Array.isArray(Ut)){const wt=Nt.groups;for(let qt=0,$t=wt.length;qt<$t;qt++){const Kt=wt[qt],Te=Ut[Kt.materialIndex];Te&&Te.visible&&S.push(C,Nt,Te,rt,Ft.z,Kt)}}else Ut.visible&&S.push(C,Nt,Ut,rt,Ft.z,null)}}const Mt=C.children;for(let Nt=0,Ut=Mt.length;Nt<Ut;Nt++)ho(Mt[Nt],K,rt,ot)}function ds(C,K,rt,ot){const Q=C.opaque,Mt=C.transmissive,Nt=C.transparent;x.setupLightsView(rt),Z===!0&&Et.setGlobalState(w.clippingPlanes,rt),ot&&Rt.viewport(L.copy(ot)),Q.length>0&&$i(Q,K,rt),Mt.length>0&&$i(Mt,K,rt),Nt.length>0&&$i(Nt,K,rt),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function hs(C,K,rt,ot){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ot.id]===void 0&&(x.state.transmissionRenderTarget[ot.id]=new Zs(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?gl:ba,minFilter:Ys,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));const Mt=x.state.transmissionRenderTarget[ot.id],Nt=ot.viewport||L;Mt.setSize(Nt.z,Nt.w);const Ut=w.getRenderTarget();w.setRenderTarget(Mt),w.getClearColor(_t),ht=w.getClearAlpha(),ht<1&&w.setClearColor(16777215,.5),w.clear(),At&&Jt.render(rt);const wt=w.toneMapping;w.toneMapping=cs;const qt=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),x.setupLightsView(ot),Z===!0&&Et.setGlobalState(w.clippingPlanes,ot),$i(C,rt,ot),B.updateMultisampleRenderTarget(Mt),B.updateRenderTargetMipmap(Mt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Kt=0,Te=K.length;Kt<Te;Kt++){const we=K[Kt],$e=we.object,He=we.geometry,pe=we.material,Zt=we.group;if(pe.side===Sa&&$e.layers.test(ot.layers)){const Ze=pe.side;pe.side=Wn,pe.needsUpdate=!0,Bi($e,rt,ot,He,pe,Zt),pe.side=Ze,pe.needsUpdate=!0,$t=!0}}$t===!0&&(B.updateMultisampleRenderTarget(Mt),B.updateRenderTargetMipmap(Mt))}w.setRenderTarget(Ut),w.setClearColor(_t,ht),qt!==void 0&&(ot.viewport=qt),w.toneMapping=wt}function $i(C,K,rt){const ot=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,Mt=C.length;Q<Mt;Q++){const Nt=C[Q],Ut=Nt.object,wt=Nt.geometry,qt=ot===null?Nt.material:ot,$t=Nt.group;Ut.layers.test(rt.layers)&&Bi(Ut,K,rt,wt,qt,$t)}}function Bi(C,K,rt,ot,Q,Mt){C.onBeforeRender(w,K,rt,ot,Q,Mt),C.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(w,K,rt,ot,C,Mt),Q.transparent===!0&&Q.side===Sa&&Q.forceSinglePass===!1?(Q.side=Wn,Q.needsUpdate=!0,w.renderBufferDirect(rt,K,ot,Q,C,Mt),Q.side=us,Q.needsUpdate=!0,w.renderBufferDirect(rt,K,ot,Q,C,Mt),Q.side=Sa):w.renderBufferDirect(rt,K,ot,Q,C,Mt),C.onAfterRender(w,K,rt,ot,Q,Mt)}function ta(C,K,rt){K.isScene!==!0&&(K=Tt);const ot=Yt.get(C),Q=x.state.lights,Mt=x.state.shadowsArray,Nt=Q.state.version,Ut=kt.getParameters(C,Q.state,Mt,K,rt),wt=kt.getProgramCacheKey(Ut);let qt=ot.programs;ot.environment=C.isMeshStandardMaterial?K.environment:null,ot.fog=K.fog,ot.envMap=(C.isMeshStandardMaterial?it:b).get(C.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,qt===void 0&&(C.addEventListener("dispose",se),qt=new Map,ot.programs=qt);let $t=qt.get(wt);if($t!==void 0){if(ot.currentProgram===$t&&ot.lightsStateVersion===Nt)return po(C,Ut),$t}else Ut.uniforms=kt.getUniforms(C),C.onBeforeCompile(Ut,w),$t=kt.acquireProgram(Ut,wt),qt.set(wt,$t),ot.uniforms=Ut.uniforms;const Kt=ot.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Kt.clippingPlanes=Et.uniform),po(C,Ut),ot.needsLights=mo(C),ot.lightsStateVersion=Nt,ot.needsLights&&(Kt.ambientLightColor.value=Q.state.ambient,Kt.lightProbe.value=Q.state.probe,Kt.directionalLights.value=Q.state.directional,Kt.directionalLightShadows.value=Q.state.directionalShadow,Kt.spotLights.value=Q.state.spot,Kt.spotLightShadows.value=Q.state.spotShadow,Kt.rectAreaLights.value=Q.state.rectArea,Kt.ltc_1.value=Q.state.rectAreaLTC1,Kt.ltc_2.value=Q.state.rectAreaLTC2,Kt.pointLights.value=Q.state.point,Kt.pointLightShadows.value=Q.state.pointShadow,Kt.hemisphereLights.value=Q.state.hemi,Kt.directionalShadowMap.value=Q.state.directionalShadowMap,Kt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Kt.spotShadowMap.value=Q.state.spotShadowMap,Kt.spotLightMatrix.value=Q.state.spotLightMatrix,Kt.spotLightMap.value=Q.state.spotLightMap,Kt.pointShadowMap.value=Q.state.pointShadowMap,Kt.pointShadowMatrix.value=Q.state.pointShadowMatrix),ot.currentProgram=$t,ot.uniformsList=null,$t}function Aa(C){if(C.uniformsList===null){const K=C.currentProgram.getUniforms();C.uniformsList=_u.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function po(C,K){const rt=Yt.get(C);rt.outputColorSpace=K.outputColorSpace,rt.batching=K.batching,rt.batchingColor=K.batchingColor,rt.instancing=K.instancing,rt.instancingColor=K.instancingColor,rt.instancingMorph=K.instancingMorph,rt.skinning=K.skinning,rt.morphTargets=K.morphTargets,rt.morphNormals=K.morphNormals,rt.morphColors=K.morphColors,rt.morphTargetsCount=K.morphTargetsCount,rt.numClippingPlanes=K.numClippingPlanes,rt.numIntersection=K.numClipIntersection,rt.vertexAlphas=K.vertexAlphas,rt.vertexTangents=K.vertexTangents,rt.toneMapping=K.toneMapping}function Ru(C,K,rt,ot,Q){K.isScene!==!0&&(K=Tt),B.resetTextureUnits();const Mt=K.fog,Nt=ot.isMeshStandardMaterial?K.environment:null,Ut=O===null?w.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ro,wt=(ot.isMeshStandardMaterial?it:b).get(ot.envMap||Nt),qt=ot.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,$t=!!rt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Kt=!!rt.morphAttributes.position,Te=!!rt.morphAttributes.normal,we=!!rt.morphAttributes.color;let $e=cs;ot.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&($e=w.toneMapping);const He=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,pe=He!==void 0?He.length:0,Zt=Yt.get(ot),Ze=x.state.lights;if(Z===!0&&(mt===!0||C!==T)){const en=C===T&&ot.id===R;Et.setState(ot,C,en)}let me=!1;ot.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Ze.state.version||Zt.outputColorSpace!==Ut||Q.isBatchedMesh&&Zt.batching===!1||!Q.isBatchedMesh&&Zt.batching===!0||Q.isBatchedMesh&&Zt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Zt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Zt.instancing===!1||!Q.isInstancedMesh&&Zt.instancing===!0||Q.isSkinnedMesh&&Zt.skinning===!1||!Q.isSkinnedMesh&&Zt.skinning===!0||Q.isInstancedMesh&&Zt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Zt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Zt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Zt.instancingMorph===!1&&Q.morphTexture!==null||Zt.envMap!==wt||ot.fog===!0&&Zt.fog!==Mt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Et.numPlanes||Zt.numIntersection!==Et.numIntersection)||Zt.vertexAlphas!==qt||Zt.vertexTangents!==$t||Zt.morphTargets!==Kt||Zt.morphNormals!==Te||Zt.morphColors!==we||Zt.toneMapping!==$e||Zt.morphTargetsCount!==pe)&&(me=!0):(me=!0,Zt.__version=ot.version);let En=Zt.currentProgram;me===!0&&(En=ta(ot,K,Q));let Kn=!1,De=!1,Ra=!1;const Xe=En.getUniforms(),zn=Zt.uniforms;if(Rt.useProgram(En.program)&&(Kn=!0,De=!0,Ra=!0),ot.id!==R&&(R=ot.id,De=!0),Kn||T!==C){Rt.buffers.depth.getReversed()?(ut.copy(C.projectionMatrix),CE(ut),wE(ut),Xe.setValue(j,"projectionMatrix",ut)):Xe.setValue(j,"projectionMatrix",C.projectionMatrix),Xe.setValue(j,"viewMatrix",C.matrixWorldInverse);const Nn=Xe.map.cameraPosition;Nn!==void 0&&Nn.setValue(j,Dt.setFromMatrixPosition(C.matrixWorld)),Qt.logarithmicDepthBuffer&&Xe.setValue(j,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Xe.setValue(j,"isOrthographic",C.isOrthographicCamera===!0),T!==C&&(T=C,De=!0,Ra=!0)}if(Q.isSkinnedMesh){Xe.setOptional(j,Q,"bindMatrix"),Xe.setOptional(j,Q,"bindMatrixInverse");const en=Q.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Xe.setValue(j,"boneTexture",en.boneTexture,B))}Q.isBatchedMesh&&(Xe.setOptional(j,Q,"batchingTexture"),Xe.setValue(j,"batchingTexture",Q._matricesTexture,B),Xe.setOptional(j,Q,"batchingIdTexture"),Xe.setValue(j,"batchingIdTexture",Q._indirectTexture,B),Xe.setOptional(j,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Xe.setValue(j,"batchingColorTexture",Q._colorsTexture,B));const rn=rt.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&ee.update(Q,rt,En),(De||Zt.receiveShadow!==Q.receiveShadow)&&(Zt.receiveShadow=Q.receiveShadow,Xe.setValue(j,"receiveShadow",Q.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(zn.envMap.value=wt,zn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&K.environment!==null&&(zn.envMapIntensity.value=K.environmentIntensity),De&&(Xe.setValue(j,"toneMappingExposure",w.toneMappingExposure),Zt.needsLights&&Sl(zn,Ra),Mt&&ot.fog===!0&&Ot.refreshFogUniforms(zn,Mt),Ot.refreshMaterialUniforms(zn,ot,J,st,x.state.transmissionRenderTarget[C.id]),_u.upload(j,Aa(Zt),zn,B)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(_u.upload(j,Aa(Zt),zn,B),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Xe.setValue(j,"center",Q.center),Xe.setValue(j,"modelViewMatrix",Q.modelViewMatrix),Xe.setValue(j,"normalMatrix",Q.normalMatrix),Xe.setValue(j,"modelMatrix",Q.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const en=ot.uniformsGroups;for(let Nn=0,Ks=en.length;Nn<Ks;Nn++){const Pi=en[Nn];X.update(Pi,En),X.bind(Pi,En)}}return En}function Sl(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function mo(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(C,K,rt){Yt.get(C.texture).__webglTexture=K,Yt.get(C.depthTexture).__webglTexture=rt;const ot=Yt.get(C);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=rt===void 0,ot.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,K){const rt=Yt.get(C);rt.__webglFramebuffer=K,rt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(C,K=0,rt=0){O=C,H=K,I=rt;let ot=!0,Q=null,Mt=!1,Nt=!1;if(C){const wt=Yt.get(C);if(wt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(j.FRAMEBUFFER,null),ot=!1;else if(wt.__webglFramebuffer===void 0)B.setupRenderTarget(C);else if(wt.__hasExternalTextures)B.rebindTextures(C,Yt.get(C.texture).__webglTexture,Yt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Kt=C.depthTexture;if(wt.__boundDepthTexture!==Kt){if(Kt!==null&&Yt.has(Kt)&&(C.width!==Kt.image.width||C.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(C)}}const qt=C.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Nt=!0);const $t=Yt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($t[K])?Q=$t[K][rt]:Q=$t[K],Mt=!0):C.samples>0&&B.useMultisampledRTT(C)===!1?Q=Yt.get(C).__webglMultisampledFramebuffer:Array.isArray($t)?Q=$t[rt]:Q=$t,L.copy(C.viewport),nt.copy(C.scissor),lt=C.scissorTest}else L.copy(Vt).multiplyScalar(J).floor(),nt.copy(ne).multiplyScalar(J).floor(),lt=Me;if(Rt.bindFramebuffer(j.FRAMEBUFFER,Q)&&ot&&Rt.drawBuffers(C,Q),Rt.viewport(L),Rt.scissor(nt),Rt.setScissorTest(lt),Mt){const wt=Yt.get(C.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt.__webglTexture,rt)}else if(Nt){const wt=Yt.get(C.texture),qt=K||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,wt.__webglTexture,rt||0,qt)}R=-1},this.readRenderTargetPixels=function(C,K,rt,ot,Q,Mt,Nt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ut=Ut[Nt]),Ut){Rt.bindFramebuffer(j.FRAMEBUFFER,Ut);try{const wt=C.texture,qt=wt.format,$t=wt.type;if(!Qt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-ot&&rt>=0&&rt<=C.height-Q&&j.readPixels(K,rt,ot,Q,re.convert(qt),re.convert($t),Mt)}finally{const wt=O!==null?Yt.get(O).__webglFramebuffer:null;Rt.bindFramebuffer(j.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(C,K,rt,ot,Q,Mt,Nt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ut=Ut[Nt]),Ut){const wt=C.texture,qt=wt.format,$t=wt.type;if(!Qt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=C.width-ot&&rt>=0&&rt<=C.height-Q){Rt.bindFramebuffer(j.FRAMEBUFFER,Ut);const Kt=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Kt),j.bufferData(j.PIXEL_PACK_BUFFER,Mt.byteLength,j.STREAM_READ),j.readPixels(K,rt,ot,Q,re.convert(qt),re.convert($t),0);const Te=O!==null?Yt.get(O).__webglFramebuffer:null;Rt.bindFramebuffer(j.FRAMEBUFFER,Te);const we=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await RE(j,we,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Kt),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Mt),j.deleteBuffer(Kt),j.deleteSync(we),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,K=null,rt=0){C.isTexture!==!0&&(Kr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,C=arguments[1]);const ot=Math.pow(2,-rt),Q=Math.floor(C.image.width*ot),Mt=Math.floor(C.image.height*ot),Nt=K!==null?K.x:0,Ut=K!==null?K.y:0;B.setTexture2D(C,0),j.copyTexSubImage2D(j.TEXTURE_2D,rt,0,0,Nt,Ut,Q,Mt),Rt.unbindTexture()};const ps=j.createFramebuffer(),Cu=j.createFramebuffer();this.copyTextureToTexture=function(C,K,rt=null,ot=null,Q=0,Mt=null){C.isTexture!==!0&&(Kr("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,C=arguments[1],K=arguments[2],Mt=arguments[3]||0,rt=null),Mt===null&&(Q!==0?(Kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=Q,Q=0):Mt=0);let Nt,Ut,wt,qt,$t,Kt,Te,we,$e;const He=C.isCompressedTexture?C.mipmaps[Mt]:C.image;if(rt!==null)Nt=rt.max.x-rt.min.x,Ut=rt.max.y-rt.min.y,wt=rt.isBox3?rt.max.z-rt.min.z:1,qt=rt.min.x,$t=rt.min.y,Kt=rt.isBox3?rt.min.z:0;else{const rn=Math.pow(2,-Q);Nt=Math.floor(He.width*rn),Ut=Math.floor(He.height*rn),C.isDataArrayTexture?wt=He.depth:C.isData3DTexture?wt=Math.floor(He.depth*rn):wt=1,qt=0,$t=0,Kt=0}ot!==null?(Te=ot.x,we=ot.y,$e=ot.z):(Te=0,we=0,$e=0);const pe=re.convert(K.format),Zt=re.convert(K.type);let Ze;K.isData3DTexture?(B.setTexture3D(K,0),Ze=j.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(B.setTexture2DArray(K,0),Ze=j.TEXTURE_2D_ARRAY):(B.setTexture2D(K,0),Ze=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,K.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,K.unpackAlignment);const me=j.getParameter(j.UNPACK_ROW_LENGTH),En=j.getParameter(j.UNPACK_IMAGE_HEIGHT),Kn=j.getParameter(j.UNPACK_SKIP_PIXELS),De=j.getParameter(j.UNPACK_SKIP_ROWS),Ra=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,He.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,He.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,qt),j.pixelStorei(j.UNPACK_SKIP_ROWS,$t),j.pixelStorei(j.UNPACK_SKIP_IMAGES,Kt);const Xe=C.isDataArrayTexture||C.isData3DTexture,zn=K.isDataArrayTexture||K.isData3DTexture;if(C.isDepthTexture){const rn=Yt.get(C),en=Yt.get(K),Nn=Yt.get(rn.__renderTarget),Ks=Yt.get(en.__renderTarget);Rt.bindFramebuffer(j.READ_FRAMEBUFFER,Nn.__webglFramebuffer),Rt.bindFramebuffer(j.DRAW_FRAMEBUFFER,Ks.__webglFramebuffer);for(let Pi=0;Pi<wt;Pi++)Xe&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Yt.get(C).__webglTexture,Q,Kt+Pi),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Yt.get(K).__webglTexture,Mt,$e+Pi)),j.blitFramebuffer(qt,$t,Nt,Ut,Te,we,Nt,Ut,j.DEPTH_BUFFER_BIT,j.NEAREST);Rt.bindFramebuffer(j.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(Q!==0||C.isRenderTargetTexture||Yt.has(C)){const rn=Yt.get(C),en=Yt.get(K);Rt.bindFramebuffer(j.READ_FRAMEBUFFER,ps),Rt.bindFramebuffer(j.DRAW_FRAMEBUFFER,Cu);for(let Nn=0;Nn<wt;Nn++)Xe?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,rn.__webglTexture,Q,Kt+Nn):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,rn.__webglTexture,Q),zn?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,en.__webglTexture,Mt,$e+Nn):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,en.__webglTexture,Mt),Q!==0?j.blitFramebuffer(qt,$t,Nt,Ut,Te,we,Nt,Ut,j.COLOR_BUFFER_BIT,j.NEAREST):zn?j.copyTexSubImage3D(Ze,Mt,Te,we,$e+Nn,qt,$t,Nt,Ut):j.copyTexSubImage2D(Ze,Mt,Te,we,qt,$t,Nt,Ut);Rt.bindFramebuffer(j.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else zn?C.isDataTexture||C.isData3DTexture?j.texSubImage3D(Ze,Mt,Te,we,$e,Nt,Ut,wt,pe,Zt,He.data):K.isCompressedArrayTexture?j.compressedTexSubImage3D(Ze,Mt,Te,we,$e,Nt,Ut,wt,pe,He.data):j.texSubImage3D(Ze,Mt,Te,we,$e,Nt,Ut,wt,pe,Zt,He):C.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Mt,Te,we,Nt,Ut,pe,Zt,He.data):C.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Mt,Te,we,He.width,He.height,pe,He.data):j.texSubImage2D(j.TEXTURE_2D,Mt,Te,we,Nt,Ut,pe,Zt,He);j.pixelStorei(j.UNPACK_ROW_LENGTH,me),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,En),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Kn),j.pixelStorei(j.UNPACK_SKIP_ROWS,De),j.pixelStorei(j.UNPACK_SKIP_IMAGES,Ra),Mt===0&&K.generateMipmaps&&j.generateMipmap(Ze),Rt.unbindTexture()},this.copyTextureToTexture3D=function(C,K,rt=null,ot=null,Q=0){return C.isTexture!==!0&&(Kr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,ot=arguments[1]||null,C=arguments[2],K=arguments[3],Q=arguments[4]||0),Kr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,K,rt,ot,Q)},this.initRenderTarget=function(C){Yt.get(C).__webglFramebuffer===void 0&&B.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?B.setTextureCube(C,0):C.isData3DTexture?B.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?B.setTexture2DArray(C,0):B.setTexture2D(C,0),Rt.unbindTexture()},this.resetState=function(){H=0,I=0,O=null,Rt.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ea}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const a=this.getContext();a.drawingBufferColorspace=Ue._getDrawingBufferColorSpace(e),a.unpackColorSpace=Ue._getUnpackColorSpace()}}/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W2=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Xx=(...o)=>o.filter((e,a,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===a).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Z2={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K2=Ce.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:a=2,absoluteStrokeWidth:r,className:c="",children:f,iconNode:d,...h},p)=>Ce.createElement("svg",{ref:p,...Z2,width:e,height:e,stroke:o,strokeWidth:r?Number(a)*24/Number(e):a,className:Xx("lucide",c),...h},[...d.map(([_,v])=>Ce.createElement(_,v)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mn=(o,e)=>{const a=Ce.forwardRef(({className:r,...c},f)=>Ce.createElement(K2,{ref:f,iconNode:e,className:Xx(`lucide-${W2(o)}`,r),...c}));return a.displayName=`${o}`,a};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fu=Mn("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q2=Mn("BriefcaseBusiness",[["path",{d:"M12 12h.01",key:"1mp3jc"}],["path",{d:"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2",key:"1ksdt3"}],["path",{d:"M22 13a18.15 18.15 0 0 1-20 0",key:"12hx5q"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rx=Mn("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ox=Mn("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J2=Mn("CircleDollarSign",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8",key:"1h4pet"}],["path",{d:"M12 18V6",key:"zqpxq5"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $2=Mn("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tR=Mn("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eR=Mn("Grid2x2",[["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M3 12h18",key:"1i2n21"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kx=Mn("Inbox",[["polyline",{points:"22 12 16 12 14 15 10 15 8 12 2 12",key:"o97t9d"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nR=Mn("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iR=Mn("MessageCircle",[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hp=Mn("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aR=Mn("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lx=Mn("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sR=Mn("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rR=Mn("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pl=Mn("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qx=Mn("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),ks=["Новая заявка","Бриф и созвон","Оценка / КП","В работе","Завершено"],Ap=["Промышленный 3D","Веб-продукты","Брендинг","Моушн"],os=o=>new Intl.NumberFormat("ru-RU").format(o)+" ₽",Gp=()=>new Date().toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}),cx=[{id:"K-2401",name:"Анна Орлова",company:"NORD Devices",contact:"anna@example.com",direction:"Промышленный 3D",budget:68e4,description:"Серия CGI-рендеров корпуса и интерактивный конфигуратор.",deadline:"20.01.2027",stage:"Новая заявка",priority:"Высокий",owner:"Маша",tags:["hardware","3D"],createdAt:"12.12.2026, 10:24",notes:[]},{id:"K-2398",name:"Илья Петров",company:"Forma Lab",contact:"ilya@example.com",direction:"Брендинг",budget:42e4,description:"Обновить айдентику архитектурного бюро и гайдлайн.",deadline:"05.02.2027",stage:"Бриф и созвон",priority:"Средний",owner:"Даша",tags:["brand"],createdAt:"10.12.2026, 16:10",notes:[{text:"Отправили вопросы к брифу.",at:"11.12, 09:40"}]},{id:"K-2395",name:"Максим Власов",company:"Sfera Cloud",contact:"max@example.com",direction:"Веб-продукты",budget:12e5,description:"Дизайн-система и фронтенд личного кабинета B2B.",deadline:"01.03.2027",stage:"Оценка / КП",priority:"Высокий",owner:"Игорь",tags:["SaaS","frontend"],createdAt:"09.12.2026, 13:50",notes:[]},{id:"K-2389",name:"Олег Румянцев",company:"Kite Motion",contact:"oleg@example.com",direction:"Моушн",budget:35e4,description:"Пакет 3D-роликов для запуска новой линейки.",deadline:"15.01.2027",stage:"В работе",priority:"Средний",owner:"Маша",tags:["motion"],createdAt:"05.12.2026, 11:06",notes:[{text:"Согласовали раскадровку.",at:"08.12, 18:20"}]},{id:"K-2380",name:"Елена Ким",company:"Avia Systems",contact:"elena@example.com",direction:"Промышленный 3D",budget:89e4,description:"Визуализация кабины и презентационный сайт.",deadline:"10.12.2026",stage:"Завершено",priority:"Высокий",owner:"Даша",tags:["aviation"],createdAt:"21.11.2026, 14:42",notes:[]},{id:"K-2377",name:"Сергей Дронов",company:"Nexus",contact:"sergey@example.com",direction:"Веб-продукты",budget:56e4,description:"Промо-страница для технологического продукта.",deadline:"22.12.2026",stage:"Оценка / КП",priority:"Низкий",owner:"Игорь",tags:["launch"],createdAt:"19.11.2026, 17:04",notes:[]},{id:"K-2369",name:"Мария Лебедева",company:"Atelier 22",contact:"maria@example.com",direction:"Брендинг",budget:27e4,description:"Логотип, упаковка и набор шаблонов соцсетей.",deadline:"18.12.2026",stage:"Бриф и созвон",priority:"Средний",owner:"Маша",tags:["packaging"],createdAt:"13.11.2026, 12:30",notes:[]}];function oR({mode:o,impulse:e}){const a=Ce.useRef(null),r=Ce.useRef({x:0,y:0});return Ce.useEffect(()=>{if(!a.current)return;const c=a.current,f=new JE,d=new li(35,c.clientWidth/Math.max(c.clientHeight,1),.1,100);d.position.set(0,-.35,7.6);const h=new Y2({antialias:!0,alpha:!0});h.setPixelRatio(Math.min(window.devicePixelRatio,2)),h.setSize(c.clientWidth,c.clientHeight),h.outputColorSpace=oi,c.appendChild(h.domElement);const p=new dl;f.add(p),f.add(new l1(10214655,1.5));const _=new Lv(3718648,25,12);_.position.set(3,2,4),f.add(_);const v=new Lv(16096779,14,10);v.position.set(-3,-2,2),f.add(v);const g=new wv({color:9166079,metalness:.55,roughness:.18,transmission:.12,thickness:.5,clearcoat:1}),y=new wv({color:15903035,metalness:.15,roughness:.2,transmission:.5,transparent:!0,opacity:.72});let M;o===1?M=new uo(2.3,2.3,2.3,4,4,4):o===2?M=new Pp(1.7,2):M=new Bp(1.7,3);const A=new yi(M,g);p.add(A);const N=new yi(M.clone(),new Su({color:3718648,wireframe:!0,transparent:!0,opacity:.35}));N.scale.setScalar(1.13),p.add(N);const S=new yi(new Ip(2.15,.012,8,96),new Su({color:16096779,transparent:!0,opacity:.75}));S.rotation.x=.8,p.add(S);const x=180,P=new Float32Array(x*3);for(let T=0;T<x;T++){const L=Math.random()*Math.PI*2,nt=2.4+Math.random()*1.15;P[T*3]=Math.cos(L)*nt,P[T*3+1]=(Math.random()-.5)*3.8,P[T*3+2]=Math.sin(L)*nt}const z=new e1(new zi,new Bx({color:10214655,size:.025,transparent:!0,opacity:.7}));z.geometry.setAttribute("position",new Oi(P,3)),f.add(z);const w=()=>{c.clientWidth&&(d.aspect=c.clientWidth/c.clientHeight,d.updateProjectionMatrix(),h.setSize(c.clientWidth,c.clientHeight))},V=new ResizeObserver(w);V.observe(c);const H=T=>{const L=c.getBoundingClientRect();r.current.x=((T.clientX-L.left)/L.width-.5)*2,r.current.y=((T.clientY-L.top)/L.height-.5)*2};c.addEventListener("mousemove",H);let I=0;const O=new u1,R=()=>{const T=O.getElapsedTime();p.rotation.y+=.003+r.current.x*.001,p.rotation.x+=(r.current.y*-.12-p.rotation.x)*.04,p.position.y=.32+Math.sin(T*.7)*.08,A.scale.setScalar(1+Math.sin(T*1.5)*.025*e),N.rotation.z-=.004,S.rotation.z+=.008,z.rotation.y+=.001,h.render(f,d),I=requestAnimationFrame(R)};return R(),()=>{cancelAnimationFrame(I),V.disconnect(),c.removeEventListener("mousemove",H),h.dispose(),M.dispose(),N.geometry.dispose(),g.dispose(),y.dispose(),z.geometry.dispose(),z.material.dispose(),c.removeChild(h.domElement)}},[o,e]),D.jsx("div",{ref:a,className:"absolute inset-0","aria-label":"Интерактивная WebGL-инсталляция"})}function lR({view:o,setView:e,newCount:a}){return D.jsxs("header",{className:"sticky top-0 z-30 border-b border-[#242B38]/80 bg-[#0A0C10]/90 backdrop-blur-xl",children:[D.jsxs("div",{className:"mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 lg:px-10",children:[D.jsxs("button",{onClick:()=>e("site"),className:"flex items-center gap-3 text-left",children:[D.jsx("img",{src:"./assets/kore_mark.svg",alt:"Kore Studio",className:"h-9 w-9 brightness-0 invert"}),D.jsxs("span",{className:"hidden font-display text-lg tracking-wide sm:inline",children:["KORE",D.jsx("span",{className:"text-[#38BDF8]",children:"/"}),"STUDIO"]})]}),D.jsxs("nav",{className:"hidden items-center gap-8 text-sm text-[#94A0B4] md:flex",children:[D.jsx("a",{href:o==="site"?"#work":"#",children:"Кейсы"}),D.jsx("a",{href:o==="site"?"#estimate":"#",children:"Оценка"}),D.jsx("a",{href:o==="site"?"#brief":"#",children:"Контакт"})]}),D.jsxs("div",{className:"flex items-center gap-2 whitespace-nowrap rounded-full border border-[#242B38] bg-[#12161E] p-1 text-xs sm:text-sm",children:[D.jsx("button",{onClick:()=>e("site"),className:`rounded-full px-2 py-2 transition sm:px-4 ${o==="site"?"bg-[#F4F6FA] text-[#0A0C10]":"text-[#94A0B4]"}`,children:"Сайт студии"}),D.jsxs("button",{onClick:()=>e("crm"),className:`relative flex items-center gap-2 rounded-full px-2 py-2 transition sm:px-4 ${o==="crm"?"bg-[#38BDF8] text-[#0A0C10]":"text-[#94A0B4]"}`,children:[D.jsx(kx,{size:15})," CRM ",a>0&&D.jsx("span",{className:"rounded-full bg-[#F59E0B] px-1.5 text-[10px] font-bold text-[#0A0C10]",children:a})]})]})]}),D.jsxs("div",{className:"border-t border-[#242B38] bg-[#101923] px-3 py-1.5 text-center text-xs text-[#b8dff5]",children:["Демо · Все данные вымышлены",D.jsx("span",{className:"hidden sm:inline",children:" · Заявки остаются в вашем браузере"})]})]})}const Di=({children:o,className:e="",...a})=>D.jsx("button",{...a,className:`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition active:scale-[.98] ${e}`,children:o});function cR({onCreateLead:o,onOpenCRM:e}){const[a,r]=Ce.useState(0),[c,f]=Ce.useState(1),[d,h]=Ce.useState("Все"),[p,_]=Ce.useState(null),[v,g]=Ce.useState(0),[y,M]=Ce.useState(["3D-графика"]),[A,N]=Ce.useState("Стандарт"),[S,x]=Ce.useState(!1),[P,z]=Ce.useState(null),[w,V]=Ce.useState({name:"",company:"",contact:"",direction:"Веб-продукты",description:"",deadline:""}),H=[{title:"NOVA / аппаратный модуль",cat:"Промышленный 3D",image:"./assets/kore_3d_hero.jpg",result:"−34% времени до запуска",text:"Переосмыслили язык сложного продукта через модульную 3D-систему.",stack:"Blender · WebGL · Art direction"},{title:"PRISM / цифровая витрина",cat:"Веб-продукты",image:"./assets/vid_02_prism.jpg",result:"+62% глубины скролла",text:"Создали иммерсивный лендинг с калькулятором конфигураций.",stack:"React · Three.js · Motion"},{title:"ATELIER 22 / визуальная система",cat:"Брендинг",image:"./assets/vid_01_office.jpg",result:"3 канала → единый язык",text:"Айдентика, которая одинаково уверенно живёт в пространстве и экране.",stack:"Strategy · Identity · Guidelines"},{title:"KITE / launch film",cat:"Моушн",image:"./assets/vid_03_desk.jpg",result:"1.8M органических просмотров",text:"Серия коротких роликов для запуска технологичного продукта.",stack:"Cinema 4D · Compositing · Sound"},{title:"CORE / tactile interface",cat:"Промышленный 3D",image:"./assets/kore_3d_detail.jpg",result:"+41% понимания продукта",text:"Макро-исследование деталей превращено в интерактивный продуктовый рассказ.",stack:"CGI · UX · Frontend"},{title:"SFERA / B2B workspace",cat:"Веб-продукты",image:"./assets/kore_3d_hero.jpg",result:"−22% ошибок в сценарии",text:"Дизайн-система и интерфейс для команды, которая работает с данными.",stack:"Figma · React · Design system"}],I=Ce.useMemo(()=>{const L=[18e4,48e4,32e4,62e4][v],nt=y.reduce((ht,q)=>ht+({"3D-графика":14e4,"Дизайн-система":11e4,"Фронтенд-разработка":24e4,"Срочный запуск":1e5}[q]??0),0),lt=A==="Срочно"?1.25:A==="Гибко"?.9:1,_t=Math.round((L+nt)*lt/1e4)*1e4;return{min:_t,max:Math.round(_t*1.32/1e4)*1e4,weeks:A==="Срочно"?3:v===1?8:5}},[v,y,A]),O=L=>M(nt=>nt.includes(L)?nt.filter(lt=>lt!==L):[...nt,L]),R=L=>{if(L.preventDefault(),!w.name||!w.contact||!w.description)return;const nt=`K-${Math.floor(1e3+Math.random()*8999)}`;o({...w,budget:I.min,stage:"Новая заявка",priority:"Средний",tags:["с сайта"],id:nt}),z(nt),x(!1),V({...w,name:"",contact:"",description:""})},T=d==="Все"?H:H.filter(L=>L.cat===d);return D.jsxs("main",{children:[D.jsx("section",{className:"relative isolate overflow-hidden border-b border-[#242B38]",children:D.jsxs("div",{className:"mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-20 lg:grid-cols-[1.1fr_.9fr] lg:px-10 lg:py-28",children:[D.jsxs("div",{className:"relative z-10",children:[D.jsxs("div",{className:"mb-8 flex items-center gap-3 text-xs uppercase tracking-[.22em] text-[#38BDF8]",children:[D.jsx("span",{className:"h-px w-10 bg-[#38BDF8]"}),"Independent design bureau · 2026"]}),D.jsxs("h1",{className:"max-w-3xl font-display text-[clamp(2.4rem,11vw,3rem)] font-semibold leading-[.98] tracking-[-.05em] md:text-7xl",children:["Проектируем ",D.jsx("span",{className:"text-[#38BDF8]",children:"системы,"}),D.jsx("br",{}),"которые двигают бизнес."]}),D.jsx("p",{className:"mt-7 max-w-xl text-lg leading-relaxed text-[#94A0B4]",children:"Промышленный 3D, цифровые продукты и визуальные языки для команд, которым мало «просто красиво»."}),D.jsxs("div",{className:"mt-10 flex flex-wrap gap-3",children:[D.jsxs(Di,{onClick:()=>{var L;return(L=document.getElementById("estimate"))==null?void 0:L.scrollIntoView({behavior:"smooth"})},className:"bg-[#F4F6FA] text-[#0A0C10]",children:["Рассчитать проект ",D.jsx(fu,{size:16})]}),D.jsx(Di,{onClick:()=>x(!0),className:"border border-[#384151] text-[#F4F6FA]",children:"Обсудить задачу"})]}),D.jsxs("div",{className:"mt-10 flex gap-4 text-sm sm:mt-14 sm:gap-10",children:[D.jsxs("div",{children:[D.jsx("div",{className:"font-display text-2xl",children:"48"}),D.jsx("div",{className:"mt-1 text-[#94A0B4]",children:"запущенных систем"})]}),D.jsxs("div",{children:[D.jsx("div",{className:"font-display text-2xl",children:"12"}),D.jsx("div",{className:"mt-1 text-[#94A0B4]",children:"рынков"})]}),D.jsxs("div",{children:[D.jsxs("div",{className:"font-display text-2xl",children:["4.9",D.jsx("span",{className:"text-[#F59E0B]",children:"★"})]}),D.jsx("div",{className:"mt-1 text-[#94A0B4]",children:"средняя оценка"})]})]})]}),D.jsxs("div",{className:"relative h-[470px] overflow-hidden rounded-3xl border border-[#242B38] bg-[#0D121A] glow",children:[D.jsx(oR,{mode:a,impulse:c}),D.jsxs("div",{className:"absolute left-5 top-5 rounded-full border border-[#242B38]/80 bg-[#0A0C10]/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[.2em] text-[#94A0B4] backdrop-blur-md",children:["WebGL / study ",String(a+1).padStart(2,"0")]}),D.jsxs("div",{className:"absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3 rounded-2xl border border-[#242B38]/90 bg-[#0A0C10]/80 p-3.5 backdrop-blur-md",children:[D.jsxs("div",{children:[D.jsx("div",{className:"mb-2 text-xs text-[#94A0B4]",children:"Режим инсталляции"}),D.jsx("div",{className:"flex flex-wrap gap-1.5",children:["Оптическое ядро","Вычислительный куб","Акустическая призма"].map((L,nt)=>D.jsx("button",{onClick:()=>r(nt),className:`rounded-lg border px-2.5 py-1.5 text-[11px] transition ${a===nt?"border-[#38BDF8] bg-[#38BDF8]/15 text-[#38BDF8]":"border-[#384151] text-[#94A0B4] hover:border-[#64748B]"}`,children:L},L))})]}),D.jsxs("label",{className:"w-36 text-xs text-[#94A0B4]",children:["Импульс ",D.jsx("input",{type:"range",min:".2",max:"2",step:".1",value:c,onChange:L=>f(Number(L.target.value)),className:"mt-2 w-full accent-[#38BDF8]"})]})]})]})]})}),D.jsxs("section",{id:"work",className:"mx-auto max-w-[1440px] px-5 py-20 lg:px-10",children:[D.jsxs("div",{className:"flex flex-wrap items-end justify-between gap-6",children:[D.jsxs("div",{children:[D.jsx("div",{className:"font-mono text-xs text-[#38BDF8]",children:"01 / SELECTED WORK"}),D.jsx("h2",{className:"mt-3 font-display text-4xl tracking-[-.04em] md:text-5xl",children:"Работа говорит громче."})]}),D.jsx("div",{className:"flex flex-wrap gap-2",children:["Все",...Ap].map(L=>D.jsx("button",{onClick:()=>h(L),className:`rounded-full border px-3 py-1.5 text-xs ${d===L?"border-[#38BDF8] bg-[#38BDF8]/10 text-[#38BDF8]":"border-[#384151] text-[#94A0B4]"}`,children:L},L))})]}),D.jsx("div",{className:"mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3",children:T.map((L,nt)=>D.jsxs("button",{onClick:()=>_(H.indexOf(L)),className:"group overflow-hidden rounded-2xl border border-[#242B38] bg-[#12161E] text-left",children:[D.jsxs("div",{className:"relative aspect-[1.25] overflow-hidden",children:[D.jsx("img",{src:L.image,className:"h-full w-full object-cover transition duration-700 group-hover:scale-105"}),D.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-[#0A0C10] via-transparent to-transparent opacity-70"}),D.jsxs("span",{className:"absolute left-4 top-4 rounded-full border border-white/20 bg-[#0A0C10]/60 px-2.5 py-1 text-[10px] uppercase tracking-wider text-white/80",children:[String(nt+1).padStart(2,"0")," · ",L.cat]})]}),D.jsxs("div",{className:"p-5",children:[D.jsxs("div",{className:"flex items-start justify-between gap-3",children:[D.jsx("h3",{className:"font-display text-lg",children:L.title}),D.jsx(fu,{size:17,className:"mt-1 text-[#38BDF8] transition group-hover:translate-x-1"})]}),D.jsx("p",{className:"mt-2 text-sm text-[#94A0B4]",children:L.text}),D.jsx("div",{className:"mt-4 font-mono text-xs text-[#F59E0B]",children:L.result})]})]},L.title))})]}),D.jsx("section",{id:"estimate",className:"border-y border-[#242B38] bg-[#0D121A]",children:D.jsxs("div",{className:"mx-auto grid max-w-[1440px] gap-12 px-5 py-20 lg:grid-cols-[1fr_1.2fr] lg:px-10",children:[D.jsxs("div",{children:[D.jsx("div",{className:"font-mono text-xs text-[#38BDF8]",children:"02 / ESTIMATE"}),D.jsx("h2",{className:"mt-3 font-display text-4xl tracking-[-.04em] md:text-5xl",children:"Соберём рамку проекта за минуту."}),D.jsx("p",{className:"mt-5 max-w-md leading-relaxed text-[#94A0B4]",children:"Это не финальная смета, а честная точка старта для разговора. После заявки ответим в течение рабочего дня."}),D.jsxs("div",{className:"mt-10 flex items-center gap-3 text-sm text-[#94A0B4]",children:[D.jsx(qx,{size:16,className:"text-[#F59E0B]"}),"Результат можно сразу передать в бриф"]})]}),D.jsxs("div",{className:"rounded-2xl border border-[#242B38] bg-[#12161E] p-5 md:p-8",children:[D.jsx("label",{className:"text-xs text-[#94A0B4]",children:"Тип проекта"}),D.jsx("div",{className:"mt-3 grid gap-2 sm:grid-cols-2",children:["Лендинг / промо","Веб-приложение / SaaS","3D-визуализация и промо","Полный брендинг и дизайн-система"].map((L,nt)=>D.jsx("button",{onClick:()=>g(nt),className:`rounded-xl border px-4 py-3 text-left text-sm ${v===nt?"border-[#38BDF8] bg-[#38BDF8]/10 text-[#F4F6FA]":"border-[#242B38] text-[#94A0B4]"}`,children:L},L))}),D.jsx("label",{className:"mt-6 block text-xs text-[#94A0B4]",children:"Опции"}),D.jsx("div",{className:"mt-3 flex flex-wrap gap-2",children:["3D-графика","Дизайн-система","Фронтенд-разработка","Срочный запуск"].map(L=>D.jsxs("button",{onClick:()=>O(L),className:`rounded-full border px-3 py-2 text-xs ${y.includes(L)?"border-[#F59E0B] bg-[#F59E0B]/10 text-[#F59E0B]":"border-[#384151] text-[#94A0B4]"}`,children:[y.includes(L)&&D.jsx(rx,{size:12,className:"mr-1 inline"}),L]},L))}),D.jsx("label",{className:"mt-6 block text-xs text-[#94A0B4]",children:"Срочность"}),D.jsx("div",{className:"mt-3 flex gap-2",children:["Гибко","Стандарт","Срочно"].map(L=>D.jsx("button",{onClick:()=>N(L),className:`rounded-lg border px-3 py-2 text-xs ${A===L?"border-[#38BDF8] text-[#38BDF8]":"border-[#384151] text-[#94A0B4]"}`,children:L},L))}),D.jsxs("div",{className:"mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-[#242B38] pt-6",children:[D.jsxs("div",{children:[D.jsx("div",{className:"text-xs text-[#94A0B4]",children:"Ориентир бюджета"}),D.jsxs("div",{className:"mt-1 font-display text-3xl",children:[os(I.min)," ",D.jsxs("span",{className:"text-base text-[#94A0B4]",children:["— ",os(I.max)]})]})]}),D.jsxs("div",{className:"text-right",children:[D.jsx("div",{className:"text-xs text-[#94A0B4]",children:"Срок"}),D.jsxs("div",{className:"mt-1 font-mono text-lg text-[#F59E0B]",children:[I.weeks," недель"]})]})]}),D.jsxs(Di,{onClick:()=>x(!0),className:"mt-6 w-full bg-[#38BDF8] text-[#0A0C10]",children:["Передать расчёт в бриф ",D.jsx(fu,{size:16})]})]})]})}),D.jsx("section",{id:"brief",className:"mx-auto max-w-[1440px] px-5 py-20 lg:px-10",children:D.jsxs("div",{className:"grid gap-10 lg:grid-cols-[.8fr_1.2fr]",children:[D.jsxs("div",{children:[D.jsx("div",{className:"font-mono text-xs text-[#38BDF8]",children:"03 / CONTACT"}),D.jsx("h2",{className:"mt-3 font-display text-4xl tracking-[-.04em]",children:"Давайте сделаем следующий сильный ход."}),D.jsx("p",{className:"mt-5 leading-relaxed text-[#94A0B4]",children:"Заполните бриф вымышленными данными. Заявка появится в локальной CRM только в этом браузере."}),D.jsxs("div",{className:"mt-8 space-y-3 text-sm text-[#94A0B4]",children:[D.jsxs("div",{className:"flex items-center gap-3",children:[D.jsx(iR,{size:16,className:"text-[#38BDF8]"}),"brief@example.com"]}),D.jsxs("div",{className:"flex items-center gap-3",children:[D.jsx(nR,{size:16,className:"text-[#38BDF8]"}),"hello@example.com"]})]})]}),D.jsxs("form",{onSubmit:R,className:"grid gap-4 rounded-2xl border border-[#242B38] bg-[#12161E] p-5 md:grid-cols-2 md:p-8",children:[D.jsx("input",{required:!0,placeholder:"Ваше имя *",value:w.name,onChange:L=>V({...w,name:L.target.value}),className:"field"}),D.jsx("input",{placeholder:"Компания",value:w.company,onChange:L=>V({...w,company:L.target.value}),className:"field"}),D.jsx("input",{required:!0,placeholder:"Telegram или email *",value:w.contact,onChange:L=>V({...w,contact:L.target.value}),className:"field"}),D.jsx("select",{value:w.direction,onChange:L=>V({...w,direction:L.target.value}),className:"field",children:Ap.map(L=>D.jsx("option",{children:L},L))}),D.jsx("input",{placeholder:"Желаемый дедлайн",value:w.deadline,onChange:L=>V({...w,deadline:L.target.value}),className:"field"}),D.jsxs("div",{className:"rounded-xl border border-[#242B38] bg-[#0D121A] px-4 py-3 text-sm text-[#94A0B4]",children:["Оценка: ",D.jsx("b",{className:"text-[#F4F6FA]",children:os(I.min)})]}),D.jsx("textarea",{required:!0,placeholder:"Что нужно сделать? *",rows:4,value:w.description,onChange:L=>V({...w,description:L.target.value}),className:"field md:col-span-2"}),D.jsxs(Di,{type:"submit",className:"bg-[#F4F6FA] text-[#0A0C10] md:col-span-2",children:[D.jsx(lx,{size:16}),"Отправить бриф"]})]})]})}),p!==null&&D.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-[#050609]/80 p-4 backdrop-blur-sm",onClick:()=>_(null),children:D.jsxs("div",{className:"max-h-[90vh] w-full max-w-2xl overflow-auto rounded-2xl border border-[#384151] bg-[#12161E]",onClick:L=>L.stopPropagation(),children:[D.jsxs("div",{className:"relative aspect-video",children:[D.jsx("img",{src:H[p].image,className:"h-full w-full object-cover"}),D.jsx("button",{onClick:()=>_(null),className:"absolute right-4 top-4 rounded-full bg-[#0A0C10]/80 p-2",children:D.jsx(pl,{size:18})})]}),D.jsxs("div",{className:"p-6",children:[D.jsx("div",{className:"font-mono text-xs text-[#38BDF8]",children:H[p].cat}),D.jsx("h3",{className:"mt-2 font-display text-3xl",children:H[p].title}),D.jsx("p",{className:"mt-4 leading-relaxed text-[#94A0B4]",children:H[p].text}),D.jsxs("div",{className:"mt-6 grid gap-3 sm:grid-cols-2",children:[D.jsxs("div",{className:"rounded-xl bg-[#0D121A] p-4",children:[D.jsx("div",{className:"text-xs text-[#94A0B4]",children:"Результат"}),D.jsx("div",{className:"mt-1 font-mono text-[#F59E0B]",children:H[p].result})]}),D.jsxs("div",{className:"rounded-xl bg-[#0D121A] p-4",children:[D.jsx("div",{className:"text-xs text-[#94A0B4]",children:"Стек"}),D.jsx("div",{className:"mt-1 text-sm",children:H[p].stack})]})]}),D.jsxs(Di,{onClick:()=>{x(!0),_(null),V({...w,description:`Хочу похожий проект на кейс «${H[p].title}».`})},className:"mt-6 bg-[#38BDF8] text-[#0A0C10]",children:["Хочу похожий проект ",D.jsx(fu,{size:16})]})]})]})}),S&&D.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-[#050609]/80 p-4 backdrop-blur-sm",children:D.jsxs("div",{className:"w-full max-w-lg rounded-2xl border border-[#384151] bg-[#12161E] p-6",children:[D.jsxs("div",{className:"flex items-center justify-between",children:[D.jsx("h3",{className:"font-display text-2xl",children:"Передать расчёт в бриф"}),D.jsx("button",{onClick:()=>x(!1),children:D.jsx(pl,{size:18})})]}),D.jsxs("p",{className:"mt-2 text-sm text-[#94A0B4]",children:["Предварительно: ",os(I.min)," · ",I.weeks," недель"]}),D.jsxs("div",{className:"mt-5 grid gap-3",children:[D.jsx("input",{required:!0,placeholder:"Имя *",value:w.name,onChange:L=>V({...w,name:L.target.value}),className:"field"}),D.jsx("input",{required:!0,placeholder:"Telegram или email *",value:w.contact,onChange:L=>V({...w,contact:L.target.value}),className:"field"}),D.jsx("textarea",{required:!0,rows:4,placeholder:"Коротко о задаче *",value:w.description,onChange:L=>V({...w,description:L.target.value}),className:"field"}),D.jsxs(Di,{onClick:R,className:"bg-[#38BDF8] text-[#0A0C10]",children:["Создать заявку ",D.jsx(lx,{size:16})]})]})]})}),P&&D.jsx("div",{className:"fixed bottom-5 right-5 z-50 w-[min(380px,calc(100vw-40px))] rounded-2xl border border-[#38BDF8]/50 bg-[#12161E] p-5 shadow-2xl",children:D.jsxs("div",{className:"flex gap-3",children:[D.jsx("div",{className:"rounded-full bg-[#38BDF8]/15 p-2 text-[#38BDF8]",children:D.jsx(rx,{size:18})}),D.jsxs("div",{children:[D.jsxs("div",{className:"font-semibold",children:["Заявка ",P," принята"]}),D.jsx("p",{className:"mt-1 text-sm text-[#94A0B4]",children:"Она уже появилась в локальной CRM."}),D.jsx("button",{onClick:()=>{z(null),e()},className:"mt-3 text-sm font-semibold text-[#38BDF8]",children:"Открыть заявку в CRM →"})]}),D.jsx("button",{onClick:()=>z(null),className:"ml-auto self-start text-[#94A0B4]",children:D.jsx(pl,{size:15})})]})})]})}function uR({leads:o,setLeads:e}){const[a,r]=Ce.useState(null),[c,f]=Ce.useState("kanban"),[d,h]=Ce.useState(""),[p,_]=Ce.useState("Все"),[v,g]=Ce.useState("Все"),[y,M]=Ce.useState(null),[A,N]=Ce.useState(!1),x=o.filter(O=>O.stage!=="Завершено").reduce((O,R)=>O+R.budget,0),P=o.filter(O=>O.stage==="Завершено").length,z=o.length?Math.round(o.reduce((O,R)=>O+R.budget,0)/o.length):0,w=(O,R)=>e(T=>T.map(L=>L.id===O?{...L,...R}:L)),V=(O,R)=>w(O,{stage:R}),H=o.filter(O=>(p==="Все"||O.stage===p)&&(v==="Все"||O.priority===v)&&`${O.name} ${O.company} ${O.id}`.toLowerCase().includes(d.toLowerCase())),I=()=>{const O=`ID;Имя;Компания;Направление;Этап;Приоритет;Бюджет;Дедлайн
`,R=o.map(L=>[L.id,L.name,L.company,L.direction,L.stage,L.priority,L.budget,L.deadline].map(nt=>`"${String(nt).replaceAll('"','""')}"`).join(";")).join(`
`),T=document.createElement("a");T.href=URL.createObjectURL(new Blob(["\uFEFF"+O+R],{type:"text/csv;charset=utf-8"})),T.download="kore-studio-crm.csv",T.click(),URL.revokeObjectURL(T.href)};return D.jsxs("main",{className:"mx-auto max-w-[1440px] px-5 py-8 lg:px-10",children:[D.jsxs("div",{className:"flex flex-wrap items-start justify-between gap-5",children:[D.jsxs("div",{children:[D.jsx("div",{className:"font-mono text-xs text-[#38BDF8]",children:"KORE / CRM"}),D.jsx("h1",{className:"mt-2 font-display text-4xl tracking-[-.04em]",children:"Воронка проектов"}),D.jsx("p",{className:"mt-2 text-sm text-[#94A0B4]",children:"Заявки с сайта синхронизированы локально в браузере."})]}),D.jsxs("div",{className:"flex gap-2",children:[D.jsxs(Di,{onClick:()=>N(!0),className:"bg-[#38BDF8] text-[#0A0C10]",children:[D.jsx(Hp,{size:16}),"Новый лид"]}),D.jsxs(Di,{onClick:I,className:"border border-[#384151] text-[#F4F6FA]",children:[D.jsx($2,{size:16}),"CSV"]})]})]}),D.jsx("div",{className:"mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5",children:[["Всего лидов",o.length,kx],["Активная воронка",os(x),J2],["Конверсия в работу",`${o.length?Math.round(P/o.length*100):0}%`,qx],["Средний чек",os(z),Q2],["Новые",o.filter(O=>O.stage==="Новая заявка").length,sR]].map(([O,R,T])=>D.jsxs("div",{className:"rounded-2xl border border-[#242B38] bg-[#12161E] p-4",children:[D.jsxs("div",{className:"flex items-center justify-between text-xs text-[#94A0B4]",children:[D.jsx("span",{children:String(O)}),typeof T!="string"&&Ce.createElement(T,{size:15,className:"text-[#38BDF8]"})]}),D.jsx("div",{className:"mt-3 font-display text-2xl",children:String(R)})]},String(O)))}),D.jsxs("div",{className:"mt-8 flex flex-wrap items-center justify-between gap-3",children:[D.jsxs("div",{className:"flex gap-1 rounded-xl border border-[#242B38] bg-[#12161E] p-1",children:[D.jsxs("button",{onClick:()=>f("kanban"),className:`rounded-lg px-3 py-2 text-sm ${c==="kanban"?"bg-[#F4F6FA] text-[#0A0C10]":"text-[#94A0B4]"}`,children:[D.jsx(eR,{size:15,className:"mr-2 inline"}),"Канбан"]}),D.jsxs("button",{onClick:()=>f("table"),className:`rounded-lg px-3 py-2 text-sm ${c==="table"?"bg-[#F4F6FA] text-[#0A0C10]":"text-[#94A0B4]"}`,children:[D.jsx(tR,{size:15,className:"mr-2 inline"}),"Таблица"]})]}),D.jsxs("div",{className:"flex flex-wrap gap-2",children:[D.jsxs("div",{className:"flex items-center gap-2 rounded-lg border border-[#242B38] bg-[#12161E] px-3",children:[D.jsx(aR,{size:14,className:"text-[#94A0B4]"}),D.jsx("input",{value:d,onChange:O=>h(O.target.value),placeholder:"Поиск...",className:"w-28 bg-transparent py-2 text-sm outline-none md:w-44"})]}),D.jsxs("select",{value:p,onChange:O=>_(O.target.value),className:"select",children:[D.jsx("option",{children:"Все"}),ks.map(O=>D.jsx("option",{children:O},O))]}),D.jsxs("select",{value:v,onChange:O=>g(O.target.value),className:"select",children:[D.jsx("option",{children:"Все"}),["Высокий","Средний","Низкий"].map(O=>D.jsx("option",{children:O},O))]})]})]}),c==="kanban"?D.jsx("div",{className:"mt-5 grid gap-3 overflow-x-auto pb-3 xl:grid-cols-5",children:ks.map(O=>D.jsxs("div",{onDragOver:R=>R.preventDefault(),onDrop:()=>{y&&V(y,O),M(null)},className:"min-h-[480px] min-w-[250px] rounded-2xl border border-[#242B38] bg-[#0D121A] p-3",children:[D.jsxs("div",{className:"mb-3 flex items-center justify-between",children:[D.jsx("div",{className:"text-sm font-semibold",children:O}),D.jsx("span",{className:"rounded-full bg-[#242B38] px-2 py-0.5 font-mono text-[10px] text-[#94A0B4]",children:H.filter(R=>R.stage===O).length})]}),D.jsx("div",{className:"space-y-2",children:H.filter(R=>R.stage===O).map(R=>D.jsxs("article",{draggable:!0,onDragStart:()=>M(R.id),onClick:()=>r(R),className:"cursor-grab rounded-xl border border-[#242B38] bg-[#171C26] p-3 transition hover:border-[#38BDF8]/60 active:cursor-grabbing",children:[D.jsxs("div",{className:"flex items-start justify-between gap-2",children:[D.jsx("span",{className:"font-mono text-[10px] text-[#38BDF8]",children:R.id}),D.jsx("span",{className:`h-2 w-2 rounded-full ${R.priority==="Высокий"?"bg-[#F59E0B]":R.priority==="Средний"?"bg-[#38BDF8]":"bg-[#94A0B4]"}`})]}),D.jsx("div",{className:"mt-2 font-semibold",children:R.name}),D.jsxs("div",{className:"mt-1 text-xs text-[#94A0B4]",children:[R.company," · ",R.direction]}),D.jsxs("div",{className:"mt-3 flex items-center justify-between border-t border-[#242B38] pt-2",children:[D.jsx("span",{className:"font-mono text-xs",children:os(R.budget)}),D.jsx("button",{onClick:T=>{T.stopPropagation();const L=ks.indexOf(R.stage);L<ks.length-1&&V(R.id,ks[L+1])},className:"text-[#38BDF8]",children:D.jsx(ox,{size:15})})]})]},R.id))})]},O))}):D.jsx("div",{className:"mt-5 overflow-x-auto rounded-2xl border border-[#242B38] bg-[#12161E]",children:D.jsxs("table",{className:"w-full min-w-[900px] text-left text-sm",children:[D.jsx("thead",{className:"border-b border-[#242B38] text-xs text-[#94A0B4]",children:D.jsx("tr",{children:["ID / клиент","Направление","Этап","Приоритет","Бюджет","Дедлайн",""].map(O=>D.jsx("th",{className:"px-4 py-3 font-normal",children:O},O))})}),D.jsx("tbody",{children:H.map(O=>D.jsxs("tr",{onClick:()=>r(O),className:"cursor-pointer border-b border-[#242B38]/70 last:border-0 hover:bg-[#171C26]",children:[D.jsxs("td",{className:"px-4 py-4",children:[D.jsx("div",{className:"font-mono text-xs text-[#38BDF8]",children:O.id}),D.jsx("div",{className:"mt-1 font-semibold",children:O.name}),D.jsx("div",{className:"text-xs text-[#94A0B4]",children:O.company})]}),D.jsx("td",{className:"px-4 py-4 text-[#94A0B4]",children:O.direction}),D.jsx("td",{className:"px-4 py-4",children:D.jsx("span",{className:"rounded-full bg-[#242B38] px-2 py-1 text-xs",children:O.stage})}),D.jsx("td",{className:"px-4 py-4",children:O.priority}),D.jsx("td",{className:"px-4 py-4 font-mono",children:os(O.budget)}),D.jsx("td",{className:"px-4 py-4 text-[#94A0B4]",children:O.deadline||"—"}),D.jsx("td",{className:"px-4 py-4 text-right",children:D.jsx(ox,{size:16,className:"ml-auto text-[#94A0B4]"})})]},O.id))})]})}),a&&D.jsx(fR,{lead:a,close:()=>r(null),update:O=>{w(a.id,O),r({...a,...O})},remove:()=>{e(O=>O.filter(R=>R.id!==a.id)),r(null)}})," ",A&&D.jsx(dR,{onClose:()=>N(!1),onCreate:O=>{const R={id:`K-${Math.floor(1e3+Math.random()*8999)}`,name:O.name||"Новый клиент",company:O.company||"Без компании",contact:O.contact||"",direction:O.direction||"Веб-продукты",budget:Number(O.budget)||0,description:O.description||"",deadline:O.deadline||"",stage:"Новая заявка",priority:"Средний",owner:"Не назначен",tags:[],createdAt:Gp(),notes:[]};e(T=>[R,...T]),N(!1)}})]})}function fR({lead:o,close:e,update:a,remove:r}){const[c,f]=Ce.useState(""),[d,h]=Ce.useState(!1),p=()=>{c.trim()&&(a({notes:[...o.notes,{text:c.trim(),at:Gp()}]}),f(""))};return D.jsx("div",{className:"fixed inset-0 z-50 bg-[#050609]/70 backdrop-blur-sm",onClick:e,children:D.jsxs("aside",{className:"absolute right-0 top-0 h-full w-full max-w-xl overflow-y-auto border-l border-[#384151] bg-[#12161E] p-6",onClick:_=>_.stopPropagation(),children:[D.jsxs("div",{className:"flex items-start justify-between",children:[D.jsxs("div",{children:[D.jsx("div",{className:"font-mono text-xs text-[#38BDF8]",children:o.id}),D.jsx("h2",{className:"mt-1 font-display text-2xl",children:o.name}),D.jsxs("p",{className:"text-sm text-[#94A0B4]",children:[o.company," · ",o.contact]})]}),D.jsx("button",{onClick:e,className:"rounded-lg p-2 hover:bg-[#242B38]",children:D.jsx(pl,{size:18})})]}),D.jsxs("div",{className:"mt-6 grid grid-cols-2 gap-3",children:[D.jsxs("label",{className:"label",children:["Этап",D.jsxs("select",{value:o.stage,onChange:_=>a({stage:_.target.value}),className:"select mt-2 w-full",children:[D.jsx("option",{children:ks[0]}),ks.slice(1).map(_=>D.jsx("option",{children:_},_))]})]}),D.jsxs("label",{className:"label",children:["Приоритет",D.jsx("select",{value:o.priority,onChange:_=>a({priority:_.target.value}),className:"select mt-2 w-full",children:["Высокий","Средний","Низкий"].map(_=>D.jsx("option",{children:_},_))})]}),D.jsxs("label",{className:"label",children:["Бюджет",D.jsx("input",{type:"number",value:o.budget,onChange:_=>a({budget:Number(_.target.value)}),className:"field mt-2 w-full"})]}),D.jsxs("label",{className:"label",children:["Дедлайн",D.jsx("input",{value:o.deadline,onChange:_=>a({deadline:_.target.value}),className:"field mt-2 w-full"})]}),D.jsxs("label",{className:"label col-span-2",children:["Ответственный",D.jsxs("select",{value:o.owner,onChange:_=>a({owner:_.target.value}),className:"select mt-2 w-full",children:[D.jsx("option",{children:"Не назначен"}),D.jsx("option",{children:"Маша"}),D.jsx("option",{children:"Даша"}),D.jsx("option",{children:"Игорь"})]})]})]}),D.jsxs("div",{className:"mt-5",children:[D.jsx("div",{className:"label",children:"Описание"}),D.jsx("p",{className:"mt-2 rounded-xl bg-[#0D121A] p-4 text-sm leading-relaxed text-[#94A0B4]",children:o.description})]}),D.jsxs("div",{className:"mt-6",children:[D.jsxs("div",{className:"mb-3 flex items-center justify-between",children:[D.jsx("div",{className:"label",children:"Заметки и история"}),D.jsx("span",{className:"text-xs text-[#94A0B4]",children:o.notes.length})]}),D.jsx("div",{className:"space-y-2",children:o.notes.map((_,v)=>D.jsxs("div",{className:"rounded-xl border border-[#242B38] p-3 text-sm",children:[D.jsx("div",{children:_.text}),D.jsx("div",{className:"mt-2 font-mono text-[10px] text-[#94A0B4]",children:_.at})]},v))}),D.jsxs("div",{className:"mt-3 flex gap-2",children:[D.jsx("input",{value:c,onChange:_=>f(_.target.value),onKeyDown:_=>_.key==="Enter"&&p(),placeholder:"Добавить внутреннюю заметку...",className:"field flex-1"}),D.jsx(Di,{onClick:p,className:"bg-[#242B38]",children:D.jsx(Hp,{size:16})})]})]}),D.jsxs("div",{className:"mt-8 flex items-center justify-between border-t border-[#242B38] pt-5",children:[d?D.jsxs("div",{className:"flex items-center gap-3 text-sm text-[#F59E0B]",children:["Удалить заявку? ",D.jsx("button",{onClick:r,className:"font-semibold underline",children:"Да"}),D.jsx("button",{onClick:()=>h(!1),children:"Нет"})]}):D.jsxs("button",{onClick:()=>h(!0),className:"flex items-center gap-2 text-sm text-[#F59E0B]",children:[D.jsx(rR,{size:15}),"Удалить заявку"]}),D.jsx(Di,{onClick:e,className:"border border-[#384151]",children:"Готово"})]})]})})}function dR({onClose:o,onCreate:e}){const[a,r]=Ce.useState({name:"",company:"",contact:"",direction:"Веб-продукты",budget:"300000",deadline:"",description:""}),c=(f,d)=>r(h=>({...h,[f]:d}));return D.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-[#050609]/80 p-4 backdrop-blur-sm",children:D.jsxs("div",{className:"w-full max-w-lg rounded-2xl border border-[#384151] bg-[#12161E] p-6",children:[D.jsxs("div",{className:"flex items-center justify-between",children:[D.jsx("h2",{className:"font-display text-2xl",children:"Новый лид"}),D.jsx("button",{onClick:o,children:D.jsx(pl,{size:18})})]}),D.jsxs("div",{className:"mt-5 grid gap-3 sm:grid-cols-2",children:[D.jsx("input",{placeholder:"Имя",value:a.name,onChange:f=>c("name",f.target.value),className:"field"}),D.jsx("input",{placeholder:"Компания",value:a.company,onChange:f=>c("company",f.target.value),className:"field"}),D.jsx("input",{placeholder:"Контакт",value:a.contact,onChange:f=>c("contact",f.target.value),className:"field"}),D.jsx("select",{value:a.direction,onChange:f=>c("direction",f.target.value),className:"select",children:Ap.map(f=>D.jsx("option",{children:f},f))}),D.jsx("input",{type:"number",placeholder:"Бюджет",value:a.budget,onChange:f=>c("budget",f.target.value),className:"field"}),D.jsx("input",{placeholder:"Дедлайн",value:a.deadline,onChange:f=>c("deadline",f.target.value),className:"field"}),D.jsx("textarea",{rows:3,placeholder:"Описание",value:a.description,onChange:f=>c("description",f.target.value),className:"field sm:col-span-2"})]}),D.jsxs(Di,{onClick:()=>e(a),className:"mt-5 w-full bg-[#38BDF8] text-[#0A0C10]",children:["Создать лид ",D.jsx(Hp,{size:16})]})]})})}function hR(){const[o,e]=Ce.useState("site"),[a,r]=Ce.useState(()=>{try{const f=localStorage.getItem("kore-studio-leads");return f?JSON.parse(f):cx}catch{return cx}});Ce.useEffect(()=>{localStorage.setItem("kore-studio-leads",JSON.stringify(a))},[a]);const c=f=>r(d=>[{id:f.id||`K-${Math.floor(1e3+Math.random()*8999)}`,name:f.name||"Без имени",company:f.company||"Без компании",contact:f.contact||"",direction:f.direction||"Веб-продукты",budget:f.budget||0,description:f.description||"",deadline:f.deadline||"",stage:"Новая заявка",priority:f.priority||"Средний",owner:"Не назначен",tags:f.tags||[],createdAt:Gp(),notes:[]},...d]);return D.jsxs("div",{className:"min-h-screen bg-[#0A0C10] text-[#F4F6FA]",children:[D.jsx(lR,{view:o,setView:e,newCount:a.filter(f=>f.stage==="Новая заявка").length}),o==="site"?D.jsx(cR,{onCreateLead:c,onOpenCRM:()=>e("crm")}):D.jsx(uR,{leads:a,setLeads:r}),D.jsx("footer",{className:"border-t border-[#242B38] px-5 py-8 text-xs text-[#94A0B4]",children:D.jsxs("div",{className:"mx-auto flex max-w-[1440px] flex-wrap justify-between gap-3",children:[D.jsx("span",{children:"© 2026 Kore Studio"}),D.jsx("span",{className:"font-mono",children:"DESIGN / CODE / MOTION"})]})})]})}PM.createRoot(document.getElementById("root")).render(D.jsx(Ce.StrictMode,{children:D.jsx(hR,{})}));
