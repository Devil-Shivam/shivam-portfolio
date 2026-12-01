(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function $g(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var e0={exports:{}},pc={},t0={exports:{}},lt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vo=Symbol.for("react.element"),l_=Symbol.for("react.portal"),c_=Symbol.for("react.fragment"),u_=Symbol.for("react.strict_mode"),f_=Symbol.for("react.profiler"),d_=Symbol.for("react.provider"),h_=Symbol.for("react.context"),p_=Symbol.for("react.forward_ref"),m_=Symbol.for("react.suspense"),g_=Symbol.for("react.memo"),v_=Symbol.for("react.lazy"),ep=Symbol.iterator;function x_(t){return t===null||typeof t!="object"?null:(t=ep&&t[ep]||t["@@iterator"],typeof t=="function"?t:null)}var n0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},i0=Object.assign,r0={};function aa(t,e,n){this.props=t,this.context=e,this.refs=r0,this.updater=n||n0}aa.prototype.isReactComponent={};aa.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};aa.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function s0(){}s0.prototype=aa.prototype;function Bd(t,e,n){this.props=t,this.context=e,this.refs=r0,this.updater=n||n0}var zd=Bd.prototype=new s0;zd.constructor=Bd;i0(zd,aa.prototype);zd.isPureReactComponent=!0;var tp=Array.isArray,a0=Object.prototype.hasOwnProperty,Hd={current:null},o0={key:!0,ref:!0,__self:!0,__source:!0};function l0(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)a0.call(e,i)&&!o0.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:vo,type:t,key:s,ref:a,props:r,_owner:Hd.current}}function __(t,e){return{$$typeof:vo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Vd(t){return typeof t=="object"&&t!==null&&t.$$typeof===vo}function y_(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var np=/\/+/g;function Xc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?y_(""+t.key):e.toString(36)}function Ml(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case vo:case l_:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+Xc(a,0):i,tp(r)?(n="",t!=null&&(n=t.replace(np,"$&/")+"/"),Ml(r,e,n,"",function(c){return c})):r!=null&&(Vd(r)&&(r=__(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(np,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",tp(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+Xc(s,o);a+=Ml(s,e,n,l,r)}else if(l=x_(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+Xc(s,o++),a+=Ml(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Po(t,e,n){if(t==null)return t;var i=[],r=0;return Ml(t,i,"","",function(s){return e.call(n,s,r++)}),i}function M_(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var pn={current:null},Sl={transition:null},S_={ReactCurrentDispatcher:pn,ReactCurrentBatchConfig:Sl,ReactCurrentOwner:Hd};function c0(){throw Error("act(...) is not supported in production builds of React.")}lt.Children={map:Po,forEach:function(t,e,n){Po(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Po(t,function(){e++}),e},toArray:function(t){return Po(t,function(e){return e})||[]},only:function(t){if(!Vd(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};lt.Component=aa;lt.Fragment=c_;lt.Profiler=f_;lt.PureComponent=Bd;lt.StrictMode=u_;lt.Suspense=m_;lt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=S_;lt.act=c0;lt.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=i0({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=Hd.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)a0.call(e,l)&&!o0.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:vo,type:t.type,key:r,ref:s,props:i,_owner:a}};lt.createContext=function(t){return t={$$typeof:h_,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:d_,_context:t},t.Consumer=t};lt.createElement=l0;lt.createFactory=function(t){var e=l0.bind(null,t);return e.type=t,e};lt.createRef=function(){return{current:null}};lt.forwardRef=function(t){return{$$typeof:p_,render:t}};lt.isValidElement=Vd;lt.lazy=function(t){return{$$typeof:v_,_payload:{_status:-1,_result:t},_init:M_}};lt.memo=function(t,e){return{$$typeof:g_,type:t,compare:e===void 0?null:e}};lt.startTransition=function(t){var e=Sl.transition;Sl.transition={};try{t()}finally{Sl.transition=e}};lt.unstable_act=c0;lt.useCallback=function(t,e){return pn.current.useCallback(t,e)};lt.useContext=function(t){return pn.current.useContext(t)};lt.useDebugValue=function(){};lt.useDeferredValue=function(t){return pn.current.useDeferredValue(t)};lt.useEffect=function(t,e){return pn.current.useEffect(t,e)};lt.useId=function(){return pn.current.useId()};lt.useImperativeHandle=function(t,e,n){return pn.current.useImperativeHandle(t,e,n)};lt.useInsertionEffect=function(t,e){return pn.current.useInsertionEffect(t,e)};lt.useLayoutEffect=function(t,e){return pn.current.useLayoutEffect(t,e)};lt.useMemo=function(t,e){return pn.current.useMemo(t,e)};lt.useReducer=function(t,e,n){return pn.current.useReducer(t,e,n)};lt.useRef=function(t){return pn.current.useRef(t)};lt.useState=function(t){return pn.current.useState(t)};lt.useSyncExternalStore=function(t,e,n){return pn.current.useSyncExternalStore(t,e,n)};lt.useTransition=function(){return pn.current.useTransition()};lt.version="18.3.1";t0.exports=lt;var Pe=t0.exports;const E_=$g(Pe);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var w_=Pe,A_=Symbol.for("react.element"),T_=Symbol.for("react.fragment"),R_=Object.prototype.hasOwnProperty,C_=w_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,b_={key:!0,ref:!0,__self:!0,__source:!0};function u0(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)R_.call(e,i)&&!b_.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:A_,type:t,key:s,ref:a,props:r,_owner:C_.current}}pc.Fragment=T_;pc.jsx=u0;pc.jsxs=u0;e0.exports=pc;var A=e0.exports,tf={},f0={exports:{}},Nn={},d0={exports:{}},h0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(E,H){var $=E.length;E.push(H);e:for(;0<$;){var C=$-1>>>1,Se=E[C];if(0<r(Se,H))E[C]=H,E[$]=Se,$=C;else break e}}function n(E){return E.length===0?null:E[0]}function i(E){if(E.length===0)return null;var H=E[0],$=E.pop();if($!==H){E[0]=$;e:for(var C=0,Se=E.length,Ie=Se>>>1;C<Ie;){var ee=2*(C+1)-1,me=E[ee],we=ee+1,re=E[we];if(0>r(me,$))we<Se&&0>r(re,me)?(E[C]=re,E[we]=$,C=we):(E[C]=me,E[ee]=$,C=ee);else if(we<Se&&0>r(re,$))E[C]=re,E[we]=$,C=we;else break e}}return H}function r(E,H){var $=E.sortIndex-H.sortIndex;return $!==0?$:E.id-H.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],c=[],f=1,h=null,d=3,p=!1,m=!1,x=!1,g=typeof setTimeout=="function"?setTimeout:null,u=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(E){for(var H=n(c);H!==null;){if(H.callback===null)i(c);else if(H.startTime<=E)i(c),H.sortIndex=H.expirationTime,e(l,H);else break;H=n(c)}}function M(E){if(x=!1,_(E),!m)if(n(l)!==null)m=!0,z(D);else{var H=n(c);H!==null&&X(M,H.startTime-E)}}function D(E,H){m=!1,x&&(x=!1,u(L),L=-1),p=!0;var $=d;try{for(_(H),h=n(l);h!==null&&(!(h.expirationTime>H)||E&&!N());){var C=h.callback;if(typeof C=="function"){h.callback=null,d=h.priorityLevel;var Se=C(h.expirationTime<=H);H=t.unstable_now(),typeof Se=="function"?h.callback=Se:h===n(l)&&i(l),_(H)}else i(l);h=n(l)}if(h!==null)var Ie=!0;else{var ee=n(c);ee!==null&&X(M,ee.startTime-H),Ie=!1}return Ie}finally{h=null,d=$,p=!1}}var P=!1,T=null,L=-1,w=5,S=-1;function N(){return!(t.unstable_now()-S<w)}function F(){if(T!==null){var E=t.unstable_now();S=E;var H=!0;try{H=T(!0,E)}finally{H?I():(P=!1,T=null)}}else P=!1}var I;if(typeof v=="function")I=function(){v(F)};else if(typeof MessageChannel<"u"){var O=new MessageChannel,q=O.port2;O.port1.onmessage=F,I=function(){q.postMessage(null)}}else I=function(){g(F,0)};function z(E){T=E,P||(P=!0,I())}function X(E,H){L=g(function(){E(t.unstable_now())},H)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(E){E.callback=null},t.unstable_continueExecution=function(){m||p||(m=!0,z(D))},t.unstable_forceFrameRate=function(E){0>E||125<E?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<E?Math.floor(1e3/E):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(E){switch(d){case 1:case 2:case 3:var H=3;break;default:H=d}var $=d;d=H;try{return E()}finally{d=$}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(E,H){switch(E){case 1:case 2:case 3:case 4:case 5:break;default:E=3}var $=d;d=E;try{return H()}finally{d=$}},t.unstable_scheduleCallback=function(E,H,$){var C=t.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?C+$:C):$=C,E){case 1:var Se=-1;break;case 2:Se=250;break;case 5:Se=1073741823;break;case 4:Se=1e4;break;default:Se=5e3}return Se=$+Se,E={id:f++,callback:H,priorityLevel:E,startTime:$,expirationTime:Se,sortIndex:-1},$>C?(E.sortIndex=$,e(c,E),n(l)===null&&E===n(c)&&(x?(u(L),L=-1):x=!0,X(M,$-C))):(E.sortIndex=Se,e(l,E),m||p||(m=!0,z(D))),E},t.unstable_shouldYield=N,t.unstable_wrapCallback=function(E){var H=d;return function(){var $=d;d=H;try{return E.apply(this,arguments)}finally{d=$}}}})(h0);d0.exports=h0;var P_=d0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var L_=Pe,Dn=P_;function Ne(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var p0=new Set,Qa={};function ts(t,e){js(t,e),js(t+"Capture",e)}function js(t,e){for(Qa[t]=e,t=0;t<e.length;t++)p0.add(e[t])}var ki=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),nf=Object.prototype.hasOwnProperty,D_=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,ip={},rp={};function N_(t){return nf.call(rp,t)?!0:nf.call(ip,t)?!1:D_.test(t)?rp[t]=!0:(ip[t]=!0,!1)}function I_(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function F_(t,e,n,i){if(e===null||typeof e>"u"||I_(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function mn(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var en={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){en[t]=new mn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];en[e]=new mn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){en[t]=new mn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){en[t]=new mn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){en[t]=new mn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){en[t]=new mn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){en[t]=new mn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){en[t]=new mn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){en[t]=new mn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Gd=/[\-:]([a-z])/g;function Wd(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Gd,Wd);en[e]=new mn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Gd,Wd);en[e]=new mn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Gd,Wd);en[e]=new mn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){en[t]=new mn(t,1,!1,t.toLowerCase(),null,!1,!1)});en.xlinkHref=new mn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){en[t]=new mn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Xd(t,e,n,i){var r=en.hasOwnProperty(e)?en[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(F_(e,n,r,i)&&(n=null),i||r===null?N_(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var ji=L_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Lo=Symbol.for("react.element"),ws=Symbol.for("react.portal"),As=Symbol.for("react.fragment"),jd=Symbol.for("react.strict_mode"),rf=Symbol.for("react.profiler"),m0=Symbol.for("react.provider"),g0=Symbol.for("react.context"),Yd=Symbol.for("react.forward_ref"),sf=Symbol.for("react.suspense"),af=Symbol.for("react.suspense_list"),qd=Symbol.for("react.memo"),nr=Symbol.for("react.lazy"),v0=Symbol.for("react.offscreen"),sp=Symbol.iterator;function xa(t){return t===null||typeof t!="object"?null:(t=sp&&t[sp]||t["@@iterator"],typeof t=="function"?t:null)}var Lt=Object.assign,jc;function Na(t){if(jc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);jc=e&&e[1]||""}return`
`+jc+t}var Yc=!1;function qc(t,e){if(!t||Yc)return"";Yc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{Yc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Na(t):""}function U_(t){switch(t.tag){case 5:return Na(t.type);case 16:return Na("Lazy");case 13:return Na("Suspense");case 19:return Na("SuspenseList");case 0:case 2:case 15:return t=qc(t.type,!1),t;case 11:return t=qc(t.type.render,!1),t;case 1:return t=qc(t.type,!0),t;default:return""}}function of(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case As:return"Fragment";case ws:return"Portal";case rf:return"Profiler";case jd:return"StrictMode";case sf:return"Suspense";case af:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case g0:return(t.displayName||"Context")+".Consumer";case m0:return(t._context.displayName||"Context")+".Provider";case Yd:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case qd:return e=t.displayName||null,e!==null?e:of(t.type)||"Memo";case nr:e=t._payload,t=t._init;try{return of(t(e))}catch{}}return null}function O_(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return of(e);case 8:return e===jd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Mr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function x0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function k_(t){var e=x0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Do(t){t._valueTracker||(t._valueTracker=k_(t))}function _0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=x0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Bl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function lf(t,e){var n=e.checked;return Lt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function ap(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Mr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function y0(t,e){e=e.checked,e!=null&&Xd(t,"checked",e,!1)}function cf(t,e){y0(t,e);var n=Mr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?uf(t,e.type,n):e.hasOwnProperty("defaultValue")&&uf(t,e.type,Mr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function op(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function uf(t,e,n){(e!=="number"||Bl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Ia=Array.isArray;function Os(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Mr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function ff(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Ne(91));return Lt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function lp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(Ne(92));if(Ia(n)){if(1<n.length)throw Error(Ne(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Mr(n)}}function M0(t,e){var n=Mr(e.value),i=Mr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function cp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function S0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function df(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?S0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var No,E0=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(No=No||document.createElement("div"),No.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=No.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Ja(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Ba={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},B_=["Webkit","ms","Moz","O"];Object.keys(Ba).forEach(function(t){B_.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Ba[e]=Ba[t]})});function w0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Ba.hasOwnProperty(t)&&Ba[t]?(""+e).trim():e+"px"}function A0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=w0(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var z_=Lt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function hf(t,e){if(e){if(z_[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Ne(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Ne(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Ne(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Ne(62))}}function pf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var mf=null;function Zd(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var gf=null,ks=null,Bs=null;function up(t){if(t=yo(t)){if(typeof gf!="function")throw Error(Ne(280));var e=t.stateNode;e&&(e=_c(e),gf(t.stateNode,t.type,e))}}function T0(t){ks?Bs?Bs.push(t):Bs=[t]:ks=t}function R0(){if(ks){var t=ks,e=Bs;if(Bs=ks=null,up(t),e)for(t=0;t<e.length;t++)up(e[t])}}function C0(t,e){return t(e)}function b0(){}var Zc=!1;function P0(t,e,n){if(Zc)return t(e,n);Zc=!0;try{return C0(t,e,n)}finally{Zc=!1,(ks!==null||Bs!==null)&&(b0(),R0())}}function $a(t,e){var n=t.stateNode;if(n===null)return null;var i=_c(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Ne(231,e,typeof n));return n}var vf=!1;if(ki)try{var _a={};Object.defineProperty(_a,"passive",{get:function(){vf=!0}}),window.addEventListener("test",_a,_a),window.removeEventListener("test",_a,_a)}catch{vf=!1}function H_(t,e,n,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(f){this.onError(f)}}var za=!1,zl=null,Hl=!1,xf=null,V_={onError:function(t){za=!0,zl=t}};function G_(t,e,n,i,r,s,a,o,l){za=!1,zl=null,H_.apply(V_,arguments)}function W_(t,e,n,i,r,s,a,o,l){if(G_.apply(this,arguments),za){if(za){var c=zl;za=!1,zl=null}else throw Error(Ne(198));Hl||(Hl=!0,xf=c)}}function ns(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function L0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function fp(t){if(ns(t)!==t)throw Error(Ne(188))}function X_(t){var e=t.alternate;if(!e){if(e=ns(t),e===null)throw Error(Ne(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return fp(r),t;if(s===i)return fp(r),e;s=s.sibling}throw Error(Ne(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(Ne(189))}}if(n.alternate!==i)throw Error(Ne(190))}if(n.tag!==3)throw Error(Ne(188));return n.stateNode.current===n?t:e}function D0(t){return t=X_(t),t!==null?N0(t):null}function N0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=N0(t);if(e!==null)return e;t=t.sibling}return null}var I0=Dn.unstable_scheduleCallback,dp=Dn.unstable_cancelCallback,j_=Dn.unstable_shouldYield,Y_=Dn.unstable_requestPaint,It=Dn.unstable_now,q_=Dn.unstable_getCurrentPriorityLevel,Kd=Dn.unstable_ImmediatePriority,F0=Dn.unstable_UserBlockingPriority,Vl=Dn.unstable_NormalPriority,Z_=Dn.unstable_LowPriority,U0=Dn.unstable_IdlePriority,mc=null,gi=null;function K_(t){if(gi&&typeof gi.onCommitFiberRoot=="function")try{gi.onCommitFiberRoot(mc,t,void 0,(t.current.flags&128)===128)}catch{}}var ai=Math.clz32?Math.clz32:$_,Q_=Math.log,J_=Math.LN2;function $_(t){return t>>>=0,t===0?32:31-(Q_(t)/J_|0)|0}var Io=64,Fo=4194304;function Fa(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Gl(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=Fa(o):(s&=a,s!==0&&(i=Fa(s)))}else a=n&~r,a!==0?i=Fa(a):s!==0&&(i=Fa(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-ai(e),r=1<<n,i|=t[n],e&=~r;return i}function e1(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function t1(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-ai(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=e1(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function _f(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function O0(){var t=Io;return Io<<=1,!(Io&4194240)&&(Io=64),t}function Kc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function xo(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-ai(e),t[e]=n}function n1(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-ai(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Qd(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-ai(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var vt=0;function k0(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var B0,Jd,z0,H0,V0,yf=!1,Uo=[],fr=null,dr=null,hr=null,eo=new Map,to=new Map,rr=[],i1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function hp(t,e){switch(t){case"focusin":case"focusout":fr=null;break;case"dragenter":case"dragleave":dr=null;break;case"mouseover":case"mouseout":hr=null;break;case"pointerover":case"pointerout":eo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":to.delete(e.pointerId)}}function ya(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=yo(e),e!==null&&Jd(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function r1(t,e,n,i,r){switch(e){case"focusin":return fr=ya(fr,t,e,n,i,r),!0;case"dragenter":return dr=ya(dr,t,e,n,i,r),!0;case"mouseover":return hr=ya(hr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return eo.set(s,ya(eo.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,to.set(s,ya(to.get(s)||null,t,e,n,i,r)),!0}return!1}function G0(t){var e=Hr(t.target);if(e!==null){var n=ns(e);if(n!==null){if(e=n.tag,e===13){if(e=L0(n),e!==null){t.blockedOn=e,V0(t.priority,function(){z0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function El(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Mf(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);mf=i,n.target.dispatchEvent(i),mf=null}else return e=yo(n),e!==null&&Jd(e),t.blockedOn=n,!1;e.shift()}return!0}function pp(t,e,n){El(t)&&n.delete(e)}function s1(){yf=!1,fr!==null&&El(fr)&&(fr=null),dr!==null&&El(dr)&&(dr=null),hr!==null&&El(hr)&&(hr=null),eo.forEach(pp),to.forEach(pp)}function Ma(t,e){t.blockedOn===e&&(t.blockedOn=null,yf||(yf=!0,Dn.unstable_scheduleCallback(Dn.unstable_NormalPriority,s1)))}function no(t){function e(r){return Ma(r,t)}if(0<Uo.length){Ma(Uo[0],t);for(var n=1;n<Uo.length;n++){var i=Uo[n];i.blockedOn===t&&(i.blockedOn=null)}}for(fr!==null&&Ma(fr,t),dr!==null&&Ma(dr,t),hr!==null&&Ma(hr,t),eo.forEach(e),to.forEach(e),n=0;n<rr.length;n++)i=rr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<rr.length&&(n=rr[0],n.blockedOn===null);)G0(n),n.blockedOn===null&&rr.shift()}var zs=ji.ReactCurrentBatchConfig,Wl=!0;function a1(t,e,n,i){var r=vt,s=zs.transition;zs.transition=null;try{vt=1,$d(t,e,n,i)}finally{vt=r,zs.transition=s}}function o1(t,e,n,i){var r=vt,s=zs.transition;zs.transition=null;try{vt=4,$d(t,e,n,i)}finally{vt=r,zs.transition=s}}function $d(t,e,n,i){if(Wl){var r=Mf(t,e,n,i);if(r===null)au(t,e,i,Xl,n),hp(t,i);else if(r1(r,t,e,n,i))i.stopPropagation();else if(hp(t,i),e&4&&-1<i1.indexOf(t)){for(;r!==null;){var s=yo(r);if(s!==null&&B0(s),s=Mf(t,e,n,i),s===null&&au(t,e,i,Xl,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else au(t,e,i,null,n)}}var Xl=null;function Mf(t,e,n,i){if(Xl=null,t=Zd(i),t=Hr(t),t!==null)if(e=ns(t),e===null)t=null;else if(n=e.tag,n===13){if(t=L0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Xl=t,null}function W0(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(q_()){case Kd:return 1;case F0:return 4;case Vl:case Z_:return 16;case U0:return 536870912;default:return 16}default:return 16}}var lr=null,eh=null,wl=null;function X0(){if(wl)return wl;var t,e=eh,n=e.length,i,r="value"in lr?lr.value:lr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return wl=r.slice(t,1<i?1-i:void 0)}function Al(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Oo(){return!0}function mp(){return!1}function In(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Oo:mp,this.isPropagationStopped=mp,this}return Lt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Oo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Oo)},persist:function(){},isPersistent:Oo}),e}var oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},th=In(oa),_o=Lt({},oa,{view:0,detail:0}),l1=In(_o),Qc,Jc,Sa,gc=Lt({},_o,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:nh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Sa&&(Sa&&t.type==="mousemove"?(Qc=t.screenX-Sa.screenX,Jc=t.screenY-Sa.screenY):Jc=Qc=0,Sa=t),Qc)},movementY:function(t){return"movementY"in t?t.movementY:Jc}}),gp=In(gc),c1=Lt({},gc,{dataTransfer:0}),u1=In(c1),f1=Lt({},_o,{relatedTarget:0}),$c=In(f1),d1=Lt({},oa,{animationName:0,elapsedTime:0,pseudoElement:0}),h1=In(d1),p1=Lt({},oa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),m1=In(p1),g1=Lt({},oa,{data:0}),vp=In(g1),v1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},x1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function y1(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=_1[t])?!!e[t]:!1}function nh(){return y1}var M1=Lt({},_o,{key:function(t){if(t.key){var e=v1[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Al(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?x1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:nh,charCode:function(t){return t.type==="keypress"?Al(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Al(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),S1=In(M1),E1=Lt({},gc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),xp=In(E1),w1=Lt({},_o,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:nh}),A1=In(w1),T1=Lt({},oa,{propertyName:0,elapsedTime:0,pseudoElement:0}),R1=In(T1),C1=Lt({},gc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),b1=In(C1),P1=[9,13,27,32],ih=ki&&"CompositionEvent"in window,Ha=null;ki&&"documentMode"in document&&(Ha=document.documentMode);var L1=ki&&"TextEvent"in window&&!Ha,j0=ki&&(!ih||Ha&&8<Ha&&11>=Ha),_p=" ",yp=!1;function Y0(t,e){switch(t){case"keyup":return P1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function q0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ts=!1;function D1(t,e){switch(t){case"compositionend":return q0(e);case"keypress":return e.which!==32?null:(yp=!0,_p);case"textInput":return t=e.data,t===_p&&yp?null:t;default:return null}}function N1(t,e){if(Ts)return t==="compositionend"||!ih&&Y0(t,e)?(t=X0(),wl=eh=lr=null,Ts=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return j0&&e.locale!=="ko"?null:e.data;default:return null}}var I1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Mp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!I1[t.type]:e==="textarea"}function Z0(t,e,n,i){T0(i),e=jl(e,"onChange"),0<e.length&&(n=new th("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Va=null,io=null;function F1(t){av(t,0)}function vc(t){var e=bs(t);if(_0(e))return t}function U1(t,e){if(t==="change")return e}var K0=!1;if(ki){var eu;if(ki){var tu="oninput"in document;if(!tu){var Sp=document.createElement("div");Sp.setAttribute("oninput","return;"),tu=typeof Sp.oninput=="function"}eu=tu}else eu=!1;K0=eu&&(!document.documentMode||9<document.documentMode)}function Ep(){Va&&(Va.detachEvent("onpropertychange",Q0),io=Va=null)}function Q0(t){if(t.propertyName==="value"&&vc(io)){var e=[];Z0(e,io,t,Zd(t)),P0(F1,e)}}function O1(t,e,n){t==="focusin"?(Ep(),Va=e,io=n,Va.attachEvent("onpropertychange",Q0)):t==="focusout"&&Ep()}function k1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return vc(io)}function B1(t,e){if(t==="click")return vc(e)}function z1(t,e){if(t==="input"||t==="change")return vc(e)}function H1(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ci=typeof Object.is=="function"?Object.is:H1;function ro(t,e){if(ci(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!nf.call(e,r)||!ci(t[r],e[r]))return!1}return!0}function wp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ap(t,e){var n=wp(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=wp(n)}}function J0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?J0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function $0(){for(var t=window,e=Bl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Bl(t.document)}return e}function rh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function V1(t){var e=$0(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&J0(n.ownerDocument.documentElement,n)){if(i!==null&&rh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Ap(n,s);var a=Ap(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var G1=ki&&"documentMode"in document&&11>=document.documentMode,Rs=null,Sf=null,Ga=null,Ef=!1;function Tp(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ef||Rs==null||Rs!==Bl(i)||(i=Rs,"selectionStart"in i&&rh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ga&&ro(Ga,i)||(Ga=i,i=jl(Sf,"onSelect"),0<i.length&&(e=new th("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Rs)))}function ko(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Cs={animationend:ko("Animation","AnimationEnd"),animationiteration:ko("Animation","AnimationIteration"),animationstart:ko("Animation","AnimationStart"),transitionend:ko("Transition","TransitionEnd")},nu={},ev={};ki&&(ev=document.createElement("div").style,"AnimationEvent"in window||(delete Cs.animationend.animation,delete Cs.animationiteration.animation,delete Cs.animationstart.animation),"TransitionEvent"in window||delete Cs.transitionend.transition);function xc(t){if(nu[t])return nu[t];if(!Cs[t])return t;var e=Cs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in ev)return nu[t]=e[n];return t}var tv=xc("animationend"),nv=xc("animationiteration"),iv=xc("animationstart"),rv=xc("transitionend"),sv=new Map,Rp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Er(t,e){sv.set(t,e),ts(e,[t])}for(var iu=0;iu<Rp.length;iu++){var ru=Rp[iu],W1=ru.toLowerCase(),X1=ru[0].toUpperCase()+ru.slice(1);Er(W1,"on"+X1)}Er(tv,"onAnimationEnd");Er(nv,"onAnimationIteration");Er(iv,"onAnimationStart");Er("dblclick","onDoubleClick");Er("focusin","onFocus");Er("focusout","onBlur");Er(rv,"onTransitionEnd");js("onMouseEnter",["mouseout","mouseover"]);js("onMouseLeave",["mouseout","mouseover"]);js("onPointerEnter",["pointerout","pointerover"]);js("onPointerLeave",["pointerout","pointerover"]);ts("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ts("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ts("onBeforeInput",["compositionend","keypress","textInput","paste"]);ts("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ts("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ts("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ua="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),j1=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ua));function Cp(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,W_(i,e,void 0,t),t.currentTarget=null}function av(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;Cp(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;Cp(r,o,c),s=l}}}if(Hl)throw t=xf,Hl=!1,xf=null,t}function At(t,e){var n=e[Cf];n===void 0&&(n=e[Cf]=new Set);var i=t+"__bubble";n.has(i)||(ov(e,t,2,!1),n.add(i))}function su(t,e,n){var i=0;e&&(i|=4),ov(n,t,i,e)}var Bo="_reactListening"+Math.random().toString(36).slice(2);function so(t){if(!t[Bo]){t[Bo]=!0,p0.forEach(function(n){n!=="selectionchange"&&(j1.has(n)||su(n,!1,t),su(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Bo]||(e[Bo]=!0,su("selectionchange",!1,e))}}function ov(t,e,n,i){switch(W0(e)){case 1:var r=a1;break;case 4:r=o1;break;default:r=$d}n=r.bind(null,e,n,t),r=void 0,!vf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function au(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Hr(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}P0(function(){var c=s,f=Zd(n),h=[];e:{var d=sv.get(t);if(d!==void 0){var p=th,m=t;switch(t){case"keypress":if(Al(n)===0)break e;case"keydown":case"keyup":p=S1;break;case"focusin":m="focus",p=$c;break;case"focusout":m="blur",p=$c;break;case"beforeblur":case"afterblur":p=$c;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=gp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=u1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=A1;break;case tv:case nv:case iv:p=h1;break;case rv:p=R1;break;case"scroll":p=l1;break;case"wheel":p=b1;break;case"copy":case"cut":case"paste":p=m1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=xp}var x=(e&4)!==0,g=!x&&t==="scroll",u=x?d!==null?d+"Capture":null:d;x=[];for(var v=c,_;v!==null;){_=v;var M=_.stateNode;if(_.tag===5&&M!==null&&(_=M,u!==null&&(M=$a(v,u),M!=null&&x.push(ao(v,M,_)))),g)break;v=v.return}0<x.length&&(d=new p(d,m,null,n,f),h.push({event:d,listeners:x}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",d&&n!==mf&&(m=n.relatedTarget||n.fromElement)&&(Hr(m)||m[Bi]))break e;if((p||d)&&(d=f.window===f?f:(d=f.ownerDocument)?d.defaultView||d.parentWindow:window,p?(m=n.relatedTarget||n.toElement,p=c,m=m?Hr(m):null,m!==null&&(g=ns(m),m!==g||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=c),p!==m)){if(x=gp,M="onMouseLeave",u="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(x=xp,M="onPointerLeave",u="onPointerEnter",v="pointer"),g=p==null?d:bs(p),_=m==null?d:bs(m),d=new x(M,v+"leave",p,n,f),d.target=g,d.relatedTarget=_,M=null,Hr(f)===c&&(x=new x(u,v+"enter",m,n,f),x.target=_,x.relatedTarget=g,M=x),g=M,p&&m)t:{for(x=p,u=m,v=0,_=x;_;_=ss(_))v++;for(_=0,M=u;M;M=ss(M))_++;for(;0<v-_;)x=ss(x),v--;for(;0<_-v;)u=ss(u),_--;for(;v--;){if(x===u||u!==null&&x===u.alternate)break t;x=ss(x),u=ss(u)}x=null}else x=null;p!==null&&bp(h,d,p,x,!1),m!==null&&g!==null&&bp(h,g,m,x,!0)}}e:{if(d=c?bs(c):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var D=U1;else if(Mp(d))if(K0)D=z1;else{D=k1;var P=O1}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(D=B1);if(D&&(D=D(t,c))){Z0(h,D,n,f);break e}P&&P(t,d,c),t==="focusout"&&(P=d._wrapperState)&&P.controlled&&d.type==="number"&&uf(d,"number",d.value)}switch(P=c?bs(c):window,t){case"focusin":(Mp(P)||P.contentEditable==="true")&&(Rs=P,Sf=c,Ga=null);break;case"focusout":Ga=Sf=Rs=null;break;case"mousedown":Ef=!0;break;case"contextmenu":case"mouseup":case"dragend":Ef=!1,Tp(h,n,f);break;case"selectionchange":if(G1)break;case"keydown":case"keyup":Tp(h,n,f)}var T;if(ih)e:{switch(t){case"compositionstart":var L="onCompositionStart";break e;case"compositionend":L="onCompositionEnd";break e;case"compositionupdate":L="onCompositionUpdate";break e}L=void 0}else Ts?Y0(t,n)&&(L="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(L="onCompositionStart");L&&(j0&&n.locale!=="ko"&&(Ts||L!=="onCompositionStart"?L==="onCompositionEnd"&&Ts&&(T=X0()):(lr=f,eh="value"in lr?lr.value:lr.textContent,Ts=!0)),P=jl(c,L),0<P.length&&(L=new vp(L,t,null,n,f),h.push({event:L,listeners:P}),T?L.data=T:(T=q0(n),T!==null&&(L.data=T)))),(T=L1?D1(t,n):N1(t,n))&&(c=jl(c,"onBeforeInput"),0<c.length&&(f=new vp("onBeforeInput","beforeinput",null,n,f),h.push({event:f,listeners:c}),f.data=T))}av(h,e)})}function ao(t,e,n){return{instance:t,listener:e,currentTarget:n}}function jl(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=$a(t,n),s!=null&&i.unshift(ao(t,s,r)),s=$a(t,e),s!=null&&i.push(ao(t,s,r))),t=t.return}return i}function ss(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function bp(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=$a(n,s),l!=null&&a.unshift(ao(n,l,o))):r||(l=$a(n,s),l!=null&&a.push(ao(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var Y1=/\r\n?/g,q1=/\u0000|\uFFFD/g;function Pp(t){return(typeof t=="string"?t:""+t).replace(Y1,`
`).replace(q1,"")}function zo(t,e,n){if(e=Pp(e),Pp(t)!==e&&n)throw Error(Ne(425))}function Yl(){}var wf=null,Af=null;function Tf(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Rf=typeof setTimeout=="function"?setTimeout:void 0,Z1=typeof clearTimeout=="function"?clearTimeout:void 0,Lp=typeof Promise=="function"?Promise:void 0,K1=typeof queueMicrotask=="function"?queueMicrotask:typeof Lp<"u"?function(t){return Lp.resolve(null).then(t).catch(Q1)}:Rf;function Q1(t){setTimeout(function(){throw t})}function ou(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),no(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);no(e)}function pr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Dp(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var la=Math.random().toString(36).slice(2),mi="__reactFiber$"+la,oo="__reactProps$"+la,Bi="__reactContainer$"+la,Cf="__reactEvents$"+la,J1="__reactListeners$"+la,$1="__reactHandles$"+la;function Hr(t){var e=t[mi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Bi]||n[mi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Dp(t);t!==null;){if(n=t[mi])return n;t=Dp(t)}return e}t=n,n=t.parentNode}return null}function yo(t){return t=t[mi]||t[Bi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function bs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(Ne(33))}function _c(t){return t[oo]||null}var bf=[],Ps=-1;function wr(t){return{current:t}}function Tt(t){0>Ps||(t.current=bf[Ps],bf[Ps]=null,Ps--)}function wt(t,e){Ps++,bf[Ps]=t.current,t.current=e}var Sr={},on=wr(Sr),_n=wr(!1),qr=Sr;function Ys(t,e){var n=t.type.contextTypes;if(!n)return Sr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function yn(t){return t=t.childContextTypes,t!=null}function ql(){Tt(_n),Tt(on)}function Np(t,e,n){if(on.current!==Sr)throw Error(Ne(168));wt(on,e),wt(_n,n)}function lv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Ne(108,O_(t)||"Unknown",r));return Lt({},n,i)}function Zl(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Sr,qr=on.current,wt(on,t),wt(_n,_n.current),!0}function Ip(t,e,n){var i=t.stateNode;if(!i)throw Error(Ne(169));n?(t=lv(t,e,qr),i.__reactInternalMemoizedMergedChildContext=t,Tt(_n),Tt(on),wt(on,t)):Tt(_n),wt(_n,n)}var bi=null,yc=!1,lu=!1;function cv(t){bi===null?bi=[t]:bi.push(t)}function ey(t){yc=!0,cv(t)}function Ar(){if(!lu&&bi!==null){lu=!0;var t=0,e=vt;try{var n=bi;for(vt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}bi=null,yc=!1}catch(r){throw bi!==null&&(bi=bi.slice(t+1)),I0(Kd,Ar),r}finally{vt=e,lu=!1}}return null}var Ls=[],Ds=0,Kl=null,Ql=0,Hn=[],Vn=0,Zr=null,Di=1,Ni="";function Ir(t,e){Ls[Ds++]=Ql,Ls[Ds++]=Kl,Kl=t,Ql=e}function uv(t,e,n){Hn[Vn++]=Di,Hn[Vn++]=Ni,Hn[Vn++]=Zr,Zr=t;var i=Di;t=Ni;var r=32-ai(i)-1;i&=~(1<<r),n+=1;var s=32-ai(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,Di=1<<32-ai(e)+r|n<<r|i,Ni=s+t}else Di=1<<s|n<<r|i,Ni=t}function sh(t){t.return!==null&&(Ir(t,1),uv(t,1,0))}function ah(t){for(;t===Kl;)Kl=Ls[--Ds],Ls[Ds]=null,Ql=Ls[--Ds],Ls[Ds]=null;for(;t===Zr;)Zr=Hn[--Vn],Hn[Vn]=null,Ni=Hn[--Vn],Hn[Vn]=null,Di=Hn[--Vn],Hn[Vn]=null}var Pn=null,bn=null,Rt=!1,ti=null;function fv(t,e){var n=Wn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Fp(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Pn=t,bn=pr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Pn=t,bn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Zr!==null?{id:Di,overflow:Ni}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Wn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Pn=t,bn=null,!0):!1;default:return!1}}function Pf(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Lf(t){if(Rt){var e=bn;if(e){var n=e;if(!Fp(t,e)){if(Pf(t))throw Error(Ne(418));e=pr(n.nextSibling);var i=Pn;e&&Fp(t,e)?fv(i,n):(t.flags=t.flags&-4097|2,Rt=!1,Pn=t)}}else{if(Pf(t))throw Error(Ne(418));t.flags=t.flags&-4097|2,Rt=!1,Pn=t}}}function Up(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Pn=t}function Ho(t){if(t!==Pn)return!1;if(!Rt)return Up(t),Rt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Tf(t.type,t.memoizedProps)),e&&(e=bn)){if(Pf(t))throw dv(),Error(Ne(418));for(;e;)fv(t,e),e=pr(e.nextSibling)}if(Up(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Ne(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){bn=pr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}bn=null}}else bn=Pn?pr(t.stateNode.nextSibling):null;return!0}function dv(){for(var t=bn;t;)t=pr(t.nextSibling)}function qs(){bn=Pn=null,Rt=!1}function oh(t){ti===null?ti=[t]:ti.push(t)}var ty=ji.ReactCurrentBatchConfig;function Ea(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(Ne(309));var i=n.stateNode}if(!i)throw Error(Ne(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(Ne(284));if(!n._owner)throw Error(Ne(290,t))}return t}function Vo(t,e){throw t=Object.prototype.toString.call(e),Error(Ne(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Op(t){var e=t._init;return e(t._payload)}function hv(t){function e(u,v){if(t){var _=u.deletions;_===null?(u.deletions=[v],u.flags|=16):_.push(v)}}function n(u,v){if(!t)return null;for(;v!==null;)e(u,v),v=v.sibling;return null}function i(u,v){for(u=new Map;v!==null;)v.key!==null?u.set(v.key,v):u.set(v.index,v),v=v.sibling;return u}function r(u,v){return u=xr(u,v),u.index=0,u.sibling=null,u}function s(u,v,_){return u.index=_,t?(_=u.alternate,_!==null?(_=_.index,_<v?(u.flags|=2,v):_):(u.flags|=2,v)):(u.flags|=1048576,v)}function a(u){return t&&u.alternate===null&&(u.flags|=2),u}function o(u,v,_,M){return v===null||v.tag!==6?(v=mu(_,u.mode,M),v.return=u,v):(v=r(v,_),v.return=u,v)}function l(u,v,_,M){var D=_.type;return D===As?f(u,v,_.props.children,M,_.key):v!==null&&(v.elementType===D||typeof D=="object"&&D!==null&&D.$$typeof===nr&&Op(D)===v.type)?(M=r(v,_.props),M.ref=Ea(u,v,_),M.return=u,M):(M=Dl(_.type,_.key,_.props,null,u.mode,M),M.ref=Ea(u,v,_),M.return=u,M)}function c(u,v,_,M){return v===null||v.tag!==4||v.stateNode.containerInfo!==_.containerInfo||v.stateNode.implementation!==_.implementation?(v=gu(_,u.mode,M),v.return=u,v):(v=r(v,_.children||[]),v.return=u,v)}function f(u,v,_,M,D){return v===null||v.tag!==7?(v=jr(_,u.mode,M,D),v.return=u,v):(v=r(v,_),v.return=u,v)}function h(u,v,_){if(typeof v=="string"&&v!==""||typeof v=="number")return v=mu(""+v,u.mode,_),v.return=u,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Lo:return _=Dl(v.type,v.key,v.props,null,u.mode,_),_.ref=Ea(u,null,v),_.return=u,_;case ws:return v=gu(v,u.mode,_),v.return=u,v;case nr:var M=v._init;return h(u,M(v._payload),_)}if(Ia(v)||xa(v))return v=jr(v,u.mode,_,null),v.return=u,v;Vo(u,v)}return null}function d(u,v,_,M){var D=v!==null?v.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return D!==null?null:o(u,v,""+_,M);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Lo:return _.key===D?l(u,v,_,M):null;case ws:return _.key===D?c(u,v,_,M):null;case nr:return D=_._init,d(u,v,D(_._payload),M)}if(Ia(_)||xa(_))return D!==null?null:f(u,v,_,M,null);Vo(u,_)}return null}function p(u,v,_,M,D){if(typeof M=="string"&&M!==""||typeof M=="number")return u=u.get(_)||null,o(v,u,""+M,D);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Lo:return u=u.get(M.key===null?_:M.key)||null,l(v,u,M,D);case ws:return u=u.get(M.key===null?_:M.key)||null,c(v,u,M,D);case nr:var P=M._init;return p(u,v,_,P(M._payload),D)}if(Ia(M)||xa(M))return u=u.get(_)||null,f(v,u,M,D,null);Vo(v,M)}return null}function m(u,v,_,M){for(var D=null,P=null,T=v,L=v=0,w=null;T!==null&&L<_.length;L++){T.index>L?(w=T,T=null):w=T.sibling;var S=d(u,T,_[L],M);if(S===null){T===null&&(T=w);break}t&&T&&S.alternate===null&&e(u,T),v=s(S,v,L),P===null?D=S:P.sibling=S,P=S,T=w}if(L===_.length)return n(u,T),Rt&&Ir(u,L),D;if(T===null){for(;L<_.length;L++)T=h(u,_[L],M),T!==null&&(v=s(T,v,L),P===null?D=T:P.sibling=T,P=T);return Rt&&Ir(u,L),D}for(T=i(u,T);L<_.length;L++)w=p(T,u,L,_[L],M),w!==null&&(t&&w.alternate!==null&&T.delete(w.key===null?L:w.key),v=s(w,v,L),P===null?D=w:P.sibling=w,P=w);return t&&T.forEach(function(N){return e(u,N)}),Rt&&Ir(u,L),D}function x(u,v,_,M){var D=xa(_);if(typeof D!="function")throw Error(Ne(150));if(_=D.call(_),_==null)throw Error(Ne(151));for(var P=D=null,T=v,L=v=0,w=null,S=_.next();T!==null&&!S.done;L++,S=_.next()){T.index>L?(w=T,T=null):w=T.sibling;var N=d(u,T,S.value,M);if(N===null){T===null&&(T=w);break}t&&T&&N.alternate===null&&e(u,T),v=s(N,v,L),P===null?D=N:P.sibling=N,P=N,T=w}if(S.done)return n(u,T),Rt&&Ir(u,L),D;if(T===null){for(;!S.done;L++,S=_.next())S=h(u,S.value,M),S!==null&&(v=s(S,v,L),P===null?D=S:P.sibling=S,P=S);return Rt&&Ir(u,L),D}for(T=i(u,T);!S.done;L++,S=_.next())S=p(T,u,L,S.value,M),S!==null&&(t&&S.alternate!==null&&T.delete(S.key===null?L:S.key),v=s(S,v,L),P===null?D=S:P.sibling=S,P=S);return t&&T.forEach(function(F){return e(u,F)}),Rt&&Ir(u,L),D}function g(u,v,_,M){if(typeof _=="object"&&_!==null&&_.type===As&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case Lo:e:{for(var D=_.key,P=v;P!==null;){if(P.key===D){if(D=_.type,D===As){if(P.tag===7){n(u,P.sibling),v=r(P,_.props.children),v.return=u,u=v;break e}}else if(P.elementType===D||typeof D=="object"&&D!==null&&D.$$typeof===nr&&Op(D)===P.type){n(u,P.sibling),v=r(P,_.props),v.ref=Ea(u,P,_),v.return=u,u=v;break e}n(u,P);break}else e(u,P);P=P.sibling}_.type===As?(v=jr(_.props.children,u.mode,M,_.key),v.return=u,u=v):(M=Dl(_.type,_.key,_.props,null,u.mode,M),M.ref=Ea(u,v,_),M.return=u,u=M)}return a(u);case ws:e:{for(P=_.key;v!==null;){if(v.key===P)if(v.tag===4&&v.stateNode.containerInfo===_.containerInfo&&v.stateNode.implementation===_.implementation){n(u,v.sibling),v=r(v,_.children||[]),v.return=u,u=v;break e}else{n(u,v);break}else e(u,v);v=v.sibling}v=gu(_,u.mode,M),v.return=u,u=v}return a(u);case nr:return P=_._init,g(u,v,P(_._payload),M)}if(Ia(_))return m(u,v,_,M);if(xa(_))return x(u,v,_,M);Vo(u,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,v!==null&&v.tag===6?(n(u,v.sibling),v=r(v,_),v.return=u,u=v):(n(u,v),v=mu(_,u.mode,M),v.return=u,u=v),a(u)):n(u,v)}return g}var Zs=hv(!0),pv=hv(!1),Jl=wr(null),$l=null,Ns=null,lh=null;function ch(){lh=Ns=$l=null}function uh(t){var e=Jl.current;Tt(Jl),t._currentValue=e}function Df(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Hs(t,e){$l=t,lh=Ns=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(xn=!0),t.firstContext=null)}function Yn(t){var e=t._currentValue;if(lh!==t)if(t={context:t,memoizedValue:e,next:null},Ns===null){if($l===null)throw Error(Ne(308));Ns=t,$l.dependencies={lanes:0,firstContext:t}}else Ns=Ns.next=t;return e}var Vr=null;function fh(t){Vr===null?Vr=[t]:Vr.push(t)}function mv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,fh(e)):(n.next=r.next,r.next=n),e.interleaved=n,zi(t,i)}function zi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var ir=!1;function dh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function gv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ui(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function mr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,pt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,zi(t,n)}return r=i.interleaved,r===null?(e.next=e,fh(i)):(e.next=r.next,r.next=e),i.interleaved=e,zi(t,n)}function Tl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Qd(t,n)}}function kp(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function ec(t,e,n,i){var r=t.updateQueue;ir=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==a&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;a=0,f=c=l=null,o=s;do{var d=o.lane,p=o.eventTime;if((i&d)===d){f!==null&&(f=f.next={eventTime:p,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var m=t,x=o;switch(d=e,p=n,x.tag){case 1:if(m=x.payload,typeof m=="function"){h=m.call(p,h,d);break e}h=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=x.payload,d=typeof m=="function"?m.call(p,h,d):m,d==null)break e;h=Lt({},h,d);break e;case 2:ir=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[o]:d.push(o))}else p={eventTime:p,lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=p,l=h):f=f.next=p,a|=d;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;d=o,o=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(f===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Qr|=a,t.lanes=a,t.memoizedState=h}}function Bp(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(Ne(191,r));r.call(i)}}}var Mo={},vi=wr(Mo),lo=wr(Mo),co=wr(Mo);function Gr(t){if(t===Mo)throw Error(Ne(174));return t}function hh(t,e){switch(wt(co,e),wt(lo,t),wt(vi,Mo),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:df(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=df(e,t)}Tt(vi),wt(vi,e)}function Ks(){Tt(vi),Tt(lo),Tt(co)}function vv(t){Gr(co.current);var e=Gr(vi.current),n=df(e,t.type);e!==n&&(wt(lo,t),wt(vi,n))}function ph(t){lo.current===t&&(Tt(vi),Tt(lo))}var bt=wr(0);function tc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var cu=[];function mh(){for(var t=0;t<cu.length;t++)cu[t]._workInProgressVersionPrimary=null;cu.length=0}var Rl=ji.ReactCurrentDispatcher,uu=ji.ReactCurrentBatchConfig,Kr=0,Pt=null,Ht=null,jt=null,nc=!1,Wa=!1,uo=0,ny=0;function tn(){throw Error(Ne(321))}function gh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!ci(t[n],e[n]))return!1;return!0}function vh(t,e,n,i,r,s){if(Kr=s,Pt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Rl.current=t===null||t.memoizedState===null?ay:oy,t=n(i,r),Wa){s=0;do{if(Wa=!1,uo=0,25<=s)throw Error(Ne(301));s+=1,jt=Ht=null,e.updateQueue=null,Rl.current=ly,t=n(i,r)}while(Wa)}if(Rl.current=ic,e=Ht!==null&&Ht.next!==null,Kr=0,jt=Ht=Pt=null,nc=!1,e)throw Error(Ne(300));return t}function xh(){var t=uo!==0;return uo=0,t}function di(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return jt===null?Pt.memoizedState=jt=t:jt=jt.next=t,jt}function qn(){if(Ht===null){var t=Pt.alternate;t=t!==null?t.memoizedState:null}else t=Ht.next;var e=jt===null?Pt.memoizedState:jt.next;if(e!==null)jt=e,Ht=t;else{if(t===null)throw Error(Ne(310));Ht=t,t={memoizedState:Ht.memoizedState,baseState:Ht.baseState,baseQueue:Ht.baseQueue,queue:Ht.queue,next:null},jt===null?Pt.memoizedState=jt=t:jt=jt.next=t}return jt}function fo(t,e){return typeof e=="function"?e(t):e}function fu(t){var e=qn(),n=e.queue;if(n===null)throw Error(Ne(311));n.lastRenderedReducer=t;var i=Ht,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var f=c.lane;if((Kr&f)===f)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var h={lane:f,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=h,a=i):l=l.next=h,Pt.lanes|=f,Qr|=f}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,ci(i,e.memoizedState)||(xn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Pt.lanes|=s,Qr|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function du(t){var e=qn(),n=e.queue;if(n===null)throw Error(Ne(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);ci(s,e.memoizedState)||(xn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function xv(){}function _v(t,e){var n=Pt,i=qn(),r=e(),s=!ci(i.memoizedState,r);if(s&&(i.memoizedState=r,xn=!0),i=i.queue,_h(Sv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||jt!==null&&jt.memoizedState.tag&1){if(n.flags|=2048,ho(9,Mv.bind(null,n,i,r,e),void 0,null),Yt===null)throw Error(Ne(349));Kr&30||yv(n,e,r)}return r}function yv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Pt.updateQueue,e===null?(e={lastEffect:null,stores:null},Pt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Mv(t,e,n,i){e.value=n,e.getSnapshot=i,Ev(e)&&wv(t)}function Sv(t,e,n){return n(function(){Ev(e)&&wv(t)})}function Ev(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!ci(t,n)}catch{return!0}}function wv(t){var e=zi(t,1);e!==null&&oi(e,t,1,-1)}function zp(t){var e=di();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:fo,lastRenderedState:t},e.queue=t,t=t.dispatch=sy.bind(null,Pt,t),[e.memoizedState,t]}function ho(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Pt.updateQueue,e===null?(e={lastEffect:null,stores:null},Pt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Av(){return qn().memoizedState}function Cl(t,e,n,i){var r=di();Pt.flags|=t,r.memoizedState=ho(1|e,n,void 0,i===void 0?null:i)}function Mc(t,e,n,i){var r=qn();i=i===void 0?null:i;var s=void 0;if(Ht!==null){var a=Ht.memoizedState;if(s=a.destroy,i!==null&&gh(i,a.deps)){r.memoizedState=ho(e,n,s,i);return}}Pt.flags|=t,r.memoizedState=ho(1|e,n,s,i)}function Hp(t,e){return Cl(8390656,8,t,e)}function _h(t,e){return Mc(2048,8,t,e)}function Tv(t,e){return Mc(4,2,t,e)}function Rv(t,e){return Mc(4,4,t,e)}function Cv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function bv(t,e,n){return n=n!=null?n.concat([t]):null,Mc(4,4,Cv.bind(null,e,t),n)}function yh(){}function Pv(t,e){var n=qn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&gh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Lv(t,e){var n=qn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&gh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Dv(t,e,n){return Kr&21?(ci(n,e)||(n=O0(),Pt.lanes|=n,Qr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,xn=!0),t.memoizedState=n)}function iy(t,e){var n=vt;vt=n!==0&&4>n?n:4,t(!0);var i=uu.transition;uu.transition={};try{t(!1),e()}finally{vt=n,uu.transition=i}}function Nv(){return qn().memoizedState}function ry(t,e,n){var i=vr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Iv(t))Fv(e,n);else if(n=mv(t,e,n,i),n!==null){var r=dn();oi(n,t,i,r),Uv(n,e,i)}}function sy(t,e,n){var i=vr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Iv(t))Fv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,ci(o,a)){var l=e.interleaved;l===null?(r.next=r,fh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=mv(t,e,r,i),n!==null&&(r=dn(),oi(n,t,i,r),Uv(n,e,i))}}function Iv(t){var e=t.alternate;return t===Pt||e!==null&&e===Pt}function Fv(t,e){Wa=nc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Uv(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Qd(t,n)}}var ic={readContext:Yn,useCallback:tn,useContext:tn,useEffect:tn,useImperativeHandle:tn,useInsertionEffect:tn,useLayoutEffect:tn,useMemo:tn,useReducer:tn,useRef:tn,useState:tn,useDebugValue:tn,useDeferredValue:tn,useTransition:tn,useMutableSource:tn,useSyncExternalStore:tn,useId:tn,unstable_isNewReconciler:!1},ay={readContext:Yn,useCallback:function(t,e){return di().memoizedState=[t,e===void 0?null:e],t},useContext:Yn,useEffect:Hp,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Cl(4194308,4,Cv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Cl(4194308,4,t,e)},useInsertionEffect:function(t,e){return Cl(4,2,t,e)},useMemo:function(t,e){var n=di();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=di();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=ry.bind(null,Pt,t),[i.memoizedState,t]},useRef:function(t){var e=di();return t={current:t},e.memoizedState=t},useState:zp,useDebugValue:yh,useDeferredValue:function(t){return di().memoizedState=t},useTransition:function(){var t=zp(!1),e=t[0];return t=iy.bind(null,t[1]),di().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Pt,r=di();if(Rt){if(n===void 0)throw Error(Ne(407));n=n()}else{if(n=e(),Yt===null)throw Error(Ne(349));Kr&30||yv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Hp(Sv.bind(null,i,s,t),[t]),i.flags|=2048,ho(9,Mv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=di(),e=Yt.identifierPrefix;if(Rt){var n=Ni,i=Di;n=(i&~(1<<32-ai(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=uo++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=ny++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},oy={readContext:Yn,useCallback:Pv,useContext:Yn,useEffect:_h,useImperativeHandle:bv,useInsertionEffect:Tv,useLayoutEffect:Rv,useMemo:Lv,useReducer:fu,useRef:Av,useState:function(){return fu(fo)},useDebugValue:yh,useDeferredValue:function(t){var e=qn();return Dv(e,Ht.memoizedState,t)},useTransition:function(){var t=fu(fo)[0],e=qn().memoizedState;return[t,e]},useMutableSource:xv,useSyncExternalStore:_v,useId:Nv,unstable_isNewReconciler:!1},ly={readContext:Yn,useCallback:Pv,useContext:Yn,useEffect:_h,useImperativeHandle:bv,useInsertionEffect:Tv,useLayoutEffect:Rv,useMemo:Lv,useReducer:du,useRef:Av,useState:function(){return du(fo)},useDebugValue:yh,useDeferredValue:function(t){var e=qn();return Ht===null?e.memoizedState=t:Dv(e,Ht.memoizedState,t)},useTransition:function(){var t=du(fo)[0],e=qn().memoizedState;return[t,e]},useMutableSource:xv,useSyncExternalStore:_v,useId:Nv,unstable_isNewReconciler:!1};function $n(t,e){if(t&&t.defaultProps){e=Lt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Nf(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Lt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Sc={isMounted:function(t){return(t=t._reactInternals)?ns(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=dn(),r=vr(t),s=Ui(i,r);s.payload=e,n!=null&&(s.callback=n),e=mr(t,s,r),e!==null&&(oi(e,t,r,i),Tl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=dn(),r=vr(t),s=Ui(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=mr(t,s,r),e!==null&&(oi(e,t,r,i),Tl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=dn(),i=vr(t),r=Ui(n,i);r.tag=2,e!=null&&(r.callback=e),e=mr(t,r,i),e!==null&&(oi(e,t,i,n),Tl(e,t,i))}};function Vp(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!ro(n,i)||!ro(r,s):!0}function Ov(t,e,n){var i=!1,r=Sr,s=e.contextType;return typeof s=="object"&&s!==null?s=Yn(s):(r=yn(e)?qr:on.current,i=e.contextTypes,s=(i=i!=null)?Ys(t,r):Sr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Sc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Gp(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Sc.enqueueReplaceState(e,e.state,null)}function If(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},dh(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Yn(s):(s=yn(e)?qr:on.current,r.context=Ys(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Nf(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Sc.enqueueReplaceState(r,r.state,null),ec(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Qs(t,e){try{var n="",i=e;do n+=U_(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function hu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Ff(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var cy=typeof WeakMap=="function"?WeakMap:Map;function kv(t,e,n){n=Ui(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){sc||(sc=!0,Xf=i),Ff(t,e)},n}function Bv(t,e,n){n=Ui(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Ff(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Ff(t,e),typeof i!="function"&&(gr===null?gr=new Set([this]):gr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function Wp(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new cy;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=Ey.bind(null,t,e,n),e.then(t,t))}function Xp(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function jp(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Ui(-1,1),e.tag=2,mr(n,e,1))),n.lanes|=1),t)}var uy=ji.ReactCurrentOwner,xn=!1;function un(t,e,n,i){e.child=t===null?pv(e,null,n,i):Zs(e,t.child,n,i)}function Yp(t,e,n,i,r){n=n.render;var s=e.ref;return Hs(e,r),i=vh(t,e,n,i,s,r),n=xh(),t!==null&&!xn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Hi(t,e,r)):(Rt&&n&&sh(e),e.flags|=1,un(t,e,i,r),e.child)}function qp(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Ch(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,zv(t,e,s,i,r)):(t=Dl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:ro,n(a,i)&&t.ref===e.ref)return Hi(t,e,r)}return e.flags|=1,t=xr(s,i),t.ref=e.ref,t.return=e,e.child=t}function zv(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(ro(s,i)&&t.ref===e.ref)if(xn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(xn=!0);else return e.lanes=t.lanes,Hi(t,e,r)}return Uf(t,e,n,i,r)}function Hv(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},wt(Fs,Cn),Cn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,wt(Fs,Cn),Cn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,wt(Fs,Cn),Cn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,wt(Fs,Cn),Cn|=i;return un(t,e,r,n),e.child}function Vv(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Uf(t,e,n,i,r){var s=yn(n)?qr:on.current;return s=Ys(e,s),Hs(e,r),n=vh(t,e,n,i,s,r),i=xh(),t!==null&&!xn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Hi(t,e,r)):(Rt&&i&&sh(e),e.flags|=1,un(t,e,n,r),e.child)}function Zp(t,e,n,i,r){if(yn(n)){var s=!0;Zl(e)}else s=!1;if(Hs(e,r),e.stateNode===null)bl(t,e),Ov(e,n,i),If(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=n.contextType;typeof c=="object"&&c!==null?c=Yn(c):(c=yn(n)?qr:on.current,c=Ys(e,c));var f=n.getDerivedStateFromProps,h=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function";h||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&Gp(e,a,i,c),ir=!1;var d=e.memoizedState;a.state=d,ec(e,i,a,r),l=e.memoizedState,o!==i||d!==l||_n.current||ir?(typeof f=="function"&&(Nf(e,n,f,i),l=e.memoizedState),(o=ir||Vp(e,n,o,i,d,l,c))?(h||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,gv(t,e),o=e.memoizedProps,c=e.type===e.elementType?o:$n(e.type,o),a.props=c,h=e.pendingProps,d=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=Yn(l):(l=yn(n)?qr:on.current,l=Ys(e,l));var p=n.getDerivedStateFromProps;(f=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==h||d!==l)&&Gp(e,a,i,l),ir=!1,d=e.memoizedState,a.state=d,ec(e,i,a,r);var m=e.memoizedState;o!==h||d!==m||_n.current||ir?(typeof p=="function"&&(Nf(e,n,p,i),m=e.memoizedState),(c=ir||Vp(e,n,c,i,d,m,l)||!1)?(f||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,m,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,m,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),a.props=i,a.state=m,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return Of(t,e,n,i,s,r)}function Of(t,e,n,i,r,s){Vv(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&Ip(e,n,!1),Hi(t,e,s);i=e.stateNode,uy.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=Zs(e,t.child,null,s),e.child=Zs(e,null,o,s)):un(t,e,o,s),e.memoizedState=i.state,r&&Ip(e,n,!0),e.child}function Gv(t){var e=t.stateNode;e.pendingContext?Np(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Np(t,e.context,!1),hh(t,e.containerInfo)}function Kp(t,e,n,i,r){return qs(),oh(r),e.flags|=256,un(t,e,n,i),e.child}var kf={dehydrated:null,treeContext:null,retryLane:0};function Bf(t){return{baseLanes:t,cachePool:null,transitions:null}}function Wv(t,e,n){var i=e.pendingProps,r=bt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),wt(bt,r&1),t===null)return Lf(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Ac(a,i,0,null),t=jr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Bf(n),e.memoizedState=kf,t):Mh(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return fy(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=xr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=xr(o,s):(s=jr(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?Bf(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=kf,i}return s=t.child,t=s.sibling,i=xr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Mh(t,e){return e=Ac({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Go(t,e,n,i){return i!==null&&oh(i),Zs(e,t.child,null,n),t=Mh(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function fy(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=hu(Error(Ne(422))),Go(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Ac({mode:"visible",children:i.children},r,0,null),s=jr(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Zs(e,t.child,null,a),e.child.memoizedState=Bf(a),e.memoizedState=kf,s);if(!(e.mode&1))return Go(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(Ne(419)),i=hu(s,i,void 0),Go(t,e,a,i)}if(o=(a&t.childLanes)!==0,xn||o){if(i=Yt,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,zi(t,r),oi(i,t,r,-1))}return Rh(),i=hu(Error(Ne(421))),Go(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=wy.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,bn=pr(r.nextSibling),Pn=e,Rt=!0,ti=null,t!==null&&(Hn[Vn++]=Di,Hn[Vn++]=Ni,Hn[Vn++]=Zr,Di=t.id,Ni=t.overflow,Zr=e),e=Mh(e,i.children),e.flags|=4096,e)}function Qp(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Df(t.return,e,n)}function pu(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function Xv(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(un(t,e,i.children,n),i=bt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Qp(t,n,e);else if(t.tag===19)Qp(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(wt(bt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&tc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),pu(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&tc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}pu(e,!0,n,null,s);break;case"together":pu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function bl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Hi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Qr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(Ne(153));if(e.child!==null){for(t=e.child,n=xr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=xr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function dy(t,e,n){switch(e.tag){case 3:Gv(e),qs();break;case 5:vv(e);break;case 1:yn(e.type)&&Zl(e);break;case 4:hh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;wt(Jl,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(wt(bt,bt.current&1),e.flags|=128,null):n&e.child.childLanes?Wv(t,e,n):(wt(bt,bt.current&1),t=Hi(t,e,n),t!==null?t.sibling:null);wt(bt,bt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return Xv(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),wt(bt,bt.current),i)break;return null;case 22:case 23:return e.lanes=0,Hv(t,e,n)}return Hi(t,e,n)}var jv,zf,Yv,qv;jv=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};zf=function(){};Yv=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Gr(vi.current);var s=null;switch(n){case"input":r=lf(t,r),i=lf(t,i),s=[];break;case"select":r=Lt({},r,{value:void 0}),i=Lt({},i,{value:void 0}),s=[];break;case"textarea":r=ff(t,r),i=ff(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Yl)}hf(n,i);var a;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Qa.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Qa.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&At("scroll",t),s||o===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};qv=function(t,e,n,i){n!==i&&(e.flags|=4)};function wa(t,e){if(!Rt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function nn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function hy(t,e,n){var i=e.pendingProps;switch(ah(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return nn(e),null;case 1:return yn(e.type)&&ql(),nn(e),null;case 3:return i=e.stateNode,Ks(),Tt(_n),Tt(on),mh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Ho(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ti!==null&&(qf(ti),ti=null))),zf(t,e),nn(e),null;case 5:ph(e);var r=Gr(co.current);if(n=e.type,t!==null&&e.stateNode!=null)Yv(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Ne(166));return nn(e),null}if(t=Gr(vi.current),Ho(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[mi]=e,i[oo]=s,t=(e.mode&1)!==0,n){case"dialog":At("cancel",i),At("close",i);break;case"iframe":case"object":case"embed":At("load",i);break;case"video":case"audio":for(r=0;r<Ua.length;r++)At(Ua[r],i);break;case"source":At("error",i);break;case"img":case"image":case"link":At("error",i),At("load",i);break;case"details":At("toggle",i);break;case"input":ap(i,s),At("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},At("invalid",i);break;case"textarea":lp(i,s),At("invalid",i)}hf(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&zo(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&zo(i.textContent,o,t),r=["children",""+o]):Qa.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&At("scroll",i)}switch(n){case"input":Do(i),op(i,s,!0);break;case"textarea":Do(i),cp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Yl)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=S0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[mi]=e,t[oo]=i,jv(t,e,!1,!1),e.stateNode=t;e:{switch(a=pf(n,i),n){case"dialog":At("cancel",t),At("close",t),r=i;break;case"iframe":case"object":case"embed":At("load",t),r=i;break;case"video":case"audio":for(r=0;r<Ua.length;r++)At(Ua[r],t);r=i;break;case"source":At("error",t),r=i;break;case"img":case"image":case"link":At("error",t),At("load",t),r=i;break;case"details":At("toggle",t),r=i;break;case"input":ap(t,i),r=lf(t,i),At("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Lt({},i,{value:void 0}),At("invalid",t);break;case"textarea":lp(t,i),r=ff(t,i),At("invalid",t);break;default:r=i}hf(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?A0(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&E0(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Ja(t,l):typeof l=="number"&&Ja(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Qa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&At("scroll",t):l!=null&&Xd(t,s,l,a))}switch(n){case"input":Do(t),op(t,i,!1);break;case"textarea":Do(t),cp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Mr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Os(t,!!i.multiple,s,!1):i.defaultValue!=null&&Os(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Yl)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return nn(e),null;case 6:if(t&&e.stateNode!=null)qv(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Ne(166));if(n=Gr(co.current),Gr(vi.current),Ho(e)){if(i=e.stateNode,n=e.memoizedProps,i[mi]=e,(s=i.nodeValue!==n)&&(t=Pn,t!==null))switch(t.tag){case 3:zo(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&zo(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[mi]=e,e.stateNode=i}return nn(e),null;case 13:if(Tt(bt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Rt&&bn!==null&&e.mode&1&&!(e.flags&128))dv(),qs(),e.flags|=98560,s=!1;else if(s=Ho(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(Ne(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Ne(317));s[mi]=e}else qs(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;nn(e),s=!1}else ti!==null&&(qf(ti),ti=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||bt.current&1?Vt===0&&(Vt=3):Rh())),e.updateQueue!==null&&(e.flags|=4),nn(e),null);case 4:return Ks(),zf(t,e),t===null&&so(e.stateNode.containerInfo),nn(e),null;case 10:return uh(e.type._context),nn(e),null;case 17:return yn(e.type)&&ql(),nn(e),null;case 19:if(Tt(bt),s=e.memoizedState,s===null)return nn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)wa(s,!1);else{if(Vt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=tc(t),a!==null){for(e.flags|=128,wa(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return wt(bt,bt.current&1|2),e.child}t=t.sibling}s.tail!==null&&It()>Js&&(e.flags|=128,i=!0,wa(s,!1),e.lanes=4194304)}else{if(!i)if(t=tc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),wa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Rt)return nn(e),null}else 2*It()-s.renderingStartTime>Js&&n!==1073741824&&(e.flags|=128,i=!0,wa(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=It(),e.sibling=null,n=bt.current,wt(bt,i?n&1|2:n&1),e):(nn(e),null);case 22:case 23:return Th(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Cn&1073741824&&(nn(e),e.subtreeFlags&6&&(e.flags|=8192)):nn(e),null;case 24:return null;case 25:return null}throw Error(Ne(156,e.tag))}function py(t,e){switch(ah(e),e.tag){case 1:return yn(e.type)&&ql(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ks(),Tt(_n),Tt(on),mh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return ph(e),null;case 13:if(Tt(bt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Ne(340));qs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Tt(bt),null;case 4:return Ks(),null;case 10:return uh(e.type._context),null;case 22:case 23:return Th(),null;case 24:return null;default:return null}}var Wo=!1,an=!1,my=typeof WeakSet=="function"?WeakSet:Set,qe=null;function Is(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Nt(t,e,i)}else n.current=null}function Hf(t,e,n){try{n()}catch(i){Nt(t,e,i)}}var Jp=!1;function gy(t,e){if(wf=Wl,t=$0(),rh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,c=0,f=0,h=t,d=null;t:for(;;){for(var p;h!==n||r!==0&&h.nodeType!==3||(o=a+r),h!==s||i!==0&&h.nodeType!==3||(l=a+i),h.nodeType===3&&(a+=h.nodeValue.length),(p=h.firstChild)!==null;)d=h,h=p;for(;;){if(h===t)break t;if(d===n&&++c===r&&(o=a),d===s&&++f===i&&(l=a),(p=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=p}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Af={focusedElem:t,selectionRange:n},Wl=!1,qe=e;qe!==null;)if(e=qe,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,qe=t;else for(;qe!==null;){e=qe;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var x=m.memoizedProps,g=m.memoizedState,u=e.stateNode,v=u.getSnapshotBeforeUpdate(e.elementType===e.type?x:$n(e.type,x),g);u.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Ne(163))}}catch(M){Nt(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,qe=t;break}qe=e.return}return m=Jp,Jp=!1,m}function Xa(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Hf(e,n,s)}r=r.next}while(r!==i)}}function Ec(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Vf(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Zv(t){var e=t.alternate;e!==null&&(t.alternate=null,Zv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[mi],delete e[oo],delete e[Cf],delete e[J1],delete e[$1])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Kv(t){return t.tag===5||t.tag===3||t.tag===4}function $p(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Kv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Gf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Yl));else if(i!==4&&(t=t.child,t!==null))for(Gf(t,e,n),t=t.sibling;t!==null;)Gf(t,e,n),t=t.sibling}function Wf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Wf(t,e,n),t=t.sibling;t!==null;)Wf(t,e,n),t=t.sibling}var Jt=null,ei=!1;function qi(t,e,n){for(n=n.child;n!==null;)Qv(t,e,n),n=n.sibling}function Qv(t,e,n){if(gi&&typeof gi.onCommitFiberUnmount=="function")try{gi.onCommitFiberUnmount(mc,n)}catch{}switch(n.tag){case 5:an||Is(n,e);case 6:var i=Jt,r=ei;Jt=null,qi(t,e,n),Jt=i,ei=r,Jt!==null&&(ei?(t=Jt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Jt.removeChild(n.stateNode));break;case 18:Jt!==null&&(ei?(t=Jt,n=n.stateNode,t.nodeType===8?ou(t.parentNode,n):t.nodeType===1&&ou(t,n),no(t)):ou(Jt,n.stateNode));break;case 4:i=Jt,r=ei,Jt=n.stateNode.containerInfo,ei=!0,qi(t,e,n),Jt=i,ei=r;break;case 0:case 11:case 14:case 15:if(!an&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&Hf(n,e,a),r=r.next}while(r!==i)}qi(t,e,n);break;case 1:if(!an&&(Is(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){Nt(n,e,o)}qi(t,e,n);break;case 21:qi(t,e,n);break;case 22:n.mode&1?(an=(i=an)||n.memoizedState!==null,qi(t,e,n),an=i):qi(t,e,n);break;default:qi(t,e,n)}}function em(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new my),e.forEach(function(i){var r=Ay.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Zn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:Jt=o.stateNode,ei=!1;break e;case 3:Jt=o.stateNode.containerInfo,ei=!0;break e;case 4:Jt=o.stateNode.containerInfo,ei=!0;break e}o=o.return}if(Jt===null)throw Error(Ne(160));Qv(s,a,r),Jt=null,ei=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Nt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Jv(e,t),e=e.sibling}function Jv(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Zn(e,t),fi(t),i&4){try{Xa(3,t,t.return),Ec(3,t)}catch(x){Nt(t,t.return,x)}try{Xa(5,t,t.return)}catch(x){Nt(t,t.return,x)}}break;case 1:Zn(e,t),fi(t),i&512&&n!==null&&Is(n,n.return);break;case 5:if(Zn(e,t),fi(t),i&512&&n!==null&&Is(n,n.return),t.flags&32){var r=t.stateNode;try{Ja(r,"")}catch(x){Nt(t,t.return,x)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&y0(r,s),pf(o,a);var c=pf(o,s);for(a=0;a<l.length;a+=2){var f=l[a],h=l[a+1];f==="style"?A0(r,h):f==="dangerouslySetInnerHTML"?E0(r,h):f==="children"?Ja(r,h):Xd(r,f,h,c)}switch(o){case"input":cf(r,s);break;case"textarea":M0(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Os(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?Os(r,!!s.multiple,s.defaultValue,!0):Os(r,!!s.multiple,s.multiple?[]:"",!1))}r[oo]=s}catch(x){Nt(t,t.return,x)}}break;case 6:if(Zn(e,t),fi(t),i&4){if(t.stateNode===null)throw Error(Ne(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(x){Nt(t,t.return,x)}}break;case 3:if(Zn(e,t),fi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{no(e.containerInfo)}catch(x){Nt(t,t.return,x)}break;case 4:Zn(e,t),fi(t);break;case 13:Zn(e,t),fi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(wh=It())),i&4&&em(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(an=(c=an)||f,Zn(e,t),an=c):Zn(e,t),fi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!f&&t.mode&1)for(qe=t,f=t.child;f!==null;){for(h=qe=f;qe!==null;){switch(d=qe,p=d.child,d.tag){case 0:case 11:case 14:case 15:Xa(4,d,d.return);break;case 1:Is(d,d.return);var m=d.stateNode;if(typeof m.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(x){Nt(i,n,x)}}break;case 5:Is(d,d.return);break;case 22:if(d.memoizedState!==null){nm(h);continue}}p!==null?(p.return=d,qe=p):nm(h)}f=f.sibling}e:for(f=null,h=t;;){if(h.tag===5){if(f===null){f=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=h.stateNode,l=h.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=w0("display",a))}catch(x){Nt(t,t.return,x)}}}else if(h.tag===6){if(f===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(x){Nt(t,t.return,x)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;f===h&&(f=null),h=h.return}f===h&&(f=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Zn(e,t),fi(t),i&4&&em(t);break;case 21:break;default:Zn(e,t),fi(t)}}function fi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Kv(n)){var i=n;break e}n=n.return}throw Error(Ne(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ja(r,""),i.flags&=-33);var s=$p(t);Wf(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=$p(t);Gf(t,o,a);break;default:throw Error(Ne(161))}}catch(l){Nt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function vy(t,e,n){qe=t,$v(t)}function $v(t,e,n){for(var i=(t.mode&1)!==0;qe!==null;){var r=qe,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Wo;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||an;o=Wo;var c=an;if(Wo=a,(an=l)&&!c)for(qe=r;qe!==null;)a=qe,l=a.child,a.tag===22&&a.memoizedState!==null?im(r):l!==null?(l.return=a,qe=l):im(r);for(;s!==null;)qe=s,$v(s),s=s.sibling;qe=r,Wo=o,an=c}tm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,qe=s):tm(t)}}function tm(t){for(;qe!==null;){var e=qe;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:an||Ec(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!an)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:$n(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Bp(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Bp(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var f=c.memoizedState;if(f!==null){var h=f.dehydrated;h!==null&&no(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Ne(163))}an||e.flags&512&&Vf(e)}catch(d){Nt(e,e.return,d)}}if(e===t){qe=null;break}if(n=e.sibling,n!==null){n.return=e.return,qe=n;break}qe=e.return}}function nm(t){for(;qe!==null;){var e=qe;if(e===t){qe=null;break}var n=e.sibling;if(n!==null){n.return=e.return,qe=n;break}qe=e.return}}function im(t){for(;qe!==null;){var e=qe;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Ec(4,e)}catch(l){Nt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Nt(e,r,l)}}var s=e.return;try{Vf(e)}catch(l){Nt(e,s,l)}break;case 5:var a=e.return;try{Vf(e)}catch(l){Nt(e,a,l)}}}catch(l){Nt(e,e.return,l)}if(e===t){qe=null;break}var o=e.sibling;if(o!==null){o.return=e.return,qe=o;break}qe=e.return}}var xy=Math.ceil,rc=ji.ReactCurrentDispatcher,Sh=ji.ReactCurrentOwner,jn=ji.ReactCurrentBatchConfig,pt=0,Yt=null,Bt=null,$t=0,Cn=0,Fs=wr(0),Vt=0,po=null,Qr=0,wc=0,Eh=0,ja=null,vn=null,wh=0,Js=1/0,Ci=null,sc=!1,Xf=null,gr=null,Xo=!1,cr=null,ac=0,Ya=0,jf=null,Pl=-1,Ll=0;function dn(){return pt&6?It():Pl!==-1?Pl:Pl=It()}function vr(t){return t.mode&1?pt&2&&$t!==0?$t&-$t:ty.transition!==null?(Ll===0&&(Ll=O0()),Ll):(t=vt,t!==0||(t=window.event,t=t===void 0?16:W0(t.type)),t):1}function oi(t,e,n,i){if(50<Ya)throw Ya=0,jf=null,Error(Ne(185));xo(t,n,i),(!(pt&2)||t!==Yt)&&(t===Yt&&(!(pt&2)&&(wc|=n),Vt===4&&sr(t,$t)),Mn(t,i),n===1&&pt===0&&!(e.mode&1)&&(Js=It()+500,yc&&Ar()))}function Mn(t,e){var n=t.callbackNode;t1(t,e);var i=Gl(t,t===Yt?$t:0);if(i===0)n!==null&&dp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&dp(n),e===1)t.tag===0?ey(rm.bind(null,t)):cv(rm.bind(null,t)),K1(function(){!(pt&6)&&Ar()}),n=null;else{switch(k0(i)){case 1:n=Kd;break;case 4:n=F0;break;case 16:n=Vl;break;case 536870912:n=U0;break;default:n=Vl}n=ox(n,ex.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function ex(t,e){if(Pl=-1,Ll=0,pt&6)throw Error(Ne(327));var n=t.callbackNode;if(Vs()&&t.callbackNode!==n)return null;var i=Gl(t,t===Yt?$t:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=oc(t,i);else{e=i;var r=pt;pt|=2;var s=nx();(Yt!==t||$t!==e)&&(Ci=null,Js=It()+500,Xr(t,e));do try{My();break}catch(o){tx(t,o)}while(!0);ch(),rc.current=s,pt=r,Bt!==null?e=0:(Yt=null,$t=0,e=Vt)}if(e!==0){if(e===2&&(r=_f(t),r!==0&&(i=r,e=Yf(t,r))),e===1)throw n=po,Xr(t,0),sr(t,i),Mn(t,It()),n;if(e===6)sr(t,i);else{if(r=t.current.alternate,!(i&30)&&!_y(r)&&(e=oc(t,i),e===2&&(s=_f(t),s!==0&&(i=s,e=Yf(t,s))),e===1))throw n=po,Xr(t,0),sr(t,i),Mn(t,It()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(Ne(345));case 2:Fr(t,vn,Ci);break;case 3:if(sr(t,i),(i&130023424)===i&&(e=wh+500-It(),10<e)){if(Gl(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){dn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Rf(Fr.bind(null,t,vn,Ci),e);break}Fr(t,vn,Ci);break;case 4:if(sr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-ai(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=It()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*xy(i/1960))-i,10<i){t.timeoutHandle=Rf(Fr.bind(null,t,vn,Ci),i);break}Fr(t,vn,Ci);break;case 5:Fr(t,vn,Ci);break;default:throw Error(Ne(329))}}}return Mn(t,It()),t.callbackNode===n?ex.bind(null,t):null}function Yf(t,e){var n=ja;return t.current.memoizedState.isDehydrated&&(Xr(t,e).flags|=256),t=oc(t,e),t!==2&&(e=vn,vn=n,e!==null&&qf(e)),t}function qf(t){vn===null?vn=t:vn.push.apply(vn,t)}function _y(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!ci(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function sr(t,e){for(e&=~Eh,e&=~wc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-ai(e),i=1<<n;t[n]=-1,e&=~i}}function rm(t){if(pt&6)throw Error(Ne(327));Vs();var e=Gl(t,0);if(!(e&1))return Mn(t,It()),null;var n=oc(t,e);if(t.tag!==0&&n===2){var i=_f(t);i!==0&&(e=i,n=Yf(t,i))}if(n===1)throw n=po,Xr(t,0),sr(t,e),Mn(t,It()),n;if(n===6)throw Error(Ne(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Fr(t,vn,Ci),Mn(t,It()),null}function Ah(t,e){var n=pt;pt|=1;try{return t(e)}finally{pt=n,pt===0&&(Js=It()+500,yc&&Ar())}}function Jr(t){cr!==null&&cr.tag===0&&!(pt&6)&&Vs();var e=pt;pt|=1;var n=jn.transition,i=vt;try{if(jn.transition=null,vt=1,t)return t()}finally{vt=i,jn.transition=n,pt=e,!(pt&6)&&Ar()}}function Th(){Cn=Fs.current,Tt(Fs)}function Xr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,Z1(n)),Bt!==null)for(n=Bt.return;n!==null;){var i=n;switch(ah(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&ql();break;case 3:Ks(),Tt(_n),Tt(on),mh();break;case 5:ph(i);break;case 4:Ks();break;case 13:Tt(bt);break;case 19:Tt(bt);break;case 10:uh(i.type._context);break;case 22:case 23:Th()}n=n.return}if(Yt=t,Bt=t=xr(t.current,null),$t=Cn=e,Vt=0,po=null,Eh=wc=Qr=0,vn=ja=null,Vr!==null){for(e=0;e<Vr.length;e++)if(n=Vr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}Vr=null}return t}function tx(t,e){do{var n=Bt;try{if(ch(),Rl.current=ic,nc){for(var i=Pt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}nc=!1}if(Kr=0,jt=Ht=Pt=null,Wa=!1,uo=0,Sh.current=null,n===null||n.return===null){Vt=1,po=e,Bt=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=$t,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,f=o,h=f.tag;if(!(f.mode&1)&&(h===0||h===11||h===15)){var d=f.alternate;d?(f.updateQueue=d.updateQueue,f.memoizedState=d.memoizedState,f.lanes=d.lanes):(f.updateQueue=null,f.memoizedState=null)}var p=Xp(a);if(p!==null){p.flags&=-257,jp(p,a,o,s,e),p.mode&1&&Wp(s,c,e),e=p,l=c;var m=e.updateQueue;if(m===null){var x=new Set;x.add(l),e.updateQueue=x}else m.add(l);break e}else{if(!(e&1)){Wp(s,c,e),Rh();break e}l=Error(Ne(426))}}else if(Rt&&o.mode&1){var g=Xp(a);if(g!==null){!(g.flags&65536)&&(g.flags|=256),jp(g,a,o,s,e),oh(Qs(l,o));break e}}s=l=Qs(l,o),Vt!==4&&(Vt=2),ja===null?ja=[s]:ja.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var u=kv(s,l,e);kp(s,u);break e;case 1:o=l;var v=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(gr===null||!gr.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=Bv(s,o,e);kp(s,M);break e}}s=s.return}while(s!==null)}rx(n)}catch(D){e=D,Bt===n&&n!==null&&(Bt=n=n.return);continue}break}while(!0)}function nx(){var t=rc.current;return rc.current=ic,t===null?ic:t}function Rh(){(Vt===0||Vt===3||Vt===2)&&(Vt=4),Yt===null||!(Qr&268435455)&&!(wc&268435455)||sr(Yt,$t)}function oc(t,e){var n=pt;pt|=2;var i=nx();(Yt!==t||$t!==e)&&(Ci=null,Xr(t,e));do try{yy();break}catch(r){tx(t,r)}while(!0);if(ch(),pt=n,rc.current=i,Bt!==null)throw Error(Ne(261));return Yt=null,$t=0,Vt}function yy(){for(;Bt!==null;)ix(Bt)}function My(){for(;Bt!==null&&!j_();)ix(Bt)}function ix(t){var e=ax(t.alternate,t,Cn);t.memoizedProps=t.pendingProps,e===null?rx(t):Bt=e,Sh.current=null}function rx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=py(n,e),n!==null){n.flags&=32767,Bt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Vt=6,Bt=null;return}}else if(n=hy(n,e,Cn),n!==null){Bt=n;return}if(e=e.sibling,e!==null){Bt=e;return}Bt=e=t}while(e!==null);Vt===0&&(Vt=5)}function Fr(t,e,n){var i=vt,r=jn.transition;try{jn.transition=null,vt=1,Sy(t,e,n,i)}finally{jn.transition=r,vt=i}return null}function Sy(t,e,n,i){do Vs();while(cr!==null);if(pt&6)throw Error(Ne(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(Ne(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(n1(t,s),t===Yt&&(Bt=Yt=null,$t=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Xo||(Xo=!0,ox(Vl,function(){return Vs(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=jn.transition,jn.transition=null;var a=vt;vt=1;var o=pt;pt|=4,Sh.current=null,gy(t,n),Jv(n,t),V1(Af),Wl=!!wf,Af=wf=null,t.current=n,vy(n),Y_(),pt=o,vt=a,jn.transition=s}else t.current=n;if(Xo&&(Xo=!1,cr=t,ac=r),s=t.pendingLanes,s===0&&(gr=null),K_(n.stateNode),Mn(t,It()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(sc)throw sc=!1,t=Xf,Xf=null,t;return ac&1&&t.tag!==0&&Vs(),s=t.pendingLanes,s&1?t===jf?Ya++:(Ya=0,jf=t):Ya=0,Ar(),null}function Vs(){if(cr!==null){var t=k0(ac),e=jn.transition,n=vt;try{if(jn.transition=null,vt=16>t?16:t,cr===null)var i=!1;else{if(t=cr,cr=null,ac=0,pt&6)throw Error(Ne(331));var r=pt;for(pt|=4,qe=t.current;qe!==null;){var s=qe,a=s.child;if(qe.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(qe=c;qe!==null;){var f=qe;switch(f.tag){case 0:case 11:case 15:Xa(8,f,s)}var h=f.child;if(h!==null)h.return=f,qe=h;else for(;qe!==null;){f=qe;var d=f.sibling,p=f.return;if(Zv(f),f===c){qe=null;break}if(d!==null){d.return=p,qe=d;break}qe=p}}}var m=s.alternate;if(m!==null){var x=m.child;if(x!==null){m.child=null;do{var g=x.sibling;x.sibling=null,x=g}while(x!==null)}}qe=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,qe=a;else e:for(;qe!==null;){if(s=qe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Xa(9,s,s.return)}var u=s.sibling;if(u!==null){u.return=s.return,qe=u;break e}qe=s.return}}var v=t.current;for(qe=v;qe!==null;){a=qe;var _=a.child;if(a.subtreeFlags&2064&&_!==null)_.return=a,qe=_;else e:for(a=v;qe!==null;){if(o=qe,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Ec(9,o)}}catch(D){Nt(o,o.return,D)}if(o===a){qe=null;break e}var M=o.sibling;if(M!==null){M.return=o.return,qe=M;break e}qe=o.return}}if(pt=r,Ar(),gi&&typeof gi.onPostCommitFiberRoot=="function")try{gi.onPostCommitFiberRoot(mc,t)}catch{}i=!0}return i}finally{vt=n,jn.transition=e}}return!1}function sm(t,e,n){e=Qs(n,e),e=kv(t,e,1),t=mr(t,e,1),e=dn(),t!==null&&(xo(t,1,e),Mn(t,e))}function Nt(t,e,n){if(t.tag===3)sm(t,t,n);else for(;e!==null;){if(e.tag===3){sm(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(gr===null||!gr.has(i))){t=Qs(n,t),t=Bv(e,t,1),e=mr(e,t,1),t=dn(),e!==null&&(xo(e,1,t),Mn(e,t));break}}e=e.return}}function Ey(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=dn(),t.pingedLanes|=t.suspendedLanes&n,Yt===t&&($t&n)===n&&(Vt===4||Vt===3&&($t&130023424)===$t&&500>It()-wh?Xr(t,0):Eh|=n),Mn(t,e)}function sx(t,e){e===0&&(t.mode&1?(e=Fo,Fo<<=1,!(Fo&130023424)&&(Fo=4194304)):e=1);var n=dn();t=zi(t,e),t!==null&&(xo(t,e,n),Mn(t,n))}function wy(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),sx(t,n)}function Ay(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(Ne(314))}i!==null&&i.delete(e),sx(t,n)}var ax;ax=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||_n.current)xn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return xn=!1,dy(t,e,n);xn=!!(t.flags&131072)}else xn=!1,Rt&&e.flags&1048576&&uv(e,Ql,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;bl(t,e),t=e.pendingProps;var r=Ys(e,on.current);Hs(e,n),r=vh(null,e,i,t,r,n);var s=xh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,yn(i)?(s=!0,Zl(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,dh(e),r.updater=Sc,e.stateNode=r,r._reactInternals=e,If(e,i,t,n),e=Of(null,e,i,!0,s,n)):(e.tag=0,Rt&&s&&sh(e),un(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(bl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=Ry(i),t=$n(i,t),r){case 0:e=Uf(null,e,i,t,n);break e;case 1:e=Zp(null,e,i,t,n);break e;case 11:e=Yp(null,e,i,t,n);break e;case 14:e=qp(null,e,i,$n(i.type,t),n);break e}throw Error(Ne(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:$n(i,r),Uf(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:$n(i,r),Zp(t,e,i,r,n);case 3:e:{if(Gv(e),t===null)throw Error(Ne(387));i=e.pendingProps,s=e.memoizedState,r=s.element,gv(t,e),ec(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Qs(Error(Ne(423)),e),e=Kp(t,e,i,n,r);break e}else if(i!==r){r=Qs(Error(Ne(424)),e),e=Kp(t,e,i,n,r);break e}else for(bn=pr(e.stateNode.containerInfo.firstChild),Pn=e,Rt=!0,ti=null,n=pv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(qs(),i===r){e=Hi(t,e,n);break e}un(t,e,i,n)}e=e.child}return e;case 5:return vv(e),t===null&&Lf(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,Tf(i,r)?a=null:s!==null&&Tf(i,s)&&(e.flags|=32),Vv(t,e),un(t,e,a,n),e.child;case 6:return t===null&&Lf(e),null;case 13:return Wv(t,e,n);case 4:return hh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Zs(e,null,i,n):un(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:$n(i,r),Yp(t,e,i,r,n);case 7:return un(t,e,e.pendingProps,n),e.child;case 8:return un(t,e,e.pendingProps.children,n),e.child;case 12:return un(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,wt(Jl,i._currentValue),i._currentValue=a,s!==null)if(ci(s.value,a)){if(s.children===r.children&&!_n.current){e=Hi(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Ui(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var f=c.pending;f===null?l.next=l:(l.next=f.next,f.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Df(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(Ne(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Df(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}un(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Hs(e,n),r=Yn(r),i=i(r),e.flags|=1,un(t,e,i,n),e.child;case 14:return i=e.type,r=$n(i,e.pendingProps),r=$n(i.type,r),qp(t,e,i,r,n);case 15:return zv(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:$n(i,r),bl(t,e),e.tag=1,yn(i)?(t=!0,Zl(e)):t=!1,Hs(e,n),Ov(e,i,r),If(e,i,r,n),Of(null,e,i,!0,t,n);case 19:return Xv(t,e,n);case 22:return Hv(t,e,n)}throw Error(Ne(156,e.tag))};function ox(t,e){return I0(t,e)}function Ty(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(t,e,n,i){return new Ty(t,e,n,i)}function Ch(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ry(t){if(typeof t=="function")return Ch(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Yd)return 11;if(t===qd)return 14}return 2}function xr(t,e){var n=t.alternate;return n===null?(n=Wn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Dl(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")Ch(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case As:return jr(n.children,r,s,e);case jd:a=8,r|=8;break;case rf:return t=Wn(12,n,e,r|2),t.elementType=rf,t.lanes=s,t;case sf:return t=Wn(13,n,e,r),t.elementType=sf,t.lanes=s,t;case af:return t=Wn(19,n,e,r),t.elementType=af,t.lanes=s,t;case v0:return Ac(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case m0:a=10;break e;case g0:a=9;break e;case Yd:a=11;break e;case qd:a=14;break e;case nr:a=16,i=null;break e}throw Error(Ne(130,t==null?t:typeof t,""))}return e=Wn(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function jr(t,e,n,i){return t=Wn(7,t,i,e),t.lanes=n,t}function Ac(t,e,n,i){return t=Wn(22,t,i,e),t.elementType=v0,t.lanes=n,t.stateNode={isHidden:!1},t}function mu(t,e,n){return t=Wn(6,t,null,e),t.lanes=n,t}function gu(t,e,n){return e=Wn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function Cy(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Kc(0),this.expirationTimes=Kc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Kc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function bh(t,e,n,i,r,s,a,o,l){return t=new Cy(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Wn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},dh(s),t}function by(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ws,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function lx(t){if(!t)return Sr;t=t._reactInternals;e:{if(ns(t)!==t||t.tag!==1)throw Error(Ne(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(yn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Ne(171))}if(t.tag===1){var n=t.type;if(yn(n))return lv(t,n,e)}return e}function cx(t,e,n,i,r,s,a,o,l){return t=bh(n,i,!0,t,r,s,a,o,l),t.context=lx(null),n=t.current,i=dn(),r=vr(n),s=Ui(i,r),s.callback=e??null,mr(n,s,r),t.current.lanes=r,xo(t,r,i),Mn(t,i),t}function Tc(t,e,n,i){var r=e.current,s=dn(),a=vr(r);return n=lx(n),e.context===null?e.context=n:e.pendingContext=n,e=Ui(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=mr(r,e,a),t!==null&&(oi(t,r,a,s),Tl(t,r,a)),a}function lc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function am(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Ph(t,e){am(t,e),(t=t.alternate)&&am(t,e)}function Py(){return null}var ux=typeof reportError=="function"?reportError:function(t){console.error(t)};function Lh(t){this._internalRoot=t}Rc.prototype.render=Lh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Ne(409));Tc(t,e,null,null)};Rc.prototype.unmount=Lh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Jr(function(){Tc(null,t,null,null)}),e[Bi]=null}};function Rc(t){this._internalRoot=t}Rc.prototype.unstable_scheduleHydration=function(t){if(t){var e=H0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<rr.length&&e!==0&&e<rr[n].priority;n++);rr.splice(n,0,t),n===0&&G0(t)}};function Dh(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Cc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function om(){}function Ly(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=lc(a);s.call(c)}}var a=cx(e,i,t,0,null,!1,!1,"",om);return t._reactRootContainer=a,t[Bi]=a.current,so(t.nodeType===8?t.parentNode:t),Jr(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=lc(l);o.call(c)}}var l=bh(t,0,!1,null,null,!1,!1,"",om);return t._reactRootContainer=l,t[Bi]=l.current,so(t.nodeType===8?t.parentNode:t),Jr(function(){Tc(e,l,n,i)}),l}function bc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=lc(a);o.call(l)}}Tc(e,a,t,r)}else a=Ly(n,e,t,r,i);return lc(a)}B0=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Fa(e.pendingLanes);n!==0&&(Qd(e,n|1),Mn(e,It()),!(pt&6)&&(Js=It()+500,Ar()))}break;case 13:Jr(function(){var i=zi(t,1);if(i!==null){var r=dn();oi(i,t,1,r)}}),Ph(t,1)}};Jd=function(t){if(t.tag===13){var e=zi(t,134217728);if(e!==null){var n=dn();oi(e,t,134217728,n)}Ph(t,134217728)}};z0=function(t){if(t.tag===13){var e=vr(t),n=zi(t,e);if(n!==null){var i=dn();oi(n,t,e,i)}Ph(t,e)}};H0=function(){return vt};V0=function(t,e){var n=vt;try{return vt=t,e()}finally{vt=n}};gf=function(t,e,n){switch(e){case"input":if(cf(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=_c(i);if(!r)throw Error(Ne(90));_0(i),cf(i,r)}}}break;case"textarea":M0(t,n);break;case"select":e=n.value,e!=null&&Os(t,!!n.multiple,e,!1)}};C0=Ah;b0=Jr;var Dy={usingClientEntryPoint:!1,Events:[yo,bs,_c,T0,R0,Ah]},Aa={findFiberByHostInstance:Hr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ny={bundleType:Aa.bundleType,version:Aa.version,rendererPackageName:Aa.rendererPackageName,rendererConfig:Aa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ji.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=D0(t),t===null?null:t.stateNode},findFiberByHostInstance:Aa.findFiberByHostInstance||Py,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var jo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!jo.isDisabled&&jo.supportsFiber)try{mc=jo.inject(Ny),gi=jo}catch{}}Nn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Dy;Nn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Dh(e))throw Error(Ne(200));return by(t,e,null,n)};Nn.createRoot=function(t,e){if(!Dh(t))throw Error(Ne(299));var n=!1,i="",r=ux;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=bh(t,1,!1,null,null,n,!1,i,r),t[Bi]=e.current,so(t.nodeType===8?t.parentNode:t),new Lh(e)};Nn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Ne(188)):(t=Object.keys(t).join(","),Error(Ne(268,t)));return t=D0(e),t=t===null?null:t.stateNode,t};Nn.flushSync=function(t){return Jr(t)};Nn.hydrate=function(t,e,n){if(!Cc(e))throw Error(Ne(200));return bc(null,t,e,!0,n)};Nn.hydrateRoot=function(t,e,n){if(!Dh(t))throw Error(Ne(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=ux;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=cx(e,null,t,1,n??null,r,!1,s,a),t[Bi]=e.current,so(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Rc(e)};Nn.render=function(t,e,n){if(!Cc(e))throw Error(Ne(200));return bc(null,t,e,!1,n)};Nn.unmountComponentAtNode=function(t){if(!Cc(t))throw Error(Ne(40));return t._reactRootContainer?(Jr(function(){bc(null,null,t,!1,function(){t._reactRootContainer=null,t[Bi]=null})}),!0):!1};Nn.unstable_batchedUpdates=Ah;Nn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Cc(n))throw Error(Ne(200));if(t==null||t._reactInternals===void 0)throw Error(Ne(38));return bc(t,e,n,!1,i)};Nn.version="18.3.1-next-f1338f8080-20240426";function fx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(fx)}catch(t){console.error(t)}}fx(),f0.exports=Nn;var dx=f0.exports,lm=dx;tf.createRoot=lm.createRoot,tf.hydrateRoot=lm.hydrateRoot;const Iy=typeof window>"u"?Pe.useEffect:Pe.useLayoutEffect,Fy={dark:{"--gn-frame":"rgba(38, 35, 46, 0.66)","--gn-frame-edge":"rgba(255, 255, 255, 0.08)","--gn-frame-highlight":"rgba(255, 255, 255, 0.07)","--gn-frame-shadow":"0 22px 44px -20px rgba(0, 0, 0, 0.8), 0 6px 16px -8px rgba(0, 0, 0, 0.5)","--gn-ink":"#f4f4f5","--gn-muted":"rgba(244, 244, 245, 0.62)"},light:{"--gn-frame":"rgba(240, 240, 243, 0.8)","--gn-frame-edge":"rgba(24, 24, 27, 0.07)","--gn-frame-highlight":"rgba(255, 255, 255, 0.95)","--gn-frame-shadow":"0 22px 44px -22px rgba(24, 24, 27, 0.3), 0 6px 16px -10px rgba(24, 24, 27, 0.16)","--gn-ink":"#27272a","--gn-muted":"rgba(39, 39, 42, 0.62)"}},vu={dark:{color:"#f4f4f5",hover:"rgba(255, 255, 255, 0.08)",shadow:.4},light:{color:"#27272a",hover:"rgba(24, 24, 27, 0.06)",shadow:.2}},cm={sm:"gooey-nav--sm",md:"gooey-nav--md",lg:"gooey-nav--lg"},Uy=[{label:"Home",href:"#"},{label:"Work",href:"#"},{label:"About",href:"#"},{label:"Contact",href:"#"}],Pi=32,cc=4,An=72,Oy=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,ky=`#version 300 es
precision highp float;

uniform vec2 uSize;
uniform float uRatio;
uniform vec4 uPills[${cc}];
uniform vec4 uHover;
uniform vec4 uDrops[${Pi}];
uniform vec2 uTails[${Pi}];
uniform vec3 uTints[${Pi}];
uniform int uCount;
uniform float uSmooth;
uniform vec3 uPill;
uniform vec4 uHoverColor;
uniform float uShadow;

out vec4 outColor;

float sdPill(vec2 p, vec4 box) {
  vec2 extent = max(box.zw, vec2(0.0));
  float r = min(extent.x, extent.y);
  vec2 q = abs(p - box.xy) - extent + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float sdCapsule(vec2 p, vec2 a, vec2 b, float r) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
  return length(pa - ba * h) - r;
}

vec4 blend(vec4 a, vec4 b, float k) {
  float h = clamp(0.5 + 0.5 * (b.w - a.w) / k, 0.0, 1.0);
  return vec4(mix(b.rgb, a.rgb, h), mix(b.w, a.w, h) - k * h * (1.0 - h));
}

vec4 field(vec2 p) {
  vec4 shape = vec4(uPill, 1e5);
  for (int i = 0; i < ${cc}; i++) {
    vec4 pill = uPills[i];
    if (pill.z <= 0.0) continue;
    shape = blend(shape, vec4(uPill, sdPill(p, pill)), uSmooth);
  }
  for (int i = 0; i < ${Pi}; i++) {
    if (i >= uCount) break;
    vec4 drop = uDrops[i];
    if (drop.z <= 0.0) continue;
    float d = sdCapsule(p, drop.xy, drop.xy - uTails[i], drop.z);
    if (d > shape.w + uSmooth) continue;
    shape = blend(shape, vec4(uTints[i], d), uSmooth);
  }
  return shape;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uRatio - gl_FragCoord.y) / uRatio;
  vec4 shape = field(p);
  float d = shape.w;
  float aa = max(fwidth(d), 0.35);
  float body = clamp(0.5 - d / aa, 0.0, 1.0);

  vec2 grad = vec2(dFdx(d), -dFdy(d));
  vec2 n = length(grad) > 0.0001 ? normalize(grad) : vec2(0.0, 1.0);
  float rim = (1.0 - smoothstep(0.0, 1.6, -d)) * max(0.0, -n.y) * 0.3;
  vec3 fill = mix(shape.rgb, vec3(1.0), rim) * (1.0 - 0.06 * max(0.0, n.y) * (1.0 - smoothstep(0.0, 6.0, -d)));

  float lifted = field(p - vec2(0.0, 3.0)).w;
  float shadow = (1.0 - smoothstep(-3.0, 9.0, lifted)) * uShadow * (1.0 - body);

  float hover = clamp(0.5 - sdPill(p, uHover) / aa, 0.0, 1.0) * uHoverColor.a;

  vec4 color = vec4(0.0, 0.0, 0.0, shadow);
  color = vec4(uHoverColor.rgb * hover, hover) + color * (1.0 - hover);
  color = vec4(fill * body, body) + color * (1.0 - body);
  outColor = color;
}
`,xu=t=>{const e=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(t).trim());if(e){const i=e[1].length===3?e[1].replace(/./g,r=>r+r):e[1];return[0,2,4].map(r=>parseInt(i.slice(r,r+2),16)/255).concat(1)}const n=/rgba?\(([^)]+)\)/i.exec(String(t));if(n){const i=n[1].split(",").map(r=>parseFloat(r));return[i[0]/255,i[1]/255,i[2]/255,i[3]??1]}return[1,1,1,1]},By=t=>.2126*t[0]+.7152*t[1]+.0722*t[2]>.55?"#18161d":"#ffffff",Ms=t=>Math.min(1,Math.max(0,t)),zy=t=>{const e=Ms(t);return e<.5?4*e*e*e:1-(-2*e+2)**3/2},um=(t,e,n,i,r)=>{const s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i},Hy=(t,e,n,i)=>{if(n<=.5||i<=.5)return"";const r=Math.min(n,i)/2;return`M${t+r},${e}H${t+n-r}A${r},${r} 0 0 1 ${t+n},${e+r}V${e+i-r}A${r},${r} 0 0 1 ${t+n-r},${e+i}H${t+r}A${r},${r} 0 0 1 ${t},${e+i-r}V${e+r}A${r},${r} 0 0 1 ${t+r},${e}Z`},fm=(t,e,n)=>{const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i},Vy=["uSize","uRatio","uPills","uHover","uDrops","uTails","uTints","uCount","uSmooth","uPill","uHoverColor","uShadow"],Gy=t=>{const e=t.createProgram();if(t.attachShader(e,fm(t,t.VERTEX_SHADER,Oy)),t.attachShader(e,fm(t,t.FRAGMENT_SHADER,ky)),t.linkProgram(e),!t.getProgramParameter(e,t.LINK_STATUS))return t.deleteProgram(e),null;const n=Object.fromEntries(Vy.map(r=>[r,t.getUniformLocation(e,r)])),i=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,i),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),{program:e,uniforms:n,buffer:i,position:t.getAttribLocation(e,"aPosition")}},Wy=({items:t=Uy,initialActiveIndex:e=0,activeIndex:n,onChange:i,theme:r="dark",color:s,activeTextColor:a,colors:o=[],size:l="md",frame:c=!0,animationTime:f=600,particleCount:h=15,timeVariance:d=300,spread:p=56,gooeyness:m=.5,wobble:x=.5,hoverEffect:g=!0,className:u="",style:v})=>{const[_,M]=Pe.useState(e),D=Math.min(Math.max(0,n??_),Math.max(0,t.length-1)),P=Pe.useRef(null),T=Pe.useRef(null),L=Pe.useRef(null),w=Pe.useRef(null),S=Pe.useRef(null),N=Pe.useRef(null),F=Pe.useRef(D);F.current=D;const I=r==="light"?"light":"dark",O=s||vu[I].color,q=xu(O),z={animationTime:f,particleCount:h,timeVariance:d,spread:p,gooeyness:m,wobble:x,hoverEffect:g,pillRgb:q,tints:o.map(xu),hoverRgb:xu(vu[I].hover),shadow:vu[I].shadow},X=Pe.useRef(z);X.current=z;const E=C=>{C!==D&&(n===void 0&&M(C),i==null||i(C,t[C]))};Iy(()=>{var ke;const C=P.current,Se=T.current,Ie=L.current,ee=w.current,me=S.current;if(!C||!Se||!Ie||!ee||!me)return;const we=window.matchMedia("(prefers-reduced-motion: reduce)").matches,re=Se.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),ue=re?Gy(re):null;me.style.display=ue?"none":"block",Se.style.display=ue?"block":"none";const Ae={width:0,height:0};let Me=[],je=-1;const ze=new Map,$e=[],B={x:0,y:0,w:0,h:0,alpha:0,index:-1},pe=new Float32Array(cc*4),ae=new Float32Array(Pi*4),ge=new Float32Array(Pi*2),xe=new Float32Array(Pi*3);let Fe=0,ye=0,b=!1;const y=()=>{const J=C.getBoundingClientRect(),Te=Math.min(window.devicePixelRatio||1,2);Ae.width=J.width,Ae.height=J.height;const U=J.width+An*2,ne=J.height+An*2;Object.assign(Se.style,{left:`${-An}px`,top:`${-An}px`,width:`${U}px`,height:`${ne}px`});const j=Math.max(1,Math.round(U*Te)),te=Math.max(1,Math.round(ne*Te));(Se.width!==j||Se.height!==te)&&(Se.width=j,Se.height=te),Me=Array.from(Ie.children).map(de=>{const ce=de.getBoundingClientRect();return{x:ce.left-J.left,y:ce.top-J.top,w:ce.width,h:ce.height}})},k=(J,Te,U)=>{const ne=(de,ce)=>{let ie=1e5;const Ee=Ce=>{const Xe=Ms(.5+.5*(Ce-ie)/U);ie=Ce+(ie-Ce)*Xe-U*Xe*(1-Xe)};for(const Ce of J){const Xe=Math.min(Ce.hw,Ce.hh),at=Math.abs(de-Ce.cx)-Ce.hw+Xe,ft=Math.abs(ce-Ce.cy)-Ce.hh+Xe;Ee(Math.hypot(Math.max(at,0),Math.max(ft,0))+Math.min(Math.max(at,ft),0)-Xe)}for(const Ce of Te){const Xe=de-Ce.x,at=ce-Ce.y,ft=-Ce.tx,He=-Ce.ty,Ve=ft*ft+He*He,tt=Ve>1e-4?Ms((Xe*ft+at*He)/Ve):0,Ut=Math.hypot(Xe-ft*tt,at-He*tt)-Ce.r;Ut>ie+U||Ee(Ut)}return ie},te=[];for(let de=0;de<Ae.height;de+=1){const ce=de+.5;let ie=ne(0,ce),Ee=ie<0?0:null;for(let Ce=2;Ce<=Ae.width+2;Ce+=2){const Xe=ne(Math.min(Ce,Ae.width),ce);if(ie<0!=Xe<0){const at=Ce-2+2*ie/(ie-Xe);Xe<0?Ee=at:Ee!==null&&(te.push(`M${Ee.toFixed(1)},${de}H${at.toFixed(1)}V${de+1}H${Ee.toFixed(1)}Z`),Ee=null)}ie=Xe}Ee!==null&&te.push(`M${Ee.toFixed(1)},${de}H${Ae.width}V${de+1}H${Ee.toFixed(1)}Z`)}return te.join("")},V=J=>(ze.has(J)||ze.set(J,{mass:0,scale:0,velocity:0,outgoing:0}),ze.get(J)),Y=(J,Te)=>{const U=Me[J];if(!U||Te<=.002)return null;const ne=U.h*Math.min(1.08,.42+.58*Math.sqrt(Math.max(0,Te))),j=Math.max(ne,U.w*Math.max(0,Te)**.75);return{x:U.x+U.w/2-j/2,y:U.y+U.h/2-ne/2,w:j,h:ne}},G=(J,Te,U,ne)=>{const j=X.current,te=Me[Te];if(!te)return;const de=Math.max(0,j.spread),ce=te.x+te.w/2+(Math.random()-.5)*te.w*.45,ie=te.y+te.h/2+(Math.random()-.5)*te.h*.2,Ee=Math.max(.15,j.animationTime/1e3),Ce=(Math.random()-.5)*(Math.max(0,j.timeVariance)/1e3),Xe=Math.max(.15,Ee*(.62+Math.random()*.32)+Ce*.6),at=Math.random()*Math.PI*2,ft=Math.random()*Math.PI*2,He=de*(.7+Math.random()*.6),Ve=de*(.55+Math.random()*.55),tt=Math.min(Xe/3,.12);J.index=Te,J.start=U,J.duration=Xe,J.path=[J.x,J.y,ne?J.x+Math.cos(at)*He*1.6:J.x+J.vx*tt,ne?J.y+Math.sin(at)*He*1.6:J.y+J.vy*tt,ce+Math.cos(ft)*Ve*1.5,ie+Math.sin(ft)*Ve*1.5,ce,ie]},ve=(J,Te,U)=>{const ne=X.current,j=ze.get(J),te=Me[J];if(!j||!te||!Me[Te])return;const de=j.mass-j.outgoing;if(de<=.002)return;const ce=Pi-$e.length,ie=Math.min(ce,Math.max(1,Math.round(Math.max(1,ne.particleCount)*de)));if(ie<=0)return;const Ee=Math.max(.15,ne.animationTime/1e3)*.16;for(let Ce=0;Ce<ie;Ce++){const Xe=de/ie;j.outgoing+=Xe,$e.push({x:te.x+te.w/2+(Math.random()-.5)*te.w*.6,y:te.y+te.h/2+(Math.random()-.5)*te.h*.3,vx:0,vy:0,mass:Xe,size:.8+Math.random()*.4,given:0,source:J,index:Te,leave:U+Math.random()*Ee*1e3,emerged:0,absorbed:0,state:"waiting",tint:ne.tints.length?ne.tints[Math.floor(Math.random()*ne.tints.length)]:null})}},he=()=>{var at,ft;const J=X.current,Te=((at=Me[je])==null?void 0:at.h)??((ft=Me[0])==null?void 0:ft.h)??36,U=Te*(.18+.5*Ms(J.gooeyness)),ne=[],j=[];for(const[He,Ve]of ze){const tt=Y(He,Ve.scale);tt&&ne.push({cx:tt.x+tt.w/2,cy:tt.y+tt.h/2,hw:tt.w/2,hh:tt.h/2})}for(const He of $e){if(He.state==="waiting")continue;const Ve=.26*Te*He.size*Math.min(He.emerged,1-He.absorbed);if(Ve<=.05)continue;const tt=Math.hypot(He.vx,He.vy),Ut=Math.min(Ve*1.1,tt*.018);j.push({x:He.x,y:He.y,r:Ve,tx:tt>.01?He.vx/tt*Ut:0,ty:tt>.01?He.vy/tt*Ut:0,tint:He.tint})}if(ne.length===1&&!j.length){const He=ne[0];ee.style.clipPath=`path('${Hy(He.cx-He.hw,He.cy-He.hh,He.hw*2,He.hh*2)}')`}else ee.style.clipPath=`path('${k(ne,j,U)||"M0,0Z"}')`;if(ee.style.visibility="visible",!ue||!re){const He=Y(je,1);He&&(me.style.transform=`translate(${He.x.toFixed(2)}px, ${He.y.toFixed(2)}px)`,me.style.width=`${He.w}px`,me.style.height=`${He.h}px`),me.style.opacity=He?"1":"0";return}let de=0;for(const He of ne){if(de>=cc)break;pe[de*4]=He.cx+An,pe[de*4+1]=He.cy+An,pe[de*4+2]=He.hw,pe[de*4+3]=He.hh,de+=1}pe.fill(0,de*4);let ce=0;for(const He of j){if(ce>=Pi)break;ae[ce*4]=He.x+An,ae[ce*4+1]=He.y+An,ae[ce*4+2]=He.r,ae[ce*4+3]=0,ge[ce*2]=He.tx,ge[ce*2+1]=He.ty;const Ve=He.tint||J.pillRgb;xe[ce*3]=Ve[0],xe[ce*3+1]=Ve[1],xe[ce*3+2]=Ve[2],ce+=1}const{program:ie,uniforms:Ee,buffer:Ce,position:Xe}=ue;re.viewport(0,0,Se.width,Se.height),re.clearColor(0,0,0,0),re.clear(re.COLOR_BUFFER_BIT),re.useProgram(ie),re.bindBuffer(re.ARRAY_BUFFER,Ce),re.enableVertexAttribArray(Xe),re.vertexAttribPointer(Xe,2,re.FLOAT,!1,0,0),re.uniform2f(Ee.uSize,Ae.width+An*2,Ae.height+An*2),re.uniform1f(Ee.uRatio,Se.width/Math.max(1,Ae.width+An*2)),re.uniform4fv(Ee.uPills,pe),re.uniform4f(Ee.uHover,B.x+An,B.y+An,B.w/2,B.h/2),re.uniform4fv(Ee.uDrops,ae),re.uniform2fv(Ee.uTails,ge),re.uniform3fv(Ee.uTints,xe),re.uniform1i(Ee.uCount,ce),re.uniform1f(Ee.uSmooth,U),re.uniform3f(Ee.uPill,J.pillRgb[0],J.pillRgb[1],J.pillRgb[2]),re.uniform4f(Ee.uHoverColor,J.hoverRgb[0],J.hoverRgb[1],J.hoverRgb[2],J.hoverRgb[3]*B.alpha),re.uniform1f(Ee.uShadow,J.shadow),re.drawArrays(re.TRIANGLE_STRIP,0,4)},_e=J=>{Fe=0;const Te=X.current,U=Math.min(.05,(J-ye)/1e3||0);ye=J;const ne=.09,j=.12;for(let He=$e.length-1;He>=0;He--){const Ve=$e[He];if(Ve.state==="waiting"){if(J<Ve.leave)continue;Ve.state="flying",G(Ve,Ve.index,J,!0)}if(Ve.state==="flying"){Ve.emerged=Math.min(1,Ve.emerged+U/ne);const tt=ze.get(Ve.source);if(tt&&Ve.given<Ve.mass){const W=Math.min(Ve.mass*(U/ne),Ve.mass-Ve.given);tt.mass=Math.max(0,tt.mass-W),tt.outgoing=Math.max(0,tt.outgoing-W),Ve.given+=W}const Ut=Ms((J-Ve.start)/1e3/Ve.duration),Fn=zy(Ut),[_i,mt,Ct,qt,Un,On,En,ha]=Ve.path,Tr=um(_i,Ct,Un,En,Fn),R=um(mt,qt,On,ha,Fn);U>0&&(Ve.vx=(Tr-Ve.x)/U,Ve.vy=(R-Ve.y)/U),Ve.x=Tr,Ve.y=R,Ut>=1&&(Ve.state="absorbing")}if(Ve.state==="absorbing"){const tt=Math.min(1-Ve.absorbed,U/j);Ve.absorbed+=tt,Ve.vx*=.8,Ve.vy*=.8;const Ut=V(Ve.index);Ut.mass=Math.min(1,Ut.mass+Ve.mass*tt),Ve.absorbed>=1&&$e.splice(He,1)}}const te=we?1:1-.72*Ms(Te.wobble),de=26,ce=Math.max(1,Math.ceil(U/(1/240))),ie=U/ce;for(const[He,Ve]of ze){for(let tt=0;tt<ce;tt++)Ve.velocity+=(de*de*(Ve.mass-Ve.scale)-2*te*de*Ve.velocity)*ie,Ve.scale+=Ve.velocity*ie;He!==je&&Ve.mass<=.002&&Ve.outgoing<=.002&&Math.abs(Ve.scale)<.004&&ze.delete(He)}if(B.index>=0&&Me[B.index]){const He=Me[B.index],Ve=1-Math.exp(-U/.06);B.x+=(He.x+He.w/2-B.x)*Ve,B.y+=(He.y+He.h/2-B.y)*Ve,B.w+=(He.w-B.w)*Ve,B.h+=(He.h-B.h)*Ve}const Ee=Te.hoverEffect&&B.index>=0&&B.index!==je?1:0;B.alpha+=(Ee-B.alpha)*(1-Math.exp(-U/.08)),he();const Ce=ze.get(je),Xe=$e.length===0&&ze.size===1&&Ce&&Math.abs(Ce.mass-Ce.scale)<8e-4&&Math.abs(Ce.velocity)<.004,at=Me[B.index],ft=Math.abs(Ee-B.alpha)>.003||at&&Math.abs(at.x+at.w/2-B.x)+Math.abs(at.w-B.w)>.1;!Xe||ft?Fe=requestAnimationFrame(_e):(Ce.mass=1,Ce.scale=1,Ce.velocity=0,B.alpha=Ee,he())},Ye=()=>{Fe||b||(ye=performance.now(),Fe=requestAnimationFrame(_e))},Z=J=>{ze.clear(),$e.length=0,je=J;const Te=V(J);Te.mass=1,Te.scale=1,Te.velocity=0,he()},fe=(J,Te)=>{if(J===je)return;if(!Me[J]||we||je<0){Z(J);return}const U=performance.now();je=J,V(J);for(const ne of $e)ne.index=J,ne.state==="flying"&&G(ne,J,U,!1),ne.state==="absorbing"&&(ne.state="flying",ne.mass*=1-ne.absorbed,ne.absorbed=0,G(ne,J,U,!1));for(const ne of[...ze.keys()])ne!==J&&ve(ne,J,U);Ye()},Re=J=>{const Te=J.target.closest("[data-gooey-index]");if(!Te||!Ie.contains(Te))return;const U=Number(Te.dataset.gooeyIndex),ne=Me[U];ne&&(B.alpha<.01&&(B.x=ne.x+ne.w/2,B.y=ne.y+ne.h/2,B.w=ne.w,B.h=ne.h),B.index=U,Ye())},Ue=()=>{B.index=-1,Ye()},De=new ResizeObserver(()=>{y(),$e.length?he():Z(je<0?F.current:je)});return De.observe(C),De.observe(Ie),Ie.addEventListener("pointerover",Re),Ie.addEventListener("pointerleave",Ue),y(),Z(F.current),(ke=document.fonts)==null||ke.ready.then(()=>{b||(y(),$e.length||Z(je))}),N.current={go:J=>fe(J),refresh:()=>{he(),Ye()}},()=>{b=!0,cancelAnimationFrame(Fe),De.disconnect(),Ie.removeEventListener("pointerover",Re),Ie.removeEventListener("pointerleave",Ue),re&&ue&&(re.deleteBuffer(ue.buffer),re.deleteProgram(ue.program)),re&&window.requestAnimationFrame(()=>{var J;Se.isConnected||(J=re.getExtension("WEBGL_lose_context"))==null||J.loseContext()}),N.current=null}},[t.length]),Pe.useEffect(()=>{var C;(C=N.current)==null||C.go(D)},[D]),Pe.useEffect(()=>{var C;(C=N.current)==null||C.refresh()},[O,I,m,l,c]);const H=a||By(q),$=C=>t.map((Se,Ie)=>{const ee=A.jsxs(A.Fragment,{children:[Se.icon&&A.jsx("span",{className:"gooey-nav__icon",children:Se.icon}),Se.label&&A.jsx("span",{className:"gooey-nav__label",children:Se.label})]});if(!C)return A.jsx("li",{className:"gooey-nav__item",children:A.jsx("span",{className:"gooey-nav__link",children:ee})},Ie);const me={className:"gooey-nav__link","aria-current":Ie===D?"page":void 0,onClick:we=>{(!Se.href||Se.href==="#")&&we.preventDefault(),E(Ie)}};return A.jsx("li",{className:"gooey-nav__item","data-gooey-index":Ie,"data-active":Ie===D?"":void 0,children:Se.href?A.jsx("a",{href:Se.href,...me,children:ee}):A.jsx("button",{type:"button",...me,children:ee})},Ie)});return A.jsxs("nav",{className:`gooey-nav ${cm[l]??cm.md}${c?" gooey-nav--framed":""} ${u}`.trim(),style:{...Fy[I],"--gn-pill":O,"--gn-active-ink":H,...v},children:[c&&A.jsx("span",{className:"gooey-nav__rim"}),A.jsxs("div",{ref:P,className:"gooey-nav__stage",children:[A.jsx("canvas",{ref:T,className:"gooey-nav__canvas","aria-hidden":"true"}),A.jsx("span",{ref:S,className:"gooey-nav__fallback","aria-hidden":"true"}),A.jsx("ul",{ref:L,className:"gooey-nav__list",children:$(!0)}),A.jsx("ul",{ref:w,className:"gooey-nav__list gooey-nav__list--active","aria-hidden":"true",children:$(!1)})]})]})};function qa(t){let e=t[0],n=t[1],i=t[2];return Math.sqrt(e*e+n*n+i*i)}function Zf(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t}function Xy(t,e,n,i){return t[0]=e,t[1]=n,t[2]=i,t}function dm(t,e,n){return t[0]=e[0]+n[0],t[1]=e[1]+n[1],t[2]=e[2]+n[2],t}function hm(t,e,n){return t[0]=e[0]-n[0],t[1]=e[1]-n[1],t[2]=e[2]-n[2],t}function jy(t,e,n){return t[0]=e[0]*n[0],t[1]=e[1]*n[1],t[2]=e[2]*n[2],t}function Yy(t,e,n){return t[0]=e[0]/n[0],t[1]=e[1]/n[1],t[2]=e[2]/n[2],t}function _u(t,e,n){return t[0]=e[0]*n,t[1]=e[1]*n,t[2]=e[2]*n,t}function qy(t,e){let n=e[0]-t[0],i=e[1]-t[1],r=e[2]-t[2];return Math.sqrt(n*n+i*i+r*r)}function Zy(t,e){let n=e[0]-t[0],i=e[1]-t[1],r=e[2]-t[2];return n*n+i*i+r*r}function pm(t){let e=t[0],n=t[1],i=t[2];return e*e+n*n+i*i}function Ky(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t}function Qy(t,e){return t[0]=1/e[0],t[1]=1/e[1],t[2]=1/e[2],t}function Kf(t,e){let n=e[0],i=e[1],r=e[2],s=n*n+i*i+r*r;return s>0&&(s=1/Math.sqrt(s)),t[0]=e[0]*s,t[1]=e[1]*s,t[2]=e[2]*s,t}function hx(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function mm(t,e,n){let i=e[0],r=e[1],s=e[2],a=n[0],o=n[1],l=n[2];return t[0]=r*l-s*o,t[1]=s*a-i*l,t[2]=i*o-r*a,t}function Jy(t,e,n,i){let r=e[0],s=e[1],a=e[2];return t[0]=r+i*(n[0]-r),t[1]=s+i*(n[1]-s),t[2]=a+i*(n[2]-a),t}function $y(t,e,n,i,r){const s=Math.exp(-i*r);let a=e[0],o=e[1],l=e[2];return t[0]=n[0]+(a-n[0])*s,t[1]=n[1]+(o-n[1])*s,t[2]=n[2]+(l-n[2])*s,t}function eM(t,e,n){let i=e[0],r=e[1],s=e[2],a=n[3]*i+n[7]*r+n[11]*s+n[15];return a=a||1,t[0]=(n[0]*i+n[4]*r+n[8]*s+n[12])/a,t[1]=(n[1]*i+n[5]*r+n[9]*s+n[13])/a,t[2]=(n[2]*i+n[6]*r+n[10]*s+n[14])/a,t}function tM(t,e,n){let i=e[0],r=e[1],s=e[2],a=n[3]*i+n[7]*r+n[11]*s+n[15];return a=a||1,t[0]=(n[0]*i+n[4]*r+n[8]*s)/a,t[1]=(n[1]*i+n[5]*r+n[9]*s)/a,t[2]=(n[2]*i+n[6]*r+n[10]*s)/a,t}function nM(t,e,n){let i=e[0],r=e[1],s=e[2];return t[0]=i*n[0]+r*n[3]+s*n[6],t[1]=i*n[1]+r*n[4]+s*n[7],t[2]=i*n[2]+r*n[5]+s*n[8],t}function iM(t,e,n){let i=e[0],r=e[1],s=e[2],a=n[0],o=n[1],l=n[2],c=n[3],f=o*s-l*r,h=l*i-a*s,d=a*r-o*i,p=o*d-l*h,m=l*f-a*d,x=a*h-o*f,g=c*2;return f*=g,h*=g,d*=g,p*=2,m*=2,x*=2,t[0]=i+f+p,t[1]=r+h+m,t[2]=s+d+x,t}const rM=function(){const t=[0,0,0],e=[0,0,0];return function(n,i){Zf(t,n),Zf(e,i),Kf(t,t),Kf(e,e);let r=hx(t,e);return r>1?0:r<-1?Math.PI:Math.acos(r)}}();function sM(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]}class ii extends Array{constructor(e=0,n=e,i=e){return super(e,n,i),this}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(e){this[0]=e}set y(e){this[1]=e}set z(e){this[2]=e}set(e,n=e,i=e){return e.length?this.copy(e):(Xy(this,e,n,i),this)}copy(e){return Zf(this,e),this}add(e,n){return n?dm(this,e,n):dm(this,this,e),this}sub(e,n){return n?hm(this,e,n):hm(this,this,e),this}multiply(e){return e.length?jy(this,this,e):_u(this,this,e),this}divide(e){return e.length?Yy(this,this,e):_u(this,this,1/e),this}inverse(e=this){return Qy(this,e),this}len(){return qa(this)}distance(e){return e?qy(this,e):qa(this)}squaredLen(){return pm(this)}squaredDistance(e){return e?Zy(this,e):pm(this)}negate(e=this){return Ky(this,e),this}cross(e,n){return n?mm(this,e,n):mm(this,this,e),this}scale(e){return _u(this,this,e),this}normalize(){return Kf(this,this),this}dot(e){return hx(this,e)}equals(e){return sM(this,e)}applyMatrix3(e){return nM(this,this,e),this}applyMatrix4(e){return eM(this,this,e),this}scaleRotateMatrix4(e){return tM(this,this,e),this}applyQuaternion(e){return iM(this,this,e),this}angle(e){return rM(this,e)}lerp(e,n){return Jy(this,this,e,n),this}smoothLerp(e,n,i){return $y(this,this,e,n,i),this}clone(){return new ii(this[0],this[1],this[2])}fromArray(e,n=0){return this[0]=e[n],this[1]=e[n+1],this[2]=e[n+2],this}toArray(e=[],n=0){return e[n]=this[0],e[n+1]=this[1],e[n+2]=this[2],e}transformDirection(e){const n=this[0],i=this[1],r=this[2];return this[0]=e[0]*n+e[4]*i+e[8]*r,this[1]=e[1]*n+e[5]*i+e[9]*r,this[2]=e[2]*n+e[6]*i+e[10]*r,this.normalize()}}const gm=new ii;let aM=1,oM=1,vm=!1;class px{constructor(e,n={}){e.canvas||console.error("gl not passed as first argument to Geometry"),this.gl=e,this.attributes=n,this.id=aM++,this.VAOs={},this.drawRange={start:0,count:0},this.instancedCount=0,this.gl.renderer.bindVertexArray(null),this.gl.renderer.currentGeometry=null,this.glState=this.gl.renderer.state;for(let i in n)this.addAttribute(i,n[i])}addAttribute(e,n){if(this.attributes[e]=n,n.id=oM++,n.size=n.size||1,n.type=n.type||(n.data.constructor===Float32Array?this.gl.FLOAT:n.data.constructor===Uint16Array?this.gl.UNSIGNED_SHORT:this.gl.UNSIGNED_INT),n.target=e==="index"?this.gl.ELEMENT_ARRAY_BUFFER:this.gl.ARRAY_BUFFER,n.normalized=n.normalized||!1,n.stride=n.stride||0,n.offset=n.offset||0,n.count=n.count||(n.stride?n.data.byteLength/n.stride:n.data.length/n.size),n.divisor=n.instanced||0,n.needsUpdate=!1,n.usage=n.usage||this.gl.STATIC_DRAW,n.buffer||this.updateAttribute(n),n.divisor){if(this.isInstanced=!0,this.instancedCount&&this.instancedCount!==n.count*n.divisor)return console.warn("geometry has multiple instanced buffers of different length"),this.instancedCount=Math.min(this.instancedCount,n.count*n.divisor);this.instancedCount=n.count*n.divisor}else e==="index"?this.drawRange.count=n.count:this.attributes.index||(this.drawRange.count=Math.max(this.drawRange.count,n.count))}updateAttribute(e){const n=!e.buffer;n&&(e.buffer=this.gl.createBuffer()),this.glState.boundBuffer!==e.buffer&&(this.gl.bindBuffer(e.target,e.buffer),this.glState.boundBuffer=e.buffer),n?this.gl.bufferData(e.target,e.data,e.usage):this.gl.bufferSubData(e.target,0,e.data),e.needsUpdate=!1}setIndex(e){this.addAttribute("index",e)}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}setInstancedCount(e){this.instancedCount=e}createVAO(e){this.VAOs[e.attributeOrder]=this.gl.renderer.createVertexArray(),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.bindAttributes(e)}bindAttributes(e){e.attributeLocations.forEach((n,{name:i,type:r})=>{if(!this.attributes[i]){console.warn(`active attribute ${i} not being supplied`);return}const s=this.attributes[i];this.gl.bindBuffer(s.target,s.buffer),this.glState.boundBuffer=s.buffer;let a=1;r===35674&&(a=2),r===35675&&(a=3),r===35676&&(a=4);const o=s.size/a,l=a===1?0:a*a*4,c=a===1?0:a*4;for(let f=0;f<a;f++)this.gl.vertexAttribPointer(n+f,o,s.type,s.normalized,s.stride+l,s.offset+f*c),this.gl.enableVertexAttribArray(n+f),this.gl.renderer.vertexAttribDivisor(n+f,s.divisor)}),this.attributes.index&&this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.attributes.index.buffer)}draw({program:e,mode:n=this.gl.TRIANGLES}){var r;this.gl.renderer.currentGeometry!==`${this.id}_${e.attributeOrder}`&&(this.VAOs[e.attributeOrder]||this.createVAO(e),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.gl.renderer.currentGeometry=`${this.id}_${e.attributeOrder}`),e.attributeLocations.forEach((s,{name:a})=>{const o=this.attributes[a];o.needsUpdate&&this.updateAttribute(o)});let i=2;((r=this.attributes.index)==null?void 0:r.type)===this.gl.UNSIGNED_INT&&(i=4),this.isInstanced?this.attributes.index?this.gl.renderer.drawElementsInstanced(n,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*i,this.instancedCount):this.gl.renderer.drawArraysInstanced(n,this.drawRange.start,this.drawRange.count,this.instancedCount):this.attributes.index?this.gl.drawElements(n,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*i):this.gl.drawArrays(n,this.drawRange.start,this.drawRange.count)}getPosition(){const e=this.attributes.position;if(e.data)return e;if(!vm)return console.warn("No position buffer data found to compute bounds"),vm=!0}computeBoundingBox(e){e||(e=this.getPosition());const n=e.data,i=e.size;this.bounds||(this.bounds={min:new ii,max:new ii,center:new ii,scale:new ii,radius:1/0});const r=this.bounds.min,s=this.bounds.max,a=this.bounds.center,o=this.bounds.scale;r.set(1/0),s.set(-1/0);for(let l=0,c=n.length;l<c;l+=i){const f=n[l],h=n[l+1],d=n[l+2];r.x=Math.min(f,r.x),r.y=Math.min(h,r.y),r.z=Math.min(d,r.z),s.x=Math.max(f,s.x),s.y=Math.max(h,s.y),s.z=Math.max(d,s.z)}o.sub(s,r),a.add(r,s).divide(2)}computeBoundingSphere(e){e||(e=this.getPosition());const n=e.data,i=e.size;this.bounds||this.computeBoundingBox(e);let r=0;for(let s=0,a=n.length;s<a;s+=i)gm.fromArray(n,s),r=Math.max(r,this.bounds.center.squaredDistance(gm));this.bounds.radius=Math.sqrt(r)}remove(){for(let e in this.VAOs)this.gl.renderer.deleteVertexArray(this.VAOs[e]),delete this.VAOs[e];for(let e in this.attributes)this.gl.deleteBuffer(this.attributes[e].buffer),delete this.attributes[e]}}let lM=1;const xm={};class _m{constructor(e,{vertex:n,fragment:i,uniforms:r={},transparent:s=!1,cullFace:a=e.BACK,frontFace:o=e.CCW,depthTest:l=!0,depthWrite:c=!0,depthFunc:f=e.LEQUAL}={}){e.canvas||console.error("gl not passed as first argument to Program"),this.gl=e,this.uniforms=r,this.id=lM++,n||console.warn("vertex shader not supplied"),i||console.warn("fragment shader not supplied"),this.transparent=s,this.cullFace=a,this.frontFace=o,this.depthTest=l,this.depthWrite=c,this.depthFunc=f,this.blendFunc={},this.blendEquation={},this.stencilFunc={},this.stencilOp={},this.transparent&&!this.blendFunc.src&&(this.gl.renderer.premultipliedAlpha?this.setBlendFunc(this.gl.ONE,this.gl.ONE_MINUS_SRC_ALPHA):this.setBlendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA)),this.vertexShader=e.createShader(e.VERTEX_SHADER),this.fragmentShader=e.createShader(e.FRAGMENT_SHADER),this.program=e.createProgram(),e.attachShader(this.program,this.vertexShader),e.attachShader(this.program,this.fragmentShader),this.setShaders({vertex:n,fragment:i})}setShaders({vertex:e,fragment:n}){if(e&&(this.gl.shaderSource(this.vertexShader,e),this.gl.compileShader(this.vertexShader),this.gl.getShaderInfoLog(this.vertexShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.vertexShader)}
Vertex Shader
${ym(e)}`)),n&&(this.gl.shaderSource(this.fragmentShader,n),this.gl.compileShader(this.fragmentShader),this.gl.getShaderInfoLog(this.fragmentShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.fragmentShader)}
Fragment Shader
${ym(n)}`)),this.gl.linkProgram(this.program),!this.gl.getProgramParameter(this.program,this.gl.LINK_STATUS))return console.warn(this.gl.getProgramInfoLog(this.program));this.uniformLocations=new Map;let i=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_UNIFORMS);for(let a=0;a<i;a++){let o=this.gl.getActiveUniform(this.program,a);this.uniformLocations.set(o,this.gl.getUniformLocation(this.program,o.name));const l=o.name.match(/(\w+)/g);o.uniformName=l[0],o.nameComponents=l.slice(1)}this.attributeLocations=new Map;const r=[],s=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_ATTRIBUTES);for(let a=0;a<s;a++){const o=this.gl.getActiveAttrib(this.program,a),l=this.gl.getAttribLocation(this.program,o.name);l!==-1&&(r[l]=o.name,this.attributeLocations.set(o,l))}this.attributeOrder=r.join("")}setBlendFunc(e,n,i,r){this.blendFunc.src=e,this.blendFunc.dst=n,this.blendFunc.srcAlpha=i,this.blendFunc.dstAlpha=r,e&&(this.transparent=!0)}setBlendEquation(e,n){this.blendEquation.modeRGB=e,this.blendEquation.modeAlpha=n}setStencilFunc(e,n,i){this.stencilRef=n,this.stencilFunc.func=e,this.stencilFunc.ref=n,this.stencilFunc.mask=i}setStencilOp(e,n,i){this.stencilOp.stencilFail=e,this.stencilOp.depthFail=n,this.stencilOp.depthPass=i}applyState(){this.depthTest?this.gl.renderer.enable(this.gl.DEPTH_TEST):this.gl.renderer.disable(this.gl.DEPTH_TEST),this.cullFace?this.gl.renderer.enable(this.gl.CULL_FACE):this.gl.renderer.disable(this.gl.CULL_FACE),this.blendFunc.src?this.gl.renderer.enable(this.gl.BLEND):this.gl.renderer.disable(this.gl.BLEND),this.cullFace&&this.gl.renderer.setCullFace(this.cullFace),this.gl.renderer.setFrontFace(this.frontFace),this.gl.renderer.setDepthMask(this.depthWrite),this.gl.renderer.setDepthFunc(this.depthFunc),this.blendFunc.src&&this.gl.renderer.setBlendFunc(this.blendFunc.src,this.blendFunc.dst,this.blendFunc.srcAlpha,this.blendFunc.dstAlpha),this.gl.renderer.setBlendEquation(this.blendEquation.modeRGB,this.blendEquation.modeAlpha),this.stencilFunc.func||this.stencilOp.stencilFail?this.gl.renderer.enable(this.gl.STENCIL_TEST):this.gl.renderer.disable(this.gl.STENCIL_TEST),this.gl.renderer.setStencilFunc(this.stencilFunc.func,this.stencilFunc.ref,this.stencilFunc.mask),this.gl.renderer.setStencilOp(this.stencilOp.stencilFail,this.stencilOp.depthFail,this.stencilOp.depthPass)}use({flipFaces:e=!1}={}){let n=-1;this.gl.renderer.state.currentProgram===this.id||(this.gl.useProgram(this.program),this.gl.renderer.state.currentProgram=this.id),this.uniformLocations.forEach((r,s)=>{let a=this.uniforms[s.uniformName];for(const o of s.nameComponents){if(!a)break;if(o in a)a=a[o];else{if(Array.isArray(a.value))break;a=void 0;break}}if(!a)return Mm(`Active uniform ${s.name} has not been supplied`);if(a&&a.value===void 0)return Mm(`${s.name} uniform is missing a value parameter`);if(a.value.texture)return n=n+1,a.value.update(n),yu(this.gl,s.type,r,n);if(a.value.length&&a.value[0].texture){const o=[];return a.value.forEach(l=>{n=n+1,l.update(n),o.push(n)}),yu(this.gl,s.type,r,o)}yu(this.gl,s.type,r,a.value)}),this.applyState(),e&&this.gl.renderer.setFrontFace(this.frontFace===this.gl.CCW?this.gl.CW:this.gl.CCW)}remove(){this.gl.deleteProgram(this.program)}}function yu(t,e,n,i){i=i.length?cM(i):i;const r=t.renderer.state.uniformLocations.get(n);if(i.length)if(r===void 0||r.length!==i.length)t.renderer.state.uniformLocations.set(n,i.slice(0));else{if(uM(r,i))return;r.set?r.set(i):fM(r,i),t.renderer.state.uniformLocations.set(n,r)}else{if(r===i)return;t.renderer.state.uniformLocations.set(n,i)}switch(e){case 5126:return i.length?t.uniform1fv(n,i):t.uniform1f(n,i);case 35664:return t.uniform2fv(n,i);case 35665:return t.uniform3fv(n,i);case 35666:return t.uniform4fv(n,i);case 35670:case 5124:case 35678:case 36306:case 35680:case 36289:return i.length?t.uniform1iv(n,i):t.uniform1i(n,i);case 35671:case 35667:return t.uniform2iv(n,i);case 35672:case 35668:return t.uniform3iv(n,i);case 35673:case 35669:return t.uniform4iv(n,i);case 35674:return t.uniformMatrix2fv(n,!1,i);case 35675:return t.uniformMatrix3fv(n,!1,i);case 35676:return t.uniformMatrix4fv(n,!1,i)}}function ym(t){let e=t.split(`
`);for(let n=0;n<e.length;n++)e[n]=n+1+": "+e[n];return e.join(`
`)}function cM(t){const e=t.length,n=t[0].length;if(n===void 0)return t;const i=e*n;let r=xm[i];r||(xm[i]=r=new Float32Array(i));for(let s=0;s<e;s++)r.set(t[s],s*n);return r}function uM(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function fM(t,e){for(let n=0,i=t.length;n<i;n++)t[n]=e[n]}let Mu=0;function Mm(t){Mu>100||(console.warn(t),Mu++,Mu>100&&console.warn("More than 100 program warnings - stopping logs."))}const Su=new ii;let dM=1;class hM{constructor({canvas:e=document.createElement("canvas"),width:n=300,height:i=150,dpr:r=1,alpha:s=!1,depth:a=!0,stencil:o=!1,antialias:l=!1,premultipliedAlpha:c=!1,preserveDrawingBuffer:f=!1,powerPreference:h="default",autoClear:d=!0,webgl:p=2}={}){const m={alpha:s,depth:a,stencil:o,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:h};this.dpr=r,this.alpha=s,this.color=!0,this.depth=a,this.stencil=o,this.premultipliedAlpha=c,this.autoClear=d,this.id=dM++,p===2&&(this.gl=e.getContext("webgl2",m)),this.isWebgl2=!!this.gl,this.gl||(this.gl=e.getContext("webgl",m)),this.gl||console.error("unable to create webgl context"),this.gl.renderer=this,this.setSize(n,i),this.state={},this.state.blendFunc={src:this.gl.ONE,dst:this.gl.ZERO},this.state.blendEquation={modeRGB:this.gl.FUNC_ADD},this.state.cullFace=!1,this.state.frontFace=this.gl.CCW,this.state.depthMask=!0,this.state.depthFunc=this.gl.LEQUAL,this.state.premultiplyAlpha=!1,this.state.flipY=!1,this.state.unpackAlignment=4,this.state.framebuffer=null,this.state.viewport={x:0,y:0,width:null,height:null},this.state.textureUnits=[],this.state.activeTextureUnit=0,this.state.boundBuffer=null,this.state.uniformLocations=new Map,this.state.currentProgram=null,this.extensions={},this.isWebgl2?(this.getExtension("EXT_color_buffer_float"),this.getExtension("OES_texture_float_linear")):(this.getExtension("OES_texture_float"),this.getExtension("OES_texture_float_linear"),this.getExtension("OES_texture_half_float"),this.getExtension("OES_texture_half_float_linear"),this.getExtension("OES_element_index_uint"),this.getExtension("OES_standard_derivatives"),this.getExtension("EXT_sRGB"),this.getExtension("WEBGL_depth_texture"),this.getExtension("WEBGL_draw_buffers")),this.getExtension("WEBGL_compressed_texture_astc"),this.getExtension("EXT_texture_compression_bptc"),this.getExtension("WEBGL_compressed_texture_s3tc"),this.getExtension("WEBGL_compressed_texture_etc1"),this.getExtension("WEBGL_compressed_texture_pvrtc"),this.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),this.vertexAttribDivisor=this.getExtension("ANGLE_instanced_arrays","vertexAttribDivisor","vertexAttribDivisorANGLE"),this.drawArraysInstanced=this.getExtension("ANGLE_instanced_arrays","drawArraysInstanced","drawArraysInstancedANGLE"),this.drawElementsInstanced=this.getExtension("ANGLE_instanced_arrays","drawElementsInstanced","drawElementsInstancedANGLE"),this.createVertexArray=this.getExtension("OES_vertex_array_object","createVertexArray","createVertexArrayOES"),this.bindVertexArray=this.getExtension("OES_vertex_array_object","bindVertexArray","bindVertexArrayOES"),this.deleteVertexArray=this.getExtension("OES_vertex_array_object","deleteVertexArray","deleteVertexArrayOES"),this.drawBuffers=this.getExtension("WEBGL_draw_buffers","drawBuffers","drawBuffersWEBGL"),this.parameters={},this.parameters.maxTextureUnits=this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),this.parameters.maxAnisotropy=this.getExtension("EXT_texture_filter_anisotropic")?this.gl.getParameter(this.getExtension("EXT_texture_filter_anisotropic").MAX_TEXTURE_MAX_ANISOTROPY_EXT):0}setSize(e,n){this.width=e,this.height=n,this.gl.canvas.width=e*this.dpr,this.gl.canvas.height=n*this.dpr,this.gl.canvas.style&&Object.assign(this.gl.canvas.style,{width:e+"px",height:n+"px"})}setViewport(e,n,i=0,r=0){this.state.viewport.width===e&&this.state.viewport.height===n||(this.state.viewport.width=e,this.state.viewport.height=n,this.state.viewport.x=i,this.state.viewport.y=r,this.gl.viewport(i,r,e,n))}setScissor(e,n,i=0,r=0){this.gl.scissor(i,r,e,n)}enable(e){this.state[e]!==!0&&(this.gl.enable(e),this.state[e]=!0)}disable(e){this.state[e]!==!1&&(this.gl.disable(e),this.state[e]=!1)}setBlendFunc(e,n,i,r){this.state.blendFunc.src===e&&this.state.blendFunc.dst===n&&this.state.blendFunc.srcAlpha===i&&this.state.blendFunc.dstAlpha===r||(this.state.blendFunc.src=e,this.state.blendFunc.dst=n,this.state.blendFunc.srcAlpha=i,this.state.blendFunc.dstAlpha=r,i!==void 0?this.gl.blendFuncSeparate(e,n,i,r):this.gl.blendFunc(e,n))}setBlendEquation(e,n){e=e||this.gl.FUNC_ADD,!(this.state.blendEquation.modeRGB===e&&this.state.blendEquation.modeAlpha===n)&&(this.state.blendEquation.modeRGB=e,this.state.blendEquation.modeAlpha=n,n!==void 0?this.gl.blendEquationSeparate(e,n):this.gl.blendEquation(e))}setCullFace(e){this.state.cullFace!==e&&(this.state.cullFace=e,this.gl.cullFace(e))}setFrontFace(e){this.state.frontFace!==e&&(this.state.frontFace=e,this.gl.frontFace(e))}setDepthMask(e){this.state.depthMask!==e&&(this.state.depthMask=e,this.gl.depthMask(e))}setDepthFunc(e){this.state.depthFunc!==e&&(this.state.depthFunc=e,this.gl.depthFunc(e))}setStencilMask(e){this.state.stencilMask!==e&&(this.state.stencilMask=e,this.gl.stencilMask(e))}setStencilFunc(e,n,i){this.state.stencilFunc===e&&this.state.stencilRef===n&&this.state.stencilFuncMask===i||(this.state.stencilFunc=e||this.gl.ALWAYS,this.state.stencilRef=n||0,this.state.stencilFuncMask=i||0,this.gl.stencilFunc(e||this.gl.ALWAYS,n||0,i||0))}setStencilOp(e,n,i){this.state.stencilFail===e&&this.state.stencilDepthFail===n&&this.state.stencilDepthPass===i||(this.state.stencilFail=e,this.state.stencilDepthFail=n,this.state.stencilDepthPass=i,this.gl.stencilOp(e,n,i))}activeTexture(e){this.state.activeTextureUnit!==e&&(this.state.activeTextureUnit=e,this.gl.activeTexture(this.gl.TEXTURE0+e))}bindFramebuffer({target:e=this.gl.FRAMEBUFFER,buffer:n=null}={}){this.state.framebuffer!==n&&(this.state.framebuffer=n,this.gl.bindFramebuffer(e,n))}getExtension(e,n,i){return n&&this.gl[n]?this.gl[n].bind(this.gl):(this.extensions[e]||(this.extensions[e]=this.gl.getExtension(e)),n?this.extensions[e]?this.extensions[e][i].bind(this.extensions[e]):null:this.extensions[e])}sortOpaque(e,n){return e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.program.id!==n.program.id?e.program.id-n.program.id:e.zDepth!==n.zDepth?e.zDepth-n.zDepth:n.id-e.id}sortTransparent(e,n){return e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.zDepth!==n.zDepth?n.zDepth-e.zDepth:n.id-e.id}sortUI(e,n){return e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.program.id!==n.program.id?e.program.id-n.program.id:n.id-e.id}getRenderList({scene:e,camera:n,frustumCull:i,sort:r}){let s=[];if(n&&i&&n.updateFrustum(),e.traverse(a=>{if(!a.visible)return!0;a.draw&&(i&&a.frustumCulled&&n&&!n.frustumIntersectsMesh(a)||s.push(a))}),r){const a=[],o=[],l=[];s.forEach(c=>{c.program.transparent?c.program.depthTest?o.push(c):l.push(c):a.push(c),c.zDepth=0,!(c.renderOrder!==0||!c.program.depthTest||!n)&&(c.worldMatrix.getTranslation(Su),Su.applyMatrix4(n.projectionViewMatrix),c.zDepth=Su.z)}),a.sort(this.sortOpaque),o.sort(this.sortTransparent),l.sort(this.sortUI),s=a.concat(o,l)}return s}render({scene:e,camera:n,target:i=null,update:r=!0,sort:s=!0,frustumCull:a=!0,clear:o}){i===null?(this.bindFramebuffer(),this.setViewport(this.width*this.dpr,this.height*this.dpr)):(this.bindFramebuffer(i),this.setViewport(i.width,i.height)),(o||this.autoClear&&o!==!1)&&(this.depth&&(!i||i.depth)&&(this.enable(this.gl.DEPTH_TEST),this.setDepthMask(!0)),(this.stencil||!i||i.stencil)&&(this.enable(this.gl.STENCIL_TEST),this.setStencilMask(255)),this.gl.clear((this.color?this.gl.COLOR_BUFFER_BIT:0)|(this.depth?this.gl.DEPTH_BUFFER_BIT:0)|(this.stencil?this.gl.STENCIL_BUFFER_BIT:0))),r&&e.updateMatrixWorld(),n&&n.updateMatrixWorld(),this.getRenderList({scene:e,camera:n,frustumCull:a,sort:s}).forEach(c=>{c.draw({camera:n})})}}function pM(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t}function mM(t,e,n,i,r){return t[0]=e,t[1]=n,t[2]=i,t[3]=r,t}function gM(t,e){let n=e[0],i=e[1],r=e[2],s=e[3],a=n*n+i*i+r*r+s*s;return a>0&&(a=1/Math.sqrt(a)),t[0]=n*a,t[1]=i*a,t[2]=r*a,t[3]=s*a,t}function vM(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]+t[3]*e[3]}function xM(t){return t[0]=0,t[1]=0,t[2]=0,t[3]=1,t}function _M(t,e,n){n=n*.5;let i=Math.sin(n);return t[0]=i*e[0],t[1]=i*e[1],t[2]=i*e[2],t[3]=Math.cos(n),t}function Sm(t,e,n){let i=e[0],r=e[1],s=e[2],a=e[3],o=n[0],l=n[1],c=n[2],f=n[3];return t[0]=i*f+a*o+r*c-s*l,t[1]=r*f+a*l+s*o-i*c,t[2]=s*f+a*c+i*l-r*o,t[3]=a*f-i*o-r*l-s*c,t}function yM(t,e,n){n*=.5;let i=e[0],r=e[1],s=e[2],a=e[3],o=Math.sin(n),l=Math.cos(n);return t[0]=i*l+a*o,t[1]=r*l+s*o,t[2]=s*l-r*o,t[3]=a*l-i*o,t}function MM(t,e,n){n*=.5;let i=e[0],r=e[1],s=e[2],a=e[3],o=Math.sin(n),l=Math.cos(n);return t[0]=i*l-s*o,t[1]=r*l+a*o,t[2]=s*l+i*o,t[3]=a*l-r*o,t}function SM(t,e,n){n*=.5;let i=e[0],r=e[1],s=e[2],a=e[3],o=Math.sin(n),l=Math.cos(n);return t[0]=i*l+r*o,t[1]=r*l-i*o,t[2]=s*l+a*o,t[3]=a*l-s*o,t}function EM(t,e,n,i){let r=e[0],s=e[1],a=e[2],o=e[3],l=n[0],c=n[1],f=n[2],h=n[3],d,p,m,x,g;return p=r*l+s*c+a*f+o*h,p<0&&(p=-p,l=-l,c=-c,f=-f,h=-h),1-p>1e-6?(d=Math.acos(p),m=Math.sin(d),x=Math.sin((1-i)*d)/m,g=Math.sin(i*d)/m):(x=1-i,g=i),t[0]=x*r+g*l,t[1]=x*s+g*c,t[2]=x*a+g*f,t[3]=x*o+g*h,t}function wM(t,e){let n=e[0],i=e[1],r=e[2],s=e[3],a=n*n+i*i+r*r+s*s,o=a?1/a:0;return t[0]=-n*o,t[1]=-i*o,t[2]=-r*o,t[3]=s*o,t}function AM(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t[3]=e[3],t}function TM(t,e){let n=e[0]+e[4]+e[8],i;if(n>0)i=Math.sqrt(n+1),t[3]=.5*i,i=.5/i,t[0]=(e[5]-e[7])*i,t[1]=(e[6]-e[2])*i,t[2]=(e[1]-e[3])*i;else{let r=0;e[4]>e[0]&&(r=1),e[8]>e[r*3+r]&&(r=2);let s=(r+1)%3,a=(r+2)%3;i=Math.sqrt(e[r*3+r]-e[s*3+s]-e[a*3+a]+1),t[r]=.5*i,i=.5/i,t[3]=(e[s*3+a]-e[a*3+s])*i,t[s]=(e[s*3+r]+e[r*3+s])*i,t[a]=(e[a*3+r]+e[r*3+a])*i}return t}function RM(t,e,n="YXZ"){let i=Math.sin(e[0]*.5),r=Math.cos(e[0]*.5),s=Math.sin(e[1]*.5),a=Math.cos(e[1]*.5),o=Math.sin(e[2]*.5),l=Math.cos(e[2]*.5);return n==="XYZ"?(t[0]=i*a*l+r*s*o,t[1]=r*s*l-i*a*o,t[2]=r*a*o+i*s*l,t[3]=r*a*l-i*s*o):n==="YXZ"?(t[0]=i*a*l+r*s*o,t[1]=r*s*l-i*a*o,t[2]=r*a*o-i*s*l,t[3]=r*a*l+i*s*o):n==="ZXY"?(t[0]=i*a*l-r*s*o,t[1]=r*s*l+i*a*o,t[2]=r*a*o+i*s*l,t[3]=r*a*l-i*s*o):n==="ZYX"?(t[0]=i*a*l-r*s*o,t[1]=r*s*l+i*a*o,t[2]=r*a*o-i*s*l,t[3]=r*a*l+i*s*o):n==="YZX"?(t[0]=i*a*l+r*s*o,t[1]=r*s*l+i*a*o,t[2]=r*a*o-i*s*l,t[3]=r*a*l-i*s*o):n==="XZY"&&(t[0]=i*a*l-r*s*o,t[1]=r*s*l-i*a*o,t[2]=r*a*o+i*s*l,t[3]=r*a*l+i*s*o),t}const CM=pM,bM=mM,PM=vM,LM=gM;class DM extends Array{constructor(e=0,n=0,i=0,r=1){super(e,n,i,r),this.onChange=()=>{},this._target=this;const s=["0","1","2","3"];return new Proxy(this,{set(a,o){const l=Reflect.set(...arguments);return l&&s.includes(o)&&a.onChange(),l}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}get w(){return this[3]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set w(e){this._target[3]=e,this.onChange()}identity(){return xM(this._target),this.onChange(),this}set(e,n,i,r){return e.length?this.copy(e):(bM(this._target,e,n,i,r),this.onChange(),this)}rotateX(e){return yM(this._target,this._target,e),this.onChange(),this}rotateY(e){return MM(this._target,this._target,e),this.onChange(),this}rotateZ(e){return SM(this._target,this._target,e),this.onChange(),this}inverse(e=this._target){return wM(this._target,e),this.onChange(),this}conjugate(e=this._target){return AM(this._target,e),this.onChange(),this}copy(e){return CM(this._target,e),this.onChange(),this}normalize(e=this._target){return LM(this._target,e),this.onChange(),this}multiply(e,n){return n?Sm(this._target,e,n):Sm(this._target,this._target,e),this.onChange(),this}dot(e){return PM(this._target,e)}fromMatrix3(e){return TM(this._target,e),this.onChange(),this}fromEuler(e,n){return RM(this._target,e,e.order),n||this.onChange(),this}fromAxisAngle(e,n){return _M(this._target,e,n),this.onChange(),this}slerp(e,n){return EM(this._target,this._target,e,n),this.onChange(),this}fromArray(e,n=0){return this._target[0]=e[n],this._target[1]=e[n+1],this._target[2]=e[n+2],this._target[3]=e[n+3],this.onChange(),this}toArray(e=[],n=0){return e[n]=this[0],e[n+1]=this[1],e[n+2]=this[2],e[n+3]=this[3],e}}const NM=1e-6;function IM(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],t}function FM(t,e,n,i,r,s,a,o,l,c,f,h,d,p,m,x,g){return t[0]=e,t[1]=n,t[2]=i,t[3]=r,t[4]=s,t[5]=a,t[6]=o,t[7]=l,t[8]=c,t[9]=f,t[10]=h,t[11]=d,t[12]=p,t[13]=m,t[14]=x,t[15]=g,t}function UM(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function OM(t,e){let n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=e[9],d=e[10],p=e[11],m=e[12],x=e[13],g=e[14],u=e[15],v=n*o-i*a,_=n*l-r*a,M=n*c-s*a,D=i*l-r*o,P=i*c-s*o,T=r*c-s*l,L=f*x-h*m,w=f*g-d*m,S=f*u-p*m,N=h*g-d*x,F=h*u-p*x,I=d*u-p*g,O=v*I-_*F+M*N+D*S-P*w+T*L;return O?(O=1/O,t[0]=(o*I-l*F+c*N)*O,t[1]=(r*F-i*I-s*N)*O,t[2]=(x*T-g*P+u*D)*O,t[3]=(d*P-h*T-p*D)*O,t[4]=(l*S-a*I-c*w)*O,t[5]=(n*I-r*S+s*w)*O,t[6]=(g*M-m*T-u*_)*O,t[7]=(f*T-d*M+p*_)*O,t[8]=(a*F-o*S+c*L)*O,t[9]=(i*S-n*F-s*L)*O,t[10]=(m*P-x*M+u*v)*O,t[11]=(h*M-f*P-p*v)*O,t[12]=(o*w-a*N-l*L)*O,t[13]=(n*N-i*w+r*L)*O,t[14]=(x*_-m*D-g*v)*O,t[15]=(f*D-h*_+d*v)*O,t):null}function mx(t){let e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8],f=t[9],h=t[10],d=t[11],p=t[12],m=t[13],x=t[14],g=t[15],u=e*a-n*s,v=e*o-i*s,_=e*l-r*s,M=n*o-i*a,D=n*l-r*a,P=i*l-r*o,T=c*m-f*p,L=c*x-h*p,w=c*g-d*p,S=f*x-h*m,N=f*g-d*m,F=h*g-d*x;return u*F-v*N+_*S+M*w-D*L+P*T}function Em(t,e,n){let i=e[0],r=e[1],s=e[2],a=e[3],o=e[4],l=e[5],c=e[6],f=e[7],h=e[8],d=e[9],p=e[10],m=e[11],x=e[12],g=e[13],u=e[14],v=e[15],_=n[0],M=n[1],D=n[2],P=n[3];return t[0]=_*i+M*o+D*h+P*x,t[1]=_*r+M*l+D*d+P*g,t[2]=_*s+M*c+D*p+P*u,t[3]=_*a+M*f+D*m+P*v,_=n[4],M=n[5],D=n[6],P=n[7],t[4]=_*i+M*o+D*h+P*x,t[5]=_*r+M*l+D*d+P*g,t[6]=_*s+M*c+D*p+P*u,t[7]=_*a+M*f+D*m+P*v,_=n[8],M=n[9],D=n[10],P=n[11],t[8]=_*i+M*o+D*h+P*x,t[9]=_*r+M*l+D*d+P*g,t[10]=_*s+M*c+D*p+P*u,t[11]=_*a+M*f+D*m+P*v,_=n[12],M=n[13],D=n[14],P=n[15],t[12]=_*i+M*o+D*h+P*x,t[13]=_*r+M*l+D*d+P*g,t[14]=_*s+M*c+D*p+P*u,t[15]=_*a+M*f+D*m+P*v,t}function kM(t,e,n){let i=n[0],r=n[1],s=n[2],a,o,l,c,f,h,d,p,m,x,g,u;return e===t?(t[12]=e[0]*i+e[4]*r+e[8]*s+e[12],t[13]=e[1]*i+e[5]*r+e[9]*s+e[13],t[14]=e[2]*i+e[6]*r+e[10]*s+e[14],t[15]=e[3]*i+e[7]*r+e[11]*s+e[15]):(a=e[0],o=e[1],l=e[2],c=e[3],f=e[4],h=e[5],d=e[6],p=e[7],m=e[8],x=e[9],g=e[10],u=e[11],t[0]=a,t[1]=o,t[2]=l,t[3]=c,t[4]=f,t[5]=h,t[6]=d,t[7]=p,t[8]=m,t[9]=x,t[10]=g,t[11]=u,t[12]=a*i+f*r+m*s+e[12],t[13]=o*i+h*r+x*s+e[13],t[14]=l*i+d*r+g*s+e[14],t[15]=c*i+p*r+u*s+e[15]),t}function BM(t,e,n){let i=n[0],r=n[1],s=n[2];return t[0]=e[0]*i,t[1]=e[1]*i,t[2]=e[2]*i,t[3]=e[3]*i,t[4]=e[4]*r,t[5]=e[5]*r,t[6]=e[6]*r,t[7]=e[7]*r,t[8]=e[8]*s,t[9]=e[9]*s,t[10]=e[10]*s,t[11]=e[11]*s,t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],t}function zM(t,e,n,i){let r=i[0],s=i[1],a=i[2],o=Math.hypot(r,s,a),l,c,f,h,d,p,m,x,g,u,v,_,M,D,P,T,L,w,S,N,F,I,O,q;return Math.abs(o)<NM?null:(o=1/o,r*=o,s*=o,a*=o,l=Math.sin(n),c=Math.cos(n),f=1-c,h=e[0],d=e[1],p=e[2],m=e[3],x=e[4],g=e[5],u=e[6],v=e[7],_=e[8],M=e[9],D=e[10],P=e[11],T=r*r*f+c,L=s*r*f+a*l,w=a*r*f-s*l,S=r*s*f-a*l,N=s*s*f+c,F=a*s*f+r*l,I=r*a*f+s*l,O=s*a*f-r*l,q=a*a*f+c,t[0]=h*T+x*L+_*w,t[1]=d*T+g*L+M*w,t[2]=p*T+u*L+D*w,t[3]=m*T+v*L+P*w,t[4]=h*S+x*N+_*F,t[5]=d*S+g*N+M*F,t[6]=p*S+u*N+D*F,t[7]=m*S+v*N+P*F,t[8]=h*I+x*O+_*q,t[9]=d*I+g*O+M*q,t[10]=p*I+u*O+D*q,t[11]=m*I+v*O+P*q,e!==t&&(t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t)}function HM(t,e){return t[0]=e[12],t[1]=e[13],t[2]=e[14],t}function gx(t,e){let n=e[0],i=e[1],r=e[2],s=e[4],a=e[5],o=e[6],l=e[8],c=e[9],f=e[10];return t[0]=Math.hypot(n,i,r),t[1]=Math.hypot(s,a,o),t[2]=Math.hypot(l,c,f),t}function VM(t){let e=t[0],n=t[1],i=t[2],r=t[4],s=t[5],a=t[6],o=t[8],l=t[9],c=t[10];const f=e*e+n*n+i*i,h=r*r+s*s+a*a,d=o*o+l*l+c*c;return Math.sqrt(Math.max(f,h,d))}const vx=function(){const t=[1,1,1];return function(e,n){let i=t;gx(i,n);let r=1/i[0],s=1/i[1],a=1/i[2],o=n[0]*r,l=n[1]*s,c=n[2]*a,f=n[4]*r,h=n[5]*s,d=n[6]*a,p=n[8]*r,m=n[9]*s,x=n[10]*a,g=o+h+x,u=0;return g>0?(u=Math.sqrt(g+1)*2,e[3]=.25*u,e[0]=(d-m)/u,e[1]=(p-c)/u,e[2]=(l-f)/u):o>h&&o>x?(u=Math.sqrt(1+o-h-x)*2,e[3]=(d-m)/u,e[0]=.25*u,e[1]=(l+f)/u,e[2]=(p+c)/u):h>x?(u=Math.sqrt(1+h-o-x)*2,e[3]=(p-c)/u,e[0]=(l+f)/u,e[1]=.25*u,e[2]=(d+m)/u):(u=Math.sqrt(1+x-o-h)*2,e[3]=(l-f)/u,e[0]=(p+c)/u,e[1]=(d+m)/u,e[2]=.25*u),e}}();function GM(t,e,n,i){let r=qa([t[0],t[1],t[2]]);const s=qa([t[4],t[5],t[6]]),a=qa([t[8],t[9],t[10]]);mx(t)<0&&(r=-r),n[0]=t[12],n[1]=t[13],n[2]=t[14];const l=t.slice(),c=1/r,f=1/s,h=1/a;l[0]*=c,l[1]*=c,l[2]*=c,l[4]*=f,l[5]*=f,l[6]*=f,l[8]*=h,l[9]*=h,l[10]*=h,vx(e,l),i[0]=r,i[1]=s,i[2]=a}function WM(t,e,n,i){const r=t,s=e[0],a=e[1],o=e[2],l=e[3],c=s+s,f=a+a,h=o+o,d=s*c,p=s*f,m=s*h,x=a*f,g=a*h,u=o*h,v=l*c,_=l*f,M=l*h,D=i[0],P=i[1],T=i[2];return r[0]=(1-(x+u))*D,r[1]=(p+M)*D,r[2]=(m-_)*D,r[3]=0,r[4]=(p-M)*P,r[5]=(1-(d+u))*P,r[6]=(g+v)*P,r[7]=0,r[8]=(m+_)*T,r[9]=(g-v)*T,r[10]=(1-(d+x))*T,r[11]=0,r[12]=n[0],r[13]=n[1],r[14]=n[2],r[15]=1,r}function XM(t,e){let n=e[0],i=e[1],r=e[2],s=e[3],a=n+n,o=i+i,l=r+r,c=n*a,f=i*a,h=i*o,d=r*a,p=r*o,m=r*l,x=s*a,g=s*o,u=s*l;return t[0]=1-h-m,t[1]=f+u,t[2]=d-g,t[3]=0,t[4]=f-u,t[5]=1-c-m,t[6]=p+x,t[7]=0,t[8]=d+g,t[9]=p-x,t[10]=1-c-h,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function jM(t,e,n,i,r){let s=1/Math.tan(e/2),a=1/(i-r);return t[0]=s/n,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=(r+i)*a,t[11]=-1,t[12]=0,t[13]=0,t[14]=2*r*i*a,t[15]=0,t}function YM(t,e,n,i,r,s,a){let o=1/(e-n),l=1/(i-r),c=1/(s-a);return t[0]=-2*o,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=-2*l,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=2*c,t[11]=0,t[12]=(e+n)*o,t[13]=(r+i)*l,t[14]=(a+s)*c,t[15]=1,t}function qM(t,e,n,i){let r=e[0],s=e[1],a=e[2],o=i[0],l=i[1],c=i[2],f=r-n[0],h=s-n[1],d=a-n[2],p=f*f+h*h+d*d;p===0?d=1:(p=1/Math.sqrt(p),f*=p,h*=p,d*=p);let m=l*d-c*h,x=c*f-o*d,g=o*h-l*f;return p=m*m+x*x+g*g,p===0&&(c?o+=1e-6:l?c+=1e-6:l+=1e-6,m=l*d-c*h,x=c*f-o*d,g=o*h-l*f,p=m*m+x*x+g*g),p=1/Math.sqrt(p),m*=p,x*=p,g*=p,t[0]=m,t[1]=x,t[2]=g,t[3]=0,t[4]=h*g-d*x,t[5]=d*m-f*g,t[6]=f*x-h*m,t[7]=0,t[8]=f,t[9]=h,t[10]=d,t[11]=0,t[12]=r,t[13]=s,t[14]=a,t[15]=1,t}function wm(t,e,n){return t[0]=e[0]+n[0],t[1]=e[1]+n[1],t[2]=e[2]+n[2],t[3]=e[3]+n[3],t[4]=e[4]+n[4],t[5]=e[5]+n[5],t[6]=e[6]+n[6],t[7]=e[7]+n[7],t[8]=e[8]+n[8],t[9]=e[9]+n[9],t[10]=e[10]+n[10],t[11]=e[11]+n[11],t[12]=e[12]+n[12],t[13]=e[13]+n[13],t[14]=e[14]+n[14],t[15]=e[15]+n[15],t}function Am(t,e,n){return t[0]=e[0]-n[0],t[1]=e[1]-n[1],t[2]=e[2]-n[2],t[3]=e[3]-n[3],t[4]=e[4]-n[4],t[5]=e[5]-n[5],t[6]=e[6]-n[6],t[7]=e[7]-n[7],t[8]=e[8]-n[8],t[9]=e[9]-n[9],t[10]=e[10]-n[10],t[11]=e[11]-n[11],t[12]=e[12]-n[12],t[13]=e[13]-n[13],t[14]=e[14]-n[14],t[15]=e[15]-n[15],t}function ZM(t,e,n){return t[0]=e[0]*n,t[1]=e[1]*n,t[2]=e[2]*n,t[3]=e[3]*n,t[4]=e[4]*n,t[5]=e[5]*n,t[6]=e[6]*n,t[7]=e[7]*n,t[8]=e[8]*n,t[9]=e[9]*n,t[10]=e[10]*n,t[11]=e[11]*n,t[12]=e[12]*n,t[13]=e[13]*n,t[14]=e[14]*n,t[15]=e[15]*n,t}class uc extends Array{constructor(e=1,n=0,i=0,r=0,s=0,a=1,o=0,l=0,c=0,f=0,h=1,d=0,p=0,m=0,x=0,g=1){return super(e,n,i,r,s,a,o,l,c,f,h,d,p,m,x,g),this}get x(){return this[12]}get y(){return this[13]}get z(){return this[14]}get w(){return this[15]}set x(e){this[12]=e}set y(e){this[13]=e}set z(e){this[14]=e}set w(e){this[15]=e}set(e,n,i,r,s,a,o,l,c,f,h,d,p,m,x,g){return e.length?this.copy(e):(FM(this,e,n,i,r,s,a,o,l,c,f,h,d,p,m,x,g),this)}translate(e,n=this){return kM(this,n,e),this}rotate(e,n,i=this){return zM(this,i,e,n),this}scale(e,n=this){return BM(this,n,typeof e=="number"?[e,e,e]:e),this}add(e,n){return n?wm(this,e,n):wm(this,this,e),this}sub(e,n){return n?Am(this,e,n):Am(this,this,e),this}multiply(e,n){return e.length?n?Em(this,e,n):Em(this,this,e):ZM(this,this,e),this}identity(){return UM(this),this}copy(e){return IM(this,e),this}fromPerspective({fov:e,aspect:n,near:i,far:r}={}){return jM(this,e,n,i,r),this}fromOrthogonal({left:e,right:n,bottom:i,top:r,near:s,far:a}){return YM(this,e,n,i,r,s,a),this}fromQuaternion(e){return XM(this,e),this}setPosition(e){return this.x=e[0],this.y=e[1],this.z=e[2],this}inverse(e=this){return OM(this,e),this}compose(e,n,i){return WM(this,e,n,i),this}decompose(e,n,i){return GM(this,e,n,i),this}getRotation(e){return vx(e,this),this}getTranslation(e){return HM(e,this),this}getScaling(e){return gx(e,this),this}getMaxScaleOnAxis(){return VM(this)}lookAt(e,n,i){return qM(this,e,n,i),this}determinant(){return mx(this)}fromArray(e,n=0){return this[0]=e[n],this[1]=e[n+1],this[2]=e[n+2],this[3]=e[n+3],this[4]=e[n+4],this[5]=e[n+5],this[6]=e[n+6],this[7]=e[n+7],this[8]=e[n+8],this[9]=e[n+9],this[10]=e[n+10],this[11]=e[n+11],this[12]=e[n+12],this[13]=e[n+13],this[14]=e[n+14],this[15]=e[n+15],this}toArray(e=[],n=0){return e[n]=this[0],e[n+1]=this[1],e[n+2]=this[2],e[n+3]=this[3],e[n+4]=this[4],e[n+5]=this[5],e[n+6]=this[6],e[n+7]=this[7],e[n+8]=this[8],e[n+9]=this[9],e[n+10]=this[10],e[n+11]=this[11],e[n+12]=this[12],e[n+13]=this[13],e[n+14]=this[14],e[n+15]=this[15],e}}function KM(t,e,n="YXZ"){return n==="XYZ"?(t[1]=Math.asin(Math.min(Math.max(e[8],-1),1)),Math.abs(e[8])<.99999?(t[0]=Math.atan2(-e[9],e[10]),t[2]=Math.atan2(-e[4],e[0])):(t[0]=Math.atan2(e[6],e[5]),t[2]=0)):n==="YXZ"?(t[0]=Math.asin(-Math.min(Math.max(e[9],-1),1)),Math.abs(e[9])<.99999?(t[1]=Math.atan2(e[8],e[10]),t[2]=Math.atan2(e[1],e[5])):(t[1]=Math.atan2(-e[2],e[0]),t[2]=0)):n==="ZXY"?(t[0]=Math.asin(Math.min(Math.max(e[6],-1),1)),Math.abs(e[6])<.99999?(t[1]=Math.atan2(-e[2],e[10]),t[2]=Math.atan2(-e[4],e[5])):(t[1]=0,t[2]=Math.atan2(e[1],e[0]))):n==="ZYX"?(t[1]=Math.asin(-Math.min(Math.max(e[2],-1),1)),Math.abs(e[2])<.99999?(t[0]=Math.atan2(e[6],e[10]),t[2]=Math.atan2(e[1],e[0])):(t[0]=0,t[2]=Math.atan2(-e[4],e[5]))):n==="YZX"?(t[2]=Math.asin(Math.min(Math.max(e[1],-1),1)),Math.abs(e[1])<.99999?(t[0]=Math.atan2(-e[9],e[5]),t[1]=Math.atan2(-e[2],e[0])):(t[0]=0,t[1]=Math.atan2(e[8],e[10]))):n==="XZY"&&(t[2]=Math.asin(-Math.min(Math.max(e[4],-1),1)),Math.abs(e[4])<.99999?(t[0]=Math.atan2(e[6],e[5]),t[1]=Math.atan2(e[8],e[0])):(t[0]=Math.atan2(-e[9],e[10]),t[1]=0)),t}const Tm=new uc;let QM=class extends Array{constructor(e=0,n=e,i=e,r="YXZ"){super(e,n,i),this.order=r,this.onChange=()=>{},this._target=this;const s=["0","1","2"];return new Proxy(this,{set(a,o){const l=Reflect.set(...arguments);return l&&s.includes(o)&&a.onChange(),l}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set(e,n=e,i=e){return e.length?this.copy(e):(this._target[0]=e,this._target[1]=n,this._target[2]=i,this.onChange(),this)}copy(e){return this._target[0]=e[0],this._target[1]=e[1],this._target[2]=e[2],this.onChange(),this}reorder(e){return this._target.order=e,this.onChange(),this}fromRotationMatrix(e,n=this.order){return KM(this._target,e,n),this.onChange(),this}fromQuaternion(e,n=this.order,i){return Tm.fromQuaternion(e),this._target.fromRotationMatrix(Tm,n),i||this.onChange(),this}fromArray(e,n=0){return this._target[0]=e[n],this._target[1]=e[n+1],this._target[2]=e[n+2],this}toArray(e=[],n=0){return e[n]=this[0],e[n+1]=this[1],e[n+2]=this[2],e}};class JM{constructor(){this.parent=null,this.children=[],this.visible=!0,this.matrix=new uc,this.worldMatrix=new uc,this.matrixAutoUpdate=!0,this.worldMatrixNeedsUpdate=!1,this.position=new ii,this.quaternion=new DM,this.scale=new ii(1),this.rotation=new QM,this.up=new ii(0,1,0),this.rotation._target.onChange=()=>this.quaternion.fromEuler(this.rotation,!0),this.quaternion._target.onChange=()=>this.rotation.fromQuaternion(this.quaternion,void 0,!0)}setParent(e,n=!0){this.parent&&e!==this.parent&&this.parent.removeChild(this,!1),this.parent=e,n&&e&&e.addChild(this,!1)}addChild(e,n=!0){~this.children.indexOf(e)||this.children.push(e),n&&e.setParent(this,!1)}removeChild(e,n=!0){~this.children.indexOf(e)&&this.children.splice(this.children.indexOf(e),1),n&&e.setParent(null,!1)}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.worldMatrixNeedsUpdate||e)&&(this.parent===null?this.worldMatrix.copy(this.matrix):this.worldMatrix.multiply(this.parent.worldMatrix,this.matrix),this.worldMatrixNeedsUpdate=!1,e=!0);for(let n=0,i=this.children.length;n<i;n++)this.children[n].updateMatrixWorld(e)}updateMatrix(){this.matrix.compose(this.quaternion,this.position,this.scale),this.worldMatrixNeedsUpdate=!0}traverse(e){if(!e(this))for(let n=0,i=this.children.length;n<i;n++)this.children[n].traverse(e)}decompose(){this.matrix.decompose(this.quaternion._target,this.position,this.scale),this.rotation.fromQuaternion(this.quaternion)}lookAt(e,n=!1){n?this.matrix.lookAt(this.position,e,this.up):this.matrix.lookAt(e,this.position,this.up),this.matrix.getRotation(this.quaternion._target),this.rotation.fromQuaternion(this.quaternion)}}function $M(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[4],t[4]=e[5],t[5]=e[6],t[6]=e[8],t[7]=e[9],t[8]=e[10],t}function eS(t,e){let n=e[0],i=e[1],r=e[2],s=e[3],a=n+n,o=i+i,l=r+r,c=n*a,f=i*a,h=i*o,d=r*a,p=r*o,m=r*l,x=s*a,g=s*o,u=s*l;return t[0]=1-h-m,t[3]=f-u,t[6]=d+g,t[1]=f+u,t[4]=1-c-m,t[7]=p-x,t[2]=d-g,t[5]=p+x,t[8]=1-c-h,t}function tS(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t}function nS(t,e,n,i,r,s,a,o,l,c){return t[0]=e,t[1]=n,t[2]=i,t[3]=r,t[4]=s,t[5]=a,t[6]=o,t[7]=l,t[8]=c,t}function iS(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1,t}function rS(t,e){let n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=f*a-o*c,d=-f*s+o*l,p=c*s-a*l,m=n*h+i*d+r*p;return m?(m=1/m,t[0]=h*m,t[1]=(-f*i+r*c)*m,t[2]=(o*i-r*a)*m,t[3]=d*m,t[4]=(f*n-r*l)*m,t[5]=(-o*n+r*s)*m,t[6]=p*m,t[7]=(-c*n+i*l)*m,t[8]=(a*n-i*s)*m,t):null}function Rm(t,e,n){let i=e[0],r=e[1],s=e[2],a=e[3],o=e[4],l=e[5],c=e[6],f=e[7],h=e[8],d=n[0],p=n[1],m=n[2],x=n[3],g=n[4],u=n[5],v=n[6],_=n[7],M=n[8];return t[0]=d*i+p*a+m*c,t[1]=d*r+p*o+m*f,t[2]=d*s+p*l+m*h,t[3]=x*i+g*a+u*c,t[4]=x*r+g*o+u*f,t[5]=x*s+g*l+u*h,t[6]=v*i+_*a+M*c,t[7]=v*r+_*o+M*f,t[8]=v*s+_*l+M*h,t}function sS(t,e,n){let i=e[0],r=e[1],s=e[2],a=e[3],o=e[4],l=e[5],c=e[6],f=e[7],h=e[8],d=n[0],p=n[1];return t[0]=i,t[1]=r,t[2]=s,t[3]=a,t[4]=o,t[5]=l,t[6]=d*i+p*a+c,t[7]=d*r+p*o+f,t[8]=d*s+p*l+h,t}function aS(t,e,n){let i=e[0],r=e[1],s=e[2],a=e[3],o=e[4],l=e[5],c=e[6],f=e[7],h=e[8],d=Math.sin(n),p=Math.cos(n);return t[0]=p*i+d*a,t[1]=p*r+d*o,t[2]=p*s+d*l,t[3]=p*a-d*i,t[4]=p*o-d*r,t[5]=p*l-d*s,t[6]=c,t[7]=f,t[8]=h,t}function oS(t,e,n){let i=n[0],r=n[1];return t[0]=i*e[0],t[1]=i*e[1],t[2]=i*e[2],t[3]=r*e[3],t[4]=r*e[4],t[5]=r*e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t}function lS(t,e){let n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=e[9],d=e[10],p=e[11],m=e[12],x=e[13],g=e[14],u=e[15],v=n*o-i*a,_=n*l-r*a,M=n*c-s*a,D=i*l-r*o,P=i*c-s*o,T=r*c-s*l,L=f*x-h*m,w=f*g-d*m,S=f*u-p*m,N=h*g-d*x,F=h*u-p*x,I=d*u-p*g,O=v*I-_*F+M*N+D*S-P*w+T*L;return O?(O=1/O,t[0]=(o*I-l*F+c*N)*O,t[1]=(l*S-a*I-c*w)*O,t[2]=(a*F-o*S+c*L)*O,t[3]=(r*F-i*I-s*N)*O,t[4]=(n*I-r*S+s*w)*O,t[5]=(i*S-n*F-s*L)*O,t[6]=(x*T-g*P+u*D)*O,t[7]=(g*M-m*T-u*_)*O,t[8]=(m*P-x*M+u*v)*O,t):null}class cS extends Array{constructor(e=1,n=0,i=0,r=0,s=1,a=0,o=0,l=0,c=1){return super(e,n,i,r,s,a,o,l,c),this}set(e,n,i,r,s,a,o,l,c){return e.length?this.copy(e):(nS(this,e,n,i,r,s,a,o,l,c),this)}translate(e,n=this){return sS(this,n,e),this}rotate(e,n=this){return aS(this,n,e),this}scale(e,n=this){return oS(this,n,e),this}multiply(e,n){return n?Rm(this,e,n):Rm(this,this,e),this}identity(){return iS(this),this}copy(e){return tS(this,e),this}fromMatrix4(e){return $M(this,e),this}fromQuaternion(e){return eS(this,e),this}fromBasis(e,n,i){return this.set(e[0],e[1],e[2],n[0],n[1],n[2],i[0],i[1],i[2]),this}inverse(e=this){return rS(this,e),this}getNormalMatrix(e){return lS(this,e),this}}let uS=0,Cm=class extends JM{constructor(e,{geometry:n,program:i,mode:r=e.TRIANGLES,frustumCulled:s=!0,renderOrder:a=0}={}){super(),e.canvas||console.error("gl not passed as first argument to Mesh"),this.gl=e,this.id=uS++,this.geometry=n,this.program=i,this.mode=r,this.frustumCulled=s,this.renderOrder=a,this.modelViewMatrix=new uc,this.normalMatrix=new cS,this.beforeRenderCallbacks=[],this.afterRenderCallbacks=[]}onBeforeRender(e){return this.beforeRenderCallbacks.push(e),this}onAfterRender(e){return this.afterRenderCallbacks.push(e),this}draw({camera:e}={}){e&&(this.program.uniforms.modelMatrix||Object.assign(this.program.uniforms,{modelMatrix:{value:null},viewMatrix:{value:null},modelViewMatrix:{value:null},normalMatrix:{value:null},projectionMatrix:{value:null},cameraPosition:{value:null}}),this.program.uniforms.projectionMatrix.value=e.projectionMatrix,this.program.uniforms.cameraPosition.value=e.worldPosition,this.program.uniforms.viewMatrix.value=e.viewMatrix,this.modelViewMatrix.multiply(e.viewMatrix,this.worldMatrix),this.normalMatrix.getNormalMatrix(this.modelViewMatrix),this.program.uniforms.modelMatrix.value=this.worldMatrix,this.program.uniforms.modelViewMatrix.value=this.modelViewMatrix,this.program.uniforms.normalMatrix.value=this.normalMatrix),this.beforeRenderCallbacks.forEach(i=>i&&i({mesh:this,camera:e}));let n=this.program.cullFace&&this.worldMatrix.determinant()<0;this.program.use({flipFaces:n}),this.geometry.draw({mode:this.mode,program:this.program}),this.afterRenderCallbacks.forEach(i=>i&&i({mesh:this,camera:e}))}};const bm=new Uint8Array(4);function Pm(t){return(t&t-1)===0}let fS=1,fc=class{constructor(e,{image:n,target:i=e.TEXTURE_2D,type:r=e.UNSIGNED_BYTE,format:s=e.RGBA,internalFormat:a=s,wrapS:o=e.CLAMP_TO_EDGE,wrapT:l=e.CLAMP_TO_EDGE,wrapR:c=e.CLAMP_TO_EDGE,generateMipmaps:f=i===(e.TEXTURE_2D||e.TEXTURE_CUBE_MAP),minFilter:h=f?e.NEAREST_MIPMAP_LINEAR:e.LINEAR,magFilter:d=e.LINEAR,premultiplyAlpha:p=!1,unpackAlignment:m=4,flipY:x=i==(e.TEXTURE_2D||e.TEXTURE_3D),anisotropy:g=0,level:u=0,width:v,height:_=v,length:M=1}={}){this.gl=e,this.id=fS++,this.image=n,this.target=i,this.type=r,this.format=s,this.internalFormat=a,this.minFilter=h,this.magFilter=d,this.wrapS=o,this.wrapT=l,this.wrapR=c,this.generateMipmaps=f,this.premultiplyAlpha=p,this.unpackAlignment=m,this.flipY=x,this.anisotropy=Math.min(g,this.gl.renderer.parameters.maxAnisotropy),this.level=u,this.width=v,this.height=_,this.length=M,this.texture=this.gl.createTexture(),this.store={image:null},this.glState=this.gl.renderer.state,this.state={},this.state.minFilter=this.gl.NEAREST_MIPMAP_LINEAR,this.state.magFilter=this.gl.LINEAR,this.state.wrapS=this.gl.REPEAT,this.state.wrapT=this.gl.REPEAT,this.state.anisotropy=0}bind(){this.glState.textureUnits[this.glState.activeTextureUnit]!==this.id&&(this.gl.bindTexture(this.target,this.texture),this.glState.textureUnits[this.glState.activeTextureUnit]=this.id)}update(e=0){const n=!(this.image===this.store.image&&!this.needsUpdate);if((n||this.glState.textureUnits[e]!==this.id)&&(this.gl.renderer.activeTexture(e),this.bind()),!!n){if(this.needsUpdate=!1,this.flipY!==this.glState.flipY&&(this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL,this.flipY),this.glState.flipY=this.flipY),this.premultiplyAlpha!==this.glState.premultiplyAlpha&&(this.gl.pixelStorei(this.gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,this.premultiplyAlpha),this.glState.premultiplyAlpha=this.premultiplyAlpha),this.unpackAlignment!==this.glState.unpackAlignment&&(this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,this.unpackAlignment),this.glState.unpackAlignment=this.unpackAlignment),this.minFilter!==this.state.minFilter&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_MIN_FILTER,this.minFilter),this.state.minFilter=this.minFilter),this.magFilter!==this.state.magFilter&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_MAG_FILTER,this.magFilter),this.state.magFilter=this.magFilter),this.wrapS!==this.state.wrapS&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_S,this.wrapS),this.state.wrapS=this.wrapS),this.wrapT!==this.state.wrapT&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_T,this.wrapT),this.state.wrapT=this.wrapT),this.wrapR!==this.state.wrapR&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_R,this.wrapR),this.state.wrapR=this.wrapR),this.anisotropy&&this.anisotropy!==this.state.anisotropy&&(this.gl.texParameterf(this.target,this.gl.renderer.getExtension("EXT_texture_filter_anisotropic").TEXTURE_MAX_ANISOTROPY_EXT,this.anisotropy),this.state.anisotropy=this.anisotropy),this.image){if(this.image.width&&(this.width=this.image.width,this.height=this.image.height),this.target===this.gl.TEXTURE_CUBE_MAP)for(let i=0;i<6;i++)this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X+i,this.level,this.internalFormat,this.format,this.type,this.image[i]);else if(ArrayBuffer.isView(this.image))this.target===this.gl.TEXTURE_2D?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.width,this.height,0,this.format,this.type,this.image):(this.target===this.gl.TEXTURE_2D_ARRAY||this.target===this.gl.TEXTURE_3D)&&this.gl.texImage3D(this.target,this.level,this.internalFormat,this.width,this.height,this.length,0,this.format,this.type,this.image);else if(this.image.isCompressedTexture)for(let i=0;i<this.image.length;i++)this.gl.compressedTexImage2D(this.target,i,this.internalFormat,this.image[i].width,this.image[i].height,0,this.image[i].data);else this.target===this.gl.TEXTURE_2D?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.format,this.type,this.image):this.gl.texImage3D(this.target,this.level,this.internalFormat,this.width,this.height,this.length,0,this.format,this.type,this.image);this.generateMipmaps&&(!this.gl.renderer.isWebgl2&&(!Pm(this.image.width)||!Pm(this.image.height))?(this.generateMipmaps=!1,this.wrapS=this.wrapT=this.gl.CLAMP_TO_EDGE,this.minFilter=this.gl.LINEAR):this.gl.generateMipmap(this.target)),this.onUpdate&&this.onUpdate()}else if(this.target===this.gl.TEXTURE_CUBE_MAP)for(let i=0;i<6;i++)this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,this.gl.RGBA,1,1,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,bm);else this.width?this.target===this.gl.TEXTURE_2D?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.width,this.height,0,this.format,this.type,null):this.gl.texImage3D(this.target,this.level,this.internalFormat,this.width,this.height,this.length,0,this.format,this.type,null):this.gl.texImage2D(this.target,0,this.gl.RGBA,1,1,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,bm);this.store.image=this.image}}},dS=class{constructor(e,{width:n=e.canvas.width,height:i=e.canvas.height,target:r=e.FRAMEBUFFER,color:s=1,depth:a=!0,stencil:o=!1,depthTexture:l=!1,wrapS:c=e.CLAMP_TO_EDGE,wrapT:f=e.CLAMP_TO_EDGE,wrapR:h=e.CLAMP_TO_EDGE,minFilter:d=e.LINEAR,magFilter:p=d,type:m=e.UNSIGNED_BYTE,format:x=e.RGBA,internalFormat:g=x,unpackAlignment:u,premultiplyAlpha:v}={}){this.gl=e,this.width=n,this.height=i,this.depth=a,this.stencil=o,this.buffer=this.gl.createFramebuffer(),this.target=r,this.gl.renderer.bindFramebuffer(this),this.textures=[];const _=[];for(let M=0;M<s;M++)this.textures.push(new fc(e,{width:n,height:i,wrapS:c,wrapT:f,wrapR:h,minFilter:d,magFilter:p,type:m,format:x,internalFormat:g,unpackAlignment:u,premultiplyAlpha:v,flipY:!1,generateMipmaps:!1})),this.textures[M].update(),this.gl.framebufferTexture2D(this.target,this.gl.COLOR_ATTACHMENT0+M,this.gl.TEXTURE_2D,this.textures[M].texture,0),_.push(this.gl.COLOR_ATTACHMENT0+M);_.length>1&&this.gl.renderer.drawBuffers(_),this.texture=this.textures[0],l&&(this.gl.renderer.isWebgl2||this.gl.renderer.getExtension("WEBGL_depth_texture"))?(this.depthTexture=new fc(e,{width:n,height:i,minFilter:this.gl.NEAREST,magFilter:this.gl.NEAREST,format:this.stencil?this.gl.DEPTH_STENCIL:this.gl.DEPTH_COMPONENT,internalFormat:e.renderer.isWebgl2?this.stencil?this.gl.DEPTH24_STENCIL8:this.gl.DEPTH_COMPONENT16:this.gl.DEPTH_COMPONENT,type:this.stencil?this.gl.UNSIGNED_INT_24_8:this.gl.UNSIGNED_INT}),this.depthTexture.update(),this.gl.framebufferTexture2D(this.target,this.stencil?this.gl.DEPTH_STENCIL_ATTACHMENT:this.gl.DEPTH_ATTACHMENT,this.gl.TEXTURE_2D,this.depthTexture.texture,0)):(a&&!o&&(this.depthBuffer=this.gl.createRenderbuffer(),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.depthBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.DEPTH_COMPONENT16,n,i),this.gl.framebufferRenderbuffer(this.target,this.gl.DEPTH_ATTACHMENT,this.gl.RENDERBUFFER,this.depthBuffer)),o&&!a&&(this.stencilBuffer=this.gl.createRenderbuffer(),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.stencilBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.STENCIL_INDEX8,n,i),this.gl.framebufferRenderbuffer(this.target,this.gl.STENCIL_ATTACHMENT,this.gl.RENDERBUFFER,this.stencilBuffer)),a&&o&&(this.depthStencilBuffer=this.gl.createRenderbuffer(),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.depthStencilBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.DEPTH_STENCIL,n,i),this.gl.framebufferRenderbuffer(this.target,this.gl.DEPTH_STENCIL_ATTACHMENT,this.gl.RENDERBUFFER,this.depthStencilBuffer))),this.gl.renderer.bindFramebuffer({target:this.target})}setSize(e,n){if(!(this.width===e&&this.height===n)){this.width=e,this.height=n,this.gl.renderer.bindFramebuffer(this);for(let i=0;i<this.textures.length;i++)this.textures[i].width=e,this.textures[i].height=n,this.textures[i].needsUpdate=!0,this.textures[i].update(),this.gl.framebufferTexture2D(this.target,this.gl.COLOR_ATTACHMENT0+i,this.gl.TEXTURE_2D,this.textures[i].texture,0);this.depthTexture?(this.depthTexture.width=e,this.depthTexture.height=n,this.depthTexture.needsUpdate=!0,this.depthTexture.update(),this.gl.framebufferTexture2D(this.target,this.gl.DEPTH_ATTACHMENT,this.gl.TEXTURE_2D,this.depthTexture.texture,0)):(this.depthBuffer&&(this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.depthBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.DEPTH_COMPONENT16,e,n)),this.stencilBuffer&&(this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.stencilBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.STENCIL_INDEX8,e,n)),this.depthStencilBuffer&&(this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.depthStencilBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.DEPTH_STENCIL,e,n))),this.gl.renderer.bindFramebuffer({target:this.target})}}},hS=class xx extends px{constructor(e,{width:n=1,height:i=1,widthSegments:r=1,heightSegments:s=1,attributes:a={}}={}){const o=r,l=s,c=(o+1)*(l+1),f=o*l*6,h=new Float32Array(c*3),d=new Float32Array(c*3),p=new Float32Array(c*2),m=f>65536?new Uint32Array(f):new Uint16Array(f);xx.buildPlane(h,d,p,m,n,i,0,o,l),Object.assign(a,{position:{size:3,data:h},normal:{size:3,data:d},uv:{size:2,data:p},index:{data:m}}),super(e,a)}static buildPlane(e,n,i,r,s,a,o,l,c,f=0,h=1,d=2,p=1,m=-1,x=0,g=0){const u=x,v=s/l,_=a/c;for(let M=0;M<=c;M++){let D=M*_-a/2;for(let P=0;P<=l;P++,x++){let T=P*v-s/2;if(e[x*3+f]=T*p,e[x*3+h]=D*m,e[x*3+d]=o/2,n[x*3+f]=0,n[x*3+h]=0,n[x*3+d]=o>=0?1:-1,i[x*2]=P/l,i[x*2+1]=1-M/c,M===c||P===l)continue;let L=u+P+M*(l+1),w=u+P+(M+1)*(l+1),S=u+P+(M+1)*(l+1)+1,N=u+P+M*(l+1)+1;r[g*6]=L,r[g*6+1]=w,r[g*6+2]=N,r[g*6+3]=w,r[g*6+4]=S,r[g*6+5]=N,g++}}}},pS=class extends px{constructor(e,{attributes:n={}}={}){Object.assign(n,{position:{size:2,data:new Float32Array([-1,-1,3,-1,-1,3])},uv:{size:2,data:new Float32Array([0,0,2,0,0,2])}}),super(e,n)}};const kn=t=>`https://images.unsplash.com/${t}?w=1200&q=80&auto=format&fit=max`,Lm=[{src:kn("photo-1737071371043-761e02b1ef95"),alt:"An iridescent chrome sculpture of a head",title:"Iridescence"},{src:kn("photo-1693645325828-62cd35c8da8f"),alt:"A person in dark clothes standing in front of a white backdrop",title:"White Room"},{src:kn("photo-1739056238917-d89cd05c48d5"),alt:"A twisted chrome form on black",title:"Liquid Metal"},{src:kn("photo-1747191092806-c7da11881986"),alt:"A clay bust shown in profile",title:"Clay Study"},{src:kn("photo-1605034313761-73ea4a0cfbf3"),alt:"Black and white low top sneakers",title:"Low Tops"},{src:kn("photo-1495462911434-be47104d70fa"),alt:"A woman in a wide black hat",title:"Brim"},{src:kn("photo-1786835568925-20cd20007ed0"),alt:"Three swirling shapes in white, gold and silver on grey",title:"Three Forms"},{src:kn("photo-1770249196550-ff6c641165cb"),alt:"A chrome humanoid sculpture",title:"Automaton"},{src:kn("photo-1787181875088-087d612262a7"),alt:"A black textured sculpture with an opening at its center",title:"Obsidian"},{src:kn("photo-1770062422885-2dfcbe8fb65b"),alt:"A woman in a white shirt crouching on a dark set",title:"Poise"},{src:kn("photo-1726910133626-9b573eca70ff"),alt:"Black curved shapes stacked like a fan",title:"Fins"},{src:kn("photo-1604854574958-59047362c165"),alt:"A white plaster bust on a black table",title:"Plaster"}],Dm={liquid:{lensWidth:.74,lensHeight:1.18,tilt:62,roundness:1,bend:.34,reach:.38,curl:"twist",dispersion:.45,liquid:0,followCursor:!1},ribbon:{lensWidth:.8,lensHeight:.8,tilt:0,roundness:1,bend:.34,reach:.34,curl:"twist",dispersion:.4,liquid:0,followCursor:!1},vortex:{lensWidth:.7,lensHeight:.95,tilt:30,roundness:1,bend:.46,reach:.3,curl:"twist",dispersion:.5,liquid:0,followCursor:!1},arch:{lensWidth:.8,lensHeight:.8,tilt:0,roundness:1,bend:.3,reach:.36,curl:"rise",dispersion:.4,liquid:0,followCursor:!1}},mS={portrait:.75,square:1,landscape:4/3},Nm=12,gS=45e5,Im={rise:2.1,bloom:1.6,spin:2.2,deal:1.5,fade:.35},Ta=(t,e)=>((t+e/2)%e+e)%e-e/2,ar=t=>Math.min(Math.max(t,0),1),Zi=t=>1-Math.pow(1-ar(t),3),vS=t=>1-Math.pow(1-ar(t),5),Ra=t=>{const e=ar(t);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2},xS=`#version 300 es
in vec3 position;
in vec2 uv;
uniform vec4 uRect;
uniform vec2 uResolution;
out vec2 vUv;
out vec2 vLocal;
void main() {
  vUv = uv;
  vLocal = vec2(position.x, -position.y) * uRect.zw;
  vec2 px = uRect.xy + vLocal;
  gl_Position = vec4(px.x / uResolution.x * 2.0 - 1.0, 1.0 - px.y / uResolution.y * 2.0, 0.0, 1.0);
}
`,_S=`#version 300 es
precision highp float;
uniform sampler2D tMap;
uniform vec2 uSize;
uniform vec2 uImage;
uniform float uRadius;
uniform float uAlpha;
uniform float uReady;
uniform float uShift;
uniform float uDpr;
uniform vec3 uPlaceholder;
in vec2 vUv;
in vec2 vLocal;
out vec4 fragColor;

float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  float sd = roundedBox(vLocal, uSize * 0.5, min(uRadius, min(uSize.x, uSize.y) * 0.5));
  float mask = clamp(0.5 - sd * uDpr, 0.0, 1.0);
  vec2 local = vLocal / uSize + 0.5;
  float cardAspect = uSize.x / uSize.y;
  float imageAspect = uImage.x / max(uImage.y, 1.0);
  vec2 scale = imageAspect > cardAspect ? vec2(cardAspect / imageAspect, 1.0) : vec2(1.0, imageAspect / cardAspect);
  scale /= 1.08;
  vec2 uv = vec2(local.x, 1.0 - local.y);
  uv = (uv - 0.5) * scale + 0.5;
  uv.x += uShift * (1.0 - scale.x) * 0.5;
  vec3 image = texture(tMap, uv).rgb;
  vec3 color = mix(uPlaceholder, image, uReady);
  float alpha = mask * uAlpha;
  fragColor = vec4(color * alpha, alpha);
}
`,yS=`#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`,MS=`#version 300 es
precision highp float;
uniform sampler2D tScene;
uniform vec2 uResolution;
uniform float uDpr;
uniform vec2 uCenter;
uniform vec2 uHalf;
uniform float uAngle;
uniform float uExponent;
uniform float uInner;
uniform float uOuter;
uniform float uFlow;
uniform float uCurl;
uniform float uDispersion;
uniform float uStrength;
uniform float uSceneAlpha;
out vec4 fragColor;

void main() {
  vec2 frag = gl_FragCoord.xy / uDpr;
  vec2 uv = frag / uResolution;
  vec2 rel = frag - vec2(uCenter.x, uResolution.y - uCenter.y);
  float ca = cos(uAngle);
  float sa = sin(uAngle);
  vec2 local = vec2(ca * rel.x + sa * rel.y, -sa * rel.x + ca * rel.y);
  vec2 k = max(abs(local) / uHalf, vec2(1e-5));
  float nd = pow(pow(k.x, uExponent) + pow(k.y, uExponent), 1.0 / uExponent);
  vec2 grad = pow(k, vec2(uExponent - 1.0)) * sign(local) / uHalf * pow(nd, 1.0 - uExponent);
  float glen = max(length(grad), 1e-6);
  float edge = (nd - 1.0) / glen;
  vec2 outward = grad / glen;
  vec2 normal = vec2(ca * outward.x - sa * outward.y, sa * outward.x + ca * outward.y);
  vec2 along = vec2(-normal.y, normal.x);

  float t = clamp((edge + uInner) / (uInner + uOuter), 0.0, 1.0);
  float ramp = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  float slope = 16.0 * t * t * (1.0 - t) * (1.0 - t);
  float reachX = rel.x / (uResolution.x * 0.5);
  float side = smoothstep(0.02, 0.3, abs(reachX)) * (uCurl == 0.0 ? sign(reachX) : uCurl);
  float lift = ramp * side * uFlow * uStrength;
  vec2 swirl = along * along.y * side * slope * uFlow * uStrength * 0.35;
  vec2 drift = vec2(0.0, -lift) - swirl;
  vec2 shifted = uv + drift / uResolution;

  vec2 texels = uResolution * uDpr;
  vec2 gx = dFdx(shifted);
  vec2 gy = dFdy(shifted);
  gx *= min(1.0, 3.0 / max(length(gx * texels), 1e-4));
  gy *= min(1.0, 3.0 / max(length(gy * texels), 1e-4));

  vec4 color = textureGrad(tScene, shifted, gx, gy);
  vec2 spread = vec2(0.0, side * slope * uFlow * uStrength) / uResolution * uDispersion;
  float spreadPx = length(spread * texels);
  if (color.a > 0.002 && spreadPx > 0.25) {
    vec3 base = color.rgb / color.a;
    vec3 sumColor = vec3(0.0);
    vec3 sumWeight = vec3(0.0);
    for (int i = 0; i < ${Nm}; i++) {
      float s = (float(i) + 0.5) / float(${Nm});
      vec4 c = textureGrad(tScene, shifted + spread * (s - 0.5), gx, gy);
      vec3 w = max(1.0 - abs(vec3(s) - vec3(0.15, 0.5, 0.85)) * 2.6, 0.0) * c.a;
      sumColor += c.rgb * (w / max(c.a, 0.002));
      sumWeight += w;
    }
    vec3 split = mix(base, sumColor / max(sumWeight, vec3(1e-4)), clamp(sumWeight * 2.0, 0.0, 1.0));
    color.rgb = mix(color.rgb, clamp(split, 0.0, 1.0) * color.a, smoothstep(0.25, 1.5, spreadPx));
  }

  fragColor = color * uSceneAlpha;
}
`,SS=({value:t})=>A.jsx("span",{className:"flex-carousel__digits",children:String(t).padStart(2,"0").split("").map((e,n)=>A.jsx("span",{className:"flex-carousel__digit",children:A.jsx("span",{className:"flex-carousel__reel",style:{transform:`translateY(${-Number(e)*10}%)`},children:"0123456789".split("").map(i=>A.jsx("span",{children:i},i))})},n))}),ES=({items:t=Lm,preset:e="liquid",intro:n="rise",cardHeight:i=.5,gap:r=12,radius:s=0,fit:a="natural",lensWidth:o,lensHeight:l,tilt:c,roundness:f,bend:h,reach:d,curl:p,dispersion:m,liquid:x,followCursor:g,squeeze:u=.2,focusOnClick:v=!0,autoplay:_=!1,interval:M=4,captions:D=!0,captureWheel:P=!0,onChange:T,onSelect:L,className:w="",style:S})=>{const N=Pe.useRef(null),F=Pe.useRef(null),I=Pe.useRef(t),O=Pe.useRef(null),q=Pe.useRef({onChange:T,onSelect:L}),[z,X]=Pe.useState(0),[E,H]=Pe.useState(!1),[$,C]=Pe.useState(!1),Se=Dm[e]||Dm.liquid,Ie=(ue,Ae)=>ue??Se[Ae],ee=t&&t.length?t:Lm,me=ee.map(ue=>ue.src).join("|");Pe.useEffect(()=>{var ue;I.current=ee,q.current={onChange:T,onSelect:L},F.current={intro:n,cardHeight:i,gap:r,radius:s,fit:a,lensWidth:Ie(o,"lensWidth"),lensHeight:Ie(l,"lensHeight"),tilt:Ie(c,"tilt"),roundness:Ie(f,"roundness"),bend:Ie(h,"bend"),reach:Ie(d,"reach"),curl:Ie(p,"curl"),dispersion:Ie(m,"dispersion"),liquid:Ie(x,"liquid"),followCursor:Ie(g,"followCursor"),squeeze:u,focusOnClick:v,autoplay:_,interval:M,captureWheel:P},(ue=O.current)==null||ue.wake()}),Pe.useEffect(()=>{var ue;(ue=O.current)==null||ue.setItems(I.current)},[me]),Pe.useEffect(()=>{var Zt,dt;const ue=N.current;if(!ue)return;const Ae=new hM({dpr:Math.min(window.devicePixelRatio||1,2),alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1}),Me=Ae.gl;if(!Ae.isWebgl2){(Zt=Me.getExtension("WEBGL_lose_context"))==null||Zt.loseContext();return}Me.clearColor(0,0,0,0);const je=Me.canvas;je.style.display="block",je.style.width="100%",je.style.height="100%",je.setAttribute("aria-hidden","true"),ue.prepend(je);const ze=new _m(Me,{vertex:xS,fragment:_S,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{tMap:{value:new fc(Me)},uRect:{value:[0,0,1,1]},uResolution:{value:[1,1]},uSize:{value:[1,1]},uImage:{value:[1,1]},uRadius:{value:16},uAlpha:{value:1},uReady:{value:0},uShift:{value:0},uDpr:{value:1},uPlaceholder:{value:[.5,.5,.5]}}});ze.setBlendFunc(Me.ONE,Me.ONE_MINUS_SRC_ALPHA);const $e=new Cm(Me,{geometry:new hS(Me),program:ze}),B=new dS(Me,{width:2,height:2,depth:!1,minFilter:Me.LINEAR_MIPMAP_LINEAR,magFilter:Me.LINEAR}),pe={tScene:{value:B.texture},uResolution:{value:[1,1]},uDpr:{value:1},uCenter:{value:[0,0]},uHalf:{value:[1,1]},uAngle:{value:0},uExponent:{value:2},uInner:{value:60},uOuter:{value:80},uFlow:{value:0},uCurl:{value:0},uDispersion:{value:0},uStrength:{value:0},uSceneAlpha:{value:0}},ae=new Cm(Me,{geometry:new pS(Me),program:new _m(Me,{vertex:yS,fragment:MS,uniforms:pe,depthTest:!1,depthWrite:!1})}),ge=((dt=window.matchMedia)==null?void 0:dt.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,xe=Ae.getExtension("EXT_texture_filter_anisotropic")?8:0;let Fe=[],ye=1,b=1,y=0,k=0,V=0,Y="spring",G=0,ve=0,he=performance.now(),_e=!0,Ye=!0,Z=!0,fe=-1,Re=-1/0,Ue=performance.now(),De=!1,ke=0,J=0,Te=null,U=!1,ne="",j=1,te=0,de=0;const ce={x:0,y:0,vx:0,vy:0,ready:!1},ie={x:0,y:0,over:!1,down:!1,id:-1,startX:0,startY:0,startPos:0,dragging:!1,touch:!1,samples:[]},Ee={kind:"none",t:0,running:!1,done:!1,readyAt:0},Ce={index:-1,pending:-1,t:0,v:0,target:0};let Xe=[];const at=(Q,be)=>{const Le=new fc(Me,{generateMipmaps:!0,minFilter:Me.LINEAR_MIPMAP_LINEAR,magFilter:Me.LINEAR,anisotropy:xe}),Oe={item:Q,index:be,texture:Le,aspect:.8,loaded:!1,failed:!1,ready:0,color:[.5,.5,.5],image:[1,1],dispose:()=>{}},et=new Image;return et.crossOrigin="anonymous",et.decoding="async",et.onload=()=>{if(!(!Ye||!Fe.includes(Oe))){Le.image=et,Le.update(),Oe.image=[et.naturalWidth||1,et.naturalHeight||1],Oe.aspect=Oe.image[0]/Oe.image[1];try{const Ze=document.createElement("canvas");Ze.width=8,Ze.height=8;const ct=Ze.getContext("2d",{willReadFrequently:!0});if(ct){ct.drawImage(et,0,0,8,8);const ot=ct.getImageData(0,0,8,8).data,Mt=[0,0,0];for(let Dt=0;Dt<ot.length;Dt+=4)Mt[0]+=ot[Dt],Mt[1]+=ot[Dt+1],Mt[2]+=ot[Dt+2];Oe.color=Mt.map(Dt=>Dt/64/255)}}catch{Oe.color=[.5,.5,.5]}Oe.loaded=!0,Z=!0,W()}},et.onerror=()=>{Ye&&(Oe.failed=!0,Z=!0,W())},et.src=Q.src,Oe.dispose=()=>{et.onload=null,et.onerror=null,Me.deleteTexture(Le.texture)},Oe},ft=Q=>{Fe.forEach(be=>be.dispose()),Fe=Q.map(at),fe=-1,Te=null,U=!0,Ce.target=0,Ce.t=0,Ce.v=0,Ce.pending=-1,C(!1),Ee.readyAt=performance.now(),Z=!0,W()},He=Q=>{const be=Math.max(24,Q.cardHeight*b),Le=mS[Q.fit],Oe=Fe.map(ct=>(Le||ct.aspect)*be),et=[];let Ze=0;for(let ct=0;ct<Oe.length;ct++)et.push(Ze+Oe[ct]/2),Ze+=Oe[ct]+Q.gap;return{cardH:be,widths:Oe,centers:et,gap:Q.gap,loop:Math.max(Ze,1)}},Ve=(Q,be)=>{let Le=0,Oe=1/0;for(let et=0;et<Q.centers.length;et++){const Ze=Math.abs(Ta(Q.centers[et]-be,Q.loop));Ze<Oe&&(Oe=Ze,Le=et)}return Le},tt=(Q,be)=>{const Le=Ve(Q,be);return be+Ta(Q.centers[Le]-be,Q.loop)},Ut=(Q,be,Le)=>{const Oe=Ve(Q,Le),et=Ta(Le-Q.centers[Oe],Q.loop);return Math.round((Le-et-Q.centers[Oe])/Q.loop)*be.loop+be.centers[Oe]+et*(be.widths[Oe]/Q.widths[Oe])},Fn=(Q,be)=>{let Le=tt(Q,V),Oe=Ve(Q,Le);const et=Q.centers.length;for(let Ze=0;Ze<Math.abs(be);Ze++){const ct=(Oe+(be>0?1:et-1))%et,ot=be>0?Q.widths[Oe]/2+Q.gap+Q.widths[ct]/2:-(Q.widths[ct]/2+Q.gap+Q.widths[Oe]/2);Le+=ot,Oe=ct}V=Le,Y="spring",Z=!0,W()},_i=(Q,be)=>{const Le=(be%Q.centers.length+Q.centers.length)%Q.centers.length;V=V+Ta(Q.centers[Le]-V,Q.loop),Y="spring",Z=!0,W()},mt=Q=>{Ce.index=Q,Ce.pending=-1,Ce.target=1,C(!0),Z=!0,W()},Ct=()=>(Ce.pending=-1,Ce.target===0?!1:(Ce.target=0,C(!1),Z=!0,W(),!0)),qt=()=>{Ee.running&&(Ee.t=1)},Un=()=>{const Q=Ee.running?Ee.t:Ee.done?1:0,be={sceneAlpha:1,strength:1,card:null};if(!Ee.done&&!Ee.running)return be.sceneAlpha=0,be.strength=0,be;if(Q>=1)return be;const Le=Ee.kind;return Le==="rise"?(be.strength=Ra((Q-.3)/.65),be.card=Oe=>{const et=Math.min(Math.abs(Oe)/(ye*.6),1)*.34,Ze=ar((Q-et)/.6);return{alpha:ar(Ze*4),x:0,y:(1-vS(Ze))*b*.62,scale:.5+.5*Ra((Ze-.18)/.82)}}):Le==="bloom"?(be.strength=Ra((Q-.2)/.8),be.card=Oe=>{const et=Math.min(Math.abs(Oe)/(ye*.6),1)*.25,Ze=Zi((Q-et)/.55);return{alpha:Ze,x:0,y:0,scale:.92+.08*Ze}}):Le==="spin"?(be.sceneAlpha=Zi(Q/.25),be.strength=Zi((Q-.55)/.45)):Le==="deal"?(be.strength=Zi((Q-.45)/.5),be.card=Oe=>{const et=Math.min(Math.abs(Oe)/(ye*.6),1)*.3,Ze=Zi((Q-.12-et)/.5);return{alpha:Zi((Q-et)/.12),x:-Oe*(1-Ze),y:0,scale:1}}):(be.sceneAlpha=Zi(Q),be.strength=Zi(Q)),be},On=(Q,be)=>{const Le=ge&&Q.intro!=="none"?"fade":Q.intro;if(Ee.kind=Im[Le]?Le:"none",Ee.running=Ee.kind!=="none",Ee.done=!Ee.running,Ee.t=0,Ee.done&&H(!0),Ee.kind==="spin"){const Oe=be.loop*1.6+ye;y=V+Oe,k=-Oe*3,Y="spring"}};let En=!1;const ha=()=>{ye=Math.max(1,ue.clientWidth),b=Math.max(1,ue.clientHeight),Ae.dpr=Math.min(window.devicePixelRatio||1,2,Math.sqrt(gS/(ye*b))),Ae.setSize(ye,b),B.setSize(Math.max(2,Math.round(ye*Ae.dpr)),Math.max(2,Math.round(b*Ae.dpr))),pe.tScene.value=B.texture,Z=!0},Tr=()=>{En=!0,W()},R=Q=>{var Qh,Jh;if(ve=0,En&&(En=!1,ha()),!Ye)return;const be=F.current,Le=Math.min(.05,Math.max(.001,(Q-he)/1e3));if(he=Q,!be||!Fe.length){_e&&(ve=requestAnimationFrame(R));return}const Oe=He(be),et=Fe.length;let Ze=!1;if(U?(V=tt(Oe,V),y=V,k=0,U=!1):Te&&Te.loop!==Oe.loop&&(y=Ut(Te,Oe,y),V=Ut(Te,Oe,V),ie.startPos=y+(ie.x-ie.startX),Ze=!0),Te=Oe,!Ee.running&&!Ee.done&&(Fe.every(Qt=>Qt.loaded||Qt.failed)||Q-Ee.readyAt>3500)&&(V=tt(Oe,V),y=V,On(be,Oe)),Ee.running&&(Ee.t=Math.min(1,Ee.t+Le/(Im[Ee.kind]||1)),Ee.t>=1&&(Ee.running=!1,Ee.done=!0,H(!0)),Ze=!0),Y==="wheel"&&Q-G>150&&(V=tt(Oe,V),Y="spring"),ie.dragging)Ze=!0;else{const Qt=Ee.running&&Ee.kind==="spin"?9:Y==="wheel"?80:55,ma=2*Math.sqrt(Qt),rs=Math.ceil(Le/(1/240)),ga=Le/rs;for(let va=0;va<rs;va++){const Co=Qt*(V-y)-ma*k;k+=Co*ga,y+=k*ga}Math.abs(V-y)<.05&&Math.abs(k)<.5?(y=V,k=0):Ze=!0}if(Math.abs(y)>Oe.loop*8){const gn=Math.round(y/Oe.loop)*Oe.loop;y-=gn,V-=gn,ie.startPos-=gn}const ct=Ve(Oe,y);ct!==fe&&(fe=ct,X(ct),(Jh=(Qh=q.current).onChange)==null||Jh.call(Qh,ct,I.current[ct])),Ce.pending>=0&&Y==="spring"&&Math.abs(V-y)<1.5&&Math.abs(k)<30&&(ct===Ce.pending?mt(ct):Ce.pending=-1),be.autoplay&&!ge&&Ee.done&&Ce.target===0&&Ce.t<.01&&!ie.over&&!ie.down&&!De&&Y==="spring"&&Math.abs(V-y)<1&&Q-Re>3e3&&Q-Ue>be.interval*1e3&&(Ue=Q,Fn(Oe,1)),be.autoplay&&!ge&&(Ze=!0);const ot=Math.abs(y-de)/Le;de=y;const Mt=ge?0:Math.min(ot/2600,1);te+=(Mt-te)*(1-Math.exp(-Le/(Mt>te?.07:.35))),te>.001&&(Ze=!0);const Dt=ge?0:be.liquid,Ot=Math.max(-1,Math.min(1,k/2200)),Kt=120,wn=2*Math.sqrt(Kt)*.32;J+=(Kt*(Ot-ke)-wn*J)*Le,ke+=J*Le,(Math.abs(ke)>5e-4||Math.abs(J)>.005)&&(Ze=!0);const pa=64;Ce.v+=(pa*(Ce.target-Ce.t)-2*Math.sqrt(pa)*Ce.v)*Le,Ce.t+=Ce.v*Le,Math.abs(Ce.target-Ce.t)<5e-4&&Math.abs(Ce.v)<.001?(Ce.t=Ce.target,Ce.v=0):Ze=!0;const Ic=ar(Ce.t),Fc=Ra(Ic),n_=Ce.index>=0&&Ce.index<et?Oe.widths[Ce.index]:Oe.cardH,Wh=Math.max(1,Math.min(1.3,b*.84/Oe.cardH,ye*.92/n_)),Xh=1+(Wh-1)*Fc;Math.abs(Xh-j)>5e-4&&(j=Xh,ue.style.setProperty("--flex-carousel-lift",j.toFixed(4)));const To=Un(),Uc=ye/2,Oc=b/2,jh=be.followCursor&&ie.over&&!ie.dragging&&!ie.touch&&Ce.target===0,Yh=jh?ie.x:Uc,qh=jh?ie.y:Oc;ce.ready||(ce.x=Uc,ce.y=Oc,ce.ready=!0);const kc=110,Zh=2*Math.sqrt(kc)*.8;ce.vx+=(kc*(Yh-ce.x)-Zh*ce.vx)*Le,ce.vy+=(kc*(qh-ce.y)-Zh*ce.vy)*Le,ce.x+=ce.vx*Le,ce.y+=ce.vy*Le,(Math.abs(Yh-ce.x)+Math.abs(qh-ce.y)>.2||Math.abs(ce.vx)+Math.abs(ce.vy)>.5)&&(Ze=!0);const i_=Oe.cardH;let Bc=be.lensWidth*ye/2,zc=be.lensHeight*ye/2;const Kh=Math.abs(ke)*Dt;Bc*=1+Kh*.16,zc*=1-Kh*.08;const r_=ce.x-ke*14*Dt;for(let gn=0;gn<et;gn++){const Qt=Fe[gn];Qt.loaded&&Qt.ready<1&&(Qt.ready=Math.min(1,Qt.ready+Le/.45),Ze=!0)}const s_=!Ee.done;if(Z||Ze||ie.dragging){Z=!1,Xe=[];const gn=Ae.dpr;ze.uniforms.uResolution.value=[ye,b],ze.uniforms.uDpr.value=gn,ze.uniforms.uRadius.value=be.radius;const Qt=1-ar(be.squeeze)*te,ma=[];for(let St=0;St<et;St++){const ui=Oe.widths[St],a_=Ta(Oe.centers[St]-y,Oe.loop);for(let Hc=-3;Hc<=3;Hc++){const Rr=a_+Hc*Oe.loop;if(Math.abs(Rr)-ui/2>ye+40)continue;const Yi=To.card?To.card(Rr):null;let bo=Uc+Rr+(Yi?Yi.x:0),Vc=Qt*(Yi?Yi.scale:1),Gc=Yi?Yi.alpha:1;if(Ic>0)if(St===Ce.index&&Math.abs(Rr)<ui)Vc*=1+(Wh-1)*Fc;else{const o_=Math.min(Math.abs(Rr)/ye,1)*.25,$h=Ra(Ic*1.25-o_);bo+=Math.sign(Rr)*$h*ye*.7,Gc*=1-$h}const Wc=ui*Vc;Gc<=.001||bo+Wc/2<-40||bo-Wc/2>ye+40||ma.push({i:St,rel:Rr,x:bo,y:Oc+(Yi?Yi.y:0),cw:Wc,ch:i_*Vc,alpha:Gc})}}ma.sort((St,ui)=>Math.abs(ui.rel)-Math.abs(St.rel));let rs=!0;for(const St of ma){const ui=Fe[St.i];ze.uniforms.tMap.value=ui.texture,ze.uniforms.uRect.value=[St.x,St.y,St.cw+2,St.ch+2],ze.uniforms.uSize.value=[St.cw,St.ch],ze.uniforms.uImage.value=ui.image,ze.uniforms.uAlpha.value=St.alpha,ze.uniforms.uReady.value=ui.ready,ze.uniforms.uShift.value=ge?0:Math.max(-1,Math.min(1,St.rel/(ye*.75))),ze.uniforms.uPlaceholder.value=ui.color,Ae.render({scene:$e,target:B,clear:rs}),rs=!1,Xe.push({index:St.i,x0:St.x-St.cw/2,x1:St.x+St.cw/2,y0:St.y-St.ch/2,y1:St.y+St.ch/2})}rs&&(Ae.bindFramebuffer(B),Me.viewport(0,0,B.width,B.height),Me.clear(Me.COLOR_BUFFER_BIT)),Ae.bindFramebuffer(),B.texture.bind(),Me.generateMipmap(Me.TEXTURE_2D),pe.uResolution.value=[ye,b],pe.uDpr.value=gn,pe.uCenter.value=[r_,ce.y],pe.uHalf.value=[Math.max(Bc,1),Math.max(zc,1)],pe.uAngle.value=be.tilt*Math.PI/180,pe.uExponent.value=2+Math.pow(1-ar(be.roundness),1.5)*10;const ga=Math.max(Bc,1),va=Math.max(zc,1),Co=Math.max(4,be.reach*(ga+va)*.5);pe.uInner.value=Co,pe.uOuter.value=Co*1.6,pe.uFlow.value=be.bend*(ga+va)*.45,pe.uCurl.value=be.curl==="rise"?1:be.curl==="fall"?-1:0,pe.uDispersion.value=be.dispersion*.12*(1+Math.abs(ke)*Dt*1.2),pe.uStrength.value=To.strength*(1-Fc),pe.uSceneAlpha.value=To.sceneAlpha,Ae.render({scene:ae})}let Ro="";if(ie.over&&!ie.dragging&&Ee.done&&be.focusOnClick){const gn=Xe.find(Qt=>ie.x>=Qt.x0&&ie.x<=Qt.x1&&ie.y>=Qt.y0&&ie.y<=Qt.y1);Ce.target>0?Ro="close":gn&&(Ro="open")}Ro!==ne&&(ne=Ro,ne?ue.setAttribute("data-hover",ne):ue.removeAttribute("data-hover")),_e&&(Ze||s_||Z||ie.down)&&(ve=requestAnimationFrame(R))},W=()=>{ve||!_e||!Ye||(he=performance.now(),ve=requestAnimationFrame(R))},se=Q=>{const be=ue.getBoundingClientRect();return[Q.clientX-be.left,Q.clientY-be.top]},oe=Q=>{if(Q.button!==void 0&&Q.button>0)return;qt();const[be,Le]=se(Q);ie.down=!0,ie.id=Q.pointerId,ie.touch=Q.pointerType==="touch",ie.startX=be,ie.startY=Le,ie.x=be,ie.y=Le,ie.startPos=y,ie.dragging=!1,ie.samples=[{x:be,t:performance.now()}],Re=performance.now(),Math.abs(k)>40&&(V=y,k=0),Z=!0,W()},K=Q=>{const[be,Le]=se(Q);if(ie.x=be,ie.y=Le,ie.over=!0,ie.down&&Q.pointerId===ie.id){const Oe=be-ie.startX,et=Le-ie.startY,Ze=ie.touch?10:5;if(!ie.dragging){if(ie.touch&&Math.abs(et)>Ze&&Math.abs(et)>Math.abs(Oe)){ie.down=!1;return}if(Math.abs(Oe)>Ze){ie.dragging=!0,ie.startX=be,ie.startPos=y,Ct();try{ue.setPointerCapture(Q.pointerId)}catch{ie.dragging=!0}ue.setAttribute("data-dragging","")}}if(ie.dragging){y=ie.startPos-(be-ie.startX),V=y,k=0;const ct=performance.now();for(ie.samples.push({x:be,t:ct});ie.samples.length>2&&ct-ie.samples[0].t>100;)ie.samples.shift()}}Z=!0,W()},Be=Q=>{var ct,ot;if(!ie.down||Q.pointerId!==ie.id)return;ie.down=!1,ue.removeAttribute("data-dragging");const be=F.current;if(!be)return;const Le=He(be);if(Re=performance.now(),ie.dragging){ie.dragging=!1;const Mt=performance.now(),Dt=ie.samples[0],Ot=ie.samples[ie.samples.length-1];let Kt=0;Dt&&Ot&&Ot.t>Dt.t&&Mt-Ot.t<70&&(Kt=-((Ot.x-Dt.x)/(Ot.t-Dt.t))*1e3),k=Kt;const wn=tt(Le,y+Kt*.32);V=wn,Math.abs(Kt)>400&&Math.abs(wn-y)<1&&Fn(Le,Kt>0?1:-1),Y="spring",W();return}if(Ct())return;const[Oe,et]=se(Q),Ze=Xe.find(Mt=>Oe>=Mt.x0&&Oe<=Mt.x1&&et>=Mt.y0&&et<=Mt.y1);if(Ze)if(Ze.index===fe&&Math.abs(V-y)<2)(ot=(ct=q.current).onSelect)==null||ot.call(ct,Ze.index,I.current[Ze.index]),be.focusOnClick&&mt(Ze.index);else{const Mt=(Ze.x0+Ze.x1)/2-ye/2;V=tt(Le,y+Mt),Y="spring",be.focusOnClick&&(Ce.pending=Ze.index),W()}},We=()=>{ie.over=!1,Z=!0,W()},Ke=()=>{ie.down=!1,ie.dragging=!1,ue.removeAttribute("data-dragging");const Q=F.current;Q&&(V=tt(He(Q),y),Y="spring",W())},Qe=Q=>{const be=F.current;if(!be||Q.ctrlKey)return;let Le=Q.deltaX,Oe=Q.deltaY;Q.shiftKey&&Math.abs(Le)<Math.abs(Oe)&&(Le=Oe,Oe=0);const et=Q.deltaMode===1?16:Q.deltaMode===2?b:1,Ze=Math.abs(Le)>Math.abs(Oe);if(!Ze&&!be.captureWheel||(Q.preventDefault(),qt(),Re=performance.now(),Ct()))return;const ct=Math.max(-120,Math.min(120,(Ze?Le:Oe)*et));V+=ct*1.25,Y="wheel",G=performance.now(),W()},nt=Q=>{var Oe,et;const be=F.current;if(!be)return;const Le=He(be);if(Q.key==="ArrowRight"||Q.key==="ArrowDown")Q.preventDefault(),qt(),Ct(),Re=performance.now(),Fn(Le,1);else if(Q.key==="ArrowLeft"||Q.key==="ArrowUp")Q.preventDefault(),qt(),Ct(),Re=performance.now(),Fn(Le,-1);else if(Q.key==="Home")Q.preventDefault(),Ct(),_i(Le,0);else if(Q.key==="End")Q.preventDefault(),Ct(),_i(Le,Fe.length-1);else if(Q.key==="Escape")Ct()&&Q.preventDefault();else if(Q.key==="Enter"||Q.key===" "){if(Q.preventDefault(),Ct()||fe<0)return;(et=(Oe=q.current).onSelect)==null||et.call(Oe,fe,I.current[fe]),be.focusOnClick&&mt(fe)}},it=()=>{De=!0},Je=()=>{De=!1},ut=()=>{document.hidden||W()};ue.addEventListener("pointerdown",oe),ue.addEventListener("pointermove",K),ue.addEventListener("pointerup",Be),ue.addEventListener("pointerleave",We),ue.addEventListener("pointercancel",Ke),ue.addEventListener("wheel",Qe,{passive:!1}),ue.addEventListener("keydown",nt),ue.addEventListener("focus",it),ue.addEventListener("blur",Je),document.addEventListener("visibilitychange",ut);const gt=new ResizeObserver(Tr);gt.observe(ue);const xt=new IntersectionObserver(([Q])=>{_e=Q.isIntersecting,W()});return xt.observe(ue),O.current={wake:()=>{Z=!0,W()},setItems:ft},Tr(),ft(I.current),()=>{var Q;Ye=!1,_e=!1,O.current=null,cancelAnimationFrame(ve),gt.disconnect(),xt.disconnect(),ue.removeEventListener("pointerdown",oe),ue.removeEventListener("pointermove",K),ue.removeEventListener("pointerup",Be),ue.removeEventListener("pointerleave",We),ue.removeEventListener("pointercancel",Ke),ue.removeEventListener("wheel",Qe),ue.removeEventListener("keydown",nt),ue.removeEventListener("focus",it),ue.removeEventListener("blur",Je),document.removeEventListener("visibilitychange",ut),Fe.forEach(be=>be.dispose()),Fe=[],(Q=Me.getExtension("WEBGL_lose_context"))==null||Q.loseContext(),je.parentNode&&je.parentNode.removeChild(je)}},[]);const we=ee[z]||ee[0],re=we?we.title||we.alt||`Image ${z+1}`:"";return A.jsxs("div",{ref:N,className:`flex-carousel ${w}`.trim(),style:{...S,"--flex-carousel-half":`${Math.min(Math.max(i,.05),1)*50}%`},role:"region","aria-roledescription":"carousel","aria-label":"Image carousel",tabIndex:0,children:[D&&we&&E&&A.jsxs("div",{className:"flex-carousel__caption","aria-hidden":"true",children:[A.jsxs("span",{className:"flex-carousel__title",children:[we.title||we.alt,we.subtitle&&A.jsx("span",{className:"flex-carousel__subtitle",children:we.subtitle})]},z),A.jsxs("span",{className:"flex-carousel__count","data-hidden":$?"":void 0,children:[A.jsx(SS,{value:z+1}),A.jsx("span",{className:"flex-carousel__slash",children:"/"}),A.jsx("span",{children:String(ee.length).padStart(2,"0")})]})]}),A.jsx("div",{className:"flex-carousel__live","aria-live":"polite","aria-atomic":"true",children:`${re}, ${z+1} of ${ee.length}`})]})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Nh="170",wS=0,Fm=1,AS=2,_x=1,TS=2,Ri=3,Vi=0,Sn=1,Li=2,_r=0,Gs=1,Um=2,Om=3,km=4,RS=5,Br=100,CS=101,bS=102,PS=103,LS=104,DS=200,NS=201,IS=202,FS=203,Qf=204,Jf=205,US=206,OS=207,kS=208,BS=209,zS=210,HS=211,VS=212,GS=213,WS=214,$f=0,ed=1,td=2,$s=3,nd=4,id=5,rd=6,sd=7,yx=0,XS=1,jS=2,yr=0,YS=1,qS=2,ZS=3,KS=4,QS=5,JS=6,$S=7,Mx=300,ea=301,ta=302,ad=303,od=304,Pc=306,ld=1e3,Wr=1001,cd=1002,li=1003,eE=1004,Yo=1005,ri=1006,Eu=1007,ur=1008,Gi=1009,Sx=1010,Ex=1011,mo=1012,Ih=1013,$r=1014,Ii=1015,So=1016,Fh=1017,Uh=1018,na=1020,wx=35902,Ax=1021,Tx=1022,si=1023,Rx=1024,Cx=1025,Ws=1026,ia=1027,bx=1028,Oh=1029,Px=1030,kh=1031,Bh=1033,Nl=33776,Il=33777,Fl=33778,Ul=33779,ud=35840,fd=35841,dd=35842,hd=35843,pd=36196,md=37492,gd=37496,vd=37808,xd=37809,_d=37810,yd=37811,Md=37812,Sd=37813,Ed=37814,wd=37815,Ad=37816,Td=37817,Rd=37818,Cd=37819,bd=37820,Pd=37821,Ol=36492,Ld=36494,Dd=36495,Lx=36283,Nd=36284,Id=36285,Fd=36286,tE=3200,nE=3201,iE=0,rE=1,or="",zn="srgb",ca="srgb-linear",Lc="linear",_t="srgb",as=7680,Bm=519,sE=512,aE=513,oE=514,Dx=515,lE=516,cE=517,uE=518,fE=519,zm=35044,Hm="300 es",Fi=2e3,dc=2001;class ua{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Vm=1234567;const Za=Math.PI/180,go=180/Math.PI;function fa(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[t&255]+rn[t>>8&255]+rn[t>>16&255]+rn[t>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[n&63|128]+rn[n>>8&255]+"-"+rn[n>>16&255]+rn[n>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function fn(t,e,n){return Math.max(e,Math.min(n,t))}function zh(t,e){return(t%e+e)%e}function dE(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function hE(t,e,n){return t!==e?(n-t)/(e-t):0}function Ka(t,e,n){return(1-n)*t+n*e}function pE(t,e,n,i){return Ka(t,e,1-Math.exp(-n*i))}function mE(t,e=1){return e-Math.abs(zh(t,e*2)-e)}function gE(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function vE(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function xE(t,e){return t+Math.floor(Math.random()*(e-t+1))}function _E(t,e){return t+Math.random()*(e-t)}function yE(t){return t*(.5-Math.random())}function ME(t){t!==void 0&&(Vm=t);let e=Vm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function SE(t){return t*Za}function EE(t){return t*go}function wE(t){return(t&t-1)===0&&t!==0}function AE(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function TE(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function RE(t,e,n,i,r){const s=Math.cos,a=Math.sin,o=s(n/2),l=a(n/2),c=s((e+i)/2),f=a((e+i)/2),h=s((e-i)/2),d=a((e-i)/2),p=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":t.set(o*f,l*h,l*d,o*c);break;case"YZY":t.set(l*d,o*f,l*h,o*c);break;case"ZXZ":t.set(l*h,l*d,o*f,o*c);break;case"XZX":t.set(o*f,l*m,l*p,o*c);break;case"YXY":t.set(l*p,o*f,l*m,o*c);break;case"ZYZ":t.set(l*m,l*p,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ss(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function ln(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const CE={DEG2RAD:Za,RAD2DEG:go,generateUUID:fa,clamp:fn,euclideanModulo:zh,mapLinear:dE,inverseLerp:hE,lerp:Ka,damp:pE,pingpong:mE,smoothstep:gE,smootherstep:vE,randInt:xE,randFloat:_E,randFloatSpread:yE,seededRandom:ME,degToRad:SE,radToDeg:EE,isPowerOfTwo:wE,ceilPowerOfTwo:AE,floorPowerOfTwo:TE,setQuaternionFromProperEuler:RE,normalize:ln,denormalize:Ss};class Et{constructor(e=0,n=0){Et.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(fn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class rt{constructor(e,n,i,r,s,a,o,l,c){rt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){const f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=n,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],h=i[7],d=i[2],p=i[5],m=i[8],x=r[0],g=r[3],u=r[6],v=r[1],_=r[4],M=r[7],D=r[2],P=r[5],T=r[8];return s[0]=a*x+o*v+l*D,s[3]=a*g+o*_+l*P,s[6]=a*u+o*M+l*T,s[1]=c*x+f*v+h*D,s[4]=c*g+f*_+h*P,s[7]=c*u+f*M+h*T,s[2]=d*x+p*v+m*D,s[5]=d*g+p*_+m*P,s[8]=d*u+p*M+m*T,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return n*a*f-n*o*c-i*s*f+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=f*a-o*c,d=o*l-f*s,p=c*s-a*l,m=n*h+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=h*x,e[1]=(r*c-f*i)*x,e[2]=(o*i-r*a)*x,e[3]=d*x,e[4]=(f*n-r*l)*x,e[5]=(r*s-o*n)*x,e[6]=p*x,e[7]=(i*l-c*n)*x,e[8]=(a*n-i*s)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(wu.makeScale(e,n)),this}rotate(e){return this.premultiply(wu.makeRotation(-e)),this}translate(e,n){return this.premultiply(wu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wu=new rt;function Nx(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function hc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function bE(){const t=hc("canvas");return t.style.display="block",t}const Gm={};function Oa(t){t in Gm||(Gm[t]=!0,console.warn(t))}function PE(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}function LE(t){const e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function DE(t){const e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ht={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===_t&&(t.r=Oi(t.r),t.g=Oi(t.g),t.b=Oi(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===_t&&(t.r=Xs(t.r),t.g=Xs(t.g),t.b=Xs(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===or?Lc:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function Oi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Xs(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}const Wm=[.64,.33,.3,.6,.15,.06],Xm=[.2126,.7152,.0722],jm=[.3127,.329],Ym=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qm=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ht.define({[ca]:{primaries:Wm,whitePoint:jm,transfer:Lc,toXYZ:Ym,fromXYZ:qm,luminanceCoefficients:Xm,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:Wm,whitePoint:jm,transfer:_t,toXYZ:Ym,fromXYZ:qm,luminanceCoefficients:Xm,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}});let os;class NE{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{os===void 0&&(os=hc("canvas")),os.width=e.width,os.height=e.height;const i=os.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=os}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=hc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Oi(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Oi(n[i]/255)*255):n[i]=Oi(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let IE=0;class Ix{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:IE++}),this.uuid=fa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Au(r[a].image)):s.push(Au(r[a]))}else s=Au(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Au(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?NE.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let FE=0;class hn extends ua{constructor(e=hn.DEFAULT_IMAGE,n=hn.DEFAULT_MAPPING,i=Wr,r=Wr,s=ri,a=ur,o=si,l=Gi,c=hn.DEFAULT_ANISOTROPY,f=or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:FE++}),this.uuid=fa(),this.name="",this.source=new Ix(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ld:e.x=e.x-Math.floor(e.x);break;case Wr:e.x=e.x<0?0:1;break;case cd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ld:e.y=e.y-Math.floor(e.y);break;case Wr:e.y=e.y<0?0:1;break;case cd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Mx;hn.DEFAULT_ANISOTROPY=1;class Ft{constructor(e=0,n=0,i=0,r=1){Ft.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],f=l[4],h=l[8],d=l[1],p=l[5],m=l[9],x=l[2],g=l[6],u=l[10];if(Math.abs(f-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const _=(c+1)/2,M=(p+1)/2,D=(u+1)/2,P=(f+d)/4,T=(h+x)/4,L=(m+g)/4;return _>M&&_>D?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=P/i,s=T/i):M>D?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=P/r,s=L/r):D<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),i=T/s,r=L/s),this.set(i,r,s,n),this}let v=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-f)*(d-f));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-x)/v,this.z=(d-f)/v,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class UE extends ua{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Ft(0,0,e,n),this.scissorTest=!1,this.viewport=new Ft(0,0,e,n);const r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new hn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Ix(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class es extends UE{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Fx extends hn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=li,this.minFilter=li,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class OE extends hn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=li,this.minFilter=li,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Eo{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],f=i[r+2],h=i[r+3];const d=s[a+0],p=s[a+1],m=s[a+2],x=s[a+3];if(o===0){e[n+0]=l,e[n+1]=c,e[n+2]=f,e[n+3]=h;return}if(o===1){e[n+0]=d,e[n+1]=p,e[n+2]=m,e[n+3]=x;return}if(h!==x||l!==d||c!==p||f!==m){let g=1-o;const u=l*d+c*p+f*m+h*x,v=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){const D=Math.sqrt(_),P=Math.atan2(D,u*v);g=Math.sin(g*P)/D,o=Math.sin(o*P)/D}const M=o*v;if(l=l*g+d*M,c=c*g+p*M,f=f*g+m*M,h=h*g+x*M,g===1-o){const D=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=D,c*=D,f*=D,h*=D}}e[n]=l,e[n+1]=c,e[n+2]=f,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],f=i[r+3],h=s[a],d=s[a+1],p=s[a+2],m=s[a+3];return e[n]=o*m+f*h+l*p-c*d,e[n+1]=l*m+f*d+c*h-o*p,e[n+2]=c*m+f*p+o*d-l*h,e[n+3]=f*m-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(r/2),h=o(s/2),d=l(i/2),p=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=d*f*h+c*p*m,this._y=c*p*h-d*f*m,this._z=c*f*m+d*p*h,this._w=c*f*h-d*p*m;break;case"YXZ":this._x=d*f*h+c*p*m,this._y=c*p*h-d*f*m,this._z=c*f*m-d*p*h,this._w=c*f*h+d*p*m;break;case"ZXY":this._x=d*f*h-c*p*m,this._y=c*p*h+d*f*m,this._z=c*f*m+d*p*h,this._w=c*f*h-d*p*m;break;case"ZYX":this._x=d*f*h-c*p*m,this._y=c*p*h+d*f*m,this._z=c*f*m-d*p*h,this._w=c*f*h+d*p*m;break;case"YZX":this._x=d*f*h+c*p*m,this._y=c*p*h+d*f*m,this._z=c*f*m-d*p*h,this._w=c*f*h-d*p*m;break;case"XZY":this._x=d*f*h-c*p*m,this._y=c*p*h-d*f*m,this._z=c*f*m+d*p*h,this._w=c*f*h+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],f=n[6],h=n[10],d=i+o+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(f-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+f)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fn(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-i*c,this._z=s*f+a*c+i*l-r*o,this._w=a*f-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-n;return this._w=p*a+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*s+n*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,o),h=Math.sin((1-n)*f)/c,d=Math.sin(n*f)/c;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class le{constructor(e=0,n=0,i=0){le.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Zm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Zm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),f=2*(o*n-s*r),h=2*(s*i-a*n);return this.x=n+l*c+a*h-o*f,this.y=i+l*f+o*c-s*h,this.z=r+l*h+s*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tu.copy(this).projectOnVector(e),this.sub(Tu)}reflect(e){return this.sub(Tu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(fn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tu=new le,Zm=new Eo;class wo{constructor(e=new le(1/0,1/0,1/0),n=new le(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Kn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Kn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Kn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kn):Kn.fromBufferAttribute(s,a),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qo.copy(i.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ca),Zo.subVectors(this.max,Ca),ls.subVectors(e.a,Ca),cs.subVectors(e.b,Ca),us.subVectors(e.c,Ca),Ki.subVectors(cs,ls),Qi.subVectors(us,cs),Cr.subVectors(ls,us);let n=[0,-Ki.z,Ki.y,0,-Qi.z,Qi.y,0,-Cr.z,Cr.y,Ki.z,0,-Ki.x,Qi.z,0,-Qi.x,Cr.z,0,-Cr.x,-Ki.y,Ki.x,0,-Qi.y,Qi.x,0,-Cr.y,Cr.x,0];return!Ru(n,ls,cs,us,Zo)||(n=[1,0,0,0,1,0,0,0,1],!Ru(n,ls,cs,us,Zo))?!1:(Ko.crossVectors(Ki,Qi),n=[Ko.x,Ko.y,Ko.z],Ru(n,ls,cs,us,Zo))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const yi=[new le,new le,new le,new le,new le,new le,new le,new le],Kn=new le,qo=new wo,ls=new le,cs=new le,us=new le,Ki=new le,Qi=new le,Cr=new le,Ca=new le,Zo=new le,Ko=new le,br=new le;function Ru(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){br.fromArray(t,s);const o=r.x*Math.abs(br.x)+r.y*Math.abs(br.y)+r.z*Math.abs(br.z),l=e.dot(br),c=n.dot(br),f=i.dot(br);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const kE=new wo,ba=new le,Cu=new le;class Hh{constructor(e=new le,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):kE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ba.subVectors(e,this.center);const n=ba.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(ba,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ba.copy(e.center).add(Cu)),this.expandByPoint(ba.copy(e.center).sub(Cu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mi=new le,bu=new le,Qo=new le,Ji=new le,Pu=new le,Jo=new le,Lu=new le;class BE{constructor(e=new le,n=new le(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Mi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,n),Mi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){bu.copy(e).add(n).multiplyScalar(.5),Qo.copy(n).sub(e).normalize(),Ji.copy(this.origin).sub(bu);const s=e.distanceTo(n)*.5,a=-this.direction.dot(Qo),o=Ji.dot(this.direction),l=-Ji.dot(Qo),c=Ji.lengthSq(),f=Math.abs(1-a*a);let h,d,p,m;if(f>0)if(h=a*l-o,d=a*o-l,m=s*f,h>=0)if(d>=-m)if(d<=m){const x=1/f;h*=x,d*=x,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(bu).addScaledVector(Qo,d),p}intersectSphere(e,n){Mi.subVectors(e.center,this.origin);const i=Mi.dot(this.direction),r=Mi.dot(Mi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),f>=0?(s=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,n,i,r,s){Pu.subVectors(n,e),Jo.subVectors(i,e),Lu.crossVectors(Pu,Jo);let a=this.direction.dot(Lu),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ji.subVectors(this.origin,e);const l=o*this.direction.dot(Jo.crossVectors(Ji,Jo));if(l<0)return null;const c=o*this.direction.dot(Pu.cross(Ji));if(c<0||l+c>a)return null;const f=-o*Ji.dot(Lu);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zt{constructor(e,n,i,r,s,a,o,l,c,f,h,d,p,m,x,g){zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,f,h,d,p,m,x,g)}set(e,n,i,r,s,a,o,l,c,f,h,d,p,m,x,g){const u=this.elements;return u[0]=e,u[4]=n,u[8]=i,u[12]=r,u[1]=s,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=f,u[10]=h,u[14]=d,u[3]=p,u[7]=m,u[11]=x,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/fs.setFromMatrixColumn(e,0).length(),s=1/fs.setFromMatrixColumn(e,1).length(),a=1/fs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=a*f,p=a*h,m=o*f,x=o*h;n[0]=l*f,n[4]=-l*h,n[8]=c,n[1]=p+m*c,n[5]=d-x*c,n[9]=-o*l,n[2]=x-d*c,n[6]=m+p*c,n[10]=a*l}else if(e.order==="YXZ"){const d=l*f,p=l*h,m=c*f,x=c*h;n[0]=d+x*o,n[4]=m*o-p,n[8]=a*c,n[1]=a*h,n[5]=a*f,n[9]=-o,n[2]=p*o-m,n[6]=x+d*o,n[10]=a*l}else if(e.order==="ZXY"){const d=l*f,p=l*h,m=c*f,x=c*h;n[0]=d-x*o,n[4]=-a*h,n[8]=m+p*o,n[1]=p+m*o,n[5]=a*f,n[9]=x-d*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const d=a*f,p=a*h,m=o*f,x=o*h;n[0]=l*f,n[4]=m*c-p,n[8]=d*c+x,n[1]=l*h,n[5]=x*c+d,n[9]=p*c-m,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,m=o*l,x=o*c;n[0]=l*f,n[4]=x-d*h,n[8]=m*h+p,n[1]=h,n[5]=a*f,n[9]=-o*f,n[2]=-c*f,n[6]=p*h+m,n[10]=d-x*h}else if(e.order==="XZY"){const d=a*l,p=a*c,m=o*l,x=o*c;n[0]=l*f,n[4]=-h,n[8]=c*f,n[1]=d*h+x,n[5]=a*f,n[9]=p*h-m,n[2]=m*h-p,n[6]=o*f,n[10]=x*h+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zE,e,HE)}lookAt(e,n,i){const r=this.elements;return Tn.subVectors(e,n),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),$i.crossVectors(i,Tn),$i.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),$i.crossVectors(i,Tn)),$i.normalize(),$o.crossVectors(Tn,$i),r[0]=$i.x,r[4]=$o.x,r[8]=Tn.x,r[1]=$i.y,r[5]=$o.y,r[9]=Tn.y,r[2]=$i.z,r[6]=$o.z,r[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],h=i[5],d=i[9],p=i[13],m=i[2],x=i[6],g=i[10],u=i[14],v=i[3],_=i[7],M=i[11],D=i[15],P=r[0],T=r[4],L=r[8],w=r[12],S=r[1],N=r[5],F=r[9],I=r[13],O=r[2],q=r[6],z=r[10],X=r[14],E=r[3],H=r[7],$=r[11],C=r[15];return s[0]=a*P+o*S+l*O+c*E,s[4]=a*T+o*N+l*q+c*H,s[8]=a*L+o*F+l*z+c*$,s[12]=a*w+o*I+l*X+c*C,s[1]=f*P+h*S+d*O+p*E,s[5]=f*T+h*N+d*q+p*H,s[9]=f*L+h*F+d*z+p*$,s[13]=f*w+h*I+d*X+p*C,s[2]=m*P+x*S+g*O+u*E,s[6]=m*T+x*N+g*q+u*H,s[10]=m*L+x*F+g*z+u*$,s[14]=m*w+x*I+g*X+u*C,s[3]=v*P+_*S+M*O+D*E,s[7]=v*T+_*N+M*q+D*H,s[11]=v*L+_*F+M*z+D*$,s[15]=v*w+_*I+M*X+D*C,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],h=e[6],d=e[10],p=e[14],m=e[3],x=e[7],g=e[11],u=e[15];return m*(+s*l*h-r*c*h-s*o*d+i*c*d+r*o*p-i*l*p)+x*(+n*l*p-n*c*d+s*a*d-r*a*p+r*c*f-s*l*f)+g*(+n*c*h-n*o*p-s*a*h+i*a*p+s*o*f-i*c*f)+u*(-r*o*f-n*l*h+n*o*d+r*a*h-i*a*d+i*l*f)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=e[9],d=e[10],p=e[11],m=e[12],x=e[13],g=e[14],u=e[15],v=h*g*c-x*d*c+x*l*p-o*g*p-h*l*u+o*d*u,_=m*d*c-f*g*c-m*l*p+a*g*p+f*l*u-a*d*u,M=f*x*c-m*h*c+m*o*p-a*x*p-f*o*u+a*h*u,D=m*h*l-f*x*l-m*o*d+a*x*d+f*o*g-a*h*g,P=n*v+i*_+r*M+s*D;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/P;return e[0]=v*T,e[1]=(x*d*s-h*g*s-x*r*p+i*g*p+h*r*u-i*d*u)*T,e[2]=(o*g*s-x*l*s+x*r*c-i*g*c-o*r*u+i*l*u)*T,e[3]=(h*l*s-o*d*s-h*r*c+i*d*c+o*r*p-i*l*p)*T,e[4]=_*T,e[5]=(f*g*s-m*d*s+m*r*p-n*g*p-f*r*u+n*d*u)*T,e[6]=(m*l*s-a*g*s-m*r*c+n*g*c+a*r*u-n*l*u)*T,e[7]=(a*d*s-f*l*s+f*r*c-n*d*c-a*r*p+n*l*p)*T,e[8]=M*T,e[9]=(m*h*s-f*x*s-m*i*p+n*x*p+f*i*u-n*h*u)*T,e[10]=(a*x*s-m*o*s+m*i*c-n*x*c-a*i*u+n*o*u)*T,e[11]=(f*o*s-a*h*s-f*i*c+n*h*c+a*i*p-n*o*p)*T,e[12]=D*T,e[13]=(f*x*r-m*h*r+m*i*d-n*x*d-f*i*g+n*h*g)*T,e[14]=(m*o*r-a*x*r-m*i*l+n*x*l+a*i*g-n*o*g)*T,e[15]=(a*h*r-f*o*r+f*i*l-n*h*l-a*i*d+n*o*d)*T,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,f=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+i,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,f=a+a,h=o+o,d=s*c,p=s*f,m=s*h,x=a*f,g=a*h,u=o*h,v=l*c,_=l*f,M=l*h,D=i.x,P=i.y,T=i.z;return r[0]=(1-(x+u))*D,r[1]=(p+M)*D,r[2]=(m-_)*D,r[3]=0,r[4]=(p-M)*P,r[5]=(1-(d+u))*P,r[6]=(g+v)*P,r[7]=0,r[8]=(m+_)*T,r[9]=(g-v)*T,r[10]=(1-(d+x))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=fs.set(r[0],r[1],r[2]).length();const a=fs.set(r[4],r[5],r[6]).length(),o=fs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Qn.copy(this);const c=1/s,f=1/a,h=1/o;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=f,Qn.elements[5]*=f,Qn.elements[6]*=f,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,n.setFromRotationMatrix(Qn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,n,i,r,s,a,o=Fi){const l=this.elements,c=2*s/(n-e),f=2*s/(i-r),h=(n+e)/(n-e),d=(i+r)/(i-r);let p,m;if(o===Fi)p=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===dc)p=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Fi){const l=this.elements,c=1/(n-e),f=1/(i-r),h=1/(a-s),d=(n+e)*c,p=(i+r)*f;let m,x;if(o===Fi)m=(a+s)*h,x=-2*h;else if(o===dc)m=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const fs=new le,Qn=new zt,zE=new le(0,0,0),HE=new le(1,1,1),$i=new le,$o=new le,Tn=new le,Km=new zt,Qm=new Eo;class Wi{constructor(e=0,n=0,i=0,r=Wi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],h=r[2],d=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(fn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-fn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Km.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Km,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Qm.setFromEuler(this),this.setFromQuaternion(Qm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wi.DEFAULT_ORDER="XYZ";class Ux{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let VE=0;const Jm=new le,ds=new Eo,Si=new zt,el=new le,Pa=new le,GE=new le,WE=new Eo,$m=new le(1,0,0),eg=new le(0,1,0),tg=new le(0,0,1),ng={type:"added"},XE={type:"removed"},hs={type:"childadded",child:null},Du={type:"childremoved",child:null};class Ln extends ua{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:VE++}),this.uuid=fa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ln.DEFAULT_UP.clone();const e=new le,n=new Wi,i=new Eo,r=new le(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new zt},normalMatrix:{value:new rt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=Ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ux,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ds.setFromAxisAngle(e,n),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,n){return ds.setFromAxisAngle(e,n),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis($m,e)}rotateY(e){return this.rotateOnAxis(eg,e)}rotateZ(e){return this.rotateOnAxis(tg,e)}translateOnAxis(e,n){return Jm.copy(e).applyQuaternion(this.quaternion),this.position.add(Jm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis($m,e)}translateY(e){return this.translateOnAxis(eg,e)}translateZ(e){return this.translateOnAxis(tg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?el.copy(e):el.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Pa,el,this.up):Si.lookAt(el,Pa,this.up),this.quaternion.setFromRotationMatrix(Si),r&&(Si.extractRotation(r.matrixWorld),ds.setFromRotationMatrix(Si),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ng),hs.child=e,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(XE),Du.child=e,this.dispatchEvent(Du),Du.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ng),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,e,GE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,WE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Ln.DEFAULT_UP=new le(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new le,Ei=new le,Nu=new le,wi=new le,ps=new le,ms=new le,ig=new le,Iu=new le,Fu=new le,Uu=new le,Ou=new Ft,ku=new Ft,Bu=new Ft;class ni{constructor(e=new le,n=new le,i=new le){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Jn.subVectors(e,n),r.cross(Jn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Jn.subVectors(r,n),Ei.subVectors(i,n),Nu.subVectors(e,n);const a=Jn.dot(Jn),o=Jn.dot(Ei),l=Jn.dot(Nu),c=Ei.dot(Ei),f=Ei.dot(Nu),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(c*l-o*f)*d,m=(a*f-o*l)*d;return s.set(1-p-m,m,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return Ou.setScalar(0),ku.setScalar(0),Bu.setScalar(0),Ou.fromBufferAttribute(e,n),ku.fromBufferAttribute(e,i),Bu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ou,s.x),a.addScaledVector(ku,s.y),a.addScaledVector(Bu,s.z),a}static isFrontFacing(e,n,i,r){return Jn.subVectors(i,n),Ei.subVectors(e,n),Jn.cross(Ei).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Jn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return ni.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return ni.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;ps.subVectors(r,i),ms.subVectors(s,i),Iu.subVectors(e,i);const l=ps.dot(Iu),c=ms.dot(Iu);if(l<=0&&c<=0)return n.copy(i);Fu.subVectors(e,r);const f=ps.dot(Fu),h=ms.dot(Fu);if(f>=0&&h<=f)return n.copy(r);const d=l*h-f*c;if(d<=0&&l>=0&&f<=0)return a=l/(l-f),n.copy(i).addScaledVector(ps,a);Uu.subVectors(e,s);const p=ps.dot(Uu),m=ms.dot(Uu);if(m>=0&&p<=m)return n.copy(s);const x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),n.copy(i).addScaledVector(ms,o);const g=f*m-p*h;if(g<=0&&h-f>=0&&p-m>=0)return ig.subVectors(s,r),o=(h-f)/(h-f+(p-m)),n.copy(r).addScaledVector(ig,o);const u=1/(g+x+d);return a=x*u,o=d*u,n.copy(i).addScaledVector(ps,a).addScaledVector(ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ox={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},tl={h:0,s:0,l:0};function zu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class yt{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=ht.workingColorSpace){return this.r=e,this.g=n,this.b=i,ht.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=ht.workingColorSpace){if(e=zh(e,1),n=fn(n,0,1),i=fn(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=zu(a,s,e+1/3),this.g=zu(a,s,e),this.b=zu(a,s,e-1/3)}return ht.toWorkingColorSpace(this,r),this}setStyle(e,n=zn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=zn){const i=Ox[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zn){return ht.fromWorkingColorSpace(sn.copy(this),e),Math.round(fn(sn.r*255,0,255))*65536+Math.round(fn(sn.g*255,0,255))*256+Math.round(fn(sn.b*255,0,255))}getHexString(e=zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ht.workingColorSpace){ht.fromWorkingColorSpace(sn.copy(this),n);const i=sn.r,r=sn.g,s=sn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const f=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,n=ht.workingColorSpace){return ht.fromWorkingColorSpace(sn.copy(this),n),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=zn){ht.fromWorkingColorSpace(sn.copy(this),e);const n=sn.r,i=sn.g,r=sn.b;return e!==zn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(er),this.setHSL(er.h+e,er.s+n,er.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(er),e.getHSL(tl);const i=Ka(er.h,tl.h,n),r=Ka(er.s,tl.s,n),s=Ka(er.l,tl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new yt;yt.NAMES=Ox;let jE=0;class Dc extends ua{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jE++}),this.uuid=fa(),this.name="",this.blending=Gs,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qf,this.blendDst=Jf,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(i.blending=this.blending),this.side!==Vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Qf&&(i.blendSrc=this.blendSrc),this.blendDst!==Jf&&(i.blendDst=this.blendDst),this.blendEquation!==Br&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(i.stencilFail=this.stencilFail),this.stencilZFail!==as&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Vh extends Dc{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=yx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const kt=new le,nl=new Et;class xi{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=zm,this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)nl.fromBufferAttribute(this,n),nl.applyMatrix3(e),this.setXY(n,nl.x,nl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.applyMatrix3(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.applyMatrix4(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.applyNormalMatrix(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.transformDirection(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Ss(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=ln(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Ss(n,this.array)),n}setX(e,n){return this.normalized&&(n=ln(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Ss(n,this.array)),n}setY(e,n){return this.normalized&&(n=ln(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Ss(n,this.array)),n}setZ(e,n){return this.normalized&&(n=ln(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Ss(n,this.array)),n}setW(e,n){return this.normalized&&(n=ln(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=ln(n,this.array),i=ln(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=ln(n,this.array),i=ln(i,this.array),r=ln(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=ln(n,this.array),i=ln(i,this.array),r=ln(r,this.array),s=ln(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zm&&(e.usage=this.usage),e}}class kx extends xi{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Bx extends xi{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Yr extends xi{constructor(e,n,i){super(new Float32Array(e),n,i)}}let YE=0;const Bn=new zt,Hu=new Ln,gs=new le,Rn=new wo,La=new wo,Xt=new le;class is extends ua{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:YE++}),this.uuid=fa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nx(e)?Bx:kx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new rt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,n,i){return Bn.makeTranslation(e,n,i),this.applyMatrix4(Bn),this}scale(e,n,i){return Bn.makeScale(e,n,i),this.applyMatrix4(Bn),this}lookAt(e){return Hu.lookAt(e),Hu.updateMatrix(),this.applyMatrix4(Hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yr(i,3))}else{for(let i=0,r=n.count;i<r;i++){const s=e[i];n.setXYZ(i,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new le(-1/0,-1/0,-1/0),new le(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Rn.setFromBufferAttribute(s),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hh);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new le,1/0);return}if(e){const i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];La.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(Rn.min,La.min),Rn.expandByPoint(Xt),Xt.addVectors(Rn.max,La.max),Rn.expandByPoint(Xt)):(Rn.expandByPoint(La.min),Rn.expandByPoint(La.max))}Rn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Xt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Xt));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Xt.fromBufferAttribute(o,c),l&&(gs.fromBufferAttribute(e,c),Xt.add(gs)),r=Math.max(r,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xi(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new le,l[L]=new le;const c=new le,f=new le,h=new le,d=new Et,p=new Et,m=new Et,x=new le,g=new le;function u(L,w,S){c.fromBufferAttribute(i,L),f.fromBufferAttribute(i,w),h.fromBufferAttribute(i,S),d.fromBufferAttribute(s,L),p.fromBufferAttribute(s,w),m.fromBufferAttribute(s,S),f.sub(c),h.sub(c),p.sub(d),m.sub(d);const N=1/(p.x*m.y-m.x*p.y);isFinite(N)&&(x.copy(f).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(N),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-m.x).multiplyScalar(N),o[L].add(x),o[w].add(x),o[S].add(x),l[L].add(g),l[w].add(g),l[S].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let L=0,w=v.length;L<w;++L){const S=v[L],N=S.start,F=S.count;for(let I=N,O=N+F;I<O;I+=3)u(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const _=new le,M=new le,D=new le,P=new le;function T(L){D.fromBufferAttribute(r,L),P.copy(D);const w=o[L];_.copy(w),_.sub(D.multiplyScalar(D.dot(w))).normalize(),M.crossVectors(P,w);const N=M.dot(l[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,N)}for(let L=0,w=v.length;L<w;++L){const S=v[L],N=S.start,F=S.count;for(let I=N,O=N+F;I<O;I+=3)T(e.getX(I+0)),T(e.getX(I+1)),T(e.getX(I+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xi(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new le,s=new le,a=new le,o=new le,l=new le,c=new le,f=new le,h=new le;if(e)for(let d=0,p=e.count;d<p;d+=3){const m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,x),a.fromBufferAttribute(n,g),f.subVectors(a,s),h.subVectors(r,s),f.cross(h),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=n.count;d<p;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),f.subVectors(a,s),h.subVectors(r,s),f.cross(h),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Xt.fromBufferAttribute(e,n),Xt.normalize(),e.setXYZ(n,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,l){const c=o.array,f=o.itemSize,h=o.normalized,d=new c.constructor(l.length*f);let p=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*f;for(let u=0;u<f;u++)d[m++]=c[p++]}return new xi(d,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new is,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let f=0,h=c.length;f<h;f++){const d=c[f],p=e(d,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];f.push(p.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(n))}const s=e.morphAttributes;for(const c in s){const f=[],h=s[c];for(let d=0,p=h.length;d<p;d++)f.push(h[d].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,f=a.length;c<f;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rg=new zt,Pr=new BE,il=new Hh,sg=new le,rl=new le,sl=new le,al=new le,Vu=new le,ol=new le,ag=new le,ll=new le;class Xn extends Ln{constructor(e=new is,n=new Vh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){ol.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=o[l],h=s[l];f!==0&&(Vu.fromBufferAttribute(h,e),a?ol.addScaledVector(Vu,f):ol.addScaledVector(Vu.sub(n),f))}n.add(ol)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),il.copy(i.boundingSphere),il.applyMatrix4(s),Pr.copy(e.ray).recast(e.near),!(il.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(il,sg)===null||Pr.origin.distanceToSquared(sg)>(e.far-e.near)**2))&&(rg.copy(s).invert(),Pr.copy(e.ray).applyMatrix4(rg),!(i.boundingBox!==null&&Pr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Pr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){const g=d[m],u=a[g.materialIndex],v=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,D=_;M<D;M+=3){const P=o.getX(M),T=o.getX(M+1),L=o.getX(M+2);r=cl(this,u,e,i,c,f,h,P,T,L),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=m,u=x;g<u;g+=3){const v=o.getX(g),_=o.getX(g+1),M=o.getX(g+2);r=cl(this,a,e,i,c,f,h,v,_,M),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){const g=d[m],u=a[g.materialIndex],v=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,D=_;M<D;M+=3){const P=M,T=M+1,L=M+2;r=cl(this,u,e,i,c,f,h,P,T,L),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=m,u=x;g<u;g+=3){const v=g,_=g+1,M=g+2;r=cl(this,a,e,i,c,f,h,v,_,M),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function qE(t,e,n,i,r,s,a,o){let l;if(e.side===Sn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Vi,o),l===null)return null;ll.copy(o),ll.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(ll);return c<n.near||c>n.far?null:{distance:c,point:ll.clone(),object:t}}function cl(t,e,n,i,r,s,a,o,l,c){t.getVertexPosition(o,rl),t.getVertexPosition(l,sl),t.getVertexPosition(c,al);const f=qE(t,e,n,i,rl,sl,al,ag);if(f){const h=new le;ni.getBarycoord(ag,rl,sl,al,h),r&&(f.uv=ni.getInterpolatedAttribute(r,o,l,c,h,new Et)),s&&(f.uv1=ni.getInterpolatedAttribute(s,o,l,c,h,new Et)),a&&(f.normal=ni.getInterpolatedAttribute(a,o,l,c,h,new le),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new le,materialIndex:0};ni.getNormal(rl,sl,al,d.normal),f.face=d,f.barycoord=h}return f}class Ao extends is{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],f=[],h=[];let d=0,p=0;m("z","y","x",-1,-1,i,n,e,a,s,0),m("z","y","x",1,-1,i,n,-e,a,s,1),m("x","z","y",1,1,e,i,n,r,a,2),m("x","z","y",1,-1,e,i,-n,r,a,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Yr(c,3)),this.setAttribute("normal",new Yr(f,3)),this.setAttribute("uv",new Yr(h,2));function m(x,g,u,v,_,M,D,P,T,L,w){const S=M/T,N=D/L,F=M/2,I=D/2,O=P/2,q=T+1,z=L+1;let X=0,E=0;const H=new le;for(let $=0;$<z;$++){const C=$*N-I;for(let Se=0;Se<q;Se++){const Ie=Se*S-F;H[x]=Ie*v,H[g]=C*_,H[u]=O,c.push(H.x,H.y,H.z),H[x]=0,H[g]=0,H[u]=P>0?1:-1,f.push(H.x,H.y,H.z),h.push(Se/T),h.push(1-$/L),X+=1}}for(let $=0;$<L;$++)for(let C=0;C<T;C++){const Se=d+C+q*$,Ie=d+C+q*($+1),ee=d+(C+1)+q*($+1),me=d+(C+1)+q*$;l.push(Se,Ie,me),l.push(Ie,ee,me),E+=6}o.addGroup(p,E,w),p+=E,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ao(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ra(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function cn(t){const e={};for(let n=0;n<t.length;n++){const i=ra(t[n]);for(const r in i)e[r]=i[r]}return e}function ZE(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function zx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const KE={clone:ra,merge:cn};var QE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,JE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xi extends Dc{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=QE,this.fragmentShader=JE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ra(e.uniforms),this.uniformsGroups=ZE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Hx extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=Fi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const tr=new le,og=new Et,lg=new Et;class Gn extends Hx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=go*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return go*2*Math.atan(Math.tan(Za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tr.x,tr.y).multiplyScalar(-e/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tr.x,tr.y).multiplyScalar(-e/tr.z)}getViewSize(e,n){return this.getViewBounds(e,og,lg),n.subVectors(lg,og)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Za*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const vs=-90,xs=1;class $E extends Ln{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Gn(vs,xs,e,n);r.layers=this.layers,this.add(r);const s=new Gn(vs,xs,e,n);s.layers=this.layers,this.add(s);const a=new Gn(vs,xs,e,n);a.layers=this.layers,this.add(a);const o=new Gn(vs,xs,e,n);o.layers=this.layers,this.add(o);const l=new Gn(vs,xs,e,n);l.layers=this.layers,this.add(l);const c=new Gn(vs,xs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const c of n)this.remove(c);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===dc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,f]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(n,f),e.setRenderTarget(h,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Vx extends hn{constructor(e,n,i,r,s,a,o,l,c,f){e=e!==void 0?e:[],n=n!==void 0?n:ea,super(e,n,i,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ew extends es{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Vx(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:ri}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ao(5,5,5),s=new Xi({name:"CubemapFromEquirect",uniforms:ra(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:_r});s.uniforms.tEquirect.value=n;const a=new Xn(r,s),o=n.minFilter;return n.minFilter===ur&&(n.minFilter=ri),new $E(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const Gu=new le,tw=new le,nw=new rt;class Ur{constructor(e=new le(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Gu.subVectors(i,n).cross(tw.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(Gu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||nw.getNormalMatrix(e),r=this.coplanarPoint(Gu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Lr=new Hh,ul=new le;class Gx{constructor(e=new Ur,n=new Ur,i=new Ur,r=new Ur,s=new Ur,a=new Ur){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Fi){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],f=r[5],h=r[6],d=r[7],p=r[8],m=r[9],x=r[10],g=r[11],u=r[12],v=r[13],_=r[14],M=r[15];if(i[0].setComponents(l-s,d-c,g-p,M-u).normalize(),i[1].setComponents(l+s,d+c,g+p,M+u).normalize(),i[2].setComponents(l+a,d+f,g+m,M+v).normalize(),i[3].setComponents(l-a,d-f,g-m,M-v).normalize(),i[4].setComponents(l-o,d-h,g-x,M-_).normalize(),n===Fi)i[5].setComponents(l+o,d+h,g+x,M+_).normalize();else if(n===dc)i[5].setComponents(o,h,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){return Lr.center.set(0,0,0),Lr.radius=.7071067811865476,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(ul.x=r.normal.x>0?e.max.x:e.min.x,ul.y=r.normal.y>0?e.max.y:e.min.y,ul.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ul)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Wx(){let t=null,e=!1,n=null,i=null;function r(s,a){n(s,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function iw(t){const e=new WeakMap;function n(o,l){const c=o.array,f=o.usage,h=c.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const f=l.array,h=l.updateRanges;if(t.bindBuffer(c,o),h.length===0)t.bufferSubData(c,0,f);else{h.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<h.length;p++){const m=h[d],x=h[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let p=0,m=h.length;p<m;p++){const x=h[p];t.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}class sa extends is{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,f=l+1,h=e/o,d=n/l,p=[],m=[],x=[],g=[];for(let u=0;u<f;u++){const v=u*d-a;for(let _=0;_<c;_++){const M=_*h-s;m.push(M,-v,0),x.push(0,0,1),g.push(_/o),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<o;v++){const _=v+c*u,M=v+c*(u+1),D=v+1+c*(u+1),P=v+1+c*u;p.push(_,M,P),p.push(M,D,P)}this.setIndex(p),this.setAttribute("position",new Yr(m,3)),this.setAttribute("normal",new Yr(x,3)),this.setAttribute("uv",new Yr(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sa(e.width,e.height,e.widthSegments,e.heightSegments)}}var rw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sw=`#ifdef USE_ALPHAHASH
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
#endif`,aw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ow=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uw=`#ifdef USE_AOMAP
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
#endif`,fw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dw=`#ifdef USE_BATCHING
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
#endif`,hw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vw=`#ifdef USE_IRIDESCENCE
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
#endif`,xw=`#ifdef USE_BUMPMAP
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
#endif`,_w=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ew=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ww=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Aw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tw=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rw=`#define PI 3.141592653589793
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
} // validated`,Cw=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bw=`vec3 transformedNormal = objectNormal;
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
#endif`,Pw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uw=`#ifdef USE_ENVMAP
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
#endif`,Ow=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kw=`#ifdef USE_ENVMAP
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
#endif`,Bw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zw=`#ifdef USE_ENVMAP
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
#endif`,Hw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ww=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xw=`#ifdef USE_GRADIENTMAP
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
}`,jw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zw=`uniform bool receiveShadow;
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
#endif`,Kw=`#ifdef USE_ENVMAP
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
#endif`,Qw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$w=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tA=`PhysicalMaterial material;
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
#endif`,nA=`struct PhysicalMaterial {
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
}`,iA=`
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
#endif`,rA=`#if defined( RE_IndirectDiffuse )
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
#endif`,sA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,aA=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oA=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lA=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cA=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hA=`#if defined( USE_POINTS_UV )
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
#endif`,pA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_A=`#ifdef USE_MORPHTARGETS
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
#endif`,yA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,MA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,SA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,EA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,AA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,TA=`#ifdef USE_NORMALMAP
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
#endif`,RA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,CA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,PA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,LA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,DA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,NA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,IA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,FA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,UA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,OA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,BA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,HA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,VA=`float getShadowMask() {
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
}`,GA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,WA=`#ifdef USE_SKINNING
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
#endif`,XA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jA=`#ifdef USE_SKINNING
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
#endif`,YA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ZA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,KA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,QA=`#ifdef USE_TRANSMISSION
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
#endif`,JA=`#ifdef USE_TRANSMISSION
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
#endif`,$A=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const i2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r2=`uniform sampler2D t2D;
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
}`,s2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,o2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c2=`#include <common>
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
}`,u2=`#if DEPTH_PACKING == 3200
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
}`,f2=`#define DISTANCE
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
}`,d2=`#define DISTANCE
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
}`,h2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m2=`uniform float scale;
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
}`,g2=`uniform vec3 diffuse;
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
}`,v2=`#include <common>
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
}`,x2=`uniform vec3 diffuse;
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
}`,_2=`#define LAMBERT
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
}`,y2=`#define LAMBERT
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
}`,M2=`#define MATCAP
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
}`,S2=`#define MATCAP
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
}`,E2=`#define NORMAL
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
}`,w2=`#define NORMAL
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
}`,A2=`#define PHONG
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
}`,T2=`#define PHONG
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
}`,R2=`#define STANDARD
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
}`,C2=`#define STANDARD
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
}`,b2=`#define TOON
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
}`,P2=`#define TOON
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
}`,L2=`uniform float size;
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
}`,D2=`uniform vec3 diffuse;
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
}`,N2=`#include <common>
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
}`,I2=`uniform vec3 color;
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
}`,F2=`uniform float rotation;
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
}`,U2=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:rw,alphahash_pars_fragment:sw,alphamap_fragment:aw,alphamap_pars_fragment:ow,alphatest_fragment:lw,alphatest_pars_fragment:cw,aomap_fragment:uw,aomap_pars_fragment:fw,batching_pars_vertex:dw,batching_vertex:hw,begin_vertex:pw,beginnormal_vertex:mw,bsdfs:gw,iridescence_fragment:vw,bumpmap_pars_fragment:xw,clipping_planes_fragment:_w,clipping_planes_pars_fragment:yw,clipping_planes_pars_vertex:Mw,clipping_planes_vertex:Sw,color_fragment:Ew,color_pars_fragment:ww,color_pars_vertex:Aw,color_vertex:Tw,common:Rw,cube_uv_reflection_fragment:Cw,defaultnormal_vertex:bw,displacementmap_pars_vertex:Pw,displacementmap_vertex:Lw,emissivemap_fragment:Dw,emissivemap_pars_fragment:Nw,colorspace_fragment:Iw,colorspace_pars_fragment:Fw,envmap_fragment:Uw,envmap_common_pars_fragment:Ow,envmap_pars_fragment:kw,envmap_pars_vertex:Bw,envmap_physical_pars_fragment:Kw,envmap_vertex:zw,fog_vertex:Hw,fog_pars_vertex:Vw,fog_fragment:Gw,fog_pars_fragment:Ww,gradientmap_pars_fragment:Xw,lightmap_pars_fragment:jw,lights_lambert_fragment:Yw,lights_lambert_pars_fragment:qw,lights_pars_begin:Zw,lights_toon_fragment:Qw,lights_toon_pars_fragment:Jw,lights_phong_fragment:$w,lights_phong_pars_fragment:eA,lights_physical_fragment:tA,lights_physical_pars_fragment:nA,lights_fragment_begin:iA,lights_fragment_maps:rA,lights_fragment_end:sA,logdepthbuf_fragment:aA,logdepthbuf_pars_fragment:oA,logdepthbuf_pars_vertex:lA,logdepthbuf_vertex:cA,map_fragment:uA,map_pars_fragment:fA,map_particle_fragment:dA,map_particle_pars_fragment:hA,metalnessmap_fragment:pA,metalnessmap_pars_fragment:mA,morphinstance_vertex:gA,morphcolor_vertex:vA,morphnormal_vertex:xA,morphtarget_pars_vertex:_A,morphtarget_vertex:yA,normal_fragment_begin:MA,normal_fragment_maps:SA,normal_pars_fragment:EA,normal_pars_vertex:wA,normal_vertex:AA,normalmap_pars_fragment:TA,clearcoat_normal_fragment_begin:RA,clearcoat_normal_fragment_maps:CA,clearcoat_pars_fragment:bA,iridescence_pars_fragment:PA,opaque_fragment:LA,packing:DA,premultiplied_alpha_fragment:NA,project_vertex:IA,dithering_fragment:FA,dithering_pars_fragment:UA,roughnessmap_fragment:OA,roughnessmap_pars_fragment:kA,shadowmap_pars_fragment:BA,shadowmap_pars_vertex:zA,shadowmap_vertex:HA,shadowmask_pars_fragment:VA,skinbase_vertex:GA,skinning_pars_vertex:WA,skinning_vertex:XA,skinnormal_vertex:jA,specularmap_fragment:YA,specularmap_pars_fragment:qA,tonemapping_fragment:ZA,tonemapping_pars_fragment:KA,transmission_fragment:QA,transmission_pars_fragment:JA,uv_pars_fragment:$A,uv_pars_vertex:e2,uv_vertex:t2,worldpos_vertex:n2,background_vert:i2,background_frag:r2,backgroundCube_vert:s2,backgroundCube_frag:a2,cube_vert:o2,cube_frag:l2,depth_vert:c2,depth_frag:u2,distanceRGBA_vert:f2,distanceRGBA_frag:d2,equirect_vert:h2,equirect_frag:p2,linedashed_vert:m2,linedashed_frag:g2,meshbasic_vert:v2,meshbasic_frag:x2,meshlambert_vert:_2,meshlambert_frag:y2,meshmatcap_vert:M2,meshmatcap_frag:S2,meshnormal_vert:E2,meshnormal_frag:w2,meshphong_vert:A2,meshphong_frag:T2,meshphysical_vert:R2,meshphysical_frag:C2,meshtoon_vert:b2,meshtoon_frag:P2,points_vert:L2,points_frag:D2,shadow_vert:N2,shadow_frag:I2,sprite_vert:F2,sprite_frag:U2},Ge={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},pi={basic:{uniforms:cn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:cn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new yt(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:cn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:cn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:cn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new yt(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:cn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:cn([Ge.points,Ge.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:cn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:cn([Ge.common,Ge.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:cn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:cn([Ge.sprite,Ge.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:cn([Ge.common,Ge.displacementmap,{referencePosition:{value:new le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:cn([Ge.lights,Ge.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};pi.physical={uniforms:cn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const fl={r:0,b:0,g:0},Dr=new Wi,O2=new zt;function k2(t,e,n,i,r,s,a){const o=new yt(0);let l=s===!0?0:1,c,f,h=null,d=0,p=null;function m(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?n:e).get(_)),_}function x(v){let _=!1;const M=m(v);M===null?u(o,l):M&&M.isColor&&(u(M,1),_=!0);const D=t.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(v,_){const M=m(_);M&&(M.isCubeTexture||M.mapping===Pc)?(f===void 0&&(f=new Xn(new Ao(1,1,1),new Xi({name:"BackgroundCubeMaterial",uniforms:ra(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(D,P,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Dr.copy(_.backgroundRotation),Dr.x*=-1,Dr.y*=-1,Dr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Dr.y*=-1,Dr.z*=-1),f.material.uniforms.envMap.value=M,f.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(O2.makeRotationFromEuler(Dr)),f.material.toneMapped=ht.getTransfer(M.colorSpace)!==_t,(h!==M||d!==M.version||p!==t.toneMapping)&&(f.material.needsUpdate=!0,h=M,d=M.version,p=t.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Xn(new sa(2,2),new Xi({name:"BackgroundMaterial",uniforms:ra(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ht.getTransfer(M.colorSpace)!==_t,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,p=t.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function u(v,_){v.getRGB(fl,zx(t)),i.buffers.color.setClear(fl.r,fl.g,fl.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),l=_,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,u(o,l)},render:x,addToRenderList:g}}function B2(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(S,N,F,I,O){let q=!1;const z=h(I,F,N);s!==z&&(s=z,c(s.object)),q=p(S,I,F,O),q&&m(S,I,F,O),O!==null&&e.update(O,t.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(S,N,F,I),O!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return t.createVertexArray()}function c(S){return t.bindVertexArray(S)}function f(S){return t.deleteVertexArray(S)}function h(S,N,F){const I=F.wireframe===!0;let O=i[S.id];O===void 0&&(O={},i[S.id]=O);let q=O[N.id];q===void 0&&(q={},O[N.id]=q);let z=q[I];return z===void 0&&(z=d(l()),q[I]=z),z}function d(S){const N=[],F=[],I=[];for(let O=0;O<n;O++)N[O]=0,F[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:I,object:S,attributes:{},index:null}}function p(S,N,F,I){const O=s.attributes,q=N.attributes;let z=0;const X=F.getAttributes();for(const E in X)if(X[E].location>=0){const $=O[E];let C=q[E];if(C===void 0&&(E==="instanceMatrix"&&S.instanceMatrix&&(C=S.instanceMatrix),E==="instanceColor"&&S.instanceColor&&(C=S.instanceColor)),$===void 0||$.attribute!==C||C&&$.data!==C.data)return!0;z++}return s.attributesNum!==z||s.index!==I}function m(S,N,F,I){const O={},q=N.attributes;let z=0;const X=F.getAttributes();for(const E in X)if(X[E].location>=0){let $=q[E];$===void 0&&(E==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),E==="instanceColor"&&S.instanceColor&&($=S.instanceColor));const C={};C.attribute=$,$&&$.data&&(C.data=$.data),O[E]=C,z++}s.attributes=O,s.attributesNum=z,s.index=I}function x(){const S=s.newAttributes;for(let N=0,F=S.length;N<F;N++)S[N]=0}function g(S){u(S,0)}function u(S,N){const F=s.newAttributes,I=s.enabledAttributes,O=s.attributeDivisors;F[S]=1,I[S]===0&&(t.enableVertexAttribArray(S),I[S]=1),O[S]!==N&&(t.vertexAttribDivisor(S,N),O[S]=N)}function v(){const S=s.newAttributes,N=s.enabledAttributes;for(let F=0,I=N.length;F<I;F++)N[F]!==S[F]&&(t.disableVertexAttribArray(F),N[F]=0)}function _(S,N,F,I,O,q,z){z===!0?t.vertexAttribIPointer(S,N,F,O,q):t.vertexAttribPointer(S,N,F,I,O,q)}function M(S,N,F,I){x();const O=I.attributes,q=F.getAttributes(),z=N.defaultAttributeValues;for(const X in q){const E=q[X];if(E.location>=0){let H=O[X];if(H===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(H=S.instanceColor)),H!==void 0){const $=H.normalized,C=H.itemSize,Se=e.get(H);if(Se===void 0)continue;const Ie=Se.buffer,ee=Se.type,me=Se.bytesPerElement,we=ee===t.INT||ee===t.UNSIGNED_INT||H.gpuType===Ih;if(H.isInterleavedBufferAttribute){const re=H.data,ue=re.stride,Ae=H.offset;if(re.isInstancedInterleavedBuffer){for(let Me=0;Me<E.locationSize;Me++)u(E.location+Me,re.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Me=0;Me<E.locationSize;Me++)g(E.location+Me);t.bindBuffer(t.ARRAY_BUFFER,Ie);for(let Me=0;Me<E.locationSize;Me++)_(E.location+Me,C/E.locationSize,ee,$,ue*me,(Ae+C/E.locationSize*Me)*me,we)}else{if(H.isInstancedBufferAttribute){for(let re=0;re<E.locationSize;re++)u(E.location+re,H.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let re=0;re<E.locationSize;re++)g(E.location+re);t.bindBuffer(t.ARRAY_BUFFER,Ie);for(let re=0;re<E.locationSize;re++)_(E.location+re,C/E.locationSize,ee,$,C*me,C/E.locationSize*re*me,we)}}else if(z!==void 0){const $=z[X];if($!==void 0)switch($.length){case 2:t.vertexAttrib2fv(E.location,$);break;case 3:t.vertexAttrib3fv(E.location,$);break;case 4:t.vertexAttrib4fv(E.location,$);break;default:t.vertexAttrib1fv(E.location,$)}}}}v()}function D(){L();for(const S in i){const N=i[S];for(const F in N){const I=N[F];for(const O in I)f(I[O].object),delete I[O];delete N[F]}delete i[S]}}function P(S){if(i[S.id]===void 0)return;const N=i[S.id];for(const F in N){const I=N[F];for(const O in I)f(I[O].object),delete I[O];delete N[F]}delete i[S.id]}function T(S){for(const N in i){const F=i[N];if(F[S.id]===void 0)continue;const I=F[S.id];for(const O in I)f(I[O].object),delete I[O];delete F[S.id]}}function L(){w(),a=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:w,dispose:D,releaseStatesOfGeometry:P,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function z2(t,e,n){let i;function r(c){i=c}function s(c,f){t.drawArrays(i,c,f),n.update(f,i,1)}function a(c,f,h){h!==0&&(t.drawArraysInstanced(i,c,f,h),n.update(f,i,h))}function o(c,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let p=0;for(let m=0;m<h;m++)p+=f[m];n.update(p,i,1)}function l(c,f,h,d){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],f[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,f,0,d,0,h);let m=0;for(let x=0;x<h;x++)m+=f[x]*d[x];n.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function H2(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(T){return!(T!==si&&i.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const L=T===So&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Gi&&i.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ii&&!L)}function l(T){if(T==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const h=n.logarithmicDepthBuffer===!0,d=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),u=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),D=m>0,P=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:D,maxSamples:P}}function V2(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Ur,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){n=f(h,d,0)},this.setState=function(h,d,p){const m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,u=t.get(h);if(!r||m===null||m.length===0||s&&!g)s?f(null):c();else{const v=s?0:i,_=v*4;let M=u.clippingState||null;l.value=M,M=f(m,d,_,p);for(let D=0;D!==_;++D)M[D]=n[D];u.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,d,p,m){const x=h!==null?h.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const u=p+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<u)&&(g=new Float32Array(u));for(let _=0,M=p;_!==x;++_,M+=4)a.copy(h[_]).applyMatrix4(v,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function G2(t){let e=new WeakMap;function n(a,o){return o===ad?a.mapping=ea:o===od&&(a.mapping=ta),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===ad||o===od)if(e.has(a)){const l=e.get(a).texture;return n(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new ew(l.height);return c.fromEquirectangularTexture(t,a),e.set(a,c),a.addEventListener("dispose",r),n(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class W2 extends Hx{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Us=4,cg=[.125,.215,.35,.446,.526,.582],zr=20,Wu=new W2,ug=new yt;let Xu=null,ju=0,Yu=0,qu=!1;const Or=(1+Math.sqrt(5))/2,_s=1/Or,fg=[new le(-Or,_s,0),new le(Or,_s,0),new le(-_s,0,Or),new le(_s,0,Or),new le(0,Or,-_s),new le(0,Or,_s),new le(-1,1,-1),new le(1,1,-1),new le(-1,1,1),new le(1,1,1)];class dg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){Xu=this._renderer.getRenderTarget(),ju=this._renderer.getActiveCubeFace(),Yu=this._renderer.getActiveMipmapLevel(),qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xu,ju,Yu),this._renderer.xr.enabled=qu,e.scissorTest=!1,dl(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===ea||e.mapping===ta?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xu=this._renderer.getRenderTarget(),ju=this._renderer.getActiveCubeFace(),Yu=this._renderer.getActiveMipmapLevel(),qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:ri,minFilter:ri,generateMipmaps:!1,type:So,format:si,colorSpace:ca,depthBuffer:!1},r=hg(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hg(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=X2(s)),this._blurMaterial=j2(s,e,n)}return r}_compileMaterial(e){const n=new Xn(this._lodPlanes[0],e);this._renderer.compile(n,Wu)}_sceneToCubeUV(e,n,i,r){const o=new Gn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(ug),f.toneMapping=yr,f.autoClear=!1;const p=new Vh({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),m=new Xn(new Ao,p);let x=!1;const g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,x=!0):(p.color.copy(ug),x=!0);for(let u=0;u<6;u++){const v=u%3;v===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):v===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));const _=this._cubeSize;dl(r,v*_,u>2?_:0,_,_),f.setRenderTarget(r),x&&f.render(m,o),f.render(e,o)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=h,e.background=g}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===ea||e.mapping===ta;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=mg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pg());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Xn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;dl(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Wu)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=fg[(r-s-1)%fg.length];this._blur(e,s-1,s,a,o)}n.autoClear=i}_blur(e,n,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new Xn(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*zr-1),x=s/m,g=isFinite(s)?1+Math.floor(f*x):zr;g>zr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zr}`);const u=[];let v=0;for(let T=0;T<zr;++T){const L=T/x,w=Math.exp(-L*L/2);u.push(w),T===0?v+=w:T<g&&(v+=2*w)}for(let T=0;T<u.length;T++)u[T]=u[T]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-i;const M=this._sizeLods[r],D=3*M*(r>_-Us?r-_+Us:0),P=4*(this._cubeSize-M);dl(n,D,P,3*M,2*M),l.setRenderTarget(n),l.render(h,Wu)}}function X2(t){const e=[],n=[],i=[];let r=t;const s=t-Us+1+cg.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);n.push(o);let l=1/o;a>t-Us?l=cg[a-t+Us-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),f=-c,h=1+c,d=[f,f,h,f,h,h,f,f,h,h,f,h],p=6,m=6,x=3,g=2,u=1,v=new Float32Array(x*m*p),_=new Float32Array(g*m*p),M=new Float32Array(u*m*p);for(let P=0;P<p;P++){const T=P%3*2/3-1,L=P>2?0:-1,w=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];v.set(w,x*m*P),_.set(d,g*m*P);const S=[P,P,P,P,P,P];M.set(S,u*m*P)}const D=new is;D.setAttribute("position",new xi(v,x)),D.setAttribute("uv",new xi(_,g)),D.setAttribute("faceIndex",new xi(M,u)),e.push(D),r>Us&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function hg(t,e,n){const i=new es(t,e,n);return i.texture.mapping=Pc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function dl(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function j2(t,e,n){const i=new Float32Array(zr),r=new le(0,1,0);return new Xi({name:"SphericalGaussianBlur",defines:{n:zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:_r,depthTest:!1,depthWrite:!1})}function pg(){return new Xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:_r,depthTest:!1,depthWrite:!1})}function mg(){return new Xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function Gh(){return`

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
	`}function Y2(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===ad||l===od,f=l===ea||l===ta;if(c||f){let h=e.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return n===null&&(n=new dg(t)),h=c?n.fromEquirectangular(o,h):n.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const p=o.image;return c&&p&&p.height>0||f&&p&&r(p)?(n===null&&(n=new dg(t)),h=c?n.fromEquirectangular(o):n.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function q2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Oa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Z2(t,e,n,i){const r={},s=new WeakMap;function a(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);for(const m in d.morphAttributes){const x=d.morphAttributes[m];for(let g=0,u=x.length;g<u;g++)e.remove(x[g])}d.removeEventListener("dispose",a),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function o(h,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,n.memory.geometries++),d}function l(h){const d=h.attributes;for(const m in d)e.update(d[m],t.ARRAY_BUFFER);const p=h.morphAttributes;for(const m in p){const x=p[m];for(let g=0,u=x.length;g<u;g++)e.update(x[g],t.ARRAY_BUFFER)}}function c(h){const d=[],p=h.index,m=h.attributes.position;let x=0;if(p!==null){const v=p.array;x=p.version;for(let _=0,M=v.length;_<M;_+=3){const D=v[_+0],P=v[_+1],T=v[_+2];d.push(D,P,P,T,T,D)}}else if(m!==void 0){const v=m.array;x=m.version;for(let _=0,M=v.length/3-1;_<M;_+=3){const D=_+0,P=_+1,T=_+2;d.push(D,P,P,T,T,D)}}else return;const g=new(Nx(d)?Bx:kx)(d,1);g.version=x;const u=s.get(h);u&&e.remove(u),s.set(h,g)}function f(h){const d=s.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:f}}function K2(t,e,n){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,p){t.drawElements(i,p,s,d*a),n.update(p,i,1)}function c(d,p,m){m!==0&&(t.drawElementsInstanced(i,p,s,d*a,m),n.update(p,i,m))}function f(d,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,m);let g=0;for(let u=0;u<m;u++)g+=p[u];n.update(g,i,1)}function h(d,p,m,x){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<d.length;u++)c(d[u]/a,p[u],x[u]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,x,0,m);let u=0;for(let v=0;v<m;v++)u+=p[v]*x[v];n.update(u,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function Q2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function J2(t,e,n){const i=new WeakMap,r=new Ft;function s(a,o,l){const c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let S=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var p=S;d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let M=0;m===!0&&(M=1),x===!0&&(M=2),g===!0&&(M=3);let D=o.attributes.position.count*M,P=1;D>e.maxTextureSize&&(P=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const T=new Float32Array(D*P*4*h),L=new Fx(T,D,P,h);L.type=Ii,L.needsUpdate=!0;const w=M*4;for(let N=0;N<h;N++){const F=u[N],I=v[N],O=_[N],q=D*P*4*N;for(let z=0;z<F.count;z++){const X=z*w;m===!0&&(r.fromBufferAttribute(F,z),T[q+X+0]=r.x,T[q+X+1]=r.y,T[q+X+2]=r.z,T[q+X+3]=0),x===!0&&(r.fromBufferAttribute(I,z),T[q+X+4]=r.x,T[q+X+5]=r.y,T[q+X+6]=r.z,T[q+X+7]=0),g===!0&&(r.fromBufferAttribute(O,z),T[q+X+8]=r.x,T[q+X+9]=r.y,T[q+X+10]=r.z,T[q+X+11]=O.itemSize===4?r.w:1)}}d={count:h,texture:L,size:new Et(D,P)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function $2(t,e,n,i){let r=new WeakMap;function s(l){const c=i.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:a}}class Xx extends hn{constructor(e,n,i,r,s,a,o,l,c,f=Ws){if(f!==Ws&&f!==ia)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Ws&&(i=$r),i===void 0&&f===ia&&(i=na),super(null,r,s,a,o,l,f,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=o!==void 0?o:li,this.minFilter=l!==void 0?l:li,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const jx=new hn,gg=new Xx(1,1),Yx=new Fx,qx=new OE,Zx=new Vx,vg=[],xg=[],_g=new Float32Array(16),yg=new Float32Array(9),Mg=new Float32Array(4);function da(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=vg[r];if(s===void 0&&(s=new Float32Array(r),vg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Gt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Wt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Nc(t,e){let n=xg[e];n===void 0&&(n=new Int32Array(e),xg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function eT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function tT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Gt(n,e))return;t.uniform2fv(this.addr,e),Wt(n,e)}}function nT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Gt(n,e))return;t.uniform3fv(this.addr,e),Wt(n,e)}}function iT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Gt(n,e))return;t.uniform4fv(this.addr,e),Wt(n,e)}}function rT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Gt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Wt(n,e)}else{if(Gt(n,i))return;Mg.set(i),t.uniformMatrix2fv(this.addr,!1,Mg),Wt(n,i)}}function sT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Gt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Wt(n,e)}else{if(Gt(n,i))return;yg.set(i),t.uniformMatrix3fv(this.addr,!1,yg),Wt(n,i)}}function aT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Gt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Wt(n,e)}else{if(Gt(n,i))return;_g.set(i),t.uniformMatrix4fv(this.addr,!1,_g),Wt(n,i)}}function oT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function lT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Gt(n,e))return;t.uniform2iv(this.addr,e),Wt(n,e)}}function cT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Gt(n,e))return;t.uniform3iv(this.addr,e),Wt(n,e)}}function uT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Gt(n,e))return;t.uniform4iv(this.addr,e),Wt(n,e)}}function fT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function dT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Gt(n,e))return;t.uniform2uiv(this.addr,e),Wt(n,e)}}function hT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Gt(n,e))return;t.uniform3uiv(this.addr,e),Wt(n,e)}}function pT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Gt(n,e))return;t.uniform4uiv(this.addr,e),Wt(n,e)}}function mT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(gg.compareFunction=Dx,s=gg):s=jx,n.setTexture2D(e||s,r)}function gT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||qx,r)}function vT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||Zx,r)}function xT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Yx,r)}function _T(t){switch(t){case 5126:return eT;case 35664:return tT;case 35665:return nT;case 35666:return iT;case 35674:return rT;case 35675:return sT;case 35676:return aT;case 5124:case 35670:return oT;case 35667:case 35671:return lT;case 35668:case 35672:return cT;case 35669:case 35673:return uT;case 5125:return fT;case 36294:return dT;case 36295:return hT;case 36296:return pT;case 35678:case 36198:case 36298:case 36306:case 35682:return mT;case 35679:case 36299:case 36307:return gT;case 35680:case 36300:case 36308:case 36293:return vT;case 36289:case 36303:case 36311:case 36292:return xT}}function yT(t,e){t.uniform1fv(this.addr,e)}function MT(t,e){const n=da(e,this.size,2);t.uniform2fv(this.addr,n)}function ST(t,e){const n=da(e,this.size,3);t.uniform3fv(this.addr,n)}function ET(t,e){const n=da(e,this.size,4);t.uniform4fv(this.addr,n)}function wT(t,e){const n=da(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function AT(t,e){const n=da(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function TT(t,e){const n=da(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function RT(t,e){t.uniform1iv(this.addr,e)}function CT(t,e){t.uniform2iv(this.addr,e)}function bT(t,e){t.uniform3iv(this.addr,e)}function PT(t,e){t.uniform4iv(this.addr,e)}function LT(t,e){t.uniform1uiv(this.addr,e)}function DT(t,e){t.uniform2uiv(this.addr,e)}function NT(t,e){t.uniform3uiv(this.addr,e)}function IT(t,e){t.uniform4uiv(this.addr,e)}function FT(t,e,n){const i=this.cache,r=e.length,s=Nc(n,r);Gt(i,s)||(t.uniform1iv(this.addr,s),Wt(i,s));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||jx,s[a])}function UT(t,e,n){const i=this.cache,r=e.length,s=Nc(n,r);Gt(i,s)||(t.uniform1iv(this.addr,s),Wt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||qx,s[a])}function OT(t,e,n){const i=this.cache,r=e.length,s=Nc(n,r);Gt(i,s)||(t.uniform1iv(this.addr,s),Wt(i,s));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||Zx,s[a])}function kT(t,e,n){const i=this.cache,r=e.length,s=Nc(n,r);Gt(i,s)||(t.uniform1iv(this.addr,s),Wt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||Yx,s[a])}function BT(t){switch(t){case 5126:return yT;case 35664:return MT;case 35665:return ST;case 35666:return ET;case 35674:return wT;case 35675:return AT;case 35676:return TT;case 5124:case 35670:return RT;case 35667:case 35671:return CT;case 35668:case 35672:return bT;case 35669:case 35673:return PT;case 5125:return LT;case 36294:return DT;case 36295:return NT;case 36296:return IT;case 35678:case 36198:case 36298:case 36306:case 35682:return FT;case 35679:case 36299:case 36307:return UT;case 35680:case 36300:case 36308:case 36293:return OT;case 36289:case 36303:case 36311:case 36292:return kT}}class zT{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=_T(n.type)}}class HT{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=BT(n.type)}}class VT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const Zu=/(\w+)(\])?(\[|\.)?/g;function Sg(t,e){t.seq.push(e),t.map[e.id]=e}function GT(t,e,n){const i=t.name,r=i.length;for(Zu.lastIndex=0;;){const s=Zu.exec(i),a=Zu.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Sg(n,c===void 0?new zT(o,t,e):new HT(o,t,e));break}else{let h=n.map[o];h===void 0&&(h=new VT(o),Sg(n,h)),n=h}}}class kl{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),a=e.getUniformLocation(n,s.name);GT(s,a,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function Eg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const WT=37297;let XT=0;function jT(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const wg=new rt;function YT(t){ht._getMatrix(wg,ht.workingColorSpace,t);const e=`mat3( ${wg.elements.map(n=>n.toFixed(4))} )`;switch(ht.getTransfer(t)){case Lc:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Ag(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+jT(t.getShaderSource(e),a)}else return r}function qT(t,e){const n=YT(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function ZT(t,e){let n;switch(e){case YS:n="Linear";break;case qS:n="Reinhard";break;case ZS:n="Cineon";break;case KS:n="ACESFilmic";break;case JS:n="AgX";break;case $S:n="Neutral";break;case QS:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const hl=new le;function KT(){ht.getLuminanceCoefficients(hl);const t=hl.x.toFixed(4),e=hl.y.toFixed(4),n=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QT(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function JT(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function $T(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function ka(t){return t!==""}function Tg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const eR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ud(t){return t.replace(eR,nR)}const tR=new Map;function nR(t,e){let n=st[e];if(n===void 0){const i=tR.get(e);if(i!==void 0)n=st[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ud(n)}const iR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cg(t){return t.replace(iR,rR)}function rR(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function bg(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function sR(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===_x?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===TS?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function aR(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case ea:case ta:e="ENVMAP_TYPE_CUBE";break;case Pc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function oR(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case ta:e="ENVMAP_MODE_REFRACTION";break}return e}function lR(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case yx:e="ENVMAP_BLENDING_MULTIPLY";break;case XS:e="ENVMAP_BLENDING_MIX";break;case jS:e="ENVMAP_BLENDING_ADD";break}return e}function cR(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function uR(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=sR(n),c=aR(n),f=oR(n),h=lR(n),d=cR(n),p=QT(n),m=JT(s),x=r.createProgram();let g,u,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(ka).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(ka).join(`
`),u.length>0&&(u+=`
`)):(g=[bg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),u=[bg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==yr?"#define TONE_MAPPING":"",n.toneMapping!==yr?st.tonemapping_pars_fragment:"",n.toneMapping!==yr?ZT("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,qT("linearToOutputTexel",n.outputColorSpace),KT(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ka).join(`
`)),a=Ud(a),a=Tg(a,n),a=Rg(a,n),o=Ud(o),o=Tg(o,n),o=Rg(o,n),a=Cg(a),o=Cg(o),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",n.glslVersion===Hm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Hm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const _=v+g+a,M=v+u+o,D=Eg(r,r.VERTEX_SHADER,_),P=Eg(r,r.FRAGMENT_SHADER,M);r.attachShader(x,D),r.attachShader(x,P),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function T(N){if(t.debug.checkShaderErrors){const F=r.getProgramInfoLog(x).trim(),I=r.getShaderInfoLog(D).trim(),O=r.getShaderInfoLog(P).trim();let q=!0,z=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(q=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,x,D,P);else{const X=Ag(r,D,"vertex"),E=Ag(r,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+F+`
`+X+`
`+E)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(I===""||O==="")&&(z=!1);z&&(N.diagnostics={runnable:q,programLog:F,vertexShader:{log:I,prefix:g},fragmentShader:{log:O,prefix:u}})}r.deleteShader(D),r.deleteShader(P),L=new kl(r,x),w=$T(r,x)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(x,WT)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=XT++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=P,this}let fR=0;class dR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new hR(e),n.set(e,i)),i}}class hR{constructor(e){this.id=fR++,this.code=e,this.usedTimes=0}}function pR(t,e,n,i,r,s,a){const o=new Ux,l=new dR,c=new Set,f=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,S,N,F,I){const O=F.fog,q=I.geometry,z=w.isMeshStandardMaterial?F.environment:null,X=(w.isMeshStandardMaterial?n:e).get(w.envMap||z),E=X&&X.mapping===Pc?X.image.height:null,H=m[w.type];w.precision!==null&&(p=r.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const $=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,C=$!==void 0?$.length:0;let Se=0;q.morphAttributes.position!==void 0&&(Se=1),q.morphAttributes.normal!==void 0&&(Se=2),q.morphAttributes.color!==void 0&&(Se=3);let Ie,ee,me,we;if(H){const Xe=pi[H];Ie=Xe.vertexShader,ee=Xe.fragmentShader}else Ie=w.vertexShader,ee=w.fragmentShader,l.update(w),me=l.getVertexShaderID(w),we=l.getFragmentShaderID(w);const re=t.getRenderTarget(),ue=t.state.buffers.depth.getReversed(),Ae=I.isInstancedMesh===!0,Me=I.isBatchedMesh===!0,je=!!w.map,ze=!!w.matcap,$e=!!X,B=!!w.aoMap,pe=!!w.lightMap,ae=!!w.bumpMap,ge=!!w.normalMap,xe=!!w.displacementMap,Fe=!!w.emissiveMap,ye=!!w.metalnessMap,b=!!w.roughnessMap,y=w.anisotropy>0,k=w.clearcoat>0,V=w.dispersion>0,Y=w.iridescence>0,G=w.sheen>0,ve=w.transmission>0,he=y&&!!w.anisotropyMap,_e=k&&!!w.clearcoatMap,Ye=k&&!!w.clearcoatNormalMap,Z=k&&!!w.clearcoatRoughnessMap,fe=Y&&!!w.iridescenceMap,Re=Y&&!!w.iridescenceThicknessMap,Ue=G&&!!w.sheenColorMap,De=G&&!!w.sheenRoughnessMap,ke=!!w.specularMap,J=!!w.specularColorMap,Te=!!w.specularIntensityMap,U=ve&&!!w.transmissionMap,ne=ve&&!!w.thicknessMap,j=!!w.gradientMap,te=!!w.alphaMap,de=w.alphaTest>0,ce=!!w.alphaHash,ie=!!w.extensions;let Ee=yr;w.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Ee=t.toneMapping);const Ce={shaderID:H,shaderType:w.type,shaderName:w.name,vertexShader:Ie,fragmentShader:ee,defines:w.defines,customVertexShaderID:me,customFragmentShaderID:we,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Me,batchingColor:Me&&I._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&I.instanceColor!==null,instancingMorph:Ae&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?t.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ca,alphaToCoverage:!!w.alphaToCoverage,map:je,matcap:ze,envMap:$e,envMapMode:$e&&X.mapping,envMapCubeUVHeight:E,aoMap:B,lightMap:pe,bumpMap:ae,normalMap:ge,displacementMap:d&&xe,emissiveMap:Fe,normalMapObjectSpace:ge&&w.normalMapType===rE,normalMapTangentSpace:ge&&w.normalMapType===iE,metalnessMap:ye,roughnessMap:b,anisotropy:y,anisotropyMap:he,clearcoat:k,clearcoatMap:_e,clearcoatNormalMap:Ye,clearcoatRoughnessMap:Z,dispersion:V,iridescence:Y,iridescenceMap:fe,iridescenceThicknessMap:Re,sheen:G,sheenColorMap:Ue,sheenRoughnessMap:De,specularMap:ke,specularColorMap:J,specularIntensityMap:Te,transmission:ve,transmissionMap:U,thicknessMap:ne,gradientMap:j,opaque:w.transparent===!1&&w.blending===Gs&&w.alphaToCoverage===!1,alphaMap:te,alphaTest:de,alphaHash:ce,combine:w.combine,mapUv:je&&x(w.map.channel),aoMapUv:B&&x(w.aoMap.channel),lightMapUv:pe&&x(w.lightMap.channel),bumpMapUv:ae&&x(w.bumpMap.channel),normalMapUv:ge&&x(w.normalMap.channel),displacementMapUv:xe&&x(w.displacementMap.channel),emissiveMapUv:Fe&&x(w.emissiveMap.channel),metalnessMapUv:ye&&x(w.metalnessMap.channel),roughnessMapUv:b&&x(w.roughnessMap.channel),anisotropyMapUv:he&&x(w.anisotropyMap.channel),clearcoatMapUv:_e&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:De&&x(w.sheenRoughnessMap.channel),specularMapUv:ke&&x(w.specularMap.channel),specularColorMapUv:J&&x(w.specularColorMap.channel),specularIntensityMapUv:Te&&x(w.specularIntensityMap.channel),transmissionMapUv:U&&x(w.transmissionMap.channel),thicknessMapUv:ne&&x(w.thicknessMap.channel),alphaMapUv:te&&x(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ge||y),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!q.attributes.uv&&(je||te),fog:!!O,useFog:w.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ue,skinning:I.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:Se,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:t.shadowMap.enabled&&N.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ee,decodeVideoTexture:je&&w.map.isVideoTexture===!0&&ht.getTransfer(w.map.colorSpace)===_t,decodeVideoTextureEmissive:Fe&&w.emissiveMap.isVideoTexture===!0&&ht.getTransfer(w.emissiveMap.colorSpace)===_t,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Li,flipSided:w.side===Sn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ie&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&w.extensions.multiDraw===!0||Me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function u(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const N in w.defines)S.push(N),S.push(w.defines[N]);return w.isRawShaderMaterial===!1&&(v(S,w),_(S,w),S.push(t.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function v(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function _(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function M(w){const S=m[w.type];let N;if(S){const F=pi[S];N=KE.clone(F.uniforms)}else N=w.uniforms;return N}function D(w,S){let N;for(let F=0,I=f.length;F<I;F++){const O=f[F];if(O.cacheKey===S){N=O,++N.usedTimes;break}}return N===void 0&&(N=new uR(t,S,w,s),f.push(N)),N}function P(w){if(--w.usedTimes===0){const S=f.indexOf(w);f[S]=f[f.length-1],f.pop(),w.destroy()}}function T(w){l.remove(w)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:M,acquireProgram:D,releaseProgram:P,releaseShaderCache:T,programs:f,dispose:L}}function mR(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function gR(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Pg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Lg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(h,d,p,m,x,g){let u=t[e];return u===void 0?(u={id:h.id,object:h,geometry:d,material:p,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},t[e]=u):(u.id=h.id,u.object=h,u.geometry=d,u.material=p,u.groupOrder=m,u.renderOrder=h.renderOrder,u.z=x,u.group=g),e++,u}function o(h,d,p,m,x,g){const u=a(h,d,p,m,x,g);p.transmission>0?i.push(u):p.transparent===!0?r.push(u):n.push(u)}function l(h,d,p,m,x,g){const u=a(h,d,p,m,x,g);p.transmission>0?i.unshift(u):p.transparent===!0?r.unshift(u):n.unshift(u)}function c(h,d){n.length>1&&n.sort(h||gR),i.length>1&&i.sort(d||Pg),r.length>1&&r.sort(d||Pg)}function f(){for(let h=e,d=t.length;h<d;h++){const p=t[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:f,sort:c}}function vR(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new Lg,t.set(i,[a])):r>=s.length?(a=new Lg,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function xR(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new le,color:new yt};break;case"SpotLight":n={position:new le,direction:new le,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new le,color:new yt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new le,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":n={color:new yt,position:new le,halfWidth:new le,halfHeight:new le};break}return t[e.id]=n,n}}}function _R(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let yR=0;function MR(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function SR(t){const e=new xR,n=_R(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new le);const r=new le,s=new zt,a=new zt;function o(c){let f=0,h=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let p=0,m=0,x=0,g=0,u=0,v=0,_=0,M=0,D=0,P=0,T=0;c.sort(MR);for(let w=0,S=c.length;w<S;w++){const N=c[w],F=N.color,I=N.intensity,O=N.distance,q=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=F.r*I,h+=F.g*I,d+=F.b*I;else if(N.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(N.sh.coefficients[z],I);T++}else if(N.isDirectionalLight){const z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const X=N.shadow,E=n.get(N);E.shadowIntensity=X.intensity,E.shadowBias=X.bias,E.shadowNormalBias=X.normalBias,E.shadowRadius=X.radius,E.shadowMapSize=X.mapSize,i.directionalShadow[p]=E,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=N.shadow.matrix,v++}i.directional[p]=z,p++}else if(N.isSpotLight){const z=e.get(N);z.position.setFromMatrixPosition(N.matrixWorld),z.color.copy(F).multiplyScalar(I),z.distance=O,z.coneCos=Math.cos(N.angle),z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),z.decay=N.decay,i.spot[x]=z;const X=N.shadow;if(N.map&&(i.spotLightMap[D]=N.map,D++,X.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[x]=X.matrix,N.castShadow){const E=n.get(N);E.shadowIntensity=X.intensity,E.shadowBias=X.bias,E.shadowNormalBias=X.normalBias,E.shadowRadius=X.radius,E.shadowMapSize=X.mapSize,i.spotShadow[x]=E,i.spotShadowMap[x]=q,M++}x++}else if(N.isRectAreaLight){const z=e.get(N);z.color.copy(F).multiplyScalar(I),z.halfWidth.set(N.width*.5,0,0),z.halfHeight.set(0,N.height*.5,0),i.rectArea[g]=z,g++}else if(N.isPointLight){const z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),z.distance=N.distance,z.decay=N.decay,N.castShadow){const X=N.shadow,E=n.get(N);E.shadowIntensity=X.intensity,E.shadowBias=X.bias,E.shadowNormalBias=X.normalBias,E.shadowRadius=X.radius,E.shadowMapSize=X.mapSize,E.shadowCameraNear=X.camera.near,E.shadowCameraFar=X.camera.far,i.pointShadow[m]=E,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=N.shadow.matrix,_++}i.point[m]=z,m++}else if(N.isHemisphereLight){const z=e.get(N);z.skyColor.copy(N.color).multiplyScalar(I),z.groundColor.copy(N.groundColor).multiplyScalar(I),i.hemi[u]=z,u++}}g>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ge.LTC_FLOAT_1,i.rectAreaLTC2=Ge.LTC_FLOAT_2):(i.rectAreaLTC1=Ge.LTC_HALF_1,i.rectAreaLTC2=Ge.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=d;const L=i.hash;(L.directionalLength!==p||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==u||L.numDirectionalShadows!==v||L.numPointShadows!==_||L.numSpotShadows!==M||L.numSpotMaps!==D||L.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=u,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=M+D-P,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=T,L.directionalLength=p,L.pointLength=m,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=u,L.numDirectionalShadows=v,L.numPointShadows=_,L.numSpotShadows=M,L.numSpotMaps=D,L.numLightProbes=T,i.version=yR++)}function l(c,f){let h=0,d=0,p=0,m=0,x=0;const g=f.matrixWorldInverse;for(let u=0,v=c.length;u<v;u++){const _=c[u];if(_.isDirectionalLight){const M=i.directional[h];M.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),h++}else if(_.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),p++}else if(_.isRectAreaLight){const M=i.rectArea[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){const M=i.point[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){const M=i.hemi[x];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function Dg(t){const e=new SR(t),n=[],i=[];function r(f){c.camera=f,n.length=0,i.length=0}function s(f){n.push(f)}function a(f){i.push(f)}function o(){e.setup(n)}function l(f){e.setupView(n,f)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function ER(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Dg(t),e.set(r,[o])):s>=a.length?(o=new Dg(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}class wR extends Dc{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=tE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class AR extends Dc{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const TR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RR=`uniform sampler2D shadow_pass;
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
}`;function CR(t,e,n){let i=new Gx;const r=new Et,s=new Et,a=new Ft,o=new wR({depthPacking:nE}),l=new AR,c={},f=n.maxTextureSize,h={[Vi]:Sn,[Sn]:Vi,[Li]:Li},d=new Xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:TR,fragmentShader:RR}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const m=new is;m.setAttribute("position",new xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Xn(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_x;let u=this.type;this.render=function(P,T,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;const w=t.getRenderTarget(),S=t.getActiveCubeFace(),N=t.getActiveMipmapLevel(),F=t.state;F.setBlending(_r),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const I=u!==Ri&&this.type===Ri,O=u===Ri&&this.type!==Ri;for(let q=0,z=P.length;q<z;q++){const X=P[q],E=X.shadow;if(E===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;r.copy(E.mapSize);const H=E.getFrameExtents();if(r.multiply(H),s.copy(E.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/H.x),r.x=s.x*H.x,E.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/H.y),r.y=s.y*H.y,E.mapSize.y=s.y)),E.map===null||I===!0||O===!0){const C=this.type!==Ri?{minFilter:li,magFilter:li}:{};E.map!==null&&E.map.dispose(),E.map=new es(r.x,r.y,C),E.map.texture.name=X.name+".shadowMap",E.camera.updateProjectionMatrix()}t.setRenderTarget(E.map),t.clear();const $=E.getViewportCount();for(let C=0;C<$;C++){const Se=E.getViewport(C);a.set(s.x*Se.x,s.y*Se.y,s.x*Se.z,s.y*Se.w),F.viewport(a),E.updateMatrices(X,C),i=E.getFrustum(),M(T,L,E.camera,X,this.type)}E.isPointLightShadow!==!0&&this.type===Ri&&v(E,L),E.needsUpdate=!1}u=this.type,g.needsUpdate=!1,t.setRenderTarget(w,S,N)};function v(P,T){const L=e.update(x);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new es(r.x,r.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,t.setRenderTarget(P.mapPass),t.clear(),t.renderBufferDirect(T,null,L,d,x,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,t.setRenderTarget(P.map),t.clear(),t.renderBufferDirect(T,null,L,p,x,null)}function _(P,T,L,w){let S=null;const N=L.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(N!==void 0)S=N;else if(S=L.isPointLight===!0?l:o,t.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const F=S.uuid,I=T.uuid;let O=c[F];O===void 0&&(O={},c[F]=O);let q=O[I];q===void 0&&(q=S.clone(),O[I]=q,T.addEventListener("dispose",D)),S=q}if(S.visible=T.visible,S.wireframe=T.wireframe,w===Ri?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:h[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const F=t.properties.get(S);F.light=L}return S}function M(P,T,L,w,S){if(P.visible===!1)return;if(P.layers.test(T.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&S===Ri)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,P.matrixWorld);const I=e.update(P),O=P.material;if(Array.isArray(O)){const q=I.groups;for(let z=0,X=q.length;z<X;z++){const E=q[z],H=O[E.materialIndex];if(H&&H.visible){const $=_(P,H,w,S);P.onBeforeShadow(t,P,T,L,I,$,E),t.renderBufferDirect(L,null,I,$,P,E),P.onAfterShadow(t,P,T,L,I,$,E)}}}else if(O.visible){const q=_(P,O,w,S);P.onBeforeShadow(t,P,T,L,I,q,null),t.renderBufferDirect(L,null,I,q,P,null),P.onAfterShadow(t,P,T,L,I,q,null)}}const F=P.children;for(let I=0,O=F.length;I<O;I++)M(F[I],T,L,w,S)}function D(P){P.target.removeEventListener("dispose",D);for(const L in c){const w=c[L],S=P.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const bR={[$f]:ed,[td]:rd,[nd]:sd,[$s]:id,[ed]:$f,[rd]:td,[sd]:nd,[id]:$s};function PR(t,e){function n(){let U=!1;const ne=new Ft;let j=null;const te=new Ft(0,0,0,0);return{setMask:function(de){j!==de&&!U&&(t.colorMask(de,de,de,de),j=de)},setLocked:function(de){U=de},setClear:function(de,ce,ie,Ee,Ce){Ce===!0&&(de*=Ee,ce*=Ee,ie*=Ee),ne.set(de,ce,ie,Ee),te.equals(ne)===!1&&(t.clearColor(de,ce,ie,Ee),te.copy(ne))},reset:function(){U=!1,j=null,te.set(-1,0,0,0)}}}function i(){let U=!1,ne=!1,j=null,te=null,de=null;return{setReversed:function(ce){if(ne!==ce){const ie=e.get("EXT_clip_control");ne?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT);const Ee=de;de=null,this.setClear(Ee)}ne=ce},getReversed:function(){return ne},setTest:function(ce){ce?re(t.DEPTH_TEST):ue(t.DEPTH_TEST)},setMask:function(ce){j!==ce&&!U&&(t.depthMask(ce),j=ce)},setFunc:function(ce){if(ne&&(ce=bR[ce]),te!==ce){switch(ce){case $f:t.depthFunc(t.NEVER);break;case ed:t.depthFunc(t.ALWAYS);break;case td:t.depthFunc(t.LESS);break;case $s:t.depthFunc(t.LEQUAL);break;case nd:t.depthFunc(t.EQUAL);break;case id:t.depthFunc(t.GEQUAL);break;case rd:t.depthFunc(t.GREATER);break;case sd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}te=ce}},setLocked:function(ce){U=ce},setClear:function(ce){de!==ce&&(ne&&(ce=1-ce),t.clearDepth(ce),de=ce)},reset:function(){U=!1,j=null,te=null,de=null,ne=!1}}}function r(){let U=!1,ne=null,j=null,te=null,de=null,ce=null,ie=null,Ee=null,Ce=null;return{setTest:function(Xe){U||(Xe?re(t.STENCIL_TEST):ue(t.STENCIL_TEST))},setMask:function(Xe){ne!==Xe&&!U&&(t.stencilMask(Xe),ne=Xe)},setFunc:function(Xe,at,ft){(j!==Xe||te!==at||de!==ft)&&(t.stencilFunc(Xe,at,ft),j=Xe,te=at,de=ft)},setOp:function(Xe,at,ft){(ce!==Xe||ie!==at||Ee!==ft)&&(t.stencilOp(Xe,at,ft),ce=Xe,ie=at,Ee=ft)},setLocked:function(Xe){U=Xe},setClear:function(Xe){Ce!==Xe&&(t.clearStencil(Xe),Ce=Xe)},reset:function(){U=!1,ne=null,j=null,te=null,de=null,ce=null,ie=null,Ee=null,Ce=null}}}const s=new n,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let f={},h={},d=new WeakMap,p=[],m=null,x=!1,g=null,u=null,v=null,_=null,M=null,D=null,P=null,T=new yt(0,0,0),L=0,w=!1,S=null,N=null,F=null,I=null,O=null;const q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,X=0;const E=t.getParameter(t.VERSION);E.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(E)[1]),z=X>=1):E.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),z=X>=2);let H=null,$={};const C=t.getParameter(t.SCISSOR_BOX),Se=t.getParameter(t.VIEWPORT),Ie=new Ft().fromArray(C),ee=new Ft().fromArray(Se);function me(U,ne,j,te){const de=new Uint8Array(4),ce=t.createTexture();t.bindTexture(U,ce),t.texParameteri(U,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(U,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ie=0;ie<j;ie++)U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY?t.texImage3D(ne,0,t.RGBA,1,1,te,0,t.RGBA,t.UNSIGNED_BYTE,de):t.texImage2D(ne+ie,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,de);return ce}const we={};we[t.TEXTURE_2D]=me(t.TEXTURE_2D,t.TEXTURE_2D,1),we[t.TEXTURE_CUBE_MAP]=me(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[t.TEXTURE_2D_ARRAY]=me(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),we[t.TEXTURE_3D]=me(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(t.DEPTH_TEST),a.setFunc($s),ae(!1),ge(Fm),re(t.CULL_FACE),B(_r);function re(U){f[U]!==!0&&(t.enable(U),f[U]=!0)}function ue(U){f[U]!==!1&&(t.disable(U),f[U]=!1)}function Ae(U,ne){return h[U]!==ne?(t.bindFramebuffer(U,ne),h[U]=ne,U===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=ne),U===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=ne),!0):!1}function Me(U,ne){let j=p,te=!1;if(U){j=d.get(ne),j===void 0&&(j=[],d.set(ne,j));const de=U.textures;if(j.length!==de.length||j[0]!==t.COLOR_ATTACHMENT0){for(let ce=0,ie=de.length;ce<ie;ce++)j[ce]=t.COLOR_ATTACHMENT0+ce;j.length=de.length,te=!0}}else j[0]!==t.BACK&&(j[0]=t.BACK,te=!0);te&&t.drawBuffers(j)}function je(U){return m!==U?(t.useProgram(U),m=U,!0):!1}const ze={[Br]:t.FUNC_ADD,[CS]:t.FUNC_SUBTRACT,[bS]:t.FUNC_REVERSE_SUBTRACT};ze[PS]=t.MIN,ze[LS]=t.MAX;const $e={[DS]:t.ZERO,[NS]:t.ONE,[IS]:t.SRC_COLOR,[Qf]:t.SRC_ALPHA,[zS]:t.SRC_ALPHA_SATURATE,[kS]:t.DST_COLOR,[US]:t.DST_ALPHA,[FS]:t.ONE_MINUS_SRC_COLOR,[Jf]:t.ONE_MINUS_SRC_ALPHA,[BS]:t.ONE_MINUS_DST_COLOR,[OS]:t.ONE_MINUS_DST_ALPHA,[HS]:t.CONSTANT_COLOR,[VS]:t.ONE_MINUS_CONSTANT_COLOR,[GS]:t.CONSTANT_ALPHA,[WS]:t.ONE_MINUS_CONSTANT_ALPHA};function B(U,ne,j,te,de,ce,ie,Ee,Ce,Xe){if(U===_r){x===!0&&(ue(t.BLEND),x=!1);return}if(x===!1&&(re(t.BLEND),x=!0),U!==RS){if(U!==g||Xe!==w){if((u!==Br||M!==Br)&&(t.blendEquation(t.FUNC_ADD),u=Br,M=Br),Xe)switch(U){case Gs:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Um:t.blendFunc(t.ONE,t.ONE);break;case Om:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case km:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Gs:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Um:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Om:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case km:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,_=null,D=null,P=null,T.set(0,0,0),L=0,g=U,w=Xe}return}de=de||ne,ce=ce||j,ie=ie||te,(ne!==u||de!==M)&&(t.blendEquationSeparate(ze[ne],ze[de]),u=ne,M=de),(j!==v||te!==_||ce!==D||ie!==P)&&(t.blendFuncSeparate($e[j],$e[te],$e[ce],$e[ie]),v=j,_=te,D=ce,P=ie),(Ee.equals(T)===!1||Ce!==L)&&(t.blendColor(Ee.r,Ee.g,Ee.b,Ce),T.copy(Ee),L=Ce),g=U,w=!1}function pe(U,ne){U.side===Li?ue(t.CULL_FACE):re(t.CULL_FACE);let j=U.side===Sn;ne&&(j=!j),ae(j),U.blending===Gs&&U.transparent===!1?B(_r):B(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const te=U.stencilWrite;o.setTest(te),te&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Fe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?re(t.SAMPLE_ALPHA_TO_COVERAGE):ue(t.SAMPLE_ALPHA_TO_COVERAGE)}function ae(U){S!==U&&(U?t.frontFace(t.CW):t.frontFace(t.CCW),S=U)}function ge(U){U!==wS?(re(t.CULL_FACE),U!==N&&(U===Fm?t.cullFace(t.BACK):U===AS?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ue(t.CULL_FACE),N=U}function xe(U){U!==F&&(z&&t.lineWidth(U),F=U)}function Fe(U,ne,j){U?(re(t.POLYGON_OFFSET_FILL),(I!==ne||O!==j)&&(t.polygonOffset(ne,j),I=ne,O=j)):ue(t.POLYGON_OFFSET_FILL)}function ye(U){U?re(t.SCISSOR_TEST):ue(t.SCISSOR_TEST)}function b(U){U===void 0&&(U=t.TEXTURE0+q-1),H!==U&&(t.activeTexture(U),H=U)}function y(U,ne,j){j===void 0&&(H===null?j=t.TEXTURE0+q-1:j=H);let te=$[j];te===void 0&&(te={type:void 0,texture:void 0},$[j]=te),(te.type!==U||te.texture!==ne)&&(H!==j&&(t.activeTexture(j),H=j),t.bindTexture(U,ne||we[U]),te.type=U,te.texture=ne)}function k(){const U=$[H];U!==void 0&&U.type!==void 0&&(t.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function V(){try{t.compressedTexImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{t.compressedTexImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{t.texSubImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{t.texSubImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function he(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ye(){try{t.texStorage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{t.texStorage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{t.texImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(){try{t.texImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(U){Ie.equals(U)===!1&&(t.scissor(U.x,U.y,U.z,U.w),Ie.copy(U))}function De(U){ee.equals(U)===!1&&(t.viewport(U.x,U.y,U.z,U.w),ee.copy(U))}function ke(U,ne){let j=c.get(ne);j===void 0&&(j=new WeakMap,c.set(ne,j));let te=j.get(U);te===void 0&&(te=t.getUniformBlockIndex(ne,U.name),j.set(U,te))}function J(U,ne){const te=c.get(ne).get(U);l.get(ne)!==te&&(t.uniformBlockBinding(ne,te,U.__bindingPointIndex),l.set(ne,te))}function Te(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},H=null,$={},h={},d=new WeakMap,p=[],m=null,x=!1,g=null,u=null,v=null,_=null,M=null,D=null,P=null,T=new yt(0,0,0),L=0,w=!1,S=null,N=null,F=null,I=null,O=null,Ie.set(0,0,t.canvas.width,t.canvas.height),ee.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:re,disable:ue,bindFramebuffer:Ae,drawBuffers:Me,useProgram:je,setBlending:B,setMaterial:pe,setFlipSided:ae,setCullFace:ge,setLineWidth:xe,setPolygonOffset:Fe,setScissorTest:ye,activeTexture:b,bindTexture:y,unbindTexture:k,compressedTexImage2D:V,compressedTexImage3D:Y,texImage2D:fe,texImage3D:Re,updateUBOMapping:ke,uniformBlockBinding:J,texStorage2D:Ye,texStorage3D:Z,texSubImage2D:G,texSubImage3D:ve,compressedTexSubImage2D:he,compressedTexSubImage3D:_e,scissor:Ue,viewport:De,reset:Te}}function Ng(t,e,n,i){const r=LR(i);switch(n){case Ax:return t*e;case Rx:return t*e;case Cx:return t*e*2;case bx:return t*e/r.components*r.byteLength;case Oh:return t*e/r.components*r.byteLength;case Px:return t*e*2/r.components*r.byteLength;case kh:return t*e*2/r.components*r.byteLength;case Tx:return t*e*3/r.components*r.byteLength;case si:return t*e*4/r.components*r.byteLength;case Bh:return t*e*4/r.components*r.byteLength;case Nl:case Il:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Fl:case Ul:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case fd:case hd:return Math.max(t,16)*Math.max(e,8)/4;case ud:case dd:return Math.max(t,8)*Math.max(e,8)/2;case pd:case md:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case gd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case vd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case xd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case _d:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case yd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Md:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Sd:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Ed:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case wd:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Ad:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Td:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Rd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Cd:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case bd:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Pd:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Ol:case Ld:case Dd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Lx:case Nd:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Id:case Fd:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function LR(t){switch(t){case Gi:case Sx:return{byteLength:1,components:1};case mo:case Ex:case So:return{byteLength:2,components:1};case Fh:case Uh:return{byteLength:2,components:4};case $r:case Ih:case Ii:return{byteLength:4,components:1};case wx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function DR(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,f=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,y){return p?new OffscreenCanvas(b,y):hc("canvas")}function x(b,y,k){let V=1;const Y=ye(b);if((Y.width>k||Y.height>k)&&(V=k/Math.max(Y.width,Y.height)),V<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const G=Math.floor(V*Y.width),ve=Math.floor(V*Y.height);h===void 0&&(h=m(G,ve));const he=y?m(G,ve):h;return he.width=G,he.height=ve,he.getContext("2d").drawImage(b,0,0,G,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+G+"x"+ve+")."),he}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),b;return b}function g(b){return b.generateMipmaps}function u(b){t.generateMipmap(b)}function v(b){return b.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?t.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(b,y,k,V,Y=!1){if(b!==null){if(t[b]!==void 0)return t[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let G=y;if(y===t.RED&&(k===t.FLOAT&&(G=t.R32F),k===t.HALF_FLOAT&&(G=t.R16F),k===t.UNSIGNED_BYTE&&(G=t.R8)),y===t.RED_INTEGER&&(k===t.UNSIGNED_BYTE&&(G=t.R8UI),k===t.UNSIGNED_SHORT&&(G=t.R16UI),k===t.UNSIGNED_INT&&(G=t.R32UI),k===t.BYTE&&(G=t.R8I),k===t.SHORT&&(G=t.R16I),k===t.INT&&(G=t.R32I)),y===t.RG&&(k===t.FLOAT&&(G=t.RG32F),k===t.HALF_FLOAT&&(G=t.RG16F),k===t.UNSIGNED_BYTE&&(G=t.RG8)),y===t.RG_INTEGER&&(k===t.UNSIGNED_BYTE&&(G=t.RG8UI),k===t.UNSIGNED_SHORT&&(G=t.RG16UI),k===t.UNSIGNED_INT&&(G=t.RG32UI),k===t.BYTE&&(G=t.RG8I),k===t.SHORT&&(G=t.RG16I),k===t.INT&&(G=t.RG32I)),y===t.RGB_INTEGER&&(k===t.UNSIGNED_BYTE&&(G=t.RGB8UI),k===t.UNSIGNED_SHORT&&(G=t.RGB16UI),k===t.UNSIGNED_INT&&(G=t.RGB32UI),k===t.BYTE&&(G=t.RGB8I),k===t.SHORT&&(G=t.RGB16I),k===t.INT&&(G=t.RGB32I)),y===t.RGBA_INTEGER&&(k===t.UNSIGNED_BYTE&&(G=t.RGBA8UI),k===t.UNSIGNED_SHORT&&(G=t.RGBA16UI),k===t.UNSIGNED_INT&&(G=t.RGBA32UI),k===t.BYTE&&(G=t.RGBA8I),k===t.SHORT&&(G=t.RGBA16I),k===t.INT&&(G=t.RGBA32I)),y===t.RGB&&k===t.UNSIGNED_INT_5_9_9_9_REV&&(G=t.RGB9_E5),y===t.RGBA){const ve=Y?Lc:ht.getTransfer(V);k===t.FLOAT&&(G=t.RGBA32F),k===t.HALF_FLOAT&&(G=t.RGBA16F),k===t.UNSIGNED_BYTE&&(G=ve===_t?t.SRGB8_ALPHA8:t.RGBA8),k===t.UNSIGNED_SHORT_4_4_4_4&&(G=t.RGBA4),k===t.UNSIGNED_SHORT_5_5_5_1&&(G=t.RGB5_A1)}return(G===t.R16F||G===t.R32F||G===t.RG16F||G===t.RG32F||G===t.RGBA16F||G===t.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function M(b,y){let k;return b?y===null||y===$r||y===na?k=t.DEPTH24_STENCIL8:y===Ii?k=t.DEPTH32F_STENCIL8:y===mo&&(k=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===$r||y===na?k=t.DEPTH_COMPONENT24:y===Ii?k=t.DEPTH_COMPONENT32F:y===mo&&(k=t.DEPTH_COMPONENT16),k}function D(b,y){return g(b)===!0||b.isFramebufferTexture&&b.minFilter!==li&&b.minFilter!==ri?Math.log2(Math.max(y.width,y.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?y.mipmaps.length:1}function P(b){const y=b.target;y.removeEventListener("dispose",P),L(y),y.isVideoTexture&&f.delete(y)}function T(b){const y=b.target;y.removeEventListener("dispose",T),S(y)}function L(b){const y=i.get(b);if(y.__webglInit===void 0)return;const k=b.source,V=d.get(k);if(V){const Y=V[y.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&w(b),Object.keys(V).length===0&&d.delete(k)}i.remove(b)}function w(b){const y=i.get(b);t.deleteTexture(y.__webglTexture);const k=b.source,V=d.get(k);delete V[y.__cacheKey],a.memory.textures--}function S(b){const y=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(y.__webglFramebuffer[V]))for(let Y=0;Y<y.__webglFramebuffer[V].length;Y++)t.deleteFramebuffer(y.__webglFramebuffer[V][Y]);else t.deleteFramebuffer(y.__webglFramebuffer[V]);y.__webglDepthbuffer&&t.deleteRenderbuffer(y.__webglDepthbuffer[V])}else{if(Array.isArray(y.__webglFramebuffer))for(let V=0;V<y.__webglFramebuffer.length;V++)t.deleteFramebuffer(y.__webglFramebuffer[V]);else t.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&t.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&t.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let V=0;V<y.__webglColorRenderbuffer.length;V++)y.__webglColorRenderbuffer[V]&&t.deleteRenderbuffer(y.__webglColorRenderbuffer[V]);y.__webglDepthRenderbuffer&&t.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const k=b.textures;for(let V=0,Y=k.length;V<Y;V++){const G=i.get(k[V]);G.__webglTexture&&(t.deleteTexture(G.__webglTexture),a.memory.textures--),i.remove(k[V])}i.remove(b)}let N=0;function F(){N=0}function I(){const b=N;return b>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),N+=1,b}function O(b){const y=[];return y.push(b.wrapS),y.push(b.wrapT),y.push(b.wrapR||0),y.push(b.magFilter),y.push(b.minFilter),y.push(b.anisotropy),y.push(b.internalFormat),y.push(b.format),y.push(b.type),y.push(b.generateMipmaps),y.push(b.premultiplyAlpha),y.push(b.flipY),y.push(b.unpackAlignment),y.push(b.colorSpace),y.join()}function q(b,y){const k=i.get(b);if(b.isVideoTexture&&xe(b),b.isRenderTargetTexture===!1&&b.version>0&&k.__version!==b.version){const V=b.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(k,b,y);return}}n.bindTexture(t.TEXTURE_2D,k.__webglTexture,t.TEXTURE0+y)}function z(b,y){const k=i.get(b);if(b.version>0&&k.__version!==b.version){ee(k,b,y);return}n.bindTexture(t.TEXTURE_2D_ARRAY,k.__webglTexture,t.TEXTURE0+y)}function X(b,y){const k=i.get(b);if(b.version>0&&k.__version!==b.version){ee(k,b,y);return}n.bindTexture(t.TEXTURE_3D,k.__webglTexture,t.TEXTURE0+y)}function E(b,y){const k=i.get(b);if(b.version>0&&k.__version!==b.version){me(k,b,y);return}n.bindTexture(t.TEXTURE_CUBE_MAP,k.__webglTexture,t.TEXTURE0+y)}const H={[ld]:t.REPEAT,[Wr]:t.CLAMP_TO_EDGE,[cd]:t.MIRRORED_REPEAT},$={[li]:t.NEAREST,[eE]:t.NEAREST_MIPMAP_NEAREST,[Yo]:t.NEAREST_MIPMAP_LINEAR,[ri]:t.LINEAR,[Eu]:t.LINEAR_MIPMAP_NEAREST,[ur]:t.LINEAR_MIPMAP_LINEAR},C={[sE]:t.NEVER,[fE]:t.ALWAYS,[aE]:t.LESS,[Dx]:t.LEQUAL,[oE]:t.EQUAL,[uE]:t.GEQUAL,[lE]:t.GREATER,[cE]:t.NOTEQUAL};function Se(b,y){if(y.type===Ii&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===ri||y.magFilter===Eu||y.magFilter===Yo||y.magFilter===ur||y.minFilter===ri||y.minFilter===Eu||y.minFilter===Yo||y.minFilter===ur)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(b,t.TEXTURE_WRAP_S,H[y.wrapS]),t.texParameteri(b,t.TEXTURE_WRAP_T,H[y.wrapT]),(b===t.TEXTURE_3D||b===t.TEXTURE_2D_ARRAY)&&t.texParameteri(b,t.TEXTURE_WRAP_R,H[y.wrapR]),t.texParameteri(b,t.TEXTURE_MAG_FILTER,$[y.magFilter]),t.texParameteri(b,t.TEXTURE_MIN_FILTER,$[y.minFilter]),y.compareFunction&&(t.texParameteri(b,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(b,t.TEXTURE_COMPARE_FUNC,C[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===li||y.minFilter!==Yo&&y.minFilter!==ur||y.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");t.texParameterf(b,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Ie(b,y){let k=!1;b.__webglInit===void 0&&(b.__webglInit=!0,y.addEventListener("dispose",P));const V=y.source;let Y=d.get(V);Y===void 0&&(Y={},d.set(V,Y));const G=O(y);if(G!==b.__cacheKey){Y[G]===void 0&&(Y[G]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Y[G].usedTimes++;const ve=Y[b.__cacheKey];ve!==void 0&&(Y[b.__cacheKey].usedTimes--,ve.usedTimes===0&&w(y)),b.__cacheKey=G,b.__webglTexture=Y[G].texture}return k}function ee(b,y,k){let V=t.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(V=t.TEXTURE_2D_ARRAY),y.isData3DTexture&&(V=t.TEXTURE_3D);const Y=Ie(b,y),G=y.source;n.bindTexture(V,b.__webglTexture,t.TEXTURE0+k);const ve=i.get(G);if(G.version!==ve.__version||Y===!0){n.activeTexture(t.TEXTURE0+k);const he=ht.getPrimaries(ht.workingColorSpace),_e=y.colorSpace===or?null:ht.getPrimaries(y.colorSpace),Ye=y.colorSpace===or||he===_e?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let Z=x(y.image,!1,r.maxTextureSize);Z=Fe(y,Z);const fe=s.convert(y.format,y.colorSpace),Re=s.convert(y.type);let Ue=_(y.internalFormat,fe,Re,y.colorSpace,y.isVideoTexture);Se(V,y);let De;const ke=y.mipmaps,J=y.isVideoTexture!==!0,Te=ve.__version===void 0||Y===!0,U=G.dataReady,ne=D(y,Z);if(y.isDepthTexture)Ue=M(y.format===ia,y.type),Te&&(J?n.texStorage2D(t.TEXTURE_2D,1,Ue,Z.width,Z.height):n.texImage2D(t.TEXTURE_2D,0,Ue,Z.width,Z.height,0,fe,Re,null));else if(y.isDataTexture)if(ke.length>0){J&&Te&&n.texStorage2D(t.TEXTURE_2D,ne,Ue,ke[0].width,ke[0].height);for(let j=0,te=ke.length;j<te;j++)De=ke[j],J?U&&n.texSubImage2D(t.TEXTURE_2D,j,0,0,De.width,De.height,fe,Re,De.data):n.texImage2D(t.TEXTURE_2D,j,Ue,De.width,De.height,0,fe,Re,De.data);y.generateMipmaps=!1}else J?(Te&&n.texStorage2D(t.TEXTURE_2D,ne,Ue,Z.width,Z.height),U&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Z.width,Z.height,fe,Re,Z.data)):n.texImage2D(t.TEXTURE_2D,0,Ue,Z.width,Z.height,0,fe,Re,Z.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){J&&Te&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ne,Ue,ke[0].width,ke[0].height,Z.depth);for(let j=0,te=ke.length;j<te;j++)if(De=ke[j],y.format!==si)if(fe!==null)if(J){if(U)if(y.layerUpdates.size>0){const de=Ng(De.width,De.height,y.format,y.type);for(const ce of y.layerUpdates){const ie=De.data.subarray(ce*de/De.data.BYTES_PER_ELEMENT,(ce+1)*de/De.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,j,0,0,ce,De.width,De.height,1,fe,ie)}y.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,j,0,0,0,De.width,De.height,Z.depth,fe,De.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,j,Ue,De.width,De.height,Z.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?U&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,j,0,0,0,De.width,De.height,Z.depth,fe,Re,De.data):n.texImage3D(t.TEXTURE_2D_ARRAY,j,Ue,De.width,De.height,Z.depth,0,fe,Re,De.data)}else{J&&Te&&n.texStorage2D(t.TEXTURE_2D,ne,Ue,ke[0].width,ke[0].height);for(let j=0,te=ke.length;j<te;j++)De=ke[j],y.format!==si?fe!==null?J?U&&n.compressedTexSubImage2D(t.TEXTURE_2D,j,0,0,De.width,De.height,fe,De.data):n.compressedTexImage2D(t.TEXTURE_2D,j,Ue,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?U&&n.texSubImage2D(t.TEXTURE_2D,j,0,0,De.width,De.height,fe,Re,De.data):n.texImage2D(t.TEXTURE_2D,j,Ue,De.width,De.height,0,fe,Re,De.data)}else if(y.isDataArrayTexture)if(J){if(Te&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ne,Ue,Z.width,Z.height,Z.depth),U)if(y.layerUpdates.size>0){const j=Ng(Z.width,Z.height,y.format,y.type);for(const te of y.layerUpdates){const de=Z.data.subarray(te*j/Z.data.BYTES_PER_ELEMENT,(te+1)*j/Z.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,te,Z.width,Z.height,1,fe,Re,de)}y.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,fe,Re,Z.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Ue,Z.width,Z.height,Z.depth,0,fe,Re,Z.data);else if(y.isData3DTexture)J?(Te&&n.texStorage3D(t.TEXTURE_3D,ne,Ue,Z.width,Z.height,Z.depth),U&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,fe,Re,Z.data)):n.texImage3D(t.TEXTURE_3D,0,Ue,Z.width,Z.height,Z.depth,0,fe,Re,Z.data);else if(y.isFramebufferTexture){if(Te)if(J)n.texStorage2D(t.TEXTURE_2D,ne,Ue,Z.width,Z.height);else{let j=Z.width,te=Z.height;for(let de=0;de<ne;de++)n.texImage2D(t.TEXTURE_2D,de,Ue,j,te,0,fe,Re,null),j>>=1,te>>=1}}else if(ke.length>0){if(J&&Te){const j=ye(ke[0]);n.texStorage2D(t.TEXTURE_2D,ne,Ue,j.width,j.height)}for(let j=0,te=ke.length;j<te;j++)De=ke[j],J?U&&n.texSubImage2D(t.TEXTURE_2D,j,0,0,fe,Re,De):n.texImage2D(t.TEXTURE_2D,j,Ue,fe,Re,De);y.generateMipmaps=!1}else if(J){if(Te){const j=ye(Z);n.texStorage2D(t.TEXTURE_2D,ne,Ue,j.width,j.height)}U&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,fe,Re,Z)}else n.texImage2D(t.TEXTURE_2D,0,Ue,fe,Re,Z);g(y)&&u(V),ve.__version=G.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function me(b,y,k){if(y.image.length!==6)return;const V=Ie(b,y),Y=y.source;n.bindTexture(t.TEXTURE_CUBE_MAP,b.__webglTexture,t.TEXTURE0+k);const G=i.get(Y);if(Y.version!==G.__version||V===!0){n.activeTexture(t.TEXTURE0+k);const ve=ht.getPrimaries(ht.workingColorSpace),he=y.colorSpace===or?null:ht.getPrimaries(y.colorSpace),_e=y.colorSpace===or||ve===he?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Ye=y.isCompressedTexture||y.image[0].isCompressedTexture,Z=y.image[0]&&y.image[0].isDataTexture,fe=[];for(let te=0;te<6;te++)!Ye&&!Z?fe[te]=x(y.image[te],!0,r.maxCubemapSize):fe[te]=Z?y.image[te].image:y.image[te],fe[te]=Fe(y,fe[te]);const Re=fe[0],Ue=s.convert(y.format,y.colorSpace),De=s.convert(y.type),ke=_(y.internalFormat,Ue,De,y.colorSpace),J=y.isVideoTexture!==!0,Te=G.__version===void 0||V===!0,U=Y.dataReady;let ne=D(y,Re);Se(t.TEXTURE_CUBE_MAP,y);let j;if(Ye){J&&Te&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ne,ke,Re.width,Re.height);for(let te=0;te<6;te++){j=fe[te].mipmaps;for(let de=0;de<j.length;de++){const ce=j[de];y.format!==si?Ue!==null?J?U&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,de,0,0,ce.width,ce.height,Ue,ce.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,de,ke,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?U&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,de,0,0,ce.width,ce.height,Ue,De,ce.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,de,ke,ce.width,ce.height,0,Ue,De,ce.data)}}}else{if(j=y.mipmaps,J&&Te){j.length>0&&ne++;const te=ye(fe[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ne,ke,te.width,te.height)}for(let te=0;te<6;te++)if(Z){J?U&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,fe[te].width,fe[te].height,Ue,De,fe[te].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ke,fe[te].width,fe[te].height,0,Ue,De,fe[te].data);for(let de=0;de<j.length;de++){const ie=j[de].image[te].image;J?U&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,de+1,0,0,ie.width,ie.height,Ue,De,ie.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,de+1,ke,ie.width,ie.height,0,Ue,De,ie.data)}}else{J?U&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ue,De,fe[te]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ke,Ue,De,fe[te]);for(let de=0;de<j.length;de++){const ce=j[de];J?U&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,de+1,0,0,Ue,De,ce.image[te]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,de+1,ke,Ue,De,ce.image[te])}}}g(y)&&u(t.TEXTURE_CUBE_MAP),G.__version=Y.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function we(b,y,k,V,Y,G){const ve=s.convert(k.format,k.colorSpace),he=s.convert(k.type),_e=_(k.internalFormat,ve,he,k.colorSpace),Ye=i.get(y),Z=i.get(k);if(Z.__renderTarget=y,!Ye.__hasExternalTextures){const fe=Math.max(1,y.width>>G),Re=Math.max(1,y.height>>G);Y===t.TEXTURE_3D||Y===t.TEXTURE_2D_ARRAY?n.texImage3D(Y,G,_e,fe,Re,y.depth,0,ve,he,null):n.texImage2D(Y,G,_e,fe,Re,0,ve,he,null)}n.bindFramebuffer(t.FRAMEBUFFER,b),ge(y)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,V,Y,Z.__webglTexture,0,ae(y)):(Y===t.TEXTURE_2D||Y>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,V,Y,Z.__webglTexture,G),n.bindFramebuffer(t.FRAMEBUFFER,null)}function re(b,y,k){if(t.bindRenderbuffer(t.RENDERBUFFER,b),y.depthBuffer){const V=y.depthTexture,Y=V&&V.isDepthTexture?V.type:null,G=M(y.stencilBuffer,Y),ve=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=ae(y);ge(y)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,he,G,y.width,y.height):k?t.renderbufferStorageMultisample(t.RENDERBUFFER,he,G,y.width,y.height):t.renderbufferStorage(t.RENDERBUFFER,G,y.width,y.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ve,t.RENDERBUFFER,b)}else{const V=y.textures;for(let Y=0;Y<V.length;Y++){const G=V[Y],ve=s.convert(G.format,G.colorSpace),he=s.convert(G.type),_e=_(G.internalFormat,ve,he,G.colorSpace),Ye=ae(y);k&&ge(y)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ye,_e,y.width,y.height):ge(y)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ye,_e,y.width,y.height):t.renderbufferStorage(t.RENDERBUFFER,_e,y.width,y.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ue(b,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,b),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=i.get(y.depthTexture);V.__renderTarget=y,(!V.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q(y.depthTexture,0);const Y=V.__webglTexture,G=ae(y);if(y.depthTexture.format===Ws)ge(y)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Y,0,G):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Y,0);else if(y.depthTexture.format===ia)ge(y)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Y,0,G):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function Ae(b){const y=i.get(b),k=b.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==b.depthTexture){const V=b.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),V){const Y=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,V.removeEventListener("dispose",Y)};V.addEventListener("dispose",Y),y.__depthDisposeCallback=Y}y.__boundDepthTexture=V}if(b.depthTexture&&!y.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");ue(y.__webglFramebuffer,b)}else if(k){y.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[V]),y.__webglDepthbuffer[V]===void 0)y.__webglDepthbuffer[V]=t.createRenderbuffer(),re(y.__webglDepthbuffer[V],b,!1);else{const Y=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,G=y.__webglDepthbuffer[V];t.bindRenderbuffer(t.RENDERBUFFER,G),t.framebufferRenderbuffer(t.FRAMEBUFFER,Y,t.RENDERBUFFER,G)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=t.createRenderbuffer(),re(y.__webglDepthbuffer,b,!1);else{const V=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Y),t.framebufferRenderbuffer(t.FRAMEBUFFER,V,t.RENDERBUFFER,Y)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Me(b,y,k){const V=i.get(b);y!==void 0&&we(V.__webglFramebuffer,b,b.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),k!==void 0&&Ae(b)}function je(b){const y=b.texture,k=i.get(b),V=i.get(y);b.addEventListener("dispose",T);const Y=b.textures,G=b.isWebGLCubeRenderTarget===!0,ve=Y.length>1;if(ve||(V.__webglTexture===void 0&&(V.__webglTexture=t.createTexture()),V.__version=y.version,a.memory.textures++),G){k.__webglFramebuffer=[];for(let he=0;he<6;he++)if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer[he]=[];for(let _e=0;_e<y.mipmaps.length;_e++)k.__webglFramebuffer[he][_e]=t.createFramebuffer()}else k.__webglFramebuffer[he]=t.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer=[];for(let he=0;he<y.mipmaps.length;he++)k.__webglFramebuffer[he]=t.createFramebuffer()}else k.__webglFramebuffer=t.createFramebuffer();if(ve)for(let he=0,_e=Y.length;he<_e;he++){const Ye=i.get(Y[he]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=t.createTexture(),a.memory.textures++)}if(b.samples>0&&ge(b)===!1){k.__webglMultisampledFramebuffer=t.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let he=0;he<Y.length;he++){const _e=Y[he];k.__webglColorRenderbuffer[he]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,k.__webglColorRenderbuffer[he]);const Ye=s.convert(_e.format,_e.colorSpace),Z=s.convert(_e.type),fe=_(_e.internalFormat,Ye,Z,_e.colorSpace,b.isXRRenderTarget===!0),Re=ae(b);t.renderbufferStorageMultisample(t.RENDERBUFFER,Re,fe,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+he,t.RENDERBUFFER,k.__webglColorRenderbuffer[he])}t.bindRenderbuffer(t.RENDERBUFFER,null),b.depthBuffer&&(k.__webglDepthRenderbuffer=t.createRenderbuffer(),re(k.__webglDepthRenderbuffer,b,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(G){n.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture),Se(t.TEXTURE_CUBE_MAP,y);for(let he=0;he<6;he++)if(y.mipmaps&&y.mipmaps.length>0)for(let _e=0;_e<y.mipmaps.length;_e++)we(k.__webglFramebuffer[he][_e],b,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+he,_e);else we(k.__webglFramebuffer[he],b,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);g(y)&&u(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ve){for(let he=0,_e=Y.length;he<_e;he++){const Ye=Y[he],Z=i.get(Ye);n.bindTexture(t.TEXTURE_2D,Z.__webglTexture),Se(t.TEXTURE_2D,Ye),we(k.__webglFramebuffer,b,Ye,t.COLOR_ATTACHMENT0+he,t.TEXTURE_2D,0),g(Ye)&&u(t.TEXTURE_2D)}n.unbindTexture()}else{let he=t.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(he=b.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(he,V.__webglTexture),Se(he,y),y.mipmaps&&y.mipmaps.length>0)for(let _e=0;_e<y.mipmaps.length;_e++)we(k.__webglFramebuffer[_e],b,y,t.COLOR_ATTACHMENT0,he,_e);else we(k.__webglFramebuffer,b,y,t.COLOR_ATTACHMENT0,he,0);g(y)&&u(he),n.unbindTexture()}b.depthBuffer&&Ae(b)}function ze(b){const y=b.textures;for(let k=0,V=y.length;k<V;k++){const Y=y[k];if(g(Y)){const G=v(b),ve=i.get(Y).__webglTexture;n.bindTexture(G,ve),u(G),n.unbindTexture()}}}const $e=[],B=[];function pe(b){if(b.samples>0){if(ge(b)===!1){const y=b.textures,k=b.width,V=b.height;let Y=t.COLOR_BUFFER_BIT;const G=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ve=i.get(b),he=y.length>1;if(he)for(let _e=0;_e<y.length;_e++)n.bindFramebuffer(t.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ve.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let _e=0;_e<y.length;_e++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Y|=t.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Y|=t.STENCIL_BUFFER_BIT)),he){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);const Ye=i.get(y[_e]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ye,0)}t.blitFramebuffer(0,0,k,V,0,0,k,V,Y,t.NEAREST),l===!0&&($e.length=0,B.length=0,$e.push(t.COLOR_ATTACHMENT0+_e),b.depthBuffer&&b.resolveDepthBuffer===!1&&($e.push(G),B.push(G),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,B)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,$e))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),he)for(let _e=0;_e<y.length;_e++){n.bindFramebuffer(t.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);const Ye=i.get(y[_e]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ve.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,Ye,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const y=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[y])}}}function ae(b){return Math.min(r.maxSamples,b.samples)}function ge(b){const y=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function xe(b){const y=a.render.frame;f.get(b)!==y&&(f.set(b,y),b.update())}function Fe(b,y){const k=b.colorSpace,V=b.format,Y=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||k!==ca&&k!==or&&(ht.getTransfer(k)===_t?(V!==si||Y!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),y}function ye(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=F,this.setTexture2D=q,this.setTexture2DArray=z,this.setTexture3D=X,this.setTextureCube=E,this.rebindTextures=Me,this.setupRenderTarget=je,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ge}function NR(t,e){function n(i,r=or){let s;const a=ht.getTransfer(r);if(i===Gi)return t.UNSIGNED_BYTE;if(i===Fh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Uh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===wx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Sx)return t.BYTE;if(i===Ex)return t.SHORT;if(i===mo)return t.UNSIGNED_SHORT;if(i===Ih)return t.INT;if(i===$r)return t.UNSIGNED_INT;if(i===Ii)return t.FLOAT;if(i===So)return t.HALF_FLOAT;if(i===Ax)return t.ALPHA;if(i===Tx)return t.RGB;if(i===si)return t.RGBA;if(i===Rx)return t.LUMINANCE;if(i===Cx)return t.LUMINANCE_ALPHA;if(i===Ws)return t.DEPTH_COMPONENT;if(i===ia)return t.DEPTH_STENCIL;if(i===bx)return t.RED;if(i===Oh)return t.RED_INTEGER;if(i===Px)return t.RG;if(i===kh)return t.RG_INTEGER;if(i===Bh)return t.RGBA_INTEGER;if(i===Nl||i===Il||i===Fl||i===Ul)if(a===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Nl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Il)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Nl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Il)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ul)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ud||i===fd||i===dd||i===hd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ud)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pd||i===md||i===gd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===pd||i===md)return a===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===gd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===vd||i===xd||i===_d||i===yd||i===Md||i===Sd||i===Ed||i===wd||i===Ad||i===Td||i===Rd||i===Cd||i===bd||i===Pd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===vd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_d)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Md)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ed)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ad)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Td)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ol||i===Ld||i===Dd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ol)return a===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ld)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lx||i===Nd||i===Id||i===Fd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ol)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Nd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Id)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===na?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}class IR extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class pl extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const FR={type:"move"};class Ku{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new le,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new le),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new le,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new le),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const g=n.getJointPose(x,i),u=this._getHandJoint(c,x);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=f.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(FR)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new pl;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const UR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OR=`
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

}`;class kR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const r=new hn,s=e.properties.get(r);s.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Xi({vertexShader:UR,fragmentShader:OR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Xn(new sa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class BR extends ua{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,d=null,p=null,m=null;const x=new kR,g=n.getContextAttributes();let u=null,v=null;const _=[],M=[],D=new Et;let P=null;const T=new Gn;T.viewport=new Ft;const L=new Gn;L.viewport=new Ft;const w=[T,L],S=new IR;let N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let me=_[ee];return me===void 0&&(me=new Ku,_[ee]=me),me.getTargetRaySpace()},this.getControllerGrip=function(ee){let me=_[ee];return me===void 0&&(me=new Ku,_[ee]=me),me.getGripSpace()},this.getHand=function(ee){let me=_[ee];return me===void 0&&(me=new Ku,_[ee]=me),me.getHandSpace()};function I(ee){const me=M.indexOf(ee.inputSource);if(me===-1)return;const we=_[me];we!==void 0&&(we.update(ee.inputSource,ee.frame,c||a),we.dispatchEvent({type:ee.type,data:ee.inputSource}))}function O(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",q);for(let ee=0;ee<_.length;ee++){const me=M[ee];me!==null&&(M[ee]=null,_[ee].disconnect(me))}N=null,F=null,x.reset(),e.setRenderTarget(u),p=null,d=null,h=null,r=null,v=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(u=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",O),r.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await n.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(D),r.renderState.layers===void 0){const me={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,me),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new es(p.framebufferWidth,p.framebufferHeight,{format:si,type:Gi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let me=null,we=null,re=null;g.depth&&(re=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,me=g.stencil?ia:Ws,we=g.stencil?na:$r);const ue={colorFormat:n.RGBA8,depthFormat:re,scaleFactor:s};h=new XRWebGLBinding(r,n),d=h.createProjectionLayer(ue),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new es(d.textureWidth,d.textureHeight,{format:si,type:Gi,depthTexture:new Xx(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ie.setContext(r),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(ee){for(let me=0;me<ee.removed.length;me++){const we=ee.removed[me],re=M.indexOf(we);re>=0&&(M[re]=null,_[re].disconnect(we))}for(let me=0;me<ee.added.length;me++){const we=ee.added[me];let re=M.indexOf(we);if(re===-1){for(let Ae=0;Ae<_.length;Ae++)if(Ae>=M.length){M.push(we),re=Ae;break}else if(M[Ae]===null){M[Ae]=we,re=Ae;break}if(re===-1)break}const ue=_[re];ue&&ue.connect(we)}}const z=new le,X=new le;function E(ee,me,we){z.setFromMatrixPosition(me.matrixWorld),X.setFromMatrixPosition(we.matrixWorld);const re=z.distanceTo(X),ue=me.projectionMatrix.elements,Ae=we.projectionMatrix.elements,Me=ue[14]/(ue[10]-1),je=ue[14]/(ue[10]+1),ze=(ue[9]+1)/ue[5],$e=(ue[9]-1)/ue[5],B=(ue[8]-1)/ue[0],pe=(Ae[8]+1)/Ae[0],ae=Me*B,ge=Me*pe,xe=re/(-B+pe),Fe=xe*-B;if(me.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Fe),ee.translateZ(xe),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),ue[10]===-1)ee.projectionMatrix.copy(me.projectionMatrix),ee.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{const ye=Me+xe,b=je+xe,y=ae-Fe,k=ge+(re-Fe),V=ze*je/b*ye,Y=$e*je/b*ye;ee.projectionMatrix.makePerspective(y,k,V,Y,ye,b),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function H(ee,me){me===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(me.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let me=ee.near,we=ee.far;x.texture!==null&&(x.depthNear>0&&(me=x.depthNear),x.depthFar>0&&(we=x.depthFar)),S.near=L.near=T.near=me,S.far=L.far=T.far=we,(N!==S.near||F!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),N=S.near,F=S.far),T.layers.mask=ee.layers.mask|2,L.layers.mask=ee.layers.mask|4,S.layers.mask=T.layers.mask|L.layers.mask;const re=ee.parent,ue=S.cameras;H(S,re);for(let Ae=0;Ae<ue.length;Ae++)H(ue[Ae],re);ue.length===2?E(S,T,L):S.projectionMatrix.copy(T.projectionMatrix),$(ee,S,re)};function $(ee,me,we){we===null?ee.matrix.copy(me.matrixWorld):(ee.matrix.copy(we.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(me.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(me.projectionMatrix),ee.projectionMatrixInverse.copy(me.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=go*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let C=null;function Se(ee,me){if(f=me.getViewerPose(c||a),m=me,f!==null){const we=f.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let re=!1;we.length!==S.cameras.length&&(S.cameras.length=0,re=!0);for(let Ae=0;Ae<we.length;Ae++){const Me=we[Ae];let je=null;if(p!==null)je=p.getViewport(Me);else{const $e=h.getViewSubImage(d,Me);je=$e.viewport,Ae===0&&(e.setRenderTargetTextures(v,$e.colorTexture,d.ignoreDepthValues?void 0:$e.depthStencilTexture),e.setRenderTarget(v))}let ze=w[Ae];ze===void 0&&(ze=new Gn,ze.layers.enable(Ae),ze.viewport=new Ft,w[Ae]=ze),ze.matrix.fromArray(Me.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Me.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(je.x,je.y,je.width,je.height),Ae===0&&(S.matrix.copy(ze.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),re===!0&&S.cameras.push(ze)}const ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")){const Ae=h.getDepthInformation(we[0]);Ae&&Ae.isValid&&Ae.texture&&x.init(e,Ae,r.renderState)}}for(let we=0;we<_.length;we++){const re=M[we],ue=_[we];re!==null&&ue!==void 0&&ue.update(re,me,c||a)}C&&C(ee,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),m=null}const Ie=new Wx;Ie.setAnimationLoop(Se),this.setAnimationLoop=function(ee){C=ee},this.dispose=function(){}}}const Nr=new Wi,zR=new zt;function HR(t,e){function n(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,zx(t)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function r(g,u,v,_,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(g,u):u.isMeshToonMaterial?(s(g,u),h(g,u)):u.isMeshPhongMaterial?(s(g,u),f(g,u)):u.isMeshStandardMaterial?(s(g,u),d(g,u),u.isMeshPhysicalMaterial&&p(g,u,M)):u.isMeshMatcapMaterial?(s(g,u),m(g,u)):u.isMeshDepthMaterial?s(g,u):u.isMeshDistanceMaterial?(s(g,u),x(g,u)):u.isMeshNormalMaterial?s(g,u):u.isLineBasicMaterial?(a(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?l(g,u,v,_):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,n(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Sn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,n(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Sn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,n(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,n(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);const v=e.get(u),_=v.envMap,M=v.envMapRotation;_&&(g.envMap.value=_,Nr.copy(M),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),g.envMapRotation.value.setFromMatrix4(zR.makeRotationFromEuler(Nr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,g.aoMapTransform))}function a(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,v,_){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*v,g.scale.value=_*.5,u.map&&(g.map.value=u.map,n(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function f(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function h(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function d(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function p(g,u,v){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Sn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,u){u.matcap&&(g.matcap.value=u.matcap)}function x(g,u){const v=e.get(u).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function VR(t,e,n,i){let r={},s={},a=[];const o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){const M=_.program;i.uniformBlockBinding(v,M)}function c(v,_){let M=r[v.id];M===void 0&&(m(v),M=f(v),r[v.id]=M,v.addEventListener("dispose",g));const D=_.program;i.updateUBOMapping(v,D);const P=e.render.frame;s[v.id]!==P&&(d(v),s[v.id]=P)}function f(v){const _=h();v.__bindingPointIndex=_;const M=t.createBuffer(),D=v.__size,P=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,D,P),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,M),M}function h(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const _=r[v.id],M=v.uniforms,D=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let P=0,T=M.length;P<T;P++){const L=Array.isArray(M[P])?M[P]:[M[P]];for(let w=0,S=L.length;w<S;w++){const N=L[w];if(p(N,P,w,D)===!0){const F=N.__offset,I=Array.isArray(N.value)?N.value:[N.value];let O=0;for(let q=0;q<I.length;q++){const z=I[q],X=x(z);typeof z=="number"||typeof z=="boolean"?(N.__data[0]=z,t.bufferSubData(t.UNIFORM_BUFFER,F+O,N.__data)):z.isMatrix3?(N.__data[0]=z.elements[0],N.__data[1]=z.elements[1],N.__data[2]=z.elements[2],N.__data[3]=0,N.__data[4]=z.elements[3],N.__data[5]=z.elements[4],N.__data[6]=z.elements[5],N.__data[7]=0,N.__data[8]=z.elements[6],N.__data[9]=z.elements[7],N.__data[10]=z.elements[8],N.__data[11]=0):(z.toArray(N.__data,O),O+=X.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,F,N.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(v,_,M,D){const P=v.value,T=_+"_"+M;if(D[T]===void 0)return typeof P=="number"||typeof P=="boolean"?D[T]=P:D[T]=P.clone(),!0;{const L=D[T];if(typeof P=="number"||typeof P=="boolean"){if(L!==P)return D[T]=P,!0}else if(L.equals(P)===!1)return L.copy(P),!0}return!1}function m(v){const _=v.uniforms;let M=0;const D=16;for(let T=0,L=_.length;T<L;T++){const w=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,N=w.length;S<N;S++){const F=w[S],I=Array.isArray(F.value)?F.value:[F.value];for(let O=0,q=I.length;O<q;O++){const z=I[O],X=x(z),E=M%D,H=E%X.boundary,$=E+H;M+=H,$!==0&&D-$<X.storage&&(M+=D-$),F.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=X.storage}}}const P=M%D;return P>0&&(M+=D-P),v.__size=M,v.__cache={},this}function x(v){const _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){const _=v.target;_.removeEventListener("dispose",g);const M=a.indexOf(_.__bindingPointIndex);a.splice(M,1),t.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function u(){for(const v in r)t.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:l,update:c,dispose:u}}class GR{constructor(e={}){const{canvas:n=bE(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,u=null;const v=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zn,this.toneMapping=yr,this.toneMappingExposure=1;const M=this;let D=!1,P=0,T=0,L=null,w=-1,S=null;const N=new Ft,F=new Ft;let I=null;const O=new yt(0);let q=0,z=n.width,X=n.height,E=1,H=null,$=null;const C=new Ft(0,0,z,X),Se=new Ft(0,0,z,X);let Ie=!1;const ee=new Gx;let me=!1,we=!1;const re=new zt,ue=new zt,Ae=new le,Me=new Ft,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ze=!1;function $e(){return L===null?E:1}let B=i;function pe(R,W){return n.getContext(R,W)}try{const R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Nh}`),n.addEventListener("webglcontextlost",te,!1),n.addEventListener("webglcontextrestored",de,!1),n.addEventListener("webglcontextcreationerror",ce,!1),B===null){const W="webgl2";if(B=pe(W,R),B===null)throw pe(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ae,ge,xe,Fe,ye,b,y,k,V,Y,G,ve,he,_e,Ye,Z,fe,Re,Ue,De,ke,J,Te,U;function ne(){ae=new q2(B),ae.init(),J=new NR(B,ae),ge=new H2(B,ae,e,J),xe=new PR(B,ae),ge.reverseDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),Fe=new Q2(B),ye=new mR,b=new DR(B,ae,xe,ye,ge,J,Fe),y=new G2(M),k=new Y2(M),V=new iw(B),Te=new B2(B,V),Y=new Z2(B,V,Fe,Te),G=new $2(B,Y,V,Fe),Ue=new J2(B,ge,b),Z=new V2(ye),ve=new pR(M,y,k,ae,ge,Te,Z),he=new HR(M,ye),_e=new vR,Ye=new ER(ae),Re=new k2(M,y,k,xe,G,p,l),fe=new CR(M,G,ge),U=new VR(B,Fe,ge,xe),De=new z2(B,ae,Fe),ke=new K2(B,ae,Fe),Fe.programs=ve.programs,M.capabilities=ge,M.extensions=ae,M.properties=ye,M.renderLists=_e,M.shadowMap=fe,M.state=xe,M.info=Fe}ne();const j=new BR(M,B);this.xr=j,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const R=ae.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ae.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return E},this.setPixelRatio=function(R){R!==void 0&&(E=R,this.setSize(z,X,!1))},this.getSize=function(R){return R.set(z,X)},this.setSize=function(R,W,se=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=R,X=W,n.width=Math.floor(R*E),n.height=Math.floor(W*E),se===!0&&(n.style.width=R+"px",n.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(z*E,X*E).floor()},this.setDrawingBufferSize=function(R,W,se){z=R,X=W,E=se,n.width=Math.floor(R*se),n.height=Math.floor(W*se),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(N)},this.getViewport=function(R){return R.copy(C)},this.setViewport=function(R,W,se,oe){R.isVector4?C.set(R.x,R.y,R.z,R.w):C.set(R,W,se,oe),xe.viewport(N.copy(C).multiplyScalar(E).round())},this.getScissor=function(R){return R.copy(Se)},this.setScissor=function(R,W,se,oe){R.isVector4?Se.set(R.x,R.y,R.z,R.w):Se.set(R,W,se,oe),xe.scissor(F.copy(Se).multiplyScalar(E).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(R){xe.setScissorTest(Ie=R)},this.setOpaqueSort=function(R){H=R},this.setTransparentSort=function(R){$=R},this.getClearColor=function(R){return R.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(R=!0,W=!0,se=!0){let oe=0;if(R){let K=!1;if(L!==null){const Be=L.texture.format;K=Be===Bh||Be===kh||Be===Oh}if(K){const Be=L.texture.type,We=Be===Gi||Be===$r||Be===mo||Be===na||Be===Fh||Be===Uh,Ke=Re.getClearColor(),Qe=Re.getClearAlpha(),nt=Ke.r,it=Ke.g,Je=Ke.b;We?(m[0]=nt,m[1]=it,m[2]=Je,m[3]=Qe,B.clearBufferuiv(B.COLOR,0,m)):(x[0]=nt,x[1]=it,x[2]=Je,x[3]=Qe,B.clearBufferiv(B.COLOR,0,x))}else oe|=B.COLOR_BUFFER_BIT}W&&(oe|=B.DEPTH_BUFFER_BIT),se&&(oe|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",te,!1),n.removeEventListener("webglcontextrestored",de,!1),n.removeEventListener("webglcontextcreationerror",ce,!1),_e.dispose(),Ye.dispose(),ye.dispose(),y.dispose(),k.dispose(),G.dispose(),Te.dispose(),U.dispose(),ve.dispose(),j.dispose(),j.removeEventListener("sessionstart",He),j.removeEventListener("sessionend",Ve),tt.stop()};function te(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const R=Fe.autoReset,W=fe.enabled,se=fe.autoUpdate,oe=fe.needsUpdate,K=fe.type;ne(),Fe.autoReset=R,fe.enabled=W,fe.autoUpdate=se,fe.needsUpdate=oe,fe.type=K}function ce(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ie(R){const W=R.target;W.removeEventListener("dispose",ie),Ee(W)}function Ee(R){Ce(R),ye.remove(R)}function Ce(R){const W=ye.get(R).programs;W!==void 0&&(W.forEach(function(se){ve.releaseProgram(se)}),R.isShaderMaterial&&ve.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,se,oe,K,Be){W===null&&(W=je);const We=K.isMesh&&K.matrixWorld.determinant()<0,Ke=En(R,W,se,oe,K);xe.setMaterial(oe,We);let Qe=se.index,nt=1;if(oe.wireframe===!0){if(Qe=Y.getWireframeAttribute(se),Qe===void 0)return;nt=2}const it=se.drawRange,Je=se.attributes.position;let ut=it.start*nt,gt=(it.start+it.count)*nt;Be!==null&&(ut=Math.max(ut,Be.start*nt),gt=Math.min(gt,(Be.start+Be.count)*nt)),Qe!==null?(ut=Math.max(ut,0),gt=Math.min(gt,Qe.count)):Je!=null&&(ut=Math.max(ut,0),gt=Math.min(gt,Je.count));const xt=gt-ut;if(xt<0||xt===1/0)return;Te.setup(K,oe,Ke,se,Qe);let Zt,dt=De;if(Qe!==null&&(Zt=V.get(Qe),dt=ke,dt.setIndex(Zt)),K.isMesh)oe.wireframe===!0?(xe.setLineWidth(oe.wireframeLinewidth*$e()),dt.setMode(B.LINES)):dt.setMode(B.TRIANGLES);else if(K.isLine){let Q=oe.linewidth;Q===void 0&&(Q=1),xe.setLineWidth(Q*$e()),K.isLineSegments?dt.setMode(B.LINES):K.isLineLoop?dt.setMode(B.LINE_LOOP):dt.setMode(B.LINE_STRIP)}else K.isPoints?dt.setMode(B.POINTS):K.isSprite&&dt.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)dt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))dt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Q=K._multiDrawStarts,be=K._multiDrawCounts,Le=K._multiDrawCount,Oe=Qe?V.get(Qe).bytesPerElement:1,et=ye.get(oe).currentProgram.getUniforms();for(let Ze=0;Ze<Le;Ze++)et.setValue(B,"_gl_DrawID",Ze),dt.render(Q[Ze]/Oe,be[Ze])}else if(K.isInstancedMesh)dt.renderInstances(ut,xt,K.count);else if(se.isInstancedBufferGeometry){const Q=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,be=Math.min(se.instanceCount,Q);dt.renderInstances(ut,xt,be)}else dt.render(ut,xt)};function Xe(R,W,se){R.transparent===!0&&R.side===Li&&R.forceSinglePass===!1?(R.side=Sn,R.needsUpdate=!0,qt(R,W,se),R.side=Vi,R.needsUpdate=!0,qt(R,W,se),R.side=Li):qt(R,W,se)}this.compile=function(R,W,se=null){se===null&&(se=R),u=Ye.get(se),u.init(W),_.push(u),se.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(u.pushLight(K),K.castShadow&&u.pushShadow(K))}),R!==se&&R.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(u.pushLight(K),K.castShadow&&u.pushShadow(K))}),u.setupLights();const oe=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Be=K.material;if(Be)if(Array.isArray(Be))for(let We=0;We<Be.length;We++){const Ke=Be[We];Xe(Ke,se,K),oe.add(Ke)}else Xe(Be,se,K),oe.add(Be)}),_.pop(),u=null,oe},this.compileAsync=function(R,W,se=null){const oe=this.compile(R,W,se);return new Promise(K=>{function Be(){if(oe.forEach(function(We){ye.get(We).currentProgram.isReady()&&oe.delete(We)}),oe.size===0){K(R);return}setTimeout(Be,10)}ae.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let at=null;function ft(R){at&&at(R)}function He(){tt.stop()}function Ve(){tt.start()}const tt=new Wx;tt.setAnimationLoop(ft),typeof self<"u"&&tt.setContext(self),this.setAnimationLoop=function(R){at=R,j.setAnimationLoop(R),R===null?tt.stop():tt.start()},j.addEventListener("sessionstart",He),j.addEventListener("sessionend",Ve),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(W),W=j.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,W,L),u=Ye.get(R,_.length),u.init(W),_.push(u),ue.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ee.setFromProjectionMatrix(ue),we=this.localClippingEnabled,me=Z.init(this.clippingPlanes,we),g=_e.get(R,v.length),g.init(),v.push(g),j.enabled===!0&&j.isPresenting===!0){const Be=M.xr.getDepthSensingMesh();Be!==null&&Ut(Be,W,-1/0,M.sortObjects)}Ut(R,W,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(H,$),ze=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,ze&&Re.addToRenderList(g,R),this.info.render.frame++,me===!0&&Z.beginShadows();const se=u.state.shadowsArray;fe.render(se,R,W),me===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset();const oe=g.opaque,K=g.transmissive;if(u.setupLights(),W.isArrayCamera){const Be=W.cameras;if(K.length>0)for(let We=0,Ke=Be.length;We<Ke;We++){const Qe=Be[We];_i(oe,K,R,Qe)}ze&&Re.render(R);for(let We=0,Ke=Be.length;We<Ke;We++){const Qe=Be[We];Fn(g,R,Qe,Qe.viewport)}}else K.length>0&&_i(oe,K,R,W),ze&&Re.render(R),Fn(g,R,W);L!==null&&(b.updateMultisampleRenderTarget(L),b.updateRenderTargetMipmap(L)),R.isScene===!0&&R.onAfterRender(M,R,W),Te.resetDefaultState(),w=-1,S=null,_.pop(),_.length>0?(u=_[_.length-1],me===!0&&Z.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Ut(R,W,se,oe){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)se=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)u.pushLight(R),R.castShadow&&u.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ee.intersectsSprite(R)){oe&&Me.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ue);const We=G.update(R),Ke=R.material;Ke.visible&&g.push(R,We,Ke,se,Me.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ee.intersectsObject(R))){const We=G.update(R),Ke=R.material;if(oe&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Me.copy(R.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),Me.copy(We.boundingSphere.center)),Me.applyMatrix4(R.matrixWorld).applyMatrix4(ue)),Array.isArray(Ke)){const Qe=We.groups;for(let nt=0,it=Qe.length;nt<it;nt++){const Je=Qe[nt],ut=Ke[Je.materialIndex];ut&&ut.visible&&g.push(R,We,ut,se,Me.z,Je)}}else Ke.visible&&g.push(R,We,Ke,se,Me.z,null)}}const Be=R.children;for(let We=0,Ke=Be.length;We<Ke;We++)Ut(Be[We],W,se,oe)}function Fn(R,W,se,oe){const K=R.opaque,Be=R.transmissive,We=R.transparent;u.setupLightsView(se),me===!0&&Z.setGlobalState(M.clippingPlanes,se),oe&&xe.viewport(N.copy(oe)),K.length>0&&mt(K,W,se),Be.length>0&&mt(Be,W,se),We.length>0&&mt(We,W,se),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function _i(R,W,se,oe){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[oe.id]===void 0&&(u.state.transmissionRenderTarget[oe.id]=new es(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?So:Gi,minFilter:ur,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));const Be=u.state.transmissionRenderTarget[oe.id],We=oe.viewport||N;Be.setSize(We.z,We.w);const Ke=M.getRenderTarget();M.setRenderTarget(Be),M.getClearColor(O),q=M.getClearAlpha(),q<1&&M.setClearColor(16777215,.5),M.clear(),ze&&Re.render(se);const Qe=M.toneMapping;M.toneMapping=yr;const nt=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),u.setupLightsView(oe),me===!0&&Z.setGlobalState(M.clippingPlanes,oe),mt(R,se,oe),b.updateMultisampleRenderTarget(Be),b.updateRenderTargetMipmap(Be),ae.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Je=0,ut=W.length;Je<ut;Je++){const gt=W[Je],xt=gt.object,Zt=gt.geometry,dt=gt.material,Q=gt.group;if(dt.side===Li&&xt.layers.test(oe.layers)){const be=dt.side;dt.side=Sn,dt.needsUpdate=!0,Ct(xt,se,oe,Zt,dt,Q),dt.side=be,dt.needsUpdate=!0,it=!0}}it===!0&&(b.updateMultisampleRenderTarget(Be),b.updateRenderTargetMipmap(Be))}M.setRenderTarget(Ke),M.setClearColor(O,q),nt!==void 0&&(oe.viewport=nt),M.toneMapping=Qe}function mt(R,W,se){const oe=W.isScene===!0?W.overrideMaterial:null;for(let K=0,Be=R.length;K<Be;K++){const We=R[K],Ke=We.object,Qe=We.geometry,nt=oe===null?We.material:oe,it=We.group;Ke.layers.test(se.layers)&&Ct(Ke,W,se,Qe,nt,it)}}function Ct(R,W,se,oe,K,Be){R.onBeforeRender(M,W,se,oe,K,Be),R.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(M,W,se,oe,R,Be),K.transparent===!0&&K.side===Li&&K.forceSinglePass===!1?(K.side=Sn,K.needsUpdate=!0,M.renderBufferDirect(se,W,oe,K,R,Be),K.side=Vi,K.needsUpdate=!0,M.renderBufferDirect(se,W,oe,K,R,Be),K.side=Li):M.renderBufferDirect(se,W,oe,K,R,Be),R.onAfterRender(M,W,se,oe,K,Be)}function qt(R,W,se){W.isScene!==!0&&(W=je);const oe=ye.get(R),K=u.state.lights,Be=u.state.shadowsArray,We=K.state.version,Ke=ve.getParameters(R,K.state,Be,W,se),Qe=ve.getProgramCacheKey(Ke);let nt=oe.programs;oe.environment=R.isMeshStandardMaterial?W.environment:null,oe.fog=W.fog,oe.envMap=(R.isMeshStandardMaterial?k:y).get(R.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,nt===void 0&&(R.addEventListener("dispose",ie),nt=new Map,oe.programs=nt);let it=nt.get(Qe);if(it!==void 0){if(oe.currentProgram===it&&oe.lightsStateVersion===We)return On(R,Ke),it}else Ke.uniforms=ve.getUniforms(R),R.onBeforeCompile(Ke,M),it=ve.acquireProgram(Ke,Qe),nt.set(Qe,it),oe.uniforms=Ke.uniforms;const Je=oe.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Je.clippingPlanes=Z.uniform),On(R,Ke),oe.needsLights=Tr(R),oe.lightsStateVersion=We,oe.needsLights&&(Je.ambientLightColor.value=K.state.ambient,Je.lightProbe.value=K.state.probe,Je.directionalLights.value=K.state.directional,Je.directionalLightShadows.value=K.state.directionalShadow,Je.spotLights.value=K.state.spot,Je.spotLightShadows.value=K.state.spotShadow,Je.rectAreaLights.value=K.state.rectArea,Je.ltc_1.value=K.state.rectAreaLTC1,Je.ltc_2.value=K.state.rectAreaLTC2,Je.pointLights.value=K.state.point,Je.pointLightShadows.value=K.state.pointShadow,Je.hemisphereLights.value=K.state.hemi,Je.directionalShadowMap.value=K.state.directionalShadowMap,Je.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Je.spotShadowMap.value=K.state.spotShadowMap,Je.spotLightMatrix.value=K.state.spotLightMatrix,Je.spotLightMap.value=K.state.spotLightMap,Je.pointShadowMap.value=K.state.pointShadowMap,Je.pointShadowMatrix.value=K.state.pointShadowMatrix),oe.currentProgram=it,oe.uniformsList=null,it}function Un(R){if(R.uniformsList===null){const W=R.currentProgram.getUniforms();R.uniformsList=kl.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function On(R,W){const se=ye.get(R);se.outputColorSpace=W.outputColorSpace,se.batching=W.batching,se.batchingColor=W.batchingColor,se.instancing=W.instancing,se.instancingColor=W.instancingColor,se.instancingMorph=W.instancingMorph,se.skinning=W.skinning,se.morphTargets=W.morphTargets,se.morphNormals=W.morphNormals,se.morphColors=W.morphColors,se.morphTargetsCount=W.morphTargetsCount,se.numClippingPlanes=W.numClippingPlanes,se.numIntersection=W.numClipIntersection,se.vertexAlphas=W.vertexAlphas,se.vertexTangents=W.vertexTangents,se.toneMapping=W.toneMapping}function En(R,W,se,oe,K){W.isScene!==!0&&(W=je),b.resetTextureUnits();const Be=W.fog,We=oe.isMeshStandardMaterial?W.environment:null,Ke=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ca,Qe=(oe.isMeshStandardMaterial?k:y).get(oe.envMap||We),nt=oe.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,it=!!se.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Je=!!se.morphAttributes.position,ut=!!se.morphAttributes.normal,gt=!!se.morphAttributes.color;let xt=yr;oe.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(xt=M.toneMapping);const Zt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,dt=Zt!==void 0?Zt.length:0,Q=ye.get(oe),be=u.state.lights;if(me===!0&&(we===!0||R!==S)){const Ot=R===S&&oe.id===w;Z.setState(oe,R,Ot)}let Le=!1;oe.version===Q.__version?(Q.needsLights&&Q.lightsStateVersion!==be.state.version||Q.outputColorSpace!==Ke||K.isBatchedMesh&&Q.batching===!1||!K.isBatchedMesh&&Q.batching===!0||K.isBatchedMesh&&Q.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Q.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Q.instancing===!1||!K.isInstancedMesh&&Q.instancing===!0||K.isSkinnedMesh&&Q.skinning===!1||!K.isSkinnedMesh&&Q.skinning===!0||K.isInstancedMesh&&Q.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Q.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Q.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Q.instancingMorph===!1&&K.morphTexture!==null||Q.envMap!==Qe||oe.fog===!0&&Q.fog!==Be||Q.numClippingPlanes!==void 0&&(Q.numClippingPlanes!==Z.numPlanes||Q.numIntersection!==Z.numIntersection)||Q.vertexAlphas!==nt||Q.vertexTangents!==it||Q.morphTargets!==Je||Q.morphNormals!==ut||Q.morphColors!==gt||Q.toneMapping!==xt||Q.morphTargetsCount!==dt)&&(Le=!0):(Le=!0,Q.__version=oe.version);let Oe=Q.currentProgram;Le===!0&&(Oe=qt(oe,W,K));let et=!1,Ze=!1,ct=!1;const ot=Oe.getUniforms(),Mt=Q.uniforms;if(xe.useProgram(Oe.program)&&(et=!0,Ze=!0,ct=!0),oe.id!==w&&(w=oe.id,Ze=!0),et||S!==R){xe.buffers.depth.getReversed()?(re.copy(R.projectionMatrix),LE(re),DE(re),ot.setValue(B,"projectionMatrix",re)):ot.setValue(B,"projectionMatrix",R.projectionMatrix),ot.setValue(B,"viewMatrix",R.matrixWorldInverse);const Kt=ot.map.cameraPosition;Kt!==void 0&&Kt.setValue(B,Ae.setFromMatrixPosition(R.matrixWorld)),ge.logarithmicDepthBuffer&&ot.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&ot.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,Ze=!0,ct=!0)}if(K.isSkinnedMesh){ot.setOptional(B,K,"bindMatrix"),ot.setOptional(B,K,"bindMatrixInverse");const Ot=K.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),ot.setValue(B,"boneTexture",Ot.boneTexture,b))}K.isBatchedMesh&&(ot.setOptional(B,K,"batchingTexture"),ot.setValue(B,"batchingTexture",K._matricesTexture,b),ot.setOptional(B,K,"batchingIdTexture"),ot.setValue(B,"batchingIdTexture",K._indirectTexture,b),ot.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&ot.setValue(B,"batchingColorTexture",K._colorsTexture,b));const Dt=se.morphAttributes;if((Dt.position!==void 0||Dt.normal!==void 0||Dt.color!==void 0)&&Ue.update(K,se,Oe),(Ze||Q.receiveShadow!==K.receiveShadow)&&(Q.receiveShadow=K.receiveShadow,ot.setValue(B,"receiveShadow",K.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(Mt.envMap.value=Qe,Mt.flipEnvMap.value=Qe.isCubeTexture&&Qe.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&W.environment!==null&&(Mt.envMapIntensity.value=W.environmentIntensity),Ze&&(ot.setValue(B,"toneMappingExposure",M.toneMappingExposure),Q.needsLights&&ha(Mt,ct),Be&&oe.fog===!0&&he.refreshFogUniforms(Mt,Be),he.refreshMaterialUniforms(Mt,oe,E,X,u.state.transmissionRenderTarget[R.id]),kl.upload(B,Un(Q),Mt,b)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(kl.upload(B,Un(Q),Mt,b),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&ot.setValue(B,"center",K.center),ot.setValue(B,"modelViewMatrix",K.modelViewMatrix),ot.setValue(B,"normalMatrix",K.normalMatrix),ot.setValue(B,"modelMatrix",K.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const Ot=oe.uniformsGroups;for(let Kt=0,wn=Ot.length;Kt<wn;Kt++){const pa=Ot[Kt];U.update(pa,Oe),U.bind(pa,Oe)}}return Oe}function ha(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function Tr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(R,W,se){ye.get(R.texture).__webglTexture=W,ye.get(R.depthTexture).__webglTexture=se;const oe=ye.get(R);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=se===void 0,oe.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,W){const se=ye.get(R);se.__webglFramebuffer=W,se.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,se=0){L=R,P=W,T=se;let oe=!0,K=null,Be=!1,We=!1;if(R){const Qe=ye.get(R);if(Qe.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(B.FRAMEBUFFER,null),oe=!1;else if(Qe.__webglFramebuffer===void 0)b.setupRenderTarget(R);else if(Qe.__hasExternalTextures)b.rebindTextures(R,ye.get(R.texture).__webglTexture,ye.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Je=R.depthTexture;if(Qe.__boundDepthTexture!==Je){if(Je!==null&&ye.has(Je)&&(R.width!==Je.image.width||R.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(R)}}const nt=R.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(We=!0);const it=ye.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(it[W])?K=it[W][se]:K=it[W],Be=!0):R.samples>0&&b.useMultisampledRTT(R)===!1?K=ye.get(R).__webglMultisampledFramebuffer:Array.isArray(it)?K=it[se]:K=it,N.copy(R.viewport),F.copy(R.scissor),I=R.scissorTest}else N.copy(C).multiplyScalar(E).floor(),F.copy(Se).multiplyScalar(E).floor(),I=Ie;if(xe.bindFramebuffer(B.FRAMEBUFFER,K)&&oe&&xe.drawBuffers(R,K),xe.viewport(N),xe.scissor(F),xe.setScissorTest(I),Be){const Qe=ye.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,Qe.__webglTexture,se)}else if(We){const Qe=ye.get(R.texture),nt=W||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Qe.__webglTexture,se||0,nt)}w=-1},this.readRenderTargetPixels=function(R,W,se,oe,K,Be,We){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&We!==void 0&&(Ke=Ke[We]),Ke){xe.bindFramebuffer(B.FRAMEBUFFER,Ke);try{const Qe=R.texture,nt=Qe.format,it=Qe.type;if(!ge.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-oe&&se>=0&&se<=R.height-K&&B.readPixels(W,se,oe,K,J.convert(nt),J.convert(it),Be)}finally{const Qe=L!==null?ye.get(L).__webglFramebuffer:null;xe.bindFramebuffer(B.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(R,W,se,oe,K,Be,We){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&We!==void 0&&(Ke=Ke[We]),Ke){const Qe=R.texture,nt=Qe.format,it=Qe.type;if(!ge.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=R.width-oe&&se>=0&&se<=R.height-K){xe.bindFramebuffer(B.FRAMEBUFFER,Ke);const Je=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Je),B.bufferData(B.PIXEL_PACK_BUFFER,Be.byteLength,B.STREAM_READ),B.readPixels(W,se,oe,K,J.convert(nt),J.convert(it),0);const ut=L!==null?ye.get(L).__webglFramebuffer:null;xe.bindFramebuffer(B.FRAMEBUFFER,ut);const gt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await PE(B,gt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Je),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Be),B.deleteBuffer(Je),B.deleteSync(gt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,W=null,se=0){R.isTexture!==!0&&(Oa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,R=arguments[1]);const oe=Math.pow(2,-se),K=Math.floor(R.image.width*oe),Be=Math.floor(R.image.height*oe),We=W!==null?W.x:0,Ke=W!==null?W.y:0;b.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,se,0,0,We,Ke,K,Be),xe.unbindTexture()},this.copyTextureToTexture=function(R,W,se=null,oe=null,K=0){R.isTexture!==!0&&(Oa("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,R=arguments[1],W=arguments[2],K=arguments[3]||0,se=null);let Be,We,Ke,Qe,nt,it,Je,ut,gt;const xt=R.isCompressedTexture?R.mipmaps[K]:R.image;se!==null?(Be=se.max.x-se.min.x,We=se.max.y-se.min.y,Ke=se.isBox3?se.max.z-se.min.z:1,Qe=se.min.x,nt=se.min.y,it=se.isBox3?se.min.z:0):(Be=xt.width,We=xt.height,Ke=xt.depth||1,Qe=0,nt=0,it=0),oe!==null?(Je=oe.x,ut=oe.y,gt=oe.z):(Je=0,ut=0,gt=0);const Zt=J.convert(W.format),dt=J.convert(W.type);let Q;W.isData3DTexture?(b.setTexture3D(W,0),Q=B.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(b.setTexture2DArray(W,0),Q=B.TEXTURE_2D_ARRAY):(b.setTexture2D(W,0),Q=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);const be=B.getParameter(B.UNPACK_ROW_LENGTH),Le=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Oe=B.getParameter(B.UNPACK_SKIP_PIXELS),et=B.getParameter(B.UNPACK_SKIP_ROWS),Ze=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,xt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,xt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Qe),B.pixelStorei(B.UNPACK_SKIP_ROWS,nt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,it);const ct=R.isDataArrayTexture||R.isData3DTexture,ot=W.isDataArrayTexture||W.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Mt=ye.get(R),Dt=ye.get(W),Ot=ye.get(Mt.__renderTarget),Kt=ye.get(Dt.__renderTarget);xe.bindFramebuffer(B.READ_FRAMEBUFFER,Ot.__webglFramebuffer),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let wn=0;wn<Ke;wn++)ct&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ye.get(R).__webglTexture,K,it+wn),R.isDepthTexture?(ot&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ye.get(W).__webglTexture,K,gt+wn),B.blitFramebuffer(Qe,nt,Be,We,Je,ut,Be,We,B.DEPTH_BUFFER_BIT,B.NEAREST)):ot?B.copyTexSubImage3D(Q,K,Je,ut,gt+wn,Qe,nt,Be,We):B.copyTexSubImage2D(Q,K,Je,ut,gt+wn,Qe,nt,Be,We);xe.bindFramebuffer(B.READ_FRAMEBUFFER,null),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ot?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Q,K,Je,ut,gt,Be,We,Ke,Zt,dt,xt.data):W.isCompressedArrayTexture?B.compressedTexSubImage3D(Q,K,Je,ut,gt,Be,We,Ke,Zt,xt.data):B.texSubImage3D(Q,K,Je,ut,gt,Be,We,Ke,Zt,dt,xt):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,K,Je,ut,Be,We,Zt,dt,xt.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,K,Je,ut,xt.width,xt.height,Zt,xt.data):B.texSubImage2D(B.TEXTURE_2D,K,Je,ut,Be,We,Zt,dt,xt);B.pixelStorei(B.UNPACK_ROW_LENGTH,be),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Le),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Oe),B.pixelStorei(B.UNPACK_SKIP_ROWS,et),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ze),K===0&&W.generateMipmaps&&B.generateMipmap(Q),xe.unbindTexture()},this.copyTextureToTexture3D=function(R,W,se=null,oe=null,K=0){return R.isTexture!==!0&&(Oa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,oe=arguments[1]||null,R=arguments[2],W=arguments[3],K=arguments[4]||0),Oa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,W,se,oe,K)},this.initRenderTarget=function(R){ye.get(R).__webglFramebuffer===void 0&&b.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?b.setTextureCube(R,0):R.isData3DTexture?b.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?b.setTexture2DArray(R,0):b.setTexture2D(R,0),xe.unbindTexture()},this.resetState=function(){P=0,T=0,L=null,xe.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=ht._getDrawingBufferColorSpace(e),n.unpackColorSpace=ht._getUnpackColorSpace()}}class WR extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Ig extends hn{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class XR{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Fg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=Fg();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function Fg(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nh);const jR=["square","tile","hexagon","triangle","diamond","circle","cross","dot"],Ug={right:[1,0],left:[-1,0],up:[0,-1],down:[0,1],diagonal:[Math.SQRT1_2,-Math.SQRT1_2],none:[0,0]},Og=Math.sqrt(3),kg=32768,Kx=2.5,Bg=8e6,hi=(t,e,n)=>Math.min(Math.max(t,e),n),YR=(t,e,n)=>{const i=hi((n-t)/(e-t),0,1);return i*i*(3-2*i)},Qx=t=>t*t*t*(t*(t*6-15)+10),qR=(t,e)=>{const n=Math.sin(t*127.1+e*311.7)*43758.5453;return n-Math.floor(n)},zg=(t,e)=>(t+kg)*65536+(e+kg),ZR=t=>{if(t<=0)return"none";const e=t*26,n=[];for(let a=0;a<=8;a++){const o=a/8;n.push(`rgba(0, 0, 0, ${Qx(o).toFixed(3)}) ${(o*e).toFixed(2)}%`)}const i=n.join(", "),r=[...n].reverse().map(a=>a.replace(/ ([\d.]+)%$/,(o,l)=>` ${(100-parseFloat(l)).toFixed(2)}%`)).join(", "),s=a=>`linear-gradient(${a}, ${i}, ${r})`;return`${s("to right")}, ${s("to bottom")}`},KR=t=>{let e=String(t).trim().replace(/^#/,"");if((e.length===3||e.length===4)&&(e=e.replace(/./g,"$&$&")),e=e.slice(0,6),!/^[0-9a-f]{6}$/i.test(e))return .6;const n=parseInt(e,16),i=[n>>16,n>>8&255,n&255];return(Math.max(...i)+Math.min(...i))/510},QR=(t,e)=>`hsl(${((t%360+360)%360).toFixed(1)}, 90%, ${(e*100).toFixed(1)}%)`,Qu=(t,e)=>[0,1,2,3,4,5,6,7,8].map(n=>{const i=n-n%3,r=n%3;return t[i]*e[r]+t[i+1]*e[r+3]+t[i+2]*e[r+6]}),JR=t=>{const[e,n,i,r,s,a,o,l,c]=t,f=s*c-a*l,h=a*o-r*c,d=r*l-s*o,p=e*f+n*h+i*d;return[f,i*l-n*c,n*a-i*s,h,e*c-i*o,i*r-e*a,d,n*o-e*l,e*s-n*r].map(m=>m/p)},Jx=(t,e,n)=>{const i=t[6]*e+t[7]*n+t[8];return[(t[0]*e+t[1]*n+t[2])/i,(t[3]*e+t[4]*n+t[5])/i]},Od=(t,e)=>({x0:0,y0:0,width:t,height:e,inverse:null,transform:"none",mist:null,far:Kx,reach:Math.hypot(t,e)/2}),$R=(t,e,n,i,r)=>{if(!t&&!e)return Od(n,i);const s=t*Math.PI/180,a=e*Math.PI/180,o=Math.max(n,i)*1.25,l=n/2,c=i/2,f=[Math.cos(a),0,0,Math.sin(s)*Math.sin(a),Math.cos(s),0,Math.sin(a)*Math.cos(s)/o,-Math.sin(s)/o,1],h=Qu(Qu([1,0,l,0,1,c,0,0,1],f),[1,0,-l,0,1,-c,0,0,1]),d=JR(h),p=Math.cos(s)*Math.cos(a),m=hi(Math.sqrt(p*r/5),1.15,Kx),x=Math.min(Math.sqrt(p*r/14),m-.35),g=(O,q)=>d[6]*O+d[7]*q+d[8]-1/m,u=[[0,0],[n,0],[n,i],[0,i]];let v=1/0,_=1/0,M=-1/0,D=-1/0;const P=(O,q)=>{const[z,X]=Jx(d,O,q);v=Math.min(v,z),_=Math.min(_,X),M=Math.max(M,z),D=Math.max(D,X)};if(u.forEach((O,q)=>{const z=u[(q+1)%4],X=g(O[0],O[1]),E=g(z[0],z[1]);if(X>=0&&P(O[0],O[1]),X>=0!=E>=0){const H=X/(X-E);P(O[0]+(z[0]-O[0])*H,O[1]+(z[1]-O[1])*H)}}),!(M>v&&D>_))return Od(n,i);v=Math.floor(v/16)*16,_=Math.floor(_/16)*16,M=Math.ceil(M/16)*16,D=Math.ceil(D/16)*16;const T=Qu(h,[1,0,v,0,1,_,0,0,1]),L=`matrix3d(${[T[0],T[3],0,T[6],T[1],T[4],0,T[7],0,0,1,0,T[2],T[5],0,T[8]].join(", ")})`,w=h[6],S=h[7],N=Math.hypot(w,S),F=N>1e-9?[l+w/N*((x-1)/N),c+S/N*((x-1)/N),l+w/N*((m-1)/N),c+S/N*((m-1)/N)]:null,I=Math.max(Math.hypot(v-l,_-c),Math.hypot(M-l,_-c),Math.hypot(M-l,D-c),Math.hypot(v-l,D-c));return{x0:v,y0:_,width:M-v,height:D-_,inverse:d,transform:L,mist:F,far:m,reach:I}},Hg=(t,e)=>{if(t==="hexagon"){const n=e/Og;return{stepX:n*1.5,stepY:e,radius:n}}if(t==="triangle"){const n=e*2/Og;return{stepX:n/2,stepY:e,side:n}}return{stepX:e,stepY:e}},ml=(t,e,n,i)=>{const{stepX:r,stepY:s}=e;if(t==="hexagon")return[n*r,i*s+(Math.abs(n)%2===1?s/2:0)];if(t==="triangle"){const a=((n+i)%2+2)%2===0;return[n*r,i*s+(a?s*(2/3):s/3)]}return t==="cross"||t==="dot"?[n*r,i*s]:[(n+.5)*r,(i+.5)*s]},Vg=(t,e,n,i,r,s,a,o,l)=>{if(e==="hexagon"){const c=n.radius-l;for(let f=0;f<6;f++){const h=Math.PI/3*f,d=a+c*Math.cos(h),p=o+c*Math.sin(h);f===0?t.moveTo(d,p):t.lineTo(d,p)}t.closePath()}else if(e==="triangle"){const c=((r+s)%2+2)%2===0,f=n.side/2-l*1.7,h=i-l*2.6,d=c?o-h*(2/3):o+h*(2/3),p=c?o+h/3:o-h/3;t.moveTo(a,d),t.lineTo(a+f,p),t.lineTo(a-f,p),t.closePath()}else if(e==="diamond"){const c=i/2-l;t.moveTo(a,o-c),t.lineTo(a+c,o),t.lineTo(a,o+c),t.lineTo(a-c,o),t.closePath()}else if(e==="circle")t.moveTo(a+i/2-l,o),t.arc(a,o,Math.max(.5,i/2-l),0,Math.PI*2);else if(e==="tile"){const c=i/2-Math.max(l,i*.06),f=Math.min(c,i*.22);t.roundRect(a-c,o-c,c*2,c*2,f)}else if(e==="cross"){const c=i*.16+l;t.moveTo(a-c,o),t.lineTo(a+c,o),t.moveTo(a,o-c),t.lineTo(a,o+c)}else if(e==="dot"){const c=i*.05+l;t.moveTo(a+c,o),t.arc(a,o,c,0,Math.PI*2)}else{const c=i/2-l;t.rect(a-c,o-c,c*2,c*2)}};function eC({shape:t="square",cellSize:e=40,lineWidth:n=1,direction:i="diagonal",speed:r=.5,lineColor:s="#2a2734",hoverColor:a="#ffffff",hoverFillColor:o,fillOpacity:l=.15,rainbow:c=!1,tiltX:f=0,tiltY:h=0,radius:d=1.5,trail:p=.6,glow:m=.35,twinkle:x=0,fade:g=1,clickCascade:u=!0,intro:v=!0,opacity:_=1,backgroundColor:M="transparent",paused:D=!1,dpr:P,className:T="",style:L}){const w=Pe.useRef(null),S=Pe.useRef(null),N=Pe.useRef(null),F=Pe.useRef(null);F.current={shape:jR.includes(t)?t:"square",cellSize:Math.max(8,e),lineWidth:Math.max(.25,n),direction:Ug[i]?i:"diagonal",speed:Math.max(0,r),lineColor:s,hoverColor:a,hoverFillColor:o??a,fillOpacity:hi(l,0,1),rainbow:c,tone:hi(KR(a),.45,.68),tiltX:hi(f,-70,70),tiltY:hi(h,-70,70),radius:Math.max(0,d),trail:Math.max(.05,p),glow:hi(m,0,1),twinkle:hi(x,0,1),clickCascade:u,intro:v,paused:D,dpr:P},Pe.useEffect(()=>{var B;const O=w.current,q=S.current;if(!O||!q)return;const z=q.getContext("2d");if(!z)return;const X=((B=window.matchMedia)==null?void 0:B.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,E={alive:!0,raf:0,last:0,time:0,visible:!0,width:1,height:1,ratio:1,view:Od(1,1),offsetX:0,offsetY:0,started:!1,startedAt:0,inside:!1,pointerX:0,pointerY:0,spotX:0,spotY:0,spotVX:0,spotVY:0,spotPower:0,lit:new Map,hues:new Map,cascades:[],cascadeHue:0},H=()=>{const pe=F.current,ae=Math.max(1,O.clientWidth),ge=Math.max(1,O.clientHeight),xe=$R(pe.tiltX,pe.tiltY,ae,ge,pe.cellSize);let Fe=pe.dpr??Math.min(window.devicePixelRatio||1,2);const ye=xe.width*xe.height*Fe*Fe;ye>Bg&&(Fe*=Math.sqrt(Bg/ye)),E.width=ae,E.height=ge,E.ratio=Fe,E.view=xe;const b=Math.max(1,Math.round(xe.width*Fe)),y=Math.max(1,Math.round(xe.height*Fe));(q.width!==b||q.height!==y)&&(q.width=b,q.height=y);const k=`${xe.width}px`,V=`${xe.height}px`;q.style.width!==k&&(q.style.width=k),q.style.height!==V&&(q.style.height=V),q.style.transform!==xe.transform&&(q.style.transform=xe.transform)},$=(pe,ae)=>{const{inverse:ge,far:xe}=E.view;return ge?ge[6]*pe+ge[7]*ae+ge[8]<1/xe?null:Jx(ge,pe,ae):[pe,ae]},C=(pe,ae)=>{const{stepX:ge,stepY:xe}=pe,{view:Fe}=E;return[Math.floor((E.offsetX+Fe.x0-ae)/ge)-1,Math.ceil((E.offsetX+Fe.x0+Fe.width+ae)/ge)+1,Math.floor((E.offsetY+Fe.y0-ae)/xe)-1,Math.ceil((E.offsetY+Fe.y0+Fe.height+ae)/xe)+1]},Se=(pe,ae,ge,xe)=>{const{stepX:Fe,stepY:ye}=ae,b=Math.round(ge/Fe),y=Math.round(xe/ye);let k=1/0,V=[b,y];for(let Y=b-2;Y<=b+2;Y++)for(let G=y-2;G<=y+2;G++){const[ve,he]=ml(pe.shape,ae,Y,G),_e=(ve-ge)**2+(he-xe)**2;_e<k&&(k=_e,V=[Y,G])}return V},Ie=(pe,ae,ge)=>{const xe=Math.exp(-ge/pe.trail);for(const[ve,he]of E.lit){const _e=he*xe;_e<.004?(E.lit.delete(ve),E.hues.delete(ve)):E.lit.set(ve,_e)}if(E.spotPower<.01)return;const Fe=E.spotX+E.offsetX,ye=E.spotY+E.offsetY,b=Math.max(pe.radius,.5)*pe.cellSize,[y,k]=Se(pe,ae,Fe,ye),V=Math.ceil(b/ae.stepX)+2,Y=Math.ceil(b/ae.stepY)+2,G=E.time*120;for(let ve=y-V;ve<=y+V;ve++)for(let he=k-Y;he<=k+Y;he++){const[_e,Ye]=ml(pe.shape,ae,ve,he),Z=Math.hypot(_e-Fe,Ye-ye);let fe=pe.radius>0?YR(b,b*.15,Z):0;if(ve===y&&he===k&&(fe=Math.max(fe,1)),fe*=E.spotPower,fe<=.004)continue;const Re=zg(ve,he);fe>(E.lit.get(Re)??0)&&(E.lit.set(Re,fe),E.hues.set(Re,G+(_e+Ye)/pe.cellSize*12))}},ee=(pe,ae,ge)=>{let xe=0;for(const Fe of E.cascades){const ye=Math.round(Math.hypot(ae-Fe.x,ge-Fe.y)/pe.cellSize),b=E.time-Fe.time-ye*.055;if(b<0)continue;const y=Math.exp(-((b/.085)**2))*Fe.power*Math.max(0,1-ye/Fe.reach);y>xe&&(xe=y,E.cascadeHue=Fe.hue+ye*16)}return xe},me=()=>{const pe=F.current,{view:ae,ratio:ge}=E,xe=Hg(pe.shape,pe.cellSize);z.setTransform(1,0,0,1,0,0),z.globalCompositeOperation="source-over",z.globalAlpha=1,z.clearRect(0,0,q.width,q.height),z.setTransform(ge,0,0,ge,-ae.x0*ge,-ae.y0*ge);const Fe=ae.x0,ye=ae.y0,b=ae.x0+ae.width,y=ae.y0+ae.height,k=pe.cellSize,[V,Y,G,ve]=C(xe,k),he=pe.shape==="cross"||pe.shape==="dot",_e=E.time-E.startedAt,Ye=pe.intro&&!X?_e*ae.reach*1.8:1/0,Z=E.width/2,fe=E.height/2,Re=Z+E.offsetX,Ue=fe+E.offsetY;if(z.lineWidth=pe.lineWidth,z.lineJoin="round",z.lineCap="round",z.strokeStyle=pe.lineColor,z.fillStyle=pe.lineColor,z.beginPath(),pe.shape==="square"){for(let ke=V;ke<=Y;ke++){const J=ke*xe.stepX-E.offsetX;z.moveTo(J,ye-k),z.lineTo(J,y+k)}for(let ke=G;ke<=ve;ke++){const J=ke*xe.stepY-E.offsetY;z.moveTo(Fe-k,J),z.lineTo(b+k,J)}}else for(let ke=V;ke<=Y;ke++)for(let J=G;J<=ve;J++){const[Te,U]=ml(pe.shape,xe,ke,J);Vg(z,pe.shape,xe,k,ke,J,Te-E.offsetX,U-E.offsetY,0)}if(pe.shape==="dot"?z.fill():z.stroke(),Ye!==1/0){const ke=z.createRadialGradient(Z,fe,0,Z,fe,Math.max(1,Ye));ke.addColorStop(0,"rgba(0, 0, 0, 1)"),ke.addColorStop(.82,"rgba(0, 0, 0, 1)"),ke.addColorStop(1,"rgba(0, 0, 0, 0)"),z.globalCompositeOperation="destination-in",z.fillStyle=ke,z.fillRect(Fe,ye,ae.width,ae.height),z.globalCompositeOperation="source-over"}const De=pe.glow>0;for(let ke=V;ke<=Y;ke++)for(let J=G;J<=ve;J++){const[Te,U]=ml(pe.shape,xe,ke,J),ne=zg(ke,J);let j=E.lit.get(ne)??0,te=E.hues.get(ne)??0;if(E.cascades.length){const Ee=ee(pe,Te,U);Ee>j&&(j=Ee,te=E.cascadeHue)}if(pe.twinkle>0&&!X){const Ee=qR(ke,J),Ce=Math.sin(E.time*(.35+Ee*.5)+Ee*40),Xe=pe.twinkle*.7*Math.max(0,Ce)**18;Xe>j&&(j=Xe,te=Ee*360)}if(Ye!==1/0){const Ee=Ye-Math.hypot(Te-Re,U-Ue);if(Ee<0)continue;const Ce=Math.exp(-((Ee/(k*1.4))**2))*.85;Ce>j&&(j=Ce,te=Math.atan2(U-Ue,Te-Re)*180/Math.PI+E.time*120)}if(j<=.01)continue;const de=pe.rainbow?QR(te,pe.tone):pe.hoverColor,ce=Te-E.offsetX,ie=U-E.offsetY;if(z.beginPath(),Vg(z,pe.shape,xe,k,ke,J,ce,ie,he?j*k*.08:pe.lineWidth*.5),he){z.globalAlpha=Math.min(1,j),De&&(z.shadowColor=de,z.shadowBlur=pe.glow*14*j),pe.shape==="dot"?(z.fillStyle=de,z.fill()):(z.strokeStyle=de,z.lineWidth=pe.lineWidth*(1+j*.6),z.stroke()),z.shadowBlur=0;continue}pe.fillOpacity>0&&(z.globalAlpha=Math.min(1,j)*pe.fillOpacity,z.fillStyle=pe.rainbow?de:pe.hoverFillColor,z.fill()),z.globalAlpha=Math.min(1,j)*.85,De&&(z.shadowColor=de,z.shadowBlur=pe.glow*16*j),z.strokeStyle=de,z.lineWidth=pe.lineWidth,z.stroke(),z.shadowBlur=0}if(z.globalAlpha=1,ae.mist){const[ke,J,Te,U]=ae.mist,ne=z.createLinearGradient(ke,J,Te,U);for(let j=0;j<=8;j++){const te=j/8;ne.addColorStop(te,`rgba(0, 0, 0, ${(1-Qx(te)).toFixed(3)})`)}z.globalCompositeOperation="destination-in",z.fillStyle=ne,z.fillRect(Fe,ye,ae.width,ae.height),z.globalCompositeOperation="source-over"}},we=pe=>{if(E.raf=0,!E.alive)return;const ae=F.current,ge=E.last?Math.min(.05,(pe-E.last)/1e3):1/60;if(E.last=pe,H(),E.started||(E.started=!0,E.startedAt=E.time),!ae.paused){if(E.time+=ge,!X){const[y,k]=Ug[ae.direction];E.offsetX-=y*ae.speed*60*ge,E.offsetY-=k*ae.speed*60*ge}const Fe=E.inside?1:0;E.spotPower+=(Fe-E.spotPower)*(1-Math.exp(-(Fe?10:5)*ge));const ye=220,b=2*Math.sqrt(ye)*.85;E.spotVX+=(ye*(E.pointerX-E.spotX)-b*E.spotVX)*ge,E.spotVY+=(ye*(E.pointerY-E.spotY)-b*E.spotVY)*ge,E.spotX+=E.spotVX*ge,E.spotY+=E.spotVY*ge,Ie(ae,Hg(ae.shape,ae.cellSize),ge),E.cascades=E.cascades.filter(y=>E.time-y.time<y.reach*.055+.4)}me(),!(ae.paused||(ae.speed===0||ae.direction==="none"||X?E.lit.size===0&&E.cascades.length===0&&ae.twinkle===0&&E.spotPower<.005&&E.time-E.startedAt>3:!1))&&E.visible?E.raf=requestAnimationFrame(we):E.last=0},re=()=>{!E.raf&&E.alive&&E.visible&&(E.raf=requestAnimationFrame(we))},ue=pe=>{const ae=O.getBoundingClientRect(),ge=pe.clientX-ae.left,xe=pe.clientY-ae.top;return ge<0||xe<0||ge>ae.width||xe>ae.height?null:$(ge,xe)},Ae=pe=>{const ae=ue(pe);ae&&!E.inside&&E.spotPower<.02&&(E.spotX=ae[0],E.spotY=ae[1],E.spotVX=0,E.spotVY=0),E.inside=ae!==null,ae&&(E.pointerX=ae[0],E.pointerY=ae[1],re())},Me=()=>{E.inside=!1},je=pe=>{const ae=F.current;if(!ae.clickCascade)return;const ge=ue(pe);ge&&(E.cascades.push({x:ge[0]+E.offsetX,y:ge[1]+E.offsetY,time:E.time,power:1,reach:Math.hypot(E.view.width,E.view.height)/ae.cellSize,hue:E.time*120}),E.cascades.length>6&&E.cascades.shift(),re())},ze=new ResizeObserver(()=>{H(),me(),re()});ze.observe(O);const $e=new IntersectionObserver(pe=>{E.visible=pe.some(ae=>ae.isIntersecting),E.visible&&re()});return $e.observe(O),window.addEventListener("pointermove",Ae,{passive:!0}),window.addEventListener("pointerdown",je,{passive:!0}),document.documentElement.addEventListener("pointerleave",Me),window.addEventListener("blur",Me),N.current={redraw:()=>{H(),me(),re()}},H(),re(),()=>{E.alive=!1,cancelAnimationFrame(E.raf),ze.disconnect(),$e.disconnect(),window.removeEventListener("pointermove",Ae),window.removeEventListener("pointerdown",je),document.documentElement.removeEventListener("pointerleave",Me),window.removeEventListener("blur",Me),N.current=null}},[]),Pe.useEffect(()=>{var O;(O=N.current)==null||O.redraw()});const I=ZR(hi(g,0,1));return A.jsx("div",{ref:w,className:`shape-grid ${T}`.trim(),style:{opacity:hi(_,0,1),backgroundColor:M,...I==="none"?null:{maskImage:I,WebkitMaskImage:I,maskComposite:"intersect",WebkitMaskComposite:"source-in"},...L},children:A.jsx("canvas",{ref:S,className:"shape-grid-canvas"})})}const Ju=12.2,$x=1.92,$u=$x*.5,gl=4096,vl=640,Gg=44;function tC(){const t=Pe.useRef(null);return Pe.useEffect(()=>{const e=t.current;if(!e)return;const n=e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!n){console.warn("PortfolioHero could not initialize because WebGL2 is unavailable.");return}let i=!1,r=0,s=!1;const a=new GR({canvas:e,context:n,antialias:!0,alpha:!0,powerPreference:"high-performance"});a.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),a.setClearColor(14672615,0);const o=new WR,l=new Gn(Gg,window.innerWidth/window.innerHeight,.1,100),c=[],f=[];function h(){const L=document.createElement("canvas");L.width=gl,L.height=vl;const w=document.createElement("canvas");w.width=gl,w.height=vl;const S=L.getContext("2d"),N=w.getContext("2d"),F="SHIVAM PANDEY",I='500 410px "Inter", "Helvetica Neue", Arial, sans-serif',O=1.16;function q(H,$){H.clearRect(0,0,gl,vl),H.save(),H.font=I,H.textBaseline="alphabetic",H.textAlign="left";const C=F.split(""),Se=-7,Ie=C.map(Me=>H.measureText(Me).width),ee=Ie.reduce((Me,je,ze)=>Me+je+(ze<Ie.length-1?Se:0),0),me=H.measureText(F),we=me.actualBoundingBoxAscent||348,re=me.actualBoundingBoxDescent||0,ue=vl*.5+(we+re)*.5-re;H.translate((gl-ee*O)*.5,ue),H.scale(O,1);let Ae=0;C.forEach((Me,je)=>{$?(H.strokeStyle="#181b22",H.lineWidth=6.5,H.lineJoin="round",H.lineCap="round",H.strokeText(Me,Ae,0)):(H.fillStyle="#181b22",H.fillText(Me,Ae,0)),Ae+=Ie[je]+Se}),H.restore()}q(S,!1),q(N,!0);const z=a.capabilities.getMaxAnisotropy(),X=new Ig(L),E=new Ig(w);return[X,E].forEach(H=>{H.anisotropy=z,H.minFilter=ur,H.magFilter=ri,H.needsUpdate=!0,f.push(H)}),{solidTex:X,outlineTex:E}}const d=`
      uniform float uTime;
      uniform float uFaceAngle;
      uniform float uWidth;
      uniform float uRadius;
      varying vec2 vUv;
      varying float vFaceCenterZ;
      void main() {
        vUv = uv;
        float uNorm = (position.x / uWidth) + 0.5;
        float yLocal = position.y;
        float speed = 0.29;
        float waveSpan = 0.44;
        float rawPhase = 6.28318530718 * (uTime * speed - uNorm * waveSpan);
        float phi = rawPhase - 0.16 * sin(4.0 * rawPhase);
        float alpha = phi + uFaceAngle;
        float s = sin(alpha);
        float c = cos(alpha);
        vec3 pos;
        pos.x = position.x;
        pos.y = uRadius * s + yLocal * c;
        pos.z = uRadius * c - yLocal * s;
        vFaceCenterZ = uRadius * c;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,p=`
      uniform sampler2D uMap;
      uniform float uPass;
      uniform float uRedZ;
      varying vec2 vUv;
      varying float vFaceCenterZ;
      void main() {
        if (!gl_FrontFacing) discard;
        if (uPass < 0.5 && vFaceCenterZ >= uRedZ) discard;
        if (uPass > 0.5 && vFaceCenterZ < uRedZ) discard;
        vec4 tex = texture2D(uMap, vUv);
        if (tex.a < 0.01) discard;
        gl_FragColor = tex;
      }
    `;function m(L,w,S){return new Xi({uniforms:{uMap:{value:L},uTime:{value:0},uFaceAngle:{value:w},uWidth:{value:Ju},uRadius:{value:$u},uPass:{value:S},uRedZ:{value:$u*.62}},vertexShader:d,fragmentShader:p,transparent:!0,depthTest:!1,depthWrite:!1,side:Vi})}const x=new sa(Ju,$x,260,16);f.push(x);const g=new sa(2.9,6.4),u=new Vh({color:15417642,transparent:!0,opacity:.82,depthTest:!1,depthWrite:!1});f.push(g,u);const v=new Xn(g,u);v.position.set(0,0,$u*.62),v.renderOrder=2,o.add(v);function _(){if(i||s)return;s=!0;const{solidTex:L,outlineTex:w}=h();[{texture:L,angle:0},{texture:w,angle:Math.PI*.5},{texture:L,angle:Math.PI},{texture:w,angle:Math.PI*1.5}].forEach(({texture:N,angle:F})=>{const I=m(N,F,0),O=new Xn(x,I);O.renderOrder=1,o.add(O);const q=m(N,F,1),z=new Xn(x,q);z.renderOrder=3,o.add(z),c.push(I,q),f.push(I,q)})}function M(){const L=window.innerWidth,w=window.innerHeight,S=L/w;a.setSize(L,w,!1),l.aspect=S,l.updateProjectionMatrix();const N=Math.tan(CE.degToRad(Gg*.5)),F=Ju/.82/(2*S*N),I=8.4/(2*N);l.position.set(0,0,Math.max(F,I))}window.addEventListener("resize",M),M();const D=new XR,P=document.fonts?document.fonts.ready:Promise.resolve();let T;return Promise.race([P,new Promise(L=>{T=window.setTimeout(L,1500)})]).then(()=>{if(i)return;_();const L=()=>{if(i)return;r=window.requestAnimationFrame(L);const w=D.getElapsedTime();c.forEach(S=>{S.uniforms.uTime.value=w}),a.render(o,l)};L()}),()=>{i=!0,window.cancelAnimationFrame(r),window.clearTimeout(T),window.removeEventListener("resize",M),f.forEach(L=>{var w;return(w=L.dispose)==null?void 0:w.call(L)}),a.dispose(),window.requestAnimationFrame(()=>{e.isConnected||a.forceContextLoss()})}},[]),A.jsxs("section",{className:"hero",id:"home","aria-label":"Portfolio introduction",children:[A.jsx(eC,{className:"hero__shape-grid",shape:"square",direction:"diagonal",lineColor:"rgba(24, 27, 34, 0.22)",hoverColor:"#eb412a",hoverFillColor:"#eb412a",fillOpacity:.12,cellSize:42,speed:.22,radius:2.1,trail:.7,glow:.28,fade:.72,clickCascade:!0,intro:!0}),A.jsx("canvas",{ref:t,className:"hero__canvas"}),A.jsxs("div",{className:"hero__overlay",children:[A.jsx("div",{className:"hero__mark","aria-hidden":"true",children:A.jsxs("svg",{viewBox:"0 0 64 64",fill:"none",children:[A.jsx("path",{d:"M32 4C41 4 56 17 56 32C56 47 41 60 32 60C23 60 8 47 8 32C8 17 23 4 32 4Z",stroke:"currentColor",strokeWidth:"3.6",strokeLinejoin:"round"}),A.jsx("circle",{cx:"32",cy:"32",r:"14",stroke:"currentColor",strokeWidth:"3.4"}),A.jsx("line",{x1:"32",y1:"6",x2:"32",y2:"58",stroke:"currentColor",strokeWidth:"3.2"}),A.jsx("circle",{cx:"32",cy:"32",r:"4.5",fill:"currentColor"})]})}),A.jsx("div",{className:"hero__footer-left",children:"SHIVAM KUMAR PANDEY"}),A.jsx("div",{className:"hero__footer-right",children:"FULL-STACK DEVELOPER"}),[35.5,64.5,95.5].map(e=>A.jsx("span",{className:"hero__cross",style:{left:`${e}%`,top:"8.5%"}},`top-${e}`)),[35.5,64.5,95.5].map(e=>A.jsx("span",{className:"hero__cross",style:{left:`${e}%`,top:"87%"}},`bottom-${e}`)),A.jsxs("a",{className:"hero__scroll",href:"#about",children:["SCROLL TO EXPLORE ",A.jsx("span",{children:"↓"})]})]})]})}const Wg=[0,90,180,270],Xg=Math.PI/2,Ai=(t,e,n,i,r)=>{const a=r/2;for(let o=0;o<2;o++)t.v+=(n*(e-t.x)-i*t.v)*a,t.x+=t.v*a},nC=t=>(t&&"current"in t?t.current:t)||null,iC=({targetSelector:t=".cursor-target",cursorColor:e="#ffffff",cursorColorOnTarget:n,spinDuration:i=2,hoverDuration:r=.2,parallaxOn:s=!0,hideDefaultCursor:a=!0,size:o=36,cornerSize:l=12,thickness:c=3,padding:f=6,matchRadius:h=!0,dotSize:d=4,blendMode:p="difference",showLabel:m=!0,clickEffect:x=!0,container:g})=>{const[u,v]=Pe.useState(null),_=Pe.useRef(null),M=Pe.useRef([]),D=Pe.useRef(null),P=Pe.useRef(null),T=Pe.useRef(null),L={targetSelector:t,cursorColor:e,cursorColorOnTarget:n,spinDuration:i,hoverDuration:Math.max(.05,r),parallaxOn:s,hideDefaultCursor:a,size:Math.max(4,o),cornerSize:Math.max(2,l),thickness:Math.max(.5,c),padding:f,matchRadius:h,dotSize:Math.max(0,d),showLabel:m,clickEffect:x,container:g},w=Pe.useRef(L);return w.current=L,Pe.useEffect(()=>{const S=window.matchMedia("(hover: hover) and (pointer: fine)"),N=()=>v(S.matches?document.body:null);return N(),S.addEventListener("change",N),()=>S.removeEventListener("change",N)},[]),Pe.useEffect(()=>{const S=_.current;if(!u||!S)return;const N=window.matchMedia("(prefers-reduced-motion: reduce)").matches,F=document.createElement("style");document.head.appendChild(F);const I={x:0,y:0,inside:!1,seen:!1,pressed:!1},O={x:0,v:0},q={x:0,v:0},z={x:0,v:0},X={x:0,v:0},E={x:0,v:0},H={x:0,v:0},$={x:0,v:0},C={x:0,v:0},Se={x:0,v:0};let Ie=null,ee=0,me=0,we=0,re=0,ue=0,Ae="",Me="",je=null;const ze=()=>nC(w.current.container),$e=()=>{const Y=w.current,G=ze();G!==je&&(je==null||je.removeAttribute("data-target-cursor-scope"),G==null||G.setAttribute("data-target-cursor-scope",""),je=G);const ve=G?"[data-target-cursor-scope]":"html",he=Y.hideDefaultCursor&&I.inside?`${ve}, ${ve} * { cursor: none !important; }`:"";F.textContent!==he&&(F.textContent=he)},B=(Y,G,ve)=>{var fe;const he=w.current,_e=ve||document.elementFromPoint(Y,G),Ye=((fe=_e==null?void 0:_e.closest)==null?void 0:fe.call(_e,he.targetSelector))||null,Z=ze();return Ye&&Z&&!Z.contains(Ye)?null:Ye},pe=Y=>{if(Y!==Ie&&(Ie=Y,Ie)){const G=H.x;me=Math.round(G/Xg),ee=parseFloat(getComputedStyle(Ie).borderTopLeftRadius)||0,we=0}},ae=Y=>{re=0;const G=w.current,ve=ue?Math.min(.05,(Y-ue)/1e3):1/60;ue=Y,Ie&&!Ie.isConnected&&pe(null);const he=Ie?Ie.getBoundingClientRect():null,_e=!!he&&I.inside,Ye=4.6/G.hoverDuration,Z=Ye*Ye,fe=2*.62*Ye;Ai(Se,I.inside?1:0,260,32,ve),Ai($,_e?1:0,Z,2*Ye,ve),Ai(C,I.pressed&&G.clickEffect?1:0,900,40,ve);let Re=I.x,Ue=I.y,De=G.size/2,ke=G.size/2,J=Math.min(2,G.cornerSize/4);if(_e){const mt=he.left+he.width/2,Ct=he.top+he.height/2,qt=G.parallaxOn?.08:0;Re=mt+(I.x-mt)*qt,Ue=Ct+(I.y-Ct)*qt;const Un=Math.abs(me)%2===1,On=he.width/2+G.padding,En=he.height/2+G.padding;De=Un?En:On,ke=Un?On:En,J=G.matchRadius?Math.min(ee+Math.max(0,G.padding),G.cornerSize):0}!I.inside&&Se.x<.01&&(I.seen=!1),I.seen||(O.x=Re,q.x=Ue,z.x=De,X.x=ke,I.seen=I.inside);const Te=_e?Z:2200,U=_e?fe:2*Math.sqrt(2200);if(Ai(O,Re,Te,U,ve),Ai(q,Ue,Te,U,ve),Ai(z,De,Z,fe,ve),Ai(X,ke,Z,fe,ve),Ai(E,J,Z,2*Ye,ve),_e)Ai(H,me*Xg,Z,fe,ve);else{const mt=G.spinDuration>0&&!N?Math.PI*2/G.spinDuration:0;we+=(mt-we)*(1-Math.exp(-ve*3)),H.v=we,H.x+=we*ve}const ne=1-C.x*.14,j=Math.cos(H.x),te=Math.sin(H.x),de=Math.max(0,z.x)*ne,ce=Math.max(0,X.x)*ne,ie=[[-de,-ce],[de,-ce],[de,ce],[-de,ce]],Ee=Math.max(0,Math.min(E.x,G.cornerSize)),Ce=H.x*180/Math.PI;let Xe=1/0,at=1/0;M.current.forEach((mt,Ct)=>{if(!mt)return;const[qt,Un]=ie[Ct],On=O.x+qt*j-Un*te,En=q.x+qt*te+Un*j;Xe=Math.min(Xe,On),at=Math.min(at,En),mt.style.transform=`translate3d(${On.toFixed(2)}px, ${En.toFixed(2)}px, 0) rotate(${(Wg[Ct]+Ce).toFixed(2)}deg)`,mt.style.width=`${G.cornerSize}px`,mt.style.height=`${G.cornerSize}px`,mt.style.borderWidth=`${G.thickness}px 0 0 ${G.thickness}px`,mt.style.borderTopLeftRadius=`${Ee.toFixed(2)}px`});const ft=D.current;if(ft){const mt=1-C.x*.35;ft.style.transform=`translate3d(${I.x}px, ${I.y}px, 0) translate(-50%, -50%) scale(${mt.toFixed(3)})`,ft.style.width=`${G.dotSize}px`,ft.style.height=`${G.dotSize}px`}const He=P.current;if(He){const mt=G.showLabel&&Ie&&Ie.getAttribute("data-cursor-label")||"";mt&&mt!==Ae&&(He.textContent=mt),mt&&(Ae=mt);const Ct=mt?Math.max(0,Math.min(1,$.x)):0;He.style.transform=`translate3d(${Xe.toFixed(2)}px, ${(at-8).toFixed(2)}px, 0) translateY(-100%) translateY(${((1-Ct)*4).toFixed(2)}px)`,He.style.opacity=Ct.toFixed(3)}const Ve=G.cursorColorOnTarget?Math.round(Math.max(0,Math.min(1,$.x))*100):0,tt=Ve?`color-mix(in oklab, ${G.cursorColorOnTarget} ${Ve}%, ${G.cursorColor})`:G.cursorColor;tt!==Me&&(S.style.setProperty("--target-cursor-color",tt),Me=tt),S.style.opacity=Math.max(0,Math.min(1,Se.x)).toFixed(3);const Ut=!I.inside&&Se.x<.002&&Math.abs(Se.v)<.002&&Math.abs($.x)<.002&&Math.abs(C.x)<.002,Fn=I.inside&&!_e&&we>1e-4,_i=Math.abs(O.v)+Math.abs(q.v)+Math.abs(z.v)+Math.abs(X.v)+Math.abs(H.v)>.01||Math.abs(Re-O.x)+Math.abs(Ue-q.x)>.05||Math.abs($.v)+Math.abs(C.v)+Math.abs(Se.v)>.001;!Ut&&(Fn||_i||_e)?re=requestAnimationFrame(ae):ue=0},ge=()=>{re||(re=requestAnimationFrame(ae))};T.current=()=>{$e(),ge()};const xe=(Y,G,ve)=>{const he=ze();if(!he||ve&&he.contains(ve))return!0;const _e=he.getBoundingClientRect();return Y>=_e.left&&Y<=_e.right&&G>=_e.top&&G<=_e.bottom},Fe=Y=>{if(Y.pointerType&&Y.pointerType!=="mouse")return;I.x=Y.clientX,I.y=Y.clientY;const G=xe(I.x,I.y,Y.target);G!==I.inside&&(I.inside=G,$e()),pe(G?B(I.x,I.y,Y.target):null),ge()},ye=Y=>{Y.pointerType&&Y.pointerType!=="mouse"||(I.pressed=!0,ge())},b=()=>{I.pressed=!1,ge()},y=()=>{I.inside=!1,I.pressed=!1,pe(null),$e(),ge()},k=()=>{I.inside&&(pe(B(I.x,I.y)),ge())},V=window.setInterval(()=>{if(!I.inside)return;const Y=B(I.x,I.y);Y!==Ie&&(pe(Y),ge())},100);return window.addEventListener("pointermove",Fe,{passive:!0}),window.addEventListener("pointerdown",ye,{passive:!0}),window.addEventListener("pointerup",b,{passive:!0}),window.addEventListener("scroll",k,{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",y),window.addEventListener("blur",y),()=>{cancelAnimationFrame(re),window.clearInterval(V),T.current=null,window.removeEventListener("pointermove",Fe),window.removeEventListener("pointerdown",ye),window.removeEventListener("pointerup",b),window.removeEventListener("scroll",k,{capture:!0}),document.documentElement.removeEventListener("pointerleave",y),window.removeEventListener("blur",y),je==null||je.removeAttribute("data-target-cursor-scope"),F.remove()}},[u]),Pe.useEffect(()=>{var S;(S=T.current)==null||S.call(T)}),u?dx.createPortal(A.jsxs("div",{ref:_,className:"target-cursor",style:{mixBlendMode:p,opacity:0},"aria-hidden":"true",children:[Wg.map((S,N)=>A.jsx("span",{ref:F=>{M.current[N]=F},className:"target-cursor__corner"},S)),A.jsx("span",{ref:D,className:"target-cursor__dot"}),A.jsx("span",{ref:P,className:"target-cursor__label"})]}),u):null},kd=8,rC=1.8,jg={up:[0,1],down:[0,-1],left:[-1,0],right:[1,0]},sC=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,aC=`
float hash(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float smin(float a, float b, float k) {
  float r = exp2(-a / k) + exp2(-b / k);
  return -k * log2(r);
}

float sinlerp(float a, float b, float w) {
  return mix(a, b, (sin(w * 3.14159265 - 3.14159265 / 2.0) + 1.0) / 2.0);
}

float vn(vec2 p, float s, float seed) {
  vec2 cellp = floor(p / s);
  vec2 relp = mod(p, s);
  float g1 = hash(vec3(cellp, seed));
  float g2 = hash(vec3(cellp.x + 1.0, cellp.y, seed));
  float g3 = hash(vec3(cellp.x + 1.0, cellp.y + 1.0, seed));
  float g4 = hash(vec3(cellp.x, cellp.y + 1.0, seed));
  float bx = sinlerp(g1, g2, relp.x / s);
  float tx = sinlerp(g4, g3, relp.x / s);
  return sinlerp(bx, tx, relp.y / s);
}

float dbn(vec2 p, float s, float seed) {
  float o = s / 2.0;
  float n0 = vn(p, s, seed);
  float n1 = vn(p + vec2(o, o), s, seed + 0.1);
  float n2 = vn(p + vec2(-o, o), s, seed + 0.2);
  float n3 = vn(p + vec2(o, -o), s, seed + 0.3);
  float n4 = vn(p + vec2(-o, -o), s, seed + 0.4);
  return (2.0 * n0 + 1.5 * n1 + 1.25 * n2 + 1.125 * n3 + n4) / 7.0;
}
`,oC=`#version 300 es
precision highp float;
precision highp int;
uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uFlow;
uniform float uSpeed;
uniform float uScale;
uniform float uTurbulence;
uniform float uFluidity;
uniform float uRimWidth;
uniform float uSharpness;
uniform float uShimmer;
uniform float uGlow;
uniform float uLine;
uniform float uMaxHalf;
uniform vec3 uColors[${kd}];
uniform int uColorCount;
uniform vec4 uMagnet;
uniform vec4 uSwirl;
uniform float uReveal;
uniform float uLight;
uniform float uOpaque;
uniform vec3 uBackground;
uniform float uOpacity;
out vec4 outColor;
${aC}

vec3 palette(float h) {
  float x = clamp(h, 0.0, 1.0) * float(uColorCount - 1);
  int i = int(floor(x));
  int j = min(i + 1, uColorCount - 1);
  return mix(uColors[i], uColors[j], smoothstep(0.0, 1.0, x - float(i)));
}

void main() {
  float ref = 700.0 / max(uScale, 0.05);
  vec2 frag = gl_FragCoord.xy;
  vec2 toMagnet = (frag - uMagnet.xy) / uResolution.y;
  float pull = uMagnet.z * exp(-dot(toMagnet, toMagnet) / (uMagnet.w * uMagnet.w));
  if (pull > 0.001) {
    float angle = pull * 0.55;
    float c = cos(angle);
    float s = sin(angle);
    frag = uMagnet.xy + mat2(c, s, -s, c) * (frag - uMagnet.xy);
  }
  if (uSwirl.w > 0.0) {
    vec2 d = frag - uSwirl.xy;
    float reach = uSwirl.z;
    float angle = uSwirl.w * exp(-dot(d, d) / (reach * reach));
    float c = cos(angle);
    float s = sin(angle);
    frag = uSwirl.xy + mat2(c, s, -s, c) * d;
  }
  vec2 p = frag / uResolution.y * ref;

  float spd = 200.0 * uSpeed;
  float t = uTime;
  vec2 dir = uFlow;
  vec2 perp = vec2(-dir.y, dir.x);
  float distort1 = vn(p + perp * (t * spd), 60.0, 10.0) * 50.0 * uTurbulence;
  float distort2 = vn(p - perp * (t * spd), 120.0, 15.0) * 100.0 * uTurbulence;
  float peaks = dbn(p + distort1 + dir * (t * spd * 0.5), 40.0, 1.0);
  float peaks2 = dbn(p + distort2 - dir * (t * spd * 0.5), 40.0, 0.0);
  float field = smin(peaks, peaks2, max(uFluidity, 0.001));

  float slope = length(vec2(dFdx(field), dFdy(field)));
  float gap = abs(field - 0.4);
  float pixels = gap / max(slope, 1e-6);
  float halfBand = max(uRimWidth, 0.001) * 0.5;
  float across = max(gap / halfBand, pixels / uMaxHalf);
  float band = 5.0 * uRimWidth * (1.0 - across);
  float reveal = smoothstep(0.2, 0.85, pull);
  float shimmer = vn(p + dir * (t * spd * 0.5), 60.0, 12.0) * uShimmer * (1.0 - reveal * 0.75);
  float lit = clamp(band - shimmer, 0.0, 1.0);
  float glow = pow(lit, uSharpness) * uGlow * (1.0 + reveal * 0.25);
  float core = uLine > 0.0 ? smoothstep(uLine + 0.75, uLine - 0.75, pixels) * max(smoothstep(0.08, 0.6, glow), reveal) : 0.0;
  float shine = clamp(glow, 0.0, 1.0);
  float energy = max(shine * shine, core * 0.85) * uReveal;

  float h = clamp(0.5 + (peaks - peaks2) * 0.8, 0.0, 1.0);
  vec3 tint = palette(h);

  if (uLight > 0.5) {
    float chroma = max(tint.r, max(tint.g, tint.b)) - min(tint.r, min(tint.g, tint.b));
    vec3 ink = mix(vec3(0.07, 0.07, 0.08), tint * 0.55, clamp(chroma * 1.6, 0.0, 1.0));
    float cover = energy * uOpacity;
    outColor = uOpaque > 0.5 ? vec4(mix(uBackground, ink, cover), 1.0) : vec4(ink * cover, cover);
    return;
  }

  vec3 light = tint * energy * uOpacity;
  outColor = uOpaque > 0.5 ? vec4(uBackground + light, 1.0) : vec4(light, max(light.r, max(light.g, light.b)));
}`,Yg=(t,e,n)=>Math.min(n,Math.max(e,t)),qg=(t,e,n)=>{const i=t.createShader(e);return i?(t.shaderSource(i,n),t.compileShader(i),t.getShaderParameter(i,t.COMPILE_STATUS)?i:(t.deleteShader(i),null)):null},lC=t=>{const e=qg(t,t.VERTEX_SHADER,sC),n=qg(t,t.FRAGMENT_SHADER,oC),i=t.createProgram();if(!e||!n||!i)return null;if(t.attachShader(i,e),t.attachShader(i,n),t.bindAttribLocation(i,0,"aPosition"),t.linkProgram(i),t.deleteShader(e),t.deleteShader(n),!t.getProgramParameter(i,t.LINK_STATUS))return t.deleteProgram(i),null;const r={},s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let a=0;a<s;a++){const o=t.getActiveUniform(i,a);o&&(r[o.name.replace("[0]","")]=t.getUniformLocation(i,o.name))}return{program:i,uniforms:r}},Da=({colors:t=["#ffffff","#ffffff","#ffffff"],speed:e=.5,scale:n=1.6,turbulence:i=1,fluidity:r=.1,rimWidth:s=.2,sharpness:a=2.5,shimmer:o=1.5,glow:l=2,lineWidth:c=1,flowDirection:f="down",opacity:h=1,mouseInteraction:d=!0,mouseStrength:p=1,mouseRadius:m=.35,mouseDampening:x=.15,clickSwirl:g=!0,intro:u=!0,lightMode:v=!1,transparent:_=!0,backgroundColor:M,paused:D=!1,dpr:P,mixBlendMode:T,className:L="",style:w,...S})=>{const N=Pe.useRef(null),F=Pe.useRef(null),I=Pe.useRef(null),O={colors:Array.isArray(t)&&t.length?t.slice(0,kd):["#ffffff"],speed:e,scale:Math.max(.05,n),turbulence:i,fluidity:Math.max(.001,r),rimWidth:Math.max(.001,s),sharpness:Math.max(.1,a),shimmer:Math.max(0,o),glow:Math.max(0,l),lineWidth:Math.max(0,c),flow:jg[f]??jg.down,opacity:Yg(h,0,1),mouseInteraction:d,mouseStrength:Math.max(0,p),mouseRadius:Math.max(.01,m),mouseDampening:Math.max(0,x),clickSwirl:g,intro:u,lightMode:v,transparent:_,backgroundColor:M,paused:D,dpr:P},q=Pe.useRef(O);return q.current=O,Pe.useEffect(()=>{var _e,Ye;const z=N.current,X=F.current,E=X==null?void 0:X.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!z||!X||!E)return;const H=lC(E);if(!H){(_e=E.getExtension("WEBGL_lose_context"))==null||_e.loseContext();return}const $=H.uniforms,C=E.createBuffer(),Se=E.createVertexArray();E.bindVertexArray(Se),E.bindBuffer(E.ARRAY_BUFFER,C),E.bufferData(E.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),E.STATIC_DRAW),E.enableVertexAttribArray(0),E.vertexAttribPointer(0,2,E.FLOAT,!1,0,0);const Ie=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),ee=new Map,me=(Z,fe)=>{if(!Z)return fe;const Re=String(Z);if(ee.has(Re))return ee.get(Re);let Ue=fe;if(Ie){Ie.clearRect(0,0,1,1),Ie.fillStyle="#000000",Ie.fillStyle=Re,Ie.fillRect(0,0,1,1);const[De,ke,J]=Ie.getImageData(0,0,1,1).data;Ue=[De/255,ke/255,J/255]}return ee.set(Re,Ue),Ue},we=new Float32Array(kd*3),re=((Ye=window.matchMedia)==null?void 0:Ye.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,ue={x:0,y:0,inside:!1},Ae={x:0,y:0,active:0},Me={x:0,y:0,age:10};let je=0,ze=q.current.intro&&!re?0:1,$e=0,B=0,pe=!0;const ae=()=>{const Z=q.current,fe=X.width/Math.max(1,z.clientWidth);Z.colors.forEach((ke,J)=>we.set(me(ke,[1,1,1]),J*3));const Re=Math.min(1,ze);E.viewport(0,0,X.width,X.height),E.useProgram(H.program),E.bindVertexArray(Se),E.uniform2f($.uResolution,X.width,X.height),E.uniform1f($.uTime,je),E.uniform2f($.uFlow,Z.flow[0],Z.flow[1]),E.uniform1f($.uSpeed,Z.speed),E.uniform1f($.uScale,Z.scale),E.uniform1f($.uTurbulence,Z.turbulence),E.uniform1f($.uFluidity,Z.fluidity),E.uniform1f($.uRimWidth,Z.rimWidth),E.uniform1f($.uSharpness,Z.sharpness),E.uniform1f($.uShimmer,Z.shimmer),E.uniform1f($.uGlow,Z.glow),E.uniform1f($.uLine,Z.lineWidth*fe*.5),E.uniform1f($.uMaxHalf,28*fe),E.uniform3fv($.uColors,we),E.uniform1i($.uColorCount,Z.colors.length),E.uniform4f($.uMagnet,Ae.x,Ae.y,Ae.active*Z.mouseStrength,Z.mouseRadius);const Ue=Me.age,De=1.9*Math.min(1,Ue/.23)*Math.exp(-Math.max(0,Ue-.23)*1.1);E.uniform4f($.uSwirl,Me.x,Me.y,X.height*.22*(1+Ue*.5),Ue<6?De:0),E.uniform1f($.uReveal,Re*Re*(3-2*Re)),E.uniform1f($.uLight,Z.lightMode?1:0),E.uniform1f($.uOpaque,Z.transparent?0:1),E.uniform3fv($.uBackground,me(Z.backgroundColor,Z.lightMode?[1,1,1]:[.0706,.0588,.0902])),E.uniform1f($.uOpacity,Z.opacity),E.drawArrays(E.TRIANGLES,0,3)},ge=Z=>{if($e=0,!pe||document.hidden)return;const fe=q.current,Re=B?Yg((Z-B)/1e3,5e-4,.05):1/60;B=Z;const Ue=fe.paused||re?0:1;je+=Re*Ue,Me.age+=Re,fe.intro&&!re&&ze<1?ze=Math.min(1,ze+Re/rC):(!fe.intro||re)&&(ze=1);const De=fe.mouseInteraction&&ue.inside,ke=fe.mouseDampening>0?1-Math.exp(-Re/fe.mouseDampening):1;De&&(Ae.x+=(ue.x-Ae.x)*ke,Ae.y+=(ue.y-Ae.y)*ke);const J=De?1:0;Ae.active+=(J-Ae.active)*(1-Math.exp(-Re/.3)),Math.abs(J-Ae.active)<.001&&(Ae.active=J),ae(),Ue>0||Ae.active!==J||ze<1||Me.age<6?$e=requestAnimationFrame(ge):B=0},xe=()=>{!$e&&pe&&!document.hidden&&($e=requestAnimationFrame(ge))},Fe=()=>{const Z=q.current,fe=Math.max(1,z.clientWidth),Re=Math.max(1,z.clientHeight),Ue=Math.min(Z.dpr||window.devicePixelRatio||1,2);X.width=Math.max(1,Math.round(fe*Ue)),X.height=Math.max(1,Math.round(Re*Ue)),ae(),xe()},ye=Z=>{const fe=z.getBoundingClientRect(),Re=Z.clientX-fe.left,Ue=Z.clientY-fe.top,De=X.width/Math.max(1,fe.width);ue.inside=Re>=0&&Ue>=0&&Re<=fe.width&&Ue<=fe.height,ue.x=Re*De,ue.y=(fe.height-Ue)*De},b=Z=>{const fe=ue.inside;ye(Z),ue.inside&&!fe&&Ae.active<.05&&(Ae.x=ue.x,Ae.y=ue.y),xe()},y=Z=>{b(Z),!(!ue.inside||!q.current.clickSwirl||re)&&(Me.x=ue.x,Me.y=ue.y,Me.age=0,xe())},k=Z=>{Z.pointerType!=="mouse"&&(ue.inside=!1)},V=()=>{ue.inside=!1},Y=()=>{B=0,xe()},G=new ResizeObserver(Fe);G.observe(z);const ve=new IntersectionObserver(Z=>{pe=Z.some(fe=>fe.isIntersecting),pe&&(B=0,xe())});ve.observe(z),window.addEventListener("pointermove",b,{passive:!0}),window.addEventListener("pointerdown",y,{passive:!0}),window.addEventListener("pointerup",k,{passive:!0}),window.addEventListener("pointercancel",k,{passive:!0}),document.documentElement.addEventListener("pointerleave",V),document.addEventListener("visibilitychange",Y),Fe();let he=q.current.dpr;return I.current=()=>{const Z=q.current;if(Z.dpr!==he){he=Z.dpr,Fe();return}$e||ae(),xe()},()=>{cancelAnimationFrame($e),I.current=null,G.disconnect(),ve.disconnect(),window.removeEventListener("pointermove",b),window.removeEventListener("pointerdown",y),window.removeEventListener("pointerup",k),window.removeEventListener("pointercancel",k),document.documentElement.removeEventListener("pointerleave",V),document.removeEventListener("visibilitychange",Y),E.deleteProgram(H.program),E.deleteBuffer(C),E.deleteVertexArray(Se),window.requestAnimationFrame(()=>{var Z;X.isConnected||(Z=E.getExtension("WEBGL_lose_context"))==null||Z.loseContext()})}},[]),Pe.useEffect(()=>{var z;(z=I.current)==null||z.call(I)}),A.jsx("div",{ref:N,className:`flux-lines-container${L?` ${L}`:""}`,style:T?{...w,mixBlendMode:T}:w,...S,children:A.jsx("canvas",{ref:F,className:"flux-lines-canvas","aria-hidden":"true"})})},cC={dark:{"--pc-frame":"rgba(38, 35, 46, 0.66)","--pc-frame-edge":"rgba(255, 255, 255, 0.08)","--pc-frame-highlight":"rgba(255, 255, 255, 0.07)","--pc-frame-shadow":"0 22px 44px -20px rgba(0, 0, 0, 0.8), 0 6px 16px -8px rgba(0, 0, 0, 0.5)","--pc-tile":"linear-gradient(180deg, #3a3644 0%, #27242f 100%)","--pc-tile-edge":"rgba(255, 255, 255, 0.07)","--pc-tile-highlight":"rgba(255, 255, 255, 0.12)","--pc-tile-shadow":"0 4px 10px -4px rgba(0, 0, 0, 0.7)","--pc-ink":"#f4f4f5","--pc-muted":"rgba(244, 244, 245, 0.6)","--pc-hover":"brightness(1.12)","--pc-press":"brightness(0.8)","--pc-shade":"rgba(0, 0, 0, 0.4)"},light:{"--pc-frame":"rgba(240, 240, 243, 0.8)","--pc-frame-edge":"rgba(24, 24, 27, 0.07)","--pc-frame-highlight":"rgba(255, 255, 255, 0.95)","--pc-frame-shadow":"0 22px 44px -22px rgba(24, 24, 27, 0.3), 0 6px 16px -10px rgba(24, 24, 27, 0.16)","--pc-tile":"linear-gradient(180deg, #ffffff 0%, #f6f6f8 100%)","--pc-tile-edge":"rgba(24, 24, 27, 0.08)","--pc-tile-highlight":"rgba(255, 255, 255, 1)","--pc-tile-shadow":"0 4px 10px -5px rgba(24, 24, 27, 0.25)","--pc-ink":"#27272a","--pc-muted":"rgba(39, 39, 42, 0.6)","--pc-hover":"brightness(0.97)","--pc-press":"brightness(0.92)","--pc-shade":"rgba(24, 24, 27, 0.14)"}},uC={dark:{"--pc-blend":"color-dodge","--pc-holo-filter":"hue-rotate(0deg)","--pc-sheen":"rgba(255, 255, 255, 0.16)"},light:{"--pc-blend":"multiply","--pc-holo-filter":"invert(1) hue-rotate(180deg)","--pc-sheen":"rgba(255, 255, 255, 0)"}},fC=`url("data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='500' height='500'><filter id='g' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0.55 0 0 0 -0.24 0.55 0 0 0 -0.24 0.55 0 0 0 -0.24 0 0 0 0 1'/></filter><rect width='100%' height='100%' filter='url(#g)'/></svg>")}")`,xl=(t,e,n)=>Math.min(n,Math.max(e,t)),dC=t=>{const e=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(t).trim());if(!e)return null;const n=e[1].length===3?e[1].replace(/./g,a=>a+a):e[1],[i,r,s]=[0,2,4].map(a=>parseInt(n.slice(a,a+2),16)/255);return .2126*i+.7152*r+.0722*s<.5},hC=({avatarUrl:t="",iconUrl:e,miniAvatarUrl:n,name:i="Javi A. Torres",title:r="Software Engineer",handle:s="javicodes",status:a="Online",statusColor:o="#22c55e",contactText:l="Contact",showUserInfo:c=!0,onContactClick:f,theme:h="dark",backdropColor:d,radius:p=16,holo:m=.8,glare:x=.5,enableTilt:g=!0,tiltStrength:u=12,parallax:v=8,enableMobileTilt:_=!1,mobileTiltSensitivity:M=5,intro:D=!0,className:P=""})=>{const T=Pe.useRef(null),L=Pe.useRef(null),w={enableTilt:g,tiltStrength:u,parallax:v,mobileTiltSensitivity:M,intro:D},S=Pe.useRef(w);S.current=w,Pe.useEffect(()=>{const O=T.current;if(!O)return;const q=window.matchMedia("(prefers-reduced-motion: reduce)").matches,z={width:O.offsetWidth,height:O.offsetHeight},X={p:0,v:0,target:0},E={p:0,v:0,target:0},H={p:0,target:0};let $=0,C=0,Se=0,Ie=null;const ee=()=>{const{enableTilt:ae,tiltStrength:ge,parallax:xe}=S.current,Fe=ae&&!q?ge:0,ye=Math.min(1,Math.hypot(X.p,E.p)),b=O.style;b.setProperty("--pc-light-x",`${((X.p+1)*.5*z.width).toFixed(1)}px`),b.setProperty("--pc-light-y",`${((E.p+1)*.5*z.height).toFixed(1)}px`),b.setProperty("--pc-pointer-x",`${((X.p+1)*50).toFixed(2)}%`),b.setProperty("--pc-pointer-y",`${((E.p+1)*50).toFixed(2)}%`),b.setProperty("--pc-band-x",`${(50+X.p*15).toFixed(2)}%`),b.setProperty("--pc-band-y",`${(50+E.p*15).toFixed(2)}%`),b.setProperty("--pc-rotate-x",`${(E.p*Fe).toFixed(3)}deg`),b.setProperty("--pc-rotate-y",`${(-X.p*Fe).toFixed(3)}deg`),b.setProperty("--pc-shift-x",`${(X.p*(q?0:xe)).toFixed(2)}px`),b.setProperty("--pc-shift-y",`${(E.p*(q?0:xe)).toFixed(2)}px`),b.setProperty("--pc-reach",ye.toFixed(4)),b.setProperty("--pc-tilt",(ye*H.p).toFixed(4)),b.setProperty("--pc-active",H.p.toFixed(4))},me=ae=>{const ge=Math.min(.05,(ae-C)/1e3||0);C=ae;const xe=ae<Se,Fe=xe?24:120,ye=xe?9:16,b=Math.max(1,Math.ceil(ge/(1/120))),y=ge/b;for(let Y=0;Y<b;Y++)for(const G of[X,E])G.v+=(Fe*(G.target-G.p)-ye*G.v)*y,G.p+=G.v*y;const k=H.target>H.p?.18:xe?.9:.45;H.p+=(H.target-H.p)*(1-Math.exp(-ge/k)),ee(),Math.abs(X.target-X.p)>5e-4||Math.abs(E.target-E.p)>5e-4||Math.abs(X.v)>5e-4||Math.abs(E.v)>5e-4||Math.abs(H.target-H.p)>.002?$=requestAnimationFrame(me):(X.p=X.target,E.p=E.target,H.p=H.target,ee(),$=0)},we=()=>{$||(C=performance.now(),$=requestAnimationFrame(me))},re=(ae,ge,xe=!0)=>{X.target=xl(ae,-1,1),E.target=xl(ge,-1,1),H.target=xe?1:0,Se=0,we()},ue=ae=>{const ge=O.getBoundingClientRect();!ge.width||!ge.height||re((ae.clientX-ge.left)/ge.width*2-1,(ae.clientY-ge.top)/ge.height*2-1)},Ae=()=>re(0,0,!1),Me=ae=>{ae.pointerType==="mouse"&&ue(ae)},je=ae=>{(ae.pointerType==="mouse"||ae.pointerId===Ie)&&ue(ae)},ze=ae=>{ae.pointerType==="mouse"&&Ae()},$e=ae=>{ae.pointerType!=="mouse"&&(Ie=ae.pointerId,ue(ae))},B=ae=>{ae.pointerId===Ie&&(Ie=null,Ae())};O.addEventListener("pointerenter",Me),O.addEventListener("pointermove",je),O.addEventListener("pointerleave",ze),O.addEventListener("pointerdown",$e),O.addEventListener("pointerup",B),O.addEventListener("pointercancel",B);const pe=new ResizeObserver(()=>{z.width=O.offsetWidth,z.height=O.offsetHeight,ee()});return pe.observe(O),L.current={aim:re,release:Ae,write:ee},S.current.intro&&!q?(X.p=.62,E.p=-.55,H.p=1,Se=performance.now()+1400,ee(),we()):ee(),()=>{cancelAnimationFrame($),pe.disconnect(),O.removeEventListener("pointerenter",Me),O.removeEventListener("pointermove",je),O.removeEventListener("pointerleave",ze),O.removeEventListener("pointerdown",$e),O.removeEventListener("pointerup",B),O.removeEventListener("pointercancel",B),L.current=null}},[]),Pe.useEffect(()=>{var O;(O=L.current)==null||O.write()},[g,u,v]),Pe.useEffect(()=>{const O=T.current;if(!O||!_)return;let q=!1;const z=H=>{var C;if(H.beta==null||H.gamma==null)return;const $=S.current.mobileTiltSensitivity;(C=L.current)==null||C.aim(H.gamma*$/150,(H.beta-20)*$/150)},X=()=>{q||(q=!0,window.addEventListener("deviceorientation",z))},E=()=>{const H=window.DeviceOrientationEvent;H&&typeof H.requestPermission=="function"?H.requestPermission().then($=>{$==="granted"&&X()}).catch(()=>{}):X()};return O.addEventListener("click",E),()=>{O.removeEventListener("click",E),window.removeEventListener("deviceorientation",z)}},[_]);const N=h==="light"?"light":"dark",F=d?dC(d)??N==="dark"?"dark":"light":N,I=d?`linear-gradient(180deg, color-mix(in srgb, ${d}, #ffffff 12%) 0%, color-mix(in srgb, ${d}, #000000 18%) 100%)`:"var(--pc-tile)";return A.jsx("div",{ref:T,className:`profile-card ${P}`.trim(),style:{...cC[N],...uC[F],"--pc-radius":`${Math.max(0,p)}px`,"--pc-backdrop":I,"--pc-holo":xl(m,0,1),"--pc-glare":xl(x,0,1),"--pc-parallax":`${Math.max(0,v)}px`,"--pc-status":o,"--pc-grain":fC,"--pc-pattern":e?`url("${e}")`:"linear-gradient(#000, #000)","--pc-pattern-size":e?"180% auto":"100% 100%","--pc-holo-gain":e?1.25:.75,"--pc-holo-detail":e&&F==="dark"?1:0},children:A.jsxs("div",{className:"profile-card__body",children:[A.jsxs("div",{className:"profile-card__tile",children:[A.jsx("span",{className:"profile-card__sheen"}),A.jsxs("span",{className:"profile-card__holo",children:[A.jsx("span",{className:"profile-card__holo-glow"}),A.jsx("span",{className:"profile-card__holo-shift"})]}),t&&A.jsx("img",{className:"profile-card__photo",src:t,alt:i||"",loading:"lazy",draggable:!1}),(i||r)&&A.jsxs(A.Fragment,{children:[A.jsx("span",{className:"profile-card__scrim"}),A.jsxs("div",{className:"profile-card__info",children:[i&&A.jsx("h3",{className:"profile-card__name",children:i}),r&&A.jsx("p",{className:"profile-card__title",children:r})]})]}),A.jsx("span",{className:"profile-card__tile-rim"})]}),c&&A.jsxs("div",{className:"profile-card__footer",children:[n&&A.jsx("span",{className:"profile-card__avatar",children:A.jsx("img",{src:n,alt:"",loading:"lazy",draggable:!1})}),A.jsxs("div",{className:"profile-card__meta",children:[s&&A.jsxs("span",{className:"profile-card__handle",children:["@",s]}),a&&A.jsx("span",{className:"profile-card__status",children:a})]}),l&&A.jsxs("button",{type:"button",className:"profile-card__contact",onClick:f,"aria-label":i?`${l} ${i}`:l,children:[A.jsxs("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[A.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),A.jsx("path",{d:"m3 7 9 6 9-6"})]}),l]})]}),A.jsx("span",{className:"profile-card__glare"}),A.jsx("span",{className:"profile-card__shade"}),A.jsx("span",{className:"profile-card__rim"})]})})},pC=Pe.memo(hC),Zg={default:{gap:5,speed:35,colors:{dark:["#f8fafc","#f1f5f9","#cbd5e1"],light:["#18181b","#52525b","#a1a1aa"]},glow:{dark:"#cbd5e1",light:"#71717a"},noFocus:!1},blue:{gap:10,speed:25,colors:{dark:["#e0f2fe","#7dd3fc","#0ea5e9"],light:["#0c4a6e","#0369a1","#0284c7"]},glow:{dark:"#0ea5e9",light:"#0284c7"},noFocus:!1},yellow:{gap:3,speed:20,colors:{dark:["#fef08a","#fde047","#eab308"],light:["#713f12","#a16207","#ca8a04"]},glow:{dark:"#eab308",light:"#ca8a04"},noFocus:!1},pink:{gap:6,speed:80,colors:{dark:["#fecdd3","#fda4af","#e11d48"],light:["#831843","#be123c","#e11d48"]},glow:{dark:"#e11d48",light:"#be123c"},noFocus:!0}},mC={square:0,circle:1,diamond:2},gC=["hover","click","always"],vC=.26,xC=.22,kr=(t,e,n)=>Math.min(Math.max(t,e),n),Kg=(t,e,n)=>{const i=kr((n-t)/(e-t),0,1);return i*i*(3-2*i)},_C=t=>{const n=t-1;return 1+(1.9+1)*n*n*n+1.9*n*n},yC=t=>(Array.isArray(t)?t:String(t??"").split(",")).map(e=>e.trim()).filter(Boolean),MC=(()=>{let t=null;return e=>{if(typeof document>"u")return[255,255,255];if(!t){const s=document.createElement("canvas");s.width=1,s.height=1,t=s.getContext("2d",{willReadFrequently:!0})}if(!t)return[255,255,255];t.clearRect(0,0,1,1),t.fillStyle="#fff",t.fillStyle=e,t.fillRect(0,0,1,1);const[n,i,r]=t.getImageData(0,0,1,1).data;return[n,i,r]}})();function SC({variant:t="default",colors:e,gap:n,speed:i,pixelSize:r=2,shape:s="square",origin:a="center",revealDuration:o=600,spotlight:l=.5,glow:c=.5,glowColor:f,opacity:h=1,fade:d=0,trigger:p="hover",clickPulse:m=!0,intro:x=!0,introDelay:g=0,noFocus:u,theme:v="dark",radius:_=24,className:M="",style:D,children:P}){const T=Pe.useRef(null),L=Pe.useRef(null),w=Pe.useRef(null),S=Pe.useRef(null),[N,F]=Pe.useState(!1),I=v==="light"?"light":"dark",O=Zg[t]||Zg.default,q=e?yC(e):O.colors[I],z=u??O.noFocus;return S.current={colors:q.length?q:O.colors[I],gap:Math.max(2,Number(n??O.gap)||O.gap),speed:kr(Number(i??O.speed)||0,0,100),pixelSize:Math.max(.5,r),shape:mC[s]??0,origin:a,revealDuration:Math.max(50,o),spotlight:kr(l,0,1),glow:kr(c,0,1),glowColor:MC(f||O.glow[I]),opacity:kr(h,0,1),fade:kr(d,0,1),trigger:gC.includes(p)?p:"hover",clickPulse:m,intro:x,introDelay:Math.max(0,g)},Pe.useEffect(()=>{var b;const X=T.current,E=L.current;if(!X||!E)return;const H=E.getContext("2d");if(!H)return;const $=((b=window.matchMedia)==null?void 0:b.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,C={alive:!0,raf:0,last:0,time:0,visible:!0,width:0,height:0,ratio:1,key:"",count:0,x:new Float32Array(0),y:new Float32Array(0),tint:new Uint8Array(0),size:new Float32Array(0),phase:new Float32Array(0),rate:new Float32Array(0),jitter:new Float32Array(0),presence:new Float32Array(0),delay:new Float32Array(0),mask:new Float32Array(0),maskKey:"",mode:"",active:!1,changedAt:0,originX:0,originY:0,maxDistance:1,pointerX:0,pointerY:0,spotX:0,spotY:0,spotVX:0,spotVY:0,spotPower:0,hovering:!1,pulses:[],dt:1/60,releaseAt:-1,introAt:-1},Se=()=>{const y=S.current,k=X.getBoundingClientRect(),V=Math.max(1,Math.round(k.width)),Y=Math.max(1,Math.round(k.height)),G=Math.min(window.devicePixelRatio||1,2),ve=[V,Y,G,y.gap,y.pixelSize,y.colors.join(",")].join("|");if(ve===C.key)return;C.key=ve,C.width=V,C.height=Y,C.ratio=G,E.width=Math.round(V*G),E.height=Math.round(Y*G);const he=Math.floor((V-1)/y.gap)+1,_e=Math.floor((Y-1)/y.gap)+1,Ye=(V-(he-1)*y.gap)/2,Z=(Y-(_e-1)*y.gap)/2,fe=he*_e,Re=C.presence;C.count=fe,C.x=new Float32Array(fe),C.y=new Float32Array(fe),C.tint=new Uint8Array(fe),C.size=new Float32Array(fe),C.phase=new Float32Array(fe),C.rate=new Float32Array(fe),C.jitter=new Float32Array(fe),C.presence=new Float32Array(fe),C.delay=new Float32Array(fe);let Ue=0;for(let De=0;De<he;De++)for(let ke=0;ke<_e;ke++)C.x[Ue]=Ye+De*y.gap,C.y[Ue]=Z+ke*y.gap,C.tint[Ue]=Math.floor(Math.random()*y.colors.length),C.size[Ue]=y.pixelSize*(.25+Math.random()*.75),C.phase[Ue]=Math.random()*Math.PI*2,C.rate[Ue]=.55+Math.random()*.9,C.jitter[Ue]=Math.random(),Re.length&&(C.presence[Ue]=Re[Math.min(Ue,Re.length-1)]),Ue++;C.maxDistance=Math.hypot(V,Y),Ie()},Ie=()=>{const k=S.current.revealDuration/1e3;let V=1;for(let Y=0;Y<C.count;Y++)V=Math.max(V,Math.hypot(C.x[Y]-C.originX,C.y[Y]-C.originY));C.maxDistance=V;for(let Y=0;Y<C.count;Y++){const G=Math.hypot(C.x[Y]-C.originX,C.y[Y]-C.originY)/V;C.delay[Y]=C.active?G*k*.82+C.jitter[Y]*k*.18:(1-G)*k*.45+C.jitter[Y]*k*.1}},ee=(y,k,V)=>{if(C.active===y)return;const Y=S.current;if(C.active=y,C.changedAt=C.time,y){const G=Y.origin==="pointer"&&k!==void 0&&V!==void 0;C.originX=G?k:C.width/2,C.originY=G?V:C.height/2}Ie(),F(y),re()},me=()=>{const y=S.current,{width:k,height:V,ratio:Y}=C;H.setTransform(Y,0,0,Y,0,0),H.clearRect(0,0,k,V);const G=`${C.count}|${k}|${V}|${y.fade}`;if(C.maskKey!==G){C.maskKey=G,C.mask=new Float32Array(C.count);const J=Math.min(k,V)*.05,Te=Math.min(k,V)*.42;for(let U=0;U<C.count;U++){const ne=Math.min(C.x[U],k-C.x[U],C.y[U],V-C.y[U]),j=kr((ne-J)/(Te-J),0,1);C.mask[U]=1-y.fade*j*j*j*(j*(j*6-15)+10)}}let ve=0;const he=C.time-C.changedAt,_e=C.dt/vC,Ye=C.dt/xC;for(let J=0;J<C.count;J++){const Te=C.presence[J],U=he>=C.delay[J]||$,ne=C.active?U?1:0:U?0:Te;$?C.presence[J]=ne:ne>Te?C.presence[J]=Math.min(1,Te+_e):ne<Te&&(C.presence[J]=Math.max(0,Te-Ye)),ve+=C.presence[J]}const Z=C.count?ve/C.count:0;if(y.glow>0&&Z>.001){const[J,Te,U]=y.glowColor,ne=C.spotPower>.01?C.spotX:C.originX,j=C.spotPower>.01?C.spotY:C.originY,te=Math.max(k,V)*.85,de=H.createRadialGradient(ne,j,0,ne,j,te),ce=y.glow*y.opacity*.32*Math.min(1,Z*1.4);de.addColorStop(0,`rgba(${J}, ${Te}, ${U}, ${ce})`),de.addColorStop(.45,`rgba(${J}, ${Te}, ${U}, ${ce*.35})`),de.addColorStop(1,`rgba(${J}, ${Te}, ${U}, 0)`),H.fillStyle=de,H.fillRect(0,0,k,V)}const fe=Math.min(k,V)*.38+30,Re=y.spotlight*C.spotPower,Ue=C.pulses,De=$?0:Kg(0,100,y.speed)>0?1:0,ke=y.speed/35*1.35;for(let J=0;J<y.colors.length;J++){H.fillStyle=y.colors[J];for(let Te=0;Te<C.count;Te++){if(C.tint[Te]!==J)continue;const U=C.presence[Te];if(U<=.002)continue;const ne=C.x[Te],j=C.y[Te];let te=C.size[Te],de=.5+U*.38;if(De){const ie=Math.sin(C.phase[Te]+C.time*ke*C.rate[Te]);te*=.62+.38*ie,de+=.12*ie+(C.jitter[Te]>.92?.35*Math.max(0,ie):0)}te*=_C(U);const ce=U<1&&C.active?Math.sin(U*Math.PI):0;if(te*=1+ce*.9,de+=ce*.6,Re>.001){const ie=Kg(fe,0,Math.hypot(ne-C.spotX,j-C.spotY));te*=1+Re*ie*ie*2.4,de+=Re*ie*.45}if(de=Math.min(1,de)*C.mask[Te]*y.opacity,!(de<=.004)){for(let ie=0;ie<Ue.length;ie++){const Ee=Ue[ie],Ce=(Math.hypot(ne-Ee.x,j-Ee.y)-Ee.radius)/26,Xe=Math.exp(-Ce*Ce)*Ee.power;te*=1+Xe*1.4,de=Math.min(1,de+Xe*.5)}if(!(te<=.05))if(H.globalAlpha=de,y.shape===1)H.beginPath(),H.arc(ne,j,te*.5,0,Math.PI*2),H.fill();else if(y.shape===2){const ie=te*.62;H.beginPath(),H.moveTo(ne,j-ie),H.lineTo(ne+ie,j),H.lineTo(ne,j+ie),H.lineTo(ne-ie,j),H.closePath(),H.fill()}else H.fillRect(ne-te*.5,j-te*.5,te,te)}}}return H.globalAlpha=1,ve},we=y=>{if(C.raf=0,!C.alive)return;const k=S.current,V=C.last?Math.min(.05,(y-C.last)/1e3):1/60;C.last=y,C.dt=V,C.time+=V,Se(),C.introAt>=0&&C.time>=C.introAt&&(C.introAt=-1,C.active||(ee(!0),C.mode!=="always"&&(C.releaseAt=C.time+k.revealDuration/1e3+.7))),C.releaseAt>=0&&C.time>=C.releaseAt&&!C.hovering&&C.mode!=="always"&&(C.releaseAt=-1,ee(!1));const Y=C.hovering&&!$?1:0;C.spotPower+=(Y-C.spotPower)*(1-Math.exp(-(Y?6:3)*V));const G=120,ve=2*Math.sqrt(G)*.9;C.spotVX+=(G*(C.pointerX-C.spotX)-ve*C.spotVX)*V,C.spotVY+=(G*(C.pointerY-C.spotY)-ve*C.spotVY)*V,C.spotX+=C.spotVX*V,C.spotY+=C.spotVY*V;const he=C.maxDistance/Math.max(.35,k.revealDuration/1e3*.9);C.pulses=C.pulses.filter(Z=>(Z.radius+=he*V,Z.power=Math.max(0,1-Z.radius/(C.maxDistance+40)),Z.power>0));const _e=me();(C.active||C.introAt>=0||_e>0||C.pulses.length>0||C.spotPower>.002||Math.abs(C.spotVX)+Math.abs(C.spotVY)>.5)&&C.visible?C.raf=requestAnimationFrame(we):C.last=0},re=()=>{!C.raf&&C.alive&&C.visible&&(C.raf=requestAnimationFrame(we))},ue=y=>{const k=X.getBoundingClientRect();return[y.clientX-k.left,y.clientY-k.top]},Ae=y=>{const[k,V]=ue(y);C.hovering=y.pointerType!=="touch",C.pointerX=k,C.pointerY=V,C.spotPower<.01&&(C.spotX=k,C.spotY=V,C.spotVX=0,C.spotVY=0),C.mode==="hover"&&(C.releaseAt=-1,C.introAt=-1,ee(!0,k,V)),re()},Me=y=>{const[k,V]=ue(y);C.pointerX=k,C.pointerY=V,re()},je=y=>{C.hovering=!1,C.mode==="hover"&&(y.pointerType==="touch"?C.releaseAt=C.time+1.2:ee(!1)),re()},ze=y=>{const[k,V]=ue(y);C.mode==="click"?(C.introAt=-1,C.releaseAt=-1,ee(!C.active,k,V)):C.active||ee(!0,k,V),S.current.clickPulse&&!$&&C.active&&C.pulses.push({x:k,y:V,radius:0,power:1}),re()},$e=y=>{C.mode==="click"&&C.active&&!X.contains(y.target)&&ee(!1)},B=y=>{C.mode!=="click"||y.target!==X||y.key!=="Enter"&&y.key!==" "||(y.preventDefault(),ee(!C.active))},pe=y=>{y.currentTarget.contains(y.relatedTarget)||C.mode==="hover"&&ee(!0)},ae=y=>{y.currentTarget.contains(y.relatedTarget)||C.mode==="hover"&&!C.hovering&&ee(!1)},ge=()=>{const y=S.current.trigger;if(C.mode===y)return;const k=C.mode;C.mode=y,k&&(y==="always"?(C.releaseAt=-1,ee(!0)):k==="always"&&!C.hovering&&ee(!1))};X.addEventListener("pointerenter",Ae),X.addEventListener("pointermove",Me),X.addEventListener("pointerleave",je),X.addEventListener("pointerdown",ze),X.addEventListener("keydown",B),document.addEventListener("pointerdown",$e);const xe=new ResizeObserver(()=>{Se(),re()});xe.observe(X);let Fe=!1;const ye=new IntersectionObserver(y=>{C.visible=y.some(V=>V.isIntersecting);const k=S.current;C.visible&&!Fe&&(k.trigger==="always"||k.intro&&!$)&&(Fe=!0,Se(),C.introAt=C.time+k.introDelay/1e3),C.visible&&re()});return ye.observe(X),w.current={onFocus:pe,onBlur:ae,wake:re,sync:ge},C.mode=S.current.trigger,Se(),C.pointerX=C.width/2,C.pointerY=C.height/2,C.spotX=C.pointerX,C.spotY=C.pointerY,C.originX=C.width/2,C.originY=C.height/2,()=>{C.alive=!1,cancelAnimationFrame(C.raf),xe.disconnect(),ye.disconnect(),X.removeEventListener("pointerenter",Ae),X.removeEventListener("pointermove",Me),X.removeEventListener("pointerleave",je),X.removeEventListener("pointerdown",ze),X.removeEventListener("keydown",B),document.removeEventListener("pointerdown",$e),w.current=null}},[]),Pe.useEffect(()=>{var X,E;(X=w.current)==null||X.sync(),(E=w.current)==null||E.wake()}),A.jsxs("div",{ref:T,className:`pixel-card ${M}`.trim(),"data-theme":I,"data-active":N||void 0,style:{"--pixel-card-radius":`${_}px`,...D},onFocus:z?void 0:X=>{var E;return(E=w.current)==null?void 0:E.onFocus(X)},onBlur:z?void 0:X=>{var E;return(E=w.current)==null?void 0:E.onBlur(X)},tabIndex:z?-1:0,children:[A.jsx("canvas",{className:"pixel-card-canvas",ref:L,"aria-hidden":"true"}),P]})}function EC({anchorSelector:t=".ed-contact__hero"}){const e=Pe.useRef(null),n=Pe.useRef(null),i=Pe.useRef(null),[r,s]=Pe.useState(!1),[a,o]=Pe.useState(!1),[l,c]=Pe.useState(!1),f=Pe.useRef(null),h=Pe.useRef(null);return Pe.useEffect(()=>{const d=e.current,p=d==null?void 0:d.parentElement;if(!d||!p)return;const m={x:0,y:0,vx:0,vy:0,tilt:0,drag:!1,ox:0,oy:0,last:0,raf:0,placed:!1},x=[],g=()=>({w:Math.max(0,p.clientWidth-d.offsetWidth),h:Math.max(0,p.clientHeight-d.offsetHeight)}),u=()=>{const F=g();m.x=Math.min(Math.max(0,m.x),F.w),m.y=Math.min(Math.max(0,m.y),F.h)},v=()=>{d.style.transform=`translate3d(${m.x.toFixed(1)}px, ${m.y.toFixed(1)}px, 0)`;const F=d.querySelector(".dragcat__tilt");F&&(F.style.transform=`rotate(${m.tilt.toFixed(2)}deg)`)},_=()=>{const F=p.getBoundingClientRect(),I=p.querySelector(t),O=I?I.getBoundingClientRect():F;m.x=O.right-F.left-d.offsetWidth-Math.min(48,F.width*.03),m.y=O.bottom-F.top-d.offsetHeight+6,u(),m.placed=!0,v()},M=F=>{m.raf=0;const I=Math.min(.04,(F-(m.last||F))/1e3)||.016;if(m.last=F,m.drag)m.tilt+=(m.vx/70-m.tilt)*Math.min(1,I*12),m.vx*=.9,v(),m.raf=requestAnimationFrame(M);else{const O=g();m.x+=m.vx*I,m.y+=m.vy*I,m.x<0&&(m.x=0,m.vx=Math.abs(m.vx)*.55),m.x>O.w&&(m.x=O.w,m.vx=-Math.abs(m.vx)*.55),m.y<0&&(m.y=0,m.vy=Math.abs(m.vy)*.55),m.y>O.h&&(m.y=O.h,m.vy=-Math.abs(m.vy)*.55);const q=Math.exp(-I*3.2);m.vx*=q,m.vy*=q,m.tilt+=(m.vx/90-m.tilt)*Math.min(1,I*10),v(),Math.hypot(m.vx,m.vy)>4||Math.abs(m.tilt)>.05?m.raf=requestAnimationFrame(M):(m.tilt=0,v(),m.last=0)}},D=()=>{m.raf||(m.raf=requestAnimationFrame(M))},P=F=>{var O;if(F.pointerType==="mouse"&&F.button!==0)return;F.preventDefault(),(O=d.setPointerCapture)==null||O.call(d,F.pointerId);const I=p.getBoundingClientRect();m.drag=!0,m.ox=F.clientX-I.left-m.x,m.oy=F.clientY-I.top-m.y,m.vx=0,m.vy=0,x.length=0,s(!0),o(!0),D()},T=F=>{if(!m.drag)return;const I=p.getBoundingClientRect(),O=F.clientX-I.left-m.ox,q=F.clientY-I.top-m.oy;m.vx=(O-m.x)*40,m.x=O,m.y=q,u(),x.push({t:performance.now(),x:m.x,y:m.y}),x.length>6&&x.shift()},L=F=>{var q;if(!m.drag)return;m.drag=!1,(q=d.releasePointerCapture)==null||q.call(d,F.pointerId),s(!1);const I=performance.now(),O=x.filter(z=>I-z.t<90);if(O.length>=2){const z=O[0],X=O[O.length-1],E=Math.max(.016,(X.t-z.t)/1e3);m.vx=Math.max(-2200,Math.min(2200,(X.x-z.x)/E)),m.vy=Math.max(-2200,Math.min(2200,(X.y-z.y)/E))}else m.vx=0,m.vy=0;m.last=0,D()},w=F=>{const I=d.getBoundingClientRect(),O=Math.max(-1,Math.min(1,(F.clientX-(I.left+I.width/2))/420)),q=Math.max(-1,Math.min(1,(F.clientY-(I.top+I.height*.4))/320)),z=`translate(${(O*4.5).toFixed(2)}px, ${(q*3.5).toFixed(2)}px)`;n.current&&(n.current.style.transform=z),i.current&&(i.current.style.transform=z)},S=()=>{u(),v()};_();const N=window.setTimeout(_,350);return d.addEventListener("pointerdown",P),window.addEventListener("pointermove",T),window.addEventListener("pointerup",L),window.addEventListener("pointercancel",L),window.addEventListener("pointermove",w,{passive:!0}),window.addEventListener("resize",S),()=>{var F;window.clearTimeout(N),window.clearTimeout(f.current),(F=h.current)==null||F.pause(),cancelAnimationFrame(m.raf),d.removeEventListener("pointerdown",P),window.removeEventListener("pointermove",T),window.removeEventListener("pointerup",L),window.removeEventListener("pointercancel",L),window.removeEventListener("pointermove",w),window.removeEventListener("resize",S)}},[t]),A.jsxs("div",{ref:e,className:`dragcat cursor-target${r?" is-dragging":""}${a?" has-moved":""}${l?" is-mouth-open":""}`,"data-cursor-label":"Pet me",onPointerDown:()=>{h.current||(h.current=new Audio("/cat-meow.mp3")),h.current.pause(),h.current.currentTime=0,h.current.play().catch(()=>{})},onClick:()=>{c(!0),window.clearTimeout(f.current),f.current=window.setTimeout(()=>c(!1),900)},role:"img","aria-label":"A cat you can drag around",children:[A.jsx("span",{className:"dragcat__hint",children:"DRAG ME"}),A.jsx("div",{className:"dragcat__art",children:A.jsxs("svg",{viewBox:"0 0 200 230",children:[A.jsx("defs",{children:A.jsxs("linearGradient",{id:"dc-fur",x1:"0",y1:"0",x2:"0",y2:"1",children:[A.jsx("stop",{offset:"0",stopColor:"#3b3f4d"}),A.jsx("stop",{offset:"1",stopColor:"#1d2029"})]})}),A.jsxs("g",{className:"dragcat__tilt",children:[A.jsxs("g",{className:"dragcat__tail",children:[A.jsx("path",{d:"M150 204 C206 206 214 150 190 122 C184 114 192 106 200 114 C232 150 222 226 150 224 Z",fill:"url(#dc-fur)",stroke:"#0e1016",strokeWidth:"3",strokeLinejoin:"round"}),A.jsx("path",{d:"M198 116 C204 122 208 128 212 136 C204 134 198 128 194 122Z",fill:"#f6f1ea"})]}),A.jsxs("g",{className:"dragcat__breathe",children:[A.jsx("path",{d:"M56 226 C38 226 34 190 44 160 C54 132 78 120 100 120 C122 120 146 132 156 160 C166 190 162 226 144 226 Z",fill:"url(#dc-fur)",stroke:"#0e1016",strokeWidth:"3",strokeLinejoin:"round"}),A.jsx("path",{d:"M78 226 C70 200 76 166 100 156 C124 166 130 200 122 226 Z",fill:"#f6f1ea",stroke:"#0e1016",strokeWidth:"2.2",strokeLinejoin:"round"}),A.jsx("path",{d:"M62 226 C58 208 66 196 80 196 C94 196 96 208 94 226 Z",fill:"#f6f1ea",stroke:"#0e1016",strokeWidth:"2.6",strokeLinejoin:"round"}),A.jsx("path",{d:"M106 226 C104 208 106 196 120 196 C134 196 142 208 138 226 Z",fill:"#f6f1ea",stroke:"#0e1016",strokeWidth:"2.6",strokeLinejoin:"round"}),A.jsx("path",{d:"M76 214 v8 M86 214 v8 M114 214 v8 M124 214 v8",stroke:"#0e1016",strokeWidth:"2",strokeLinecap:"round"})]}),A.jsxs("g",{children:[A.jsxs("g",{className:"dragcat__ear-l",children:[A.jsx("path",{d:"M44 74 L40 18 L88 46 Z",fill:"url(#dc-fur)",stroke:"#0e1016",strokeWidth:"3",strokeLinejoin:"round"}),A.jsx("path",{d:"M50 64 L48 34 L72 49 Z",fill:"#ff9bb0"})]}),A.jsx("path",{d:"M156 74 L160 18 L112 46 Z",fill:"url(#dc-fur)",stroke:"#0e1016",strokeWidth:"3",strokeLinejoin:"round"}),A.jsx("path",{d:"M150 64 L152 34 L128 49 Z",fill:"#ff9bb0"}),A.jsx("ellipse",{cx:"100",cy:"86",rx:"64",ry:"52",fill:"url(#dc-fur)",stroke:"#0e1016",strokeWidth:"3"}),A.jsx("path",{d:"M100 38 C92 56 90 70 96 84 L104 84 C110 70 108 56 100 38Z",fill:"#f6f1ea"}),A.jsx("ellipse",{cx:"100",cy:"108",rx:"28",ry:"19",fill:"#f6f1ea"}),A.jsxs("g",{className:"dragcat__eye",children:[A.jsx("ellipse",{cx:"72",cy:"82",rx:"14",ry:"16",fill:"#e9f7b8",stroke:"#0e1016",strokeWidth:"2.6"}),A.jsxs("g",{ref:n,children:[A.jsx("ellipse",{cx:"72",cy:"84",rx:"6.5",ry:"10.5",fill:"#0e1016"}),A.jsx("circle",{cx:"69.5",cy:"79",r:"2.6",fill:"#fff"})]})]}),A.jsxs("g",{className:"dragcat__eye",children:[A.jsx("ellipse",{cx:"128",cy:"82",rx:"14",ry:"16",fill:"#e9f7b8",stroke:"#0e1016",strokeWidth:"2.6"}),A.jsxs("g",{ref:i,children:[A.jsx("ellipse",{cx:"128",cy:"84",rx:"6.5",ry:"10.5",fill:"#0e1016"}),A.jsx("circle",{cx:"125.5",cy:"79",r:"2.6",fill:"#fff"})]})]}),A.jsx("path",{d:"M93 101 h14 l-7 8 Z",fill:"#ff7d95",stroke:"#0e1016",strokeWidth:"2.2",strokeLinejoin:"round"}),A.jsx("g",{className:"dragcat__mouth-closed",fill:"none",stroke:"#0e1016",strokeWidth:"2.4",strokeLinecap:"round",children:A.jsx("path",{d:"M100 109 v5 M100 114 q-7 8 -16 3 M100 114 q7 8 16 3"})}),A.jsxs("g",{className:`dragcat__mouth-open${l?" is-open":""}`,children:[A.jsx("path",{d:"M88 116 Q100 134 112 116 Q100 120 88 116Z",fill:"#7a1d33",stroke:"#0e1016",strokeWidth:"2.2",strokeLinejoin:"round"}),A.jsx("ellipse",{cx:"100",cy:"125",rx:"5",ry:"3",fill:"#ff7d95"})]}),A.jsxs("g",{stroke:"#f6f1ea",strokeWidth:"1.8",strokeLinecap:"round",fill:"none",opacity:"0.9",children:[A.jsx("path",{d:"M70 108 L26 100 M70 114 L24 120 M72 120 L32 138"}),A.jsx("path",{d:"M130 108 L174 100 M130 114 L176 120 M128 120 L168 138"})]})]})]})]})})]})}const wC=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function AC({value:t,defaultValue:e="",onChange:n,onSubmit:i,placeholder:r="Enter your email",buttonText:s="Send",type:a="email",width:o="100%",height:l=62,backgroundColor:c="#fff",textColor:f="#252936",placeholderColor:h="#777e8c",borderColor:d="#d4d8e0",buttonColor:p,buttonTextColor:m,showButton:x=!0,showIcon:g=!0}){const[u,v]=Pe.useState(e),[_,M]=Pe.useState(!1),D=t===void 0?u:t,P=L=>{const w=L.target.value;t===void 0&&v(w),_&&M(!1),n==null||n(w)},T=L=>{L.preventDefault();const w=String(D||"").trim();a==="email"&&!wC.test(w)?(M(!1),requestAnimationFrame(()=>M(!0))):M(!1),(i==null?void 0:i(w))===!0&&t===void 0&&v("")};return A.jsxs("form",{className:`curved-input${_?" is-invalid":""}`,noValidate:!0,onSubmit:T,style:{width:o,"--ci-height":`${l}px`,"--ci-bg":c,"--ci-text":f,"--ci-placeholder":h,"--ci-border":d},children:[g&&A.jsx("span",{className:"curved-input__icon","aria-hidden":"true",children:"✉"}),A.jsx("input",{type:a,inputMode:"email",autoComplete:"email",autoCapitalize:"off",spellCheck:!1,value:D,onChange:P,placeholder:r,"aria-label":r,"aria-invalid":_}),x&&A.jsxs("button",{type:"submit",children:[s,A.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})}var e_={},t_={};(function(t){function e(a){"@babel/helpers - typeof";return e=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(o){return typeof o}:function(o){return o&&typeof Symbol=="function"&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},e(a)}Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var n=i(Pe);function i(a,o){if(typeof WeakMap=="function")var l=new WeakMap,c=new WeakMap;return(i=function(h,d){if(!d&&h&&h.__esModule)return h;var p,m,x={__proto__:null,default:h};if(h===null||e(h)!="object"&&typeof h!="function")return x;if(p=d?c:l){if(p.has(h))return p.get(h);p.set(h,x)}for(var g in h)g!=="default"&&{}.hasOwnProperty.call(h,g)&&((m=(p=Object.defineProperty)&&Object.getOwnPropertyDescriptor(h,g))&&(m.get||m.set)?p(x,g,m):x[g]=h[g]);return x})(a,o)}var r="data:image/jpeg;base64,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",s=function(){return(0,n.useEffect)(function(){var o=document.createElement("div"),l=32,c=32,f=0,h=0,d=0,p=0,m=null,x=0,g=10,u={idle:[[-3,-3]],alert:[[-7,-3]],scratch:[[-5,0],[-6,0],[-7,0]],tired:[[-3,-2]],sleeping:[[-2,0],[-2,-1]],N:[[-1,-2],[-1,-3]],NE:[[0,-2],[0,-3]],E:[[-3,0],[-3,-1]],SE:[[-5,-1],[-5,-2]],S:[[-6,-3],[-7,-2]],SW:[[-5,-3],[-6,-1]],W:[[-4,-2],[-4,-3]],NW:[[-1,0],[-1,-1]]};function v(L,w){var S=u[L][w%u[L].length];o.style.backgroundPosition="".concat(S[0]*32,"px ").concat(S[1]*32,"px")}function _(){m=null,x=0}function M(){switch(p+=1,p>10&&Math.floor(Math.random()*200)===0&&m==null&&(m=["sleeping","scratch"][Math.floor(Math.random()*2)]),m){case"sleeping":if(x<8){v("tired",0);break}v("sleeping",Math.floor(x/4)),x>192&&_();break;case"scratch":v("scratch",x),x>9&&_();break;default:v("idle",0);return}x+=1}function D(){d+=1;var L=l-f,w=c-h,S=Math.sqrt(Math.pow(L,2)+Math.pow(w,2));if(S<g||S<48){M();return}if(m=null,x=0,p>1){v("alert",0),p=Math.min(p,7),p-=1;return}var N=w/S>.5?"N":"";N+=w/S<-.5?"S":"",N+=L/S>.5?"W":"",N+=L/S<-.5?"E":"",v(N,d),l-=L/S*g,c-=w/S*g,o.style.left="".concat(l-16,"px"),o.style.top="".concat(c-16,"px")}function P(){o.id="oneko",o.style.width="32px",o.style.height="32px",o.style.position="fixed",o.style.backgroundImage='url("'.concat(r,'")'),o.style.imageRendering="pixelated",o.style.left="16px",o.style.top="16px",o.style.pointerEvents="none",o.style.zIndex="9999",document.body.appendChild(o);var L=function(N){f=N.clientX,h=N.clientY};document.addEventListener("mousemove",L);var w=setInterval(D,100);return function(){clearInterval(w),document.removeEventListener("mousemove",L),document.body.contains(o)&&document.body.removeChild(o)}}var T=P();return T},[]),null};t.default=s})(t_);(function(t){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var e=n(t_);function n(i){return i&&i.__esModule?i:{default:i}}t.default=e.default})(e_);const TC=$g(e_),_l=t=>Math.min(1,Math.max(0,t));function RC(t,e){const n=Pe.useRef(0),i=Pe.useRef(!1);return Pe.useEffect(()=>{const r=window.matchMedia("(prefers-reduced-motion: reduce)").matches,s=Array.from(document.querySelectorAll("[data-aww-stage]")),a=Array.from(document.querySelectorAll("[data-aww-bridge-path]")),o=Array.from(document.querySelectorAll("[data-aww-ribbon]")),l=document.querySelector("[data-aww-progress-fill]");let c=0;const f=()=>{c=0;const p=window.innerHeight||1,m=window.scrollY||0,x=Math.max(1,document.documentElement.scrollHeight-p),g=_l(m/x);if(l&&(l.style.transform=`scaleY(${g.toFixed(4)})`),r||(s.forEach(u=>{const v=u.getBoundingClientRect(),_=u.dataset.awwPreserve==="true",M=v.bottom<p?(p-v.bottom)/(p*.92):0,D=_l(M),P=(p-v.top)/(p*.82),T=_l(P);u.style.setProperty("--aww-enter",T.toFixed(4)),u.style.setProperty("--aww-exit",_?(D*.6).toFixed(4):D.toFixed(4)),D>.003?u.setAttribute("data-exiting","true"):u.removeAttribute("data-exiting")}),a.forEach(u=>{const v=u.closest("[data-aww-stage]");if(!v)return;const _=v.getBoundingClientRect(),M=_l((p-_.top)/(p*.88)),D=1-Math.pow(1-M,3),T=`M 0 100 Q 500 ${100-Math.max(0,(1-D)*96).toFixed(2)} 1000 100 L 1000 104 L 0 104 Z`;u.setAttribute("d",T)}),o.forEach((u,v)=>{const _=u.getBoundingClientRect();if(_.bottom<-120||_.top>p+120)return;const M=(_.top+_.height*.5-p*.5)/p,D=v%2===0?1:-1,P=M*72*D;u.style.transform=`translate3d(${P.toFixed(1)}px, 0, 0)`})),!i.current){const u=Math.min(p*.36,260);let v=n.current;t.forEach((_,M)=>{const D=document.getElementById(_);if(!D)return;const P=D.getBoundingClientRect();P.top<=u&&P.bottom>u&&(v=M)}),m+p>=document.documentElement.scrollHeight-4&&(v=t.length-1),v!==n.current&&(n.current=v,e(v))}},h=()=>{c||(c=window.requestAnimationFrame(f))};f(),window.addEventListener("scroll",h,{passive:!0}),window.addEventListener("resize",h,{passive:!0});const d=Array.from(document.querySelectorAll("[data-reveal]"));if(r)d.forEach(p=>p.setAttribute("data-revealed","true"));else if("IntersectionObserver"in window){const p=new IntersectionObserver(m=>{m.forEach(x=>{x.isIntersecting&&(x.target.setAttribute("data-revealed","true"),p.unobserve(x.target))})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});return d.forEach(m=>p.observe(m)),()=>{c&&window.cancelAnimationFrame(c),window.removeEventListener("scroll",h),window.removeEventListener("resize",h),p.disconnect()}}else d.forEach(p=>p.setAttribute("data-revealed","true"));return()=>{c&&window.cancelAnimationFrame(c),window.removeEventListener("scroll",h),window.removeEventListener("resize",h)}},[t,e]),{lockTracking:(r=850)=>{i.current=!0,window.setTimeout(()=>{i.current=!1},r)}}}function ys({children:t,surfaceColor:e,bridge:n=!0,preserveCanvas:i=!1,zIndex:r=1,ribbonText:s,tone:a="light"}){return A.jsxs("div",{className:`aww-stage aww-stage--${a}${i?" aww-stage--preserve":""}`,"data-aww-stage":"true","data-aww-preserve":i?"true":"false",style:{"--aww-surface":e,zIndex:r},children:[n&&A.jsx("div",{className:"aww-bridge","aria-hidden":"true",children:A.jsx("svg",{className:"aww-bridge__svg",viewBox:"0 0 1000 104",preserveAspectRatio:"none",focusable:"false",children:A.jsx("path",{"data-aww-bridge-path":"true",d:"M 0 100 Q 500 8 1000 100 L 1000 104 L 0 104 Z",fill:e})})}),s&&A.jsx("div",{className:`aww-interlude aww-interlude--${a}`,"aria-hidden":"true",children:A.jsx("div",{className:"aww-interlude__track","data-aww-ribbon":"true",children:Array.from({length:6}).map((o,l)=>A.jsxs("span",{className:"aww-interlude__chunk",children:[s,A.jsx("span",{className:"aww-interlude__dot"})]},l))})}),A.jsxs("div",{className:"aww-stage__inner",children:[t,A.jsx("div",{className:"aww-stage__veil","aria-hidden":"true"})]})]})}function Ti({children:t,delay:e=0,className:n=""}){return A.jsx("span",{className:`aww-mask ${n}`.trim(),"data-reveal":"line",style:{"--reveal-delay":`${e}ms`},children:A.jsx("span",{className:"aww-mask__inner",children:t})})}function CC({state:t}){const{phase:e,chapterNumber:n,chapterLabel:i}=t,r=e!=="idle";return A.jsxs("div",{className:`aww-curtain aww-curtain--${e}`,"aria-hidden":!r,"data-active":r?"true":"false",children:[A.jsx("div",{className:"aww-curtain__accent"}),A.jsx("div",{className:"aww-curtain__panel",children:A.jsxs("div",{className:"aww-curtain__content",children:[A.jsx("span",{className:"aww-curtain__num",children:n}),A.jsx("span",{className:"aww-curtain__rule"}),A.jsx("span",{className:"aww-curtain__label",children:i})]})})]})}function bC({sections:t,activeIndex:e,isDark:n,onSelect:i}){return A.jsxs("aside",{className:`aww-rail${n?" aww-rail--dark":""}`,"aria-label":"Section progress navigation",children:[A.jsxs("span",{className:"aww-rail__counter",children:[String(e+1).padStart(2,"0"),A.jsx("span",{className:"aww-rail__slash",children:"/"}),String(t.length).padStart(2,"0")]}),A.jsx("div",{className:"aww-rail__track","aria-hidden":"true",children:A.jsx("div",{className:"aww-rail__fill","data-aww-progress-fill":"true"})}),A.jsx("div",{className:"aww-rail__markers",children:t.map((r,s)=>A.jsxs("button",{type:"button",className:`aww-rail__btn${s===e?" is-active":""}`,onClick:()=>i(s),"aria-label":`Jump to ${r.label}`,"aria-current":s===e?"location":void 0,children:[A.jsx("span",{className:"aww-rail__pip"}),A.jsx("span",{className:"aww-rail__tip",children:r.label})]},r.id))})]})}const PC=[{src:"https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1400&q=85&auto=format&fit=crop",alt:"Abstract colorful digital design composition",title:"Duo Studio",subtitle:"Company portfolio · Frontend"},{src:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1400&q=85&auto=format&fit=crop",alt:"Colorful atmospheric night sky",title:"Moodify",subtitle:"AI mood-based music app"},{src:"https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1400&q=85&auto=format&fit=crop",alt:"Retro computer and technology setup",title:"Web Experiments",subtitle:"Creative development"},{src:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1400&q=85&auto=format&fit=crop",alt:"Laptop with code on a developer desk",title:"Development Lab",subtitle:"React · Node.js · UI"},{src:"https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1400&q=85&auto=format&fit=crop",alt:"Minimal modern workspace with design materials",title:"UI / UX Studies",subtitle:"Design systems & interfaces"}],Es=[{id:"home",label:"Home",num:"00",dark:!1},{id:"about",label:"About",num:"01",dark:!1},{id:"education",label:"Education",num:"02",dark:!1},{id:"experience",label:"Experience",num:"03",dark:!1},{id:"work",label:"Work",num:"04",dark:!1},{id:"contact",label:"Contact",num:"05",dark:!1}],LC=Es.map(t=>({label:t.label,href:"#"})),DC=[{num:"01",name:"Interface Craft"},{num:"02",name:"Full-Stack Systems"},{num:"03",name:"Interactive Motion"}],Qg=[{name:"HTML",category:"Frontend"},{name:"CSS",category:"Frontend"},{name:"JavaScript",category:"Frontend"},{name:"React",category:"Frontend"},{name:"Node.js",category:"Backend"},{name:"Express",category:"Backend"},{name:"MongoDB",category:"Backend"},{name:"Three.js",category:"Motion"},{name:"GSAP",category:"Motion"},{name:"Git",category:"Backend"}],NC=["All","Frontend","Backend","Motion"],ef=[{num:"01",level:"Bachelor of Technology",course:"B.Tech — Computer Science",institute:"TIT College, Bhopal",marks:"Appearing",session:"2026–2029",highlight:"Core software engineering, algorithms, and full-stack web architecture."},{num:"02",level:"Diploma",course:"Diploma — Computer Science & Engineering",institute:"BTEUP, Uttar Pradesh",marks:"80%",session:"Completed",highlight:"Foundational programming, relational data systems, and hands-on web development."},{num:"03",level:"Class XII",course:"Senior Secondary (Class 12)",institute:"Add school name",marks:"Add percentage",session:"Add session years",highlight:"Mathematics, physics, and analytical problem-solving groundwork."},{num:"04",level:"Class X",course:"Secondary (Class 10)",institute:"Add school name",marks:"Add percentage",session:"Add session years",highlight:"Early academic foundation in computing and logic."}],IC=[{num:"01",title:"Frontend Development",stack:"React · HTML · CSS · JS",description:"Architecting responsive, component-driven interfaces with sharp visual hierarchy, clean state management, and fast rendering."},{num:"02",title:"MERN Stack",stack:"Node.js · Express · MongoDB",description:"Building end-to-end web products from REST APIs and authentication flows to reliable database schemas and clean client integrations."},{num:"03",title:"Creative UI",stack:"Three.js · GSAP · WebGL",description:"Pairing tactile motion choreography, custom shaders, and expressive typography so every interaction feels deliberate and alive."},{num:"04",title:"Problem Solving",stack:"Architecture · Debugging · Git",description:"Turning ambiguous concepts into maintainable products by focusing on real edge cases, performance budgets, and clean code structure."}],yl="your-email@example.com";function Jg(){try{return new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!0}).format(new Date)}catch{return"IST (UTC+5:30)"}}function FC(){var N;const[t,e]=Pe.useState(0),[n,i]=Pe.useState("All"),[r,s]=Pe.useState(0),[a,o]=Pe.useState(0),[l,c]=Pe.useState({type:"",text:""}),[f,h]=Pe.useState(!1),[d,p]=Pe.useState(Jg),[m,x]=Pe.useState({phase:"idle",chapterNumber:"01",chapterLabel:"About"}),g=Pe.useRef([]),u=Pe.useMemo(()=>Es.map(F=>F.id),[]),v=Pe.useCallback(F=>{e(F)},[]),{lockTracking:_}=RC(u,v);Pe.useEffect(()=>{const F=window.setInterval(()=>p(Jg()),1e3);return()=>window.clearInterval(F)},[]),Pe.useEffect(()=>()=>{g.current.forEach(F=>window.clearTimeout(F))},[]);const M=Pe.useCallback(F=>{const I=Es[F];if(!I)return;const O=document.getElementById(I.id);if(!O)return;const q=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(e(F),q){O.scrollIntoView({behavior:"auto",block:"start"});return}g.current.forEach($=>window.clearTimeout($)),g.current=[],_(2100);const z=window.setTimeout(()=>{x({phase:"enter",chapterNumber:I.num,chapterLabel:I.label})},840),X=window.setTimeout(()=>{x(C=>({...C,phase:"hold"}));const $=O.getBoundingClientRect().top+window.scrollY;window.scrollTo({top:$,behavior:"auto"})},1270),E=window.setTimeout(()=>{x($=>({...$,phase:"exit"}))},1380),H=window.setTimeout(()=>{x($=>({...$,phase:"idle"}))},1980);g.current=[z,X,E,H]},[_]),D=Pe.useCallback(F=>{const I=F.target.closest('a[href^="#"]');if(!I)return;const O=I.getAttribute("href");if(!O||O==="#")return;const q=Es.findIndex(z=>`#${z.id}`===O);q>=0&&(F.preventDefault(),M(q))},[M]),P=Pe.useMemo(()=>n==="All"?Qg:Qg.filter(F=>F.category===n),[n]),T=ef[r]||ef[0],L=((N=Es[t])==null?void 0:N.dark)??!1,w=F=>{const I=String(F||"").trim();return/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(I)?(c({type:"ok",text:`Drafting an email reply for ${I} — opening your mail app.`}),window.location.href=`mailto:${yl}?subject=Portfolio%20enquiry&body=Please%20contact%20me%20at%20${encodeURIComponent(I)}`,!0):(c({type:"error",text:"Please enter a valid email address."}),!1)},S=async()=>{try{await navigator.clipboard.writeText(yl),h(!0),window.setTimeout(()=>h(!1),2200)}catch{c({type:"ok",text:`Direct email: ${yl}`})}};return A.jsxs("main",{onClick:D,children:[A.jsx(TC,{catColor:"#eb412a",catSize:48,catShadow:.4,catSpeed:.25,catIdleAnimation:"idle",catIdleDelay:5e3}),A.jsx(iC,{targetSelector:"a, button, input, [role='button'], .cursor-target",cursorColor:"#eb412a",cursorColorOnTarget:L?"#f4f5f7":"#181b22",spinDuration:2.4,hideDefaultCursor:!0,parallaxOn:!0,blendMode:"normal"}),A.jsx(CC,{state:m}),A.jsx("div",{className:"site-nav",children:A.jsx(Wy,{items:LC,activeIndex:t,onChange:F=>M(F),initialActiveIndex:0,theme:L?"dark":"light",size:"md",frame:!0,particleCount:15,spread:56,animationTime:780,timeVariance:120,gooeyness:.5,wobble:.5,hoverEffect:!0})}),A.jsx(bC,{sections:Es,activeIndex:t,isDark:L,onSelect:M}),A.jsx(ys,{surfaceColor:"#dfe2e7",bridge:!1,preserveCanvas:!0,zIndex:1,tone:"light",children:A.jsx(tC,{})}),A.jsx(ys,{surfaceColor:"#ffffff",bridge:!0,zIndex:2,tone:"light",ribbonText:"01 · About · Full-Stack Craft · India",children:A.jsxs("section",{className:"ed-about",id:"about","aria-label":"About Shivam",children:[A.jsx("div",{className:"ed-about__flux","aria-hidden":"true",children:A.jsx(Da,{colors:["#343a46","#eb412a","#7f8eab"],glow:1.3,rimWidth:.18,lineWidth:.8,speed:.32,scale:1.8,turbulence:.75,mouseInteraction:!0,mouseStrength:.65,clickSwirl:!0,opacity:.58,lightMode:!0,transparent:!0})}),A.jsxs("div",{className:"ed-shell",children:[A.jsxs("div",{className:"ed-header-bar",children:[A.jsxs("div",{className:"ed-chapter",children:[A.jsx("span",{className:"ed-chapter__num",children:"01"}),A.jsx("span",{children:"About"})]}),A.jsx("span",{className:"ed-meta-note",children:"India · Available for work"})]}),A.jsx("div",{className:"ed-header-rule","data-reveal":"rule"}),A.jsx("div",{className:"ed-about__thesis",children:A.jsxs("h2",{className:"ed-display ed-about__headline",children:[A.jsx(Ti,{delay:40,children:"Building digital "}),A.jsx(Ti,{delay:120,children:A.jsx("em",{children:"experiences"})}),A.jsx("br",{}),A.jsx(Ti,{delay:200,children:"with purpose and craft."})]})}),A.jsx("div",{className:"ed-header-rule","data-reveal":"rule"}),A.jsxs("div",{className:"ed-about__columns",children:[A.jsxs("div",{"data-reveal":"fade",style:{"--reveal-delay":"60ms"},children:[A.jsx("p",{className:"ed-about__col-label",children:"Core Focus"}),A.jsx("ul",{className:"ed-focus-list",children:DC.map(F=>A.jsxs("li",{className:"ed-focus-item",children:[A.jsx("span",{className:"ed-focus-item__name",children:F.name}),A.jsx("span",{className:"ed-focus-item__idx",children:F.num})]},F.num))})]}),A.jsxs("div",{"data-reveal":"fade",style:{"--reveal-delay":"140ms"},children:[A.jsx("p",{className:"ed-about__col-label",children:"Perspective"}),A.jsx("p",{className:"ed-about__lead",children:"I’m Shivam, a full-stack developer focused on creating thoughtful, interactive, and useful web experiences."}),A.jsx("p",{className:"ed-about__body",children:"I enjoy turning ideas into working products — from clean interfaces and smooth animations to APIs, authentication, and database-backed applications. I care about the details, the performance, and how everything feels to use."}),A.jsxs("button",{type:"button",className:"ed-cta-link",onClick:()=>M(5),children:[A.jsx("span",{children:"Let’s build something"}),A.jsx("span",{className:"ed-cta-link__arrow","aria-hidden":"true",children:"↗"})]})]}),A.jsxs("div",{className:"ed-about__col--toolkit","data-reveal":"fade",style:{"--reveal-delay":"220ms"},children:[A.jsxs("div",{className:"ed-toolkit__top",children:[A.jsx("p",{className:"ed-about__col-label",style:{margin:0},children:"Toolkit"}),A.jsx("div",{className:"ed-toolkit__filters",role:"tablist","aria-label":"Filter skills by category",children:NC.map(F=>A.jsx("button",{type:"button",role:"tab","aria-selected":n===F,className:`ed-filter-btn${n===F?" is-active":""}`,onClick:()=>i(F),children:F},F))})]}),A.jsx("div",{className:"ed-toolkit__grid",children:P.map(F=>A.jsxs("div",{className:"ed-toolkit__cell",children:[A.jsx("span",{className:"ed-toolkit__name",children:F.name}),A.jsx("span",{className:"ed-toolkit__cat",children:F.category})]},F.name))})]})]})]})]})}),A.jsx(ys,{surfaceColor:"#ffffff",bridge:!0,zIndex:3,tone:"light",ribbonText:"02 · Education · Academic Ledger · Computer Science",children:A.jsxs("section",{className:"ed-education",id:"education","aria-label":"Education",children:[A.jsx("div",{className:"ed-education__bg","aria-hidden":"true",children:A.jsx(Da,{colors:["#343a46","#eb412a","#7f8eab"],glow:1.2,rimWidth:.18,lineWidth:.8,speed:.3,scale:1.8,turbulence:.75,mouseInteraction:!0,mouseStrength:.65,clickSwirl:!0,opacity:.5,lightMode:!0,transparent:!0})}),A.jsxs("div",{className:"ed-shell",children:[A.jsxs("div",{className:"ed-header-bar",children:[A.jsxs("div",{className:"ed-chapter",children:[A.jsx("span",{className:"ed-chapter__num",children:"02"}),A.jsx("span",{children:"Education"})]}),A.jsx("span",{className:"ed-meta-note",children:"Learning · Building · Growing"})]}),A.jsx("div",{className:"ed-header-rule ed-header-rule--light","data-reveal":"rule"}),A.jsxs("div",{className:"ed-edu-split",children:[A.jsxs("div",{className:"ed-edu-sticky",children:[A.jsxs("h2",{className:"ed-display ed-edu-headline",children:[A.jsx(Ti,{delay:40,children:"My academic "}),A.jsx("br",{}),A.jsx(Ti,{delay:130,children:A.jsx("em",{children:"journey."})})]}),A.jsx("p",{className:"ed-edu-intro","data-reveal":"fade",style:{"--reveal-delay":"180ms"},children:"Four milestones that shape my engineering foundation. Select any entry to inspect its focus and academic timeline."}),A.jsx("div",{"data-reveal":"fade",style:{"--reveal-delay":"240ms"},children:A.jsx(SC,{variant:r%2?"blue":"default",theme:"light",className:"ed-edu-spotlight",radius:18,gap:6,speed:26,opacity:.26,glow:.35,trigger:"hover",children:A.jsxs("div",{className:"ed-edu-spotlight__body",children:[A.jsxs("span",{className:"ed-edu-spotlight__tag",children:["Milestone ",T.num," / 04 · ",T.session]}),A.jsxs("div",{children:[A.jsx("h3",{className:"ed-edu-spotlight__title",children:T.course}),A.jsxs("p",{className:"ed-edu-spotlight__meta",style:{margin:0},children:[T.institute," · ",T.marks]})]})]})},T.num)})]}),A.jsx("div",{className:"ed-ledger","data-reveal":"fade",style:{"--reveal-delay":"120ms"},children:ef.map((F,I)=>{const O=r===I;return A.jsxs("article",{className:`ed-ledger-row${O?" is-active":""}`,children:[A.jsxs("button",{type:"button",className:"ed-ledger-trigger","aria-expanded":O,onClick:()=>s(I),onMouseEnter:()=>s(I),children:[A.jsx("span",{className:"ed-ledger-num",children:F.num}),A.jsxs("span",{className:"ed-ledger-main",children:[A.jsx("span",{className:"ed-ledger-level",children:F.level}),A.jsx("h3",{className:"ed-ledger-course",children:F.course})]}),A.jsx("span",{className:"ed-ledger-session",children:F.session})]}),A.jsx("div",{className:"ed-ledger-drawer",children:A.jsx("div",{className:"ed-ledger-drawer__inner",children:A.jsxs("div",{className:"ed-ledger-details",children:[A.jsx("strong",{children:F.institute}),A.jsx("span",{className:"ed-sep","aria-hidden":"true",children:"·"}),A.jsxs("span",{children:["Result: ",F.marks]}),A.jsx("span",{className:"ed-sep","aria-hidden":"true",children:"·"}),A.jsx("span",{children:F.highlight})]})})})]},F.num)})})]})]})]})}),A.jsx(ys,{surfaceColor:"#ffffff",bridge:!0,zIndex:4,tone:"light",ribbonText:"03 · Experience · Engineering Practice · Capabilities",children:A.jsxs("section",{className:"ed-experience",id:"experience","aria-label":"Experience",children:[A.jsx("div",{className:"ed-experience__flux","aria-hidden":"true",children:A.jsx(Da,{colors:["#343a46","#eb412a","#7f8eab"],glow:1.3,rimWidth:.18,lineWidth:.8,flowDirection:"down",speed:.32,scale:1.8,turbulence:.75,mouseInteraction:!0,mouseStrength:.65,clickSwirl:!0,opacity:.6,lightMode:!0,transparent:!0})}),A.jsxs("div",{className:"ed-shell",children:[A.jsxs("div",{className:"ed-header-bar",children:[A.jsxs("div",{className:"ed-chapter",children:[A.jsx("span",{className:"ed-chapter__num",children:"03"}),A.jsx("span",{children:"Experience"})]}),A.jsx("span",{className:"ed-meta-note",children:"Profile · Development Practice"})]}),A.jsx("div",{className:"ed-header-rule","data-reveal":"rule"}),A.jsxs("div",{className:"ed-exp-head",children:[A.jsxs("h2",{className:"ed-display ed-exp-headline",children:[A.jsx(Ti,{delay:40,children:"Curious by nature."}),A.jsx("br",{}),A.jsx(Ti,{delay:140,children:A.jsx("em",{children:"Builder by practice."})})]}),A.jsx("p",{className:"ed-exp-summary","data-reveal":"fade",style:{"--reveal-delay":"180ms"},children:"I’m building hands-on experience through frontend development, full-stack projects, and continuous learning — experimenting with modern web technologies and turning concepts into polished interfaces."})]}),A.jsxs("div",{className:"ed-exp-stage",children:[A.jsx("div",{className:"ed-exp-pedestal","data-reveal":"fade",style:{"--reveal-delay":"80ms"},children:A.jsx(pC,{name:"Shivam Kumar Pandey",title:"Full-Stack Developer",handle:"shivam",status:"Open to opportunities",contactText:"Contact",avatarUrl:"/shivam-photo.jpg",holo:.78,glare:.52,tiltStrength:12,parallax:8,radius:18,enableTilt:!0,intro:!0,showUserInfo:!0,theme:"light",onContactClick:()=>M(5)})}),A.jsxs("div",{className:"ed-exp-dossier","data-reveal":"fade",style:{"--reveal-delay":"160ms"},children:[A.jsx("div",{className:"ed-discipline-list",children:IC.map((F,I)=>A.jsxs("button",{type:"button",className:`ed-discipline${a===I?" is-active":""}`,onClick:()=>o(I),onMouseEnter:()=>o(I),children:[A.jsx("span",{className:"ed-discipline__num",children:F.num}),A.jsxs("div",{children:[A.jsx("h3",{className:"ed-discipline__title",children:F.title}),A.jsx("p",{className:"ed-discipline__desc",children:F.description})]}),A.jsx("span",{className:"ed-discipline__stack",children:F.stack})]},F.num))}),A.jsxs("div",{className:"ed-exp-footnote",children:[A.jsx("span",{children:"Hands-on projects across UI systems, APIs, and interactive WebGL."}),A.jsxs("button",{type:"button",className:"ed-cta-link",onClick:()=>M(4),children:[A.jsx("span",{children:"Explore selected work"}),A.jsx("span",{className:"ed-cta-link__arrow","aria-hidden":"true",children:"↓"})]})]})]})]})]})]})}),A.jsx(ys,{surfaceColor:"#ffffff",bridge:!0,preserveCanvas:!0,zIndex:5,tone:"light",ribbonText:"04 · Selected Work · Interactive Showcase",children:A.jsxs("section",{className:"work section-pad",id:"work",children:[A.jsx("div",{className:"work-flux","aria-hidden":"true",children:A.jsx(Da,{colors:["#343a46","#eb412a","#7f8eab"],glow:1.2,rimWidth:.18,lineWidth:.8,speed:.3,scale:1.8,turbulence:.75,mouseInteraction:!0,mouseStrength:.55,clickSwirl:!0,opacity:.5,lightMode:!0,transparent:!0})}),A.jsxs("div",{className:"section-kicker",children:[A.jsx("span",{children:"04 / SELECTED WORK"}),A.jsx("span",{children:"IDEAS MADE INTERACTIVE"})]}),A.jsxs("div",{className:"work-heading",children:[A.jsxs("h2",{children:["Things I’ve",A.jsx("br",{}),A.jsx("em",{children:"worked on."})]}),A.jsx("p",{children:"A selection of projects, experiments and interfaces. Drag the gallery or use your trackpad to explore."})]}),A.jsx("div",{className:"carousel-wrap",children:A.jsx(ES,{items:PC,preset:"liquid",intro:"rise",cardHeight:.58,gap:18,radius:5,squeeze:.16,focusOnClick:!0,captions:!0,autoplay:!1})}),A.jsxs("div",{className:"project-notes",children:[A.jsxs("div",{children:[A.jsx("span",{children:"01"}),A.jsx("strong",{children:"Duo Studio"}),A.jsx("small",{children:"Company portfolio platform"})]}),A.jsxs("div",{children:[A.jsx("span",{children:"02"}),A.jsx("strong",{children:"Moodify"}),A.jsx("small",{children:"AI-powered mood music app"})]}),A.jsxs("div",{children:[A.jsx("span",{children:"03"}),A.jsx("strong",{children:"Experiments"}),A.jsx("small",{children:"Creative frontend explorations"})]})]})]})}),A.jsx(ys,{surfaceColor:"#ffffff",bridge:!0,zIndex:6,tone:"light",children:A.jsxs("section",{className:"ed-contact",id:"contact","aria-label":"Contact",children:[A.jsx("div",{className:"ed-contact__flux","aria-hidden":"true",children:A.jsx(Da,{colors:["#343a46","#eb412a","#7f8eab"],glow:1.35,rimWidth:.18,lineWidth:.8,flowDirection:"down",speed:.34,scale:1.8,turbulence:.8,mouseInteraction:!0,mouseStrength:.7,clickSwirl:!0,opacity:.62,lightMode:!0,transparent:!0})}),A.jsx(EC,{anchorSelector:".ed-contact__hero"}),A.jsxs("div",{className:"ed-shell",children:[A.jsxs("div",{className:"ed-header-bar",children:[A.jsxs("div",{className:"ed-chapter",children:[A.jsx("span",{className:"ed-chapter__num",children:"05"}),A.jsx("span",{children:"Contact"})]}),A.jsx("span",{className:"ed-meta-note",children:"Have a project in mind?"})]}),A.jsx("div",{className:"ed-header-rule","data-reveal":"rule"}),A.jsx("div",{className:"ed-contact__hero",children:A.jsxs("h2",{className:"ed-display ed-contact__headline",children:[A.jsx(Ti,{delay:40,children:"Let’s make"}),A.jsx("br",{}),A.jsx(Ti,{delay:140,children:A.jsx("em",{children:"it happen."})})]})}),A.jsxs("div",{className:"ed-contact__grid",children:[A.jsxs("div",{"data-reveal":"fade",style:{"--reveal-delay":"100ms"},children:[A.jsx("p",{className:"ed-contact__prompt",children:"Drop your email below and I’ll reach out — whether it’s a full-stack product, creative frontend build, or engineering opportunity."}),A.jsx("div",{className:"ed-contact__input-wrap",children:A.jsx(AC,{placeholder:"Your email address",buttonText:"Send",bend:12,height:62,width:"100%",backgroundColor:"#ffffff",textColor:"#14171f",placeholderColor:"#737b89",borderColor:"rgba(20,23,31,0.2)",buttonColor:"#eb412a",buttonTextColor:"#ffffff",onSubmit:w})}),l.text&&A.jsx("p",{className:`ed-contact__status${l.type==="error"?" ed-contact__status--error":""}`,role:"status",children:l.text}),A.jsx("div",{className:"ed-contact__quick",children:A.jsx("button",{type:"button",className:"ed-copy-btn",onClick:S,children:A.jsx("span",{children:f?"Email copied to clipboard":`Copy ${yl}`})})})]}),A.jsxs("div",{className:"ed-contact__dir","data-reveal":"fade",style:{"--reveal-delay":"180ms"},children:[A.jsxs("div",{className:"ed-dir-row",children:[A.jsx("span",{className:"ed-dir-label",children:"Location"}),A.jsx("span",{className:"ed-dir-value",children:"Bhopal, India"})]}),A.jsxs("div",{className:"ed-dir-row",children:[A.jsx("span",{className:"ed-dir-label",children:"Local Time"}),A.jsx("span",{className:"ed-dir-value",children:d})]}),A.jsxs("div",{className:"ed-dir-row",children:[A.jsx("span",{className:"ed-dir-label",children:"Availability"}),A.jsx("span",{className:"ed-dir-value",children:"Open for roles & freelance"})]}),A.jsxs("div",{className:"ed-dir-row",children:[A.jsx("span",{className:"ed-dir-label",children:"GitHub"}),A.jsx("a",{className:"ed-dir-value",href:"#contact",onClick:F=>{F.preventDefault(),S()},children:"Add GitHub URL ↗"})]}),A.jsxs("div",{className:"ed-dir-row",children:[A.jsx("span",{className:"ed-dir-label",children:"LinkedIn"}),A.jsx("a",{className:"ed-dir-value",href:"#contact",onClick:F=>{F.preventDefault(),S()},children:"Add LinkedIn URL ↗"})]})]})]}),A.jsxs("footer",{className:"ed-colophon",children:[A.jsxs("span",{children:["Shivam Kumar Pandey · © ",new Date().getFullYear()]}),A.jsxs("button",{type:"button",className:"ed-top-btn",onClick:()=>M(0),children:[A.jsx("span",{children:"Back to top"}),A.jsx("span",{"aria-hidden":"true",children:"↑"})]})]})]})]})})]})}tf.createRoot(document.getElementById("root")).render(A.jsx(E_.StrictMode,{children:A.jsx(FC,{})}));
