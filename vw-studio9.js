/*!
 * GSAP 3.13.0
 * https://gsap.com
 * 
 * @license Copyright 2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license.
 * @author: Jack Doyle, jack@greensock.com
 */

!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t=t||self).window=t.window||{})}(this,function(e){"use strict";function _inheritsLoose(t,e){t.prototype=Object.create(e.prototype),(t.prototype.constructor=t).__proto__=e}function _assertThisInitialized(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function r(t){return"string"==typeof t}function s(t){return"function"==typeof t}function t(t){return"number"==typeof t}function u(t){return void 0===t}function v(t){return"object"==typeof t}function w(t){return!1!==t}function x(){return"undefined"!=typeof window}function y(t){return s(t)||r(t)}function P(t){return(i=yt(t,ot))&&ze}function Q(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")}function R(t,e){return!e&&console.warn(t)}function S(t,e){return t&&(ot[t]=e)&&i&&(i[t]=e)||ot}function T(){return 0}function ea(t){var e,r,i=t[0];if(v(i)||s(i)||(t=[t]),!(e=(i._gsap||{}).harness)){for(r=gt.length;r--&&!gt[r].targetTest(i););e=gt[r]}for(r=t.length;r--;)t[r]&&(t[r]._gsap||(t[r]._gsap=new Zt(t[r],e)))||t.splice(r,1);return t}function fa(t){return t._gsap||ea(Ot(t))[0]._gsap}function ga(t,e,r){return(r=t[e])&&s(r)?t[e]():u(r)&&t.getAttribute&&t.getAttribute(e)||r}function ha(t,e){return(t=t.split(",")).forEach(e)||t}function ia(t){return Math.round(1e5*t)/1e5||0}function ja(t){return Math.round(1e7*t)/1e7||0}function ka(t,e){var r=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),"+"===r?t+i:"-"===r?t-i:"*"===r?t*i:t/i}function la(t,e){for(var r=e.length,i=0;t.indexOf(e[i])<0&&++i<r;);return i<r}function ma(){var t,e,r=dt.length,i=dt.slice(0);for(ct={},t=dt.length=0;t<r;t++)(e=i[t])&&e._lazy&&(e.render(e._lazy[0],e._lazy[1],!0)._lazy=0)}function na(t){return!!(t._initted||t._startAt||t.add)}function oa(t,e,r,i){dt.length&&!L&&ma(),t.render(e,r,i||!!(L&&e<0&&na(t))),dt.length&&!L&&ma()}function pa(t){var e=parseFloat(t);return(e||0===e)&&(t+"").match(at).length<2?e:r(t)?t.trim():t}function qa(t){return t}function ra(t,e){for(var r in e)r in t||(t[r]=e[r]);return t}function ua(t,e){for(var r in e)"__proto__"!==r&&"constructor"!==r&&"prototype"!==r&&(t[r]=v(e[r])?ua(t[r]||(t[r]={}),e[r]):e[r]);return t}function va(t,e){var r,i={};for(r in t)r in e||(i[r]=t[r]);return i}function wa(t){var e=t.parent||I,r=t.keyframes?function _setKeyframeDefaults(i){return function(t,e){for(var r in e)r in t||"duration"===r&&i||"ease"===r||(t[r]=e[r])}}($(t.keyframes)):ra;if(w(t.inherit))for(;e;)r(t,e.vars.defaults),e=e.parent||e._dp;return t}function ya(t,e,r,i,n){void 0===r&&(r="_first"),void 0===i&&(i="_last");var a,s=t[i];if(n)for(a=e[n];s&&s[n]>a;)s=s._prev;return s?(e._next=s._next,s._next=e):(e._next=t[r],t[r]=e),e._next?e._next._prev=e:t[i]=e,e._prev=s,e.parent=e._dp=t,e}function za(t,e,r,i){void 0===r&&(r="_first"),void 0===i&&(i="_last");var n=e._prev,a=e._next;n?n._next=a:t[r]===e&&(t[r]=a),a?a._prev=n:t[i]===e&&(t[i]=n),e._next=e._prev=e.parent=null}function Aa(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0}function Ba(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var r=t;r;)r._dirty=1,r=r.parent;return t}function Da(t,e,r,i){return t._startAt&&(L?t._startAt.revert(ht):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))}function Fa(t){return t._repeat?Tt(t._tTime,t=t.duration()+t._rDelay)*t:0}function Ha(t,e){return(t-e._start)*e._ts+(0<=e._ts?0:e._dirty?e.totalDuration():e._tDur)}function Ia(t){return t._end=ja(t._start+(t._tDur/Math.abs(t._ts||t._rts||U)||0))}function Ja(t,e){var r=t._dp;return r&&r.smoothChildTiming&&t._ts&&(t._start=ja(r._time-(0<t._ts?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Ia(t),r._dirty||Ba(r,t)),t}function Ka(t,e){var r;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(r=Ha(t.rawTime(),e),(!e._dur||Mt(0,e.totalDuration(),r)-e._tTime>U)&&e.render(r,!0)),Ba(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(r=t;r._dp;)0<=r.rawTime()&&r.totalTime(r._tTime),r=r._dp;t._zTime=-U}}function La(e,r,i,n){return r.parent&&Aa(r),r._start=ja((t(i)?i:i||e!==I?xt(e,i,r):e._time)+r._delay),r._end=ja(r._start+(r.totalDuration()/Math.abs(r.timeScale())||0)),ya(e,r,"_first","_last",e._sort?"_start":0),bt(r)||(e._recent=r),n||Ka(e,r),e._ts<0&&Ja(e,e._tTime),e}function Ma(t,e){return(ot.ScrollTrigger||Q("scrollTrigger",e))&&ot.ScrollTrigger.create(e,t)}function Na(t,e,r,i,n){return Wt(t,e,n),t._initted?!r&&t._pt&&!L&&(t._dur&&!1!==t.vars.lazy||!t._dur&&t.vars.lazy)&&f!==Rt.frame?(dt.push(t),t._lazy=[n,i],1):void 0:1}function Sa(t,e,r,i){var n=t._repeat,a=ja(e)||0,s=t._tTime/t._tDur;return s&&!i&&(t._time*=a/t._dur),t._dur=a,t._tDur=n?n<0?1e10:ja(a*(n+1)+t._rDelay*n):a,0<s&&!i&&Ja(t,t._tTime=t._tDur*s),t.parent&&Ia(t),r||Ba(t.parent,t),t}function Ta(t){return t instanceof Qt?Ba(t):Sa(t,t._dur)}function Wa(e,r,i){var n,a,s=t(r[1]),o=(s?2:1)+(e<2?0:1),u=r[o];if(s&&(u.duration=r[1]),u.parent=i,e){for(n=u,a=i;a&&!("immediateRender"in n);)n=a.vars.defaults||{},a=w(a.vars.inherit)&&a.parent;u.immediateRender=w(n.immediateRender),e<2?u.runBackwards=1:u.startAt=r[o-1]}return new Jt(r[0],u,r[1+o])}function Xa(t,e){return t||0===t?e(t):e}function Za(t,e){return r(t)&&(e=st.exec(t))?e[1]:""}function ab(t,e){return t&&v(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&v(t[0]))&&!t.nodeType&&t!==h}function db(r){return r=Ot(r)[0]||R("Invalid scope")||{},function(t){var e=r.current||r.nativeElement||r;return Ot(t,e.querySelectorAll?e:e===r?R("Invalid scope")||a.createElement("div"):r)}}function eb(t){return t.sort(function(){return.5-Math.random()})}function fb(t){if(s(t))return t;var p=v(t)?t:{each:t},_=Yt(p.ease),m=p.from||0,g=parseFloat(p.base)||0,y={},e=0<m&&m<1,T=isNaN(m)||e,b=p.axis,w=m,x=m;return r(m)?w=x={center:.5,edges:.5,end:1}[m]||0:!e&&T&&(w=m[0],x=m[1]),function(t,e,r){var i,n,a,s,o,u,h,l,f,d=(r||p).length,c=y[d];if(!c){if(!(f="auto"===p.grid?0:(p.grid||[1,N])[1])){for(h=-N;h<(h=r[f++].getBoundingClientRect().left)&&f<d;);f<d&&f--}for(c=y[d]=[],i=T?Math.min(f,d)*w-.5:m%f,n=f===N?0:T?d*x/f-.5:m/f|0,l=N,u=h=0;u<d;u++)a=u%f-i,s=n-(u/f|0),c[u]=o=b?Math.abs("y"===b?s:a):G(a*a+s*s),h<o&&(h=o),o<l&&(l=o);"random"===m&&eb(c),c.max=h-l,c.min=l,c.v=d=(parseFloat(p.amount)||parseFloat(p.each)*(d<f?d-1:b?"y"===b?d/f:f:Math.max(f,d/f))||0)*("edges"===m?-1:1),c.b=d<0?g-d:g,c.u=Za(p.amount||p.each)||0,_=_&&d<0?jt(_):_}return d=(c[t]-c.min)/c.max||0,ja(c.b+(_?_(d):d)*c.v)+c.u}}function gb(i){var n=Math.pow(10,((i+"").split(".")[1]||"").length);return function(e){var r=ja(Math.round(parseFloat(e)/i)*i*n);return(r-r%1)/n+(t(e)?0:Za(e))}}function hb(h,e){var l,f,r=$(h);return!r&&v(h)&&(l=r=h.radius||N,h.values?(h=Ot(h.values),(f=!t(h[0]))&&(l*=l)):h=gb(h.increment)),Xa(e,r?s(h)?function(t){return f=h(t),Math.abs(f-t)<=l?f:t}:function(e){for(var r,i,n=parseFloat(f?e.x:e),a=parseFloat(f?e.y:0),s=N,o=0,u=h.length;u--;)(r=f?(r=h[u].x-n)*r+(i=h[u].y-a)*i:Math.abs(h[u]-n))<s&&(s=r,o=u);return o=!l||s<=l?h[o]:e,f||o===e||t(e)?o:o+Za(e)}:gb(h))}function ib(t,e,r,i){return Xa($(t)?!e:!0===r?!!(r=0):!i,function(){return $(t)?t[~~(Math.random()*t.length)]:(r=r||1e-5)&&(i=r<1?Math.pow(10,(r+"").length-2):1)&&Math.floor(Math.round((t-r/2+Math.random()*(e-t+.99*r))/r)*r*i)/i})}function mb(e,r,t){return Xa(t,function(t){return e[~~r(t)]})}function pb(t){for(var e,r,i,n,a=0,s="";~(e=t.indexOf("random(",a));)i=t.indexOf(")",e),n="["===t.charAt(e+7),r=t.substr(e+7,i-e-7).match(n?at:tt),s+=t.substr(a,e-a)+ib(n?r:+r[0],n?0:+r[1],+r[2]||1e-5),a=i+1;return s+t.substr(a,t.length-a)}function sb(t,e,r){var i,n,a,s=t.labels,o=N;for(i in s)(n=s[i]-e)<0==!!r&&n&&o>(n=Math.abs(n))&&(a=i,o=n);return a}function ub(t){return Aa(t),t.scrollTrigger&&t.scrollTrigger.kill(!!L),t.progress()<1&&Pt(t,"onInterrupt"),t}function xb(t){if(t)if(t=!t.name&&t.default||t,x()||t.headless){var e=t.name,r=s(t),i=e&&!r&&t.init?function(){this._props=[]}:t,n={init:T,render:ue,add:Vt,kill:de,modifier:he,rawVars:0},a={targetTest:0,get:0,getSetter:ie,aliases:{},register:0};if(Ft(),t!==i){if(pt[e])return;ra(i,ra(va(t,n),a)),yt(i.prototype,yt(n,va(t,a))),pt[i.prop=e]=i,t.targetTest&&(gt.push(i),ft[e]=1),e=("css"===e?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}S(e,i),t.register&&t.register(ze,i,ge)}else Ct.push(t)}function Ab(t,e,r){return(6*(t+=t<0?1:1<t?-1:0)<1?e+(r-e)*t*6:t<.5?r:3*t<2?e+(r-e)*(2/3-t)*6:e)*St+.5|0}function Bb(e,r,i){var n,a,s,o,u,h,l,f,d,c,p=e?t(e)?[e>>16,e>>8&St,e&St]:0:Dt.black;if(!p){if(","===e.substr(-1)&&(e=e.substr(0,e.length-1)),Dt[e])p=Dt[e];else if("#"===e.charAt(0)){if(e.length<6&&(e="#"+(n=e.charAt(1))+n+(a=e.charAt(2))+a+(s=e.charAt(3))+s+(5===e.length?e.charAt(4)+e.charAt(4):"")),9===e.length)return[(p=parseInt(e.substr(1,6),16))>>16,p>>8&St,p&St,parseInt(e.substr(7),16)/255];p=[(e=parseInt(e.substr(1),16))>>16,e>>8&St,e&St]}else if("hsl"===e.substr(0,3))if(p=c=e.match(tt),r){if(~e.indexOf("="))return p=e.match(et),i&&p.length<4&&(p[3]=1),p}else o=+p[0]%360/360,u=p[1]/100,n=2*(h=p[2]/100)-(a=h<=.5?h*(u+1):h+u-h*u),3<p.length&&(p[3]*=1),p[0]=Ab(o+1/3,n,a),p[1]=Ab(o,n,a),p[2]=Ab(o-1/3,n,a);else p=e.match(tt)||Dt.transparent;p=p.map(Number)}return r&&!c&&(n=p[0]/St,a=p[1]/St,s=p[2]/St,h=((l=Math.max(n,a,s))+(f=Math.min(n,a,s)))/2,l===f?o=u=0:(d=l-f,u=.5<h?d/(2-l-f):d/(l+f),o=l===n?(a-s)/d+(a<s?6:0):l===a?(s-n)/d+2:(n-a)/d+4,o*=60),p[0]=~~(o+.5),p[1]=~~(100*u+.5),p[2]=~~(100*h+.5)),i&&p.length<4&&(p[3]=1),p}function Cb(t){var r=[],i=[],n=-1;return t.split(zt).forEach(function(t){var e=t.match(rt)||[];r.push.apply(r,e),i.push(n+=e.length+1)}),r.c=i,r}function Db(t,e,r){var i,n,a,s,o="",u=(t+o).match(zt),h=e?"hsla(":"rgba(",l=0;if(!u)return t;if(u=u.map(function(t){return(t=Bb(t,e,1))&&h+(e?t[0]+","+t[1]+"%,"+t[2]+"%,"+t[3]:t.join(","))+")"}),r&&(a=Cb(t),(i=r.c).join(o)!==a.c.join(o)))for(s=(n=t.replace(zt,"1").split(rt)).length-1;l<s;l++)o+=n[l]+(~i.indexOf(l)?u.shift()||h+"0,0,0,0)":(a.length?a:u.length?u:r).shift());if(!n)for(s=(n=t.split(zt)).length-1;l<s;l++)o+=n[l]+u[l];return o+n[s]}function Gb(t){var e,r=t.join(" ");if(zt.lastIndex=0,zt.test(r))return e=Et.test(r),t[1]=Db(t[1],e),t[0]=Db(t[0],e,Cb(t[1])),!0}function Pb(t){var e=(t+"").split("("),r=Lt[e[0]];return r&&1<e.length&&r.config?r.config.apply(null,~t.indexOf("{")?[function _parseObjectInString(t){for(var e,r,i,n={},a=t.substr(1,t.length-3).split(":"),s=a[0],o=1,u=a.length;o<u;o++)r=a[o],e=o!==u-1?r.lastIndexOf(","):r.length,i=r.substr(0,e),n[s]=isNaN(i)?i.replace(Bt,"").trim():+i,s=r.substr(e+1).trim();return n}(e[1])]:function _valueInParentheses(t){var e=t.indexOf("(")+1,r=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<r?t.indexOf(")",r+1):r)}(t).split(",").map(pa)):Lt._CE&&It.test(t)?Lt._CE("",t):r}function Rb(t,e){for(var r,i=t._first;i;)i instanceof Qt?Rb(i,e):!i.vars.yoyoEase||i._yoyo&&i._repeat||i._yoyo===e||(i.timeline?Rb(i.timeline,e):(r=i._ease,i._ease=i._yEase,i._yEase=r,i._yoyo=e)),i=i._next}function Tb(t,e,r,i){void 0===r&&(r=function easeOut(t){return 1-e(1-t)}),void 0===i&&(i=function easeInOut(t){return t<.5?e(2*t)/2:1-e(2*(1-t))/2});var n,a={easeIn:e,easeOut:r,easeInOut:i};return ha(t,function(t){for(var e in Lt[t]=ot[t]=a,Lt[n=t.toLowerCase()]=r,a)Lt[n+("easeIn"===e?".in":"easeOut"===e?".out":".inOut")]=Lt[t+"."+e]=a[e]}),a}function Ub(e){return function(t){return t<.5?(1-e(1-2*t))/2:.5+e(2*(t-.5))/2}}function Vb(r,t,e){function Lm(t){return 1===t?1:i*Math.pow(2,-10*t)*K((t-a)*n)+1}var i=1<=t?t:1,n=(e||(r?.3:.45))/(t<1?t:1),a=n/q*(Math.asin(1/i)||0),s="out"===r?Lm:"in"===r?function(t){return 1-Lm(1-t)}:Ub(Lm);return n=q/n,s.config=function(t,e){return Vb(r,t,e)},s}function Wb(e,r){function Tm(t){return t?--t*t*((r+1)*t+r)+1:0}void 0===r&&(r=1.70158);var t="out"===e?Tm:"in"===e?function(t){return 1-Tm(1-t)}:Ub(Tm);return t.config=function(t){return Wb(e,t)},t}var F,L,l,I,h,n,a,i,o,f,d,c,p,_,m,g,b,M,k,O,A,C,D,z,E,B,j,Y,X={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Z={duration:.5,overwrite:!1,delay:0},N=1e8,U=1/N,q=2*Math.PI,V=q/4,W=0,G=Math.sqrt,H=Math.cos,K=Math.sin,J="function"==typeof ArrayBuffer&&ArrayBuffer.isView||function(){},$=Array.isArray,tt=/(?:-?\.?\d|\.)+/gi,et=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,rt=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,it=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,nt=/[+-]=-?[.\d]+/,at=/[^,'"\[\]\s]+/gi,st=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ot={},ut={suppressEvents:!0,isStart:!0,kill:!1},ht={suppressEvents:!0,kill:!1},lt={suppressEvents:!0},ft={},dt=[],ct={},pt={},_t={},mt=30,gt=[],vt="",yt=function _merge(t,e){for(var r in e)t[r]=e[r];return t},Tt=function _animationCycle(t,e){var r=Math.floor(t=ja(t/e));return t&&r===t?r-1:r},bt=function _isFromOrFromStart(t){var e=t.data;return"isFromStart"===e||"isStart"===e},wt={_start:0,endTime:T,totalDuration:T},xt=function _parsePosition(t,e,i){var n,a,s,o=t.labels,u=t._recent||wt,h=t.duration()>=N?u.endTime(!1):t._dur;return r(e)&&(isNaN(e)||e in o)?(a=e.charAt(0),s="%"===e.substr(-1),n=e.indexOf("="),"<"===a||">"===a?(0<=n&&(e=e.replace(/=/,"")),("<"===a?u._start:u.endTime(0<=u._repeat))+(parseFloat(e.substr(1))||0)*(s?(n<0?u:i).totalDuration()/100:1)):n<0?(e in o||(o[e]=h),o[e]):(a=parseFloat(e.charAt(n-1)+e.substr(n+1)),s&&i&&(a=a/100*($(i)?i[0]:i).totalDuration()),1<n?_parsePosition(t,e.substr(0,n-1),i)+a:h+a)):null==e?h:+e},Mt=function _clamp(t,e,r){return r<t?t:e<r?e:r},kt=[].slice,Ot=function toArray(t,e,i){return l&&!e&&l.selector?l.selector(t):!r(t)||i||!n&&Ft()?$(t)?function _flatten(t,e,i){return void 0===i&&(i=[]),t.forEach(function(t){return r(t)&&!e||ab(t,1)?i.push.apply(i,Ot(t)):i.push(t)})||i}(t,i):ab(t)?kt.call(t,0):t?[t]:[]:kt.call((e||a).querySelectorAll(t),0)},At=function mapRange(e,t,r,i,n){var a=t-e,s=i-r;return Xa(n,function(t){return r+((t-e)/a*s||0)})},Pt=function _callback(t,e,r){var i,n,a,s=t.vars,o=s[e],u=l,h=t._ctx;if(o)return i=s[e+"Params"],n=s.callbackScope||t,r&&dt.length&&ma(),h&&(l=h),a=i?o.apply(n,i):o.call(n),l=u,a},Ct=[],St=255,Dt={aqua:[0,St,St],lime:[0,St,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,St],navy:[0,0,128],white:[St,St,St],olive:[128,128,0],yellow:[St,St,0],orange:[St,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[St,0,0],pink:[St,192,203],cyan:[0,St,St],transparent:[St,St,St,0]},zt=function(){var t,e="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b";for(t in Dt)e+="|"+t+"\\b";return new RegExp(e+")","gi")}(),Et=/hsl[a]?\(/,Rt=(k=Date.now,O=500,A=33,C=k(),D=C,E=z=1e3/240,g={time:0,frame:0,tick:function tick(){Al(!0)},deltaRatio:function deltaRatio(t){return b/(1e3/(t||60))},wake:function wake(){o&&(!n&&x()&&(h=n=window,a=h.document||{},ot.gsap=ze,(h.gsapVersions||(h.gsapVersions=[])).push(ze.version),P(i||h.GreenSockGlobals||!h.gsap&&h||{}),Ct.forEach(xb)),m="undefined"!=typeof requestAnimationFrame&&requestAnimationFrame,p&&g.sleep(),_=m||function(t){return setTimeout(t,E-1e3*g.time+1|0)},c=1,Al(2))},sleep:function sleep(){(m?cancelAnimationFrame:clearTimeout)(p),c=0,_=T},lagSmoothing:function lagSmoothing(t,e){O=t||1/0,A=Math.min(e||33,O)},fps:function fps(t){z=1e3/(t||240),E=1e3*g.time+z},add:function add(n,t,e){var a=t?function(t,e,r,i){n(t,e,r,i),g.remove(a)}:n;return g.remove(n),B[e?"unshift":"push"](a),Ft(),a},remove:function remove(t,e){~(e=B.indexOf(t))&&B.splice(e,1)&&e<=M&&M--},_listeners:B=[]}),Ft=function _wake(){return!c&&Rt.wake()},Lt={},It=/^[\d.\-M][\d.\-,\s]/,Bt=/["']/g,jt=function _invertEase(e){return function(t){return 1-e(1-t)}},Yt=function _parseEase(t,e){return t&&(s(t)?t:Lt[t]||Pb(t))||e};function Al(t){var e,r,i,n,a=k()-D,s=!0===t;if((O<a||a<0)&&(C+=a-A),(0<(e=(i=(D+=a)-C)-E)||s)&&(n=++g.frame,b=i-1e3*g.time,g.time=i/=1e3,E+=e+(z<=e?4:z-e),r=1),s||(p=_(Al)),r)for(M=0;M<B.length;M++)B[M](i,b,n,t)}function jn(t){return t<Y?j*t*t:t<.7272727272727273?j*Math.pow(t-1.5/2.75,2)+.75:t<.9090909090909092?j*(t-=2.25/2.75)*t+.9375:j*Math.pow(t-2.625/2.75,2)+.984375}ha("Linear,Quad,Cubic,Quart,Quint,Strong",function(t,e){var r=e<5?e+1:e;Tb(t+",Power"+(r-1),e?function(t){return Math.pow(t,r)}:function(t){return t},function(t){return 1-Math.pow(1-t,r)},function(t){return t<.5?Math.pow(2*t,r)/2:1-Math.pow(2*(1-t),r)/2})}),Lt.Linear.easeNone=Lt.none=Lt.Linear.easeIn,Tb("Elastic",Vb("in"),Vb("out"),Vb()),j=7.5625,Y=1/2.75,Tb("Bounce",function(t){return 1-jn(1-t)},jn),Tb("Expo",function(t){return Math.pow(2,10*(t-1))*t+t*t*t*t*t*t*(1-t)}),Tb("Circ",function(t){return-(G(1-t*t)-1)}),Tb("Sine",function(t){return 1===t?1:1-H(t*V)}),Tb("Back",Wb("in"),Wb("out"),Wb()),Lt.SteppedEase=Lt.steps=ot.SteppedEase={config:function config(t,e){void 0===t&&(t=1);var r=1/t,i=t+(e?0:1),n=e?1:0;return function(t){return((i*Mt(0,.99999999,t)|0)+n)*r}}},Z.ease=Lt["quad.out"],ha("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(t){return vt+=t+","+t+"Params,"});var Xt,Zt=function GSCache(t,e){this.id=W++,(t._gsap=this).target=t,this.harness=e,this.get=e?e.get:ga,this.set=e?e.getSetter:ie},Nt=((Xt=Animation.prototype).delay=function delay(t){return t||0===t?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+t-this._delay),this._delay=t,this):this._delay},Xt.duration=function duration(t){return arguments.length?this.totalDuration(0<this._repeat?t+(t+this._rDelay)*this._repeat:t):this.totalDuration()&&this._dur},Xt.totalDuration=function totalDuration(t){return arguments.length?(this._dirty=0,Sa(this,this._repeat<0?t:(t-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},Xt.totalTime=function totalTime(t,e){if(Ft(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Ja(this,t),!r._dp||r.parent||Ka(r,this);r&&r.parent;)r.parent._time!==r._start+(0<=r._ts?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(0<this._ts&&t<this._tDur||this._ts<0&&0<t||!this._tDur&&!t)&&La(this._dp,this,this._start-this._delay)}return(this._tTime!==t||!this._dur&&!e||this._initted&&Math.abs(this._zTime)===U||!t&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=t),oa(this,t,e)),this},Xt.time=function time(t,e){return arguments.length?this.totalTime(Math.min(this.totalDuration(),t+Fa(this))%(this._dur+this._rDelay)||(t?this._dur:0),e):this._time},Xt.totalProgress=function totalProgress(t,e){return arguments.length?this.totalTime(this.totalDuration()*t,e):this.totalDuration()?Math.min(1,this._tTime/this._tDur):0<=this.rawTime()&&this._initted?1:0},Xt.progress=function progress(t,e){return arguments.length?this.totalTime(this.duration()*(!this._yoyo||1&this.iteration()?t:1-t)+Fa(this),e):this.duration()?Math.min(1,this._time/this._dur):0<this.rawTime()?1:0},Xt.iteration=function iteration(t,e){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(t-1)*r,e):this._repeat?Tt(this._tTime,r)+1:1},Xt.timeScale=function timeScale(t,e){if(!arguments.length)return this._rts===-U?0:this._rts;if(this._rts===t)return this;var r=this.parent&&this._ts?Ha(this.parent._time,this):this._tTime;return this._rts=+t||0,this._ts=this._ps||t===-U?0:this._rts,this.totalTime(Mt(-Math.abs(this._delay),this.totalDuration(),r),!1!==e),Ia(this),function _recacheAncestors(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t}(this)},Xt.paused=function paused(t){return arguments.length?(this._ps!==t&&((this._ps=t)?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Ft(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,1===this.progress()&&Math.abs(this._zTime)!==U&&(this._tTime-=U)))),this):this._ps},Xt.startTime=function startTime(t){if(arguments.length){this._start=t;var e=this.parent||this._dp;return!e||!e._sort&&this.parent||La(e,this,t-this._delay),this}return this._start},Xt.endTime=function endTime(t){return this._start+(w(t)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},Xt.rawTime=function rawTime(t){var e=this.parent||this._dp;return e?t&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ha(e.rawTime(t),this):this._tTime:this._tTime},Xt.revert=function revert(t){void 0===t&&(t=lt);var e=L;return L=t,na(this)&&(this.timeline&&this.timeline.revert(t),this.totalTime(-.01,t.suppressEvents)),"nested"!==this.data&&!1!==t.kill&&this.kill(),L=e,this},Xt.globalTime=function globalTime(t){for(var e=this,r=arguments.length?t:e.rawTime();e;)r=e._start+r/(Math.abs(e._ts)||1),e=e._dp;return!this.parent&&this._sat?this._sat.globalTime(t):r},Xt.repeat=function repeat(t){return arguments.length?(this._repeat=t===1/0?-2:t,Ta(this)):-2===this._repeat?1/0:this._repeat},Xt.repeatDelay=function repeatDelay(t){if(arguments.length){var e=this._time;return this._rDelay=t,Ta(this),e?this.time(e):this}return this._rDelay},Xt.yoyo=function yoyo(t){return arguments.length?(this._yoyo=t,this):this._yoyo},Xt.seek=function seek(t,e){return this.totalTime(xt(this,t),w(e))},Xt.restart=function restart(t,e){return this.play().totalTime(t?-this._delay:0,w(e)),this._dur||(this._zTime=-U),this},Xt.play=function play(t,e){return null!=t&&this.seek(t,e),this.reversed(!1).paused(!1)},Xt.reverse=function reverse(t,e){return null!=t&&this.seek(t||this.totalDuration(),e),this.reversed(!0).paused(!1)},Xt.pause=function pause(t,e){return null!=t&&this.seek(t,e),this.paused(!0)},Xt.resume=function resume(){return this.paused(!1)},Xt.reversed=function reversed(t){return arguments.length?(!!t!==this.reversed()&&this.timeScale(-this._rts||(t?-U:0)),this):this._rts<0},Xt.invalidate=function invalidate(){return this._initted=this._act=0,this._zTime=-U,this},Xt.isActive=function isActive(){var t,e=this.parent||this._dp,r=this._start;return!(e&&!(this._ts&&this._initted&&e.isActive()&&(t=e.rawTime(!0))>=r&&t<this.endTime(!0)-U))},Xt.eventCallback=function eventCallback(t,e,r){var i=this.vars;return 1<arguments.length?(e?(i[t]=e,r&&(i[t+"Params"]=r),"onUpdate"===t&&(this._onUpdate=e)):delete i[t],this):i[t]},Xt.then=function then(t){var i=this;return new Promise(function(e){function Eo(){var t=i.then;i.then=null,s(r)&&(r=r(i))&&(r.then||r===i)&&(i.then=t),e(r),i.then=t}var r=s(t)?t:qa;i._initted&&1===i.totalProgress()&&0<=i._ts||!i._tTime&&i._ts<0?Eo():i._prom=Eo})},Xt.kill=function kill(){ub(this)},Animation);function Animation(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Sa(this,+t.duration,1,1),this.data=t.data,l&&(this._ctx=l).data.push(this),c||Rt.wake()}ra(Nt.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-U,_prom:0,_ps:!1,_rts:1});var Qt=function(i){function Timeline(t,e){var r;return void 0===t&&(t={}),(r=i.call(this,t)||this).labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=w(t.sortChildren),I&&La(t.parent||I,_assertThisInitialized(r),e),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&Ma(_assertThisInitialized(r),t.scrollTrigger),r}_inheritsLoose(Timeline,i);var e=Timeline.prototype;return e.to=function to(t,e,r){return Wa(0,arguments,this),this},e.from=function from(t,e,r){return Wa(1,arguments,this),this},e.fromTo=function fromTo(t,e,r,i){return Wa(2,arguments,this),this},e.set=function set(t,e,r){return e.duration=0,e.parent=this,wa(e).repeatDelay||(e.repeat=0),e.immediateRender=!!e.immediateRender,new Jt(t,e,xt(this,r),1),this},e.call=function call(t,e,r){return La(this,Jt.delayedCall(0,t,e),r)},e.staggerTo=function staggerTo(t,e,r,i,n,a,s){return r.duration=e,r.stagger=r.stagger||i,r.onComplete=a,r.onCompleteParams=s,r.parent=this,new Jt(t,r,xt(this,n)),this},e.staggerFrom=function staggerFrom(t,e,r,i,n,a,s){return r.runBackwards=1,wa(r).immediateRender=w(r.immediateRender),this.staggerTo(t,e,r,i,n,a,s)},e.staggerFromTo=function staggerFromTo(t,e,r,i,n,a,s,o){return i.startAt=r,wa(i).immediateRender=w(i.immediateRender),this.staggerTo(t,e,i,n,a,s,o)},e.render=function render(t,e,r){var i,n,a,s,o,u,h,l,f,d,c,p,_=this._time,m=this._dirty?this.totalDuration():this._tDur,g=this._dur,v=t<=0?0:ja(t),y=this._zTime<0!=t<0&&(this._initted||!g);if(this!==I&&m<v&&0<=t&&(v=m),v!==this._tTime||r||y){if(_!==this._time&&g&&(v+=this._time-_,t+=this._time-_),i=v,f=this._start,u=!(l=this._ts),y&&(g||(_=this._zTime),!t&&e||(this._zTime=t)),this._repeat){if(c=this._yoyo,o=g+this._rDelay,this._repeat<-1&&t<0)return this.totalTime(100*o+t,e,r);if(i=ja(v%o),v===m?(s=this._repeat,i=g):((s=~~(d=ja(v/o)))&&s===d&&(i=g,s--),g<i&&(i=g)),d=Tt(this._tTime,o),!_&&this._tTime&&d!==s&&this._tTime-d*o-this._dur<=0&&(d=s),c&&1&s&&(i=g-i,p=1),s!==d&&!this._lock){var T=c&&1&d,b=T===(c&&1&s);if(s<d&&(T=!T),_=T?0:v%g?g:v,this._lock=1,this.render(_||(p?0:ja(s*o)),e,!g)._lock=0,this._tTime=v,!e&&this.parent&&Pt(this,"onRepeat"),this.vars.repeatRefresh&&!p&&(this.invalidate()._lock=1),_&&_!==this._time||u!=!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(g=this._dur,m=this._tDur,b&&(this._lock=2,_=T?g:-1e-4,this.render(_,!0),this.vars.repeatRefresh&&!p&&this.invalidate()),this._lock=0,!this._ts&&!u)return this;Rb(this,p)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(h=function _findNextPauseTween(t,e,r){var i;if(e<r)for(i=t._first;i&&i._start<=r;){if("isPause"===i.data&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=r;){if("isPause"===i.data&&i._start<e)return i;i=i._prev}}(this,ja(_),ja(i)))&&(v-=i-(i=h._start)),this._tTime=v,this._time=i,this._act=!l,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=t,_=0),!_&&v&&!e&&!d&&(Pt(this,"onStart"),this._tTime!==v))return this;if(_<=i&&0<=t)for(n=this._first;n;){if(a=n._next,(n._act||i>=n._start)&&n._ts&&h!==n){if(n.parent!==this)return this.render(t,e,r);if(n.render(0<n._ts?(i-n._start)*n._ts:(n._dirty?n.totalDuration():n._tDur)+(i-n._start)*n._ts,e,r),i!==this._time||!this._ts&&!u){h=0,a&&(v+=this._zTime=-U);break}}n=a}else{n=this._last;for(var w=t<0?t:i;n;){if(a=n._prev,(n._act||w<=n._end)&&n._ts&&h!==n){if(n.parent!==this)return this.render(t,e,r);if(n.render(0<n._ts?(w-n._start)*n._ts:(n._dirty?n.totalDuration():n._tDur)+(w-n._start)*n._ts,e,r||L&&na(n)),i!==this._time||!this._ts&&!u){h=0,a&&(v+=this._zTime=w?-U:U);break}}n=a}}if(h&&!e&&(this.pause(),h.render(_<=i?0:-U)._zTime=_<=i?1:-1,this._ts))return this._start=f,Ia(this),this.render(t,e,r);this._onUpdate&&!e&&Pt(this,"onUpdate",!0),(v===m&&this._tTime>=this.totalDuration()||!v&&_)&&(f!==this._start&&Math.abs(l)===Math.abs(this._ts)||this._lock||(!t&&g||!(v===m&&0<this._ts||!v&&this._ts<0)||Aa(this,1),e||t<0&&!_||!v&&!_&&m||(Pt(this,v===m&&0<=t?"onComplete":"onReverseComplete",!0),!this._prom||v<m&&0<this.timeScale()||this._prom())))}return this},e.add=function add(e,i){var n=this;if(t(i)||(i=xt(this,i,e)),!(e instanceof Nt)){if($(e))return e.forEach(function(t){return n.add(t,i)}),this;if(r(e))return this.addLabel(e,i);if(!s(e))return this;e=Jt.delayedCall(0,e)}return this!==e?La(this,e,i):this},e.getChildren=function getChildren(t,e,r,i){void 0===t&&(t=!0),void 0===e&&(e=!0),void 0===r&&(r=!0),void 0===i&&(i=-N);for(var n=[],a=this._first;a;)a._start>=i&&(a instanceof Jt?e&&n.push(a):(r&&n.push(a),t&&n.push.apply(n,a.getChildren(!0,e,r)))),a=a._next;return n},e.getById=function getById(t){for(var e=this.getChildren(1,1,1),r=e.length;r--;)if(e[r].vars.id===t)return e[r]},e.remove=function remove(t){return r(t)?this.removeLabel(t):s(t)?this.killTweensOf(t):(t.parent===this&&za(this,t),t===this._recent&&(this._recent=this._last),Ba(this))},e.totalTime=function totalTime(t,e){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ja(Rt.time-(0<this._ts?t/this._ts:(this.totalDuration()-t)/-this._ts))),i.prototype.totalTime.call(this,t,e),this._forcing=0,this):this._tTime},e.addLabel=function addLabel(t,e){return this.labels[t]=xt(this,e),this},e.removeLabel=function removeLabel(t){return delete this.labels[t],this},e.addPause=function addPause(t,e,r){var i=Jt.delayedCall(0,e||T,r);return i.data="isPause",this._hasPause=1,La(this,i,xt(this,t))},e.removePause=function removePause(t){var e=this._first;for(t=xt(this,t);e;)e._start===t&&"isPause"===e.data&&Aa(e),e=e._next},e.killTweensOf=function killTweensOf(t,e,r){for(var i=this.getTweensOf(t,r),n=i.length;n--;)Ut!==i[n]&&i[n].kill(t,e);return this},e.getTweensOf=function getTweensOf(e,r){for(var i,n=[],a=Ot(e),s=this._first,o=t(r);s;)s instanceof Jt?la(s._targets,a)&&(o?(!Ut||s._initted&&s._ts)&&s.globalTime(0)<=r&&s.globalTime(s.totalDuration())>r:!r||s.isActive())&&n.push(s):(i=s.getTweensOf(a,r)).length&&n.push.apply(n,i),s=s._next;return n},e.tweenTo=function tweenTo(t,e){e=e||{};var r,i=this,n=xt(i,t),a=e.startAt,s=e.onStart,o=e.onStartParams,u=e.immediateRender,h=Jt.to(i,ra({ease:e.ease||"none",lazy:!1,immediateRender:!1,time:n,overwrite:"auto",duration:e.duration||Math.abs((n-(a&&"time"in a?a.time:i._time))/i.timeScale())||U,onStart:function onStart(){if(i.pause(),!r){var t=e.duration||Math.abs((n-(a&&"time"in a?a.time:i._time))/i.timeScale());h._dur!==t&&Sa(h,t,0,1).render(h._time,!0,!0),r=1}s&&s.apply(h,o||[])}},e));return u?h.render(0):h},e.tweenFromTo=function tweenFromTo(t,e,r){return this.tweenTo(e,ra({startAt:{time:xt(this,t)}},r))},e.recent=function recent(){return this._recent},e.nextLabel=function nextLabel(t){return void 0===t&&(t=this._time),sb(this,xt(this,t))},e.previousLabel=function previousLabel(t){return void 0===t&&(t=this._time),sb(this,xt(this,t),1)},e.currentLabel=function currentLabel(t){return arguments.length?this.seek(t,!0):this.previousLabel(this._time+U)},e.shiftChildren=function shiftChildren(t,e,r){void 0===r&&(r=0);for(var i,n=this._first,a=this.labels;n;)n._start>=r&&(n._start+=t,n._end+=t),n=n._next;if(e)for(i in a)a[i]>=r&&(a[i]+=t);return Ba(this)},e.invalidate=function invalidate(t){var e=this._first;for(this._lock=0;e;)e.invalidate(t),e=e._next;return i.prototype.invalidate.call(this,t)},e.clear=function clear(t){void 0===t&&(t=!0);for(var e,r=this._first;r;)e=r._next,this.remove(r),r=e;return this._dp&&(this._time=this._tTime=this._pTime=0),t&&(this.labels={}),Ba(this)},e.totalDuration=function totalDuration(t){var e,r,i,n=0,a=this,s=a._last,o=N;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-t:t));if(a._dirty){for(i=a.parent;s;)e=s._prev,s._dirty&&s.totalDuration(),o<(r=s._start)&&a._sort&&s._ts&&!a._lock?(a._lock=1,La(a,s,r-s._delay,1)._lock=0):o=r,r<0&&s._ts&&(n-=r,(!i&&!a._dp||i&&i.smoothChildTiming)&&(a._start+=r/a._ts,a._time-=r,a._tTime-=r),a.shiftChildren(-r,!1,-Infinity),o=0),s._end>n&&s._ts&&(n=s._end),s=e;Sa(a,a===I&&a._time>n?a._time:n,1,1),a._dirty=0}return a._tDur},Timeline.updateRoot=function updateRoot(t){if(I._ts&&(oa(I,Ha(t,I)),f=Rt.frame),Rt.frame>=mt){mt+=X.autoSleep||120;var e=I._first;if((!e||!e._ts)&&X.autoSleep&&Rt._listeners.length<2){for(;e&&!e._ts;)e=e._next;e||Rt.sleep()}}},Timeline}(Nt);ra(Qt.prototype,{_lock:0,_hasPause:0,_forcing:0});function bc(t,e,i,n,a,o){var u,h,l,f;if(pt[t]&&!1!==(u=new pt[t]).init(a,u.rawVars?e[t]:function _processVars(t,e,i,n,a){if(s(t)&&(t=Gt(t,a,e,i,n)),!v(t)||t.style&&t.nodeType||$(t)||J(t))return r(t)?Gt(t,a,e,i,n):t;var o,u={};for(o in t)u[o]=Gt(t[o],a,e,i,n);return u}(e[t],n,a,o,i),i,n,o)&&(i._pt=h=new ge(i._pt,a,t,0,1,u.render,u,0,u.priority),i!==d))for(l=i._ptLookup[i._targets.indexOf(a)],f=u._props.length;f--;)l[u._props[f]]=h;return u}function hc(t,r,e,i){var n,a,s=r.ease||i||"power1.inOut";if($(r))a=e[t]||(e[t]=[]),r.forEach(function(t,e){return a.push({t:e/(r.length-1)*100,v:t,e:s})});else for(n in r)a=e[n]||(e[n]=[]),"ease"===n||a.push({t:parseFloat(t),v:r[n],e:s})}var Ut,qt,Vt=function _addPropTween(t,e,i,n,a,o,u,h,l,f){s(n)&&(n=n(a||0,t,o));var d,c=t[e],p="get"!==i?i:s(c)?l?t[e.indexOf("set")||!s(t["get"+e.substr(3)])?e:"get"+e.substr(3)](l):t[e]():c,_=s(c)?l?re:te:$t;if(r(n)&&(~n.indexOf("random(")&&(n=pb(n)),"="===n.charAt(1)&&(!(d=ka(p,n)+(Za(p)||0))&&0!==d||(n=d))),!f||p!==n||qt)return isNaN(p*n)||""===n?(c||e in t||Q(e,n),function _addComplexStringPropTween(t,e,r,i,n,a,s){var o,u,h,l,f,d,c,p,_=new ge(this._pt,t,e,0,1,oe,null,n),m=0,g=0;for(_.b=r,_.e=i,r+="",(c=~(i+="").indexOf("random("))&&(i=pb(i)),a&&(a(p=[r,i],t,e),r=p[0],i=p[1]),u=r.match(it)||[];o=it.exec(i);)l=o[0],f=i.substring(m,o.index),h?h=(h+1)%5:"rgba("===f.substr(-5)&&(h=1),l!==u[g++]&&(d=parseFloat(u[g-1])||0,_._pt={_next:_._pt,p:f||1===g?f:",",s:d,c:"="===l.charAt(1)?ka(d,l)-d:parseFloat(l)-d,m:h&&h<4?Math.round:0},m=it.lastIndex);return _.c=m<i.length?i.substring(m,i.length):"",_.fp=s,(nt.test(i)||c)&&(_.e=0),this._pt=_}.call(this,t,e,p,n,_,h||X.stringFilter,l)):(d=new ge(this._pt,t,e,+p||0,n-(p||0),"boolean"==typeof c?se:ne,0,_),l&&(d.fp=l),u&&d.modifier(u,this,t),this._pt=d)},Wt=function _initTween(t,e,r){var i,n,a,s,o,u,h,l,f,d,c,p,_,m=t.vars,g=m.ease,v=m.startAt,y=m.immediateRender,T=m.lazy,b=m.onUpdate,x=m.runBackwards,M=m.yoyoEase,k=m.keyframes,O=m.autoRevert,A=t._dur,P=t._startAt,C=t._targets,S=t.parent,D=S&&"nested"===S.data?S.vars.targets:C,z="auto"===t._overwrite&&!F,E=t.timeline;if(!E||k&&g||(g="none"),t._ease=Yt(g,Z.ease),t._yEase=M?jt(Yt(!0===M?g:M,Z.ease)):0,M&&t._yoyo&&!t._repeat&&(M=t._yEase,t._yEase=t._ease,t._ease=M),t._from=!E&&!!m.runBackwards,!E||k&&!m.stagger){if(p=(l=C[0]?fa(C[0]).harness:0)&&m[l.prop],i=va(m,ft),P&&(P._zTime<0&&P.progress(1),e<0&&x&&y&&!O?P.render(-1,!0):P.revert(x&&A?ht:ut),P._lazy=0),v){if(Aa(t._startAt=Jt.set(C,ra({data:"isStart",overwrite:!1,parent:S,immediateRender:!0,lazy:!P&&w(T),startAt:null,delay:0,onUpdate:b&&function(){return Pt(t,"onUpdate")},stagger:0},v))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(L||!y&&!O)&&t._startAt.revert(ht),y&&A&&e<=0&&r<=0)return void(e&&(t._zTime=e))}else if(x&&A&&!P)if(e&&(y=!1),a=ra({overwrite:!1,data:"isFromStart",lazy:y&&!P&&w(T),immediateRender:y,stagger:0,parent:S},i),p&&(a[l.prop]=p),Aa(t._startAt=Jt.set(C,a)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(L?t._startAt.revert(ht):t._startAt.render(-1,!0)),t._zTime=e,y){if(!e)return}else _initTween(t._startAt,U,U);for(t._pt=t._ptCache=0,T=A&&w(T)||T&&!A,n=0;n<C.length;n++){if(h=(o=C[n])._gsap||ea(C)[n]._gsap,t._ptLookup[n]=d={},ct[h.id]&&dt.length&&ma(),c=D===C?n:D.indexOf(o),l&&!1!==(f=new l).init(o,p||i,t,c,D)&&(t._pt=s=new ge(t._pt,o,f.name,0,1,f.render,f,0,f.priority),f._props.forEach(function(t){d[t]=s}),f.priority&&(u=1)),!l||p)for(a in i)pt[a]&&(f=bc(a,i,t,c,o,D))?f.priority&&(u=1):d[a]=s=Vt.call(t,o,a,"get",i[a],c,D,0,m.stringFilter);t._op&&t._op[n]&&t.kill(o,t._op[n]),z&&t._pt&&(Ut=t,I.killTweensOf(o,d,t.globalTime(e)),_=!t.parent,Ut=0),t._pt&&T&&(ct[h.id]=1)}u&&_e(t),t._onInit&&t._onInit(t)}t._onUpdate=b,t._initted=(!t._op||t._pt)&&!_,k&&e<=0&&E.render(N,!0,!0)},Gt=function _parseFuncOrString(t,e,i,n,a){return s(t)?t.call(e,i,n,a):r(t)&&~t.indexOf("random(")?pb(t):t},Ht=vt+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Kt={};ha(Ht+",id,stagger,delay,duration,paused,scrollTrigger",function(t){return Kt[t]=1});var Jt=function(E){function Tween(e,r,i,n){var a;"number"==typeof r&&(i.duration=r,r=i,i=null);var s,o,u,h,l,f,d,c,p=(a=E.call(this,n?r:wa(r))||this).vars,_=p.duration,m=p.delay,g=p.immediateRender,T=p.stagger,b=p.overwrite,x=p.keyframes,M=p.defaults,k=p.scrollTrigger,O=p.yoyoEase,A=r.parent||I,P=($(e)||J(e)?t(e[0]):"length"in r)?[e]:Ot(e);if(a._targets=P.length?ea(P):R("GSAP target "+e+" not found. https://gsap.com",!X.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=b,x||T||y(_)||y(m)){if(r=a.vars,(s=a.timeline=new Qt({data:"nested",defaults:M||{},targets:A&&"nested"===A.data?A.vars.targets:P})).kill(),s.parent=s._dp=_assertThisInitialized(a),s._start=0,T||y(_)||y(m)){if(h=P.length,d=T&&fb(T),v(T))for(l in T)~Ht.indexOf(l)&&((c=c||{})[l]=T[l]);for(o=0;o<h;o++)(u=va(r,Kt)).stagger=0,O&&(u.yoyoEase=O),c&&yt(u,c),f=P[o],u.duration=+Gt(_,_assertThisInitialized(a),o,f,P),u.delay=(+Gt(m,_assertThisInitialized(a),o,f,P)||0)-a._delay,!T&&1===h&&u.delay&&(a._delay=m=u.delay,a._start+=m,u.delay=0),s.to(f,u,d?d(o,f,P):0),s._ease=Lt.none;s.duration()?_=m=0:a.timeline=0}else if(x){wa(ra(s.vars.defaults,{ease:"none"})),s._ease=Yt(x.ease||r.ease||"none");var C,S,D,z=0;if($(x))x.forEach(function(t){return s.to(P,t,">")}),s.duration();else{for(l in u={},x)"ease"===l||"easeEach"===l||hc(l,x[l],u,x.easeEach);for(l in u)for(C=u[l].sort(function(t,e){return t.t-e.t}),o=z=0;o<C.length;o++)(D={ease:(S=C[o]).e,duration:(S.t-(o?C[o-1].t:0))/100*_})[l]=S.v,s.to(P,D,z),z+=D.duration;s.duration()<_&&s.to({},{duration:_-s.duration()})}}_||a.duration(_=s.duration())}else a.timeline=0;return!0!==b||F||(Ut=_assertThisInitialized(a),I.killTweensOf(P),Ut=0),La(A,_assertThisInitialized(a),i),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(g||!_&&!x&&a._start===ja(A._time)&&w(g)&&function _hasNoPausedAncestors(t){return!t||t._ts&&_hasNoPausedAncestors(t.parent)}(_assertThisInitialized(a))&&"nested"!==A.data)&&(a._tTime=-U,a.render(Math.max(0,-m)||0)),k&&Ma(_assertThisInitialized(a),k),a}_inheritsLoose(Tween,E);var e=Tween.prototype;return e.render=function render(t,e,r){var i,n,a,s,o,u,h,l,f,d=this._time,c=this._tDur,p=this._dur,_=t<0,m=c-U<t&&!_?c:t<U?0:t;if(p){if(m!==this._tTime||!t||r||!this._initted&&this._tTime||this._startAt&&this._zTime<0!=_||this._lazy){if(i=m,l=this.timeline,this._repeat){if(s=p+this._rDelay,this._repeat<-1&&_)return this.totalTime(100*s+t,e,r);if(i=ja(m%s),m===c?(a=this._repeat,i=p):(a=~~(o=ja(m/s)))&&a===o?(i=p,a--):p<i&&(i=p),(u=this._yoyo&&1&a)&&(f=this._yEase,i=p-i),o=Tt(this._tTime,s),i===d&&!r&&this._initted&&a===o)return this._tTime=m,this;a!==o&&(l&&this._yEase&&Rb(l,u),this.vars.repeatRefresh&&!u&&!this._lock&&i!==s&&this._initted&&(this._lock=r=1,this.render(ja(s*a),!0).invalidate()._lock=0))}if(!this._initted){if(Na(this,_?t:i,r,e,m))return this._tTime=0,this;if(!(d===this._time||r&&this.vars.repeatRefresh&&a!==o))return this;if(p!==this._dur)return this.render(t,e,r)}if(this._tTime=m,this._time=i,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=h=(f||this._ease)(i/p),this._from&&(this.ratio=h=1-h),!d&&m&&!e&&!o&&(Pt(this,"onStart"),this._tTime!==m))return this;for(n=this._pt;n;)n.r(h,n.d),n=n._next;l&&l.render(t<0?t:l._dur*l._ease(i/this._dur),e,r)||this._startAt&&(this._zTime=t),this._onUpdate&&!e&&(_&&Da(this,t,0,r),Pt(this,"onUpdate")),this._repeat&&a!==o&&this.vars.onRepeat&&!e&&this.parent&&Pt(this,"onRepeat"),m!==this._tDur&&m||this._tTime!==m||(_&&!this._onUpdate&&Da(this,t,0,!0),!t&&p||!(m===this._tDur&&0<this._ts||!m&&this._ts<0)||Aa(this,1),e||_&&!d||!(m||d||u)||(Pt(this,m===c?"onComplete":"onReverseComplete",!0),!this._prom||m<c&&0<this.timeScale()||this._prom()))}}else!function _renderZeroDurationTween(t,e,r,i){var n,a,s,o=t.ratio,u=e<0||!e&&(!t._start&&function _parentPlayheadIsBeforeStart(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||_parentPlayheadIsBeforeStart(e))}(t)&&(t._initted||!bt(t))||(t._ts<0||t._dp._ts<0)&&!bt(t))?0:1,h=t._rDelay,l=0;if(h&&t._repeat&&(l=Mt(0,t._tDur,e),a=Tt(l,h),t._yoyo&&1&a&&(u=1-u),a!==Tt(t._tTime,h)&&(o=1-u,t.vars.repeatRefresh&&t._initted&&t.invalidate())),u!==o||L||i||t._zTime===U||!e&&t._zTime){if(!t._initted&&Na(t,e,i,r,l))return;for(s=t._zTime,t._zTime=e||(r?U:0),r=r||e&&!s,t.ratio=u,t._from&&(u=1-u),t._time=0,t._tTime=l,n=t._pt;n;)n.r(u,n.d),n=n._next;e<0&&Da(t,e,0,!0),t._onUpdate&&!r&&Pt(t,"onUpdate"),l&&t._repeat&&!r&&t.parent&&Pt(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===u&&(u&&Aa(t,1),r||L||(Pt(t,u?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)}(this,t,e,r);return this},e.targets=function targets(){return this._targets},e.invalidate=function invalidate(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),E.prototype.invalidate.call(this,t)},e.resetTo=function resetTo(t,e,r,i,n){c||Rt.wake(),this._ts||this.play();var a,s=Math.min(this._dur,(this._dp._time-this._start)*this._ts);return this._initted||Wt(this,s),a=this._ease(s/this._dur),function _updatePropTweens(t,e,r,i,n,a,s,o){var u,h,l,f,d=(t._pt&&t._ptCache||(t._ptCache={}))[e];if(!d)for(d=t._ptCache[e]=[],l=t._ptLookup,f=t._targets.length;f--;){if((u=l[f][e])&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return qt=1,t.vars[e]="+=0",Wt(t,s),qt=0,o?R(e+" not eligible for reset"):1;d.push(u)}for(f=d.length;f--;)(u=(h=d[f])._pt||h).s=!i&&0!==i||n?u.s+(i||0)+a*u.c:i,u.c=r-u.s,h.e&&(h.e=ia(r)+Za(h.e)),h.b&&(h.b=u.s+Za(h.b))}(this,t,e,r,i,a,s,n)?this.resetTo(t,e,r,i,1):(Ja(this,0),this.parent||ya(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function kill(t,e){if(void 0===e&&(e="all"),!(t||e&&"all"!==e))return this._lazy=this._pt=0,this.parent?ub(this):this.scrollTrigger&&this.scrollTrigger.kill(!!L),this;if(this.timeline){var i=this.timeline.totalDuration();return this.timeline.killTweensOf(t,e,Ut&&!0!==Ut.vars.overwrite)._first||ub(this),this.parent&&i!==this.timeline.totalDuration()&&Sa(this,this._dur*this.timeline._tDur/i,0,1),this}var n,a,s,o,u,h,l,f=this._targets,d=t?Ot(t):f,c=this._ptLookup,p=this._pt;if((!e||"all"===e)&&function _arraysMatch(t,e){for(var r=t.length,i=r===e.length;i&&r--&&t[r]===e[r];);return r<0}(f,d))return"all"===e&&(this._pt=0),ub(this);for(n=this._op=this._op||[],"all"!==e&&(r(e)&&(u={},ha(e,function(t){return u[t]=1}),e=u),e=function _addAliasesToVars(t,e){var r,i,n,a,s=t[0]?fa(t[0]).harness:0,o=s&&s.aliases;if(!o)return e;for(i in r=yt({},e),o)if(i in r)for(n=(a=o[i].split(",")).length;n--;)r[a[n]]=r[i];return r}(f,e)),l=f.length;l--;)if(~d.indexOf(f[l]))for(u in a=c[l],"all"===e?(n[l]=e,o=a,s={}):(s=n[l]=n[l]||{},o=e),o)(h=a&&a[u])&&("kill"in h.d&&!0!==h.d.kill(u)||za(this,h,"_pt"),delete a[u]),"all"!==s&&(s[u]=1);return this._initted&&!this._pt&&p&&ub(this),this},Tween.to=function to(t,e,r){return new Tween(t,e,r)},Tween.from=function from(t,e){return Wa(1,arguments)},Tween.delayedCall=function delayedCall(t,e,r,i){return new Tween(e,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:t,onComplete:e,onReverseComplete:e,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},Tween.fromTo=function fromTo(t,e,r){return Wa(2,arguments)},Tween.set=function set(t,e){return e.duration=0,e.repeatDelay||(e.repeat=0),new Tween(t,e)},Tween.killTweensOf=function killTweensOf(t,e,r){return I.killTweensOf(t,e,r)},Tween}(Nt);ra(Jt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),ha("staggerTo,staggerFrom,staggerFromTo",function(r){Jt[r]=function(){var t=new Qt,e=kt.call(arguments,0);return e.splice("staggerFromTo"===r?5:4,0,0),t[r].apply(t,e)}});function pc(t,e,r){return t.setAttribute(e,r)}function xc(t,e,r,i){i.mSet(t,e,i.m.call(i.tween,r,i.mt),i)}var $t=function _setterPlain(t,e,r){return t[e]=r},te=function _setterFunc(t,e,r){return t[e](r)},re=function _setterFuncWithParam(t,e,r,i){return t[e](i.fp,r)},ie=function _getSetter(t,e){return s(t[e])?te:u(t[e])&&t.setAttribute?pc:$t},ne=function _renderPlain(t,e){return e.set(e.t,e.p,Math.round(1e6*(e.s+e.c*t))/1e6,e)},se=function _renderBoolean(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},oe=function _renderComplexString(t,e){var r=e._pt,i="";if(!t&&e.b)i=e.b;else if(1===t&&e.e)i=e.e;else{for(;r;)i=r.p+(r.m?r.m(r.s+r.c*t):Math.round(1e4*(r.s+r.c*t))/1e4)+i,r=r._next;i+=e.c}e.set(e.t,e.p,i,e)},ue=function _renderPropTweens(t,e){for(var r=e._pt;r;)r.r(t,r.d),r=r._next},he=function _addPluginModifier(t,e,r,i){for(var n,a=this._pt;a;)n=a._next,a.p===i&&a.modifier(t,e,r),a=n},de=function _killPropTweensOf(t){for(var e,r,i=this._pt;i;)r=i._next,i.p===t&&!i.op||i.op===t?za(this,i,"_pt"):i.dep||(e=1),i=r;return!e},_e=function _sortPropTweensByPriority(t){for(var e,r,i,n,a=t._pt;a;){for(e=a._next,r=i;r&&r.pr>a.pr;)r=r._next;(a._prev=r?r._prev:n)?a._prev._next=a:i=a,(a._next=r)?r._prev=a:n=a,a=e}t._pt=i},ge=(PropTween.prototype.modifier=function modifier(t,e,r){this.mSet=this.mSet||this.set,this.set=xc,this.m=t,this.mt=r,this.tween=e},PropTween);function PropTween(t,e,r,i,n,a,s,o,u){this.t=e,this.s=i,this.c=n,this.p=r,this.r=a||ne,this.d=s||this,this.set=o||$t,this.pr=u||0,(this._next=t)&&(t._prev=this)}ha(vt+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(t){return ft[t]=1}),ot.TweenMax=ot.TweenLite=Jt,ot.TimelineLite=ot.TimelineMax=Qt,I=new Qt({sortChildren:!1,defaults:Z,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0}),X.stringFilter=Gb;function Fc(t){return(be[t]||Me).map(function(t){return t()})}function Gc(){var t=Date.now(),o=[];2<t-Oe&&(Fc("matchMediaInit"),Te.forEach(function(t){var e,r,i,n,a=t.queries,s=t.conditions;for(r in a)(e=h.matchMedia(a[r]).matches)&&(i=1),e!==s[r]&&(s[r]=e,n=1);n&&(t.revert(),i&&o.push(t))}),Fc("matchMediaRevert"),o.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),Oe=t,Fc("matchMedia"))}var ve,Te=[],be={},Me=[],Oe=0,Ae=0,Pe=((ve=Context.prototype).add=function add(t,i,n){function Iw(){var t,e=l,r=a.selector;return e&&e!==a&&e.data.push(a),n&&(a.selector=db(n)),l=a,t=i.apply(a,arguments),s(t)&&a._r.push(t),l=e,a.selector=r,a.isReverted=!1,t}s(t)&&(n=i,i=t,t=s);var a=this;return a.last=Iw,t===s?Iw(a,function(t){return a.add(null,t)}):t?a[t]=Iw:Iw},ve.ignore=function ignore(t){var e=l;l=null,t(this),l=e},ve.getTweens=function getTweens(){var e=[];return this.data.forEach(function(t){return t instanceof Context?e.push.apply(e,t.getTweens()):t instanceof Jt&&!(t.parent&&"nested"===t.parent.data)&&e.push(t)}),e},ve.clear=function clear(){this._r.length=this.data.length=0},ve.kill=function kill(i,t){var n=this;if(i?function(){for(var t,e=n.getTweens(),r=n.data.length;r--;)"isFlip"===(t=n.data[r]).data&&(t.revert(),t.getChildren(!0,!0,!1).forEach(function(t){return e.splice(e.indexOf(t),1)}));for(e.map(function(t){return{g:t._dur||t._delay||t._sat&&!t._sat.vars.immediateRender?t.globalTime(0):-1/0,t:t}}).sort(function(t,e){return e.g-t.g||-1/0}).forEach(function(t){return t.t.revert(i)}),r=n.data.length;r--;)(t=n.data[r])instanceof Qt?"nested"!==t.data&&(t.scrollTrigger&&t.scrollTrigger.revert(),t.kill()):t instanceof Jt||!t.revert||t.revert(i);n._r.forEach(function(t){return t(i,n)}),n.isReverted=!0}():this.data.forEach(function(t){return t.kill&&t.kill()}),this.clear(),t)for(var e=Te.length;e--;)Te[e].id===this.id&&Te.splice(e,1)},ve.revert=function revert(t){this.kill(t||{})},Context);function Context(t,e){this.selector=e&&db(e),this.data=[],this._r=[],this.isReverted=!1,this.id=Ae++,t&&this.add(t)}var Ce,Se=((Ce=MatchMedia.prototype).add=function add(t,e,r){v(t)||(t={matches:t});var i,n,a,s=new Pe(0,r||this.scope),o=s.conditions={};for(n in l&&!s.selector&&(s.selector=l.selector),this.contexts.push(s),e=s.add("onMatch",e),s.queries=t)"all"===n?a=1:(i=h.matchMedia(t[n]))&&(Te.indexOf(s)<0&&Te.push(s),(o[n]=i.matches)&&(a=1),i.addListener?i.addListener(Gc):i.addEventListener("change",Gc));return a&&e(s,function(t){return s.add(null,t)}),this},Ce.revert=function revert(t){this.kill(t||{})},Ce.kill=function kill(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},MatchMedia);function MatchMedia(t){this.contexts=[],this.scope=t,l&&l.data.push(this)}var De={registerPlugin:function registerPlugin(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];e.forEach(function(t){return xb(t)})},timeline:function timeline(t){return new Qt(t)},getTweensOf:function getTweensOf(t,e){return I.getTweensOf(t,e)},getProperty:function getProperty(i,t,e,n){r(i)&&(i=Ot(i)[0]);var a=fa(i||{}).get,s=e?qa:pa;return"native"===e&&(e=""),i?t?s((pt[t]&&pt[t].get||a)(i,t,e,n)):function(t,e,r){return s((pt[t]&&pt[t].get||a)(i,t,e,r))}:i},quickSetter:function quickSetter(r,e,i){if(1<(r=Ot(r)).length){var n=r.map(function(t){return ze.quickSetter(t,e,i)}),a=n.length;return function(t){for(var e=a;e--;)n[e](t)}}r=r[0]||{};var s=pt[e],o=fa(r),u=o.harness&&(o.harness.aliases||{})[e]||e,h=s?function(t){var e=new s;d._pt=0,e.init(r,i?t+i:t,d,0,[r]),e.render(1,e),d._pt&&ue(1,d)}:o.set(r,u);return s?h:function(t){return h(r,u,i?t+i:t,o,1)}},quickTo:function quickTo(t,i,e){function ay(t,e,r){return n.resetTo(i,t,e,r)}var r,n=ze.to(t,ra(((r={})[i]="+=0.1",r.paused=!0,r.stagger=0,r),e||{}));return ay.tween=n,ay},isTweening:function isTweening(t){return 0<I.getTweensOf(t,!0).length},defaults:function defaults(t){return t&&t.ease&&(t.ease=Yt(t.ease,Z.ease)),ua(Z,t||{})},config:function config(t){return ua(X,t||{})},registerEffect:function registerEffect(t){var i=t.name,n=t.effect,e=t.plugins,a=t.defaults,r=t.extendTimeline;(e||"").split(",").forEach(function(t){return t&&!pt[t]&&!ot[t]&&R(i+" effect requires "+t+" plugin.")}),_t[i]=function(t,e,r){return n(Ot(t),ra(e||{},a),r)},r&&(Qt.prototype[i]=function(t,e,r){return this.add(_t[i](t,v(e)?e:(r=e)&&{},this),r)})},registerEase:function registerEase(t,e){Lt[t]=Yt(e)},parseEase:function parseEase(t,e){return arguments.length?Yt(t,e):Lt},getById:function getById(t){return I.getById(t)},exportRoot:function exportRoot(t,e){void 0===t&&(t={});var r,i,n=new Qt(t);for(n.smoothChildTiming=w(t.smoothChildTiming),I.remove(n),n._dp=0,n._time=n._tTime=I._time,r=I._first;r;)i=r._next,!e&&!r._dur&&r instanceof Jt&&r.vars.onComplete===r._targets[0]||La(n,r,r._start-r._delay),r=i;return La(I,n,0),n},context:function context(t,e){return t?new Pe(t,e):l},matchMedia:function matchMedia(t){return new Se(t)},matchMediaRefresh:function matchMediaRefresh(){return Te.forEach(function(t){var e,r,i=t.conditions;for(r in i)i[r]&&(i[r]=!1,e=1);e&&t.revert()})||Gc()},addEventListener:function addEventListener(t,e){var r=be[t]||(be[t]=[]);~r.indexOf(e)||r.push(e)},removeEventListener:function removeEventListener(t,e){var r=be[t],i=r&&r.indexOf(e);0<=i&&r.splice(i,1)},utils:{wrap:function wrap(e,t,r){var i=t-e;return $(e)?mb(e,wrap(0,e.length),t):Xa(r,function(t){return(i+(t-e)%i)%i+e})},wrapYoyo:function wrapYoyo(e,t,r){var i=t-e,n=2*i;return $(e)?mb(e,wrapYoyo(0,e.length-1),t):Xa(r,function(t){return e+(i<(t=(n+(t-e)%n)%n||0)?n-t:t)})},distribute:fb,random:ib,snap:hb,normalize:function normalize(t,e,r){return At(t,e,0,1,r)},getUnit:Za,clamp:function clamp(e,r,t){return Xa(t,function(t){return Mt(e,r,t)})},splitColor:Bb,toArray:Ot,selector:db,mapRange:At,pipe:function pipe(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];return function(t){return e.reduce(function(t,e){return e(t)},t)}},unitize:function unitize(e,r){return function(t){return e(parseFloat(t))+(r||Za(t))}},interpolate:function interpolate(e,i,t,n){var a=isNaN(e+i)?0:function(t){return(1-t)*e+t*i};if(!a){var s,o,u,h,l,f=r(e),d={};if(!0===t&&(n=1)&&(t=null),f)e={p:e},i={p:i};else if($(e)&&!$(i)){for(u=[],h=e.length,l=h-2,o=1;o<h;o++)u.push(interpolate(e[o-1],e[o]));h--,a=function func(t){t*=h;var e=Math.min(l,~~t);return u[e](t-e)},t=i}else n||(e=yt($(e)?[]:{},e));if(!u){for(s in i)Vt.call(d,e,s,"get",i[s]);a=function func(t){return ue(t,d)||(f?e.p:e)}}}return Xa(t,a)},shuffle:eb},install:P,effects:_t,ticker:Rt,updateRoot:Qt.updateRoot,plugins:pt,globalTimeline:I,core:{PropTween:ge,globals:S,Tween:Jt,Timeline:Qt,Animation:Nt,getCache:fa,_removeLinkedListItem:za,reverting:function reverting(){return L},context:function context(t){return t&&l&&(l.data.push(t),t._ctx=l),l},suppressOverwrites:function suppressOverwrites(t){return F=t}}};ha("to,from,fromTo,delayedCall,set,killTweensOf",function(t){return De[t]=Jt[t]}),Rt.add(Qt.updateRoot),d=De.to({},{duration:0});function Kc(t,e){for(var r=t._pt;r&&r.p!==e&&r.op!==e&&r.fp!==e;)r=r._next;return r}function Mc(t,a){return{name:t,headless:1,rawVars:1,init:function init(t,n,e){e._onInit=function(t){var e,i;if(r(n)&&(e={},ha(n,function(t){return e[t]=1}),n=e),a){for(i in e={},n)e[i]=a(n[i]);n=e}!function _addModifiers(t,e){var r,i,n,a=t._targets;for(r in e)for(i=a.length;i--;)(n=(n=t._ptLookup[i][r])&&n.d)&&(n._pt&&(n=Kc(n,r)),n&&n.modifier&&n.modifier(e[r],t,a[i],r))}(t,n)}}}}var ze=De.registerPlugin({name:"attr",init:function init(t,e,r,i,n){var a,s,o;for(a in this.tween=r,e)o=t.getAttribute(a)||"",(s=this.add(t,"setAttribute",(o||0)+"",e[a],i,n,0,0,a)).op=a,s.b=o,this._props.push(a)},render:function render(t,e){for(var r=e._pt;r;)L?r.set(r.t,r.p,r.b,r):r.r(t,r.d),r=r._next}},{name:"endArray",headless:1,init:function init(t,e){for(var r=e.length;r--;)this.add(t,r,t[r]||0,e[r],0,0,0,0,0,1)}},Mc("roundProps",gb),Mc("modifiers"),Mc("snap",hb))||De;Jt.version=Qt.version=ze.version="3.13.0",o=1,x()&&Ft();function wd(t,e){return e.set(e.t,e.p,Math.round(1e4*(e.s+e.c*t))/1e4+e.u,e)}function xd(t,e){return e.set(e.t,e.p,1===t?e.e:Math.round(1e4*(e.s+e.c*t))/1e4+e.u,e)}function yd(t,e){return e.set(e.t,e.p,t?Math.round(1e4*(e.s+e.c*t))/1e4+e.u:e.b,e)}function zd(t,e){var r=e.s+e.c*t;e.set(e.t,e.p,~~(r+(r<0?-.5:.5))+e.u,e)}function Ad(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)}function Bd(t,e){return e.set(e.t,e.p,1!==t?e.b:e.e,e)}function Cd(t,e,r){return t.style[e]=r}function Dd(t,e,r){return t.style.setProperty(e,r)}function Ed(t,e,r){return t._gsap[e]=r}function Fd(t,e,r){return t._gsap.scaleX=t._gsap.scaleY=r}function Gd(t,e,r,i,n){var a=t._gsap;a.scaleX=a.scaleY=r,a.renderTransform(n,a)}function Hd(t,e,r,i,n){var a=t._gsap;a[e]=r,a.renderTransform(n,a)}function Kd(t,e){var r=this,i=this.target,n=i.style,a=i._gsap;if(t in sr&&n){if(this.tfm=this.tfm||{},"transform"===t)return cr.transform.split(",").forEach(function(t){return Kd.call(r,t,e)});if(~(t=cr[t]||t).indexOf(",")?t.split(",").forEach(function(t){return r.tfm[t]=Tr(i,t)}):this.tfm[t]=a.x?a[t]:Tr(i,t),t===_r&&(this.tfm.zOrigin=a.zOrigin),0<=this.props.indexOf(pr))return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(_r,e,"")),t=pr}(n||e)&&this.props.push(t,e,n[t])}function Ld(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))}function Md(){var t,e,r=this.props,i=this.target,n=i.style,a=i._gsap;for(t=0;t<r.length;t+=3)r[t+1]?2===r[t+1]?i[r[t]](r[t+2]):i[r[t]]=r[t+2]:r[t+2]?n[r[t]]=r[t+2]:n.removeProperty("--"===r[t].substr(0,2)?r[t]:r[t].replace(lr,"-$1").toLowerCase());if(this.tfm){for(e in this.tfm)a[e]=this.tfm[e];a.svg&&(a.renderTransform(),i.setAttribute("data-svg-origin",this.svgo||"")),(t=Ye())&&t.isStart||n[pr]||(Ld(n),a.zOrigin&&n[_r]&&(n[_r]+=" "+a.zOrigin+"px",a.zOrigin=0,a.renderTransform()),a.uncache=1)}}function Nd(t,e){var r={target:t,props:[],revert:Md,save:Kd};return t._gsap||ze.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(t){return r.save(t)}),r}function Pd(t,e){var r=Re.createElementNS?Re.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Re.createElement(t);return r&&r.style?r:Re.createElement(t)}function Qd(t,e,r){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(lr,"-$1").toLowerCase())||i.getPropertyValue(e)||!r&&Qd(t,gr(e)||e,1)||""}function Td(){(function _windowExists(){return"undefined"!=typeof window})()&&window.document&&(Ee=window,Re=Ee.document,Fe=Re.documentElement,Ie=Pd("div")||{style:{}},Pd("div"),pr=gr(pr),_r=pr+"Origin",Ie.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Xe=!!gr("perspective"),Ye=ze.core.reverting,Le=1)}function Ud(t){var e,r=t.ownerSVGElement,i=Pd("svg",r&&r.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=t.cloneNode(!0);n.style.display="block",i.appendChild(n),Fe.appendChild(i);try{e=n.getBBox()}catch(t){}return i.removeChild(n),Fe.removeChild(i),e}function Vd(t,e){for(var r=e.length;r--;)if(t.hasAttribute(e[r]))return t.getAttribute(e[r])}function Wd(e){var r,i;try{r=e.getBBox()}catch(t){r=Ud(e),i=1}return r&&(r.width||r.height)||i||(r=Ud(e)),!r||r.width||r.x||r.y?r:{x:+Vd(e,["x","cx","x1"])||0,y:+Vd(e,["y","cy","y1"])||0,width:0,height:0}}function Xd(t){return!(!t.getCTM||t.parentNode&&!t.ownerSVGElement||!Wd(t))}function Yd(t,e){if(e){var r,i=t.style;e in sr&&e!==_r&&(e=pr),i.removeProperty?("ms"!==(r=e.substr(0,2))&&"webkit"!==e.substr(0,6)||(e="-"+e),i.removeProperty("--"===r?e:e.replace(lr,"-$1").toLowerCase())):i.removeAttribute(e)}}function Zd(t,e,r,i,n,a){var s=new ge(t._pt,e,r,0,1,a?Bd:Ad);return(t._pt=s).b=i,s.e=n,t._props.push(r),s}function ae(t,e,r,i){var n,a,s,o,u=parseFloat(r)||0,h=(r+"").trim().substr((u+"").length)||"px",l=Ie.style,f=fr.test(e),d="svg"===t.tagName.toLowerCase(),c=(d?"client":"offset")+(f?"Width":"Height"),p="px"===i,_="%"===i;if(i===h||!u||vr[i]||vr[h])return u;if("px"===h||p||(u=ae(t,e,r,"px")),o=t.getCTM&&Xd(t),(_||"%"===h)&&(sr[e]||~e.indexOf("adius")))return n=o?t.getBBox()[f?"width":"height"]:t[c],ia(_?u/n*100:u/100*n);if(l[f?"width":"height"]=100+(p?h:i),a="rem"!==i&&~e.indexOf("adius")||"em"===i&&t.appendChild&&!d?t:t.parentNode,o&&(a=(t.ownerSVGElement||{}).parentNode),a&&a!==Re&&a.appendChild||(a=Re.body),(s=a._gsap)&&_&&s.width&&f&&s.time===Rt.time&&!s.uncache)return ia(u/s.width*100);if(!_||"height"!==e&&"width"!==e)!_&&"%"!==h||yr[Qd(a,"display")]||(l.position=Qd(t,"position")),a===t&&(l.position="static"),a.appendChild(Ie),n=Ie[c],a.removeChild(Ie),l.position="absolute";else{var m=t.style[e];t.style[e]=100+i,n=t[c],m?t.style[e]=m:Yd(t,e)}return f&&_&&((s=fa(a)).time=Rt.time,s.width=a[c]),ia(p?n*u/100:n&&u?100/n*u:0)}function ce(t,e,r,i){if(!r||"none"===r){var n=gr(e,t,1),a=n&&Qd(t,n,1);a&&a!==r?(e=n,r=a):"borderColor"===e&&(r=Qd(t,"borderTopColor"))}var s,o,u,h,l,f,d,c,p,_,m,g=new ge(this._pt,t.style,e,0,1,oe),v=0,y=0;if(g.b=r,g.e=i,r+="","var(--"===(i+="").substring(0,6)&&(i=Qd(t,i.substring(4,i.indexOf(")")))),"auto"===i&&(f=t.style[e],t.style[e]=i,i=Qd(t,e)||i,f?t.style[e]=f:Yd(t,e)),Gb(s=[r,i]),i=s[1],u=(r=s[0]).match(rt)||[],(i.match(rt)||[]).length){for(;o=rt.exec(i);)d=o[0],p=i.substring(v,o.index),l?l=(l+1)%5:"rgba("!==p.substr(-5)&&"hsla("!==p.substr(-5)||(l=1),d!==(f=u[y++]||"")&&(h=parseFloat(f)||0,m=f.substr((h+"").length),"="===d.charAt(1)&&(d=ka(h,d)+m),c=parseFloat(d),_=d.substr((c+"").length),v=rt.lastIndex-_.length,_||(_=_||X.units[e]||m,v===i.length&&(i+=_,g.e+=_)),m!==_&&(h=ae(t,e,f,_)||0),g._pt={_next:g._pt,p:p||1===y?p:",",s:h,c:c-h,m:l&&l<4||"zIndex"===e?Math.round:0});g.c=v<i.length?i.substring(v,i.length):""}else g.r="display"===e&&"none"===i?Bd:Ad;return nt.test(i)&&(g.e=0),this._pt=g}function ee(t){var e=t.split(" "),r=e[0],i=e[1]||"50%";return"top"!==r&&"bottom"!==r&&"left"!==i&&"right"!==i||(t=r,r=i,i=t),e[0]=br[r]||r,e[1]=br[i]||i,e.join(" ")}function fe(t,e){if(e.tween&&e.tween._time===e.tween._dur){var r,i,n,a=e.t,s=a.style,o=e.u,u=a._gsap;if("all"===o||!0===o)s.cssText="",i=1;else for(n=(o=o.split(",")).length;-1<--n;)r=o[n],sr[r]&&(i=1,r="transformOrigin"===r?_r:pr),Yd(a,r);i&&(Yd(a,pr),u&&(u.svg&&a.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",kr(a,1),u.uncache=1,Ld(s)))}}function je(t){return"matrix(1, 0, 0, 1, 0, 0)"===t||"none"===t||!t}function ke(t){var e=Qd(t,pr);return je(e)?xr:e.substr(7).match(et).map(ia)}function le(t,e){var r,i,n,a,s=t._gsap||fa(t),o=t.style,u=ke(t);return s.svg&&t.getAttribute("transform")?"1,0,0,1,0,0"===(u=[(n=t.transform.baseVal.consolidate().matrix).a,n.b,n.c,n.d,n.e,n.f]).join(",")?xr:u:(u!==xr||t.offsetParent||t===Fe||s.svg||(n=o.display,o.display="block",(r=t.parentNode)&&(t.offsetParent||t.getBoundingClientRect().width)||(a=1,i=t.nextElementSibling,Fe.appendChild(t)),u=ke(t),n?o.display=n:Yd(t,"display"),a&&(i?r.insertBefore(t,i):r?r.appendChild(t):Fe.removeChild(t))),e&&6<u.length?[u[0],u[1],u[4],u[5],u[12],u[13]]:u)}function me(t,e,r,i,n,a){var s,o,u,h=t._gsap,l=n||le(t,!0),f=h.xOrigin||0,d=h.yOrigin||0,c=h.xOffset||0,p=h.yOffset||0,_=l[0],m=l[1],g=l[2],v=l[3],y=l[4],T=l[5],b=e.split(" "),w=parseFloat(b[0])||0,x=parseFloat(b[1])||0;r?l!==xr&&(o=_*v-m*g)&&(u=w*(-m/o)+x*(_/o)-(_*T-m*y)/o,w=w*(v/o)+x*(-g/o)+(g*T-v*y)/o,x=u):(w=(s=Wd(t)).x+(~b[0].indexOf("%")?w/100*s.width:w),x=s.y+(~(b[1]||b[0]).indexOf("%")?x/100*s.height:x)),i||!1!==i&&h.smooth?(y=w-f,T=x-d,h.xOffset=c+(y*_+T*g)-y,h.yOffset=p+(y*m+T*v)-T):h.xOffset=h.yOffset=0,h.xOrigin=w,h.yOrigin=x,h.smooth=!!i,h.origin=e,h.originIsAbsolute=!!r,t.style[_r]="0px 0px",a&&(Zd(a,h,"xOrigin",f,w),Zd(a,h,"yOrigin",d,x),Zd(a,h,"xOffset",c,h.xOffset),Zd(a,h,"yOffset",p,h.yOffset)),t.setAttribute("data-svg-origin",w+" "+x)}function pe(t,e,r){var i=Za(e);return ia(parseFloat(e)+parseFloat(ae(t,"x",r+"px",i)))+i}function we(t,e,i,n,a){var s,o,u=360,h=r(a),l=parseFloat(a)*(h&&~a.indexOf("rad")?or:1)-n,f=n+l+"deg";return h&&("short"===(s=a.split("_")[1])&&(l%=u)!==l%180&&(l+=l<0?u:-u),"cw"===s&&l<0?l=(l+36e9)%u-~~(l/u)*u:"ccw"===s&&0<l&&(l=(l-36e9)%u-~~(l/u)*u)),t._pt=o=new ge(t._pt,e,i,n,l,xd),o.e=f,o.u="deg",t._props.push(i),o}function xe(t,e){for(var r in e)t[r]=e[r];return t}function ye(t,e,r){var i,n,a,s,o,u,h,l=xe({},r._gsap),f=r.style;for(n in l.svg?(a=r.getAttribute("transform"),r.setAttribute("transform",""),f[pr]=e,i=kr(r,1),Yd(r,pr),r.setAttribute("transform",a)):(a=getComputedStyle(r)[pr],f[pr]=e,i=kr(r,1),f[pr]=a),sr)(a=l[n])!==(s=i[n])&&"perspective,force3D,transformOrigin,svgOrigin".indexOf(n)<0&&(o=Za(a)!==(h=Za(s))?ae(r,n,a,h):parseFloat(a),u=parseFloat(s),t._pt=new ge(t._pt,i,n,o,u-o,wd),t._pt.u=h||0,t._props.push(n));xe(i,l)}var Ee,Re,Fe,Le,Ie,Be,Ye,Xe,Ze=Lt.Power0,Ne=Lt.Power1,Qe=Lt.Power2,Ue=Lt.Power3,qe=Lt.Power4,Ve=Lt.Linear,We=Lt.Quad,Ge=Lt.Cubic,He=Lt.Quart,Ke=Lt.Quint,Je=Lt.Strong,$e=Lt.Elastic,tr=Lt.Back,er=Lt.SteppedEase,rr=Lt.Bounce,ir=Lt.Sine,nr=Lt.Expo,ar=Lt.Circ,sr={},or=180/Math.PI,ur=Math.PI/180,hr=Math.atan2,lr=/([A-Z])/g,fr=/(left|right|width|margin|padding|x)/i,dr=/[\s,\(]\S/,cr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},pr="transform",_r=pr+"Origin",mr="O,Moz,ms,Ms,Webkit".split(","),gr=function _checkPropPrefix(t,e,r){var i=(e||Ie).style,n=5;if(t in i&&!r)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);n--&&!(mr[n]+t in i););return n<0?null:(3===n?"ms":0<=n?mr[n]:"")+t},vr={deg:1,rad:1,turn:1},yr={grid:1,flex:1},Tr=function _get(t,e,r,i){var n;return Le||Td(),e in cr&&"transform"!==e&&~(e=cr[e]).indexOf(",")&&(e=e.split(",")[0]),sr[e]&&"transform"!==e?(n=kr(t,i),n="transformOrigin"!==e?n[e]:n.svg?n.origin:Or(Qd(t,_r))+" "+n.zOrigin+"px"):(n=t.style[e])&&"auto"!==n&&!i&&!~(n+"").indexOf("calc(")||(n=wr[e]&&wr[e](t,e,r)||Qd(t,e)||ga(t,e)||("opacity"===e?1:0)),r&&!~(n+"").trim().indexOf(" ")?ae(t,e,n,r)+r:n},br={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},wr={clearProps:function clearProps(t,e,r,i,n){if("isFromStart"!==n.data){var a=t._pt=new ge(t._pt,e,r,0,0,fe);return a.u=i,a.pr=-10,a.tween=n,t._props.push(r),1}}},xr=[1,0,0,1,0,0],Mr={},kr=function _parseTransform(t,e){var r=t._gsap||new Zt(t);if("x"in r&&!e&&!r.uncache)return r;var i,n,a,s,o,u,h,l,f,d,c,p,_,m,g,v,y,T,b,w,x,M,k,O,A,P,C,S,D,z,E,R,F=t.style,L=r.scaleX<0,I="deg",B=getComputedStyle(t),j=Qd(t,_r)||"0";return i=n=a=u=h=l=f=d=c=0,s=o=1,r.svg=!(!t.getCTM||!Xd(t)),B.translate&&("none"===B.translate&&"none"===B.scale&&"none"===B.rotate||(F[pr]=("none"!==B.translate?"translate3d("+(B.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+("none"!==B.rotate?"rotate("+B.rotate+") ":"")+("none"!==B.scale?"scale("+B.scale.split(" ").join(",")+") ":"")+("none"!==B[pr]?B[pr]:"")),F.scale=F.rotate=F.translate="none"),m=le(t,r.svg),r.svg&&(O=r.uncache?(A=t.getBBox(),j=r.xOrigin-A.x+"px "+(r.yOrigin-A.y)+"px",""):!e&&t.getAttribute("data-svg-origin"),me(t,O||j,!!O||r.originIsAbsolute,!1!==r.smooth,m)),p=r.xOrigin||0,_=r.yOrigin||0,m!==xr&&(T=m[0],b=m[1],w=m[2],x=m[3],i=M=m[4],n=k=m[5],6===m.length?(s=Math.sqrt(T*T+b*b),o=Math.sqrt(x*x+w*w),u=T||b?hr(b,T)*or:0,(f=w||x?hr(w,x)*or+u:0)&&(o*=Math.abs(Math.cos(f*ur))),r.svg&&(i-=p-(p*T+_*w),n-=_-(p*b+_*x))):(R=m[6],z=m[7],C=m[8],S=m[9],D=m[10],E=m[11],i=m[12],n=m[13],a=m[14],h=(g=hr(R,D))*or,g&&(O=M*(v=Math.cos(-g))+C*(y=Math.sin(-g)),A=k*v+S*y,P=R*v+D*y,C=M*-y+C*v,S=k*-y+S*v,D=R*-y+D*v,E=z*-y+E*v,M=O,k=A,R=P),l=(g=hr(-w,D))*or,g&&(v=Math.cos(-g),E=x*(y=Math.sin(-g))+E*v,T=O=T*v-C*y,b=A=b*v-S*y,w=P=w*v-D*y),u=(g=hr(b,T))*or,g&&(O=T*(v=Math.cos(g))+b*(y=Math.sin(g)),A=M*v+k*y,b=b*v-T*y,k=k*v-M*y,T=O,M=A),h&&359.9<Math.abs(h)+Math.abs(u)&&(h=u=0,l=180-l),s=ia(Math.sqrt(T*T+b*b+w*w)),o=ia(Math.sqrt(k*k+R*R)),g=hr(M,k),f=2e-4<Math.abs(g)?g*or:0,c=E?1/(E<0?-E:E):0),r.svg&&(O=t.getAttribute("transform"),r.forceCSS=t.setAttribute("transform","")||!je(Qd(t,pr)),O&&t.setAttribute("transform",O))),90<Math.abs(f)&&Math.abs(f)<270&&(L?(s*=-1,f+=u<=0?180:-180,u+=u<=0?180:-180):(o*=-1,f+=f<=0?180:-180)),e=e||r.uncache,r.x=i-((r.xPercent=i&&(!e&&r.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-i)?-50:0)))?t.offsetWidth*r.xPercent/100:0)+"px",r.y=n-((r.yPercent=n&&(!e&&r.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-n)?-50:0)))?t.offsetHeight*r.yPercent/100:0)+"px",r.z=a+"px",r.scaleX=ia(s),r.scaleY=ia(o),r.rotation=ia(u)+I,r.rotationX=ia(h)+I,r.rotationY=ia(l)+I,r.skewX=f+I,r.skewY=d+I,r.transformPerspective=c+"px",(r.zOrigin=parseFloat(j.split(" ")[2])||!e&&r.zOrigin||0)&&(F[_r]=Or(j)),r.xOffset=r.yOffset=0,r.force3D=X.force3D,r.renderTransform=r.svg?zr:Xe?Dr:Ar,r.uncache=0,r},Or=function _firstTwoOnly(t){return(t=t.split(" "))[0]+" "+t[1]},Ar=function _renderNon3DTransforms(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Dr(t,e)},Pr="0deg",Cr="0px",Sr=") ",Dr=function _renderCSSTransforms(t,e){var r=e||this,i=r.xPercent,n=r.yPercent,a=r.x,s=r.y,o=r.z,u=r.rotation,h=r.rotationY,l=r.rotationX,f=r.skewX,d=r.skewY,c=r.scaleX,p=r.scaleY,_=r.transformPerspective,m=r.force3D,g=r.target,v=r.zOrigin,y="",T="auto"===m&&t&&1!==t||!0===m;if(v&&(l!==Pr||h!==Pr)){var b,w=parseFloat(h)*ur,x=Math.sin(w),M=Math.cos(w);w=parseFloat(l)*ur,b=Math.cos(w),a=pe(g,a,x*b*-v),s=pe(g,s,-Math.sin(w)*-v),o=pe(g,o,M*b*-v+v)}_!==Cr&&(y+="perspective("+_+Sr),(i||n)&&(y+="translate("+i+"%, "+n+"%) "),!T&&a===Cr&&s===Cr&&o===Cr||(y+=o!==Cr||T?"translate3d("+a+", "+s+", "+o+") ":"translate("+a+", "+s+Sr),u!==Pr&&(y+="rotate("+u+Sr),h!==Pr&&(y+="rotateY("+h+Sr),l!==Pr&&(y+="rotateX("+l+Sr),f===Pr&&d===Pr||(y+="skew("+f+", "+d+Sr),1===c&&1===p||(y+="scale("+c+", "+p+Sr),g.style[pr]=y||"translate(0, 0)"},zr=function _renderSVGTransforms(t,e){var r,i,n,a,s,o=e||this,u=o.xPercent,h=o.yPercent,l=o.x,f=o.y,d=o.rotation,c=o.skewX,p=o.skewY,_=o.scaleX,m=o.scaleY,g=o.target,v=o.xOrigin,y=o.yOrigin,T=o.xOffset,b=o.yOffset,w=o.forceCSS,x=parseFloat(l),M=parseFloat(f);d=parseFloat(d),c=parseFloat(c),(p=parseFloat(p))&&(c+=p=parseFloat(p),d+=p),d||c?(d*=ur,c*=ur,r=Math.cos(d)*_,i=Math.sin(d)*_,n=Math.sin(d-c)*-m,a=Math.cos(d-c)*m,c&&(p*=ur,s=Math.tan(c-p),n*=s=Math.sqrt(1+s*s),a*=s,p&&(s=Math.tan(p),r*=s=Math.sqrt(1+s*s),i*=s)),r=ia(r),i=ia(i),n=ia(n),a=ia(a)):(r=_,a=m,i=n=0),(x&&!~(l+"").indexOf("px")||M&&!~(f+"").indexOf("px"))&&(x=ae(g,"x",l,"px"),M=ae(g,"y",f,"px")),(v||y||T||b)&&(x=ia(x+v-(v*r+y*n)+T),M=ia(M+y-(v*i+y*a)+b)),(u||h)&&(s=g.getBBox(),x=ia(x+u/100*s.width),M=ia(M+h/100*s.height)),s="matrix("+r+","+i+","+n+","+a+","+x+","+M+")",g.setAttribute("transform",s),w&&(g.style[pr]=s)};ha("padding,margin,Width,Radius",function(e,r){var t="Right",i="Bottom",n="Left",o=(r<3?["Top",t,i,n]:["Top"+n,"Top"+t,i+t,i+n]).map(function(t){return r<2?e+t:"border"+t+e});wr[1<r?"border"+e:e]=function(e,t,r,i,n){var a,s;if(arguments.length<4)return a=o.map(function(t){return Tr(e,t,r)}),5===(s=a.join(" ")).split(a[0]).length?a[0]:s;a=(i+"").split(" "),s={},o.forEach(function(t,e){return s[t]=a[e]=a[e]||a[(e-1)/2|0]}),e.init(t,s,n)}});var Er,Rr,Fr,Lr={name:"css",register:Td,targetTest:function targetTest(t){return t.style&&t.nodeType},init:function init(t,e,i,n,a){var s,o,u,h,l,f,d,c,p,_,m,g,v,y,T,b,w=this._props,x=t.style,M=i.vars.startAt;for(d in Le||Td(),this.styles=this.styles||Nd(t),b=this.styles.props,this.tween=i,e)if("autoRound"!==d&&(o=e[d],!pt[d]||!bc(d,e,i,n,t,a)))if(l=typeof o,f=wr[d],"function"===l&&(l=typeof(o=o.call(i,n,t,a))),"string"===l&&~o.indexOf("random(")&&(o=pb(o)),f)f(this,t,d,o,i)&&(T=1);else if("--"===d.substr(0,2))s=(getComputedStyle(t).getPropertyValue(d)+"").trim(),o+="",zt.lastIndex=0,zt.test(s)||(c=Za(s),p=Za(o)),p?c!==p&&(s=ae(t,d,s,p)+p):c&&(o+=c),this.add(x,"setProperty",s,o,n,a,0,0,d),w.push(d),b.push(d,0,x[d]);else if("undefined"!==l){if(M&&d in M?(s="function"==typeof M[d]?M[d].call(i,n,t,a):M[d],r(s)&&~s.indexOf("random(")&&(s=pb(s)),Za(s+"")||"auto"===s||(s+=X.units[d]||Za(Tr(t,d))||""),"="===(s+"").charAt(1)&&(s=Tr(t,d))):s=Tr(t,d),h=parseFloat(s),(_="string"===l&&"="===o.charAt(1)&&o.substr(0,2))&&(o=o.substr(2)),u=parseFloat(o),d in cr&&("autoAlpha"===d&&(1===h&&"hidden"===Tr(t,"visibility")&&u&&(h=0),b.push("visibility",0,x.visibility),Zd(this,x,"visibility",h?"inherit":"hidden",u?"inherit":"hidden",!u)),"scale"!==d&&"transform"!==d&&~(d=cr[d]).indexOf(",")&&(d=d.split(",")[0])),m=d in sr)if(this.styles.save(d),"string"===l&&"var(--"===o.substring(0,6)&&(o=Qd(t,o.substring(4,o.indexOf(")"))),u=parseFloat(o)),g||((v=t._gsap).renderTransform&&!e.parseTransform||kr(t,e.parseTransform),y=!1!==e.smoothOrigin&&v.smooth,(g=this._pt=new ge(this._pt,x,pr,0,1,v.renderTransform,v,0,-1)).dep=1),"scale"===d)this._pt=new ge(this._pt,v,"scaleY",v.scaleY,(_?ka(v.scaleY,_+u):u)-v.scaleY||0,wd),this._pt.u=0,w.push("scaleY",d),d+="X";else{if("transformOrigin"===d){b.push(_r,0,x[_r]),o=ee(o),v.svg?me(t,o,0,y,0,this):((p=parseFloat(o.split(" ")[2])||0)!==v.zOrigin&&Zd(this,v,"zOrigin",v.zOrigin,p),Zd(this,x,d,Or(s),Or(o)));continue}if("svgOrigin"===d){me(t,o,1,y,0,this);continue}if(d in Mr){we(this,v,d,h,_?ka(h,_+o):o);continue}if("smoothOrigin"===d){Zd(this,v,"smooth",v.smooth,o);continue}if("force3D"===d){v[d]=o;continue}if("transform"===d){ye(this,o,t);continue}}else d in x||(d=gr(d)||d);if(m||(u||0===u)&&(h||0===h)&&!dr.test(o)&&d in x)u=u||0,(c=(s+"").substr((h+"").length))!==(p=Za(o)||(d in X.units?X.units[d]:c))&&(h=ae(t,d,s,p)),this._pt=new ge(this._pt,m?v:x,d,h,(_?ka(h,_+u):u)-h,m||"px"!==p&&"zIndex"!==d||!1===e.autoRound?wd:zd),this._pt.u=p||0,c!==p&&"%"!==p&&(this._pt.b=s,this._pt.r=yd);else if(d in x)ce.call(this,t,d,s,_?_+o:o);else if(d in t)this.add(t,d,s||t[d],_?_+o:o,n,a);else if("parseTransform"!==d){Q(d,o);continue}m||(d in x?b.push(d,0,x[d]):"function"==typeof t[d]?b.push(d,2,t[d]()):b.push(d,1,s||t[d])),w.push(d)}T&&_e(this)},render:function render(t,e){if(e.tween._time||!Ye())for(var r=e._pt;r;)r.r(t,r.d),r=r._next;else e.styles.revert()},get:Tr,aliases:cr,getSetter:function getSetter(t,e,r){var i=cr[e];return i&&i.indexOf(",")<0&&(e=i),e in sr&&e!==_r&&(t._gsap.x||Tr(t,"x"))?r&&Be===r?"scale"===e?Fd:Ed:(Be=r||{})&&("scale"===e?Gd:Hd):t.style&&!u(t.style[e])?Cd:~e.indexOf("-")?Dd:ie(t,e)},core:{_removeProperty:Yd,_getMatrix:le}};ze.utils.checkPrefix=gr,ze.core.getStyleSaver=Nd,Fr=ha((Er="x,y,z,scale,scaleX,scaleY,xPercent,yPercent")+","+(Rr="rotation,rotationX,rotationY,skewX,skewY")+",transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",function(t){sr[t]=1}),ha(Rr,function(t){X.units[t]="deg",Mr[t]=1}),cr[Fr[13]]=Er+","+Rr,ha("0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY",function(t){var e=t.split(":");cr[e[1]]=Fr[e[0]]}),ha("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(t){X.units[t]="px"}),ze.registerPlugin(Lr);var Ir=ze.registerPlugin(Lr)||ze,Br=Ir.core.Tween;e.Back=tr,e.Bounce=rr,e.CSSPlugin=Lr,e.Circ=ar,e.Cubic=Ge,e.Elastic=$e,e.Expo=nr,e.Linear=Ve,e.Power0=Ze,e.Power1=Ne,e.Power2=Qe,e.Power3=Ue,e.Power4=qe,e.Quad=We,e.Quart=He,e.Quint=Ke,e.Sine=ir,e.SteppedEase=er,e.Strong=Je,e.TimelineLite=Qt,e.TimelineMax=Qt,e.TweenLite=Jt,e.TweenMax=Br,e.default=Ir,e.gsap=Ir;if (typeof(window)==="undefined"||window!==e){Object.defineProperty(e,"__esModule",{value:!0})} else {delete e.default}});


/*!
 * ScrollTrigger 3.13.0
 * https://gsap.com
 * 
 * @license Copyright 2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license.
 * @author: Jack Doyle, jack@greensock.com
 */

!function(e,t){"object"==typeof exports&&"undefined"!=typeof module?t(exports):"function"==typeof define&&define.amd?define(["exports"],t):t((e=e||self).window=e.window||{})}(this,function(e){"use strict";function _defineProperties(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}function r(){return Se||"undefined"!=typeof window&&(Se=window.gsap)&&Se.registerPlugin&&Se}function z(e,t){return~Ye.indexOf(e)&&Ye[Ye.indexOf(e)+1][t]}function A(e){return!!~t.indexOf(e)}function B(e,t,r,n,i){return e.addEventListener(t,r,{passive:!1!==n,capture:!!i})}function C(e,t,r,n){return e.removeEventListener(t,r,!!n)}function F(){return Re&&Re.isPressed||ze.cache++}function G(r,n){function ed(e){if(e||0===e){i&&(Te.history.scrollRestoration="manual");var t=Re&&Re.isPressed;e=ed.v=Math.round(e)||(Re&&Re.iOS?1:0),r(e),ed.cacheID=ze.cache,t&&o("ss",e)}else(n||ze.cache!==ed.cacheID||o("ref"))&&(ed.cacheID=ze.cache,ed.v=r());return ed.v+ed.offset}return ed.offset=0,r&&ed}function J(e,t){return(t&&t._ctx&&t._ctx.selector||Se.utils.toArray)(e)[0]||("string"==typeof e&&!1!==Se.config().nullTargetWarn?console.warn("Element not found:",e):null)}function L(t,e){var r=e.s,n=e.sc;A(t)&&(t=Ce.scrollingElement||Me);var i=ze.indexOf(t),o=n===qe.sc?1:2;~i||(i=ze.push(t)-1),ze[i+o]||B(t,"scroll",F);var a=ze[i+o],s=a||(ze[i+o]=G(z(t,r),!0)||(A(t)?n:G(function(e){return arguments.length?t[r]=e:t[r]})));return s.target=t,a||(s.smooth="smooth"===Se.getProperty(t,"scrollBehavior")),s}function M(e,t,i){function Gd(e,t){var r=Le();t||n<r-s?(a=o,o=e,l=s,s=r):i?o+=e:o=a+(e-a)/(r-l)*(s-l)}var o=e,a=e,s=Le(),l=s,n=t||50,c=Math.max(500,3*n);return{update:Gd,reset:function reset(){a=o=i?0:o,l=s=0},getVelocity:function getVelocity(e){var t=l,r=a,n=Le();return!e&&0!==e||e===o||Gd(e),s===l||c<n-l?0:(o+(i?r:-r))/((i?n:s)-t)*1e3}}}function N(e,t){return t&&!e._gsapAllow&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e}function O(e){var t=Math.max.apply(Math,e),r=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(r)?t:r}function P(){(Ae=Se.core.globals().ScrollTrigger)&&Ae.core&&function _integrate(){var e=Ae.core,r=e.bridge||{},t=e._scrollers,n=e._proxies;t.push.apply(t,ze),n.push.apply(n,Ye),ze=t,Ye=n,o=function _bridge(e,t){return r[e](t)}}()}function Q(e){return Se=e||r(),!ke&&Se&&"undefined"!=typeof document&&document.body&&(Te=window,Me=(Ce=document).documentElement,Ee=Ce.body,t=[Te,Ce,Me,Ee],Se.utils.clamp,Be=Se.core.context||function(){},Oe="onpointerenter"in Ee?"pointer":"mouse",Pe=E.isTouch=Te.matchMedia&&Te.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Te||0<navigator.maxTouchPoints||0<navigator.msMaxTouchPoints?2:0,De=E.eventTypes=("ontouchstart"in Me?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Me?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return i=0},500),P(),ke=1),ke}var Se,ke,Te,Ce,Me,Ee,Pe,Oe,Ae,t,Re,De,Be,i=1,Ie=[],ze=[],Ye=[],Le=Date.now,o=function _bridge(e,t){return t},n="scrollLeft",a="scrollTop",He={s:n,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:G(function(e){return arguments.length?Te.scrollTo(e,qe.sc()):Te.pageXOffset||Ce[n]||Me[n]||Ee[n]||0})},qe={s:a,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:He,sc:G(function(e){return arguments.length?Te.scrollTo(He.sc(),e):Te.pageYOffset||Ce[a]||Me[a]||Ee[a]||0})};He.op=qe,ze.cache=0;var E=(Observer.prototype.init=function init(e){ke||Q(Se)||console.warn("Please gsap.registerPlugin(Observer)"),Ae||P();var i=e.tolerance,a=e.dragMinimum,t=e.type,o=e.target,r=e.lineHeight,n=e.debounce,s=e.preventDefault,l=e.onStop,c=e.onStopDelay,u=e.ignore,f=e.wheelSpeed,d=e.event,p=e.onDragStart,g=e.onDragEnd,h=e.onDrag,v=e.onPress,b=e.onRelease,m=e.onRight,y=e.onLeft,x=e.onUp,_=e.onDown,w=e.onChangeX,S=e.onChangeY,k=e.onChange,T=e.onToggleX,E=e.onToggleY,R=e.onHover,D=e.onHoverEnd,I=e.onMove,z=e.ignoreCheck,Y=e.isNormalizer,H=e.onGestureStart,q=e.onGestureEnd,X=e.onWheel,U=e.onEnable,W=e.onDisable,G=e.onClick,V=e.scrollSpeed,K=e.capture,j=e.allowClicks,Z=e.lockAxis,$=e.onLockAxis;function gf(){return xe=Le()}function hf(e,t){return(se.event=e)&&u&&function _isWithin(e,t){for(var r=t.length;r--;)if(t[r]===e||t[r].contains(e))return!0;return!1}(e.target,u)||t&&he&&"touch"!==e.pointerType||z&&z(e,t)}function kf(){var e=se.deltaX=O(me),t=se.deltaY=O(ye),r=Math.abs(e)>=i,n=Math.abs(t)>=i;k&&(r||n)&&k(se,e,t,me,ye),r&&(m&&0<se.deltaX&&m(se),y&&se.deltaX<0&&y(se),w&&w(se),T&&se.deltaX<0!=le<0&&T(se),le=se.deltaX,me[0]=me[1]=me[2]=0),n&&(_&&0<se.deltaY&&_(se),x&&se.deltaY<0&&x(se),S&&S(se),E&&se.deltaY<0!=ce<0&&E(se),ce=se.deltaY,ye[0]=ye[1]=ye[2]=0),(ne||re)&&(I&&I(se),re&&(p&&1===re&&p(se),h&&h(se),re=0),ne=!1),oe&&!(oe=!1)&&$&&$(se),ie&&(X(se),ie=!1),ee=0}function lf(e,t,r){me[r]+=e,ye[r]+=t,se._vx.update(e),se._vy.update(t),n?ee=ee||requestAnimationFrame(kf):kf()}function mf(e,t){Z&&!ae&&(se.axis=ae=Math.abs(e)>Math.abs(t)?"x":"y",oe=!0),"y"!==ae&&(me[2]+=e,se._vx.update(e,!0)),"x"!==ae&&(ye[2]+=t,se._vy.update(t,!0)),n?ee=ee||requestAnimationFrame(kf):kf()}function nf(e){if(!hf(e,1)){var t=(e=N(e,s)).clientX,r=e.clientY,n=t-se.x,i=r-se.y,o=se.isDragging;se.x=t,se.y=r,(o||(n||i)&&(Math.abs(se.startX-t)>=a||Math.abs(se.startY-r)>=a))&&(re=o?2:1,o||(se.isDragging=!0),mf(n,i))}}function qf(e){return e.touches&&1<e.touches.length&&(se.isGesturing=!0)&&H(e,se.isDragging)}function rf(){return(se.isGesturing=!1)||q(se)}function sf(e){if(!hf(e)){var t=fe(),r=de();lf((t-pe)*V,(r-ge)*V,1),pe=t,ge=r,l&&te.restart(!0)}}function tf(e){if(!hf(e)){e=N(e,s),X&&(ie=!0);var t=(1===e.deltaMode?r:2===e.deltaMode?Te.innerHeight:1)*f;lf(e.deltaX*t,e.deltaY*t,0),l&&!Y&&te.restart(!0)}}function uf(e){if(!hf(e)){var t=e.clientX,r=e.clientY,n=t-se.x,i=r-se.y;se.x=t,se.y=r,ne=!0,l&&te.restart(!0),(n||i)&&mf(n,i)}}function vf(e){se.event=e,R(se)}function wf(e){se.event=e,D(se)}function xf(e){return hf(e)||N(e,s)&&G(se)}this.target=o=J(o)||Me,this.vars=e,u=u&&Se.utils.toArray(u),i=i||1e-9,a=a||0,f=f||1,V=V||1,t=t||"wheel,touch,pointer",n=!1!==n,r=r||parseFloat(Te.getComputedStyle(Ee).lineHeight)||22;var ee,te,re,ne,ie,oe,ae,se=this,le=0,ce=0,ue=e.passive||!s&&!1!==e.passive,fe=L(o,He),de=L(o,qe),pe=fe(),ge=de(),he=~t.indexOf("touch")&&!~t.indexOf("pointer")&&"pointerdown"===De[0],ve=A(o),be=o.ownerDocument||Ce,me=[0,0,0],ye=[0,0,0],xe=0,_e=se.onPress=function(e){hf(e,1)||e&&e.button||(se.axis=ae=null,te.pause(),se.isPressed=!0,e=N(e),le=ce=0,se.startX=se.x=e.clientX,se.startY=se.y=e.clientY,se._vx.reset(),se._vy.reset(),B(Y?o:be,De[1],nf,ue,!0),se.deltaX=se.deltaY=0,v&&v(se))},we=se.onRelease=function(t){if(!hf(t,1)){C(Y?o:be,De[1],nf,!0);var e=!isNaN(se.y-se.startY),r=se.isDragging,n=r&&(3<Math.abs(se.x-se.startX)||3<Math.abs(se.y-se.startY)),i=N(t);!n&&e&&(se._vx.reset(),se._vy.reset(),s&&j&&Se.delayedCall(.08,function(){if(300<Le()-xe&&!t.defaultPrevented)if(t.target.click)t.target.click();else if(be.createEvent){var e=be.createEvent("MouseEvents");e.initMouseEvent("click",!0,!0,Te,1,i.screenX,i.screenY,i.clientX,i.clientY,!1,!1,!1,!1,0,null),t.target.dispatchEvent(e)}})),se.isDragging=se.isGesturing=se.isPressed=!1,l&&r&&!Y&&te.restart(!0),re&&kf(),g&&r&&g(se),b&&b(se,n)}};te=se._dc=Se.delayedCall(c||.25,function onStopFunc(){se._vx.reset(),se._vy.reset(),te.pause(),l&&l(se)}).pause(),se.deltaX=se.deltaY=0,se._vx=M(0,50,!0),se._vy=M(0,50,!0),se.scrollX=fe,se.scrollY=de,se.isDragging=se.isGesturing=se.isPressed=!1,Be(this),se.enable=function(e){return se.isEnabled||(B(ve?be:o,"scroll",F),0<=t.indexOf("scroll")&&B(ve?be:o,"scroll",sf,ue,K),0<=t.indexOf("wheel")&&B(o,"wheel",tf,ue,K),(0<=t.indexOf("touch")&&Pe||0<=t.indexOf("pointer"))&&(B(o,De[0],_e,ue,K),B(be,De[2],we),B(be,De[3],we),j&&B(o,"click",gf,!0,!0),G&&B(o,"click",xf),H&&B(be,"gesturestart",qf),q&&B(be,"gestureend",rf),R&&B(o,Oe+"enter",vf),D&&B(o,Oe+"leave",wf),I&&B(o,Oe+"move",uf)),se.isEnabled=!0,se.isDragging=se.isGesturing=se.isPressed=ne=re=!1,se._vx.reset(),se._vy.reset(),pe=fe(),ge=de(),e&&e.type&&_e(e),U&&U(se)),se},se.disable=function(){se.isEnabled&&(Ie.filter(function(e){return e!==se&&A(e.target)}).length||C(ve?be:o,"scroll",F),se.isPressed&&(se._vx.reset(),se._vy.reset(),C(Y?o:be,De[1],nf,!0)),C(ve?be:o,"scroll",sf,K),C(o,"wheel",tf,K),C(o,De[0],_e,K),C(be,De[2],we),C(be,De[3],we),C(o,"click",gf,!0),C(o,"click",xf),C(be,"gesturestart",qf),C(be,"gestureend",rf),C(o,Oe+"enter",vf),C(o,Oe+"leave",wf),C(o,Oe+"move",uf),se.isEnabled=se.isPressed=se.isDragging=!1,W&&W(se))},se.kill=se.revert=function(){se.disable();var e=Ie.indexOf(se);0<=e&&Ie.splice(e,1),Re===se&&(Re=0)},Ie.push(se),Y&&A(o)&&(Re=se),se.enable(d)},function _createClass(e,t,r){return t&&_defineProperties(e.prototype,t),r&&_defineProperties(e,r),e}(Observer,[{key:"velocityX",get:function get(){return this._vx.getVelocity()}},{key:"velocityY",get:function get(){return this._vy.getVelocity()}}]),Observer);function Observer(e){this.init(e)}E.version="3.13.0",E.create=function(e){return new E(e)},E.register=Q,E.getAll=function(){return Ie.slice()},E.getById=function(t){return Ie.filter(function(e){return e.vars.id===t})[0]},r()&&Se.registerPlugin(E);function Da(e,t,r){var n=ct(e)&&("clamp("===e.substr(0,6)||-1<e.indexOf("max"));return(r["_"+t+"Clamp"]=n)?e.substr(6,e.length-7):e}function Ea(e,t){return!t||ct(e)&&"clamp("===e.substr(0,6)?e:"clamp("+e+")"}function Ga(){return Qe=1}function Ha(){return Qe=0}function Ia(e){return e}function Ja(e){return Math.round(1e5*e)/1e5||0}function Ka(){return"undefined"!=typeof window}function La(){return Ne||Ka()&&(Ne=window.gsap)&&Ne.registerPlugin&&Ne}function Ma(e){return!!~l.indexOf(e)}function Na(e){return("Height"===e?S:Xe["inner"+e])||Ue["client"+e]||We["client"+e]}function Oa(e){return z(e,"getBoundingClientRect")||(Ma(e)?function(){return Ot.width=Xe.innerWidth,Ot.height=S,Ot}:function(){return _t(e)})}function Ra(e,t){var r=t.s,n=t.d2,i=t.d,o=t.a;return Math.max(0,(r="scroll"+n)&&(o=z(e,r))?o()-Oa(e)()[i]:Ma(e)?(Ue[r]||We[r])-Na(n):e[r]-e["offset"+n])}function Sa(e,t){for(var r=0;r<g.length;r+=3)t&&!~t.indexOf(g[r+1])||e(g[r],g[r+1],g[r+2])}function Ua(e){return"function"==typeof e}function Va(e){return"number"==typeof e}function Wa(e){return"object"==typeof e}function Xa(e,t,r){return e&&e.progress(t?0:1)&&r&&e.pause()}function Ya(e,t){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e)}):t(e);r&&r.totalTime&&(e.callbackAnimation=r)}}function nb(e){return Xe.getComputedStyle(e)}function pb(e,t){for(var r in t)r in e||(e[r]=t[r]);return e}function rb(e,t){var r=t.d2;return e["offset"+r]||e["client"+r]||0}function sb(e){var t,r=[],n=e.labels,i=e.duration();for(t in n)r.push(n[t]/i);return r}function ub(i){var o=Ne.utils.snap(i),a=Array.isArray(i)&&i.slice(0).sort(function(e,t){return e-t});return a?function(e,t,r){var n;if(void 0===r&&(r=.001),!t)return o(e);if(0<t){for(e-=r,n=0;n<a.length;n++)if(a[n]>=e)return a[n];return a[n-1]}for(n=a.length,e+=r;n--;)if(a[n]<=e)return a[n];return a[0]}:function(e,t,r){void 0===r&&(r=.001);var n=o(e);return!t||Math.abs(n-e)<r||n-e<0==t<0?n:o(t<0?e-i:e+i)}}function wb(t,r,e,n){return e.split(",").forEach(function(e){return t(r,e,n)})}function xb(e,t,r,n,i){return e.addEventListener(t,r,{passive:!n,capture:!!i})}function yb(e,t,r,n){return e.removeEventListener(t,r,!!n)}function zb(e,t,r){(r=r&&r.wheelHandler)&&(e(t,"wheel",r),e(t,"touchmove",r))}function Db(e,t){if(ct(e)){var r=e.indexOf("="),n=~r?(e.charAt(r-1)+1)*parseFloat(e.substr(r+1)):0;~r&&(e.indexOf("%")>r&&(n*=t/100),e=e.substr(0,r-1)),e=n+(e in q?q[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e}function Eb(e,t,r,n,i,o,a,s){var l=i.startColor,c=i.endColor,u=i.fontSize,f=i.indent,d=i.fontWeight,p=Fe.createElement("div"),g=Ma(r)||"fixed"===z(r,"pinType"),h=-1!==e.indexOf("scroller"),v=g?We:r,b=-1!==e.indexOf("start"),m=b?l:c,y="border-color:"+m+";font-size:"+u+";color:"+m+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((h||s)&&g?"fixed;":"absolute;"),!h&&!s&&g||(y+=(n===qe?I:Y)+":"+(o+parseFloat(f))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=b,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=y,p.innerText=t||0===t?e+"-"+t:e,v.children[0]?v.insertBefore(p,v.children[0]):v.appendChild(p),p._offset=p["offset"+n.op.d2],X(p,0,n,b),p}function Jb(){return 34<at()-st&&(T=T||requestAnimationFrame(Z))}function Kb(){v&&v.isPressed&&!(v.startX>We.clientWidth)||(ze.cache++,v?T=T||requestAnimationFrame(Z):Z(),st||V("scrollStart"),st=at())}function Lb(){y=Xe.innerWidth,m=Xe.innerHeight}function Mb(e){ze.cache++,!0!==e&&(Ke||h||Fe.fullscreenElement||Fe.webkitFullscreenElement||b&&y===Xe.innerWidth&&!(Math.abs(Xe.innerHeight-m)>.25*Xe.innerHeight))||c.restart(!0)}function Pb(){return yb(ne,"scrollEnd",Pb)||Mt(!0)}function Sb(e){for(var t=0;t<K.length;t+=5)(!e||K[t+4]&&K[t+4].query===e)&&(K[t].style.cssText=K[t+1],K[t].getBBox&&K[t].setAttribute("transform",K[t+2]||""),K[t+3].uncache=1)}function Tb(e,t){var r;for(je=0;je<kt.length;je++)!(r=kt[je])||t&&r._ctx!==t||(e?r.kill(1):r.revert(!0,!0));k=!0,t&&Sb(t),t||V("revert")}function Ub(e,t){ze.cache++,!t&&rt||ze.forEach(function(e){return Ua(e)&&e.cacheID++&&(e.rec=0)}),ct(e)&&(Xe.history.scrollRestoration=_=e)}function Zb(){We.appendChild(w),S=!v&&w.offsetHeight||Xe.innerHeight,We.removeChild(w)}function $b(t){return Je(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})}function hc(e,t,r,n){if(!e._gsap.swappedIn){for(var i,o=$.length,a=t.style,s=e.style;o--;)a[i=$[o]]=r[i];a.position="absolute"===r.position?"absolute":"relative","inline"===r.display&&(a.display="inline-block"),s[Y]=s[I]="auto",a.flexBasis=r.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[ft]=rb(e,He)+xt,a[dt]=rb(e,qe)+xt,a[bt]=s[mt]=s.top=s.left="0",Pt(n),s[ft]=s.maxWidth=r[ft],s[dt]=s.maxHeight=r[dt],s[bt]=r[bt],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}}function kc(e){for(var t=ee.length,r=e.style,n=[],i=0;i<t;i++)n.push(ee[i],r[ee[i]]);return n.t=e,n}function nc(e,t,r,n,i,o,a,s,l,c,u,f,d,p){Ua(e)&&(e=e(s)),ct(e)&&"max"===e.substr(0,3)&&(e=f+("="===e.charAt(4)?Db("0"+e.substr(3),r):0));var g,h,v,b=d?d.time():0;if(d&&d.seek(0),isNaN(e)||(e=+e),Va(e))d&&(e=Ne.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,f,e)),a&&X(a,r,n,!0);else{Ua(t)&&(t=t(s));var m,y,x,_,w=(e||"0").split(" ");v=J(t,s)||We,(m=_t(v)||{})&&(m.left||m.top)||"none"!==nb(v).display||(_=v.style.display,v.style.display="block",m=_t(v),_?v.style.display=_:v.style.removeProperty("display")),y=Db(w[0],m[n.d]),x=Db(w[1]||"0",r),e=m[n.p]-l[n.p]-c+y+i-x,a&&X(a,x,n,r-x<20||a._isStart&&20<x),r-=r-x}if(p&&(s[p]=e||-.001,e<0&&(e=0)),o){var S=e+r,k=o._isStart;g="scroll"+n.d2,X(o,S,n,k&&20<S||!k&&(u?Math.max(We[g],Ue[g]):o.parentNode[g])<=S+1),u&&(l=_t(a),u&&(o.style[n.op.p]=l[n.op.p]-n.op.m-o._offset+xt))}return d&&v&&(g=_t(v),d.seek(f),h=_t(v),d._caScrollDist=g[n.p]-h[n.p],e=e/d._caScrollDist*f),d&&d.seek(b),d?e:Math.round(e)}function pc(e,t,r,n){if(e.parentNode!==t){var i,o,a=e.style;if(t===We){for(i in e._stOrig=a.cssText,o=nb(e))+i||re.test(i)||!o[i]||"string"!=typeof a[i]||"0"===i||(a[i]=o[i]);a.top=r,a.left=n}else a.cssText=e._stOrig;Ne.core.getCache(e).uncache=1,t.appendChild(e)}}function qc(r,e,n){var i=e,o=i;return function(e){var t=Math.round(r());return t!==i&&t!==o&&3<Math.abs(t-i)&&3<Math.abs(t-o)&&(e=t,n&&n()),o=i,i=Math.round(e)}}function rc(e,t,r){var n={};n[t.p]="+="+r,Ne.set(e,n)}function sc(c,e){function Hk(e,t,r,n,i){var o=Hk.tween,a=t.onComplete,s={};r=r||u();var l=qc(u,r,function(){o.kill(),Hk.tween=0});return i=n&&i||0,n=n||e-r,o&&o.kill(),t[f]=e,t.inherit=!1,(t.modifiers=s)[f]=function(){return l(r+n*o.ratio+i*o.ratio*o.ratio)},t.onUpdate=function(){ze.cache++,Hk.tween&&Z()},t.onComplete=function(){Hk.tween=0,a&&a.call(o)},o=Hk.tween=Ne.to(c,t)}var u=L(c,e),f="_scroll"+e.p2;return(c[f]=u).wheelHandler=function(){return Hk.tween&&Hk.tween.kill()&&(Hk.tween=0)},xb(c,"wheel",u.wheelHandler),ne.isTouch&&xb(c,"touchmove",u.wheelHandler),Hk}var Ne,s,Xe,Fe,Ue,We,l,c,Je,Ge,Ve,u,Ke,Qe,f,je,d,p,g,Ze,$e,h,v,b,m,y,R,x,_,w,S,k,et,tt,T,rt,nt,it,ot=1,at=Date.now,D=at(),st=0,lt=0,ct=function _isString(e){return"string"==typeof e},ut=Math.abs,I="right",Y="bottom",ft="width",dt="height",pt="Right",gt="Left",ht="Top",vt="Bottom",bt="padding",mt="margin",yt="Width",H="Height",xt="px",_t=function _getBounds(e,t){var r=t&&"matrix(1, 0, 0, 1, 0, 0)"!==nb(e)[f]&&Ne.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),n=e.getBoundingClientRect();return r&&r.progress(0).kill(),n},wt={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},St={toggleActions:"play",anticipatePin:0},q={top:0,left:0,center:.5,bottom:1,right:1},X=function _positionMarker(e,t,r,n){var i={display:"block"},o=r[n?"os2":"p2"],a=r[n?"p2":"os2"];e._isFlipped=n,i[r.a+"Percent"]=n?-100:0,i[r.a]=n?"1px":0,i["border"+o+yt]=1,i["border"+a+yt]=0,i[r.p]=t+"px",Ne.set(e,i)},kt=[],Tt={},U={},W=[],V=function _dispatch(e){return U[e]&&U[e].map(function(e){return e()})||W},K=[],Ct=0,Mt=function _refreshAll(e,t){if(Ue=Fe.documentElement,We=Fe.body,l=[Xe,Fe,Ue,We],!st||e||k){Zb(),rt=ne.isRefreshing=!0,ze.forEach(function(e){return Ua(e)&&++e.cacheID&&(e.rec=e())});var r=V("refreshInit");Ze&&ne.sort(),t||Tb(),ze.forEach(function(e){Ua(e)&&(e.smooth&&(e.target.style.scrollBehavior="auto"),e(0))}),kt.slice(0).forEach(function(e){return e.refresh()}),k=!1,kt.forEach(function(e){if(e._subPinOffset&&e.pin){var t=e.vars.horizontal?"offsetWidth":"offsetHeight",r=e.pin[t];e.revert(!0,1),e.adjustPinSpacing(e.pin[t]-r),e.refresh()}}),et=1,$b(!0),kt.forEach(function(e){var t=Ra(e.scroller,e._dir),r="max"===e.vars.end||e._endClamp&&e.end>t,n=e._startClamp&&e.start>=t;(r||n)&&e.setPositions(n?t-1:e.start,r?Math.max(n?t:e.start+1,t):e.end,!0)}),$b(!1),et=0,r.forEach(function(e){return e&&e.render&&e.render(-1)}),ze.forEach(function(e){Ua(e)&&(e.smooth&&requestAnimationFrame(function(){return e.target.style.scrollBehavior="smooth"}),e.rec&&e(e.rec))}),Ub(_,1),c.pause(),Ct++,Z(rt=2),kt.forEach(function(e){return Ua(e.vars.onRefresh)&&e.vars.onRefresh(e)}),rt=ne.isRefreshing=!1,V("refresh")}else xb(ne,"scrollEnd",Pb)},j=0,Et=1,Z=function _updateAll(e){if(2===e||!rt&&!k){ne.isUpdating=!0,it&&it.update(0);var t=kt.length,r=at(),n=50<=r-D,i=t&&kt[0].scroll();if(Et=i<j?-1:1,rt||(j=i),n&&(st&&!Qe&&200<r-st&&(st=0,V("scrollEnd")),Ve=D,D=r),Et<0){for(je=t;0<je--;)kt[je]&&kt[je].update(0,n);Et=1}else for(je=0;je<t;je++)kt[je]&&kt[je].update(0,n);ne.isUpdating=!1}T=0},$=["left","top",Y,I,mt+vt,mt+pt,mt+ht,mt+gt,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],ee=$.concat([ft,dt,"boxSizing","max"+yt,"max"+H,"position",mt,bt,bt+ht,bt+pt,bt+vt,bt+gt]),te=/([A-Z])/g,Pt=function _setState(e){if(e){var t,r,n=e.t.style,i=e.length,o=0;for((e.t._gsap||Ne.core.getCache(e.t)).uncache=1;o<i;o+=2)r=e[o+1],t=e[o],r?n[t]=r:n[t]&&n.removeProperty(t.replace(te,"-$1").toLowerCase())}},Ot={left:0,top:0},re=/(webkit|moz|length|cssText|inset)/i,ne=(ScrollTrigger.prototype.init=function init(P,O){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),lt){var A,n,p,R,D,B,I,Y,H,q,N,e,X,F,U,W,G,V,t,K,b,Q,j,m,Z,y,$,x,r,_,w,ee,i,g,te,re,ne,S,o,k=(P=pb(ct(P)||Va(P)||P.nodeType?{trigger:P}:P,St)).onUpdate,T=P.toggleClass,a=P.id,C=P.onToggle,ie=P.onRefresh,M=P.scrub,oe=P.trigger,ae=P.pin,se=P.pinSpacing,le=P.invalidateOnRefresh,E=P.anticipatePin,s=P.onScrubComplete,h=P.onSnapComplete,ce=P.once,ue=P.snap,fe=P.pinReparent,l=P.pinSpacer,de=P.containerAnimation,pe=P.fastScrollEnd,ge=P.preventOverlaps,he=P.horizontal||P.containerAnimation&&!1!==P.horizontal?He:qe,ve=!M&&0!==M,be=J(P.scroller||Xe),c=Ne.core.getCache(be),me=Ma(be),ye="fixed"===("pinType"in P?P.pinType:z(be,"pinType")||me&&"fixed"),xe=[P.onEnter,P.onLeave,P.onEnterBack,P.onLeaveBack],_e=ve&&P.toggleActions.split(" "),we="markers"in P?P.markers:St.markers,Se=me?0:parseFloat(nb(be)["border"+he.p2+yt])||0,ke=this,Te=P.onRefreshInit&&function(){return P.onRefreshInit(ke)},Ce=function _getSizeFunc(e,t,r){var n=r.d,i=r.d2,o=r.a;return(o=z(e,"getBoundingClientRect"))?function(){return o()[n]}:function(){return(t?Na(i):e["client"+i])||0}}(be,me,he),Me=function _getOffsetsFunc(e,t){return!t||~Ye.indexOf(e)?Oa(e):function(){return Ot}}(be,me),Ee=0,Pe=0,Oe=0,Ae=L(be,he);if(ke._startClamp=ke._endClamp=!1,ke._dir=he,E*=45,ke.scroller=be,ke.scroll=de?de.time.bind(de):Ae,R=Ae(),ke.vars=P,O=O||P.animation,"refreshPriority"in P&&(Ze=1,-9999===P.refreshPriority&&(it=ke)),c.tweenScroll=c.tweenScroll||{top:sc(be,qe),left:sc(be,He)},ke.tweenTo=A=c.tweenScroll[he.p],ke.scrubDuration=function(e){(i=Va(e)&&e)?ee?ee.duration(e):ee=Ne.to(O,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:i,paused:!0,onComplete:function onComplete(){return s&&s(ke)}}):(ee&&ee.progress(1).kill(),ee=0)},O&&(O.vars.lazy=!1,O._initted&&!ke.isReverted||!1!==O.vars.immediateRender&&!1!==P.immediateRender&&O.duration()&&O.render(0,!0,!0),ke.animation=O.pause(),(O.scrollTrigger=ke).scrubDuration(M),_=0,a=a||O.vars.id),ue&&(Wa(ue)&&!ue.push||(ue={snapTo:ue}),"scrollBehavior"in We.style&&Ne.set(me?[We,Ue]:be,{scrollBehavior:"auto"}),ze.forEach(function(e){return Ua(e)&&e.target===(me?Fe.scrollingElement||Ue:be)&&(e.smooth=!1)}),p=Ua(ue.snapTo)?ue.snapTo:"labels"===ue.snapTo?function _getClosestLabel(t){return function(e){return Ne.utils.snap(sb(t),e)}}(O):"labelsDirectional"===ue.snapTo?function _getLabelAtDirection(r){return function(e,t){return ub(sb(r))(e,t.direction)}}(O):!1!==ue.directional?function(e,t){return ub(ue.snapTo)(e,at()-Pe<500?0:t.direction)}:Ne.utils.snap(ue.snapTo),g=ue.duration||{min:.1,max:2},g=Wa(g)?Ge(g.min,g.max):Ge(g,g),te=Ne.delayedCall(ue.delay||i/2||.1,function(){var e=Ae(),t=at()-Pe<500,r=A.tween;if(!(t||Math.abs(ke.getVelocity())<10)||r||Qe||Ee===e)ke.isActive&&Ee!==e&&te.restart(!0);else{var n,i,o=(e-B)/F,a=O&&!ve?O.totalProgress():o,s=t?0:(a-w)/(at()-Ve)*1e3||0,l=Ne.utils.clamp(-o,1-o,ut(s/2)*s/.185),c=o+(!1===ue.inertia?0:l),u=ue.onStart,f=ue.onInterrupt,d=ue.onComplete;if(n=p(c,ke),Va(n)||(n=c),i=Math.max(0,Math.round(B+n*F)),e<=I&&B<=e&&i!==e){if(r&&!r._initted&&r.data<=ut(i-e))return;!1===ue.inertia&&(l=n-o),A(i,{duration:g(ut(.185*Math.max(ut(c-a),ut(n-a))/s/.05||0)),ease:ue.ease||"power3",data:ut(i-e),onInterrupt:function onInterrupt(){return te.restart(!0)&&f&&f(ke)},onComplete:function onComplete(){ke.update(),Ee=Ae(),O&&!ve&&(ee?ee.resetTo("totalProgress",n,O._tTime/O._tDur):O.progress(n)),_=w=O&&!ve?O.totalProgress():ke.progress,h&&h(ke),d&&d(ke)}},e,l*F,i-e-l*F),u&&u(ke,A.tween)}}}).pause()),a&&(Tt[a]=ke),o=(o=(oe=ke.trigger=J(oe||!0!==ae&&ae))&&oe._gsap&&oe._gsap.stRevert)&&o(ke),ae=!0===ae?oe:J(ae),ct(T)&&(T={targets:oe,className:T}),ae&&(!1===se||se===mt||(se=!(!se&&ae.parentNode&&ae.parentNode.style&&"flex"===nb(ae.parentNode).display)&&bt),ke.pin=ae,(n=Ne.core.getCache(ae)).spacer?U=n.pinState:(l&&((l=J(l))&&!l.nodeType&&(l=l.current||l.nativeElement),n.spacerIsNative=!!l,l&&(n.spacerState=kc(l))),n.spacer=V=l||Fe.createElement("div"),V.classList.add("pin-spacer"),a&&V.classList.add("pin-spacer-"+a),n.pinState=U=kc(ae)),!1!==P.force3D&&Ne.set(ae,{force3D:!0}),ke.spacer=V=n.spacer,r=nb(ae),m=r[se+he.os2],K=Ne.getProperty(ae),b=Ne.quickSetter(ae,he.a,xt),hc(ae,V,r),G=kc(ae)),we){e=Wa(we)?pb(we,wt):wt,q=Eb("scroller-start",a,be,he,e,0),N=Eb("scroller-end",a,be,he,e,0,q),t=q["offset"+he.op.d2];var u=J(z(be,"content")||be);Y=this.markerStart=Eb("start",a,u,he,e,t,0,de),H=this.markerEnd=Eb("end",a,u,he,e,t,0,de),de&&(S=Ne.quickSetter([Y,H],he.a,xt)),ye||Ye.length&&!0===z(be,"fixedMarkers")||(function _makePositionable(e){var t=nb(e).position;e.style.position="absolute"===t||"fixed"===t?t:"relative"}(me?We:be),Ne.set([q,N],{force3D:!0}),y=Ne.quickSetter(q,he.a,xt),x=Ne.quickSetter(N,he.a,xt))}if(de){var f=de.vars.onUpdate,d=de.vars.onUpdateParams;de.eventCallback("onUpdate",function(){ke.update(0,0,1),f&&f.apply(de,d||[])})}if(ke.previous=function(){return kt[kt.indexOf(ke)-1]},ke.next=function(){return kt[kt.indexOf(ke)+1]},ke.revert=function(e,t){if(!t)return ke.kill(!0);var r=!1!==e||!ke.enabled,n=Ke;r!==ke.isReverted&&(r&&(re=Math.max(Ae(),ke.scroll.rec||0),Oe=ke.progress,ne=O&&O.progress()),Y&&[Y,H,q,N].forEach(function(e){return e.style.display=r?"none":"block"}),r&&(Ke=ke).update(r),!ae||fe&&ke.isActive||(r?function _swapPinOut(e,t,r){Pt(r);var n=e._gsap;if(n.spacerIsNative)Pt(n.spacerState);else if(e._gsap.swappedIn){var i=t.parentNode;i&&(i.insertBefore(e,t),i.removeChild(t))}e._gsap.swappedIn=!1}(ae,V,U):hc(ae,V,nb(ae),Z)),r||ke.update(r),Ke=n,ke.isReverted=r)},ke.refresh=function(e,t,r,n){if(!Ke&&ke.enabled||t)if(ae&&e&&st)xb(ScrollTrigger,"scrollEnd",Pb);else{!rt&&Te&&Te(ke),Ke=ke,A.tween&&!r&&(A.tween.kill(),A.tween=0),ee&&ee.pause(),le&&O&&(O.revert({kill:!1}).invalidate(),O.getChildren&&O.getChildren(!0,!0,!1).forEach(function(e){return e.vars.immediateRender&&e.render(0,!0,!0)})),ke.isReverted||ke.revert(!0,!0),ke._subPinOffset=!1;var i,o,a,s,l,c,u,f,d,p,g,h,v,b=Ce(),m=Me(),y=de?de.duration():Ra(be,he),x=F<=.01||!F,_=0,w=n||0,S=Wa(r)?r.end:P.end,k=P.endTrigger||oe,T=Wa(r)?r.start:P.start||(0!==P.start&&oe?ae?"0 0":"0 100%":0),C=ke.pinnedContainer=P.pinnedContainer&&J(P.pinnedContainer,ke),M=oe&&Math.max(0,kt.indexOf(ke))||0,E=M;for(we&&Wa(r)&&(h=Ne.getProperty(q,he.p),v=Ne.getProperty(N,he.p));0<E--;)(c=kt[E]).end||c.refresh(0,1)||(Ke=ke),!(u=c.pin)||u!==oe&&u!==ae&&u!==C||c.isReverted||((p=p||[]).unshift(c),c.revert(!0,!0)),c!==kt[E]&&(M--,E--);for(Ua(T)&&(T=T(ke)),T=Da(T,"start",ke),B=nc(T,oe,b,he,Ae(),Y,q,ke,m,Se,ye,y,de,ke._startClamp&&"_startClamp")||(ae?-.001:0),Ua(S)&&(S=S(ke)),ct(S)&&!S.indexOf("+=")&&(~S.indexOf(" ")?S=(ct(T)?T.split(" ")[0]:"")+S:(_=Db(S.substr(2),b),S=ct(T)?T:(de?Ne.utils.mapRange(0,de.duration(),de.scrollTrigger.start,de.scrollTrigger.end,B):B)+_,k=oe)),S=Da(S,"end",ke),I=Math.max(B,nc(S||(k?"100% 0":y),k,b,he,Ae()+_,H,N,ke,m,Se,ye,y,de,ke._endClamp&&"_endClamp"))||-.001,_=0,E=M;E--;)(u=(c=kt[E]).pin)&&c.start-c._pinPush<=B&&!de&&0<c.end&&(i=c.end-(ke._startClamp?Math.max(0,c.start):c.start),(u===oe&&c.start-c._pinPush<B||u===C)&&isNaN(T)&&(_+=i*(1-c.progress)),u===ae&&(w+=i));if(B+=_,I+=_,ke._startClamp&&(ke._startClamp+=_),ke._endClamp&&!rt&&(ke._endClamp=I||-.001,I=Math.min(I,Ra(be,he))),F=I-B||(B-=.01)&&.001,x&&(Oe=Ne.utils.clamp(0,1,Ne.utils.normalize(B,I,re))),ke._pinPush=w,Y&&_&&((i={})[he.a]="+="+_,C&&(i[he.p]="-="+Ae()),Ne.set([Y,H],i)),!ae||et&&ke.end>=Ra(be,he)){if(oe&&Ae()&&!de)for(o=oe.parentNode;o&&o!==We;)o._pinOffset&&(B-=o._pinOffset,I-=o._pinOffset),o=o.parentNode}else i=nb(ae),s=he===qe,a=Ae(),Q=parseFloat(K(he.a))+w,!y&&1<I&&(g={style:g=(me?Fe.scrollingElement||Ue:be).style,value:g["overflow"+he.a.toUpperCase()]},me&&"scroll"!==nb(We)["overflow"+he.a.toUpperCase()]&&(g.style["overflow"+he.a.toUpperCase()]="scroll")),hc(ae,V,i),G=kc(ae),o=_t(ae,!0),f=ye&&L(be,s?He:qe)(),se?((Z=[se+he.os2,F+w+xt]).t=V,(E=se===bt?rb(ae,he)+F+w:0)&&(Z.push(he.d,E+xt),"auto"!==V.style.flexBasis&&(V.style.flexBasis=E+xt)),Pt(Z),C&&kt.forEach(function(e){e.pin===C&&!1!==e.vars.pinSpacing&&(e._subPinOffset=!0)}),ye&&Ae(re)):(E=rb(ae,he))&&"auto"!==V.style.flexBasis&&(V.style.flexBasis=E+xt),ye&&((l={top:o.top+(s?a-B:f)+xt,left:o.left+(s?f:a-B)+xt,boxSizing:"border-box",position:"fixed"})[ft]=l.maxWidth=Math.ceil(o.width)+xt,l[dt]=l.maxHeight=Math.ceil(o.height)+xt,l[mt]=l[mt+ht]=l[mt+pt]=l[mt+vt]=l[mt+gt]="0",l[bt]=i[bt],l[bt+ht]=i[bt+ht],l[bt+pt]=i[bt+pt],l[bt+vt]=i[bt+vt],l[bt+gt]=i[bt+gt],W=function _copyState(e,t,r){for(var n,i=[],o=e.length,a=r?8:0;a<o;a+=2)n=e[a],i.push(n,n in t?t[n]:e[a+1]);return i.t=e.t,i}(U,l,fe),rt&&Ae(0)),O?(d=O._initted,$e(1),O.render(O.duration(),!0,!0),j=K(he.a)-Q+F+w,$=1<Math.abs(F-j),ye&&$&&W.splice(W.length-2,2),O.render(0,!0,!0),d||O.invalidate(!0),O.parent||O.totalTime(O.totalTime()),$e(0)):j=F,g&&(g.value?g.style["overflow"+he.a.toUpperCase()]=g.value:g.style.removeProperty("overflow-"+he.a));p&&p.forEach(function(e){return e.revert(!1,!0)}),ke.start=B,ke.end=I,R=D=rt?re:Ae(),de||rt||(R<re&&Ae(re),ke.scroll.rec=0),ke.revert(!1,!0),Pe=at(),te&&(Ee=-1,te.restart(!0)),Ke=0,O&&ve&&(O._initted||ne)&&O.progress()!==ne&&O.progress(ne||0,!0).render(O.time(),!0,!0),(x||Oe!==ke.progress||de||le||O&&!O._initted)&&(O&&!ve&&(O._initted||Oe||!1!==O.vars.immediateRender)&&O.totalProgress(de&&B<-.001&&!Oe?Ne.utils.normalize(B,I,0):Oe,!0),ke.progress=x||(R-B)/F===Oe?0:Oe),ae&&se&&(V._pinOffset=Math.round(ke.progress*j)),ee&&ee.invalidate(),isNaN(h)||(h-=Ne.getProperty(q,he.p),v-=Ne.getProperty(N,he.p),rc(q,he,h),rc(Y,he,h-(n||0)),rc(N,he,v),rc(H,he,v-(n||0))),x&&!rt&&ke.update(),!ie||rt||X||(X=!0,ie(ke),X=!1)}},ke.getVelocity=function(){return(Ae()-D)/(at()-Ve)*1e3||0},ke.endAnimation=function(){Xa(ke.callbackAnimation),O&&(ee?ee.progress(1):O.paused()?ve||Xa(O,ke.direction<0,1):Xa(O,O.reversed()))},ke.labelToScroll=function(e){return O&&O.labels&&(B||ke.refresh()||B)+O.labels[e]/O.duration()*F||0},ke.getTrailing=function(t){var e=kt.indexOf(ke),r=0<ke.direction?kt.slice(0,e).reverse():kt.slice(e+1);return(ct(t)?r.filter(function(e){return e.vars.preventOverlaps===t}):r).filter(function(e){return 0<ke.direction?e.end<=B:e.start>=I})},ke.update=function(e,t,r){if(!de||r||e){var n,i,o,a,s,l,c,u=!0===rt?re:ke.scroll(),f=e?0:(u-B)/F,d=f<0?0:1<f?1:f||0,p=ke.progress;if(t&&(D=R,R=de?Ae():u,ue&&(w=_,_=O&&!ve?O.totalProgress():d)),E&&ae&&!Ke&&!ot&&st&&(!d&&B<u+(u-D)/(at()-Ve)*E?d=1e-4:1===d&&I>u+(u-D)/(at()-Ve)*E&&(d=.9999)),d!==p&&ke.enabled){if(a=(s=(n=ke.isActive=!!d&&d<1)!=(!!p&&p<1))||!!d!=!!p,ke.direction=p<d?1:-1,ke.progress=d,a&&!Ke&&(i=d&&!p?0:1===d?1:1===p?2:3,ve&&(o=!s&&"none"!==_e[i+1]&&_e[i+1]||_e[i],c=O&&("complete"===o||"reset"===o||o in O))),ge&&(s||c)&&(c||M||!O)&&(Ua(ge)?ge(ke):ke.getTrailing(ge).forEach(function(e){return e.endAnimation()})),ve||(!ee||Ke||ot?O&&O.totalProgress(d,!(!Ke||!Pe&&!e)):(ee._dp._time-ee._start!==ee._time&&ee.render(ee._dp._time-ee._start),ee.resetTo?ee.resetTo("totalProgress",d,O._tTime/O._tDur):(ee.vars.totalProgress=d,ee.invalidate().restart()))),ae)if(e&&se&&(V.style[se+he.os2]=m),ye){if(a){if(l=!e&&p<d&&u<I+1&&u+1>=Ra(be,he),fe)if(e||!n&&!l)pc(ae,V);else{var g=_t(ae,!0),h=u-B;pc(ae,We,g.top+(he===qe?h:0)+xt,g.left+(he===qe?0:h)+xt)}Pt(n||l?W:G),$&&d<1&&n||b(Q+(1!==d||l?0:j))}}else b(Ja(Q+j*d));!ue||A.tween||Ke||ot||te.restart(!0),T&&(s||ce&&d&&(d<1||!tt))&&Je(T.targets).forEach(function(e){return e.classList[n||ce?"add":"remove"](T.className)}),!k||ve||e||k(ke),a&&!Ke?(ve&&(c&&("complete"===o?O.pause().totalProgress(1):"reset"===o?O.restart(!0).pause():"restart"===o?O.restart(!0):O[o]()),k&&k(ke)),!s&&tt||(C&&s&&Ya(ke,C),xe[i]&&Ya(ke,xe[i]),ce&&(1===d?ke.kill(!1,1):xe[i]=0),s||xe[i=1===d?1:3]&&Ya(ke,xe[i])),pe&&!n&&Math.abs(ke.getVelocity())>(Va(pe)?pe:2500)&&(Xa(ke.callbackAnimation),ee?ee.progress(1):Xa(O,"reverse"===o?1:!d,1))):ve&&k&&!Ke&&k(ke)}if(x){var v=de?u/de.duration()*(de._caScrollDist||0):u;y(v+(q._isFlipped?1:0)),x(v)}S&&S(-u/de.duration()*(de._caScrollDist||0))}},ke.enable=function(e,t){ke.enabled||(ke.enabled=!0,xb(be,"resize",Mb),me||xb(be,"scroll",Kb),Te&&xb(ScrollTrigger,"refreshInit",Te),!1!==e&&(ke.progress=Oe=0,R=D=Ee=Ae()),!1!==t&&ke.refresh())},ke.getTween=function(e){return e&&A?A.tween:ee},ke.setPositions=function(e,t,r,n){if(de){var i=de.scrollTrigger,o=de.duration(),a=i.end-i.start;e=i.start+a*e/o,t=i.start+a*t/o}ke.refresh(!1,!1,{start:Ea(e,r&&!!ke._startClamp),end:Ea(t,r&&!!ke._endClamp)},n),ke.update()},ke.adjustPinSpacing=function(e){if(Z&&e){var t=Z.indexOf(he.d)+1;Z[t]=parseFloat(Z[t])+e+xt,Z[1]=parseFloat(Z[1])+e+xt,Pt(Z)}},ke.disable=function(e,t){if(ke.enabled&&(!1!==e&&ke.revert(!0,!0),ke.enabled=ke.isActive=!1,t||ee&&ee.pause(),re=0,n&&(n.uncache=1),Te&&yb(ScrollTrigger,"refreshInit",Te),te&&(te.pause(),A.tween&&A.tween.kill()&&(A.tween=0)),!me)){for(var r=kt.length;r--;)if(kt[r].scroller===be&&kt[r]!==ke)return;yb(be,"resize",Mb),me||yb(be,"scroll",Kb)}},ke.kill=function(e,t){ke.disable(e,t),ee&&!t&&ee.kill(),a&&delete Tt[a];var r=kt.indexOf(ke);0<=r&&kt.splice(r,1),r===je&&0<Et&&je--,r=0,kt.forEach(function(e){return e.scroller===ke.scroller&&(r=1)}),r||rt||(ke.scroll.rec=0),O&&(O.scrollTrigger=null,e&&O.revert({kill:!1}),t||O.kill()),Y&&[Y,H,q,N].forEach(function(e){return e.parentNode&&e.parentNode.removeChild(e)}),it===ke&&(it=0),ae&&(n&&(n.uncache=1),r=0,kt.forEach(function(e){return e.pin===ae&&r++}),r||(n.spacer=0)),P.onKill&&P.onKill(ke)},kt.push(ke),ke.enable(!1,!1),o&&o(ke),O&&O.add&&!F){var v=ke.update;ke.update=function(){ke.update=v,ze.cache++,B||I||ke.refresh()},Ne.delayedCall(.01,ke.update),F=.01,B=I=0}else ke.refresh();ae&&function _queueRefreshAll(){if(nt!==Ct){var e=nt=Ct;requestAnimationFrame(function(){return e===Ct&&Mt(!0)})}}()}else this.update=this.refresh=this.kill=Ia},ScrollTrigger.register=function register(e){return s||(Ne=e||La(),Ka()&&window.document&&ScrollTrigger.enable(),s=lt),s},ScrollTrigger.defaults=function defaults(e){if(e)for(var t in e)St[t]=e[t];return St},ScrollTrigger.disable=function disable(t,r){lt=0,kt.forEach(function(e){return e[r?"kill":"disable"](t)}),yb(Xe,"wheel",Kb),yb(Fe,"scroll",Kb),clearInterval(u),yb(Fe,"touchcancel",Ia),yb(We,"touchstart",Ia),wb(yb,Fe,"pointerdown,touchstart,mousedown",Ga),wb(yb,Fe,"pointerup,touchend,mouseup",Ha),c.kill(),Sa(yb);for(var e=0;e<ze.length;e+=3)zb(yb,ze[e],ze[e+1]),zb(yb,ze[e],ze[e+2])},ScrollTrigger.enable=function enable(){if(Xe=window,Fe=document,Ue=Fe.documentElement,We=Fe.body,Ne&&(Je=Ne.utils.toArray,Ge=Ne.utils.clamp,x=Ne.core.context||Ia,$e=Ne.core.suppressOverwrites||Ia,_=Xe.history.scrollRestoration||"auto",j=Xe.pageYOffset||0,Ne.core.globals("ScrollTrigger",ScrollTrigger),We)){lt=1,(w=document.createElement("div")).style.height="100vh",w.style.position="absolute",Zb(),function _rafBugFix(){return lt&&requestAnimationFrame(_rafBugFix)}(),E.register(Ne),ScrollTrigger.isTouch=E.isTouch,R=E.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),b=1===E.isTouch,xb(Xe,"wheel",Kb),l=[Xe,Fe,Ue,We],Ne.matchMedia?(ScrollTrigger.matchMedia=function(e){var t,r=Ne.matchMedia();for(t in e)r.add(t,e[t]);return r},Ne.addEventListener("matchMediaInit",function(){return Tb()}),Ne.addEventListener("matchMediaRevert",function(){return Sb()}),Ne.addEventListener("matchMedia",function(){Mt(0,1),V("matchMedia")}),Ne.matchMedia().add("(orientation: portrait)",function(){return Lb(),Lb})):console.warn("Requires GSAP 3.11.0 or later"),Lb(),xb(Fe,"scroll",Kb);var e,t,r=We.hasAttribute("style"),n=We.style,i=n.borderTopStyle,o=Ne.core.Animation.prototype;for(o.revert||Object.defineProperty(o,"revert",{value:function value(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",e=_t(We),qe.m=Math.round(e.top+qe.sc())||0,He.m=Math.round(e.left+He.sc())||0,i?n.borderTopStyle=i:n.removeProperty("border-top-style"),r||(We.setAttribute("style",""),We.removeAttribute("style")),u=setInterval(Jb,250),Ne.delayedCall(.5,function(){return ot=0}),xb(Fe,"touchcancel",Ia),xb(We,"touchstart",Ia),wb(xb,Fe,"pointerdown,touchstart,mousedown",Ga),wb(xb,Fe,"pointerup,touchend,mouseup",Ha),f=Ne.utils.checkPrefix("transform"),ee.push(f),s=at(),c=Ne.delayedCall(.2,Mt).pause(),g=[Fe,"visibilitychange",function(){var e=Xe.innerWidth,t=Xe.innerHeight;Fe.hidden?(d=e,p=t):d===e&&p===t||Mb()},Fe,"DOMContentLoaded",Mt,Xe,"load",Mt,Xe,"resize",Mb],Sa(xb),kt.forEach(function(e){return e.enable(0,1)}),t=0;t<ze.length;t+=3)zb(yb,ze[t],ze[t+1]),zb(yb,ze[t],ze[t+2])}},ScrollTrigger.config=function config(e){"limitCallbacks"in e&&(tt=!!e.limitCallbacks);var t=e.syncInterval;t&&clearInterval(u)||(u=t)&&setInterval(Jb,t),"ignoreMobileResize"in e&&(b=1===ScrollTrigger.isTouch&&e.ignoreMobileResize),"autoRefreshEvents"in e&&(Sa(yb)||Sa(xb,e.autoRefreshEvents||"none"),h=-1===(e.autoRefreshEvents+"").indexOf("resize"))},ScrollTrigger.scrollerProxy=function scrollerProxy(e,t){var r=J(e),n=ze.indexOf(r),i=Ma(r);~n&&ze.splice(n,i?6:2),t&&(i?Ye.unshift(Xe,t,We,t,Ue,t):Ye.unshift(r,t))},ScrollTrigger.clearMatchMedia=function clearMatchMedia(t){kt.forEach(function(e){return e._ctx&&e._ctx.query===t&&e._ctx.kill(!0,!0)})},ScrollTrigger.isInViewport=function isInViewport(e,t,r){var n=(ct(e)?J(e):e).getBoundingClientRect(),i=n[r?ft:dt]*t||0;return r?0<n.right-i&&n.left+i<Xe.innerWidth:0<n.bottom-i&&n.top+i<Xe.innerHeight},ScrollTrigger.positionInViewport=function positionInViewport(e,t,r){ct(e)&&(e=J(e));var n=e.getBoundingClientRect(),i=n[r?ft:dt],o=null==t?i/2:t in q?q[t]*i:~t.indexOf("%")?parseFloat(t)*i/100:parseFloat(t)||0;return r?(n.left+o)/Xe.innerWidth:(n.top+o)/Xe.innerHeight},ScrollTrigger.killAll=function killAll(e){if(kt.slice(0).forEach(function(e){return"ScrollSmoother"!==e.vars.id&&e.kill()}),!0!==e){var t=U.killAll||[];U={},t.forEach(function(e){return e()})}},ScrollTrigger);function ScrollTrigger(e,t){s||ScrollTrigger.register(Ne)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),x(this),this.init(e,t)}ne.version="3.13.0",ne.saveStyles=function(e){return e?Je(e).forEach(function(e){if(e&&e.style){var t=K.indexOf(e);0<=t&&K.splice(t,5),K.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ne.core.getCache(e),x())}}):K},ne.revert=function(e,t){return Tb(!e,t)},ne.create=function(e,t){return new ne(e,t)},ne.refresh=function(e){return e?Mb(!0):(s||ne.register())&&Mt(!0)},ne.update=function(e){return++ze.cache&&Z(!0===e?2:0)},ne.clearScrollMemory=Ub,ne.maxScroll=function(e,t){return Ra(e,t?He:qe)},ne.getScrollFunc=function(e,t){return L(J(e),t?He:qe)},ne.getById=function(e){return Tt[e]},ne.getAll=function(){return kt.filter(function(e){return"ScrollSmoother"!==e.vars.id})},ne.isScrolling=function(){return!!st},ne.snapDirectional=ub,ne.addEventListener=function(e,t){var r=U[e]||(U[e]=[]);~r.indexOf(t)||r.push(t)},ne.removeEventListener=function(e,t){var r=U[e],n=r&&r.indexOf(t);0<=n&&r.splice(n,1)},ne.batch=function(e,t){function Jp(e,t){var r=[],n=[],i=Ne.delayedCall(o,function(){t(r,n),r=[],n=[]}).pause();return function(e){r.length||i.restart(!0),r.push(e.trigger),n.push(e),a<=r.length&&i.progress(1)}}var r,n=[],i={},o=t.interval||.016,a=t.batchMax||1e9;for(r in t)i[r]="on"===r.substr(0,2)&&Ua(t[r])&&"onRefreshInit"!==r?Jp(0,t[r]):t[r];return Ua(a)&&(a=a(),xb(ne,"refresh",function(){return a=t.batchMax()})),Je(e).forEach(function(e){var t={};for(r in i)t[r]=i[r];t.trigger=e,n.push(ne.create(t))}),n};function uc(e,t,r,n){return n<t?e(n):t<0&&e(0),n<r?(n-t)/(r-t):r<0?t/(t-r):1}function vc(e,t){!0===t?e.style.removeProperty("touch-action"):e.style.touchAction=!0===t?"auto":t?"pan-"+t+(E.isTouch?" pinch-zoom":""):"none",e===Ue&&vc(We,t)}function xc(e){var t,r=e.event,n=e.target,i=e.axis,o=(r.changedTouches?r.changedTouches[0]:r).target,a=o._gsap||Ne.core.getCache(o),s=at();if(!a._isScrollT||2e3<s-a._isScrollT){for(;o&&o!==We&&(o.scrollHeight<=o.clientHeight&&o.scrollWidth<=o.clientWidth||!oe[(t=nb(o)).overflowY]&&!oe[t.overflowX]);)o=o.parentNode;a._isScroll=o&&o!==n&&!Ma(o)&&(oe[(t=nb(o)).overflowY]||oe[t.overflowX]),a._isScrollT=s}!a._isScroll&&"x"!==i||(r.stopPropagation(),r._gsapAllow=!0)}function yc(e,t,r,n){return E.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:n=n&&xc,onPress:n,onDrag:n,onScroll:n,onEnable:function onEnable(){return r&&xb(Fe,E.eventTypes[0],se,!1,!0)},onDisable:function onDisable(){return yb(Fe,E.eventTypes[0],se,!0)}})}function Cc(e){function Gq(){return i=!1}function Jq(){o=Ra(p,qe),T=Ge(R?1:0,o),f&&(k=Ge(0,Ra(p,He))),l=Ct}function Kq(){v._gsap.y=Ja(parseFloat(v._gsap.y)+b.offset)+"px",v.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(v._gsap.y)+", 0, 1)",b.offset=b.cacheID=0}function Qq(){Jq(),a.isActive()&&a.vars.scrollY>o&&(b()>o?a.progress(1)&&b(o):a.resetTo("scrollY",o))}Wa(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var n,o,l,i,a,c,u,s,f=e.normalizeScrollX,t=e.momentum,r=e.allowNestedScroll,d=e.onRelease,p=J(e.target)||Ue,g=Ne.core.globals().ScrollSmoother,h=g&&g.get(),v=R&&(e.content&&J(e.content)||h&&!1!==e.content&&!h.smooth()&&h.content()),b=L(p,qe),m=L(p,He),y=1,x=(E.isTouch&&Xe.visualViewport?Xe.visualViewport.scale*Xe.visualViewport.width:Xe.outerWidth)/Xe.innerWidth,_=0,w=Ua(t)?function(){return t(n)}:function(){return t||2.8},S=yc(p,e.type,!0,r),k=Ia,T=Ia;return v&&Ne.set(v,{y:"+=0"}),e.ignoreCheck=function(e){return R&&"touchmove"===e.type&&function ignoreDrag(){if(i){requestAnimationFrame(Gq);var e=Ja(n.deltaY/2),t=T(b.v-e);if(v&&t!==b.v+b.offset){b.offset=t-b.v;var r=Ja((parseFloat(v&&v._gsap.y)||0)-b.offset);v.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+r+", 0, 1)",v._gsap.y=r+"px",b.cacheID=ze.cache,Z()}return!0}b.offset&&Kq(),i=!0}()||1.05<y&&"touchstart"!==e.type||n.isGesturing||e.touches&&1<e.touches.length},e.onPress=function(){i=!1;var e=y;y=Ja((Xe.visualViewport&&Xe.visualViewport.scale||1)/x),a.pause(),e!==y&&vc(p,1.01<y||!f&&"x"),c=m(),u=b(),Jq(),l=Ct},e.onRelease=e.onGestureStart=function(e,t){if(b.offset&&Kq(),t){ze.cache++;var r,n,i=w();f&&(n=(r=m())+.05*i*-e.velocityX/.227,i*=uc(m,r,n,Ra(p,He)),a.vars.scrollX=k(n)),n=(r=b())+.05*i*-e.velocityY/.227,i*=uc(b,r,n,Ra(p,qe)),a.vars.scrollY=T(n),a.invalidate().duration(i).play(.01),(R&&a.vars.scrollY>=o||o-1<=r)&&Ne.to({},{onUpdate:Qq,duration:i})}else s.restart(!0);d&&d(e)},e.onWheel=function(){a._ts&&a.pause(),1e3<at()-_&&(l=0,_=at())},e.onChange=function(e,t,r,n,i){if(Ct!==l&&Jq(),t&&f&&m(k(n[2]===t?c+(e.startX-e.x):m()+t-n[1])),r){b.offset&&Kq();var o=i[2]===r,a=o?u+e.startY-e.y:b()+r-i[1],s=T(a);o&&a!==s&&(u+=s-a),b(s)}(r||t)&&Z()},e.onEnable=function(){vc(p,!f&&"x"),ne.addEventListener("refresh",Qq),xb(Xe,"resize",Qq),b.smooth&&(b.target.style.scrollBehavior="auto",b.smooth=m.smooth=!1),S.enable()},e.onDisable=function(){vc(p,!0),yb(Xe,"resize",Qq),ne.removeEventListener("refresh",Qq),S.kill()},e.lockAxis=!1!==e.lockAxis,((n=new E(e)).iOS=R)&&!b()&&b(1),R&&Ne.ticker.add(Ia),s=n._dc,a=Ne.to(n,{ease:"power4",paused:!0,inherit:!1,scrollX:f?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:qc(b,b(),function(){return a.pause()})},onUpdate:Z,onComplete:s.vars.onComplete}),n}var ie,oe={auto:1,scroll:1},ae=/(input|label|select|textarea)/i,se=function _captureInputs(e){var t=ae.test(e.target.tagName);(t||ie)&&(e._gsapAllow=!0,ie=t)};ne.sort=function(e){if(Ua(e))return kt.sort(e);var t=Xe.pageYOffset||0;return ne.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+Xe.innerHeight}),kt.sort(e||function(e,t){return-1e6*(e.vars.refreshPriority||0)+(e.vars.containerAnimation?1e6:e._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+-1e6*(t.vars.refreshPriority||0))})},ne.observe=function(e){return new E(e)},ne.normalizeScroll=function(e){if(void 0===e)return v;if(!0===e&&v)return v.enable();if(!1===e)return v&&v.kill(),void(v=e);var t=e instanceof E?e:Cc(e);return v&&v.target===t.target&&v.kill(),Ma(t.target)&&(v=t),t},ne.core={_getVelocityProp:M,_inputObserver:yc,_scrollers:ze,_proxies:Ye,bridge:{ss:function ss(){st||V("scrollStart"),st=at()},ref:function ref(){return Ke}}},La()&&Ne.registerPlugin(ne),e.ScrollTrigger=ne,e.default=ne;if (typeof(window)==="undefined"||window!==e){Object.defineProperty(e,"__esModule",{value:!0})} else {delete e.default}});


;gsap.registerPlugin(ScrollTrigger);

;(()=>{
  'use strict';
  const root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const hero=document.querySelector('#hero'), toggle=hero.querySelector('[data-signal-toggle]');
  const slow=hero.querySelector('#settle-beat'), rate=hero.querySelector('.pulse-caption b');
  const surfaces=['vw-home-signal','vw-signal-echo'].map((id,i)=>{
    const el=document.getElementById(id);
    return {el,c:el.getContext('2d'),echo:i===1,shown:false};
  });
  const tau=2*Math.PI, fract=n=>n-Math.floor(n), bell=x=>Math.exp(-x*x);
  let running=!reduced.matches, bpm=64, origin=performance.now(), phase=.34, raf=0,last=0;
  let aim=.4, lens=aim, power=0, hover=0, touchUntil=0;
  // One monotonic beat clock. Only the writing head moves, never the recorded strip.
  function clock(){return phase+(running&&!document.hidden?Math.max(0,performance.now()-origin)*bpm/60000:0)}
  function sync(){const now=performance.now(); if(running)phase+=Math.max(0,now-origin)*bpm/60000;origin=now}
  const period=()=>Math.min(119,Math.max(76,innerWidth*.108));
  function sweep(w,beat=clock()){
    const px=period(), step=px*beat+w*.305;
    return {px,head:step%w,start:Math.floor(step/w)*w/px-w*.305/px};
  }
  window.vwPhase=clock;
  window.vwMonitor={sweep,period,get bpm(){return bpm}};
  // One stylised cycle including the small deflections either side of the peak.
  const cycle=Float32Array.from({length:2048},(_,i)=>{
    const t=i/2048;
    return -.108*bell((t-.18)/.048)+.097*bell((t-.304)/.018)-bell((t-.35)/.022)+.31*bell((t-.395)/.025)-.207*bell((t-.62)/.078);
  });
  function glow(c,x,y,r,color){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,'#fff7e6');g.addColorStop(.18,color+'db');g.addColorStop(.42,color+'47');g.addColorStop(1,color+'00');
    c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
  }
  function backdrop(s,y){
    const {c,w,h}=s;
    c.save();
    const shade=c.createLinearGradient(0,0,w,0);
    for(const [pos,clr] of [[0,'#62b7e31a'],[.24,'#6ecfff66'],[.5,'#6dc8fd15'],[.72,'#67caff4f'],[1,'#629cda15']])shade.addColorStop(pos,clr);
    c.strokeStyle=shade;c.lineWidth=.65;
    for(let j=0;j<20;j++){
      c.beginPath();
      const k=j/19-.5;
      for(let i=0;i<=w+5;i+=5){
        const u=i/w,v=u*tau;
        const bend=.08*Math.sin(v*1.8+k*1.4)+.17*k*Math.sin(v*2.24+3.6*k)+.055*Math.cos(2.6*v+k);
        c.lineTo(i,y+h*bend);
      }
      c.stroke();
    }
    c.fillStyle='#a9d9fc42';
    for(let i=0;i<w;i+=10){
      c.fillRect(i,y-2,1,i%50?3:7);
      if(i%20===0)for(let j=-2;j<=2;j++)if(j)c.fillRect(i,y+j*19,1,1);
    }
    c.restore();
  }
  function paint(s,beat=clock()){
    const {w,h,c,echo}=s;
    if(!w||!h)return;
    const {px,head,start}=sweep(w,beat),center=h*(echo?.52:.598), height=Math.min(h*(echo?.37:.346),px*.45);
    const accent=bell((fract(beat-.11)-.24)/.065)+.36*bell((fract(beat-.11)-.49)/.11);
    if(!echo){
      hero.style.setProperty('--beat7',accent.toFixed(3));
      hero.style.setProperty('--bloom',(.16+accent*.76).toFixed(3));
      hero.style.setProperty('--sweep',(1-fract(beat-.35)).toFixed(3));
      hero.style.setProperty('--flash7',(1-fract(beat+.13)).toFixed(3));
    }
    c.clearRect(0,0,w,h);
    if(!echo)c.drawImage(s.film,0,0,w,h);
    const focus=echo?0:lens*w, force=echo?0:power;
    function coord(i,base){
      const delta=i-focus;
      const t=base+(i-(force?delta*.34*force*bell(delta/69):0))/px;
      const a=Math.floor(t);
      const z=cycle[Math.floor(fract(t)*2048)]*(.957+.043*Math.sin(a*1.83));
      return center+height*(z+.021*Math.sin(t*3.1));
    }
    const gap=px*.175,trail=Math.min(w*.45,px*1.42);
    c.lineCap='round';c.lineJoin='round';
    // Split at the sweep seam so there is no vertical jump between consecutive strips.
    for(let pass=0;pass<2;pass++){
      const a=pass?head+gap:0,b=pass?w:head,base=pass?start-w/px:start;
      if(b<=a)continue;
      const path=new Path2D();
      for(let i=a;i<b;i+=.5)path.lineTo(i,coord(i,base));
      path.lineTo(b,coord(b,base));
      const edge=pass?w+head:head;
      const light=c.createLinearGradient(edge-trail,0,edge,0);
      light.addColorStop(0,echo?'#78b0dd85':'#81c4eeb9');light.addColorStop(.44,'#85d4ff'); light.addColorStop(.73,'#dcf7ff');light.addColorStop(.83,'#ffc193');light.addColorStop(.97,'#ff925f');light.addColorStop(1,'#fff1cb');
      c.strokeStyle=light;
      c.globalAlpha=.14;c.lineWidth=4;c.stroke(path);
      c.globalAlpha=1;c.lineWidth=echo?1.15:1.56;c.stroke(path);
      if(force&&focus>=a&&focus<=b){
        const point=coord(focus,base);
        c.globalAlpha=force;c.strokeStyle='#cbecff77';c.lineWidth=1;
        c.beginPath();c.moveTo(focus,center-height*1.13);c.lineTo(focus,center+height*.72);c.stroke();
        glow(c,focus,point,12,'#5ccfff');c.globalAlpha=1;
      }
    }
    const yy=coord(head,start);
    glow(c,head,yy,(echo?11:19)+accent*6,'#ff8a48');
    c.beginPath();c.arc(head,yy,echo?2.1:3.2,0,tau);c.fillStyle='#fff9e5';c.fill();
  }
  function size(s){
    const d=Math.min(devicePixelRatio||1,2);
    s.w=s.el.clientWidth;s.h=s.el.clientHeight;
    s.el.width=Math.round(s.w*d);s.el.height=Math.round(s.h*d);
    s.c.setTransform(d,0,0,d,0,0);
    if(!s.echo&&s.w&&s.h){
      s.film=document.createElement('canvas');
      s.film.width=s.el.width;s.film.height=s.el.height;
      const c=s.film.getContext('2d');c.scale(d,d);backdrop({...s,c},s.h*.598);
    }
    paint(s);
  }
  let heroVisible=true;
  function queue(){
    if(!raf&&running&&!document.hidden&&(heroVisible||surfaces.some(s=>s.shown)))raf=requestAnimationFrame(frame);
  }
  function frame(t){
    raf=0;if(!running||document.hidden)return;
    if(t-last>=15){
      lens+=(aim-lens)*.27;power+=((hover||t<touchUntil?1:0)-power)*.18;if(power<.001)power=0;
      const beat=clock();
      for(const s of surfaces)if(s.shown||(!s.echo&&heroVisible))paint(s,beat);
      last=t;
    }
    queue();
  }
  slow.addEventListener('click',()=>{
    sync();bpm=bpm===64?54:64;
    const calm=bpm===54;
    slow.setAttribute('aria-pressed',String(calm));
    slow.querySelector('span').textContent=calm?'Restore pace':'Slow the pulse';
    hero.dataset.calm=calm?'1':'0';rate.textContent=bpm+' BPM';
    for(const s of surfaces)paint(s);
  });
  const io=new IntersectionObserver(es=>{
    for(const e of es){
      if(e.target===hero)heroVisible=e.isIntersecting;
      else surfaces.find(s=>s.el===e.target).shown=e.isIntersecting;
    }
    queue();
  });
  io.observe(hero);
  for(const s of surfaces){size(s);io.observe(s.el);new ResizeObserver(()=>size(s)).observe(s.el)}
  const line=surfaces[0].el;
  line.addEventListener('pointermove',e=>{if(running&&e.pointerType!=='touch'){aim=e.offsetX/line.clientWidth;hover=1}},{passive:true});
  line.addEventListener('pointerleave',()=>hover=0);
  line.addEventListener('pointerdown',e=>{aim=lens=e.offsetX/line.clientWidth;touchUntil=performance.now()+1450},{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)sync();else{origin=performance.now();queue()}});
  function play(on){
    sync();running=on;
    root.dataset.vwMotion=on?'running':'paused';
    toggle.querySelector('[data-motion-label]').textContent=on?'Pause motion':'Play motion';
    toggle.hidden=false;
    if(!on){cancelAnimationFrame(raf);raf=0;power=hover=0;surfaces.forEach(s=>paint(s))}
    document.dispatchEvent(new CustomEvent('vw:motion',{detail:on}));queue();
  }
  reduced.addEventListener('change',()=>play(!reduced.matches));
  toggle.addEventListener('click',()=>play(!running));
  play(running);
})();


;(() => {
  'use strict';
  const root = document.getElementById('academy-tour');
  if (!root) return;
  const find = sel => root.querySelector(sel);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const moving = () => document.documentElement.dataset.vwMotion !== 'paused' && !reduced.matches;
  const lesson = find('#academy-lesson-copy');
  const signal = find('.academy-reading');
  const annotation = find('#academy-reading-note');
  const detail = find('#academy-week-detail');
  const demo = find('.academy-practice-demo');
  const status = find('#academy-practice-status');
  const start = find('[data-practice-action]');
  const progress = find('.lab-progress');
  const seconds = find('.lab-seconds');
  const command = find('.lab-command');
  const topics = [
    ['Your next patient is waiting.', 'Before you open the door, notice your jaw and shoulders. Where are you holding tension?'],
    ['Pause at the doorway.', 'Let your shoulders drop. Take one comfortable breath. What feels different as you step inside?']
  ];
  const plan = [
    'Start the lessons and notice when your body first responds to pressure.',
    'Try a short practice. Bring a question about your biometric feedback to a live session.',
    'Choose a demanding moment at work. Try the same practice there and notice what changes.',
    'Review your experience with Dr. Berry and choose a practice to keep using after the program.'
  ];
  function reveal(node, direction) {
    if (!window.gsap) return;
    gsap.killTweensOf(node);
    if (moving()) gsap.fromTo(node, {x: 8 * direction, opacity:.55}, {x:0, opacity:1, duration:.35, ease:'power3.out', clearProps:'transform,opacity'});
    else gsap.set(node, {clearProps:'transform,opacity'});
  }
  // An illustrative pulse, changing spacing and height independently across each cycle.
  const canvas = find('#academy-wave');
  const ctx = canvas.getContext('2d');
  const lens = find('.lab-inspect input');
  const beacon = find('.lab-beacon');
  let selected = Number(lens.value)/100;
  let visible = false, width=0, height=0, blend=0, target=0, raf=0, previous=0;
  const TAU = Math.PI * 2;
  const bump = (x, m, s) => Math.exp(-((x-m)*(x-m))/(s*s));
  function draw(time) {
    if (!ctx || width < 1 || height < 1) return;
    const {px:period,head}=window.vwMonitor.sweep(width);
    function value(x, mix=blend) {
      const u=x/period;
      const irregularity=(1-mix) * (.17*Math.sin(u*2.77)+.15*Math.sin(u*1.43));
      const z=u+irregularity;
      const p=z-Math.floor(z);
      const amp=.89+(.18*Math.sin(3.4*z)+.11*Math.sin(5.2*z))*(1-mix);
      const path=.88*bump(p,.32,.095) + .22*bump(p,.56,.071) + .14*Math.sin(p*TAU-.95);
      return height*(.66-.47*amp*path+.065*Math.sin(z*1.56)*(1-mix));
    }
    ctx.clearRect(0,0,width,height);
    const path = new Path2D();
    path.moveTo(0,value(0));
    for(let x=1;x<=width;x++) path.lineTo(x,value(x));
    const color = ctx.createLinearGradient(0,0,0,height);
    color.addColorStop(0,'#80ceff6b'); color.addColorStop(1,'#418ff100');
    const fill = new Path2D(path);
    fill.lineTo(width,height); fill.lineTo(0,height); fill.closePath();
    ctx.fillStyle=color; ctx.fill(fill);
    const light=ctx.createLinearGradient(head-145,0,head+35,0);
    light.addColorStop(0,'#78b7dc'); light.addColorStop(.68,'#a7e1ff');
    light.addColorStop(.82,'#ffffff'); light.addColorStop(1,'#78b7dc');
    ctx.strokeStyle=light;ctx.lineWidth=1.8;ctx.lineJoin='round';ctx.stroke(path);
    ctx.fillStyle='#edf9ff';ctx.shadowColor='#81d1ff';ctx.shadowBlur=12;
    ctx.beginPath();ctx.arc(head,value(head),3.4,0,TAU);ctx.fill();ctx.shadowBlur=0;
    // Show the alternate pattern through an optical aperture at the same phase.
    const r=Math.min(height*.455, width*.17), cx=r+8+(width-r*2-16)*selected,cy=height*.5;
    ctx.save();
    ctx.beginPath();ctx.arc(cx,cy,r,0,TAU);ctx.clip();
    const shade=ctx.createLinearGradient(cx,cy-r,cx,cy+r);
    shade.addColorStop(0,'#294761');shade.addColorStop(.5,'#0b1c30');shade.addColorStop(1,'#1e344a');
    ctx.fillStyle=shade;ctx.fillRect(cx-r,cy-r,r*2,r*2);
    ctx.strokeStyle='#bce5ff35';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(cx,0);ctx.lineTo(cx,height);ctx.stroke();
    const spark=cx-r+window.vwMonitor.sweep(2*r).head;
    const gold=ctx.createLinearGradient(spark-42,0,spark+9,0);
    gold.addColorStop(0,'#ff9969');gold.addColorStop(.79,'#ffebbd');gold.addColorStop(1,'#ff9969');
    ctx.strokeStyle=gold;ctx.lineWidth=2.15;ctx.beginPath();
    for (let x=cx-r;x<=cx+r+1;x++)ctx.lineTo(x,value(x,1-blend));
    ctx.stroke();
    ctx.shadowColor='#ff9449';ctx.shadowBlur=11;ctx.fillStyle='#ffdebe';
    ctx.beginPath();ctx.arc(spark,value(spark,1-blend),3.3,0,TAU);ctx.fill();
    ctx.restore();
    ctx.lineWidth=1.3;ctx.strokeStyle='#e5f3ffd6';ctx.beginPath();ctx.arc(cx,cy,r,0,TAU);ctx.stroke();
    ctx.fillStyle='#ffe3d7';ctx.font='600 11px sans-serif';ctx.textAlign='center';
    ctx.fillText(target?'A':'B',cx,cy-r+14);
    ctx.strokeStyle='#e3f2ff';ctx.lineWidth=1.5;ctx.beginPath();
    for(const s of [-1,1]){
      ctx.moveTo(cx+s*6,cy+r-13);ctx.lineTo(cx+s*10,cy+r-10);ctx.lineTo(cx+s*6,cy+r-7);
    }
    ctx.stroke();
  }
  function frame(time) {
    if (time-previous >= 30) {
      blend += (target-blend)*Math.min(1,(time-previous)/165);
      previous=time;
      draw(time);
    }
    raf=requestAnimationFrame(frame);
  }
  function resume() {
    cancelAnimationFrame(raf);
    previous=performance.now();
    if (!moving()) blend=target;
    draw(previous);
    if (visible && moving() && !document.hidden) raf=requestAnimationFrame(frame);
  }
  function resize() {
    const scale=Math.min(devicePixelRatio||1,2);
    width=canvas.clientWidth; height=canvas.clientHeight;
    if(!width||!height||!ctx)return;
    canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);
    ctx.setTransform(scale,0,0,scale,0,0);resume();
  }
  lens.addEventListener('input',()=>{
    selected=Number(lens.value)/100;
    draw(performance.now());
  });
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume()}).observe(canvas);
  resize();
  // Use elapsed wall time for the exercise even in reduced motion mode.
  let timer = 0, begin = null;
  function finish(complete) {
    clearTimeout(timer);begin=null;
    delete demo.dataset.practiceRunning;
    demo.dataset.practicePhase=complete?'complete':'idle';
    command.textContent=complete?'Replay':'Start';
    seconds.textContent='8s';
    status.textContent=complete?'Pause complete.':'Pause stopped.';
    beacon.setAttribute('transform','rotate(0 60 60)');
    progress.style.strokeDashoffset=complete?'0':'100';
  }
  function tick() {
    if (begin===null) return;
    const elapsed=performance.now()-begin;
    if (elapsed>=8000) return finish(true);
    const phase=elapsed<4000?'in':'out';
    if (demo.dataset.practicePhase!==phase) {
      demo.dataset.practicePhase=phase;
      status.textContent=phase==='in'?'Breathe in gently.':'Breathe out gently.';
    }
    const left=Math.ceil((8000-elapsed)/1000);
    if(seconds.textContent!==left+'s')seconds.textContent=left+'s';
    progress.style.strokeDashoffset=moving()?String(100-elapsed/80):String(left*12.5);
    beacon.setAttribute('transform','rotate('+((100-Number(progress.style.strokeDashoffset))*3.6)+' 60 60)');
    timer=setTimeout(tick,Math.min(moving()?30:120,8000-elapsed));
  }
  start.addEventListener('click',()=>{
    if(begin!==null)return finish(false);
    begin=performance.now();demo.dataset.practiceRunning='';command.textContent='Stop';tick();
  });
  root.addEventListener('click',event=>{
    const button=event.target.closest('button[aria-pressed]');
    if(!button||button.getAttribute('aria-pressed')==='true')return;
    const group=button.parentNode;
    const choices=Array.from(group.querySelectorAll('button'));
    const direction=Math.sign(choices.indexOf(button)-choices.findIndex(b=>b.getAttribute('aria-pressed')==='true'));
    choices.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    if(button.hasAttribute('data-lesson')) {
      lesson.dataset.pose=button.dataset.lesson;
      const topic=topics[Number(button.dataset.lesson)];
      lesson.querySelector('strong').textContent=topic[0];
      lesson.querySelector('p').textContent=topic[1];reveal(lesson,direction);
    } else if (button.hasAttribute('data-reading')) {
      signal.dataset.readingState=button.dataset.reading;
      target=button.dataset.reading==='after'?1:0;
      annotation.textContent=target?'Here the peaks are more evenly spaced. Your own pattern may differ.':'Look at the uneven spacing between these peaks.';
      reveal(annotation,direction);resume();
    } else {
      const week=Number(button.dataset.week);
      group.style.setProperty('--point',week);
      detail.querySelector('span').textContent=plan[week];reveal(detail,direction);
    }
  });
  find('details').addEventListener('toggle',e=>{if(e.target.open)reveal(lesson,1)});
  reduced.addEventListener('change',resume);
  document.addEventListener('vw:motion',()=>{
    if(!moving()) [lesson,annotation,detail].forEach(node=>reveal(node,0));
    resume();
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden && begin!==null)finish(false);resume()});
  window.addEventListener('hashchange',()=>{if(begin!==null)finish(false)});
})();


;/* Pressure, attention, practice. A ribbed volume and a trace share the same phase. */
(() => {
  const section = document.getElementById('burnout');
  if (!section) return;
  const form = section.querySelector('#vw-form');
  const stage = form.querySelector('.vw-torus');
  const flat = form.querySelector('[data-figure-flat]');
  const surface = form.querySelector('[data-ribs]');
  const trace = form.querySelector('[data-illustrative-trace]');
  const caption = section.querySelector('[data-story-caption]');
  const label = form.querySelector('[data-trace-label]');
  const controls = [...section.querySelectorAll('[data-story-set]')];
  const text = [
    [label.textContent, caption.textContent],
    ['Space between peaks', 'Compare the gaps between peaks. The Academy’s biometric device lets you see your own patterns as you practice.'],
    ['A steadier rhythm', 'The blue peaks settle into an even rhythm in this illustration. Try a short practice and bring your own observations to Dr. Berry’s live sessions.']
  ];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const animated = () => !reduced.matches && document.documentElement.dataset.vwMotion !== 'paused';
  const tau = Math.PI * 2;
  let frame = 0, last = 0, elapsed = 0, offset = 0;
  let target = 0, state = 0, x = 0, y = 0, tx = 0, ty = 0;
  let visible = false, near = false, requested = false, gl = null;
  let w, h, tw, th, ratio;
  let angle=0, travel=0, scrollTarget=0, grab=null;
  const dragLabel=stage.querySelector('.vw-drag span');
  const orientation = () => angle * Math.PI / 180 + travel;
  const sampleScroll = () => {
    if(!visible || !animated()) return;
    const r=stage.getBoundingClientRect();
    scrollTarget=Math.max(-1,Math.min(1,(innerHeight-r.top*2-r.height)/(innerHeight+r.height)))*.84;
  };
  const ctx = trace.getContext('2d');
  const pen = flat.getContext('2d');

  // Elliptical ribs around a torus, with a half-twist through each revolution.
  function fallback() {
    const unit = h * (1.25 - state * .125) / 3;
    pen.clearRect(0, 0, w, h);
    pen.save();
    pen.translate(w / 2, h / 2);
    pen.rotate(-.28);
    const count = 46;
    const warm = state < .85;
    for (let ring = 0; ring < count; ring++) {
      const a = tau * ring / count + Math.PI * .5 + orientation();
      const b = (a-orientation()) * 1.5 + .4 + elapsed * .18;
      const base = .73 + state * .175 + .05 * Math.sin(3 * a + elapsed * .5);
      const tone = pen.createLinearGradient(-unit * .88, -unit * .6, unit * .65, unit * .83);
      tone.addColorStop(0, '#7faede');
      tone.addColorStop(.26, '#ddf5ff');
      tone.addColorStop(.55, warm ? '#f9ac90' : '#699bd3');
      tone.addColorStop(.83, warm ? '#9b554c' : '#c4eeff');
      tone.addColorStop(1, '#6c9ec4');
      pen.beginPath();
      for (let j = 0; j <= 68; j++) {
        const v = tau * j / 68;
        const radial = base + .59 * Math.cos(v) * Math.cos(b) - .29 * Math.sin(v) * Math.sin(b);
        const z = .59 * Math.cos(v) * Math.sin(b) + .29 * Math.sin(v) * Math.cos(b);
        const u = radial * Math.cos(a);
        const t = radial * Math.sin(a) * (.35 + state * .155) - z * .74;
        pen.lineTo(u * unit, t * unit);
      }
      pen.closePath();
      pen.fillStyle = '#0b243640';
      pen.fill();
      pen.lineWidth = Math.max(1, w / 290);
      pen.strokeStyle = tone;
      pen.stroke();
    }
    pen.restore();
  }

  function createForm(T, context) {
    const renderer = new T.WebGLRenderer({canvas:surface, context, alpha:true, antialias:true});
    const scene = new T.Scene();
    const camera = new T.OrthographicCamera(-2,2,1.5,-1.5,.1,20);
    camera.position.z = 5;
    const attr = [], faces = [];
    const strips = 54, sides = 88;
    // Each strip is a narrow curved blade. Screen-space derivatives resolve its lit edges.
    for (let i=0; i<strips; i++) {
      for (let j=0; j<=sides; j++) {
        const k = attr.length/3;
        attr.push(tau*i/strips, tau*j/sides, -1, tau*i/strips, tau*j/sides, 1);
        if (j<sides) faces.push(k,k+1,k+2,k+2,k+1,k+3);
      }
    }
    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(attr,3));
    geometry.setIndex(faces);
    const uniforms = {clock:{value:0},phase:{value:0},turn:{value:0}};
    const material = new T.ShaderMaterial({
      uniforms, side:T.DoubleSide,
      vertexShader:`
        uniform float clock, phase, turn;
        varying vec3 p;
        varying float edge, radial, theta;
        void main() {
          float pressure = max(1.-phase,0.);
          float relax = max(phase-1.,0.);
          float base = position.x + .085 * clock;
          float a = base + turn;
          float v = position.y;
          float b = base * 1.5 + .4 + .29 * sin(clock * .56);
          // Inward tension travels around the ribs. Practice releases the central aperture.
          float constriction = pow(.5+.5*cos(2.*base-clock*2.45),3.);
          float major = .772 + phase*.156 + .045*sin(3.*base+clock*.5)
                      - pressure * (.066*constriction+.02)
                      + relax*.027*sin(clock*1.32);
          a += pressure*.058*sin(base*2.-clock*2.45);
          vec2 tube = vec2((.59-.07*relax)*cos(v), (.29-.065*relax)*sin(v));
          vec2 r = mat2(cos(b),sin(b),-sin(b),cos(b))*tube;
          float radius = major + r.x;
          float t = position.z * (.039 + .010*pressure - .015*relax);
          vec3 pos = vec3(radius*cos(a+t), radius*sin(a+t)*(.55+.215*phase),r.y);
          pos.z += .105*sin(2.*base+.4*clock);
          pos *= 1.23 - phase*.115;
          p = (modelViewMatrix*vec4(pos,1.)).xyz;
          edge = position.z; radial = r.x; theta = a;
          gl_Position = projectionMatrix*vec4(p,1.);
        }`,
      fragmentShader:`
        uniform float clock, phase;
        varying vec3 p;
        varying float edge, radial, theta;
        void main(){
          vec3 n = normalize(cross(dFdx(p), dFdy(p)));
          vec3 key = normalize(vec3(-.42,.84,.56));
          float shine = abs(dot(n, key));
          float fresnel = pow(1.-abs(n.z),2.);
          float band = .5+.5*cos(3.*theta-.64*clock);
          float sweep = pow(.5+.5*cos(theta-clock*.85),24.);
          float attending = 1.-abs(phase-1.);
          float depth = smoothstep(-6.25,-3.92,p.z);
          float ember = (1.-smoothstep(.05,1.84,phase)) *
                        (1.-smoothstep(-.32,.17, radial))*(.5+.5*band);
          vec3 metal = mix(vec3(.24,.62,.91),vec3(1.,.46,.25),ember);
          float beveled = smoothstep(.64, .98, abs(edge));
          vec3 col = mix(vec3(.013,.057,.11), metal,
                         .16 + .44*shine + .26*band + .29*fresnel);
          col *= .47 + .51*depth;
          col += (.21+.41*shine) * beveled * mix(metal,vec3(.92,.99,1.),.53);
          col += vec3(.6,.83,.98) * pow(shine,10.) * .63;
          col += vec3(.33,.47,.55) * pow(.5+.5*cos(2.*theta+2.6*p.y-clock*.86),10.)*fresnel;
          col += vec3(.88,.72,.53)*sweep*attending*(.17+.58*beveled);
          gl_FragColor = vec4(col,1.);
        }`
    });
    const body = new T.Mesh(geometry,material);
    body.frustumCulled = false;
    scene.add(body);
    return {
      resize(){
        camera.right = 1.5*w/h;
        camera.left = -camera.right;
        camera.updateProjectionMatrix();
        renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false);
      },
      paint(){
        const rest = Math.min(1, Math.abs(state-1));
        body.rotation.set(-.87 + state*.062 + y*.18 + rest*.072*Math.sin(elapsed*.64),
                          .16 + x*.32 + rest*.113*Math.cos(elapsed*.61), .35 + .032*Math.sin(elapsed*.3));
        uniforms.phase.value = state;
        uniforms.turn.value = orientation();
        uniforms.clock.value = elapsed;
        renderer.render(scene,camera);
      }
    };
  }

  async function prepare() {
    if (!near || requested || !animated()) return;
    requested = true;
    try {
      const T = await import('./vw-three.js');
      if (!animated() || !near) { requested = false; return; }
      const context = surface.getContext('webgl2',{alpha:true,antialias:true});
      if (!context) return;
      gl = createForm(T,context);
      gl.resize();
      queue();
    } catch { gl = null; }
  }
  // A short, reversible demonstration. The opening pulse keeps its own steady tempo.
  const timeline=section.querySelector('[data-replay8]');
  let showTime=0, automatic=true, seenEnough=false, cycles=.11, lastTick=0;
  const pace=s=>1.88-.50*s-.045*s*s;
  const status=['Fast and uneven','Compare the gaps','Evenly spaced'];
  const activate=(index)=>{
    target=index;
    section.dataset.storyPhase=controls[index].dataset.storySet;
    controls.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    caption.textContent=text[index][1];
    label.textContent=status[index];
    if(animated()){
      caption.getAnimations().forEach(a=>a.cancel());
      caption.animate([{opacity:.48,translate:'0 4px'},{opacity:1,translate:'0 0'}],{duration:320,easing:'ease-out'});
    }
  };
  function runDemo(dt){
    if(!automatic||!seenEnough||!animated())return;
    showTime+=dt;
    const part=showTime<3.25?0:showTime<6.8?1:2;
    if(part!==target)activate(part);
    if(showTime>=9.8)automatic=false;
    if(showTime-lastTick>.095||!automatic){
      lastTick=showTime;
      section.style.setProperty('--shift8',Math.min(1,showTime/9.8).toFixed(3));
    }
  }
  function selectPhase(index){
    automatic=false;
    section.style.setProperty('--shift8',String((index+1)/3));
    activate(index);refresh();
  }
  timeline.addEventListener('click',()=>{
    if(!animated()){selectPhase((target+1)%3);return}
    showTime=lastTick=0;automatic=true;
    section.style.setProperty('--shift8','0');activate(0);refresh();
  });
  const motionCopy=()=>{timeline.querySelector('span').textContent=animated()?'Replay shift':'Next phase'};
  document.addEventListener('vw:motion',motionCopy);reduced.addEventListener('change',motionCopy);motionCopy();
  new IntersectionObserver(([e])=>{seenEnough=e.isIntersecting&&e.intersectionRatio>=.69},{threshold:[0,.69,1],rootMargin:'-7% 0px -7% 0px'}).observe(trace);
  function signal(){
    if(!(tw>0&&th>0))return;
    const c=ctx;
    c.clearRect(0,0,tw,th);
    const steady=state/2,spread=1-steady,focus=Math.max(0,1-Math.abs(state-1)*1.65);
    const n=(tw<380?3.16:4.16)*pace(state);
    const center=th*.57,amp=th*.284;
    const shift=.929;
    // The phase is integrated across the speed changes. At rest the peaks are equidistant.
    function wave(x){
      const u=cycles+(x/tw-shift)*n;
      const f=u+spread*(.111*Math.sin(u*2.02)+.084*Math.cos(u*2.79));
      const a=Math.cos(tau*f)+spread*(.17*Math.sin(2*tau*f-.82)+.125*Math.cos(3*tau*f+.5));
      return center-amp*(a*(.85+spread*.17*Math.sin(u*3.16))+.19*spread*Math.cos(u*1.83));
    }
    const color=(s)=>{
      const tones=[[255,145,99],[255,212,165],[125,222,255]];
      const k=s>=1?1:0;
      return tones[k].map((v,i)=>Math.round(v+(tones[k+1][i]-v)*(s-k))).join(',');
    };
    const tone=color(state),rgba=a=>'rgba('+tone+','+a+')';
    c.save();
    c.strokeStyle='#a6d9fa32';c.lineWidth=.72;c.setLineDash([1,5]);
    c.beginPath();c.moveTo(0,center);c.lineTo(tw,center);c.stroke();c.setLineDash([]);
    for(let i=0;i<=tw;i+=12){c.fillStyle=i%60?'#b2dfff25':'#aedfff55';c.fillRect(i,th-3,1,i%60?1:3)}
    const path=new Path2D(),peak=[];
    let y0=wave(0),y1=wave(1);
    path.moveTo(0,y0);
    for(let x=1;x<=tw;x++){
      const y2=wave(x+1);
      if(y1<y0&&y1<=y2&&y1<center-amp*.34)peak.push([x,y1]);
      path.lineTo(x,y1);y0=y1;y1=y2;
    }
    const area=new Path2D(path);area.lineTo(tw,th);area.lineTo(0,th);area.closePath();
    const wash=c.createLinearGradient(0,th*.23,0,th);wash.addColorStop(0,rgba(.21));wash.addColorStop(1,rgba(0));c.fillStyle=wash;c.fill(area);
    const brush=c.createLinearGradient(0,0,tw,0);
    [[0,.1],[.11,.6],[.54,.91],[.91,1],[.962,.25],[1,0]].forEach(([pos,v])=>brush.addColorStop(pos,rgba(v)));
    c.lineCap='round';c.lineJoin='round';c.strokeStyle=brush;c.lineWidth=1.85;
    c.shadowBlur=8;c.shadowColor=rgba(.47);c.stroke(path);c.shadowBlur=0;
    if(focus>.01){
      for(let j=1;j<peak.length;j++){
        const [xA,a]=peak[j-1],[xB,b]=peak[j];
        const weight=focus*Math.exp(-Math.pow(((xA+xB)*.5/tw-.5)/.263,2));
        c.strokeStyle=rgba(weight);c.lineWidth=1.22;
        c.beginPath();c.moveTo(xA,a-6);c.lineTo(xA,th*.1);c.lineTo(xB,th*.1);c.lineTo(xB,b-6);c.stroke();
        c.fillStyle=rgba(weight);c.beginPath();c.arc(xA,a,3,0,tau);c.fill();
      }
    }
    const x=tw*shift,y=wave(x);
    c.fillStyle=rgba(.31);c.fillRect(x,th*.18,.9,th*.76);
    c.beginPath();c.arc(x,y,6.6,0,tau);c.fillStyle=rgba(.22);c.fill();
    c.shadowColor=rgba(.94);c.shadowBlur=8;c.beginPath();c.arc(x,y,3.15,0,tau);c.fillStyle='#fff9ed';c.fill();
    c.restore();
  }
  function draw(){
    if (!w || !h) return;
    if(gl && !reduced.matches) {
      gl.paint(); form.dataset.renderer='webgl';
    } else {
      fallback(); form.dataset.renderer='2d';
    }
    signal();
  }
  function cycle(now){
    frame=0;
    if (!visible || document.hidden || !animated()) return;
    if (!last || now-last>=1000/45) {
      const dt = last ? Math.min(.05,(now-last)/1000) : 0;
      last = now;
      runDemo(dt);
      state += (target-state)*(1-Math.exp(-dt*2.75));
      if (Math.abs(state-target)<.001) state=target;
      travel+=(scrollTarget-travel)*(1-Math.exp(-dt*8));
      elapsed+=dt;
      cycles+=dt*pace(state);
      x+=(tx-x)*dt*5; y+=(ty-y)*dt*5;
      draw();
    }
    queue();
  }
  function queue(){
    if (visible && animated() && !document.hidden && !frame) frame=requestAnimationFrame(cycle);
  }
  function refresh(){
    if(frame) cancelAnimationFrame(frame);
    frame=last=0;
    if (!animated()) {
      state=target;
      caption.getAnimations().forEach(a=>a.cancel());
    }
    if (!visible || document.hidden) return;
    draw(); queue();
  }
  function size(){
    w=stage.clientWidth; h=stage.clientHeight;
    tw=trace.clientWidth; th=trace.clientHeight;
    if(!w || !h || !tw || !th) return;
    ratio=Math.min(window.devicePixelRatio || 1,1.75);
    for(const [canvas,context,width,height] of [[flat,pen,w,h],[trace,ctx,tw,th]]){
      canvas.width=Math.round(width*ratio); canvas.height=Math.round(height*ratio);
      context.setTransform(ratio,0,0,ratio,0,0);
    }
    gl?.resize();
    refresh();
  }
  controls.forEach((button,index)=>{
    button.addEventListener('keydown',e=>{
      const delta = {ArrowLeft:-1,ArrowRight:1}[e.key];
      if (!delta) return;
      e.preventDefault();
      const next=controls[(index+delta+controls.length)%controls.length];
      next.focus(); next.click();
    });
    button.addEventListener('click',()=>selectPhase(index));
  });
  // Only horizontal gestures rotate the sculpture. The browser owns vertical scrolling.
  function rotate(value){
    angle=Math.max(-180,Math.min(180,Math.round(value)));
    stage.setAttribute('aria-valuenow',String(angle));
    stage.setAttribute('aria-valuetext',angle+' degrees');
    dragLabel.textContent=angle+'°';
    if(!animated()) draw();
  }
  stage.addEventListener('pointerdown',e=>{
    if(e.button!==0 || !e.isPrimary || grab) return;
    grab={id:e.pointerId,start:e.clientX,angle};
    stage.setPointerCapture(e.pointerId);
    stage.dataset.dragging='true';
    rotate(angle);
  });
  stage.addEventListener('lostpointercapture',e=>{
    if(grab?.id!==e.pointerId) return;
    grab=null; delete stage.dataset.dragging;
    dragLabel.textContent='Drag to rotate';
  });
  stage.addEventListener('keydown',e=>{
    const delta=e.shiftKey?1:10;
    const values={ArrowLeft:angle-delta,ArrowRight:angle+delta,ArrowUp:angle+delta,ArrowDown:angle-delta,Home:-180,End:180};
    if(!Object.hasOwn(values,e.key))return;
    e.preventDefault();
    rotate(values[e.key]);
  });
  stage.addEventListener('blur',()=>{ if(!grab)dragLabel.textContent='Drag to rotate'; });
  stage.addEventListener('pointermove', e=>{
    if(e.pointerId===grab?.id){
      rotate(grab.angle+(e.clientX-grab.start)*360/w);
      return;
    }
    if(e.pointerType==='touch' || !animated()) return;
    const r = stage.getBoundingClientRect();
    tx=(e.clientX-r.left)/w-.5; ty=(e.clientY-r.top)/h-.5;
  });
  stage.addEventListener('pointerleave',()=>{ tx=ty=0; });
  surface.addEventListener('webglcontextlost',()=>{ gl=null; refresh(); });
  new ResizeObserver(size).observe(form);
  new IntersectionObserver(([entry])=>{ near=entry.isIntersecting; prepare(); },{rootMargin:'520px'}).observe(form);
  new IntersectionObserver(([entry])=>{ visible=entry.isIntersecting; sampleScroll(); refresh(); }).observe(form);
  window.addEventListener('scroll',sampleScroll,{passive:true});
  document.addEventListener('visibilitychange',refresh);
  document.addEventListener('vw:motion',()=>{ prepare(); refresh(); });
  reduced.addEventListener('change',()=>{ prepare(); refresh(); });
  size();
})();


;(() => {
  const doc = document;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const running = () => !reduce.matches && doc.documentElement.dataset.vwMotion !== 'paused';
  const form = doc.querySelector('[data-contact-form]');
  doc.querySelectorAll('[data-vw-topic]').forEach(button => {
    button.addEventListener('click', () => {
      const topic = form.querySelector('#ct-topic');
      topic.selectedIndex = Number(button.dataset.vwTopic);
      topic.dispatchEvent(new Event('change',{bubbles:true}));
      form.scrollIntoView({block:'center',behavior:running()?'smooth':'instant'});
      const target = form.querySelector('#ct-name');
      target.focus({preventScroll:true});
    });
  });
  const prompts = [
    'What is the first sign that you’re carrying a demanding moment into the next one?',
    'When you check your biometric feedback, what surprises you about the pattern you see?',
    'Where in a busy day could you repeat a practice that worked for you?',
    'Which practice will you keep, and what would you like to ask Dr. Berry?'
  ];
  const periodButtons = Array.from(doc.querySelectorAll('[data-vw-period]'));
  const reflection = doc.getElementById('vw-reflection');
  periodButtons.forEach((button,index) => {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      periodButtons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      button.closest('ol').style.setProperty('--period',index);
      reflection.querySelector('b').textContent='Weeks '+button.textContent;
      reflection.querySelector('p').textContent=prompts[index];
      if (window.gsap) animate(reflection,{x:8});
    });
    button.addEventListener('keydown',e=>{
      if(!['ArrowRight','ArrowLeft'].includes(e.key)) return;
      e.preventDefault();
      const next = periodButtons[(index+(e.key==='ArrowRight'?1:3))%4];
      next.focus();
      next.click();
    });
  });
  const pointerSelector='.vw-print,.inner-portrait,.vw-routes button,.vw-library-links a';
  let raf=0, current=null, x=0, y=0;
  function endHover() {
    if (raf) cancelAnimationFrame(raf);
    raf=0;
    if(current) ['--px','--dx','--dy'].forEach(prop=>current.style.removeProperty(prop));
    current=null;
  }
  function track(e) {
    const item=e.target.closest(pointerSelector);
    if (!item || !running()) return;
    if (current!==item) endHover();
    current=item;
    x=e.clientX;
    y=e.clientY;
    if(!raf) raf=requestAnimationFrame(()=>{
      raf=0;
      const box=current.getBoundingClientRect();
      current.style.setProperty('--px',(x-box.left)+'px');
      current.style.setProperty('--dx',2*(x-box.left)/box.width-1);
      current.style.setProperty('--dy',2*(y-box.top)/box.height-1);
    });
  }
  doc.addEventListener('pointermove',track,{passive:true});
  doc.addEventListener('pointerdown',track,{passive:true});
  doc.addEventListener('pointerout',e=>{ if(current && !current.contains(e.relatedTarget)) endHover(); });
  doc.addEventListener('vw:motion',endHover);
  reduce.addEventListener('change',endHover);
  if (!window.gsap) return;
  const active = new Map();
  const animate = (el, params) => {
    if (!running()) return;
    active.get(el)?.progress(1);
    const tl = gsap.from(el, {...params, duration: .74, ease:'power2.out', clearProps:'transform,strokeDashoffset,strokeDasharray',onComplete:()=>active.delete(el)});
    active.set(el,tl);
  };
  const watch = new IntersectionObserver(entries => entries.forEach(({target,isIntersecting}) => {
    if (!isIntersecting || !running()) return;
    if (target.matches('.vw-track')) animate(target,{strokeDasharray:1,strokeDashoffset:1});
    if (target.matches('.vw-course-map')) animate(target.querySelectorAll('li i'),{scaleY:.05,stagger:.075});
    if (target.matches('.vw-rollout')) animate(target.querySelectorAll('.fstep'),{x:15,stagger:.09});
    if (target.matches('.vw-print')) {
      animate(target.querySelector('.vw-sunlight'),{y:24});
      animate(target.querySelector('.vw-art-horizon'),{x:12});
      animate(target.querySelector('.vw-art-front'),{x:-14});
    }
    if(target.matches('.vw-library-links,.vw-routes')) animate(target.querySelectorAll('i'),{rotation:-24,y:7,stagger:.06});
  }),{threshold:.22});
  doc.querySelectorAll('.vw-track,.vw-course-map,.vw-rollout,.vw-library-links,.vw-routes').forEach(el=>watch.observe(el));
  const group = doc.querySelector('#group-body');
  let print;
  function observePrint() {
    if (print) watch.unobserve(print);
    print = group.querySelector('.vw-print');
    if (print) watch.observe(print);
  }
  new MutationObserver(observePrint).observe(group,{childList:true});
  observePrint();
  function pause() {
    if (!running()) for(const tl of active.values()) tl.progress(1);
  }
  doc.addEventListener('vw:motion',pause);
  reduce.addEventListener('change',pause);
})();


;(() => {
  const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
  const reduced=matchMedia('(prefers-reduced-motion: reduce)'), home=$('main[data-view=home]');
  const allowed=()=>!reduced.matches && document.documentElement.dataset.vwMotion!=='paused';
  const cta=$('.cut-start'), nav=$('#nav');
  let point=null, lightFrame=0;
  function paintLight(){
    lightFrame=0;
    if(!point||!allowed())return;
    const rect=cta.getBoundingClientRect();
    cta.style.setProperty('--hot-x',Math.min(rect.width,Math.max(0,point.x-rect.left))+'px');
    cta.style.setProperty('--hot-y',Math.min(rect.height,Math.max(0,point.y-rect.top))+'px');
  }
  nav.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch'||!allowed())return;
    point=e;
    if(!lightFrame)lightFrame=requestAnimationFrame(paintLight);
  },{passive:true});
  nav.addEventListener('pointerleave',()=>{
    point=null;cta.style.removeProperty('--hot-x');cta.style.removeProperty('--hot-y');
  });
  // A focus change can reveal a profile without taking visitors away from the photograph.
  const roles=all('.role-pane button');
  function selectRole(b){
    if(b.getAttribute('aria-expanded')==='true')return;
    for(const other of roles){
      const selected=other===b, panel=document.getElementById(other.getAttribute('aria-controls'));
      other.setAttribute('aria-expanded',String(selected)); panel.hidden=!selected;
      if (selected && allowed()) gsap.fromTo(panel,{opacity:0,y:8},{opacity:1,y:0,ease:'power2.out',duration:.4,clearProps:'transform,opacity',overwrite:true});
    }
  }
  for(const b of roles){
    b.addEventListener('focus',()=>selectRole(b));b.addEventListener('click',()=>selectRole(b));
  }
  const booklet=$('.booklet');
  booklet.addEventListener('click',()=>booklet.setAttribute('aria-expanded',String(booklet.getAttribute('aria-expanded')!=='true')));
  booklet.addEventListener('keydown',e=>{if(e.key==='Escape')booklet.setAttribute('aria-expanded','false')});
  const art=[
    '<circle cx="30" cy="28" r="23"/><circle cx="30" cy="28" r="15"/><path d="M30 28L64 8"/><circle cx="30" cy="28" r="5"/>',
    '<circle cx="23" cy="28" r="18"/><circle cx="43" cy="28" r="18"/><circle cx="63" cy="28" r="18"/><circle cx="43" cy="28" r="4"/>',
    '<path d="M4 40Q40 -13 84 40M13 44Q42 4 75 44M24 47Q42 23 64 47"/><circle cx="44" cy="47" r="5"/>'
  ];
  all('#ways .way').forEach((panel,i)=>panel.querySelector('.story-way-intro').insertAdjacentHTML('afterbegin','<svg class="route-figure" viewBox="0 0 92 55" aria-hidden="true">'+art[i]+'</svg>'));
  const tabs=$('.story-way-tabs'),panels=all('#ways .way');
  let current=0, shift;
  new MutationObserver(()=>{
    const next=panels.findIndex(el=>!el.hidden);
    if(next<0||next===current)return;
    const delta=next>current?1:-1;current=next;
    shift?.progress(1);
    if(!allowed())return;
    const horizontal=tabs.getAttribute('aria-orientation')==='horizontal';
    shift=gsap.timeline({defaults:{ease:'power3.out',duration:.48,clearProps:'transform,opacity'}})
      .fromTo(panels[next],{x:horizontal?delta*36:0,y:horizontal?0:delta*30,opacity:.33},{x:0,y:0,opacity:1})
      .from(panels[next].querySelectorAll('.route-figure *'),{scale:.5,opacity:.4,transformOrigin:'50% 50%',stagger:.055},.05);
  }).observe($('#ways .story-way-content'),{subtree:true,attributes:true,attributeFilter:['hidden']});
  // The nav opening and drawer share a top-right origin. The mobile menu fans upward.
  const dialogs=[$('#sheet'),$('#more')];
  let panelReveal;
  const watchDialog=new MutationObserver(()=>{
    panelReveal?.progress(1);
    const dialog=dialogs.find(d=>d.classList.contains('open'));
    if(!dialog||!allowed())return;
    panelReveal=gsap.timeline().fromTo(dialog,{clipPath:'polygon(86% 0,100% 0,100% 12%,91% 12%,86% 8%)'},{clipPath:'polygon(0 0,100% 0,100% 100%,0 100%,0 90%)',clearProps:'clipPath',duration:.36,ease:'power3.out'})
      .from(dialog.querySelectorAll('.more-links a,.opt,.q-count,.q-h'),{y:14,opacity:.42,duration:.31,stagger:.036,clearProps:'transform,opacity',ease:'power2.out'},.16);
  });
  dialogs.forEach(d=>watchDialog.observe(d,{attributes:true,attributeFilter:['aria-hidden']}));
  const motion=gsap.matchMedia();
  let on=false;
  const startStory=()=>{
    if(on||home.hidden||!allowed())return;
    on=true;
    motion.add({desktop:'(min-width: 800px)',phone:'(max-width: 799px)'},ctx=>{
      const wide=ctx.conditions.desktop;
      const enter=(s,start='top 85%')=>gsap.timeline({defaults:{ease:'power3.out',duration:wide?.82:.56},
        scrollTrigger:{trigger:s,start,once:true,invalidateOnRefresh:true}});
      const scrub=(s,a,b)=>gsap.timeline({scrollTrigger:{trigger:s,start:a,end:b,scrub:true,invalidateOnRefresh:true}});
      if(scrollY<80)gsap.timeline().fromTo('.opening-title',{y:wide?16:7},{y:0,ease:'power3.out',duration:.64,clearProps:'transform'})
        .from('.opening-aside',{opacity:.6,x:wide?16:0,duration:.45,clearProps:'transform,opacity'},.10);
      scrub('#hero','top top','bottom 20%')
        .to('#vw-home-signal',{opacity:.84,ease:'none'})
        .fromTo('.masthead-echo',{opacity:.52},{opacity:1,ease:'none'},0);
      enter('.lab-header').from('.lab-header h2',{clipPath:'inset(0% 50% 0% 0%)',clearProps:'clipPath'})
        .from('.lesson-guide>p',{opacity:.58,clearProps:'opacity'},.13);
      if(wide) enter('#beats').from('.lab-learn,.lab-see',{x:i=>i===0?-16:16,clearProps:'transform'});
      else enter('.lab-practice').from('.lab-practice h3',{x:-12,clearProps:'transform'});
      scrub('#stability','top 99%','top 30%').fromTo('.sheet-photos img',{filter:'saturate(.1)'},{filter:'saturate(.93)',stagger:.08,ease:'none'});
      enter('.sheet-photos svg','top 95%').fromTo('.sheet-photos path',{strokeDashoffset:1},{strokeDashoffset:0,duration:1.14})
        .from('.sheet-photos circle',{scale:.1,transformOrigin:'center'},.85).from('.sheet-photos figcaption',{opacity:.75},.77);
      if($('#masterclass')) enter('#masterclass','top 91%').from('#masterclass a',{xPercent:wide?42:0,yPercent:wide?0:45,clearProps:'transform'});
      scrub('#burnout','top bottom','center center').fromTo('.vw-torus',{scale:wide?.84:.93,opacity:.62},{scale:1,opacity:1,ease:'none'});
      enter('#results').from('#results .outcome-source',{opacity:.68,clearProps:'opacity'});
      scrub('.diptych','top bottom','center 52%').fromTo('.diptych',{clipPath:wide?'inset(0 5%)':'inset(5% 0 0)'},{clipPath:'inset(0% 0%)',ease:'none'});
      enter('#ways').from('.story-way-tabs button',{x:wide?-8:0,y:wide?0:6,stagger:.08,clearProps:'transform'});
      scrub('.origin','top bottom','center center').fromTo('.origin-portrait',{objectPosition:'50% 8%'},{objectPosition:'50% 0%',ease:'none'});
      enter('.publication').from('.booklet',{rotation:1,y:12,clearProps:'transform'});
    });
    ScrollTrigger.refresh();
  };
  function update(){
    if(!allowed()||home.hidden){
      if(on)motion.revert();
      on=false;
      shift?.progress(1);panelReveal?.progress(1);
    }else startStory();
  }
  new MutationObserver(update).observe(home,{attributes:true,attributeFilter:['hidden']});
  document.addEventListener('vw:motion',update);
  reduced.addEventListener('change',update);
  document.fonts.ready.then(()=>{if(on)ScrollTrigger.refresh()});
  startStory();
})();


;(() => {
  const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
  const root=document.documentElement, home=$('[data-view=home]'), menu=$('#story-map'), trigger=$('.story-toggle');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const motion=()=>root.dataset.vwMotion==='running'&&!reduced.matches;
  const chapters=[['hero','The opening signal'],['academy-tour','Inside the Academy'],['stability','Human System Stability'],['masterclass','Live masterclass'],['burnout','Burnout is a signal'],['results','Reported outcomes'],['professions','Who it’s for'],['ways','Three ways in'],['founder','Dr. Berry and the white paper']].filter(([id])=>document.getElementById(id));
  const targets=chapters.map(([id])=>document.getElementById(id));
  menu.querySelector('nav').innerHTML=chapters.map(([id,name],i)=>'<a href="#'+id+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+name+'</a>').join('');
  if(!menu.showPopover){
    menu.hidden=true;
    trigger.addEventListener('click',()=>{menu.hidden=!menu.hidden;});
    menu.querySelector('header button').addEventListener('click',()=>menu.hidden=true);
    menu.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.hidden=true;trigger.focus()}});
  }
  const links=all('#story-map a');
  let active=-2,frame=0;
  function updateRail(){
    frame=0;
    const a=home.hidden?-1:targets.reduce((n,e,i)=>e.getBoundingClientRect().top<=innerHeight*.41?i:n,0);
    if(active!==a){
      links.forEach((l,i)=>{if(i===a)l.setAttribute('aria-current','location');else l.removeAttribute('aria-current')});
      active=a;
    }
    const distance=Math.max(1,document.body.scrollHeight-innerHeight);
    trigger.style.setProperty('--unread',1-Math.min(1,scrollY/distance));
  }
  function update(){if(!frame)frame=requestAnimationFrame(updateRail)}
  window.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',update);
  window.addEventListener('hashchange',update);
  update();
  function hide(){if(menu.hidePopover)menu.hidePopover();else menu.hidden=true}
  menu.addEventListener('toggle',e=>{
    if(!menu.hasAttribute('data-orbit')&&e.newState==='open'&&motion())gsap.fromTo(links,{x:14,opacity:.34},{x:0,opacity:1,duration:.32,stagger:.025,clearProps:'transform,opacity',ease:'power3.out',overwrite:true});
  });
  links.forEach((link,i)=>link.addEventListener('click',()=>{
    hide();
    const target=targets[i];
    target.tabIndex=-1;
    setTimeout(()=>{if(!home.hidden)target.focus({preventScroll:true})},420);
  }));
  const toggle=$('[data-signal-toggle]'), storyMotion=$('.story-motion');
  storyMotion.querySelector('span').textContent=toggle.textContent.trim();
  storyMotion.addEventListener('click',()=>toggle.click());
  document.addEventListener('vw:motion',()=>{storyMotion.querySelector('span').textContent=toggle.textContent.trim()});
  const caseText=$('#care-scenario'), choices=all('.clinical-focus');
  let trace;
  choices.forEach((b,i)=>b.addEventListener('click',()=>{
    if(b.getAttribute('aria-pressed')==='true')return;
    choices.forEach(other=>other.setAttribute('aria-pressed',String(other===b)));
    caseText.textContent=b.dataset.context;
    if(!motion())return;
    trace?.progress(1);
    trace=gsap.timeline().fromTo('.sheet-photos path',{strokeDashoffset:i%2?-1:1},{strokeDashoffset:0,duration:.76,ease:'power2.inOut'})
    .fromTo(caseText,{opacity:.38,y:7},{opacity:1,y:0,duration:.48,ease:'power3.out',clearProps:'transform,opacity'},.08);
  }));
  const zone=$('.local-zone');
  if(zone){
    const date=$('.admit-date time'), instant=new Date(date.dateTime);
    const month=date.querySelector('b'), schedule=date.querySelector('span');
    const initial=[month.textContent,schedule.textContent];
    const fmt=options=>new Intl.DateTimeFormat('en-US',options).format(instant);
    zone.addEventListener('click',()=>{
      const local=zone.getAttribute('aria-pressed')==='false';
      zone.setAttribute('aria-pressed',String(local));
      month.textContent=local?fmt({month:'short',day:'numeric'}):initial[0];
      schedule.textContent=local?fmt({weekday:'long',hour:'numeric',minute:'2-digit',timeZoneName:'short'}):initial[1];
      zone.textContent=local?'Show Eastern time':'Show my local time';
      if(motion())gsap.fromTo([month,schedule],{rotationX:-65,opacity:.4},{rotationX:0,opacity:1,duration:.48,ease:'power3.out',stagger:.048,clearProps:'transform,opacity',overwrite:true});
    });
  }
  // One line is drawn along the three time points. Heights are decorative, never a chart of patient data.
  const patterns=['M1 11H49q4 0 6-3t6 3h5l2 4 4-14 5 18 3-8h6q6-10 12 0H153','M1 11H20l4-9 5 15 5-6h27l4-9 5 15 5-6h27l4-9 5 15 5-6h37','M1 11h22q16-15 32 0t32 0 32 0 32 0'];
  all('[data-outcome-count]').forEach((label,i)=>{
    const parent=label.closest('.story-metric');
    parent.querySelectorAll('path').forEach(p=>p.setAttribute('d',patterns[i]));
    new MutationObserver(()=>parent.style.setProperty('--travel',1-Number(label.textContent)/Number(label.dataset.outcomeCount))).observe(label,{childList:true});
  });
  for(const pane of all('.role-pane')){
    let point=null,key=0;
    pane.addEventListener('pointermove',e=>{
      if(e.pointerType==='touch'||!motion())return;
      point=e;
      if(key)return;
      key=requestAnimationFrame(()=>{
        key=0;if(!point)return;
        const r=pane.getBoundingClientRect(),x=(point.clientX-r.x)/r.width,y=(point.clientY-r.y)/r.height;
        pane.style.setProperty('--px',x*100+'%');pane.style.setProperty('--py',y*100+'%');
        pane.style.setProperty('--driftX',(x-.5)*17+'px');pane.style.setProperty('--driftY',(y-.5)*13+'px');
      });
    },{passive:true});
    pane.addEventListener('pointerleave',()=>{point=null;for(const prop of ['--px','--py','--driftX','--driftY'])pane.style.removeProperty(prop)});
  }
  const book=$('.booklet'),caption=$('.cover-label');
  const state=()=>caption.textContent=book.getAttribute('aria-expanded')==='true'?'Close the preview':'Open the preview';
  new MutationObserver(state).observe(book,{attributes:true,attributeFilter:['aria-expanded']});
  const narrative=gsap.matchMedia();
  function compose(){
    narrative.revert();
    if(!motion()||home.hidden)return;
    narrative.add({desktop:'(min-width:800px)',phone:'(max-width:799px)'},ctx=>{
      const desk=ctx.conditions.desktop;
      const follow=(el,start,end)=>gsap.timeline({scrollTrigger:{trigger:el,start,end,scrub:true,invalidateOnRefresh:true}});
      follow('.origin figure','top 99%','top 56%').fromTo('.origin figure',{'--written':0},{'--written':1,ease:'none'})
      .fromTo('.origin blockquote',{y:desk?17:8,opacity:.6},{y:0,opacity:1,ease:'none'},0);
      follow('.binding','top 99%','center 50%').fromTo(book,{'--turn':'0deg','--shine':'120%'},{'--turn':'-21deg','--shine':'10%',ease:'none'});
      follow('.lab-learn','top 95%','top 36%').fromTo('.lab-learn details',{rotationX:desk?12:0,transformOrigin:'center top',transformPerspective:900},{rotationX:0,ease:'none'});
    });
  }
  document.addEventListener('vw:motion',()=>{trace?.progress(1);compose()});
  new MutationObserver(compose).observe(home,{attributes:true,attributeFilter:['hidden']});
  compose();
})();


;(() => {
  const root = document.getElementById('academy-tour');
  const portrait = root.querySelector('.lesson-stage'), details = root.querySelector('.lab-learn details');
  const points = [...portrait.querySelectorAll('[data-zone]')], copy = root.querySelector('#academy-lesson-copy');
  const notes = [
    ['Notice your brow as you read the chart. Are you still frowning at the words you read two minutes ago?', 'Let your forehead soften. Look up from the chart and take a moment to see the person in front of you.'],
    ['Before you open the door, notice your jaw. Are you pressing your teeth together?', 'Let your jaw loosen. Take one comfortable breath before you greet your next patient.'],
    ['Your hand is on the door handle. Are your shoulders still lifted from the last emergency?', 'Let your shoulders drop. Take a comfortable breath and notice how it feels to step inside.']
  ];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const motion = () => !reduced.matches && document.documentElement.dataset.vwMotion!=='paused';
  function explain(){
    const zone=Number(portrait.dataset.anchor), pose=Number(copy.dataset.pose||0);
    portrait.dataset.release=String(pose);
    copy.querySelector('p').textContent=notes[zone][pose];
  }
  root.addEventListener('click',e=>{
    if(e.target.closest('[data-lesson]'))explain();
    const point=e.target.closest('.nerve-point');
    if(!point)return;
    details.open=true;
    points.forEach(p=>p.setAttribute('aria-current',String(p===point)));
    portrait.dataset.anchor=point.dataset.zone;
    explain();
    if(motion() && window.gsap)gsap.fromTo(copy,{opacity:.4,y:8},{opacity:1,y:0,duration:.43,ease:'power3.out',overwrite:'auto',clearProps:'transform,opacity'});
  });
  portrait.addEventListener('keydown',e=>{
    if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();
    const delta=['ArrowUp','ArrowLeft'].includes(e.key)?-1:1;
    const target=points[(points.indexOf(e.target)+delta+points.length)%points.length];
    target.focus({preventScroll:true});target.click();
  });
  const observer=new IntersectionObserver(items=>{
    for(const entry of items)entry.target.classList.toggle('is-present',entry.isIntersecting);
  });
  observer.observe(portrait);observer.observe(root.querySelector('.lab-practice'));
})();


;(()=>{
  const scene=document.querySelector('#ways'),c=scene.querySelector('.thread-canvas'),ctx=c.getContext('2d');
  const tabs=scene.querySelector('.story-way-tabs'), list=Array.from(tabs.querySelectorAll('button'));
  const reduced=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width:799px)');
  const allowed=()=>!reduced.matches&&document.documentElement.dataset.vwMotion!=='paused';
  const readers=[...document.querySelectorAll('#results .measure-read')];
  function read(item){
    readers.forEach(b=>{
      const open=b===item&&b.getAttribute('aria-expanded')!=='true';
      b.setAttribute('aria-expanded',String(open));
      const note=document.getElementById(b.getAttribute('aria-controls'));
      note.hidden=!open;
      if(open&&allowed()) note.animate([{opacity:.48,transform:'translateX(-6px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'});
    });
    window.ScrollTrigger?.refresh();
  }
  readers.forEach((b,i)=>{
    b.addEventListener('click',()=>read(b));
    b.addEventListener('keydown',e=>{if(e.key==='Escape')read(null)});
    const metric=b.closest('.story-metric'),ticks=Array.from(b.querySelectorAll('.dial-tick:not(.dim)')), value=metric.querySelector('[data-outcome-count]');
    function update(){
      const n=Math.round(ticks.length*Number(value.textContent)/Number(value.dataset.outcomeCount));
      ticks.forEach((p,k)=>p.style.opacity=k<n?'1':'.13');
    }
    new MutationObserver(update).observe(value,{childList:true});update();
  });
  if(!ctx)return;
  const tau=Math.PI*2,sin=Math.sin,cos=Math.cos;
  const col=['#acddff','#86e3ec','#ffc6a3'];
  const weight=[1,0,0];
  let w=0,h=0,active=0,inView=false,time=0,RAF=0,last=0,tx=0,ty=0,x=0,y=0,anchor=0;
  let measured=[0,0,0];
  function locate(){
    const r=c.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);
    w=r.width;h=r.height;
    if(!w||!h)return;
    c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
    measured=list.map(b=>{const p=b.getBoundingClientRect();return mobile.matches?p.x+p.width/2-r.x:p.y+p.height/2-r.y});
    anchor=measured[active];paint();schedule();
  }
  function glow(a,b,size,color,opacity=1){
    const grad=ctx.createRadialGradient(a,b,0,a,b,size);
    grad.addColorStop(0,'#ffffff');grad.addColorStop(.09,color+'ed');grad.addColorStop(.32,color+'45');grad.addColorStop(1,color+'00');
    ctx.fillStyle=grad;ctx.globalAlpha=opacity;
    ctx.beginPath();ctx.arc(a,b,size,0,tau);ctx.fill();
  }
  function paint(){
    if(!(w&&h))return;
    const small=mobile.matches, r=Math.min(h*.349,w*.304),cx=w/2,cy=h*.507;
    ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='source-over';
    ctx.lineCap='round';ctx.lineJoin='round';
    const focusX=cx+x*.2*r, focusY=cy+y*.18*r;
    const enter=small?[anchor,18]:[19,anchor];
    const exit=small?[cx,h-15]:[w-21,cy];
    const palette=ctx.createLinearGradient(0,.1*h,.84*w,.94*h);
    palette.addColorStop(0,'#ffc3ab');palette.addColorStop(.36,'#87dcff');palette.addColorStop(.56,'#cffbff');palette.addColorStop(.87,col[active]);palette.addColorStop(1,'#91e0ff');
    ctx.beginPath();ctx.moveTo(...enter);
    if(small)ctx.bezierCurveTo(anchor,cy*.51,focusX,.21*cy,focusX,focusY);
    else ctx.bezierCurveTo(cx*.58,anchor,cx*.31,focusY,focusX,focusY);
    ctx.quadraticCurveTo(small?cx:cx+r*.52,small?cy+r*.41:cy,...exit);
    ctx.strokeStyle=palette;ctx.lineWidth=1.1;ctx.globalAlpha=.68;ctx.stroke();
    ctx.setLineDash([.1,6]);ctx.lineWidth=2;ctx.lineDashOffset=-time*12;
    ctx.globalAlpha=.96;ctx.stroke();ctx.setLineDash([]);
    glow(...enter,18,'#ffb28c');glow(...exit,14,'#bde9ff');
    const tilt=x*.26+sin(time*.46)*.15,ct=cos(tilt),st=sin(tilt);
    const pitch=y*.45+cos(time*.6)*.22,cp=cos(pitch),sp=sin(pitch);
    const [a,b,d]=weight,step=1/132,spin=time*.18;
    ctx.globalCompositeOperation='lighter';
    // Tiny motes are projected along individual strands. Brighter ones sit closer to the viewer.
    const sparks=[];
    for(let i=0;i<42;i++){
      const l=i/41,k=l-.5,group=i%3, offset=group*tau/3,phi=offset+.26*cos(spin);
      const dx=cos(phi),dy=sin(phi),p1=k*1.43+sin(spin)*.4,spiral=.22*k+spin;
      const beam=i===3||i===23||i===37;
      const focus=(.13+time*.103+group/3)%1;
      let ax,ay;
      ctx.beginPath();
      for(let j=0;j<=132;j++){
        const u=j*step, t=tau*u;
        const ra=.82+k*.55+.12*cos(3*t+spin*1.8+k*2), rb=.61+k*.24;
        const rc=(.79+.31*cos(6*t+1.3*k+spin))*(1+k*.36);
        const X=a*ra*cos(t+p1)+b*(.46*dx+rb*cos(t+offset))+d*rc*cos(t+spiral);
        const Y=a*ra*sin(t+p1)*.92+b*(.46*dy+rb*sin(t+offset))+d*rc*sin(t+spiral);
        const Z=a*.55*sin(2*t+p1)+b*.41*sin(t*2+offset)+d*.52*cos(t*3+k*2+spin);
        const M=(Z*cp-Y*sp)*ct-X*st, perspective=r/(1.06-.23*M);
        const px=focusX+(X*ct+(Z*cp-Y*sp)*st)*perspective,py=focusY+(Y*cp+Z*sp)*perspective;
        if(j===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
        if(beam&&Math.abs(u-focus)<.5*step){ax=px;ay=py}
        if(j===((i*73)%132)||j===((i*61+32)%132))sparks.push([px,py,Math.max(.25,.57+M*.65),i]);
      }
      ctx.globalAlpha=beam?.92:.14+.12*cos(k*6+time*.44);
      ctx.strokeStyle=beam&&i===23?'#ffb992':palette;
      ctx.lineWidth=beam?1.31:.72;ctx.stroke();
      if(beam&&ax!==undefined)glow(ax,ay,i===23?21:13,i===23?'#ff906d':'#7bd9ff');
    }
    ctx.fillStyle='#bfefff';
    for (const [px,py,sz,id] of sparks){
      ctx.globalAlpha=.38+.22*sin(time*1.42+id);
      ctx.beginPath();ctx.arc(px,py,sz,0,tau);ctx.fill();
    }
    glow(focusX,focusY,24+4*sin(time*2.1),col[active],.94);
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  }
  function schedule(){if(!RAF&&inView&&allowed()&&!document.hidden)RAF=requestAnimationFrame(frame)}
  function frame(t){
    RAF=0;if(!inView||!allowed()||document.hidden)return;
    if(t-last<28){schedule();return}
    const dt=Math.max(0,Math.min(.056,(t-last)*.001)),s=1-Math.exp(-dt*7.8);time+=dt;last=t;
    for(let i=0;i<3;i++)weight[i]+=((i===active?1:0)-weight[i])*s;
    anchor+=(measured[active]-anchor)*s;
    x+=(tx-x)*s;y+=(ty-y)*s;
    paint();schedule();
  }
  function sync(){
    active=Math.max(0,list.findIndex(b=>b.getAttribute('aria-selected')==='true'));
    if(!allowed()||!inView){x=y=tx=ty=0;anchor=measured[active];weight.forEach((_,i)=>weight[i]=i===active?1:0);paint()}
    schedule();
  }
  scene.addEventListener('pointermove',e=>{
    if(!inView||!allowed())return;
    const q=c.getBoundingClientRect();
    tx=Math.max(-1,Math.min(1,2*(e.clientX-q.left)/q.width-1));
    ty=Math.max(-1,Math.min(1,2*(e.clientY-q.top)/q.height-1))
  },{passive:true});
  scene.addEventListener('pointerleave',()=>{tx=ty=0});
  scene.addEventListener('pointerup',e=>{if(e.pointerType==='touch')tx=ty=0});
  new MutationObserver(sync).observe(tabs,{attributes:true,subtree:true,attributeFilter:['aria-selected']});
  new ResizeObserver(locate).observe(c);
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;if(inView){locate();sync()}}).observe(scene);
  document.addEventListener('visibilitychange',sync);document.addEventListener('vw:motion',sync);
  reduced.addEventListener('change',sync);mobile.addEventListener('change',locate);
  document.fonts.ready.then(locate);
  scene.querySelectorAll('.route-guide').forEach(item=>item.addEventListener('toggle',()=>window.ScrollTrigger?.refresh()));
  sync();
})();


;(()=>{
  const stage=document.querySelector('.fb-edition');
  if(!stage)return;
  const book=stage.querySelector('.booklet'),prev=stage.querySelector('[data-fb-prev]'),next=stage.querySelector('[data-fb-next]'),toggle=stage.querySelector('[data-fb-toggle]'),summary=stage.querySelector('#contents');
  const pages=[...stage.querySelectorAll('.fb-turn')];
  const motion=()=>document.documentElement.dataset.vwMotion!=='paused'&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const page=()=>Number(stage.dataset.page);
  function turn(index){
    const n=Math.max(0,Math.min(index,pages.length));
    if(n===page())return;
    stage.dataset.page=n;
    book.setAttribute('aria-expanded',String(n>0));
    const label=toggle.querySelector('.cover-label');
    label.textContent=n?'Close the preview':'Open the preview';
    book.setAttribute('aria-label',n===0?'Preview the SMA Method white paper':n===3?'Close the SMA Method preview':'Next spread of the SMA Method');
    pages.forEach((el,i)=>el.classList.toggle('fb-over',i<n));
    summary.hidden=n===0;
    [...summary.children].forEach((el,i)=>el.hidden=n!==i+1);
    if((n<2&&prev.matches(':focus'))||((n===3||!n)&&next.matches(':focus')))book.focus({preventScroll:true});
    prev.disabled=n<2;next.disabled=n===3||!n;
  }
  // The original cover toggle still opens and closes the book. The inside leaves navigate independently.
  new MutationObserver(()=>{const open=book.getAttribute('aria-expanded')==='true';if(open&&!page())turn(1);else if(!open&&page())turn(0)}).observe(book,{attributes:true,attributeFilter:['aria-expanded']});
  let down=null,swiped=false,frame=0,mouse=null;
  book.addEventListener('pointerdown',e=>{swiped=false;down=[e.clientX,e.clientY]});
  book.addEventListener('pointercancel',()=>{down=null});
  book.addEventListener('pointerup',e=>{
    if(!down)return;
    const dx=e.clientX-down[0],dy=e.clientY-down[1];down=null;
    if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.35){
      swiped=true;
      turn(page()+(dx<0?1:-1));
    }
  });
  stage.addEventListener('click',e=>{
    if(!book.contains(e.target))return;
    if(e.detail&&swiped){swiped=false;e.stopPropagation();return}
    if(!page())return;
    e.stopPropagation();
    const bounds=book.getBoundingClientRect();
    const left=e.detail&&e.clientX<bounds.left+bounds.width*.5;
    turn(left?page()-1:page()===3?0:page()+1);
  },true);
  prev.addEventListener('click',()=>turn(page()-1));
  next.addEventListener('click',()=>turn(page()+1));
  toggle.addEventListener('click',()=>turn(page()?0:1));
  stage.addEventListener('keydown',e=>{
    if(e.key==='Escape'){turn(0);return}
    if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
    e.preventDefault();
    turn(e.key==='End'?3:e.key==='Home'?1:page()+(e.key==='ArrowRight'?1:-1));
  });
  book.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch'||!motion()||page())return;
    mouse=e;
    if(frame)return;
    frame=requestAnimationFrame(()=>{
      frame=0;if(!mouse)return;
      const b=book.getBoundingClientRect(),x=(mouse.clientX-b.left)/b.width,y=(mouse.clientY-b.top)/b.height;
      book.style.setProperty('--fb-x',(x-.5)*20+'deg');
      book.style.setProperty('--fb-y',(.5-y)*17+'deg');
      book.style.setProperty('--fb-light',((1-x)*124-12)+'%');
    });
  },{passive:true});
  function clear(){mouse=null;for(const k of ['--fb-x','--fb-y','--fb-light'])book.style.removeProperty(k)}
  book.addEventListener('pointerleave',clear);document.addEventListener('vw:motion',clear);
})();


;(()=>{
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'), can=()=>!reduce.matches&&document.documentElement.dataset.vwMotion!=='paused';
 const study=$('.heart-study');
 study.insertAdjacentHTML('afterbegin','<svg class="vessels" viewBox="0 0 1280 1280" aria-hidden="true"><path pathLength="1" d="M669 351 C722 466 409 514 333 686 Q274 814 418 929 M791 577 C907 677 606 728 617 989 M790 576 Q985 628 940 896"/><path pathLength="1" d="M573 224Q416 314 437 511M880 258Q663 50 484 392Q424 525 338 555 M751 457C605 587 362 656 512 1000 M703 708 C575 788 529 858 741 1140"/></svg>');
 const facts=[
 '<path d="M8 6h24a4 4 0 0 1 4 4v21a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4M4 13H36M12 3V9M28 3V9M11 19h2m6 0h2m6 0h2M11 26h2m6 0h2"/><path d="m25 26 2 2 4-5"/>',
 '<path d="m12 9 2-6h12l2 6m-16 22 2 6h12l2-6M8 15q0-6 6-6h12q6 0 6 6v10q0 6-6 6H14q-6 0-6-6z"/><path d="M11 21h5l2-5 4 9 2-4h5"/>',
 '<path d="M13 12q-7 8 0 16m14-16q7 8 0 16M8 7Q-4 20 8 33M32 7q12 13 0 26"/><path d="M16 20a4 4 0 1 0 8 0a4 4 0 1 0-8 0"/>',
 '<path d="M6 5v8a8 8 0 0 0 16 0V5m-16 0h3m10 0h3M14 21v5a9 9 0 0 0 18 0v-4"/><path d="M28 18a4 4 0 1 0 8 0a4 4 0 1 0-8 0"/>'
 ];
 all('.at-glance>div').forEach((item,i)=>item.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 40 40" aria-hidden="true">'+facts[i]+'</svg>'));
 const cta=$(".clear-edge");cta.addEventListener('pointermove',e=>{if(can())cta.style.setProperty('--touch',e.clientX-cta.getBoundingClientRect().left+'px')});
 const active=[];
 function roll(){
   while(active.length)active.pop().progress(1);
   if(!can()||scrollY>150)return;
   const tl=gsap.timeline({defaults:{ease:'power3.out'}});
   tl.fromTo('#signal-heading>span',{clipPath:'inset(-12% -5% 100% -3%)',y:16},{clipPath:'inset(-12% -5% -25% -3%)',y:0,stagger:.066,duration:.68,clearProps:'transform,clipPath'})
     .fromTo('#signal-heading em',{clipPath:'inset(-6% 96% -24% -5%)'},{clipPath:'inset(-6% -4% -24% -5%)',duration:.92,clearProps:'clipPath'},.22)
     .fromTo('.at-glance svg',{strokeDasharray:150,strokeDashoffset:150},{strokeDashoffset:0,duration:.9,stagger:.08,clearProps:'strokeDasharray,strokeDashoffset'},.35);
   active.push(tl)
 }
 roll();
 document.addEventListener('vw:motion',()=>{if(!can())while(active.length)active.pop().progress(1)});
 const heart=$('#hero'), home=$('main[data-view=home]');
 let last=0;
 function move(){
   last=0;
   if(home.hidden)return;
   const progress=can()?Math.min(1,scrollY/Math.max(470,heart.offsetHeight)):0;
   heart.style.setProperty('--reading',progress);
   if(progress<1 || !can()){
     for(const [i,line] of all('#signal-heading>span').entries()){
       line.style.fontVariationSettings='"wdth" '+(98-(i?7:14)*progress)+', "opsz" '+(60-progress*28);
     }
   }
 }
 function schedule(){if(!last)last=requestAnimationFrame(move)}
 addEventListener('scroll',schedule,{passive:true});document.addEventListener('vw:motion',schedule);
})();


;(()=>{
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const nav=$('#nav'),menu=$('#story-map'),list=all('#story-map nav a'),line=$('#nav-links .nav-ind');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),motion=()=>!reduced.matches&&document.documentElement.dataset.vwMotion!=='paused';
 line.innerHTML='<svg viewBox="0 0 52 14" aria-hidden="true"><path pathLength="1" d="M1 8H15q2 0 3-2t3 2h2l2 3 3-10 3 12 2-5h3q2-4 6 0H51"/></svg>';
 const path=line.firstElementChild.firstElementChild;
 for(const link of all('#nav-links a')){
   const label=link.textContent.trim();link.setAttribute('aria-label',label);
   const face=document.createElement('span');face.ariaHidden='true';
   [...label].forEach((ch,i)=>{let el=document.createElement('i');el.textContent=ch;el.style.setProperty('--i',i);face.append(el)});
   link.replaceChildren(face);
   const follow=()=>{if(motion())gsap.fromTo(path,{strokeDasharray:1,strokeDashoffset:1},{strokeDashoffset:0,duration:.55,ease:'power1.inOut',overwrite:true})};
   link.addEventListener('pointerenter',follow);link.addEventListener('focus',follow);
 }
 function scroll(){nav.classList.toggle('vv-float',scrollY>18||$('main[data-view=home]').hidden)}
 addEventListener('scroll',scroll,{passive:true});addEventListener('hashchange',scroll);scroll();
 const labels=['Change the pace of the opening pulse.','Explore a lesson, compare signals and try a brief pause.','Choose a moment from a clinical shift.','See the live session in your time zone.','Move from pressure to practice in three dimensions.','Explore what Academy participants reported.','Find the work that feels familiar.','See paths for individuals, teams and sponsors.','Meet Dr. Berry and open the SMA Method white paper.'];
 const art=menu.querySelector('canvas'),ctx=art.getContext('2d'),body=menu.querySelector('aside p'),num=menu.querySelector('aside span');
 const tau=Math.PI*2;
 let chosen=0,tick=0,raf=0,open=false,prior=0,amount=1,entered;
 const short=matchMedia('(max-width:760px)');
 // Each chapter has its own Lissajous figure. Interpolate the strand coordinates between chapters.
 function coordinates(index){
   const a=[1,2,3,5,3,2,5,3,4][index],b=[2,3,4,2,7,5,4,2,5][index];
   const data=[];
   for(let j=0;j<29;j++){
     const t=j/28-.5, pts=new Float32Array(2*321);
     for(let k=0;k<321;k++){
       const u=k*tau/320, r=197+50*Math.sin(b*u+2*t)+34*t;
       pts[k*2]=r*Math.cos(a*u+t*.56)+36*Math.sin(b*u+t*1.65);
       pts[k*2+1]=r*Math.sin(a*u+t*.38)+41*Math.sin((b+1)*u+t*.9);
     }data.push(pts)
   }return data
 }
 menu.addEventListener('vw:gallery-select',e=>select(e.detail));const curves=list.map((_,i)=>coordinates(i));
 function illustrate(){
   raf=0;if(!open)return;
   const live=motion();if(live){tick+=.006;amount+=(1-amount)*.12}else amount=1;
   ctx.clearRect(0,0,660,650);ctx.save();ctx.translate(330,321);ctx.rotate(tick*.36);
   for(let j=0;j<curves[chosen].length;j++){
     const old=curves[prior][j],now=curves[chosen][j];
     ctx.beginPath();
     for(let k=0;k<now.length;k+=2){
       const v=.975+.05*Math.cos(j*.09+k*.02+tick*3);
       ctx.lineTo((old[k]+(now[k]-old[k])*amount)*v,(old[k+1]+(now[k+1]-old[k+1])*amount)*v)
     }
     ctx.lineWidth=j===20?2.5:1.12;ctx.strokeStyle=j===20?'#ffb897':j%5?'#85d4fc65':'#bcfaffd0';ctx.stroke()
   }
   ctx.restore();if(live)raf=requestAnimationFrame(illustrate)
 }
 function select(n){
   prior=chosen;chosen=n;amount=prior!==chosen?0:1;
   list.forEach((l,i)=>l.classList.toggle('pointed',i===n));
   num.textContent=String(n+1).padStart(2,'0');body.textContent=labels[n];
   if(!raf)illustrate();
   if(motion()&&!short.matches)gsap.fromTo([num,body],{y:9,opacity:.2},{opacity:1,y:0,duration:.4,overwrite:true,clearProps:'opacity,transform'});
 }
 list.forEach((l,i)=>{
   l.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')select(i)});
   l.addEventListener('focus',()=>select(i));
   l.addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();list[e.key==='Home'?0:e.key==='End'?list.length-1:(i+(e.key==='ArrowDown'?1:-1)+list.length)%list.length].focus()}});
 });
 menu.addEventListener('toggle',e=>{
   open=e.newState==='open';entered?.progress(1);
   if(!open){cancelAnimationFrame(raf);raf=0;return}
   select(Math.max(0,list.findIndex(l=>l.hasAttribute('aria-current'))));
   if(motion())entered=gsap.timeline().fromTo(list,{opacity:.08,y:18,rotateX:-48,transformPerspective:540},{opacity:1,y:0,rotateX:0,duration:.44,stagger:.038,ease:'power3.out',clearProps:'opacity,transform'}).fromTo(art,{scale:.78,rotate:-17,opacity:0},{scale:1,rotate:0,opacity:1,duration:.72,ease:'power3.out',clearProps:'transform,opacity'},.05)
 });
 document.addEventListener('vw:motion',()=>{entered?.progress(1);if(!raf)illustrate()});
 short.addEventListener('change',()=>{if(!raf)illustrate()});
})();
;(()=>{
 const nav=document.querySelector('#nav'),links=Array.from(nav.querySelectorAll('#nav-links a'));
 const options=[
   ['Inside eight weeks',['Take a sample lesson','academy-tour'],['Try the breathing exercise','pacer'],['Explore the whole program','academy']],
   ['Training together',['A moment in patient care','stability'],['Participant outcomes','results'],['Training for your team','teams']],
   ['Expanding access',['Who it’s for','professions'],['Browse sponsorship briefs','vw-briefs'],['How sponsorship works','sponsors']],
   ['Read and explore',['Open the white paper preview','method-paper'],['Articles and tools','vw-resources'],['Read the evidence','evidence']],
   ['The people behind it',['Meet Dr. Berry','founder'],['The story and the team','about']],
   ['Start a conversation',['Choose a starting point','ways'],['Contact Vital Works','contact']]
 ];
 const fly=document.createElement('div');fly.id='vv-shortcuts';fly.className='nav-preview';fly.inert=true;nav.append(fly);
 let index=-1,pending,skipFocus=false;
 function hide(){
   clearTimeout(pending);
   if(index!==-1)links[index].setAttribute('aria-expanded','false');
   index=-1;fly.inert=true;fly.classList.remove('visible');
 }
 function show(i,focus){
   clearTimeout(pending);if(innerWidth<980)return;
   if(index!==i){
     if(index>=0)links[index].setAttribute('aria-expanded','false');
     const item=links[i],rect=item.getBoundingClientRect(),r=nav.getBoundingClientRect(),direction=index<i?1:-1;
     fly.style.setProperty('--slot',Math.min(r.width-314,Math.max(0,rect.x-r.x+rect.width*.5-155))+'px');
     fly.innerHTML='<p>'+options[i][0]+'</p>'+options[i].slice(1).map(([name,id])=>'<a href="#'+id+'">'+name+'</a>').join('');
     fly.inert=false;fly.classList.add('visible');item.setAttribute('aria-expanded','true');
     if(document.documentElement.dataset.vwMotion==='running'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
       gsap.fromTo(fly.children,{opacity:.3,x:direction*8},{opacity:1,x:0,ease:'power3.out',duration:.36,stagger:.046,clearProps:'opacity,transform'});
     }
     index=i;
   }
   if(focus)fly.querySelector('a').focus({preventScroll:true})
 }
 function back(){
   const i=index;hide();
   if(i!==-1){skipFocus=true;links[i].focus({preventScroll:true});skipFocus=false}
 }
 links.forEach((item,i)=>{
   item.setAttribute('aria-controls',fly.id);item.setAttribute('aria-expanded','false');
   item.addEventListener('pointerenter',e=>{
     if(e.pointerType==='touch')return;clearTimeout(pending);pending=setTimeout(()=>show(i,false),index<0?185:70)
   });
   item.addEventListener('pointerleave',()=>{clearTimeout(pending);pending=setTimeout(hide,165)});
   item.addEventListener('focus',()=>{if(!skipFocus&&item.matches(':focus-visible'))show(i,false)});
   item.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();show(i,true)}});
 });
 fly.addEventListener('pointerenter',()=>clearTimeout(pending));fly.addEventListener('pointerleave',hide);
 fly.addEventListener('keydown',e=>{
   const items=Array.from(fly.querySelectorAll('a')),idx=items.indexOf(e.target);
   if(e.key==='ArrowDown'||e.key==='ArrowUp'){
     e.preventDefault();if(!idx&&e.key==='ArrowUp')back();
     else items[(idx+(e.key==='ArrowDown'?1:-1)+items.length)%items.length].focus();
   }
 });
 nav.addEventListener('keydown',e=>{if(e.key==='Escape'&&index!==-1){e.preventDefault();back()}});
 nav.addEventListener('click',hide);
 nav.addEventListener('focusout',e=>{if(!e.relatedTarget?.closest('#nav-links,.nav-preview'))hide()});
 window.addEventListener('resize',hide);window.addEventListener('hashchange',hide);
})();


;(()=>{
 const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),ok=()=>!reduce.matches&&document.documentElement.dataset.vwMotion==='running';
 const choices=$$('.clinical-focus'),image=$('.care-lens img'),word=$('.care-lens span');
 let i=0,anim;
 choices.forEach((el,n)=>{
   el.addEventListener('click',()=>{
     if(i===n)return;
     const side=n>i;i=n;anim?.progress(1);
     const target=el.querySelector('img');
     image.src=target.src;word.textContent=el.querySelector('span').textContent;
     if(ok())anim=gsap.timeline().fromTo(image,{scale:1.13,xPercent:side?5:-5,opacity:.48},{scale:1,xPercent:0,opacity:1,duration:.88,clearProps:'transform,opacity',ease:'power3.out'}).fromTo(word,{y:15,opacity:0},{y:0,opacity:1,duration:.42,ease:'power2.out',clearProps:'transform,opacity'},.08);
   });
   el.addEventListener('keydown',e=>{
     if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
     e.preventDefault();const c=choices[e.key==='End'?3:e.key==='Home'?0:(n+(e.key==='ArrowRight'?1:3))%4];c.focus({preventScroll:true});c.click();
   })
 });
 $('#masterclass a')?.addEventListener('pointermove',e=>{if(ok())e.currentTarget.style.setProperty('--reflect',e.clientX-e.currentTarget.getBoundingClientRect().left+'px')});
 document.addEventListener('vw:motion',()=>{if(!ok())anim?.progress(1)});
})();


;(()=>{
  const hero=document.querySelector('#hero');
  const pulse=hero.querySelector('#settle-beat svg');
  const paths=Array.from(pulse.querySelectorAll('path'));
  paths.forEach(p=>{
    const light=p.cloneNode(true);
    light.setAttribute('pathLength','1');
    light.classList.add('light7');
    p.after(light);
  });
  const wrist=hero.querySelector('.at-glance>div:nth-child(2) svg path:last-child');
  const flash=wrist.cloneNode(true);
  flash.classList.add('light7');flash.setAttribute('pathLength','1');wrist.after(flash);
})();
(()=>{
  const flag=document.querySelector('#nav .story-toggle svg path'), trace=flag.cloneNode(true);
  trace.setAttribute('pathLength','1');trace.classList.add('nav-light7');flag.after(trace);
  const sponsor=document.querySelector('.t7-profiles path+path'), joint=document.querySelector('.sheet-photos>svg path');
  const dot=joint.cloneNode(true);dot.classList.add('joint7');joint.after(dot);
  function speed(){
    const period=60000/window.vwMonitor.bpm;
    document.querySelector('#nav').style.setProperty('--cadence7',period+'ms');
    for(const [item,scale] of [[sponsor,1],[dot,1]]){
      const length=item.getTotalLength()*item.ownerSVGElement.getBoundingClientRect().width/item.ownerSVGElement.viewBox.baseVal.width;
      if(length>0)item.style.setProperty('--duration7',Math.max(1200,period*scale*length/window.vwMonitor.period())+'ms')
    }
  }
  const ro=new ResizeObserver(speed);
  [sponsor.ownerSVGElement,dot.ownerSVGElement].forEach(svg=>ro.observe(svg));
  document.querySelector('#settle-beat').addEventListener('click',speed);speed();
})();


;(() => {
  'use strict';
  const root = document.getElementById('t7');
  if (!root || root.dataset.t7Ready) return;
  root.dataset.t7Ready = '1';
  const reduce = matchMedia('(prefers-reduced-motion:reduce)');
  const moves = () => !reduce.matches && document.documentElement.dataset.vwMotion !== 'paused';
  const cv = root.querySelector('#t7-weave'), ctx = cv.getContext('2d');
  const sync = root.querySelector('.seg button:last-child');
  let seen = false, width = 0, height = 0, t = 0, last = 0, raf = 0, mix = 0;
  const colors = ['#8abdff','#b2f3fa','#ffd5ab','#78a4e2','#b4f0fe'];
  const {sin,cos,PI} = Math;
  function draw(now) {
    raf = 0;
    if (!seen || document.hidden || !width || !height) return;
    const anim = moves(), dt = anim ? Math.max(0, Math.min((now-last)/1000, .06)) : 0;
    last = now;
    t += dt;
    const goal = Number(sync.getAttribute('aria-pressed') === 'true');
    mix += (goal - mix) * (anim ? 1-Math.exp(-dt*3.6) : 1);
    ctx.clearRect(0,0,width,height);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    // The woven surface is a metaphor for timing, not a vital sign.
    for(let i=0;i<5;i++){
      const color = colors[i], phase = i*1.95, head = .5+.31*cos(phase-t*.42)*(1-mix)+.32*cos(t*.42)*mix;
      const grad = ctx.createLinearGradient(0,0,width,0);
      const stops = [[0,0],[head*.46,.46],[head-.025,.84],[head,1],[head+.029,.84],[(head+1)/2,.47],[1,0]];
      stops.forEach(([p,a])=>grad.addColorStop(p,color+Math.round(a*255).toString(16).padStart(2,'0')));
      ctx.strokeStyle = grad;
      const points = [];
      for(let k=0;k<=120;k++){
        const u = k/120, z = 2*PI*u;
        const path = .5 + (i-2)*.112 + .129*sin(z*1.15-t*.58) + .054*sin(z*1.95-t*.58);
        const raw = .5+(i-2)*.092 + .152*sin(z*1.25+phase+t*.49)+.085*sin(z*2.15-phase-t*.52);
        const spread = .046 * sin(z*1.44 +phase+t*.68);
        points.push([width*u, height*(raw+(path-raw)*mix),height*spread]);
      }
      for(let j=-8;j<=8;j++){
        ctx.beginPath();
        ctx.globalAlpha = !j?.92:Math.abs(j)===8?.44:.24;
        ctx.lineWidth = !j?1.48:.68;
        for(const [x,y,d] of points)ctx.lineTo(x,y+d*j/8);
        ctx.stroke();
      }
      const [x,y]=points[Math.round(head*120)];
      const halo = ctx.createRadialGradient(x,y,0,x,y,31);
      halo.addColorStop(0,color+'e9');halo.addColorStop(.24,color+'34');halo.addColorStop(1,color+'00');
      ctx.globalAlpha = .88;ctx.fillStyle = halo;ctx.fillRect(x-31,y-31,62,62);
      ctx.fillStyle = '#fff';ctx.beginPath();ctx.arc(x,y,2.7,0,PI*2);ctx.fill();
    }
    ctx.restore();
    if(anim)queue();
  }
  function queue(){if(!raf && seen && !document.hidden)raf = requestAnimationFrame(draw)}
  new ResizeObserver(()=>{
    const dpr = Math.min(devicePixelRatio,2);
    width=cv.clientWidth;height=cv.clientHeight;
    cv.width=Math.round(width*dpr);cv.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
    queue();
  }).observe(cv);
  new IntersectionObserver(entries=>{seen=entries[0].isIntersecting;queue()}).observe(cv);
  new MutationObserver(queue).observe(sync,{attributes:true,attributeFilter:['aria-pressed']});
  document.addEventListener('visibilitychange',queue);
  document.addEventListener('vw:motion',queue);
  reduce.addEventListener('change',queue);

  const steps = root.querySelectorAll('details');
  for(const step of steps) {
    step.querySelector('summary').addEventListener('click',event=>{
      if(step.open)event.preventDefault();
    });
    step.addEventListener('toggle',()=>{
      if(step.open)for(const other of steps)if(step!==other)other.open=false;
    });
  }
  const briefs = document.querySelector('#s7 .t7-directory');
  const choices = [...briefs.querySelectorAll('button')];
  const sheets = [...briefs.querySelectorAll('article')];
  choices.forEach((button,i)=>{
    button.addEventListener('click',()=>{
      choices.forEach((el,n)=>{
        el.setAttribute('aria-pressed',String(n===i));
        sheets[n].hidden=n!==i;
      });
    });
    button.addEventListener('keydown',e=>{
      const n=({ArrowDown:i+1,ArrowUp:i-1,Home:0,End:4})[e.key];
      if(n===undefined)return;
      e.preventDefault();
      const selected=choices[(n+5)%5];selected.focus();selected.click();
    });
    // Five unique engravings, built from the same thread as the team illustration.
    const svg=sheets[i].querySelector('svg');
    for(let k=0;k<38;k++){
      const mark=document.createElementNS('http://www.w3.org/2000/svg','ellipse');
      mark.setAttribute('rx',String(122-1.21*k));
      mark.setAttribute('ry',String(30+i*6+.88*k));
      mark.setAttribute('cx',String(17*sin(k*.12+i)));
      mark.setAttribute('transform','rotate('+(k*(3+i*.92)+i*70)+')');
      svg.appendChild(mark);
    }
  });
})();


;(() => {
  const section = document.querySelector('[data-view="library"] #evidence');
  if (!section) return;
  const tabs = Array.from(section.querySelectorAll('[role=tab]'));
  const index = section.querySelector('.lr-index');
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => media.matches || document.documentElement.dataset.vwMotion === 'paused';
  const signup = document.querySelector('[aria-controls="lr-signup"]');
  signup.addEventListener('click', () => {
    const field = document.getElementById('lr-signup');
    field.hidden = !field.hidden;
    signup.setAttribute('aria-expanded', String(!field.hidden));
    if (!field.hidden) field.querySelector('input').focus();
  });
  let selected=0;
  function choose(i,focus=false) {
    selected=(i+tabs.length)%tabs.length;
    tabs.forEach((tab,j)=>{
      tab.setAttribute('aria-selected',String(j===selected));
      tab.tabIndex=j===selected?0:-1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden=j!==selected;
    });
    section.querySelector('.lr-count').textContent='0'+(selected+1)+' / 06';
    const el=tabs[selected];
    if (focus) el.focus({preventScroll:true});
    const area=index.getBoundingClientRect(), tab=el.getBoundingClientRect();
    index.scrollBy({left:tab.left-area.left-(area.width-tab.width)/2,behavior:still()?'instant':'smooth'});

  }
  section.querySelectorAll('[data-step]').forEach(btn=>btn.addEventListener('click',()=>choose(selected+Number(btn.dataset.step))));
  tabs.forEach((tab,i)=>{
    tab.addEventListener('click',()=>choose(i));
    tab.addEventListener('keydown',event=>{
      const commands={ArrowRight:i+1,ArrowLeft:i-1,End:tabs.length-1,Home:0};
      if(Object.hasOwn(commands,event.key)){event.preventDefault(); choose(commands[event.key],true);}
    });
  });

})();


;;(() => {
  const route = document.querySelector('#program-seven');
  if (!route) return;
  const one = selector => route.querySelector(selector), all = selector => [...route.querySelectorAll(selector)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => reduced.matches || document.documentElement.dataset.vwMotion === 'paused';
  const reveal = el => {
    if (!still()) el.animate([{opacity:.25,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:540,easing:'cubic-bezier(.18,.8,.22,1)'});
  };

  // Two selectors, with direct access and arrow-key navigation.
  function selector(group, change) {
    const buttons = all(group+' button');
    buttons.forEach((button,i) => {
      button.addEventListener('click', () => {
        if (button.getAttribute('aria-pressed') === 'true') return;
        buttons.forEach(b => b.setAttribute('aria-pressed',String(b === button)));
        change(i,button);
      });
      button.addEventListener('keydown', event => {
        const dir = {ArrowLeft:-1,ArrowRight:1,ArrowDown:1,ArrowUp:-1}[event.key];
        if (!dir) return;
        event.preventDefault();
        const next = buttons[(i+dir+buttons.length)%buttons.length];
        next.focus(); next.click();
      });
    });
  }
  selector('.p7-steps',(i,button) => {
    one('.p7-method aside').dataset.step = i;
    const text = one('#p7-example');
    text.textContent = button.dataset.example;
    reveal(text);
    if (matchMedia('(max-width:760px)').matches && text.getBoundingClientRect().bottom > innerHeight) {
      one('.p7-method aside').scrollIntoView({behavior: still()?'instant':'smooth',block:'nearest'});
    }
  });
  const quotes = all('#p7-voices blockquote');
  selector('.p7-authors',i => {
    quotes.forEach((quote,j) => quote.hidden = j!==i);
    reveal(quotes[i]);
  });
  const faq = all('.p7-faq .acc-i');
  one('.p7-faq input').addEventListener('input',e => {
    const query = e.target.value.trim().toLowerCase().split(/\s+/);
    let count = 0;
    faq.forEach(item => {
      item.hidden = !query.every(word => item.textContent.toLowerCase().includes(word));
      if (!item.hidden) count++;
    });
    one('.p7-faq [role=status]').textContent = !query[0] ? '' : count ? count+' question'+(count===1?'':'s') : 'No matches. Try a shorter search.';
  });

  // The light crest follows the selected fortnight on the same four-column scale.
  const canvas = one('.p7-stream'), ctx = canvas.getContext('2d');
  const periods = all('[data-vw-period]');
  let target = .125, focus = target, visible = false, id = 0, last = 0, phase = 0;
  function draw(now) {
    id = 0;
    const frozen = still();
    if (!visible || document.hidden) return;
    const delta = Math.min(now-last,60);
    if (delta < 32 && !frozen) { id = requestAnimationFrame(draw); return; }
    last = now;
    if (!frozen) phase += delta*.00055;
    focus += (target-focus)*(frozen ? 1 : 1-Math.exp(-delta/150));
    const w = canvas.width, h = canvas.height;
    if (!w || !h) return;
    ctx.clearRect(0,0,w,h);
    const ink = ctx.createLinearGradient(0,0,w,0);
    [[0,'#68baff00'],[.1,'#75bfff'],[.9,'#94e7ff'],[1,'#94e7ff00']].forEach(([p,c])=>ink.addColorStop(p,c));
    const halo = ctx.createRadialGradient(focus*w,h*.36,1,focus*w,h*.36,.46*h);
    halo.addColorStop(0,'#ffae8140'); halo.addColorStop(1,'#ffae8100');
    ctx.fillStyle=halo;ctx.fillRect(0,0,w,h);
    ctx.lineWidth=Math.max(1,w/600);
    for (let row=0;row<38;row++) {
      const depth=row/37, bright=row===37;
      ctx.strokeStyle=bright?'#ffb48f':ink;
      ctx.globalAlpha=bright?1:.18+.4*depth;
      ctx.beginPath();
      for(let i=0;i<=144;i++){
        const x=i/144, d=x-focus, crest=Math.exp(-d*d*68);
        const y=.76-.59*crest*depth+.115*Math.sin(x*12+depth*4+phase)*(1-crest)+.04*Math.sin(x*22-depth*6-phase);
        ctx.lineTo(x*w,y*h);
      }
      ctx.stroke();
    }
    ctx.globalAlpha=1;
    const top = (.17+.04*Math.sin(focus*22-6-phase))*h;
    ctx.strokeStyle='#ffbb8d80';ctx.beginPath();ctx.moveTo(focus*w,top);ctx.lineTo(focus*w,h);ctx.stroke();
    ctx.fillStyle='#ffe4d1';ctx.beginPath();ctx.arc(focus*w,top,h*.024,0,Math.PI*2);ctx.fill();
    if (!frozen) id = requestAnimationFrame(draw);
  }
  function refresh() { cancelAnimationFrame(id); id=requestAnimationFrame(draw); }
  periods.forEach((button,i) => button.addEventListener('click',()=>{ target=(i+.5)/4; refresh(); }));
  const selectWeek = event => {
    const rect = canvas.getBoundingClientRect();
    const period = periods[Math.max(0,Math.min(3,Math.floor(4*(event.clientX-rect.left)/rect.width)))];
    if (period.getAttribute('aria-pressed') !== 'true') period.click();
  };
  canvas.addEventListener('click',selectWeek);
  canvas.addEventListener('pointermove',event => {if(event.buttons===1 && event.pointerType==='mouse')selectWeek(event)});
  new ResizeObserver(() => {
    const scale = Math.min(2,devicePixelRatio);
    canvas.width = Math.round(canvas.clientWidth*scale);
    canvas.height = Math.round(canvas.clientHeight*scale);
    refresh();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {visible=entry.isIntersecting;refresh()}).observe(canvas);
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['data-vw-motion']});
  reduced.addEventListener('change',refresh);
  document.addEventListener('visibilitychange',refresh);
})();


;(()=>{
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const still=()=>document.documentElement.dataset.vwMotion==='paused'||matchMedia('(prefers-reduced-motion: reduce)').matches;
 function entrance(el) {
   if(still()||!el)return;
   el.animate([{opacity:.28,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:460,easing:'cubic-bezier(.17,.74,.25,1)'});
 }
 const questions={
  'first-responders':['What do you notice in your shoulders as you get back in the rig?','On a long shift, where could you fit a moment to yourself?','When you turn the key in your front door, what are you still carrying?'],
  police:['After a call, what tells you that your body is still on alert?','What shifts in your breathing during a long stretch of waiting?','What could mark the change from being on duty to being at home?'],
  teachers:['What do you notice about your voice as the room grows louder?','When the bell rings, where do you feel the last class in your body?','What could help you set down the school day when you close your laptop?'],
  veterans:['When the day gets quiet, what do you notice first?','When do you first sense that a familiar demand is building again?','Which part of a new routine gives you a moment to check in?'],
  mothers:['What tells you that you need a pause of your own?','Which ordinary transition could give you a moment to yourself?','Where in the day does your own name fit on the list?']
 };
 const group=$('#group-body');
 function setGroup(){
   const host=group.querySelector('.thread7');
   if(!host||host.hasChildNodes())return;
   const key=group.dataset.audience;
   const actions=$$('.moments7 button'), text=$$('.prompt7');
   const curves=Array.from({length:19},(_,i)=>{
     const f=i/18;
     return '<path pathLength="1" d="M0 50 C80 '+(52-f*76)+' 96 '+(0+f*132)+' 175 43 S276 '+(f*85)+' 385 36 S458 52 510 35" />';
   }).join('');
   host.innerHTML='<svg aria-hidden="true" fill="none" viewBox="0 0 510 94">'+curves+'</svg>';
   const title=group.querySelector('.situations7 .tag7');
   title.textContent=({'mothers':'A day in motion','veterans':'Between roles','police':'On and off duty','teachers':'In the classroom','first-responders':'On shift'})[key];
   actions.forEach((b,i)=>{
      text[i].lastElementChild.textContent=questions[key][i];
      b.addEventListener('click',()=>{
        if(b.getAttribute('aria-pressed')==='true')return;
        actions.forEach((btn,j)=>{btn.setAttribute('aria-pressed',String(i===j));text[j].hidden=i!==j});
        host.dataset.turn=i;
        entrance(text[i]);
        const panel=$('#reflection7');
        if(matchMedia('(max-width:760px)').matches&&panel.getBoundingClientRect().bottom>innerHeight-90)panel.scrollIntoView({block:'nearest',behavior:still()?'instant':'smooth'});
      });
      b.addEventListener('keydown',e=>{
        const delta=({ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1})[e.key];
        if(!delta)return;
        e.preventDefault();const next=actions[(i+delta+3)%3];next.focus();next.click();
      });
   });
 }
 new MutationObserver(setGroup).observe(group,{childList:true});setGroup();

 const topic=$('#ct-topic'),hint=$('#ct-hint7'),note=$('#ct-msg'),letter=$('.letter7');
 const subject=['What would you like to know before you enroll?','How many people are on your team, and what are they facing?','Which community would you like to support?','Which part of enrollment would you like help with?','What would you like to ask the team?'];
 function update(){
    hint.textContent=subject[topic.selectedIndex];
    $$('.vw-routes [data-vw-topic]').forEach(b=>b.classList.toggle('current7',+b.dataset.vwTopic===topic.selectedIndex));
    entrance(hint);
 }
 topic.addEventListener('change',update);update();
 note.addEventListener('input',()=>{note.style.height='auto';note.style.height=Math.min(480,note.scrollHeight+4)+'px'});
 $$('.vw-routes button').forEach((b,i)=>{
   function steer(){if(!still()){letter.style.setProperty('--dy7',i*10-8+'px');letter.style.setProperty('--angle7',i*9-14+'deg')}}
   b.addEventListener('pointerenter',steer);b.addEventListener('focus',steer);
 });
 const sh=$('#sh-body');
 new MutationObserver(()=>{const opts=[...sh.querySelectorAll('button.opt')];if(!opts.length||still())return;
 opts.forEach((b,i)=>b.animate([{opacity:.42,translate:'0 9px'},{opacity:1,translate:'0 0'}],{duration:300,delay:38*i,easing:'ease-out',fill:'backwards'}));
 }).observe(sh,{childList:true});
})();


;(()=>{
  const $=q=>document.querySelector(q), root=document.documentElement;
  const base=$('#opening7'),run=$('#journey7'),panel=$('#dive7'),film=$('#fly7'),canvas=$('#fiber7');
  const home=$('main[data-view=home]'),still=matchMedia('(prefers-reduced-motion:reduce)');
  const c=canvas.getContext('2d',{alpha:false}),photo=$('.heart-study img'),btn=$('#go7'),back=$('.dive-heading7 button');
  const label=$('.dive-type7'),skip=$('.dive-nav7 a'),next=label.querySelector('a');
  const {sin,cos,PI,abs,pow,hypot,exp}=Math,T=PI*2,clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t;
  const smooth=(a,b,s)=>{const t=clamp((s-a)/(b-a));return t*t*(3-2*t)};
  let enabled=false,visible=false,w=0,h=0,d=1,span=0,start=0,p=0,last=0,id=0,auto=0,goal=0,tx=0,ty=0,rx=0,ry=0;
  // Parallel transport frames carry a bundle of twisted filaments down each 3D spline.
  const paths=[];
  const norm=v=>{const n=hypot(...v)||1;return v.map(x=>x/n)};
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const diff=(a,b)=>a.map((v,i)=>v-b[i]);
  let seed=314159;
  function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
  function bundle(points,n,twist,color){
    const k=(points.length-1)*11,at=i=>points[Math.min(points.length-1,Math.max(0,i))];
    const centers=Array.from({length:k+1},(_,j)=>{
      const i=Math.floor(j/11),u=j/11-i;
      return at(i).map((b,m)=>{
        const a=at(i-1)[m],v=at(i+1)[m],e=at(i+2)[m];
        return b+.5*u*(v-a+u*(2*a-5*b+4*v-e+u*(3*(b-v)+e-a)));
      });
    });
    let up=[0,0,1];
    const frames=centers.map((pos,i)=>{
      const tangent=norm(diff(centers[Math.min(k,i+1)],centers[Math.max(0,i-1)]).slice(0,3));
      const right=norm(cross(tangent,up));up=norm(cross(right,tangent));
      return {pos,right,up};
    });
    for(let row=0;row<n;row++){
      const theta=T*(row+rand()*.36)/n, thickness=.84+rand()*.17,spin=twist*(1+.04*rand());
      const xyz=new Float32Array(3*(k+1));
      frames.forEach(({pos,right,up},i)=>{
        const angle=theta+i/k*spin,r=pos[3]*thickness;
        for(let q=0;q<3;q++)xyz[3*i+q]=pos[q]+r*(cos(angle)*right[q]+sin(angle)*up[q]);
      });
      paths.push({xyz,tint:color===2?2:row%11===3?1:color,alpha:(n>30?.17:.26)+rand()*.28,seed:rand()});
    }
  }
  // Apex, ventricular fibres, atria, arches and smaller surface vessels.
  bundle([[-.14,-.38,0,.14],[-.19,-.16,0,.37],[-.18,.2,0,.46],[-.02,.56,.025,.32],[.17,.81,.07,.14],[.244,.91,.085,.01]],94,3.25,0);
  bundle([[.24,-.4,-.13,.132],[.32,-.14,-.084,.27],[.35,.17,-.073,.29],[.28,.49,.072,.23],[.229,.77,.092,.106],[.241,.91,.082,.01]],54,-2.6,0);
  bundle([[-.44,.045,-.02,.172],[-.48,-.334,-.04,.169],[-.36,-.558,-.03,.075],[-.176,-.515,.1,.104],[.035,-.477,.165,.066]],24,1.6,1);
  bundle([[.019,-.22,.075,.166],[-.045,-.54,.078,.135],[.072,-.703,.004,.145],[.242,-.735,-.13,.143],[.39,-.63,-.216,.137],[.422,-.314,-.338,.13]],38,2.24,0);
  bundle([[-.324,-.08,.24,.1],[-.092,-.29,.267,.137],[.166,-.467,.18,.114],[.416,-.417,.125,.086],[.67,-.483,.125,.063]],27,2.4,0);
  bundle([[-.418,-.22,-.11,.139],[-.451,-.5,-.038,.103],[-.49,-.753,.013,.089]],23,1.8,0);
  bundle([[.318,-.156,-.079,.095],[.54,-.32,-.067,.054],[.697,-.265,.009,.048]],16,-1.1,0);
  for(let j=0;j<3;j++)bundle([[.065+j*.086,-.728,-.09,.05],[.012+j*.137,-.856,-.052,.046],[-.024+j*.166,-1.01+.036*j,-.042,.04]],14,.56,0);
  bundle([[.123,-.447,.24,.006],[.185,-.205,.301,.016],[.11,.002,.421,.012],[.108,.275,.37,.008],[.135,.54,.29,.005],[.231,.784,.22,.002]],8,1.12,2);
  bundle([[.108,-.065,.43,.008],[-.11,.023,.416,.01],[-.344,.225,.39,.006],[-.385,.332,.29,.002]],6,.98,2);
  bundle([[.118,.081,.419,.006],[.315,.189,.272,.009],[.464,.37,.216,.003]],6,1.45,2);
  const cloud=Array.from({length:260},()=>[rand()*T,rand(),rand(),rand()]);
  const hues=['#4eb9fd','#c5f6ff','#ff9b67'];
  function halo(x,y,r,col,strength){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,col);g.addColorStop(.4,col+'6a');g.addColorStop(1,col+'00');
    c.globalAlpha=strength;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
  }
  function paint(time){
    const a=smooth(.062,.276,p),push=smooth(.19,.535,p),through=smooth(.26,.886,p),finish=smooth(.545,.792,p);
    const ph=window.vwPhase(),beat=exp(-pow(((ph+.04)%1-.39)/.092,2))+.35*exp(-pow(((ph+.04)%1-.61)/.13,2));
    const t=time*.00026,unit=Math.min(w,h);
    const cx=mix(startX,w*.5,a)+rx*unit*.055,cy=mix(startY,h*.507,a)+ry*unit*.052;
    const lens=mix(startR,unit*.82,a),cam=mix(3.65,.245,push),ys=.15*sin(t*2.2)+.55*sin(a*PI)+.37*rx-.62*push;
    const yaw=cos(ys),side=sin(ys),pitch=sin(.15*ry+.21*push),lift=Math.sqrt(1-pitch*pitch);
    c.globalCompositeOperation='source-over';c.globalAlpha=1;c.fillStyle='#03101e';c.fillRect(0,0,w,h);c.globalCompositeOperation='lighter';
    halo(cx,cy,.74*unit,'#094978',.64-.46*through);
    halo(cx+unit*.02,cy+unit*.04,unit*.26,'#ff7e42',(.24+.2*beat)*(1-through));
    c.lineJoin='round';c.lineCap='round';
    const shell=1-smooth(.305,.485,p),breathe=1-beat*.042;
    if(shell>.003){
      const f=lens*1.53;
      for(let r=0;r<paths.length;r++){
        const line=paths[r],coords=line.xyz;
        const splitting=smooth(.262,.52,p)*(line.tint===2?.24:.48)*sin(r*17);
        c.beginPath();
        let deep=0,light=-1;
        const travel=Math.floor(((ph*.36+line.seed)%1)*(coords.length/3))*3;
        for(let i=0;i<coords.length;i+=3){
          const X=coords[i]*breathe+splitting,Y=coords[i+1]*(1-beat*.018),Z=coords[i+2]*breathe;
          const x=yaw*X+side*Z,zz=Z*yaw-X*side;
          const y=lift*Y-pitch*zz,z=pitch*Y+lift*zz,depth=cam-z;
          if(depth<.096){light=-1;continue}
          const k=f/depth,xx=cx+x*k,yy=cy+y*k;
          if(light<0)c.moveTo(xx,yy);else c.lineTo(xx,yy);
          light=z;deep+=z;
          if(i===travel&&r%8===0){halo(xx,yy,3.5+beat*2,line.tint===2?'#ffb681':'#9ddaff',shell*.73)}
        }
        c.strokeStyle=hues[line.tint];
        c.globalAlpha=clamp(shell*line.alpha*(.92+deep/coords.length*2.43));
        c.lineWidth=(line.tint===1?1.15:.76)*(1+push*2);
        c.stroke();
        if(r%5===0){c.globalAlpha*=.135;c.lineWidth*=6;c.stroke()}
      }
    }
    // Camera travels through an open lumen of angled helical fibres.
    const reveal=smooth(.249,.436,p);
    if(reveal>.001){
      const count=w<600?78:116;
      const camZ=through*5.4;
      const rings=Array.from({length:79},(_,i)=>{
        const dz=.29+9*pow(i/78,1.38),z=dz+camZ;
        const s=unit*(.94+finish*.42)/dz;
        const offset=sin(.88*z+t)*.132+cos(1.28*z)*.092;
        return [cx+s*(offset+rx*.24),cy+s*(cos(z*.8-t)*.106+ry*.21),s*(.58+.036*cos(z*3.7-ph*T*.42)+.064*sin(.97*z)),z];
      });
      const curve=(i,j)=>{
        const [x,y,sz,z]=rings[j],angle=T*i/count;
        const phi=angle+.73*z+.34*sin(z*.97+angle*3)+.076*t,dist=sz*(1+.17*cos(3*angle+z*.43+t)+.047*sin(13*angle-t));
        return [x+dist*cos(phi),y+dist*sin(phi)];
      };
      for(let i=0;i<count;i++){
        const amber=cos(i/count*T*3+t*.7)>.897;
        c.beginPath();
        for(let j=0;j<79;j++){
          const [x,y]=curve(i,j);c.lineTo(x,y);
          if(i%4===0&&j===Math.floor(((i*.137+ph*.118)%1)*78))halo(x,y,5+beat*3,amber?'#ffa374':'#bdecff',.86*reveal);
        }
        c.strokeStyle=i%9===1?'#9ce6ff':amber?'#ff9358':'#3298ee';c.lineWidth=i%9===1?1.7:.85;
        c.globalAlpha=(.22+.14*cos(i*9))*reveal;
        c.stroke();c.lineWidth*=9;c.globalAlpha*=.12;c.stroke();
      }
      for(let j=1;j<75;j+=3){
        c.beginPath();for(let i=0;i<=count;i++){const [x,y]=curve(i,j);c.lineTo(x,y)}
        c.strokeStyle='#75cffe';c.lineWidth=.75;c.globalAlpha=reveal*(.07+.032*sin(j*.16+ph*T));c.stroke();
      }
      halo(cx,cy,unit*.221,'#2593f5',reveal*.74*(1-finish));
      halo(cx,cy,unit*.102,'#ffb886',reveal*(1-finish)*(.75+beat*.22));
    }
    for(let j=0;j<cloud.length;j++){
      const [r,z,distance,k]=cloud[j],q=.19+((z+1-(.019*t+through*.63)%1)%1)*3.8;
      const theta=r+.22*t+.42*through,s=unit*(.26+distance)/q;
      const x=cx+s*cos(theta)+unit*.07*rx/q,y=cy+s*sin(theta)+unit*.07*ry/q;
      c.fillStyle=j%6?'#9edcff':'#ffba98';c.globalAlpha=.13+.66*k;
      const R=Math.min(2.4,(.55+k*.71)/q);
      c.beginPath();c.arc(x,y,R,0,T);c.fill();
      if(j%13===0)halo(x,y,R*6,'#9fdafa',.26);
    }
    c.globalCompositeOperation='source-over';c.globalAlpha=1;
    if(finish>0){
      const fog=c.createRadialGradient(cx,cy,unit*.13,cx,cy,Math.max(.64*unit,w*.35));fog.addColorStop(0,'#061425');fog.addColorStop(.4,'#061425db');fog.addColorStop(1,'#06142526');
      c.globalAlpha=finish;c.fillStyle=fog;c.fillRect(0,0,w,h);c.globalAlpha=1;
    }
  }
  let startX=0,startY=0,startR=0;
  function layout(){
    if(!enabled||home.hidden)return;
    const top=run.getBoundingClientRect().top+scrollY;
    w=film.clientWidth;h=film.clientHeight;d=Math.min(devicePixelRatio||1,w<640?1.65:1.3);
    const b=photo.getBoundingClientRect();
    start=top+Math.max(0,base.offsetHeight-h);
    span=Math.max(1,run.offsetHeight-h+top-start);
    startX=b.left+b.width*.5;startY=Math.max(.2*h,b.top+b.height*.52+scrollY-start);startR=b.width*1.03;
    if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
      canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);c.setTransform(d,0,0,d,0,0);
    }
    schedule();
  }
  function update(now){
    id=0;
    if(!enabled||home.hidden||document.hidden)return;
    if(auto){
      const t=clamp((now-auto)/4480);
      window.scrollTo({top:mix(start,goal,t*t*(3-2*t)),behavior:'instant'});
      if(t>=1)auto=0;
    }
    const raw=(scrollY-start)/span;
    p=clamp(raw);
    const cover=smooth(.001,.104,p),story=smooth(.62,.8,p),words=smooth(.75,.9,p);
    const live=cover>0&&raw<1+h/span;
    if(live!==visible){
      visible=live;panel.style.visibility=live?'visible':'hidden';
      if(!live)base.style.removeProperty('opacity');
    }
    const ready=live&&p>.112;
    if(panel.inert===ready){panel.inert=!ready;panel.toggleAttribute('data-live',ready)}
    if(!live){if(auto)schedule();return}
    const buttons=film.querySelector('.dive-heading7');
    buttons.style.opacity=skip.parentElement.style.opacity=smooth(.09,.16,p);
    base.style.opacity=String(1-cover);
    const radius=Math.hypot(w,h)*smooth(0,.118,p);
    film.style.maskImage=p>.14?'none':'radial-gradient(circle at '+startX+'px '+startY+'px,#000 '+radius*.79+'px,transparent '+(radius+45)+'px)';
    film.style.setProperty('--cover7',cover.toFixed(3));
    film.style.setProperty('--through7',p.toFixed(3));film.style.setProperty('--story7',story.toFixed(3));
    film.style.setProperty('--words7',words.toFixed(3));
    label.inert=words<.5;skip.style.visibility=words<.5?'visible':'hidden';
    rx+=(tx-rx)*.12;ry+=(ty-ry)*.12;
    if(now-last>24){last=now;paint(now)}
    schedule();
  }
  function schedule(){if(!id&&enabled&&!home.hidden&&!document.hidden)id=requestAnimationFrame(update)}
  function stop(){auto=0}
  function jump(){
    if(!enabled)return;
    layout();goal=start+span*.975;auto=performance.now();schedule();
  }
  function reset(){stop();scrollTo({top:0,behavior:'smooth'});btn.focus({preventScroll:true})}
  [btn,photo].forEach(el=>el.addEventListener('click',jump));
  back.addEventListener('click',reset);
  for(const event of ['wheel','touchstart','pointerdown'])addEventListener(event,stop,{passive:true});
  document.addEventListener('keydown',e=>{stop();if(e.key==='Escape'&&visible&&!document.querySelector('#story-map:popover-open,.sheet.open'))reset()});
  document.addEventListener('pointermove',e=>{if(visible&&e.pointerType!=='touch'){tx=2*e.clientX/innerWidth-1;ty=2*e.clientY/innerHeight-1}},{passive:true});
  function motion(){
    stop();enabled=!still.matches&&root.dataset.vwMotion!=='paused'&&!!c;
    run.toggleAttribute('data-spatial',enabled);
    if(!enabled){base.style.removeProperty('opacity');panel.style.visibility='hidden';visible=false;panel.inert=true}
    else layout();
  }
  new ResizeObserver(layout).observe(base);
  new ResizeObserver(layout).observe(run);
  new MutationObserver(()=>{stop();if(!home.hidden)layout()}).observe(home,{attributes:true,attributeFilter:['hidden']});
  document.addEventListener('vw:motion',motion);still.addEventListener('change',motion);
  document.addEventListener('visibilitychange',()=>{stop();schedule()});
  addEventListener('resize',layout);addEventListener('scroll',schedule,{passive:true});
  addEventListener('hashchange',stop);
  motion();
})();


;(() => {
  const field = document.querySelector('#professions .vw-passage');
  if (!field) return;
  const stage = field.querySelector('.vw-depth'), lanes = stage.querySelector('.vw-lanes');
  const canvas = stage.querySelector('canvas'), ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const paused = () => reduced.matches || document.documentElement.dataset.vwMotion === 'paused';
  const print = key => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(stage.prints[key]);
  const photo = id => 'vw-' + id + '.webp';
  // One image per depth ray. Framing and phase have separate orders so adjacent
  // photographs reach the foreground at different times.
  const rays = [
    [-.84,-.82, 8, photo('quality-care')],
    [-.28,-1, 4, print('veterans')],
    [ .38,-1, 7, photo('clinical-skill')],
    [ .91,-.76,2,print('first-responders')],
    [1,-.17, 9,'vw-profiles.jpg','is-profile'],
    [1, .37, 5,print('teachers')],
    [ .67, .97, 8.9,photo('patient-safety')],
    [ .03,1, 3.8,print('mothers')],
    [-.52,1, 6.7,photo('medical-knowledge')],
    [-1, .49, 2.8,'vw-profiles.jpg','is-profile is-responder'],
    [-1,-.08,6.3,print('police')]
  ];
  const order = [8,3,10,5,1,7,2,9,4,0,6];
  const planes = rays.map(([x,y,phase,src,classes=''],i)=>{
    const plane=document.createElement('div'), img=new Image();
    plane.className='vw-plane '+classes;
    img.alt='';img.decoding='async';img.loading='lazy';img.draggable=false;
    plane.append(img);lanes.append(plane);img.src=src;
    return {plane,img,x,y,phase:paused()?phase/11:(order[i]+.5)/11,source:i};
  });
  const dust = Array.from({length:130},(_,i)=>({
    x:Math.sin(i*387.5),y:Math.cos(i*49.67),z:(i*.378)%1
  }));
  let width=0,height=0,portrait=false,frame=0,onscreen=false,prev=0,clock=0;
  let aimX=0,aimY=0,px=0,py=0,scroll=0;
  const smooth=(a,b,t)=>{const n=Math.max(0,Math.min(1,(t-a)/(b-a)));return n*n*(3-2*n)};
  function resize() {
    width=field.clientWidth;height=field.clientHeight;
    if (!width || !height) return;
    const ratio=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
    ctx?.setTransform(ratio,0,0,ratio,0,0);
    portrait=height>width*1.11;
    const base=portrait?Math.min(width*.355,height*.23):Math.min(width*.196,height*.348);
    planes.forEach(({plane},i)=>plane.style.width=(base*(.91+.15*Math.sin(i*9+2)))+'px');
    sync();
  }
  function draw(now) {
    frame=0;
    if (!onscreen || document.hidden || !width) return;
    const fixed=paused();
    if (!fixed) frame=requestAnimationFrame(draw);
    const dt=prev?Math.min(56,now-prev):0;
    if (!fixed && prev && dt<16) return;
    prev=now;
    if (!fixed) {
      clock+=dt/1000;
      const mix=1-Math.exp(-dt/145);
      px+=(aimX-px)*mix;py+=(aimY-py)*mix;
      const pos=field.getBoundingClientRect();
      const d=(innerHeight/2-pos.top-height/2)/(height+innerHeight);
      scroll+=(d-scroll)*mix;
    }
    const phase=clock/22+scroll*.84;
    if(ctx){
      ctx.clearRect(0,0,width,height);
      for (const dot of dust) {
        const z=(dot.z+phase*.69+8)%1, r=.1+z*z*1.8;
        const x=width*(.5+dot.x*r*.5)-px*21*z,y=height*(.5+dot.y*r*.5)-py*16*z;
        ctx.fillStyle=dot.z>.91?'#ffc39d':'#acd9ff';
        ctx.globalAlpha=.5*Math.sin(z*Math.PI)*(.72+.28*Math.cos(clock*1.1+dot.x*12));
        ctx.beginPath();ctx.arc(x,y,.46+z*.65,0,Math.PI*2);ctx.fill();
      }
    }
    planes.forEach((item,i)=>{
      const {plane,img,x,y,phase:start}=item;
      const age=phase+start;
      const t=age-Math.floor(age);
      // Hand each returning photograph to the next ray while both are invisible.
      const source=order.indexOf((order[i]-(Math.floor(age)%order.length)+order.length)%order.length);
      if(source!==item.source){
        item.source=source;
        plane.className='vw-plane '+(rays[source][4]||'');
        img.src=rays[source][3];
      }
      // Constant camera focal length. The cards move down Z, never across
      // the reading area. The camera drifts by depth on both pointer axes.
      const r=.21+.48*t+.49*t*t;
      const a=portrait && Math.abs(y)<.5 ? Math.sign(y)*.57 : y;
      const u=x*.5*width, v=a*.5*height;
      const ax=u*.72+Math.cos(i*5+clock*.27)*width*.012-px*width*.034*r;
      const ay=v*.72+Math.sin(i*2+clock*.22)*height*.018-py*height*.04*r;
      const z=900*(1-.72/r);
      const tilt=2.6*Math.sin(i*4+clock*.2);
      plane.style.transform='translate(-50%,-50%) translate3d('+ax+'px,'+ay+'px,'+z+'px) rotateY('+(-x*5-px*5)+'deg) rotateX('+(a*3+py*4)+'deg) rotateZ('+tilt+'deg)';
      const reveal=smooth(.07,.34,t)*(1-smooth(.84,.99,t));
      plane.style.opacity=String(reveal*(.57+.43*t));
    });
  }
  function sync(){
    cancelAnimationFrame(frame);prev=0;
    if (onscreen && !document.hidden) frame=requestAnimationFrame(draw);
  }
  field.addEventListener('pointermove',e=>{
    if (e.pointerType==='touch'||paused())return;
    const b=field.getBoundingClientRect();
    aimX=(e.clientX-b.left)/b.width*2-1;aimY=(e.clientY-b.top)/b.height*2-1;
  },{passive:true});
  field.addEventListener('pointerleave',()=>{aimX=aimY=0});
  new ResizeObserver(resize).observe(field);
  new IntersectionObserver(([entry])=>{onscreen=entry.isIntersecting;sync()}).observe(field);
  document.addEventListener('visibilitychange',sync);
  document.addEventListener('vw:motion',sync);
  reduced.addEventListener('change',sync);
  new MutationObserver(sync).observe(document.documentElement,{attributeFilter:['data-vw-motion']});
  resize();
})();


;

;;(() => {
  const menu = document.querySelector('#story-map[data-orbit]');
  if (!menu || menu.hasAttribute('data-gallery')) return;
  const nav = menu.querySelector('nav'), links = [...nav.querySelectorAll('a')];
  const art = menu.querySelector('.story-art'), counter = art.querySelector('span');
  if (links.length !== 9 || !counter) return;
  menu.dataset.gallery = '';
  const stage = document.createElement('div');
  stage.className = 'g7-stage';
  const space = document.createElement('div');
  space.className = 'g7-space';
  stage.append(space);
  art.insertBefore(stage,counter);
  const title = menu.querySelector('h2');
  if (title.textContent === 'Explore the story') title.innerHTML = 'Explore the <em>story</em>';
  const path = (d, colour, width=1) => '<path d="'+d+'" stroke="'+colour+'" stroke-width="'+width+'" fill="none"/>';
  const img = src => '<img alt="" draggable="false" decoding="async" src="'+src+'">';
  const svg = body => '<svg viewBox="0 0 320 214" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">'+body+'</svg>';
  const ring = (r,colour) => '<circle cx="160" cy="107" r="'+r+'" stroke="'+colour+'" stroke-width=".85"/>';
  const dial = Array.from({length:60},(_,i)=>'<path transform="rotate('+i*6+' 160 107)" d="M160 23v'+(i%5?4:10)+'" stroke="'+(i%5?'#a6ddff':'#ffbf98')+'" stroke-width="'+(i%5?.7:1.7)+'"/>').join('');
  const scenes = [
    () => img('vw-filament.jpg') + svg(path('M-1 117H21q10 -12 20 0h11l4 9 7 -47 7 63 6 -25h13q12 -19 24 0h24','#ffc29a',1.45)+'<circle cx="137" cy="117" r="2.5" fill="#ffc29a"/>'),
    () => img('vw-profiles.jpg') + svg([ [141,83], [141,124], [82,167] ].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="10" stroke="#ffe7c580"/><circle cx="'+x+'" cy="'+y+'" r="3" fill="#ffb797"/>').join('')),
    () => img('vw-quality-care.webp'),
    () => img('vw-berry.jpg') + svg('<g transform="translate(-72 0)">'+dial+ring(66,'#c6e9ff59')+'<text x="160" y="124" fill="#f4faff" text-anchor="middle" font-size="43"></text></g>'),
    () => img('vw-clinical-skill.webp') + svg(Array.from({length:22},(_,i)=>path('M-30 '+(170+i)+'Q75 '+(4+i*9)+' 160 139 T350 '+(85+i*6),i===9?'#ffc599':'#9ae8ff8a',i===9?2:.55)).join('')),
    () => img('vw-medical-knowledge.webp') + svg('<g transform="translate(58 0)">'+[40,56,72].map((r,i)=>'<circle cx="160" cy="107" r="'+r+'" stroke="'+(i===0?'#ffc09d':'#c8efff')+'" stroke-width="'+(4-i)+'" stroke-linecap="round" pathLength="100" stroke-dasharray="' + ['18 7','3 2','0.2 1.8'][i] + '" transform="rotate(-90 160 107)"/>').join('')+'</g>'),
    () => img('vw-profiles.jpg'),
    () => img('vw-patient-safety.webp'),
    () => img('vw-berry.jpg')
  ];
  const plates = scenes.map((scene,i) => {
    const mount = document.createElement('div');
    mount.className='g7-mount';
    mount.dataset.chapter=links[i].hash.slice(1);
    mount.innerHTML='<div class="g7-slide" style="--delay:-'+(i*2.7)+'s"></div>';
    space.append(mount);
    return mount;
  });
  let loaded=false, current=0, open=false, timer=0, touching=false, inside=false, reading=false;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const small=matchMedia('(max-width:760px)');
  const stopped=()=>reduced.matches||document.documentElement.dataset.vwMotion==='paused';
  function clock(){
    clearTimeout(timer);
    if (open && !stopped() && !document.hidden && !inside && !reading && !touching && !small.matches) {
      timer=setTimeout(()=>select(current+1),5400);
    }
  }
  function arrange(index){
    current=index;
    plates.forEach((plate,i)=>plate.dataset.slot=(i-current+plates.length)%plates.length);
    clock();
  }
  // The original chapter selector drives the list, counter, caption and line drawing.
  function select(index) {
    menu.dispatchEvent(new CustomEvent('vw:gallery-select',{detail:(index+links.length)%links.length}));
  }
  function sync(){
    if(!open)return;
    const active=links.findIndex(a=>a.classList.contains('pointed'));
    if (active!==-1) arrange(active);
  }
  new MutationObserver(sync).observe(counter,{childList:true});
  function enter(on){
    open=on;
    if(!on){
      inside=reading=touching=false;
      stage.style.removeProperty('--yaw');stage.style.removeProperty('--pitch');
      menu.removeAttribute('data-flight');clearTimeout(timer);
      return;
    }
    if(!loaded){
      plates.forEach((plate,i)=>plate.firstElementChild.innerHTML=scenes[i]());
      loaded=true;
    }
    const date=plates[3].querySelector('text');
    date.textContent=document.querySelector('#masterclass time b')?.textContent||'Live';
    sync();
    requestAnimationFrame(()=>{if(open)menu.setAttribute('data-flight','')});
  }
  menu.addEventListener('toggle',e=>enter(e.newState==='open'));
  if(!menu.showPopover)new MutationObserver(()=>enter(!menu.hidden)).observe(menu,{attributes:true,attributeFilter:['hidden']});
  [stage,nav].forEach(el=>{
    el.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'){inside=true;clock()}});
    el.addEventListener('pointerleave',()=>{inside=false;clock()});
  });
  nav.addEventListener('focusin',()=>{reading=true;clock()});
  nav.addEventListener('focusout',e=>{reading=nav.contains(e.relatedTarget);clock()});
  stage.addEventListener('pointermove',e=>{
    if(stopped()||e.pointerType!=='mouse')return;
    const box=stage.getBoundingClientRect();
    stage.style.setProperty('--yaw',((e.clientX-box.left)/box.width-.5)*-8+'deg');
    stage.style.setProperty('--pitch',((e.clientY-box.top)/box.height-.5)*6+'deg');
  });
  stage.addEventListener('pointerleave',()=>{
    stage.style.removeProperty('--yaw');stage.style.removeProperty('--pitch');
  });
  // Swipe the depth carousel, or tap a photograph to examine it. The foreground opens its chapter.
  let startX=0,startY=0,pressed=null;
  stage.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return;
    startX=e.clientX;startY=e.clientY;touching=true;clock();
    pressed=e.target.closest('.g7-mount');
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointerup',e=>{
    if(!touching||!e.isPrimary)return;
    const dx=e.clientX-startX,dy=e.clientY-startY;
    touching=false;
    if(Math.abs(dx)>32&&Math.abs(dx)>Math.abs(dy))select(current+(dx>0?-1:1));
    else if(pressed&&Math.hypot(dx,dy)<10){
      const item=plates.indexOf(pressed);
      if(item===current)links[current].click();else select(item);
    }
    pressed=null;clock();
  });
  stage.addEventListener('pointercancel',()=>{pressed=null;touching=false;clock()});
  document.addEventListener('vw:motion',clock);
  document.addEventListener('visibilitychange',clock);
  [reduced,small].forEach(rule=>rule.addEventListener('change',clock));
})();


;(()=>{
  const one=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
  const still=matchMedia('(prefers-reduced-motion:reduce)'),live=()=>!still.matches&&document.documentElement.dataset.vwMotion==='running';
  const layer=one('.coast8'),ctx=layer.getContext('2d'),cta=one('.finder8'),outro=one('#end8 .outro8');
  let w,h,raf=0,seen=false,near=0,f=0,t=0,last=0,ty=0,y=0;
  function paint(){
    if(!w||!h)return;
    ctx.clearRect(0,0,w,h);
    const phone=w<591,lines=phone?31:47;
    const base=phone?.78:.49,peak=phone?.86:.66;
    const grad=ctx.createLinearGradient(w*(phone?.24:.17),0,w,0);
    [[0,'#8adeff00'],[.28,'#8adeff12'],[.52,'#79ccfb72'],[.8,'#9ce1ff4a'],[1,'#a4e9ff0a']].forEach(([i,col])=>grad.addColorStop(i,col));
    const scale=phone?.45:1;
    ctx.globalCompositeOperation='lighter';
    for(let i=0;i<lines;i++){
      const n=i/(lines-1)-.5;
      ctx.beginPath();
      for(let x=0;x<=w+4;x+=4){
        const u=x/w,dist=u-peak;
        const amplitude=Math.exp(-Math.pow(dist/.218,2));
        const swing=Math.sin(17*dist+n*5+t)+.35*Math.cos(29*dist-3*n-t*.5);
        const branch=amplitude*(.156+.036*f)*swing+n*(.21+.25*amplitude);
        const point=base+scale*(branch+.078*y*amplitude+.069*Math.sin(10*u+n*7-t));
        ctx.lineTo(x,point*h);
      }
      ctx.lineWidth=i===Math.floor(lines*.68)?1.15:.75;
      ctx.strokeStyle=grad;ctx.stroke();
      if(i===Math.floor(lines*.68)){
        const wash=ctx.createLinearGradient(0,0,w,0);
        wash.addColorStop(.34,'#ffb48700');wash.addColorStop(peak,'#ffb085c4');wash.addColorStop(1,'#ffb48700');
        ctx.strokeStyle=wash;ctx.stroke()
      }
    }
    ctx.globalCompositeOperation='source-over';
  }
  function run(now){
    raf=0;
    if(!seen||document.hidden||!live())return;
    if(now-last>36){
      const dt=Math.min(now-last,72);last=now;t+=dt*.00029;
      f+=(near-f)*.13;y+=(ty-y)*.12;paint();
    }
    raf=requestAnimationFrame(run)
  }
  function sync(){
    cancelAnimationFrame(raf);raf=0;
    if(seen&&live()&&!document.hidden)raf=requestAnimationFrame(run);
    else paint()
  }
  new IntersectionObserver(([e])=>{seen=e.isIntersecting;sync()}).observe(outro);
  new ResizeObserver(()=>{const d=Math.min(devicePixelRatio||1,1.6);
    w=layer.clientWidth;h=layer.clientHeight;layer.width=w*d;layer.height=h*d;ctx.setTransform(d,0,0,d,0,0);paint()
  }).observe(outro);
  document.addEventListener('vw:motion',sync);document.addEventListener('visibilitychange',sync);
  outro.addEventListener('pointermove',e=>{if(!live())return;ty=2*(e.clientY-outro.getBoundingClientRect().top)/h-1},{passive:true});
  outro.addEventListener('pointerleave',()=>ty=0);
  cta.addEventListener('pointermove',e=>{if(live())cta.style.setProperty('--at8',e.clientX-cta.getBoundingClientRect().left+'px')});
  cta.addEventListener('pointerenter',()=>near=1);cta.addEventListener('pointerleave',()=>near=0);
})();
(()=>{
 const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const running=()=>document.documentElement.dataset.vwMotion==='running'&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
 const prints=one('.vw-depth').prints;
 const art=(key)=>prints[key]?'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(prints[key]):'vw-medical-knowledge.webp';
 all('#professions nav.professions a').forEach(a=>{
   const cap=document.createElement('span');cap.className='audience8';
   const img=document.createElement('img');img.alt='';img.src=art(a.hash.slice(1));img.loading='lazy';cap.append(img);
   a.prepend(cap);
 });
 const stamp=(n,color='currentColor')=>{
   const petals=[3,5,2][n];
   let marks='';
   for(let row=0;row<11;row++){
     let d='';
     for(let i=0;i<=110;i++){
       const a=Math.PI*2*i/110;
       const r=14+Math.sin(a*petals+row*.14)*4+.74*row;
       d+=(i?'L':'M')+(28+r*Math.sin(a)).toFixed(1)+' '+(28+r*Math.cos(a)).toFixed(1);
     }
     marks+='<path d="'+d+'Z" stroke-width=".95" opacity="'+(.34+.056*row).toFixed(3)+'"/>';
   }
   return '<svg viewBox="0 0 56 56" fill="none" stroke="'+color+'" class="mark8" aria-hidden="true">'+marks+'</svg>'
 };
 const gestures=[
   'M2 18H7Q11 18 13 12T20 12Q23 18 26 18H31',
   'M2 18H6C10 18 9 5 13 5S17 25 21 25S24 13 30 13',
   'M1 16Q5 5 11 16T21 16T31 16'
 ];
 const group=one('#group-body');
 function groupStyle(){
   if(!group.children.length||group.querySelector('.icon8'))return;
   all('.moments7 button small').forEach((el,i)=>el.innerHTML='<svg class="icon8" viewBox="0 0 32 30" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.55"><path pathLength="1" d="'+gestures[i]+'"/></svg>');
   const who=group.dataset.audience;
   const later={'teachers':'When the bell rings','mothers':'Between demands','first-responders':'Back at the station','police':'After a call','veterans':'Between assignments'};
   const fig=group.querySelector('.vw-print');
   if(fig&&!fig.querySelector('figcaption')){
      const caption=document.createElement('figcaption');
      caption.textContent=later[who];fig.append(caption)
   }
   const links=group.querySelector('.ways7>div');
   if(links)[...links.children].forEach((el,i)=>{
     const m=document.createElement('i');m.innerHTML=stamp(i);
     const old=[...el.childNodes].find(x=>x.nodeType===3&&x.textContent.trim()==='↗');
     if(old)old.remove();
     el.prepend(m)
   })
 }
 new MutationObserver(groupStyle).observe(group,{childList:true});groupStyle();
 const options=all('.vw-routes button');
 const icons=[
   'M4 29C4 17 22 17 22 29 M9 12A5 5 0 1 0 19 12A5 5 0 1 0 9 12M23 8Q30 12 23 16M25 21Q32 23 32 29',
   'M18 30S3 22 3 12C3 4 14 3 18 11C22 3 33 4 33 12C33 22 18 30 18 30M3 19H12L15 14 19 22 23 17H33',
   'M5 18a13 13 0 1 1 13 13M5 17h3q3 0 3 3v5q0 3-3 3h-3zM31 17h-3q-3 0-3 3v5q0 3 3 3h3z',
   'M3 8H33V28H3ZM3 8L18 20L33 8M4 27L13 17M32 27L23 17'
 ];
 options.forEach((b,i)=>{
    b.querySelector('i').innerHTML='<svg class="route-mark8" viewBox="0 0 36 36" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="'+icons[i]+'"/></svg>';
 });
 const submit=one('#contact-seven button[type="submit"]');
 if(submit)submit.insertAdjacentHTML('afterend','<small class="preview8">Preview only. Your message stays on this device.</small>');
 for(const btn of all('#ways .way .acts .btn, #contact-seven button[type="submit"], #method-paper .pillf button')){
    btn.addEventListener('pointermove',e=>{if(running())btn.style.setProperty('--hi8',(e.clientX-btn.getBoundingClientRect().x)+'px')})
 }
})();


;;(() => {
  const figure=document.querySelector('#stability .care8');
  if(!figure||figure.dataset.enhanced)return;
  const stage=figure.querySelector('.care-lens');
  const choices=Array.from(figure.querySelectorAll('.clinical-focus'));
  const track=figure.querySelector('.care8-slides');
  const toggle=figure.querySelector('.care8-motion');
  const scenario=document.querySelector('#care-scenario');
  const photos=choices.map(button=>{
    const holder=document.createElement('div');
    const paper=holder.appendChild(document.createElement('i'));
    paper.style.backgroundImage='url("'+button.querySelector('img').src+'")';
    track.append(holder);
    return {holder,paper};
  });
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const moving=()=>!reduce.matches && document.documentElement.dataset.vwMotion!=='paused';
  const mod=(i,n)=>((i%n)+n)%n;
  const near=(i,at)=>i+photos.length*Math.round((at-i)/photos.length);
  let index=Math.max(0,choices.findIndex(b=>b.getAttribute('aria-pressed')==='true'));
  let pos=index,target=index,raf=0,timer=0,visible=false,auto=true,advance=false,gesture=null;

  // The window follows the finger. The photo behind it moves at a slower rate.
  function show(x){
    pos=x;
    for(let i=0;i<photos.length;i++){
      const {holder,paper}=photos[i];
      const delta=near(i,x)-x, distance=Math.abs(delta);
      holder.hidden=distance>1.005;
      if(holder.hidden)continue;
      holder.style.transform='translate3d('+delta*100+'%,0,0)';
      paper.style.transform='translate3d('+(-delta*27)+'%,0,0) scale('+(1.012+distance*.055)+')';
      holder.style.setProperty('--shade',String(.23*distance));
    }
  }
  function snap(to){
    cancelAnimationFrame(raf);
    target=to;
    if(!visible||!moving()||Math.abs(to-pos)<.001){show(to);return}
    const from=pos, start=performance.now(), duration=450+Math.min(1.5,Math.abs(to-from))*350;
    const glide=now=>{
      const t=Math.max(0,Math.min(1,(now-start)/duration));
      show(from+(to-from)*(1-Math.pow(1-t,4)*(1+3*t)));
      if(t<1)raf=requestAnimationFrame(glide);
    };
    raf=requestAnimationFrame(glide);
  }
  function choose(i){choices[mod(i,choices.length)].click()}
  function schedule(){
    clearTimeout(timer);
    const active=auto&&moving()&&visible&&!document.hidden;
    toggle.hidden=!moving();
    toggle.classList.toggle('care8-play',!auto);
    toggle.setAttribute('aria-label',auto?'Pause automatic advance':'Start automatic advance');
    scenario.setAttribute('aria-live',active?'off':'polite');
    if(active)timer=setTimeout(()=>{
      advance=true;
      try{choose(index+1)}finally{advance=false}
    },6700);
  }
  function hold(){auto=false;schedule()}
  function describe(){
    const name=choices[index].querySelector('span').textContent;
    stage.setAttribute('aria-label',name+', '+(index+1)+' of '+choices.length+'. Drag or use arrow keys to explore.');
    figure.style.setProperty('--scene',String(index));
  }
  choices.forEach((button,i)=>button.addEventListener('click',()=>{
    if(!advance)auto=false;
    index=i;
    describe();
    snap(near(i,gesture?pos:target));
    schedule();
  }));
  figure.querySelector('.care8-back').addEventListener('click',()=>choose(index-1));
  figure.querySelector('.care8-next').addEventListener('click',()=>choose(index+1));
  toggle.addEventListener('click',()=>{auto=!auto;schedule()});
  figure.addEventListener('focusin',e=>{if(e.target!==toggle)hold()});
  figure.addEventListener('pointerdown',e=>{if(!toggle.contains(e.target))hold()},{passive:true});
  stage.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    const n={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:3,Enter:index+1,' ':index+1}[e.key];
    if(n===undefined)return;
    e.preventDefault();choose(n);
  });
  stage.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return;
    cancelAnimationFrame(raf);
    gesture={id:e.pointerId,x:e.clientX,y:e.clientY,at:pos,w:stage.clientWidth,started:performance.now()};
    stage.setPointerCapture(e.pointerId);
    stage.classList.add('care8-drag');
  });
  stage.addEventListener('pointermove',e=>{
    if(!gesture||gesture.id!==e.pointerId)return;
    const dx=e.clientX-gesture.x;
    if(Math.abs(dx)>4)show(gesture.at-dx/gesture.w);
  },{passive:true});
  function end(e){
    if(!gesture||gesture.id!==e.pointerId)return;
    const {x,y,w,at,started}=gesture, dx=x-e.clientX;
    if(e.type!=='pointerup'||Math.abs(e.clientY-y)>Math.abs(dx)+12)snap(target);
    else if(Math.abs(dx)<6){
      const box=stage.getBoundingClientRect();
      choose(index+(e.clientX-box.left<.34*w?-1:1));
    }else{
      const flick=Math.abs(dx)>22&&performance.now()-started<310;
      const step=flick||Math.abs(dx/w)>.14?Math.sign(dx):0;
      choose(Math.round(at)+step);
    }
    gesture=null;stage.classList.remove('care8-drag');
  }
  ['pointerup','pointercancel','lostpointercapture'].forEach(type=>stage.addEventListener(type,end));
  function update(){
    if(!moving()||!visible||document.hidden){
      cancelAnimationFrame(raf);
      if(!gesture)show(target);
    }
    schedule();
  }
  new IntersectionObserver(entries=>{
    visible=entries[entries.length-1].intersectionRatio>=.35;
    update();
  },{threshold:[0,.35]}).observe(stage);
  new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['data-vw-motion']});
  document.addEventListener('visibilitychange',update);
  document.addEventListener('vw:motion',update);
  reduce.addEventListener('change',update);
  show(index);describe();schedule();
  figure.dataset.enhanced='true';
})();


;(()=>{
  const partners=document.getElementById('s7'), teams=document.getElementById('t7');
  if(!partners||!teams)return;
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const still=()=>media.matches||document.documentElement.dataset.vwMotion==='paused';
  const choices=partners.querySelector('.t7-directory [role=group]');
  const tabs=Array.from(choices.querySelectorAll('button'));
  tabs.forEach((tab,i)=>{
    tab.addEventListener('keydown',event=>{
      const shift=event.key==='ArrowRight'?1:event.key==='ArrowLeft'?-1:0;
      if(!shift)return;
      event.preventDefault();
      const next=tabs[(i+shift+tabs.length)%tabs.length];
      next.focus({preventScroll:true});
      next.click();
    });
    tab.addEventListener('click',()=>{
      const viewport=choices.getBoundingClientRect(), target=tab.getBoundingClientRect();
      choices.scrollBy({left:target.left-viewport.left-(viewport.width-target.width)/2,behavior:still()?'instant':'smooth'});
    });
  });
  const portrait=partners.querySelector('.t7-profiles');
  portrait.addEventListener('pointermove',e=>{
    if(still()||e.pointerType==='touch')return;
    const box=portrait.getBoundingClientRect();
    portrait.style.setProperty('--p8-mx',((e.clientX-box.left)/box.width-.5)*-14+'px');
    portrait.style.setProperty('--p8-my',((e.clientY-box.top)/box.height-.5)*-12+'px');
  },{passive:true});
  portrait.addEventListener('pointerleave',()=>{
    portrait.style.removeProperty('--p8-mx');portrait.style.removeProperty('--p8-my');
  });
  for(const call of document.querySelectorAll(':is(#s7,#t7) .t7-action')){
    call.addEventListener('pointermove',e=>{
      if(still()||e.pointerType==='touch')return;
      const box=call.getBoundingClientRect();
      call.style.setProperty('--p8-x',(e.clientX-box.left)/box.width*100+'%');
    },{passive:true});
  }
  const text=teams.querySelector('.p8-rhythm');
  const sync=teams.querySelector('.seg button:last-child');
  const caption=()=>text.textContent=sync.getAttribute('aria-pressed')==='true'?'The same five people, now moving in step.':'Each thread follows one person on the shift.';
  new MutationObserver(caption).observe(sync,{attributeFilter:['aria-pressed']});
  caption();
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('in-sight',entry.isIntersecting)),{threshold:.2});
  document.querySelectorAll(':is(#s7,#t7) .p8-engraving').forEach(art=>observer.observe(art));
})();


;;(() => {
  const page=document.querySelector('#program-seven');
  if(!page)return;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const still=()=>motion.matches||document.documentElement.dataset.vwMotion==='paused';
  const hasMotion=()=>!still();
  // Use the original pacer's own clock, so the weave and the particles never drift apart.
  window.vwBreathWeave=(ctx,x,y,base,breath,settled)=>{
    ctx.save();ctx.translate(x,y);
    const r=base*(.46+.36*breath);
    const ink=ctx.createLinearGradient(-r,0,r,0);
    ink.addColorStop(0,'#86dcff');ink.addColorStop(.62,'#ace9ff');ink.addColorStop(1,'#ffb89a');
    ctx.strokeStyle=ink;ctx.lineWidth=.85;
    ctx.rotate(breath*1.1);
    for(let i=0;i<48;i++){
      const d=i/47;
      ctx.globalAlpha=(.17+d*.32)*(1-settled*.54);
      ctx.beginPath();
      ctx.ellipse(0,0,r*(1.06+.15*d),r*(.58+.31*d+.07*breath),Math.PI*d,0,Math.PI*2);
      ctx.stroke();
    }
    ctx.restore();
  };
  const hold=page.querySelector('#pacer-btn'),label=hold.querySelector('span');
  function setHold(){
    const down=hold.getAttribute('aria-pressed')==='true';
    hold.disabled=still();
    label.textContent=still()?'Pacer paused':down?'Release as it shrinks':'Hold to breathe in';
  }
  new MutationObserver(setHold).observe(hold,{attributeFilter:['aria-pressed']});
  new MutationObserver(setHold).observe(document.documentElement,{attributeFilter:['data-vw-motion']});
  motion.addEventListener('change',setHold);setHold();
  const inventory=Array.from(page.querySelectorAll('.e8-inventory button'));
  const stage=page.querySelector('.e8-sample');
  inventory.forEach((button,i)=>{
    button.addEventListener('click',()=>{
      inventory.forEach(other=>{
        other.setAttribute('aria-pressed',String(other===button));
        document.getElementById(other.getAttribute('aria-controls')).hidden=other!==button;
      });
      if(hasMotion())stage.animate([{opacity:.52,transform:'perspective(980px) rotateY(9deg) translateZ(-55px)'},{opacity:1,transform:'none'}],{duration:650,easing:'cubic-bezier(.15,.82,.24,1)'});
      if(innerWidth<=760&&stage.getBoundingClientRect().bottom>innerHeight-78)stage.scrollIntoView({block:'nearest',behavior:still()?'instant':'smooth'});
    });
    button.addEventListener('keydown',e=>{
      const direction={ArrowUp:-1,ArrowDown:1,ArrowRight:1,ArrowLeft:-1}[e.key];
      if(!direction)return;
      e.preventDefault();
      const next=inventory[(i+direction+inventory.length)%inventory.length];
      next.focus();next.click();
    });
  });
  const bars=page.querySelectorAll('.e8-bars i');
  function voice(i){bars.forEach((bar,n)=>bar.style.setProperty('--length',10+Math.round(85*Math.abs(Math.cos((n+1)*(i+1)*.7)*Math.sin(n*.17+i)))+'%'))}
  page.querySelectorAll('.p7-authors button').forEach((button,i)=>button.addEventListener('click',()=>voice(i)));
  voice(0);
})();


;/* About. Each illustrated role opens a profile, each point on the line changes its story. */
(()=>{
 const roster=document.querySelector('#people7');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const animated=()=>!reduced.matches&&document.documentElement.dataset.vwMotion!=='paused';
 const shapes={
  pulse:'M2 15h5l3-5 3 10 4-15 3 10h6 M5 23q9 4 18 0',
  path:'M5 23c16 0 15-6 8-9C5 11 8 5 18 5h5m-4-3 4 3-4 4 M5 20a3 3 0 1 1-.01 0',
  lens:'M19.5 12a8 8 0 1 1-16 0a8 8 0 1 1 16 0 M17.5 18l7 7 M7 12h2l2-3 2 6 1-3h2',
  book:'M14 8C10 5 6 5 2 6v16q6-1 12 2 6-3 12-2V6Q19 5 14 8v16M5 10l5 1M18 11l5-1',
  network:'M13 3a3.4 3.4 0 1 1-.01 0 M5.5 17a3.4 3.4 0 1 1-.01 0 M22 17a3.4 3.4 0 1 1-.01 0 M8.9 20h9.7M7 17l4.3-7M15 9.5l5.5 7.5',
  people:'M13.5 4a4 4 0 1 1-.01 0 M5 23c0-11 17-11 17 0 M21 7c3 0 3 6 0 6M23 16q3 1 3 5 M6 7c-3 0-3 6 0 6M5 16q-3 1-3 5',
  together:'M12 20l-1 1a6 6 0 0 1-8-9l5-5a6 6 0 0 1 9 1 M16 8l1-1a6 6 0 0 1 8 9l-5 5a6 6 0 0 1-9-1M10 18l8-8',
  doorway:'M5 24V6h12 M9 6l11-3v21L9 21z M15 14h1 M22 24h3',
  star:'M14 2C13 11 11 13 2 14C11 15 13 17 14 26C15 17 17 15 26 14C17 13 15 11 14 2Z M22 3v5M19.5 5.5h5',
  one:'M14 3a5 5 0 1 1-.01 0 M5 24c0-11 18-11 18 0z',
  org:'M4 24h20 M7 24V4h11v20M18 11h5v13M11 8h3M11 12h3M11 16h3M11 24v-4h3v4',
  heart:'M14 24Q2 16 2 10A6.45 6.45 0 0 1 14 7A6.45 6.45 0 0 1 26 10Q26 16 14 24Z M6 14h5l2-4 2 7 2-3h5'
 };
 const icon=key=>'<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+shapes[key]+'" pathLength="1"/></svg>';
 const topics=[
   ['pulse',[
    ['book','Academy',null,'Explore the Academy','#academy'],
    ['path','Surgery','In the operating room, Dr. Berry saw how quickly one demanding decision follows another. That experience shaped the questions behind Vital Works.','Read her story','#about-story'],
    ['lens','Research','Her work explores stress physiology and how people recognize and regulate their own responses during a demanding day.','Read the evidence','#evidence']]],
   ['network',[
    ['people','People',null,'Contact the team','#contact'],
    ['together','Partners','Lindsey brings partners together to make the Academy available to more of the people doing high-pressure work.','Explore partnerships','#sponsors'],
    ['doorway','Access','Lindsey works on the practical side of bringing the Academy to a group, from coordinating with partners to widening access.','See how teams start','#teams']]],
   ['star',[
    ['heart','Sponsors',null,'Explore sponsorship','#sponsors'],
    ['one','Individuals','Kari helps individuals find their way into Stress Mastery Academy. Explore what the eight weeks include before you enroll.','See the program','#academy'],
    ['org','Organizations','Kari works with employers on group enrollment. See how an organization can start with a single cohort.','Explore team enrollment','#teams']]]
 ];
 const lines=i=>Array.from({length:21},(_,k)=>{
    const shift=k-10;
    const path=[
      'M-6 '+(63+shift)+' Q58 '+(63+shift*.18)+' 86 63 C146 '+(63+shift*.1)+' 156 '+(21+shift*1.6)+' 250 63 C330 '+(104+shift*1.5)+' 364 62 414 63 Q460 62 510 '+(63+shift*1.58),
      'M-6 '+(68+shift*2)+' Q35 '+(106+shift)+' 86 63 Q164 '+(1+shift*2)+' 250 63 Q330 '+(123+shift*2)+' 414 63 Q460 '+(25-shift)+' 510 59',
      'M-6 '+(33+shift*1.4)+' Q52 '+(33-shift)+' 86 63 C140 '+(106-shift*2)+' 177 '+(102-shift)+' 250 63 Q350 '+(0-shift*1.8)+' 414 63 Q460 '+(100+shift)+' 510 70'
    ][i];
    return '<path pathLength="1" d="'+path+'" opacity="'+(k===10?1:.2+.16*Math.cos(k*.62)).toFixed(3)+'" '+(k===10?'class="current9"':'')+'/>';
 }).join('');
 const profiles=Array.from(roster.querySelectorAll('.leader7'));
 profiles.forEach((row,i)=>{
   const [symbol,t]=topics[i],title=row.querySelector('summary'),badge=title.querySelector('span'),name=title.querySelector('b').textContent;
   badge.className='badge9';badge.innerHTML=icon(symbol);badge.setAttribute('aria-hidden','true');
   const p=row.querySelector('p'),div=document.createElement('div');
   t[0][2]=p.textContent;
   p.id='role9-'+i;
   div.className='portrait9';
   row.append(div);div.append(p);
   div.insertAdjacentHTML('beforeend','<div class="work9" role="group" aria-label="Explore highlights for '+name+'"><svg class="threads9" aria-hidden="true" viewBox="0 0 500 148" preserveAspectRatio="none" fill="none" stroke="currentColor">'+lines(i)+'</svg>'+t.map(([k,label],j)=>'<button type="button" aria-controls="'+p.id+'" aria-pressed="'+!j+'"><span>'+icon(k)+'</span>'+label+'</button>').join('')+'</div>');
   const content=document.createElement('span'),link=document.createElement('a');content.setAttribute('aria-live','polite');
   p.replaceChildren(content,link);
   const stage=div.querySelector('.work9'),buttons=Array.from(stage.querySelectorAll('button'));
   let index=-1;
   function activate(j){
     if(index===j)return;
     const moving=index>=0&&animated();
     index=j;
     const [,,text,action,destination]=t[j];
     buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===j)));
     stage.style.setProperty('--spot9',(j+.5)*100/3+'%');
     content.textContent=text;link.href=destination;link.textContent=action;
     if(moving){
       content.getAnimations().forEach(a=>a.cancel());
       content.animate([{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:370,easing:'cubic-bezier(.18,.77,.35,1)'});
     }
   }
   activate(0);
   buttons.forEach((b,j)=>{
     b.addEventListener('click',()=>activate(j));
     b.addEventListener('keydown',e=>{
       const dest={ArrowRight:(j+1)%3,ArrowLeft:(j+2)%3,Home:0,End:2}[e.key];
       if(dest===undefined)return;
       e.preventDefault();e.stopPropagation();buttons[dest].focus({preventScroll:true});activate(dest)
     })
   });
   title.addEventListener('pointermove',e=>{
     if(!animated()||e.pointerType==='touch')return;
     const r=badge.getBoundingClientRect();
     const q=(v)=>Math.min(1,Math.max(-1,v));
     const x=q((e.clientX-r.left)/r.width*2-1),y=q((e.clientY-r.top)/r.height*2-1);
     badge.style.setProperty('--mx',x);badge.style.setProperty('--my',y);
   },{passive:true});
   title.addEventListener('pointerleave',()=>{badge.style.removeProperty('--mx');badge.style.removeProperty('--my')});
   row.addEventListener('toggle',()=>{
      if(!row.open||!animated())return;
      div.animate([{opacity:.3,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],{duration:430,easing:'cubic-bezier(.19,.77,.25,1)'});
   });
 });
})();


;;(() => {
  const root=document.querySelector('#e8-library');
  if(!root || !window.HTMLDialogElement?.prototype.showModal || document.querySelector('#b9-reader'))return;
  const volumes=[...root.querySelectorAll('.vw-library-links a'),root.querySelector('.lr-cover')];
  if(volumes.length!==4 || !volumes.every(Boolean))return;
  const still=matchMedia('(prefers-reduced-motion: reduce)');
  const motion=()=>!still.matches&&document.documentElement.dataset.vwMotion!=='paused'&&!!Element.prototype.animate;
  const single=matchMedia('(max-width:700px) and (orientation:portrait)');
  const node=(tag,cls,txt)=>{
    const el=document.createElement(tag);el.className=cls;
    if(txt)el.textContent=txt;
    return el;
  };
  const names=['The white paper','Articles & tools','Clinical evidence','The SMA Method™'];
  const trails=['Explore the white paper','Browse articles & tools','Explore this model','See the three phases'];
  const photos=['vw-medical-knowledge.webp','vw-clinical-skill.webp','vw-patient-safety.webp','vw-quality-care.webp','vw-filament.jpg','vw-profiles.jpg'];
  const text=(el,sel)=>el.querySelector(sel)?.textContent.trim()||'';
  const dialog=node('dialog','b9');dialog.id='b9-reader';
  dialog.setAttribute('aria-labelledby','b9-heading');
  dialog.innerHTML='<header><h2 id="b9-heading"></h2><button type="button" class="b9-back" autofocus>Close <svg viewBox="0 0 24 24"><path d="M5 5L19 19M5 19L19 5"/></svg></button></header>'+
    '<div class="b9-world"><div class="b9-desk"><div class="b9-left" aria-hidden="true"></div><article class="b9-right" aria-live="polite" aria-atomic="true"></article></div></div>'+
    '<footer><button type="button" class="b9-prev" aria-label="Previous page"><svg viewBox="0 0 28 24"><path d="M26 12H3M13 2L3 12L13 22"/></svg></button><span class="b9-progress"></span><button type="button" class="b9-next" aria-label="Next page"><svg viewBox="0 0 28 24"><path d="M2 12H25M15 2L25 12L15 22"/></svg></button></footer>';
  document.body.append(dialog);
  const get=s=>dialog.querySelector(s),book=get('.b9-desk'),left=get('.b9-left'),right=get('.b9-right');
  const previous=get('.b9-prev'),next=get('.b9-next'),exit=get('.b9-back');
  let source,edition,pages=[],page=0,closing=false,tracks=[],after=null;
  const art=()=>volumes[edition].querySelector('i svg,.lr-jacket>svg').cloneNode(true);
  function contents(index){
    if(index===1)return [...root.querySelectorAll('#lib details')].map(el=>({
      heading:text(el,'.lr-title'),copy:text(el,'.lr-abstract p'),
      section:el.querySelector('.lr-medium').firstChild.textContent.trim(),credit:text(el,'.lr-medium small'),
      photo:el.querySelector('img')?.getAttribute('src'),link:el.querySelector('.lr-abstract a')
    }));
    if(index===2)return [...root.querySelectorAll('#evidence [role=tabpanel]')].map((el,i)=>({
      heading:text(el,'h3'),copy:text(el,'p'),credit:text(el,'cite'),photo:photos[i%photos.length],
      section:root.querySelector('#'+el.getAttribute('aria-labelledby'))?.textContent.trim().replace(/^\d+\s*/,'')||'Research',
      link:root.querySelector('#evidence .lr-cap a')
    }));
    return [{heading:text(root,'#lr-paper-title'),copy:text(document,'#method-paper .pub-body p'),photo:'vw-berry.jpg',section:'Dr. Tami Berry, MD',credit:'The SMA Method™',link:root.querySelector('#lr-signup a')},
      ...[...root.querySelectorAll('.lr-contents details')].map((el,i)=>({
        heading:text(el,'summary'),copy:text(el,'p'),section:'A question for reflection',
        credit:'The SMA Method™',photo:photos[i],link:root.querySelector('#lr-signup a')
      }))];
  }
  function render(i) {
    page=i;
    const info=pages[i],photo=node('img','b9-photo');
    photo.src=info.photo||photos[0];photo.alt='';photo.draggable=false;
    const drawing=art();drawing.classList.add('b9-mark');
    left.replaceChildren(photo,drawing,node('span','b9-brand','Vital Works'),node('b','b9-section',info.section));
    const entry=node('div','b9-entry');
    const pic=photo.cloneNode();pic.className='b9-strip';
    entry.append(pic,node('small','b9-kicker',single.matches?info.section:edition===2?'Research summary':edition===1?'From the library':i?'Reflection':'White paper preview'),node('h3','',info.heading),node('p','',info.copy));
    if(info.credit)entry.append(node('cite','',info.credit));
    const links=node('div','b9-links');
    const proceed=node('a','b9-proceed',trails[edition]);
    proceed.href=source.hash;
    links.append(proceed);
    if(info.link){
      const target=node('a','b9-outside',text(info.link.parentNode,'a').replace(/\s*↗$/,''));
      target.href=info.link.href;target.target='_blank';target.rel='noopener';
      links.append(target);
    }
    entry.append(links);
    if(right.contains(document.activeElement))exit.focus({preventScroll:true});
    right.replaceChildren(entry);right.scrollTop=0;
    const focused=document.activeElement;
    previous.disabled=i===0;next.disabled=i===pages.length-1;
    if(previous.disabled&&focused===previous)next.focus({preventScroll:true});
    if(next.disabled&&focused===next)previous.focus({preventScroll:true});
    get('.b9-progress').textContent=(i+1)+' / '+pages.length;
    if(i<pages.length-1&&pages[i+1].photo)new Image().src=pages[i+1].photo;
  }

  // Keep every frame interruptible. Fast keyboard input always resolves the current
  // leaf to the chosen page before it begins the next turn.
  function settle(){
    const cleanup=after;after=null;
    tracks.forEach(t=>t.cancel());tracks=[];
    book.querySelectorAll('.b9-leaf').forEach(el=>el.remove());
    dialog.removeAttribute('data-turn');
    if(cleanup)cleanup();
  }
  function animate(el,frames,duration,delay=0){
    const animation=el.animate(frames,{duration,delay,easing:'cubic-bezier(.28,.68,.21,1)',fill:'both'});
    tracks.push(animation);
    return animation;
  }
  function leaf(front,verso,bend){
    const frame=node('div','b9-leaf');frame.setAttribute('aria-hidden','true');frame.inert=true;
    const pieces=[];
    let parent=frame;
    const count=bend?7:1;
    for(let n=0;n<count;n++){
      const fold=node('div','b9-fold');
      fold.style.width=n?'100%':100/count+'%';
      if(n)fold.style.left='100%';
      for(const side of [0,1]){
        const clip=node('div',side?'b9-clip b9-reverse':'b9-clip');
        const content=(side?verso:front).cloneNode(true);
        content.style.width=(count*100)+'%';
        content.style.left=-(side?count-1-n:n)*100+'%';
        clip.append(content);fold.append(clip);
      }
      pieces.push(fold);parent.append(fold);parent=fold;
    }
    book.append(frame);return pieces;
  }
  function turn(to){
    if(closing||to<0||to>=pages.length||to===page)return;
    settle();
    if(!motion()||right.scrollTop>1){render(to);return}
    dialog.dataset.turn='page';
    const forward=to>page;
    const oldLeft=left.cloneNode(true),oldRight=right.cloneNode(true);
    render(to);
    const pieces=leaf(forward?oldRight:right,forward?left:oldLeft,true);
    // Keep the old paper underneath until the turning edge has crossed the spine.
    const under=forward?oldLeft:oldRight;
    under.inert=true;under.setAttribute('aria-hidden','true');under.classList.add('b9-leaf');
    under.style.left=forward?'0':'50%';
    if(!single.matches||!forward){
      if(single.matches)under.style.left='0';
      book.prepend(under);
    }
    pieces.forEach((fold,n)=>{
      const angles=n?[0,-5,-2,3,0]:[0,-41,-106,-151,-180];
      if(!forward)angles.reverse();
      const tween=animate(fold,angles.map((a,j)=>({transform:'rotateY('+a+'deg)',offset:[0,.26,.56,.8,1][j]})),680);
      if(!n)tween.onfinish=()=>{if(tracks.includes(tween))settle()};
    });
  }
  function jacket(){
    const cover=node('div','b9-jacket');
    cover.append(node('b','',names[edition]),art(),node('small','','Vital Works'));
    return cover;
  }
  function flight(back){
    const sourceBox=(source.querySelector('.lr-jacket')||source).getBoundingClientRect();
    const box=book.getBoundingClientRect(),dx=sourceBox.left+sourceBox.width/2-box.left-box.width/2,dy=sourceBox.top+sourceBox.height/2-box.top-box.height/2;
    const ratio=single.matches?1:.5;
    const start='translate3d('+dx+'px,'+dy+'px,0) rotateY(-9deg) rotateZ(-4deg) scale('+(sourceBox.width/(box.width*ratio))+','+sourceBox.height/box.height+') translateX('+(single.matches?0:-25)+'%)';
    const key=[{transform:start},{transform:'translate3d('+(single.matches?0:-18)+'%,0,46px) rotateX(6deg) rotateY(-13deg) rotateZ(-3deg)',offset:.42},{transform:'none'}];
    if(back)key.reverse();
    const sourceFrames=[{transform:'rotateY(0deg)'},{transform:'rotateY(-179.9deg)'}];
    const fly=animate(book,key,back?640:1050);
    const [board]=leaf(jacket(),left,false);
    animate(board,back?sourceFrames.reverse():sourceFrames,back?340:720,back?0:298);
    const fade=[{opacity:0},{opacity:1}];
    animate(left,back?fade.reverse():fade,100,back?0:400);
    animate(dialog,[{opacity:back?1:0},{opacity:back?0:1}],back?220:160,back?420:0);
    fly.onfinish=()=>{if(tracks.includes(fly))settle()};
  }
  function open(link,index){
    source=link;edition=index;pages=contents(index);
    if(!pages.length)return;
    source.setAttribute('aria-expanded','true');dialog.dataset.volume=index;
    get('#b9-heading').textContent=names[index];closing=false;
    dialog.showModal();render(0);exit.focus({preventScroll:true});
    if(motion()){dialog.dataset.turn='opening';flight(false)}
  }
  function finish(){
    dialog.close();source.setAttribute('aria-expanded','false');
    source.focus({preventScroll:true});closing=false;
  }
  function close(instant=false){
    if(!dialog.open)return;
    if(closing){if(instant)settle();return}
    settle();
    if(!instant&&motion()){
      closing=true;dialog.dataset.turn='closing';after=finish;flight(true);
    }else finish();
  }
  volumes.forEach((el,i)=>{
    el.setAttribute('aria-haspopup','dialog');el.setAttribute('aria-expanded','false');
    el.setAttribute('aria-controls',dialog.id);
    el.addEventListener('click',e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
      e.preventDefault();e.stopPropagation();open(el,i);
    });
    el.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();if(!e.repeat)el.click()}});
  });
  previous.addEventListener('click',()=>turn(page-1));
  next.addEventListener('click',()=>turn(page+1));
  exit.addEventListener('click',()=>close());
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
  dialog.addEventListener('click',e=>{
    if(e.target.closest('.b9-proceed')){
      const topic=edition===2 && root.querySelectorAll('#evidence .lr-index [role=tab]')[page];
      close(true);
      if(topic){
        topic.click();
        topic.focus({preventScroll:true});
      }
    }
    else if(e.target===dialog||e.target.matches('.b9-world'))close();
  });
  dialog.addEventListener('keydown',e=>{
    const key={ArrowLeft:page-1,ArrowRight:page+1,Home:0,End:pages.length-1};
    if(!Object.hasOwn(key,e.key))return;
    e.preventDefault();turn(key[e.key]);
  });
  let swipe;
  book.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.target.closest('a')||e.pointerType==='mouse')return;
    swipe=[e.clientX,e.clientY];book.setPointerCapture(e.pointerId);
  });
  book.addEventListener('pointercancel',()=>swipe=null);
  book.addEventListener('pointerup',e=>{
    if(!swipe)return;
    const dx=e.clientX-swipe[0],dy=e.clientY-swipe[1];swipe=null;
    if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.3)turn(page+(dx>0?-1:1));
  });
  window.addEventListener('hashchange',()=>close(true));
  window.addEventListener('resize',()=>{if(dialog.open)settle()});
  document.addEventListener('vw:motion',settle);still.addEventListener('change',settle);
})();


;(()=>{
  const root=document.querySelector('#evidence .c9-studio');
  if(!root)return;
  const tabs=Array.from(document.querySelectorAll('#evidence [role=tab]'));
  const models=Array.from(root.querySelectorAll('.c9-model'));
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const moving=()=>!reduce.matches&&document.documentElement.dataset.vwMotion!=='paused';
  let active=0,seen=false,frame=0;
  const beat=models[5], signal=beat.querySelector('.c9-trace'),marker=beat.querySelector('.c9-dot');
  // Fixed illustrative intervals, each traversed once per beat of the shared clock.
  const peaks=[36,142,224,344,441];
  const pulse=x=>{
    let y=154;
    const bell=(v,w)=>Math.exp(-((v/w)**2));
    for(const peak of peaks){
      const p=x-peak;
      y+=-9*bell(p+20,4.4)+14*bell(p+5,2.3)-91*bell(p,2.2)+27*bell(p-4,2.3)-18*bell(p-23,8.3);
    }
    return y;
  };
  signal.setAttribute('d',Array.from({length:913},(_,i)=>{const x=i*.5+12;return (i?'L':'M')+x+' '+pulse(x).toFixed(2)}).join(' '));
  function animate(){
    frame=0;
    if(active!==5||!seen||document.hidden)return;
    const phase=(window.vwPhase?.()??performance.now()/1000)%4;
    const i=Math.floor(phase), x=peaks[i]+(phase-i)*(peaks[i+1]-peaks[i]);
    marker.setAttribute('cx',x);marker.setAttribute('cy',pulse(x));
    if(moving())frame=requestAnimationFrame(animate);
  }
  function refresh(){cancelAnimationFrame(frame);frame=requestAnimationFrame(animate)}
  function update(){
    active=tabs.findIndex(t=>t.getAttribute('aria-selected')==='true');
    models.forEach((m,i)=>m.hidden=active!==i);
    refresh();
  }
  function slider(model,range,index){
    const n=Number(range.value), p=n/Number(range.max);
    range.style.setProperty('--pct',p*100+'%');
    if(index===0){
      model.querySelector('#c9-curtain rect').setAttribute('width',Math.round(234*p));
      range.setAttribute('aria-valuetext',n===0?'On shift':n===100?'More than half':'Finding partially revealed');
    }else if(index===3){
      model.querySelector('.c9-self').setAttribute('transform','translate('+(242-113*p)+' 140)');
      model.querySelector('.c9-other').setAttribute('transform','translate('+(238+113*p)+' 140) scale(-1 1)');
      range.setAttribute('aria-valuetext',p<.2?'Overlapping perspectives':p<.54?'Close together':'Further apart');
    }else if(index===5){
      const u=peaks[n], v=peaks[n+1], box=model.querySelector('.c9-interval');
      box.setAttribute('x',u); box.setAttribute('width',v-u);
      model.querySelector('.c9-measure').setAttribute('d','M'+u+' 226v21m0-10H'+v+'m0-11v21');
      range.setAttribute('aria-valuetext',['First interval','Next, shorter interval','Next, longer interval','Final, shorter interval'][n]);
    }
  }
  models.forEach((model,i)=>{
    const buttons=Array.from(model.querySelectorAll('button'));
    const art=model.querySelector('.c9-art'), range=model.querySelector('input');
    const select=which=>{
      model.dataset.focus=which;
      buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===which)));
      if(i===2){
        const count=which===0?3:5;
        model.querySelector('.c9-big').textContent=which===0?'About 1 in 3':'1 in 5';
        model.querySelector('.c9-small').textContent=which===0?'Plan to reduce clinical hours':'Intend to leave practice';
        model.querySelectorAll('.c9-person').forEach((g,j)=>{
          const x=240+(j-(count-1)/2)*(count===3?107:86);
          g.style.transform='translateX('+Math.min(430,x)+'px)';
          g.style.opacity=j<count?'1':'0';
        });
      }
    };
    if(range){
      range.addEventListener('input',()=>slider(model,range,i)); slider(model,range,i);
      const scrub=e=>{
        const rect=art.getBoundingClientRect();
        const ratio=(e.clientX-rect.left)/rect.width;
        range.value=String(Math.round(Math.max(0,Math.min(1,(ratio-(i===0?.265:.1))/(i===0?.47:.8)))*Number(range.max)));
        slider(model,range,i);
      };
      art.addEventListener('pointerdown',e=>{art.setPointerCapture(e.pointerId);scrub(e)});
      art.addEventListener('pointermove',e=>{if(art.hasPointerCapture(e.pointerId))scrub(e)});
    }else{
      buttons.forEach((button,n)=>button.addEventListener('click',()=>select(n)));
      select(buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true'));
      art.addEventListener('click',()=>select((Number(model.dataset.focus)+1)%buttons.length));
    }
  });
  // Briefly demonstrate the reveal when the first plate is actually in view.
  // Any interaction transfers control permanently to the reader.
  const first=models[0], handle=first.querySelector('input');
  let intro=0, played=false;
  const stop=()=>{played=true;cancelAnimationFrame(intro);intro=0};
  const reveal=value=>{handle.value=String(value);slider(first,handle,0)};
  function demonstrate(){
    if(played||active!==0||document.hidden||!moving())return;
    played=true;let began=0;
    function tick(t){
      if(!moving()||document.hidden||active!==0){reveal(100);stop();return}
      if(!began)began=t;
      const k=Math.min(1,Math.max(0,(t-began-530)/1520));
      reveal(Math.round(k*k*(3-2*k)*100));
      if(k<1)intro=requestAnimationFrame(tick);else stop();
    }
    reveal(0);intro=requestAnimationFrame(tick);
  }
  for(const evt of ['pointerdown','focusin','keydown','input'])first.addEventListener(evt,stop,{capture:true});
  new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting&&entry.intersectionRatio>=.58)demonstrate();
    else if(intro){reveal(100);stop()}
  },{threshold:[0,.58],rootMargin:'-8% 0px -6% 0px'}).observe(first);
  new MutationObserver(update).observe(document.querySelector('#evidence .lr-index'),{subtree:true,attributeFilter:['aria-selected']});
  new IntersectionObserver(([entry])=>{seen=entry.isIntersecting;root.classList.toggle('c9-offscreen',!seen);refresh()}).observe(root);
  document.addEventListener('visibilitychange',refresh);
  document.addEventListener('vw:motion',refresh);
  reduce.addEventListener('change',refresh);
  update();
})();

