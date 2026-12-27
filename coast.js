/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ou=0,Dc=1,Bu=2;var ss=1,zu=2,Hs=3,Fi=0,Zt=1,pn=2,rs=0,Ws=1,$r=2,Uc=3,Nc=4,ku=5;var os=100,Vu=101,Gu=102,Hu=103,Wu=104,Xu=200,qu=201,Yu=202,Zu=203,Fc=204,Oc=205,Ju=206,Ku=207,ju=208,Qu=209,$u=210,ef=211,tf=212,nf=213,sf=214,la=0,ca=1,ha=2,Ls=3,ua=4,fa=5,da=6,pa=7,Ga=0,rf=1,of=2,ii=0,Bc=1,zc=2,kc=3,eo=4,Vc=5,Gc=6,Hc=7,Sc="attached",af="detached",Wc=300,yi=301,Oi=302,to=303,no=304,Yt=1e3,Jn=1001,ma=1002,Pt=1003,Ha=1004;var Xc=1005;var ut=1006,lf=1007;var Dt=1008;var $t=1009,qc=1010,Yc=1011,Xs=1012,Wa=1013,Hn=1014,en=1015,Mn=1016,Xa=1017,qa=1018,as=1020,Zc=35902,Jc=35899,Kc=1021,jc=1022,En=1023,jn=1026,si=1027,Mi=1028,Ya=1029,Bi=1030,Za=1031;var Ja=1033,io=33776,so=33777,ro=33778,oo=33779,Ka=35840,ja=35841,Qa=35842,$a=35843,el=36196,tl=37492,nl=37496,il=37488,sl=37489,ao=37490,rl=37491,ol=37808,al=37809,ll=37810,cl=37811,hl=37812,ul=37813,fl=37814,dl=37815,pl=37816,ml=37817,gl=37818,xl=37819,vl=37820,_l=37821,yl=36492,Ml=36494,Sl=36495,bl=36283,wl=36284,lo=36285,Tl=36286;var Mr=2300,ga=2301,oa=2302,bc=2303,wc=2400,Tc=2401,Ac=2402;var cf=3200;var co=0,hf=1,Wn="",Ht="srgb",Sr="srgb-linear",br="linear",xt="srgb";var aa=7680;var uf=519,ff=512,df=513,pf=514,Qc=515,mf=516,gf=517,$c=518,eh=519,xf=35044,Al=35048;var th="300 es",Tn=2e3,Ds=2001;function fp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var dp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(dp.Float16Array=Float16Array);function pp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vf(){let i=wr("canvas");return i.style.display="block",i}var Kh={},Us=null;function nh(...i){let e="THREE."+i.shift();Us?Us("log",e,...i):console.log(e,...i)}function _f(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=_f(i);let e="THREE."+i.shift();if(Us)Us("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=_f(i);let e="THREE."+i.shift();if(Us)Us("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Kn(...i){let e=i.join(" ");e in Kh||(Kh[e]=!0,Ke(...i))}function yf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Mf={[la]:la,[ha]:da,[ua]:ua,[Ls]:fa,[ca]:ca,[da]:ha,[pa]:pa,[fa]:Ls},Qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jh=1234567,xr=Math.PI/180,Ns=180/Math.PI;function zi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function ih(i,e){return(i%e+e)%e}function mp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function gp(i,e,t){return i!==e?(t-i)/(e-i):0}function vr(i,e,t){return(1-t)*i+t*e}function xp(i,e,t,n){return vr(i,e,1-Math.exp(-t*n))}function vp(i,e=1){return e-Math.abs(ih(i,e*2)-e)}function _p(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function yp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Mp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Sp(i,e){return i+Math.random()*(e-i)}function bp(i){return i*(.5-Math.random())}function wp(i){i!==void 0&&(jh=i);let e=jh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tp(i){return i*xr}function Ap(i){return i*Ns}function Ep(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Cp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ho(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*f,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*h,a*l);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function bf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var St={DEG2RAD:xr,RAD2DEG:Ns,generateUUID:zi,clamp:st,euclideanModulo:ih,mapLinear:mp,inverseLerp:gp,lerp:vr,damp:xp,pingpong:vp,smoothstep:_p,smootherstep:yp,randInt:Mp,randFloat:Sp,randFloatSpread:bp,seededRandom:wp,degToRad:Tp,radToDeg:Ap,isPowerOfTwo:Ep,ceilPowerOfTwo:Cp,floorPowerOfTwo:ho,setQuaternionFromProperEuler:Rp,normalize:bf,denormalize:Sf},hh=class hh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hh.prototype.isVector2=!0;var Fe=hh,dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(f!==y||c!==u||l!==d||h!==p){let m=c*u+l*d+h*p+f*y;m<0&&(u=-u,d=-d,p=-p,y=-y,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,a=Math.sin(a*v)/S,c=c*g+u*a,l=l*g+d*a,h=h*g+p*a,f=f*g+y*a}else{c=c*g+u*a,l=l*g+d*a,h=h*g+p*a,f=f*g+y*a;let v=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=v,l*=v,h*=v,f*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*f+c*d-l*u,e[t+1]=c*p+h*u+l*f-a*d,e[t+2]=l*p+h*d+a*u-c*f,e[t+3]=h*p-a*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},uh=class uh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jl.copy(this).projectOnVector(e),this.sub(Jl)}reflect(e){return this.sub(Jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uh.prototype.isVector3=!0;var H=uh,Jl=new H,Qh=new dn,fh=class fh{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],y=s[0],m=s[3],g=s[6],v=s[1],S=s[4],_=s[7],T=s[2],w=s[5],x=s[8];return r[0]=o*y+a*v+c*T,r[3]=o*m+a*S+c*w,r[6]=o*g+a*_+c*x,r[1]=l*y+h*v+f*T,r[4]=l*m+h*S+f*w,r[7]=l*g+h*_+f*x,r[2]=u*y+d*v+p*T,r[5]=u*m+d*S+p*w,r[8]=u*g+d*_+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,p=t*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=f*y,e[1]=(s*l-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=u*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kl.makeScale(e,t)),this}rotate(e){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kl.makeRotation(-e)),this}translate(e,t){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fh.prototype.isMatrix3=!0;var tt=fh,Kl=new tt,$h=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pp(){let i={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sr]:{primaries:e,whitePoint:n,transfer:br,toXYZ:$h,fromXYZ:eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:$h,fromXYZ:eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var lt=Pp();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gs,xa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gs===void 0&&(gs=wr("canvas")),gs.width=e.width,gs.height=e.height;let s=gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ip=0,Fs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jl(s[o].image)):r.push(jl(s[o]))}else r=jl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Lp=0,Ql=new H,on=class i extends Qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=ut,o=Dt,a=En,c=$t,l=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=zi(),this.name="",this.source=new Fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yt:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yt:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Wc;on.DEFAULT_ANISOTROPY=1;var dh=class dh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],y=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,_=(d+1)/2,T=(g+1)/2,w=(h+u)/4,x=(f+y)/4,b=(p+m)/4;return S>_&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=x/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-y)/v,this.z=(u-h)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dh.prototype.isVector4=!0;var ft=dh,va=class extends Qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ut,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Tr=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ri=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Va=class Va{constructor(e,t,n,s,r,o,a,c,l,h,f,u,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,f,u,d,p,y,m)}set(e,t,n,s,r,o,a,c,l,h,f,u,d,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Va().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xs.setFromMatrixColumn(e,0).length(),r=1/xs.setFromMatrixColumn(e,1).length(),o=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,p=a*h,y=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=u-y*l,t[9]=-a*c,t[2]=y-u*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,p=l*h,y=l*f;t[0]=u+y*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=y+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,p=l*h,y=l*f;t[0]=u-y*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,d=o*f,p=a*h,y=a*f;t[0]=c*h,t[4]=p*l-d,t[8]=u*l+y,t[1]=c*f,t[5]=y*l+u,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,d=o*l,p=a*c,y=a*l;t[0]=c*h,t[4]=y-u*f,t[8]=p*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*f+p,t[10]=u-y*f}else if(e.order==="XZY"){let u=o*c,d=o*l,p=a*c,y=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+y,t[5]=o*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dp,e,Up)}lookAt(e,t,n){let s=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Ti.crossVectors(n,gn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Ti.crossVectors(n,gn)),Ti.normalize(),Io.crossVectors(gn,Ti),s[0]=Ti.x,s[4]=Io.x,s[8]=gn.x,s[1]=Ti.y,s[5]=Io.y,s[9]=gn.y,s[2]=Ti.z,s[6]=Io.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],y=n[6],m=n[10],g=n[14],v=n[3],S=n[7],_=n[11],T=n[15],w=s[0],x=s[4],b=s[8],I=s[12],C=s[1],L=s[5],N=s[9],D=s[13],z=s[2],J=s[6],ae=s[10],V=s[14],te=s[3],K=s[7],oe=s[11],de=s[15];return r[0]=o*w+a*C+c*z+l*te,r[4]=o*x+a*L+c*J+l*K,r[8]=o*b+a*N+c*ae+l*oe,r[12]=o*I+a*D+c*V+l*de,r[1]=h*w+f*C+u*z+d*te,r[5]=h*x+f*L+u*J+d*K,r[9]=h*b+f*N+u*ae+d*oe,r[13]=h*I+f*D+u*V+d*de,r[2]=p*w+y*C+m*z+g*te,r[6]=p*x+y*L+m*J+g*K,r[10]=p*b+y*N+m*ae+g*oe,r[14]=p*I+y*D+m*V+g*de,r[3]=v*w+S*C+_*z+T*te,r[7]=v*x+S*L+_*J+T*K,r[11]=v*b+S*N+_*ae+T*oe,r[15]=v*I+S*D+_*V+T*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],y=e[7],m=e[11],g=e[15],v=c*d-l*u,S=a*d-l*f,_=a*u-c*f,T=o*d-l*h,w=o*u-c*h,x=o*f-a*h;return t*(y*v-m*S+g*_)-n*(p*v-m*T+g*w)+s*(p*S-y*T+g*x)-r*(p*_-y*w+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],y=e[13],m=e[14],g=e[15],v=t*a-n*o,S=t*c-s*o,_=t*l-r*o,T=n*c-s*a,w=n*l-r*a,x=s*l-r*c,b=h*y-f*p,I=h*m-u*p,C=h*g-d*p,L=f*m-u*y,N=f*g-d*y,D=u*g-d*m,z=v*D-S*N+_*L+T*C-w*I+x*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/z;return e[0]=(a*D-c*N+l*L)*J,e[1]=(s*N-n*D-r*L)*J,e[2]=(y*x-m*w+g*T)*J,e[3]=(u*w-f*x-d*T)*J,e[4]=(c*C-o*D-l*I)*J,e[5]=(t*D-s*C+r*I)*J,e[6]=(m*_-p*x-g*S)*J,e[7]=(h*x-u*_+d*S)*J,e[8]=(o*N-a*C+l*b)*J,e[9]=(n*C-t*N-r*b)*J,e[10]=(p*w-y*_+g*v)*J,e[11]=(f*_-h*w-d*v)*J,e[12]=(a*I-o*L-c*b)*J,e[13]=(t*L-n*I+s*b)*J,e[14]=(y*S-p*T-m*v)*J,e[15]=(h*T-f*S+u*v)*J,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,p=r*f,y=o*h,m=o*f,g=a*f,v=c*l,S=c*h,_=c*f,T=n.x,w=n.y,x=n.z;return s[0]=(1-(y+g))*T,s[1]=(d+_)*T,s[2]=(p-S)*T,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(u+g))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(p+S)*x,s[9]=(m-v)*x,s[10]=(1-(u+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=xs.set(s[0],s[1],s[2]).length(),a=xs.set(s[4],s[5],s[6]).length(),c=xs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Un.copy(this);let l=1/o,h=1/a,f=1/c;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=f,Un.elements[9]*=f,Un.elements[10]*=f,t.setFromRotationMatrix(Un),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Tn,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,y;if(c)p=r/(o-r),y=o*r/(o-r);else if(a===Tn)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Ds)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Tn,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),p,y;if(c)p=1/(o-r),y=o/(o-r);else if(a===Tn)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===Ds)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Va.prototype.isMatrix4=!0;var et=Va,xs=new H,Un=new et,Dp=new H(0,0,0),Up=new H(1,1,1),Ti=new H,Io=new H,gn=new H,tu=new et,nu=new dn,An=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nu.setFromEuler(this),this.setFromQuaternion(nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Np=0,iu=new H,vs=new dn,hi=new et,Lo=new H,lr=new H,Fp=new H,Op=new dn,su=new H(1,0,0),ru=new H(0,1,0),ou=new H(0,0,1),au={type:"added"},Bp={type:"removed"},_s={type:"childadded",child:null},$l={type:"childremoved",child:null},ec=!0,tc=!0,Ot=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new An,n=new dn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new tt}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=ec,this.matrixWorldAutoUpdate=tc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(su,e)}rotateY(e){return this.rotateOnAxis(ru,e)}rotateZ(e){return this.rotateOnAxis(ou,e)}translateOnAxis(e,t){return iu.copy(e).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(su,e)}translateY(e){return this.translateOnAxis(ru,e)}translateZ(e){return this.translateOnAxis(ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lo.copy(e):Lo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(lr,Lo,this.up):hi.lookAt(Lo,lr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(hi),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(au),_s.child=e,this.dispatchEvent(_s),_s.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bp),$l.child=e,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(au),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,Fp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Op,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ec}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ec=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tc=e}};Ot.DEFAULT_UP=new H(0,1,0);var zn=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},zp={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(l,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},Zi={h:0,s:0,l:0};function nc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=ih(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=nc(o,r,e+1/3),this.g=nc(o,r,e),this.b=nc(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=wf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return lt.workingToColorSpace(Qt.copy(this),e),Math.round(st(Qt.r*255,0,255))*65536+Math.round(st(Qt.g*255,0,255))*256+Math.round(st(Qt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Qt.copy(this),t);let n=Qt.r,s=Qt.g,r=Qt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Ht){lt.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,s=Qt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL(Zi),Nn.s===0&&(Nn.h=Zi.h),Zi.s===0&&(Zi.h=Nn.h);let n=vr(Nn.h,Zi.h,t),s=vr(Nn.s,Zi.s,t),r=vr(Nn.l,Zi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Be;Be.NAMES=wf;var Er=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var gi=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=new H,ui=new H,ic=new H,fi=new H,ys=new H,Ms=new H,lu=new H,sc=new H,rc=new H,oc=new H,ac=new ft,lc=new ft,cc=new ft,Cr=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fn.subVectors(s,t),ui.subVectors(n,t),ic.subVectors(e,t);let o=Fn.dot(Fn),a=Fn.dot(ui),c=Fn.dot(ic),l=ui.dot(ui),h=ui.dot(ic),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,p=(o*h-a*c)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(o,fi.y),c.addScaledVector(a,fi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ac.setScalar(0),lc.setScalar(0),cc.setScalar(0),ac.fromBufferAttribute(e,t),lc.fromBufferAttribute(e,n),cc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ac,r.x),o.addScaledVector(lc,r.y),o.addScaledVector(cc,r.z),o}static isFrontFacing(e,t,n,s){return Fn.subVectors(n,t),ui.subVectors(e,t),Fn.cross(ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Fn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ys.subVectors(s,n),Ms.subVectors(r,n),sc.subVectors(e,n);let c=ys.dot(sc),l=Ms.dot(sc);if(c<=0&&l<=0)return t.copy(n);rc.subVectors(e,s);let h=ys.dot(rc),f=Ms.dot(rc);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(ys,o);oc.subVectors(e,r);let d=ys.dot(oc),p=Ms.dot(oc);if(p>=0&&d<=p)return t.copy(r);let y=d*l-c*p;if(y<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Ms,a);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return lu.subVectors(r,s),a=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(lu,a);let g=1/(m+y+u);return o=y*g,a=u*g,t.copy(n).addScaledVector(ys,o).addScaledVector(Ms,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Do.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(e.matrixWorld),this.union(Do)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(cr),Uo.subVectors(this.max,cr),Ss.subVectors(e.a,cr),bs.subVectors(e.b,cr),ws.subVectors(e.c,cr),!hc(kp,Ss,bs,ws,Uo)))return!1;Ai.subVectors(bs,Ss),Ei.subVectors(ws,bs),Ji.subVectors(Ss,ws);let t=[0,-Ai.z,Ai.y,0,-Ei.z,Ei.y,0,-Ji.z,Ji.y,Ai.z,0,-Ai.x,Ei.z,0,-Ei.x,Ji.z,0,-Ji.x,-Ai.y,Ai.x,0,-Ei.y,Ei.x,0,-Ji.y,Ji.x,0];return hc(t,Ss,bs,ws,Uo)?(No.crossVectors(Ai,Ei),t=[No.x,No.y,No.z],hc(t,Ss,bs,ws,Uo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new H,new H,new H,new H,new H,new H,new H,new H],On=new H,Do=new kn,Ss=new H,bs=new H,ws=new H,Ai=new H,Ei=new H,Ji=new H,cr=new H,Uo=new H,No=new H,Ki=new H,kp=[1,0,0,0,1,0,0,0,1];function hc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),c=e.dot(Ki),l=t.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ft=new H,Fo=new Fe,Vp=0,Ct=class extends Qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xf,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=e!==void 0?sh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fo.fromBufferAttribute(this,t),Fo.applyMatrix3(e),this.setXY(t,Fo.x,Fo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bf(e,this.array)}};var Vn=class extends Ct{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var Rr=class extends Ct{constructor(e,t,n){super(new Int16Array(e),t,n)}},$n=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bs=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gp=new kn,hr=new H,uc=new H,Wt=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);let t=hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(uc)),this.expandByPoint(hr.copy(e.center).sub(uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hp=0,wn=new et,fc=new Ot,Ts=new H,xn=new kn,ur=new kn,Yn=new H,Oo=new H,Bo=new H,Mt=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fp(e)?Bs:$n)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return fc.lookAt(e),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oo.addVectors(this.boundingBox.min,xn.min),Bo.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Oo),this.boundingBox.expandByPoint(Bo)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ur.setFromBufferAttribute(a),this.morphTargetsRelative?(Oo.addVectors(xn.min,ur.min),Bo.addVectors(xn.max,ur.max),xn.expandByPoint(Oo),xn.expandByPoint(Bo)):(xn.expandByPoint(ur.min),xn.expandByPoint(ur.max))}xn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Yn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Yn.fromBufferAttribute(a,l),c&&(Ts.fromBufferAttribute(e,l),Yn.add(Ts)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ct(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new H,c[I]=new H;let h=new H,f=new H,u=new H,d=new Fe,p=new Fe,y=new Fe,m=new H,g=new H;function v(I,C,L){l[I]=l[C]=l[L]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,L),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,C),y.fromBufferAttribute(r,L),f.sub(h),u.sub(h),p.sub(d),y.sub(d);let N=1/(p.x*y.y-y.x*p.y);isFinite(N)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(u,-p.y).multiplyScalar(N),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-y.x).multiplyScalar(N),a[I].add(m),a[C].add(m),a[L].add(m),c[I].add(g),c[C].add(g),c[L].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,C=S.length;I<C;++I){let L=S[I],N=L.start,D=L.count;for(let z=N,J=Math.min(e.count,N+D);z<J;z+=3)v(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new H,T=new H,w=new H,x=new H;function b(I){w.fromBufferAttribute(s,I),x.copy(w);let C=a[I];_.copy(C),_.sub(w.multiplyScalar(w.dot(C))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),T.crossVectors(x,C);let N=T.dot(c[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,N)}for(let I=0,C=n.count;I<C;++I)l[I]&&b(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,f=new H;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yn.fromBufferAttribute(e,t),Yn.normalize(),e.setXYZ(t,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,p=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let g=0;g<h;g++)u[p++]=l[d++]}return new Ct(u,h,f)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dc=new H,Wp=new H,Xp=new tt,Bn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=dc.subVectors(n,t).cross(Wp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(dc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xp.getNormalMatrix(e),s=this.coplanarPoint(dc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qp=0,xi=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=Ws,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fc,this.blendDst=Oc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Bn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var pi=new H,pc=new H,zo=new H,ko=new H,Pr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){pc.copy(e).add(t).multiplyScalar(.5),zo.copy(t).sub(e).normalize(),ko.copy(this.origin).sub(pc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(zo),a=ko.dot(this.direction),c=-ko.dot(zo),l=ko.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*c-a,u=o*a-c,p=r*h,f>=0)if(u>=-p)if(u<=p){let y=1/h;f*=y,u*=y,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(pc).addScaledVector(zo,u),d}intersectSphere(e,t){if(e.radius<0)return null;pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,p=t.x-o.x,y=t.y-o.y,m=t.z-o.z,g=n.x-o.x,v=n.y-o.y,S=n.z-o.z,_=Math.abs(c),T=Math.abs(l),w=Math.abs(h),x,b,I,C,L,N,D,z,J,ae,V,te;if(_>=T&&_>=w?(I=c,N=f,J=p,te=g,c>=0?(x=l,b=h,C=u,L=d,D=y,z=m,ae=v,V=S):(x=h,b=l,C=d,L=u,D=m,z=y,ae=S,V=v)):T>=w?(I=l,N=u,J=y,te=v,l>=0?(x=h,b=c,C=d,L=f,D=m,z=p,ae=S,V=g):(x=c,b=h,C=f,L=d,D=p,z=m,ae=g,V=S)):(I=h,N=d,J=m,te=S,h>=0?(x=c,b=l,C=f,L=u,D=p,z=y,ae=g,V=v):(x=l,b=c,C=u,L=f,D=y,z=p,ae=v,V=g)),I===0)return null;let K=x/I,oe=b/I,de=1/I,pe=C-K*N,Ae=L-oe*N,j=D-K*J,le=z-oe*J,be=ae-K*te,se=V-oe*te,ce=be*le-se*j,Ce=pe*se-Ae*be,Ge=j*Ae-le*pe;if(s){if(ce<0||Ce<0||Ge<0)return null}else if((ce<0||Ce<0||Ge<0)&&(ce>0||Ce>0||Ge>0))return null;let Ue=ce+Ce+Ge;if(Ue===0)return null;let We=de*(ce*N+Ce*J+Ge*te);return(Ue>0?We<0:We>0)?null:this.at(We/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ei=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cu=new et,ji=new Pr,Vo=new Wt,hu=new H,Go=new H,Ho=new H,Wo=new H,uu=new H,fu=new H,du=new H,Xo=new Fe,qo=new Fe,Yo=new Fe,mc=new ft,Zo=new ft,pu=new H,Jo=new H,vt=class extends Ot{constructor(e=new Mt,t=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){Zo.setScalar(0);for(let l=0,h=o.length;l<h;l++){let f=c[l];f!==0&&(mc.fromBufferAttribute(o[l],t),a?Zo.addScaledVector(mc,f):Zo.addScaledVector(mc.sub(n),f))}n.add(Zo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),ji.copy(e.ray).recast(e.near),!(Vo.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Vo,hu)===null||ji.origin.distanceToSquared(hu)>(e.far-e.near)**2))&&(cu.copy(r).invert(),ji.copy(e.ray).applyMatrix4(cu),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let m=u[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,T=S;_<T;_+=3){let w=a.getX(_),x=a.getX(_+1),b=a.getX(_+2);s=Ko(this,g,e,n,l,h,f,w,x,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let v=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);s=Ko(this,o,e,n,l,h,f,v,S,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let m=u[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,T=S;_<T;_+=3){let w=_,x=_+1,b=_+2;s=Ko(this,g,e,n,l,h,f,w,x,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let v=m,S=m+1,_=m+2;s=Ko(this,o,e,n,l,h,f,v,S,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Yp(i,e,t,n,s,r,o,a){let c;if(e.side===Zt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Fi,a),c===null)return null;Jo.copy(a),Jo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Jo);return l<t.near||l>t.far?null:{distance:l,point:Jo.clone(),object:i}}function Ko(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Go),i.getVertexAttribute("position",c,Ho),i.getVertexAttribute("position",l,Wo);let h=Yp(i,e,t,n,Go,Ho,Wo,pu);if(h){let f=new H;Cr.getBarycoord(pu,Go,Ho,Wo,f),s&&(i.getVertexAttribute("uv",a,Xo),i.getVertexAttribute("uv",c,qo),i.getVertexAttribute("uv",l,Yo),h.uv=new Fe().addScaledVector(Xo,f.x).addScaledVector(qo,f.y).addScaledVector(Yo,f.z)),r&&(i.getVertexAttribute("uv1",a,Xo),i.getVertexAttribute("uv1",c,qo),i.getVertexAttribute("uv1",l,Yo),h.uv1=new Fe().addScaledVector(Xo,f.x).addScaledVector(qo,f.y).addScaledVector(Yo,f.z)),o&&(i.getVertexAttribute("normal",a,uu),i.getVertexAttribute("normal",c,fu),i.getVertexAttribute("normal",l,du),h.normal=new H().addScaledVector(uu,f.x).addScaledVector(fu,f.y).addScaledVector(du,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new H,materialIndex:0};Cr.getNormal(Go,Ho,Wo,u.normal),h.face=u,h.barycoord=f}return h}var fr=new ft,mu=new ft,gu=new ft,xu=new ft,dr=new ft,jo=new H,gc=new Wt,vu=new et,xc=new Pr,$i=class extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sc,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jo),this.boundingBox.expandByPoint(jo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jo),this.boundingSphere.expandByPoint(jo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gc.copy(this.boundingSphere),gc.applyMatrix4(s),e.ray.intersectsSphere(gc)!==!1&&(vu.copy(s).invert(),xc.copy(e.ray).applyMatrix4(vu),!(this.boundingBox!==null&&xc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(dr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,dr),n.x=dr.x,n.y=dr.y,n.z=dr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Sc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===af?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;mu.fromBufferAttribute(s.attributes.skinIndex,e),gu.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(fr.copy(t),t.set(0,0,0,0)):(fr.set(t.x,t.y,t.z,1),t.set(0,0,0)),fr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=gu.getComponent(r);if(o!==0){let a=mu.getComponent(r);xu.copy(fr).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(xu,o)}}return t.isVector4&&(t.w=fr.w),t.applyMatrix4(this.bindMatrixInverse)}},Pi=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},Nt=class extends on{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Pt,h=Pt,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_u=new et,Zp=new et,vi=class i{constructor(e=[],t=[]){this.uuid=zi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Zp;_u.multiplyMatrices(a,t[r]),_u.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Nt(t,e,e,En,en);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ke("Skeleton: No bone found with UUID:",r),o=new Pi),this.bones.push(o),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},zs=class extends Ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},As=new et,yu=new et,Qo=[],Mu=new kn,Jp=new et,pr=new vt,mr=new Wt,vn=class extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),Mu.copy(e.boundingBox).applyMatrix4(As),this.boundingBox.union(Mu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),mr.copy(e.boundingSphere).applyMatrix4(As),this.boundingSphere.union(mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),e.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,As),yu.multiplyMatrices(n,As),pr.matrixWorld=yu,pr.raycast(e,Qo);for(let o=0,a=Qo.length;o<a;o++){let c=Qo[o];c.instanceId=r,c.object=this,t.push(c)}Qo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nt(new Float32Array(s*this.count),s,this.count,Mi,en));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Qi=new Wt,Kp=new Fe(.5,.5),$o=new H,ti=class{constructor(e=new Bn,t=new Bn,n=new Bn,s=new Bn,r=new Bn,o=new Bn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],y=r[9],m=r[10],g=r[11],v=r[12],S=r[13],_=r[14],T=r[15];if(s[0].setComponents(l-o,d-h,g-p,T-v).normalize(),s[1].setComponents(l+o,d+h,g+p,T+v).normalize(),s[2].setComponents(l+a,d+f,g+y,T+S).normalize(),s[3].setComponents(l-a,d-f,g-y,T-S).normalize(),n)s[4].setComponents(c,u,m,_).normalize(),s[5].setComponents(l-c,d-u,g-m,T-_).normalize();else if(s[4].setComponents(l-c,d-u,g-m,T-_).normalize(),t===Tn)s[5].setComponents(l+c,d+u,g+m,T+_).normalize();else if(t===Ds)s[5].setComponents(c,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){Qi.center.set(0,0,0);let t=Kp.distanceTo(e.center);return Qi.radius=.7071067811865476+t,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if($o.x=s.normal.x>0?e.max.x:e.min.x,$o.y=s.normal.y>0?e.max.y:e.min.y,$o.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($o)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Su=new et,_a=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Su.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ti),n[s].setFromProjectionMatrix(Su,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ti),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ir=class extends on{constructor(e=[],t=yi,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},es=class extends on{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends on{constructor(e,t,n=Hn,s,r,o,a=Pt,c=Pt,l,h=jn,f=1){if(h!==jn&&h!==si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Lr=class extends _i{constructor(e,t=Hn,n=yi,s,r,o=Pt,a=Pt,c,l=jn){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Dr=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ni=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(f,2));function p(y,m,g,v,S,_,T,w,x,b,I){let C=_/x,L=T/b,N=_/2,D=T/2,z=w/2,J=x+1,ae=b+1,V=0,te=0,K=new H;for(let oe=0;oe<ae;oe++){let de=oe*L-D;for(let pe=0;pe<J;pe++){let Ae=pe*C-N;K[y]=Ae*v,K[m]=de*S,K[g]=z,l.push(K.x,K.y,K.z),K[y]=0,K[m]=0,K[g]=w>0?1:-1,h.push(K.x,K.y,K.z),f.push(pe/x),f.push(1-oe/b),V+=1}}for(let oe=0;oe<b;oe++)for(let de=0;de<x;de++){let pe=u+de+J*oe,Ae=u+de+J*(oe+1),j=u+(de+1)+J*(oe+1),le=u+(de+1)+J*oe;c.push(pe,Ae,le),c.push(Ae,j,le),te+=6}a.addGroup(d,te,I),d+=te,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ts=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,y=[],m=n/2,g=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(d,2));function v(){let _=new H,T=new H,w=0,x=(t-e)/n;for(let b=0;b<=r;b++){let I=[],C=b/r,L=C*(t-e)+e;for(let N=0;N<=s;N++){let D=N/s,z=D*c+a,J=Math.sin(z),ae=Math.cos(z);T.x=L*J,T.y=-C*n+m,T.z=L*ae,f.push(T.x,T.y,T.z),_.set(J,x,ae).normalize(),u.push(_.x,_.y,_.z),d.push(D,1-C),I.push(p++)}y.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let C=y[I][b],L=y[I+1][b],N=y[I+1][b+1],D=y[I][b+1];(e>0||I!==0)&&(h.push(C,L,D),w+=3),(t>0||I!==r-1)&&(h.push(L,N,D),w+=3)}l.addGroup(g,w,0),g+=w}function S(_){let T=p,w=new Fe,x=new H,b=0,I=_===!0?e:t,C=_===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*C,0),u.push(0,C,0),d.push(.5,.5),p++;let L=p;for(let N=0;N<=s;N++){let z=N/s*c+a,J=Math.cos(z),ae=Math.sin(z);x.x=I*ae,x.y=m*C,x.z=I*J,f.push(x.x,x.y,x.z),u.push(0,C,0),w.x=J*.5+.5,w.y=ae*.5*C+.5,d.push(w.x,w.y),p++}for(let N=0;N<s;N++){let D=T+N,z=L+N;_===!0?h.push(z,z+1,D):h.push(z+1,z,D),b+=3}l.addGroup(g,b,_===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ya=class i extends Mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new H,_=new H,T=new H;for(let w=0;w<t.length;w+=3)d(t[w+0],S),d(t[w+1],_),d(t[w+2],T),c(S,_,T,v)}function c(v,S,_,T){let w=T+1,x=[];for(let b=0;b<=w;b++){x[b]=[];let I=v.clone().lerp(_,b/w),C=S.clone().lerp(_,b/w),L=w-b;for(let N=0;N<=L;N++)N===0&&b===w?x[b][N]=I:x[b][N]=I.clone().lerp(C,N/L)}for(let b=0;b<w;b++)for(let I=0;I<2*(w-b)-1;I++){let C=Math.floor(I/2);I%2===0?(u(x[b][C+1]),u(x[b+1][C]),u(x[b][C])):(u(x[b][C+1]),u(x[b+1][C+1]),u(x[b+1][C]))}}function l(v){let S=new H;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(v),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){let v=new H;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let _=m(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;o.push(_,1-T)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let S=o[v+0],_=o[v+2],T=o[v+4],w=Math.max(S,_,T),x=Math.min(S,_,T);w>.9&&x<.1&&(S<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,S){let _=v*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function p(){let v=new H,S=new H,_=new H,T=new H,w=new Fe,x=new Fe,b=new Fe;for(let I=0,C=0;I<r.length;I+=9,C+=6){v.set(r[I+0],r[I+1],r[I+2]),S.set(r[I+3],r[I+4],r[I+5]),_.set(r[I+6],r[I+7],r[I+8]),w.set(o[C+0],o[C+1]),x.set(o[C+2],o[C+3]),b.set(o[C+4],o[C+5]),T.copy(v).add(S).add(_).divideScalar(3);let L=m(T);y(w,C+0,v,L),y(x,C+2,S,L),y(b,C+4,_,L)}}function y(v,S,_,T){T<0&&v.x===1&&(o[S]=v.x-1),_.x===0&&_.z===0&&(o[S]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Fe:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],o=[],a=new H,c=new et;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(st(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(st(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ks=class extends _n{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ma=class extends ks{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var bu=new H,wu=new H,vc=new rh,_c=new rh,yc=new rh,Ii=class extends _n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(wu.subVectors(s[0],s[1]).add(s[0]),l=wu);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(bu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),vc.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,p,y,m),_c.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,p,y,m),yc.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(vc.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),_c.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),yc.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(vc.calc(c),_c.calc(c),yc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function jp(i,e){let t=1-i;return t*t*e}function Qp(i,e){return 2*(1-i)*i*e}function $p(i,e){return i*i*e}function _r(i,e,t,n){return jp(i,e)+Qp(i,t)+$p(i,n)}function em(i,e){let t=1-i;return t*t*t*e}function tm(i,e){let t=1-i;return 3*t*t*i*e}function nm(i,e){return 3*(1-i)*i*i*e}function im(i,e){return i*i*i*e}function yr(i,e,t,n,s){return em(i,e)+tm(i,t)+nm(i,n)+im(i,s)}var Ur=class extends _n{constructor(e=new Fe,t=new Fe,n=new Fe,s=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(e,s.x,r.x,o.x,a.x),yr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sa=class extends _n{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(e,s.x,r.x,o.x,a.x),yr(e,s.y,r.y,o.y,a.y),yr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nr=class extends _n{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends _n{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fr=class extends _n{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(_r(e,s.x,r.x,o.x),_r(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends _n{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(_r(e,s.x,r.x,o.x),_r(e,s.y,r.y,o.y),_r(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Or=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Tu(a,c.x,l.x,h.x,f.x),Tu(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Fe().fromArray(s))}return this}},Au=Object.freeze({__proto__:null,ArcCurve:Ma,CatmullRomCurve3:Ii,CubicBezierCurve:Ur,CubicBezierCurve3:Sa,EllipseCurve:ks,LineCurve:Nr,LineCurve3:ba,QuadraticBezierCurve:Fr,QuadraticBezierCurve3:wa,SplineCurve:Or}),Ta=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Au[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Au[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Br=class extends Ta{constructor(e){super(),this.type="Path",this.currentPoint=new Fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Nr(this.currentPoint.clone(),new Fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Fr(this.currentPoint.clone(),new Fe(e,t),new Fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ur(this.currentPoint.clone(),new Fe(e,t),new Fe(n,s),new Fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Or(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new ks(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vs=class extends Br{constructor(e){super(e),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Br().fromJSON(s))}return this}};function sm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Tf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=cm(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let h=a,f=c;for(let u=t;u<s;u+=t){let d=i[u],p=i[u+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>f&&(f=p)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return zr(r,o,t,a,c,l,0),o}function Tf(i,e,t,n,s){let r;if(s===ym(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Eu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Eu(o/n|0,i[o],i[o+1],r);return r&&Gs(r,r.next)&&(Vr(r),r=r.next),r}function ns(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Gs(t,t.next)||Rt(t.prev,t,t.next)===0)){if(Vr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function zr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&pm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?om(i,n,s,r):rm(i)){e.push(c.i,i.i,l.i),Vr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=am(ns(i),e),zr(i,e,t,n,s,r,2)):o===2&&lm(i,e,t,n,s,r):zr(ns(i),e,t,n,s,r,1);break}}}function rm(i){let e=i.prev,t=i,n=i.next;if(Rt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),f=Math.min(a,c,l),u=Math.max(s,r,o),d=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&gr(s,a,r,c,o,l,p.x,p.y)&&Rt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function om(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Rt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,c,l),p=Math.min(h,f,u),y=Math.max(a,c,l),m=Math.max(h,f,u),g=Ec(d,p,e,t,n),v=Ec(y,m,e,t,n),S=i.prevZ,_=i.nextZ;for(;S&&S.z>=g&&_&&_.z<=v;){if(S.x>=d&&S.x<=y&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&gr(a,h,c,f,l,u,S.x,S.y)&&Rt(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=d&&_.x<=y&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&gr(a,h,c,f,l,u,_.x,_.y)&&Rt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=y&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&gr(a,h,c,f,l,u,S.x,S.y)&&Rt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=y&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&gr(a,h,c,f,l,u,_.x,_.y)&&Rt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function am(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Gs(n,s)&&Ef(n,t,t.next,s)&&kr(n,s)&&kr(s,n)&&(e.push(n.i,t.i,s.i),Vr(t),Vr(t.next),t=i=s),t=t.next}while(t!==i);return ns(t)}function lm(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xm(o,a)){let c=Cf(o,a);o=ns(o,o.next),c=ns(c,c.next),zr(o,e,t,n,s,r,0),zr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function cm(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Tf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(gm(l))}s.sort(hm);for(let r=0;r<s.length;r++)t=um(s[r],t);return t}function hm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function um(i,e){let t=fm(i,e);if(!t)return e;let n=Cf(t,i);return ns(n,n.next),ns(t,t.next)}function fm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Gs(i,t))return t;do{if(Gs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Af(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);kr(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&dm(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function dm(i,e){return Rt(i.prev,i,e.prev)<0&&Rt(e.next,i,i.next)<0}function pm(i,e,t,n){let s=i;do s.z===0&&(s.z=Ec(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,mm(s)}function mm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Ec(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function gm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Af(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function gr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Af(i,e,t,n,s,r,o,a)}function xm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!vm(i,e)&&(kr(i,e)&&kr(e,i)&&_m(i,e)&&(Rt(i.prev,i,e.prev)||Rt(i,e.prev,e))||Gs(i,e)&&Rt(i.prev,i,i.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Gs(i,e){return i.x===e.x&&i.y===e.y}function Ef(i,e,t,n){let s=ta(Rt(i,e,t)),r=ta(Rt(i,e,n)),o=ta(Rt(t,n,i)),a=ta(Rt(t,n,e));return!!(s!==r&&o!==a||s===0&&ea(i,t,e)||r===0&&ea(i,n,e)||o===0&&ea(t,i,n)||a===0&&ea(t,e,n))}function ea(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ta(i){return i>0?1:i<0?-1:0}function vm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ef(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function kr(i,e){return Rt(i.prev,i,i.next)<0?Rt(i,e,i.next)>=0&&Rt(i,i.prev,e)>=0:Rt(i,e,i.prev)<0||Rt(i,i.next,e)<0}function _m(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Cf(i,e){let t=Cc(i.i,i.x,i.y),n=Cc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Eu(i,e,t,n){let s=Cc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ym(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Rc=class{static triangulate(e,t,n=2){return sm(e,t,n)}},Is=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Cu(e),Ru(n,e);let o=e.length;t.forEach(Cu);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Ru(n,t[c]);let a=Rc.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Cu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ru(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var is=class i extends ya{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Gn=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,u=t/c,d=[],p=[],y=[],m=[];for(let g=0;g<h;g++){let v=g*u-o;for(let S=0;S<l;S++){let _=S*f-r;p.push(_,-v,0),y.push(0,0,1),m.push(S/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){let S=v+l*g,_=v+l*(g+1),T=v+1+l*(g+1),w=v+1+l*g;d.push(S,_,w),d.push(_,T,w)}this.setIndex(d),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(y,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Gr=class i extends Mt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=e,u=(t-e)/s,d=new H,p=new Fe;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}f+=u}for(let y=0;y<s;y++){let m=y*(n+1);for(let g=0;g<n;g++){let v=g+m,S=v,_=v+n+1,T=v+n+2,w=v+1;a.push(S,_,w),a.push(_,T,w)}}this.setIndex(a),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Hr=class i extends Mt{constructor(e=new Vs([new Fe(0,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new je(s,3)),this.setAttribute("normal",new je(r,3)),this.setAttribute("uv",new je(o,2));function l(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,p=u.holes;Is.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];Is.isClockWise(v)===!0&&(p[m]=v.reverse())}let y=Is.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];d=d.concat(v)}for(let m=0,g=d.length;m<g;m++){let v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=y.length;m<g;m++){let v=y[m],S=v[0]+f,_=v[1]+f,T=v[2]+f;n.push(S,_,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Mm(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Mm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Wr=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new H,u=new H,d=[],p=[],y=[],m=[];for(let g=0;g<=n;g++){let v=[],S=g/n,_=o+S*a,T=e*Math.cos(_),w=Math.sqrt(e*e-T*T),x=0;g===0&&o===0?x=.5/t:g===n&&c===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let I=b/t,C=s+I*r;f.x=-w*Math.cos(C),f.y=T,f.z=w*Math.sin(C),p.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),m.push(I+x,1-S),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let S=h[g][v+1],_=h[g][v],T=h[g+1][v],w=h[g+1][v+1];(g!==0||o>0)&&d.push(S,_,w),(g!==n-1||c<Math.PI)&&d.push(_,T,w)}this.setIndex(d),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(y,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xr=class i extends Mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],f=[],u=new H,d=new H,p=new H;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,v=(s+1)*(y-1)+m-1,S=(s+1)*(y-1)+m,_=(s+1)*y+m;c.push(g,v,_),c.push(v,S,_)}this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Pu(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Pu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=ls(i[t]);for(let s in n)e[s]=n[s]}return e}function Pu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function oh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var El={clone:ls,merge:tn},bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=Sm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(s.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Aa=class extends ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zt=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var qr=class extends xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ga,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ea=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ca=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Es(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function na(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Li=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ra=class extends Li{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tc:r=e,a=2*t-n;break;case Ac:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tc:o=e,c=2*n-t;break;case Ac:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),y=p*p,m=y*p,g=-u*m+2*u*y-u*p,v=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*p+1,S=(-1-d)*m+(1.5+d)*y+.5*p,_=d*m-d*y;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+v*o[l+T]+S*o[c+T]+_*o[f+T];return r}},Pa=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Ia=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},La=class extends Li{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(s-t),y=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*y+o[c+m]*p;return r}let u=a*2,d=e-1;for(let p=0;p!==a;++p){let y=o[l+p],m=o[c+p],g=d*u+p*2,v=f[g],S=f[g+1],_=e*u+p*2,T=h[_],w=h[_+1],x=Am(n,t,v,T,s);r[p]=Rf(x,y,S,w,m)}return r}};function Rf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Tm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Am(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Rf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Tm(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Es(t,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Es(e.times,Array),values:Es(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),na(e.settings)&&(n.settings={inTangents:Es(e.settings.inTangents,Array),outTangents:Es(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new La(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Mr:t=this.InterpolantFactoryMethodDiscrete;break;case ga:t=this.InterpolantFactoryMethodLinear;break;case oa:t=this.InterpolantFactoryMethodSmooth;break;case bc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return oa;case this.InterpolantFactoryMethodBezier:return bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;na(this.settings)&&(Iu(this.settings.inTangents,e),Iu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;na(this.settings)&&(Lu(this.settings.inTangents,e),Lu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Qe("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Qe("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&pp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let y=t[f+p];if(y!==t[u+p]||y!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Iu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Lu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=ga;var Di=class extends yn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Mr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Da.prototype.ValueTypeName="color";var Ua=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="number";var Na=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)dn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Yr=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends yn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Mr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Fa.prototype.ValueTypeName="vector";var Oa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pf=new Oa,Ba=class{constructor(e){this.manager=e!==void 0?e:Pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Jr=class extends Zr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Mc=new et,Du=new H,Uu=new H,za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=$t,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ti,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Du.setFromMatrixPosition(e.matrixWorld),t.position.copy(Du),Uu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Mc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Mc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ds||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ia=new H,sa=new dn,Zn=new H,Kr=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ia,sa,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,Zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ia,sa,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,Zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ci=new H,Nu=new Fe,Fu=new Fe,qt=class extends Kr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,Nu,Fu),t.subVectors(Fu,Nu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var jr=class extends Kr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pc=class extends za{constructor(){super(new jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qr=class extends Zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Pc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Cs=-90,Rs=1,Ni=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(Cs,Rs,e,t);s.layers=this.layers,this.add(s);let r=new qt(Cs,Rs,e,t);r.layers=this.layers,this.add(r);let o=new qt(Cs,Rs,e,t);o.layers=this.layers,this.add(o);let a=new qt(Cs,Rs,e,t);a.layers=this.layers,this.add(a);let c=new qt(Cs,Rs,e,t);c.layers=this.layers,this.add(c);let l=new qt(Cs,Rs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ka=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ah="\\[\\]\\.:\\/",Em=new RegExp("["+ah+"]","g"),lh="[^"+ah+"]",Cm="[^"+ah.replace("\\.","")+"]",Rm=/((?:WC+[\/:])*)/.source.replace("WC",lh),Pm=/(WCOD+)?/.source.replace("WCOD",Cm),Im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),Lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),Dm=new RegExp("^"+Rm+Pm+Im+Lm+"$"),Um=["material","materials","bones","map"],ra=["__proto__","constructor","prototype"],Ic=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Em,"")}static parseTrackName(e){let t=Dm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Um.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(ra.includes(n)||ra.includes(t.objectIndex)||ra.includes(s)||ra.includes(r)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Ic;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F_=new Float32Array(1);var gt=class i{constructor(e){this.value=e}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}};var ph=class ph{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ph.prototype.isMatrix2=!0;var Lc=ph;function ch(i,e,t,n){let s=Nm(n);switch(t){case Kc:return i*e;case Mi:return i*e/s.components*s.byteLength;case Ya:return i*e/s.components*s.byteLength;case Bi:return i*e*2/s.components*s.byteLength;case Za:return i*e*2/s.components*s.byteLength;case jc:return i*e*3/s.components*s.byteLength;case En:return i*e*4/s.components*s.byteLength;case Ja:return i*e*4/s.components*s.byteLength;case io:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ro:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:case $a:return Math.max(i,16)*Math.max(e,8)/4;case Ka:case Qa:return Math.max(i,8)*Math.max(e,8)/2;case el:case tl:case il:case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nl:case ao:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yl:case Ml:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bl:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case lo:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nm(i){switch(i){case $t:case qc:return{byteLength:1,components:1};case Xs:case Yc:case Mn:return{byteLength:2,components:1};case Xa:case qa:return{byteLength:2,components:4};case Hn:case Wa:case en:return{byteLength:4,components:1};case Zc:case Jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gm(i){let e=new WeakMap;function t(c,l){let h=c.array,f=c.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,f),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let f=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let y=u[d],m=u[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,y=u.length;p<y;p++){let m=u[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var Hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wm=`#ifdef USE_ALPHAHASH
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
#endif`,Xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jm=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n0=`#ifdef USE_IRIDESCENCE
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
#endif`,i0=`#ifdef USE_BUMPMAP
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,c0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,f0=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,d0=`vec3 transformedNormal = objectNormal;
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
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v0="gl_FragColor = linearToOutputTexel( gl_FragColor );",_0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,T0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,P0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,U0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,N0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,k0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,V0=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,H0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,X0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ng=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`#ifdef USE_MORPHTARGETS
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
#endif`,rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ug=`#ifdef USE_NORMALMAP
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
#endif`,fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Eg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fg=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Og=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hg=`uniform sampler2D t2D;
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`#include <common>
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
}`,Jg=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Kg=`#define DISTANCE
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
}`,jg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e1=`uniform float scale;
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
}`,t1=`uniform vec3 diffuse;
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
}`,n1=`#include <common>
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#define LAMBERT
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
}`,r1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,o1=`#define MATCAP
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
}`,a1=`#define MATCAP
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
}`,l1=`#define NORMAL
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
}`,c1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,h1=`#define PHONG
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
}`,u1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,f1=`#define STANDARD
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
}`,d1=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,p1=`#define TOON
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
}`,m1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,g1=`uniform float size;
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
}`,x1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,_1=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,y1=`uniform float rotation;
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
}`,M1=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Hm,alphahash_pars_fragment:Wm,alphamap_fragment:Xm,alphamap_pars_fragment:qm,alphatest_fragment:Ym,alphatest_pars_fragment:Zm,aomap_fragment:Jm,aomap_pars_fragment:Km,batching_pars_vertex:jm,batching_vertex:Qm,begin_vertex:$m,beginnormal_vertex:e0,bsdfs:t0,iridescence_fragment:n0,bumpmap_pars_fragment:i0,clipping_planes_fragment:s0,clipping_planes_pars_fragment:r0,clipping_planes_pars_vertex:o0,clipping_planes_vertex:a0,color_fragment:l0,color_pars_fragment:c0,color_pars_vertex:h0,color_vertex:u0,common:f0,defaultnormal_vertex:d0,displacementmap_pars_vertex:p0,displacementmap_vertex:m0,emissivemap_fragment:g0,emissivemap_pars_fragment:x0,colorspace_fragment:v0,colorspace_pars_fragment:_0,envmap_fragment:y0,envmap_common_pars_fragment:M0,envmap_pars_fragment:S0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:U0,envmap_vertex:w0,fog_vertex:T0,fog_pars_vertex:A0,fog_fragment:E0,fog_pars_fragment:C0,gradientmap_pars_fragment:R0,lightmap_pars_fragment:P0,lights_lambert_fragment:I0,lights_lambert_pars_fragment:L0,lights_pars_begin:D0,lights_toon_fragment:N0,lights_toon_pars_fragment:F0,lights_phong_fragment:O0,lights_phong_pars_fragment:B0,lights_physical_fragment:z0,lights_physical_pars_fragment:k0,lights_fragment_begin:V0,lights_fragment_maps:G0,lights_fragment_end:H0,lightprobes_pars_fragment:W0,logdepthbuf_fragment:X0,logdepthbuf_pars_fragment:q0,logdepthbuf_pars_vertex:Y0,logdepthbuf_vertex:Z0,map_fragment:J0,map_pars_fragment:K0,map_particle_fragment:j0,map_particle_pars_fragment:Q0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:eg,morphinstance_vertex:tg,morphcolor_vertex:ng,morphnormal_vertex:ig,morphtarget_pars_vertex:sg,morphtarget_vertex:rg,normal_fragment_begin:og,normal_fragment_maps:ag,normal_pars_fragment:lg,normal_pars_vertex:cg,normal_vertex:hg,normalmap_pars_fragment:ug,clearcoat_normal_fragment_begin:fg,clearcoat_normal_fragment_maps:dg,clearcoat_pars_fragment:pg,iridescence_pars_fragment:mg,opaque_fragment:gg,packing:xg,premultiplied_alpha_fragment:vg,project_vertex:_g,dithering_fragment:yg,dithering_pars_fragment:Mg,roughnessmap_fragment:Sg,roughnessmap_pars_fragment:bg,shadowmap_pars_fragment:wg,shadowmap_pars_vertex:Tg,shadowmap_vertex:Ag,shadowmask_pars_fragment:Eg,skinbase_vertex:Cg,skinning_pars_vertex:Rg,skinning_vertex:Pg,skinnormal_vertex:Ig,specularmap_fragment:Lg,specularmap_pars_fragment:Dg,tonemapping_fragment:Ug,tonemapping_pars_fragment:Ng,transmission_fragment:Fg,transmission_pars_fragment:Og,uv_pars_fragment:Bg,uv_pars_vertex:zg,uv_vertex:kg,worldpos_vertex:Vg,background_vert:Gg,background_frag:Hg,backgroundCube_vert:Wg,backgroundCube_frag:Xg,cube_vert:qg,cube_frag:Yg,depth_vert:Zg,depth_frag:Jg,distance_vert:Kg,distance_frag:jg,equirect_vert:Qg,equirect_frag:$g,linedashed_vert:e1,linedashed_frag:t1,meshbasic_vert:n1,meshbasic_frag:i1,meshlambert_vert:s1,meshlambert_frag:r1,meshmatcap_vert:o1,meshmatcap_frag:a1,meshnormal_vert:l1,meshnormal_frag:c1,meshphong_vert:h1,meshphong_frag:u1,meshphysical_vert:f1,meshphysical_frag:d1,meshtoon_vert:p1,meshtoon_frag:m1,points_vert:g1,points_frag:x1,shadow_vert:v1,shadow_frag:_1,sprite_vert:y1,sprite_frag:M1},cs=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ir(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ni(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:rs});r.uniforms.tEquirect.value=t;let o=new vt(s,r),a=t.minFilter;return t.minFilter===Dt&&(t.minFilter=ut),new Ni(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Pl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ni(1,10,null),this._boxMesh=new vt(new ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===yi||e.mapping===Oi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=If(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Il(i,e,t){return new cs(i,{minFilter:Dt,generateMipmaps:e,type:Mn,colorSpace:Sr,depthBuffer:t})}function Ys(i,e,t){return new ln({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Zt,blending:rs,depthTest:!1,depthWrite:!1})}function If(i){return Ys(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Lf(i){return Ys(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var S1=256,Df=256,b1=512,xh=class{constructor(e){this._cubeMapGenerator=new Pl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ho(6/r),16),S1),a=Math.min(2*o,Df),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Il(o,!1,!1),n.texture.minFilter=ut);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=w1());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===yi||e.mapping===Oi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ho(s),Df),b1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Il(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function w1(){return Ys("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var De={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},oi={basic:{uniforms:tn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:tn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:tn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:tn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:tn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Be(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:tn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:tn([De.points,De.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:tn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:tn([De.common,De.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:tn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:tn([De.sprite,De.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:tn([De.common,De.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:tn([De.lights,De.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};oi.physical={uniforms:tn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Cl={r:0,b:0,g:0},T1=new et,$f=new tt;$f.set(-1,0,0,0,1,0,0,0,1);function A1(i,e,t,n,s,r){let o=new Be(0),a=s===!0?0:1,c,l,h=null,f=0,u=null,d=new WeakMap,p=null;function y(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let x=w.mapping;(x===yi||x===Oi||x===to||x===no)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(T):w=e.get(w)}return w}function m(T){let w=T.background,x=d.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(T,x));let b=T.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==b){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new xh(i)),x.renderTarget=p.fromTexture(w,b,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(T){let w=!1,x=y(T);x===null?S(o,a):x&&x.isColor&&(S(x,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,w){let x=y(w);x&&x.isCubeTexture?(l===void 0&&(l=new vt(new ni(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:ls(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(T1.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply($f),l.material.toneMapped=lt.getTransfer(x.colorSpace)!==xt,(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new vt(new Gn(2,2),new ln({name:"BackgroundMaterial",uniforms:ls(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=lt.getTransfer(x.colorSpace)!==xt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function S(T,w){T.getRGB(Cl,oh(i)),t.buffers.color.setClear(Cl.r,Cl.g,Cl.b,w,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,w=1){o.set(T),a=w,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,S(o,a)},render:g,addToRenderList:v,dispose:_}}function E1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(L,N,D,z,J){let ae=!1,V=f(L,z,D,N);r!==V&&(r=V,l(r.object)),ae=d(L,z,D,J),ae&&p(L,z,D,J),J!==null&&e.update(J,i.ELEMENT_ARRAY_BUFFER),(ae||o)&&(o=!1,_(L,N,D,z),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function f(L,N,D,z){let J=z.wireframe===!0,ae=n[N.id];ae===void 0&&(ae={},n[N.id]=ae);let V=L.isInstancedMesh===!0?L.id:0,te=ae[V];te===void 0&&(te={},ae[V]=te);let K=te[D.id];K===void 0&&(K={},te[D.id]=K);let oe=K[J];return oe===void 0&&(oe=u(c()),K[J]=oe),oe}function u(L){let N=[],D=[],z=[];for(let J=0;J<t;J++)N[J]=0,D[J]=0,z[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:z,object:L,attributes:{},index:null}}function d(L,N,D,z){let J=r.attributes,ae=N.attributes,V=0,te=D.getAttributes();for(let K in te)if(te[K].location>=0){let de=J[K],pe=ae[K];if(pe===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(pe=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(pe=L.instanceColor)),de===void 0||de.attribute!==pe||pe&&de.data!==pe.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function p(L,N,D,z){let J={},ae=N.attributes,V=0,te=D.getAttributes();for(let K in te)if(te[K].location>=0){let de=ae[K];de===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(de=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(de=L.instanceColor));let pe={};pe.attribute=de,de&&de.data&&(pe.data=de.data),J[K]=pe,V++}r.attributes=J,r.attributesNum=V,r.index=z}function y(){let L=r.newAttributes;for(let N=0,D=L.length;N<D;N++)L[N]=0}function m(L){g(L,0)}function g(L,N){let D=r.newAttributes,z=r.enabledAttributes,J=r.attributeDivisors;D[L]=1,z[L]===0&&(i.enableVertexAttribArray(L),z[L]=1),J[L]!==N&&(i.vertexAttribDivisor(L,N),J[L]=N)}function v(){let L=r.newAttributes,N=r.enabledAttributes;for(let D=0,z=N.length;D<z;D++)N[D]!==L[D]&&(i.disableVertexAttribArray(D),N[D]=0)}function S(L,N,D,z,J,ae,V){V===!0?i.vertexAttribIPointer(L,N,D,J,ae):i.vertexAttribPointer(L,N,D,z,J,ae)}function _(L,N,D,z){y();let J=z.attributes,ae=D.getAttributes(),V=N.defaultAttributeValues;for(let te in ae){let K=ae[te];if(K.location>=0){let oe=J[te];if(oe===void 0&&(te==="instanceMatrix"&&L.instanceMatrix&&(oe=L.instanceMatrix),te==="instanceColor"&&L.instanceColor&&(oe=L.instanceColor)),oe!==void 0){let de=oe.normalized,pe=oe.itemSize,Ae=e.get(oe);if(Ae===void 0)continue;let j=Ae.buffer,le=Ae.type,be=Ae.bytesPerElement,se=le===i.INT||le===i.UNSIGNED_INT||oe.gpuType===Wa;if(oe.isInterleavedBufferAttribute){let ce=oe.data,Ce=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Ge=oe.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Ue=0;Ue<K.locationSize;Ue++)g(K.location+Ue,ce.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ue=0;Ue<K.locationSize;Ue++)m(K.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ue=0;Ue<K.locationSize;Ue++)S(K.location+Ue,pe/K.locationSize,le,de,Ce*be,(Ge+pe/K.locationSize*Ue)*be,se)}else{if(oe.isInstancedBufferAttribute){for(let ce=0;ce<K.locationSize;ce++)g(K.location+ce,oe.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ce=0;ce<K.locationSize;ce++)m(K.location+ce);i.bindBuffer(i.ARRAY_BUFFER,j);for(let ce=0;ce<K.locationSize;ce++)S(K.location+ce,pe/K.locationSize,le,de,pe*be,pe/K.locationSize*ce*be,se)}}else if(V!==void 0){let de=V[te];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(K.location,de);break;case 3:i.vertexAttrib3fv(K.location,de);break;case 4:i.vertexAttrib4fv(K.location,de);break;default:i.vertexAttrib1fv(K.location,de)}}}}v()}function T(){I();for(let L in n){let N=n[L];for(let D in N){let z=N[D];for(let J in z){let ae=z[J];for(let V in ae)h(ae[V].object),delete ae[V];delete z[J]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let N=n[L.id];for(let D in N){let z=N[D];for(let J in z){let ae=z[J];for(let V in ae)h(ae[V].object),delete ae[V];delete z[J]}}delete n[L.id]}function x(L){for(let N in n){let D=n[N];for(let z in D){let J=D[z];if(J[L.id]===void 0)continue;let ae=J[L.id];for(let V in ae)h(ae[V].object),delete ae[V];delete J[L.id]}}}function b(L){for(let N in n){let D=n[N],z=L.isInstancedMesh===!0?L.id:0,J=D[z];if(J!==void 0){for(let ae in J){let V=J[ae];for(let te in V)h(V[te].object),delete V[te];delete J[ae]}delete D[z],Object.keys(D).length===0&&delete n[N]}}}function I(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function C1(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function R1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==En&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==$t&&x!==en&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:_,maxSamples:T,samples:w}}function P1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Bn,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,S=v*4,_=g.clippingState||null;c.value=_,_=h(p,u,S,d);for(let T=0;T!==S;++T)_[T]=t[T];g.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=c.value,p!==!0||m===null){let g=d+y*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,_=d;S!==y;++S,_+=4)o.copy(f[S]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Uf=256,I1=3,L1=20,ed=256,td=16,D1=3,U1=new H,N1=new Be,Ll=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=U1}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(N1));let m=new Ni(n,s,h);return m.position.copy(a),m.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Uf,ho(e))}_fromTexture(e,t){e.mapping===yi||e.mapping===Oi?this._setSize(e.image.length===0?Uf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Il(e,!1,!1),n=Math.log2(e)-I1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Il(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=F1(),this._integrationMaterial=O1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/td);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-D1)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(ed*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=B1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function F1(){return Ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ed}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function O1(){return Ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:td}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function B1(){return Ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${L1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function z1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===to||d===no)if(e.has(u)){let p=e.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let y=new cs(p.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",l),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===to||d===no,y=d===yi||d===Oi;if(p||y){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Ll(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||y&&v&&c(v)?(n===null&&(n=new Ll(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===to?u.mapping=yi:d===no&&(u.mapping=Oi),u}function c(u){let d=0,p=6;for(let y=0;y<p;y++)u[y]!==void 0&&d++;return d===p}function l(u){let d=u.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function k1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Kn("WebGLRenderer: "+n+" extension not supported."),s}}}function V1(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function f(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,S=m.count>=65535?Bs:$n,_=new S(Math.ceil(v/3)*6,1),T=_.array;if(y!==null){let x=y.array;g=y.version;for(let b=0,I=0;b<v;b+=3){let C=x[b+0],L=x[b+1],N=x[b+2];T[I++]=C,T[I++]=L,T[I++]=L,T[I++]=N,T[I++]=N,T[I++]=C}}else{g=m.version;for(let x=0,b=0;x<v;x+=3){let I=x+0,C=x+1,L=x+2;T[b++]=I,T[b++]=C,T[b++]=C,T[b++]=L,T[b++]=L,T[b++]=I}}_.version=g;let w=r.get(p);w&&e.remove(w),r.set(p,_)}function u(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function G1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function l(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let y=0;for(let m=0;m<d;m++)y+=u[m];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function H1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function W1(i,e,t){let n=new WeakMap,s=new ft;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),y===!0&&(S=3);let _=a.attributes.position.count*S,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*T*4*f),x=new Tr(w,_,T,f);x.type=en,x.needsUpdate=!0;let b=S*4;for(let C=0;C<f;C++){let L=m[C],N=g[C],D=v[C],z=_*T*4*C;for(let J=0;J<L.count;J++){let ae=J*b;d===!0&&(s.fromBufferAttribute(L,J),w[z+ae+0]=s.x,w[z+ae+1]=s.y,w[z+ae+2]=s.z,w[z+ae+3]=0),p===!0&&(s.fromBufferAttribute(N,J),w[z+ae+4]=s.x,w[z+ae+5]=s.y,w[z+ae+6]=s.z,w[z+ae+7]=0),y===!0&&(s.fromBufferAttribute(D,J),w[z+ae+8]=s.x,w[z+ae+9]=s.y,w[z+ae+10]=s.z,w[z+ae+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Fe(_,T)},n.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function X1(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var q1={[Bc]:"LINEAR_TONE_MAPPING",[zc]:"REINHARD_TONE_MAPPING",[kc]:"CINEON_TONE_MAPPING",[eo]:"ACES_FILMIC_TONE_MAPPING",[Gc]:"AGX_TONE_MAPPING",[Hc]:"NEUTRAL_TONE_MAPPING",[Vc]:"CUSTOM_TONE_MAPPING"};function Y1(i,e,t,n,s,r){let o=new an(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Mt;h.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new je([0,2,0,0,2,0],2));let f=new Aa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new vt(h,f),d=new jr(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,v=null,S=[],_=!1,T=performance.now();this.setSize=function(w,x){o.setSize(w,x),a!==null&&a.setSize(w,x),c!==null&&c.setSize(w,x);for(let b=0;b<S.length;b++){let I=S[b];I.setSize&&I.setSize(w,x)}},this.setEffects=function(w){S=w,_=S.length>0&&S[0].isRenderPass===!0;let x=o.width,b=o.height;S.length>0&&a===null&&(a=new an(x,b,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),c=new an(x,b,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&S.some(C=>C.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&l===null&&(l=new _i(x,b),r===!0&&(l.format=si,l.type=as)),o.dispose(),o.depthTexture=I?l:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let C=0;C<S.length;C++){let L=S[C];L.setSize&&L.setSize(x,b),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(w,x){if(m||w.toneMapping===ii&&S.length===0)return!1;if(v=x,x!==null){let b=x.width,I=x.height;(o.width!==b||o.height!==I)&&this.setSize(b,I)}return _===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=ii,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),b=(x-T)/1e3;T=x;let I=o,C=a;for(let L=0;L<S.length;L++){let N=S[L];N.enabled!==!1&&(N.render(w,C,I,b),N.needsSwap!==!1&&(I=C,C=C===a?c:a))}if(p!==w.outputColorSpace||y!==w.toneMapping){p=w.outputColorSpace,y=w.toneMapping,f.defines={},lt.getTransfer(p)===xt&&(f.defines.SRGB_TRANSFER="");let L=q1[y];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(v),w.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var nd=new on,id=new _i(1,1),sd=new Lr(1),rd=new Tr,od=new Ri,ad=new Ir,Nf=[],Ff=[],Of=new Float32Array(16),Bf=new Float32Array(9),zf=new Float32Array(4);function Zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Nf[s];if(r===void 0&&(r=new Float32Array(s),Nf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ul(i,e){let t=Ff[e];t===void 0&&(t=new Int32Array(e),Ff[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Z1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function J1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function K1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function j1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function Q1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;zf.set(n),i.uniformMatrix2fv(this.addr,!1,zf),Vt(t,n)}}function $1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;Bf.set(n),i.uniformMatrix3fv(this.addr,!1,Bf),Vt(t,n)}}function ex(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;Of.set(n),i.uniformMatrix4fv(this.addr,!1,Of),Vt(t,n)}}function tx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function Nl(i){return i.version===0&&(i.compareFunction=eh,i.needsUpdate=!0),i}function cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nl(id):r=nd,t.setTexture2D(e||r,s)}function hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||od,s)}function ux(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nl(sd):r=ad,t.setTextureCube(e||r,s)}function fx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||rd,s)}function dx(i){switch(i){case 5126:return Z1;case 35664:return J1;case 35665:return K1;case 35666:return j1;case 35674:return Q1;case 35675:return $1;case 35676:return ex;case 5124:case 35670:return tx;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ox;case 36295:return ax;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return fx}}function px(i,e){i.uniform1fv(this.addr,e)}function mx(i,e){let t=Zs(e,this.size,2);i.uniform2fv(this.addr,t)}function gx(i,e){let t=Zs(e,this.size,3);i.uniform3fv(this.addr,t)}function xx(i,e){let t=Zs(e,this.size,4);i.uniform4fv(this.addr,t)}function vx(i,e){let t=Zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _x(i,e){let t=Zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yx(i,e){let t=Zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Mx(i,e){i.uniform1iv(this.addr,e)}function Sx(i,e){i.uniform2iv(this.addr,e)}function bx(i,e){i.uniform3iv(this.addr,e)}function wx(i,e){i.uniform4iv(this.addr,e)}function Tx(i,e){i.uniform1uiv(this.addr,e)}function Ax(i,e){i.uniform2uiv(this.addr,e)}function Ex(i,e){i.uniform3uiv(this.addr,e)}function Cx(i,e){i.uniform4uiv(this.addr,e)}function Rx(i,e,t){let n=this.cache,s=e.length,r=Ul(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Nl(id):o=nd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Px(i,e,t){let n=this.cache,s=e.length,r=Ul(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||od,r[o])}function Ix(i,e,t){let n=this.cache,s=e.length,r=Ul(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Nl(sd):o=ad;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Lx(i,e,t){let n=this.cache,s=e.length,r=Ul(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||rd,r[o])}function Dx(i){switch(i){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return xx;case 35674:return vx;case 35675:return _x;case 35676:return yx;case 5124:case 35670:return Mx;case 35667:case 35671:return Sx;case 35668:case 35672:return bx;case 35669:case 35673:return wx;case 5125:return Tx;case 36294:return Ax;case 36295:return Ex;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Lx}}var vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dx(t.type)}},_h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dx(t.type)}},yh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},mh=/(\w+)(\])?(\[|\.)?/g;function kf(i,e){i.seq.push(e),i.map[e.id]=e}function Ux(i,e,t){let n=i.name,s=n.length;for(mh.lastIndex=0;;){let r=mh.exec(n),o=mh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){kf(t,l===void 0?new vh(a,i,e):new _h(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new yh(a),kf(t,f)),t=f}}}var qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Ux(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Vf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Nx=37297,Fx=0;function Ox(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Gf=new tt;function Bx(i){lt._getMatrix(Gf,lt.workingColorSpace,i);let e=`mat3( ${Gf.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case br:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ox(i.getShaderSource(e),a)}else return r}function zx(i,e){let t=Bx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kx={[Bc]:"Linear",[zc]:"Reinhard",[kc]:"Cineon",[eo]:"ACESFilmic",[Gc]:"AgX",[Hc]:"Neutral",[Vc]:"Custom"};function Vx(i,e){let t=kx[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rl=new H;function Gx(){lt.getLuminanceCoefficients(Rl);let i=Rl.x.toFixed(4),e=Rl.y.toFixed(4),t=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function Wx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Xx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function fo(i){return i!==""}function Wf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(i){return i.replace(qx,Yx)}function Yx(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mh(t)}var Zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qf(i){return i.replace(Zx,Jx)}function Jx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Kx={[ss]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};function jx(i){return Kx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qx={[Oi]:"ENVMAP_MODE_REFRACTION"};function $x(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Qx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ev={[Ga]:"ENVMAP_BLENDING_MULTIPLY",[rf]:"ENVMAP_BLENDING_MIX",[of]:"ENVMAP_BLENDING_ADD"};function tv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ev[i.combine]||"ENVMAP_BLENDING_NONE"}function nv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=jx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$x(t),f=tv(t),u=Hx(t),d=Wx(r),p=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(fo).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(fo).join(`
`),m.length>0&&(m+=`
`)):(y=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),m=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?it.tonemapping_pars_fragment:"",t.toneMapping!==ii?Vx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,zx("linearToOutputTexel",t.outputColorSpace),Gx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fo).join(`
`)),o=Mh(o),o=Wf(o,t),o=Xf(o,t),a=Mh(a),a=Wf(a,t),a=Xf(a,t),o=qf(o),a=qf(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+y+o,S=g+m+a,_=Vf(s,s.VERTEX_SHADER,v),T=Vf(s,s.FRAGMENT_SHADER,S);s.attachShader(p,_),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(_)||"",D=s.getShaderInfoLog(T)||"",z=L.trim(),J=N.trim(),ae=D.trim(),V=!0,te=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,T);else{let K=Hf(s,_,"vertex"),oe=Hf(s,T,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+K+`
`+oe)}else z!==""?Ke("WebGLProgram: Program Info Log:",z):(J===""||ae==="")&&(te=!1);te&&(C.diagnostics={runnable:V,programLog:z,vertexShader:{log:J,prefix:y},fragmentShader:{log:ae,prefix:m}})}s.deleteShader(_),s.deleteShader(T),x=new qs(s,p),b=Xx(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,Nx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=T,this}var iv=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bh(e),t.set(e,n)),n}},bh=class{constructor(e){this.id=iv++,this.code=e,this.usedTimes=0}};function sv(i){return i===Bi||i===ao||i===lo}function rv(i,e,t,n,s,r){let o=new Ar,a=new Sh,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,b,I,C,L,N){let D=C.fog,z=L.geometry,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,ae=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||J,ae),te=u[x.type],K=n.precision;x.precision!==null&&(K=n.getMaxPrecision(x.precision),K!==x.precision&&Ke("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));let oe=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,de=oe!==void 0?oe.length:0,pe=0;z.morphAttributes.position!==void 0&&(pe=1),z.morphAttributes.normal!==void 0&&(pe=2),z.morphAttributes.color!==void 0&&(pe=3);let Ae,j,le,be;if(te){let Le=oi[te];Ae=Le.vertexShader,j=Le.fragmentShader}else{Ae=x.vertexShader,j=x.fragmentShader;let Le=a.getVertexShaderStage(x),nt=a.getFragmentShaderStage(x);a.update(x,Le,nt),le=Le.id,be=nt.id}let se=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),Ce=L.isInstancedMesh===!0,Ge=L.isBatchedMesh===!0,Ue=!!x.map,We=!!x.matcap,Xe=!!V,qe=Xe&&V.isPMREMTexture===!0,pt=!!x.aoMap,rt=!!x.lightMap,yt=!!x.bumpMap&&x.wireframe===!1,k=!!x.normalMap,_e=!!x.displacementMap,ve=!!x.emissiveMap,Re=!!x.metalnessMap,G=!!x.roughnessMap,Z=x.anisotropy>0,R=x.clearcoat>0,ue=x.diffuseRoughness>0,W=x.dispersion>0,q=x.retroreflectivity>0,U=x.iridescence>0,ee=x.sheen>0,re=x.transmission>0,ie=Z&&!!x.anisotropyMap,A=R&&!!x.clearcoatMap,M=R&&!!x.clearcoatNormalMap,P=R&&!!x.clearcoatRoughnessMap,B=ue&&!!x.diffuseRoughnessMap,O=U&&!!x.iridescenceMap,X=U&&!!x.iridescenceThicknessMap,$=ee&&!!x.sheenColorMap,Q=ee&&!!x.sheenRoughnessMap,ne=!!x.specularMap,xe=!!x.specularColorMap,Te=!!x.specularIntensityMap,F=re&&!!x.transmissionMap,me=re&&!!x.thicknessMap,Se=!!x.gradientMap,we=!!x.alphaMap,Me=x.alphaTest>0,Ee=!!x.alphaHash,Ve=!!x.extensions,ye=ii;x.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(ye=i.toneMapping);let Je=qe?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Oe={shaderID:te,shaderType:x.type,shaderName:x.name,vertexShader:Ae,fragmentShader:j,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:Ge,batchingColor:Ge&&L._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&L.instanceColor!==null,instancingMorph:Ce&&L.morphTexture!==null,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ue,matcap:We,envMap:Xe,envMapMode:Xe&&V.mapping,envMapPMREM:qe,envMapMaxLod:qe?Je.length-1:null,envMapSize:qe?Je[0].width:null,aoMap:pt,lightMap:rt,bumpMap:yt,normalMap:k,displacementMap:_e,emissiveMap:ve,normalMapObjectSpace:k&&x.normalMapType===hf,normalMapTangentSpace:k&&x.normalMapType===co,packedNormalMap:k&&x.normalMapType===co&&sv(x.normalMap.format),metalnessMap:Re,roughnessMap:G,anisotropy:Z,anisotropyMap:ie,clearcoat:R,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:P,diffuseRoughness:ue,diffuseRoughnessMap:B,dispersion:W,retroreflection:q,iridescence:U,iridescenceMap:O,iridescenceThicknessMap:X,sheen:ee,sheenColorMap:$,sheenRoughnessMap:Q,specularMap:ne,specularColorMap:xe,specularIntensityMap:Te,transmission:re,transmissionMap:F,thicknessMap:me,gradientMap:Se,opaque:x.transparent===!1&&x.blending===Ws&&x.alphaToCoverage===!1,alphaMap:we,alphaTest:Me,alphaHash:Ee,combine:x.combine,mapUv:Ue&&d(x.map.channel),aoMapUv:pt&&d(x.aoMap.channel),lightMapUv:rt&&d(x.lightMap.channel),bumpMapUv:yt&&d(x.bumpMap.channel),normalMapUv:k&&d(x.normalMap.channel),displacementMapUv:_e&&d(x.displacementMap.channel),emissiveMapUv:ve&&d(x.emissiveMap.channel),metalnessMapUv:Re&&d(x.metalnessMap.channel),roughnessMapUv:G&&d(x.roughnessMap.channel),anisotropyMapUv:ie&&d(x.anisotropyMap.channel),clearcoatMapUv:A&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:B&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:O&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:X&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:$&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(x.sheenRoughnessMap.channel),specularMapUv:ne&&d(x.specularMap.channel),specularColorMapUv:xe&&d(x.specularColorMap.channel),specularIntensityMapUv:Te&&d(x.specularIntensityMap.channel),transmissionMapUv:F&&d(x.transmissionMap.channel),thicknessMapUv:me&&d(x.thicknessMap.channel),alphaMapUv:we&&d(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(k||Z),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(Ue||we),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&k===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ce,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:pe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:Ue&&x.map.isVideoTexture===!0&&lt.getTransfer(x.map.colorSpace)===xt,decodeVideoTextureEmissive:ve&&x.emissiveMap.isVideoTexture===!0&&lt.getTransfer(x.emissiveMap.colorSpace)===xt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pn,flipSided:x.side===Zt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ve&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&x.extensions.multiDraw===!0||Ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function y(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let b=u[x.type],I;if(b){let C=oi[b];I=El.clone(C.uniforms)}else I=x.uniforms;return I}function S(x,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new nv(i,b,x,s),l.push(I),h.set(b,I)),I}function _(x){if(--x.usedTimes===0){let b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:S,releaseProgram:_,releaseShaderCache:T,programs:l,dispose:w}}function ov(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function av(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Zf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,y,m,g){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:g},i[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=o(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=m,v.group=g),e++,v}function c(u,d,p,y,m,g,v){v.reversedDepth===!0&&(m=-m);let S=a(u,d,p,y,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function l(u,d,p,y,m,g){let v=a(u,d,p,y,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||av),n.length>1&&n.sort(d||Zf),s.length>1&&s.sort(d||Zf)}function f(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function lv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Jf,i.set(n,[o])):s>=r.length?(o=new Jf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function cv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Be};break;case"SpotLight":t={position:new H,direction:new H,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function hv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var uv=0;function fv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dv(i){let e=new cv,t=hv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new et,o=new et;function a(l){let h=0,f=0,u=0,d=0,p=0,y=0,m=0,g=0,v=0,S=0,_=0,T=0,w=0,x=0,b=0,I=0;l.sort(fv);for(let L=0,N=l.length;L<N;L++){let D=l[L],z=D.color,J=D.intensity,ae=D.distance,V=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Bi?V=D.shadow.map.texture:V=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=z.r*J,f+=z.g*J,u+=z.b*J;else if(D.isSunLight){let te=e.get(D);if(te.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,oe=t.get(D);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=oe,n.sunShadowMap[p]=V;let de=K.getViewportCount();for(let pe=0;pe<de;pe++)n.sunShadowMatrix[y+pe]=K.getMatrix(pe),n.sunShadowCascade[y+pe]=K._cascadeData[pe];y+=de,p++}n.sun[d]=te,d++}else if(D.isDirectionalLight){let te=e.get(D);if(te.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,oe=t.get(D);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,n.directionalShadow[m]=oe,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=D.shadow.matrix,T++}n.directional[m]=te,m++}else if(D.isSpotLight){let te=e.get(D);te.position.setFromMatrixPosition(D.matrixWorld),te.color.copy(z).multiplyScalar(J),te.distance=ae,te.coneCos=Math.cos(D.angle),te.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),te.decay=D.decay,n.spot[v]=te;let K=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,K.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[v]=K.matrix,D.castShadow){let oe=t.get(D);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,n.spotShadow[v]=oe,n.spotShadowMap[v]=V,x++}v++}else if(D.isRectAreaLight){let te=e.get(D);te.color.copy(z).multiplyScalar(J),te.halfWidth.set(D.width*.5,0,0),te.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=te,S++}else if(D.isPointLight){let te=e.get(D);if(te.color.copy(D.color).multiplyScalar(D.intensity),te.distance=D.distance,te.decay=D.decay,D.castShadow){let K=D.shadow,oe=t.get(D);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,oe.shadowCameraNear=K.camera.near,oe.shadowCameraFar=K.camera.far,n.pointShadow[g]=oe,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=D.shadow.matrix,w++}n.point[g]=te,g++}else if(D.isHemisphereLight){let te=e.get(D);te.skyColor.copy(D.color).multiplyScalar(J),te.groundColor.copy(D.groundColor).multiplyScalar(J),n.hemi[_]=te,_++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==S||C.hemiLength!==_||C.numSunShadows!==p||C.numDirectionalShadows!==T||C.numPointShadows!==w||C.numSpotShadows!==x||C.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,C.sunLength=d,C.directionalLength=m,C.pointLength=g,C.spotLength=v,C.rectAreaLength=S,C.hemiLength=_,C.numSunShadows=p,C.numDirectionalShadows=T,C.numPointShadows=w,C.numSpotShadows=x,C.numSpotMaps=b,n.version=uv++)}function c(l,h){let f=0,u=0,d=0,p=0,y=0,m=0,g=h.matrixWorldInverse;for(let v=0,S=l.length;v<S;v++){let _=l[v];if(_.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),f++}else if(_.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(_.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function Kf(i){let e=new dv(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function c(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function pv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Kf(i),e.set(s,[a])):r>=o.length?(a=new Kf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,xv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],vv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],jf=new et,uo=new H,gh=new H;function _v(i,e,t){let n=new ti,s=new Fe,r=new Fe,o=new ft,a=new Ea,c=new Ca,l={},h=t.maxTextureSize,f={[Fi]:Zt,[Zt]:Fi,[pn]:pn},u=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:mv,fragmentShader:gv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Mt;p.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new vt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ss;let g=this.type;this.render=function(w,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===zu&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ss);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(rs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(J=>J.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,J=w.length;z<J;z++){let ae=w[z],V=ae.shadow;if(V===void 0){Ke("WebGLShadowMap:",ae,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let te=V.getFrameExtents();s.multiply(te),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,V.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=K,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Hs){if(ae.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new an(s.x,s.y,{format:Bi,type:Mn,minFilter:ut,magFilter:ut,generateMipmaps:!1}),V.map.texture.name=ae.name+".shadowMap",V.map.depthTexture=new _i(s.x,s.y,en),V.map.depthTexture.name=ae.name+".shadowMapDepth",V.map.depthTexture.format=jn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Pt,V.map.depthTexture.magFilter=Pt}else ae.isPointLight?(V.map=new cs(s.x),V.map.depthTexture=new Lr(s.x,Hn)):(V.map=new an(s.x,s.y),V.map.depthTexture=new _i(s.x,s.y,Hn)),V.map.depthTexture.name=ae.name+".shadowMap",V.map.depthTexture.format=jn,this.type===ss?(V.map.depthTexture.compareFunction=K?$c:Qc,V.map.depthTexture.minFilter=ut,V.map.depthTexture.magFilter=ut):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Pt,V.map.depthTexture.magFilter=Pt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let oe=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();ae.isPointLight!==!0&&V.updateMatrices(ae,b);let de=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let pe=0;pe<oe;pe++){let Ae=V.getCamera(pe);if(ae.isPointLight){let j=V.camera,le=V.matrix,be=ae.distance||j.far;be!==j.far&&(j.far=be,j.updateProjectionMatrix()),uo.setFromMatrixPosition(ae.matrixWorld),j.position.copy(uo),gh.copy(j.position),gh.add(xv[pe]),j.up.copy(vv[pe]),j.lookAt(gh),j.updateMatrixWorld(),le.makeTranslation(-uo.x,-uo.y,-uo.z),jf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),V._frustum.setFromProjectionMatrix(jf,j.coordinateSystem,j.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,pe),i.clear();else{pe===0&&(i.setRenderTarget(V.map),i.clear());let j=V.getViewport(pe);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),N.viewport(o)}n=V.getFrustum(pe),_(x,b,Ae,ae,de,this.type)}V.isPointLightShadow!==!0&&this.type===Hs&&v(V,b),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,C,L)};function v(w,x){let b=e.update(y);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new an(s.x,s.y,{format:Bi,type:Mn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,b,u,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,b,d,y,null)}function S(w,x,b,I){let C=null,L=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)C=L;else if(C=b.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=C.uuid,D=x.uuid,z=l[N];z===void 0&&(z={},l[N]=z);let J=z[D];J===void 0&&(J=C.clone(),z[D]=J,x.addEventListener("dispose",T)),C=J}if(C.visible=x.visible,C.wireframe=x.wireframe,I===Hs?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=i.properties.get(C);N.light=b}return C}function _(w,x,b,I,C,L){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Hs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let z=e.update(w),J=w.material;if(Array.isArray(J)){let ae=z.groups;for(let V=0,te=ae.length;V<te;V++){let K=ae[V],oe=J[K.materialIndex];if(oe&&oe.visible){let de=S(w,oe,I,L);w.onBeforeShadow(i,w,x,b,z,de,K),i.renderBufferDirect(b,null,z,de,w,K),w.onAfterShadow(i,w,x,b,z,de,K)}}}else if(J.visible){let ae=S(w,J,I,L);w.onBeforeShadow(i,w,x,b,z,ae,null),i.renderBufferDirect(b,null,z,ae,w,null),w.onAfterShadow(i,w,x,b,z,ae,null)}}let D=w.children;for(let z=0,J=D.length;z<J;z++)_(D[z],x,b,I,C,L)}function T(w){w.target.removeEventListener("dispose",T);for(let b in l){let I=l[b],C=w.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function yv(i,e){function t(){let F=!1,me=new ft,Se=null,we=new ft(0,0,0,0);return{setMask:function(Me){Se!==Me&&!F&&(i.colorMask(Me,Me,Me,Me),Se=Me)},setLocked:function(Me){F=Me},setClear:function(Me,Ee,Ve,ye,Je){Je===!0&&(Me*=ye,Ee*=ye,Ve*=ye),me.set(Me,Ee,Ve,ye),we.equals(me)===!1&&(i.clearColor(Me,Ee,Ve,ye),we.copy(me))},reset:function(){F=!1,Se=null,we.set(-1,0,0,0)}}}function n(){let F=!1,me=!1,Se=null,we=null,Me=null;return{setReversed:function(Ee){if(me!==Ee){let Ve=e.get("EXT_clip_control");Ee?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),me=Ee;let ye=Me;Me=null,this.setClear(ye)}},getReversed:function(){return me},setTest:function(Ee){Ee?ce(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(Ee){Se!==Ee&&!F&&(i.depthMask(Ee),Se=Ee)},setFunc:function(Ee){if(me&&(Ee=Mf[Ee]),we!==Ee){switch(Ee){case la:i.depthFunc(i.NEVER);break;case ca:i.depthFunc(i.ALWAYS);break;case ha:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case ua:i.depthFunc(i.EQUAL);break;case fa:i.depthFunc(i.GEQUAL);break;case da:i.depthFunc(i.GREATER);break;case pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=Ee}},setLocked:function(Ee){F=Ee},setClear:function(Ee){Me!==Ee&&(Me=Ee,me&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){F=!1,Se=null,we=null,Me=null,me=!1}}}function s(){let F=!1,me=null,Se=null,we=null,Me=null,Ee=null,Ve=null,ye=null,Je=null;return{setTest:function(Oe){F||(Oe?ce(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(Oe){me!==Oe&&!F&&(i.stencilMask(Oe),me=Oe)},setFunc:function(Oe,Le,nt){(Se!==Oe||we!==Le||Me!==nt)&&(i.stencilFunc(Oe,Le,nt),Se=Oe,we=Le,Me=nt)},setOp:function(Oe,Le,nt){(Ee!==Oe||Ve!==Le||ye!==nt)&&(i.stencilOp(Oe,Le,nt),Ee=Oe,Ve=Le,ye=nt)},setLocked:function(Oe){F=Oe},setClear:function(Oe){Je!==Oe&&(i.clearStencil(Oe),Je=Oe)},reset:function(){F=!1,me=null,Se=null,we=null,Me=null,Ee=null,Ve=null,ye=null,Je=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],y=null,m=!1,g=null,v=null,S=null,_=null,T=null,w=null,x=null,b=new Be(0,0,0),I=0,C=!1,L=null,N=null,D=null,z=null,J=null,ae=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,te=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(K)[1]),V=te>=1):K.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),V=te>=2);let oe=null,de={},pe=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),j=new ft().fromArray(pe),le=new ft().fromArray(Ae);function be(F,me,Se,we){let Me=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(F,Ee),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<Se;Ve++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(me+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return Ee}let se={};se[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(Ls),k(!1),_e(Dc),ce(i.CULL_FACE),rt(rs);function ce(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Ce(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Ge(F,me){return F===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===me&&u[i.READ_FRAMEBUFFER]===me?!1:(i.bindFramebuffer(i.FRAMEBUFFER,me),u[i.DRAW_FRAMEBUFFER]=me,u[i.READ_FRAMEBUFFER]=me,!0):u[F]===me?!1:(i.bindFramebuffer(F,me),u[F]=me,!0)}function Ue(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),u[F]||null}function We(F,me){let Se=p,we=!1;if(F){Se=d.get(me),Se===void 0&&(Se=[],d.set(me,Se));let Me=F.textures;if(Se.length!==Me.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Ve=Me.length;Ee<Ve;Ee++)Se[Ee]=i.COLOR_ATTACHMENT0+Ee;Se.length=Me.length,we=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,we=!0);we&&i.drawBuffers(Se)}function Xe(F){return y!==F?(i.useProgram(F),y=F,!0):!1}let qe={[os]:i.FUNC_ADD,[Vu]:i.FUNC_SUBTRACT,[Gu]:i.FUNC_REVERSE_SUBTRACT};qe[Hu]=i.MIN,qe[Wu]=i.MAX;let pt={[Xu]:i.ZERO,[qu]:i.ONE,[Yu]:i.SRC_COLOR,[Fc]:i.SRC_ALPHA,[$u]:i.SRC_ALPHA_SATURATE,[ju]:i.DST_COLOR,[Ju]:i.DST_ALPHA,[Zu]:i.ONE_MINUS_SRC_COLOR,[Oc]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[ef]:i.CONSTANT_COLOR,[tf]:i.ONE_MINUS_CONSTANT_COLOR,[nf]:i.CONSTANT_ALPHA,[sf]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(F,me,Se,we,Me,Ee,Ve,ye,Je,Oe){if(F===rs){m===!0&&(Ce(i.BLEND),m=!1);return}if(m===!1&&(ce(i.BLEND),m=!0),F!==ku){if(F!==g||Oe!==C){if((v!==os||T!==os)&&(i.blendEquation(i.FUNC_ADD),v=os,T=os),Oe)switch(F){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $r:i.blendFunc(i.ONE,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",F);break}else switch(F){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uc:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",F);break}S=null,_=null,w=null,x=null,b.set(0,0,0),I=0,g=F,C=Oe}return}Me=Me||me,Ee=Ee||Se,Ve=Ve||we,(me!==v||Me!==T)&&(i.blendEquationSeparate(qe[me],qe[Me]),v=me,T=Me),(Se!==S||we!==_||Ee!==w||Ve!==x)&&(i.blendFuncSeparate(pt[Se],pt[we],pt[Ee],pt[Ve]),S=Se,_=we,w=Ee,x=Ve),(ye.equals(b)===!1||Je!==I)&&(i.blendColor(ye.r,ye.g,ye.b,Je),b.copy(ye),I=Je),g=F,C=!1}function yt(F,me){F.side===pn?Ce(i.CULL_FACE):ce(i.CULL_FACE);let Se=F.side===Zt;me&&(Se=!Se),k(Se),F.blending===Ws&&F.transparent===!1?rt(rs):rt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let we=F.stencilWrite;a.setTest(we),we&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Re(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function k(F){L!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),L=F)}function _e(F){F!==Ou?(ce(i.CULL_FACE),F!==N&&(F===Dc?i.cullFace(i.BACK):F===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),N=F}function ve(F){F!==D&&(V&&i.lineWidth(F),D=F)}function Re(F,me,Se){F?(ce(i.POLYGON_OFFSET_FILL),(z!==me||J!==Se)&&(z=me,J=Se,o.getReversed()&&(me=-me,Se=-Se),i.polygonOffset(me,Se))):Ce(i.POLYGON_OFFSET_FILL)}function G(F){F?ce(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function Z(F){F===void 0&&(F=i.TEXTURE0+ae-1),oe!==F&&(i.activeTexture(F),oe=F)}function R(F,me,Se){Se===void 0&&(oe===null?Se=i.TEXTURE0+ae-1:Se=oe);let we=de[Se];we===void 0&&(we={type:void 0,texture:void 0},de[Se]=we),(we.type!==F||we.texture!==me)&&(oe!==Se&&(i.activeTexture(Se),oe=Se),i.bindTexture(F,me||se[F]),we.type=F,we.texture=me)}function ue(){let F=de[oe];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function W(){try{i.compressedTexImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function U(){try{i.texSubImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function ee(){try{i.texSubImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function re(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function A(){try{i.texStorage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function M(){try{i.texStorage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function P(){try{i.texImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function B(){try{i.texImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function O(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function X(F,me){f[F]!==me&&(i.pixelStorei(F,me),f[F]=me)}function $(F){j.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),j.copy(F))}function Q(F){le.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),le.copy(F))}function ne(F,me){let Se=l.get(me);Se===void 0&&(Se=new WeakMap,l.set(me,Se));let we=Se.get(F);we===void 0&&(we=i.getUniformBlockIndex(me,F.name),i.uniformBlockBinding(me,we,we),Se.set(F,we))}function xe(F,me,Se){let Me=l.get(me).get(F);c[Me]!==Se&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,Se),c[Me]=Se)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},oe=null,de={},u={},c={},d=new WeakMap,p=[],y=null,m=!1,g=null,v=null,S=null,_=null,T=null,w=null,x=null,b=new Be(0,0,0),I=0,C=!1,L=null,N=null,D=null,z=null,J=null,j.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Ce,bindFramebuffer:Ge,getBoundFramebuffer:Ue,drawBuffers:We,useProgram:Xe,setBlending:rt,setMaterial:yt,setFlipSided:k,setCullFace:_e,setLineWidth:ve,setPolygonOffset:Re,setScissorTest:G,activeTexture:Z,bindTexture:R,unbindTexture:ue,compressedTexImage2D:W,compressedTexImage3D:q,texImage2D:P,texImage3D:B,pixelStorei:X,getParameter:O,updateUBOMapping:ne,uniformBlockBinding:xe,texStorage2D:A,texStorage3D:M,texSubImage2D:U,texSubImage3D:ee,compressedTexSubImage2D:re,compressedTexSubImage3D:ie,scissor:$,viewport:Q,reset:Te}}function Mv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,y=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return m?new OffscreenCanvas(A,M):wr("canvas")}function v(A,M,P){let B=1,O=ie(A);if((O.width>P||O.height>P)&&(B=P/Math.max(O.width,O.height)),B<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let X=Math.floor(B*O.width),$=Math.floor(B*O.height);u===void 0&&(u=g(X,$));let Q=M?g(X,$):u;return Q.width=X,Q.height=$,Q.getContext("2d").drawImage(A,0,0,X,$),Ke("WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+X+"x"+$+")."),Q}else return"data"in A&&Ke("WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),A;return A}function S(A){return A.type===en&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function _(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,M,P,B,O,X=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let $;B&&($=e.get("EXT_texture_norm16"),$||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=M;if(M===i.RED&&(P===i.FLOAT&&(Q=i.R32F),P===i.HALF_FLOAT&&(Q=i.R16F),P===i.UNSIGNED_BYTE&&(Q=i.R8),P===i.UNSIGNED_SHORT&&$&&(Q=$.R16_EXT),P===i.SHORT&&$&&(Q=$.R16_SNORM_EXT)),M===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(Q=i.R8UI),P===i.UNSIGNED_SHORT&&(Q=i.R16UI),P===i.UNSIGNED_INT&&(Q=i.R32UI),P===i.BYTE&&(Q=i.R8I),P===i.SHORT&&(Q=i.R16I),P===i.INT&&(Q=i.R32I)),M===i.RG&&(P===i.FLOAT&&(Q=i.RG32F),P===i.HALF_FLOAT&&(Q=i.RG16F),P===i.UNSIGNED_BYTE&&(Q=i.RG8),P===i.UNSIGNED_SHORT&&$&&(Q=$.RG16_EXT),P===i.SHORT&&$&&(Q=$.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(Q=i.RG8UI),P===i.UNSIGNED_SHORT&&(Q=i.RG16UI),P===i.UNSIGNED_INT&&(Q=i.RG32UI),P===i.BYTE&&(Q=i.RG8I),P===i.SHORT&&(Q=i.RG16I),P===i.INT&&(Q=i.RG32I)),M===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),P===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),P===i.UNSIGNED_INT&&(Q=i.RGB32UI),P===i.BYTE&&(Q=i.RGB8I),P===i.SHORT&&(Q=i.RGB16I),P===i.INT&&(Q=i.RGB32I)),M===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),P===i.UNSIGNED_INT&&(Q=i.RGBA32UI),P===i.BYTE&&(Q=i.RGBA8I),P===i.SHORT&&(Q=i.RGBA16I),P===i.INT&&(Q=i.RGBA32I)),M===i.RGB&&(P===i.UNSIGNED_SHORT&&$&&(Q=$.RGB16_EXT),P===i.SHORT&&$&&(Q=$.RGB16_SNORM_EXT),P===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),P===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),M===i.RGBA){let ne=X?br:lt.getTransfer(O);P===i.FLOAT&&(Q=i.RGBA32F),P===i.HALF_FLOAT&&(Q=i.RGBA16F),P===i.UNSIGNED_BYTE&&(Q=ne===xt?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT&&$&&(Q=$.RGBA16_EXT),P===i.SHORT&&$&&(Q=$.RGBA16_SNORM_EXT),P===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(A,M){let P;return A?M===null||M===Hn||M===as?P=i.DEPTH24_STENCIL8:M===en?P=i.DEPTH32F_STENCIL8:M===Xs&&(P=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Hn||M===as?P=i.DEPTH_COMPONENT24:M===en?P=i.DEPTH_COMPONENT32F:M===Xs&&(P=i.DEPTH_COMPONENT16),P}function b(A,M){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==Pt&&A.minFilter!==ut?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function I(A){let M=new WeakRef(A);n.get(A).__ref=M,p.add(M),y.register(A,M,M)}function C(A){let M=n.get(A).__ref;M!==void 0&&(p.delete(M),y.unregister(M))}function L(A){D(A.target)}function N(A){z(A.target)}function D(A){A.removeEventListener("dispose",L),C(A),ae(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function z(A){A.removeEventListener("dispose",N),C(A),te(A)}function J(){for(let A of p){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?z(M):D(M))}p.clear(),f.clear()}function ae(A){let M=n.get(A);if(M.__webglInit===void 0)return;let P=A.source,B=d.get(P);if(B){let O=B[M.__cacheKey];O.usedTimes--,O.usedTimes===0&&V(A),Object.keys(B).length===0&&d.delete(P)}n.remove(A)}function V(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let P=A.source,B=d.get(P);delete B[M.__cacheKey],o.memory.textures--}function te(A){let M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let P=A.depthTexture;if(P&&P.renderTarget===A&&D(P),A.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(M.__webglFramebuffer[O]))for(let X=0;X<M.__webglFramebuffer[O].length;X++)i.deleteFramebuffer(M.__webglFramebuffer[O][X]);else i.deleteFramebuffer(M.__webglFramebuffer[O]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[O])}else{if(Array.isArray(M.__webglFramebuffer))for(let O=0;O<M.__webglFramebuffer.length;O++)i.deleteFramebuffer(M.__webglFramebuffer[O]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let O=0;O<M.__webglColorRenderbuffer.length;O++)M.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[O]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let B=A.textures;for(let O=0,X=B.length;O<X;O++){let $=n.get(B[O]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(B[O])}n.remove(A)}let K=0;function oe(){K=0}function de(){return K}function pe(A){K=A}function Ae(){let A=K;return A>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,A}function j(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function le(A,M){let P=n.get(A);if(A.isVideoTexture&&ee(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&P.__version!==A.version){let B=A.image;if(B===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(P,A,M);return}}else A.isExternalTexture&&(P.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+M)}function be(A,M){let P=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&P.__version!==A.version){rt(P,A,M);return}else A.isExternalTexture&&(P.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+M)}function se(A,M){let P=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&P.__version!==A.version){rt(P,A,M);return}t.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+M)}function ce(A,M){let P=n.get(A);if(A.version>0&&P.__version!==A.version){yt(P,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+M)}let Ce={[Yt]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},Ge={[Pt]:i.NEAREST,[Ha]:i.NEAREST_MIPMAP_NEAREST,[Xc]:i.NEAREST_MIPMAP_LINEAR,[ut]:i.LINEAR,[lf]:i.LINEAR_MIPMAP_NEAREST,[Dt]:i.LINEAR_MIPMAP_LINEAR},Ue={[ff]:i.NEVER,[eh]:i.ALWAYS,[df]:i.LESS,[Qc]:i.LEQUAL,[pf]:i.EQUAL,[$c]:i.GEQUAL,[mf]:i.GREATER,[gf]:i.NOTEQUAL};function We(A,M){let P=M.magFilter,B=M.minFilter;if(M.type===en&&M.format!==jn&&M.format!==si&&e.has("OES_texture_float_linear")===!1&&((P!==Pt||B!==Pt&&B!==Ha)&&Kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),P=Pt,B=B!==Pt&&B!==ut&&M.mipmaps.length>0?Ha:Pt),i.texParameteri(A,i.TEXTURE_WRAP_S,Ce[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ce[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ce[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ge[P]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ge[B]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ue[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Pt||M.minFilter!==Xc&&M.minFilter!==Dt||M.type===en&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Xe(A,M){let P=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",L),I(M));let B=M.source,O=d.get(B);O===void 0&&(O={},d.set(B,O));let X=j(M);if(X!==A.__cacheKey){O[X]===void 0&&(O[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,P=!0),O[X].usedTimes++;let $=O[A.__cacheKey];$!==void 0&&(O[A.__cacheKey].usedTimes--,$.usedTimes===0&&V(M)),A.__cacheKey=X,A.__webglTexture=O[X].texture}return P}function qe(A,M,P){return Math.floor(Math.floor(A/P)/M)}function pt(A,M,P,B){let X=A.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,P,B,M.data);else{X.sort((Te,F)=>Te.start-F.start);let $=0;for(let Te=1;Te<X.length;Te++){let F=X[$],me=X[Te],Se=F.start+F.count,we=qe(me.start,M.width,4),Me=qe(F.start,M.width,4);me.start<=Se+1&&we===Me&&qe(me.start+me.count-1,M.width,4)===we?F.count=Math.max(F.count,me.start+me.count-F.start):(++$,X[$]=me)}X.length=$+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Te=0,F=X.length;Te<F;Te++){let me=X[Te],Se=Math.floor(me.start/4),we=Math.ceil(me.count/4),Me=Se%M.width,Ee=Math.floor(Se/M.width),Ve=we,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,Me,Ee,Ve,ye,P,B,M.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function rt(A,M,P){let B=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(B=i.TEXTURE_3D);let O=Xe(A,M),X=M.source;t.bindTexture(B,A.__webglTexture,i.TEXTURE0+P);let $=n.get(X);if(X.version!==$.__version||O===!0){if(t.activeTexture(i.TEXTURE0+P),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ye=lt.getPrimaries(lt.workingColorSpace),Je=M.colorSpace===Wn?null:lt.getPrimaries(M.colorSpace),Oe=M.colorSpace===Wn||ye===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ne=v(M.image,!1,s.maxTextureSize);ne=re(M,ne);let xe=r.convert(M.format,M.colorSpace),Te=r.convert(M.type),F=w(M.internalFormat,xe,Te,M.normalized,M.colorSpace,M.isVideoTexture);We(B,M);let me,Se=M.mipmaps,we=M.isVideoTexture!==!0,Me=$.__version===void 0||O===!0,Ee=X.dataReady,Ve=b(M,ne);if(M.isDepthTexture)F=x(M.format===si,M.type),Me&&(we?t.texStorage2D(i.TEXTURE_2D,1,F,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,F,ne.width,ne.height,0,xe,Te,null));else if(M.isDataTexture)if(Se.length>0){we&&Me&&t.texStorage2D(i.TEXTURE_2D,Ve,F,Se[0].width,Se[0].height);for(let ye=0,Je=Se.length;ye<Je;ye++)me=Se[ye],we?Ee&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,me.width,me.height,xe,Te,me.data):t.texImage2D(i.TEXTURE_2D,ye,F,me.width,me.height,0,xe,Te,me.data);M.generateMipmaps=!1}else we?(Me&&t.texStorage2D(i.TEXTURE_2D,Ve,F,ne.width,ne.height),Ee&&pt(M,ne,xe,Te)):t.texImage2D(i.TEXTURE_2D,0,F,ne.width,ne.height,0,xe,Te,ne.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){we&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,F,Se[0].width,Se[0].height,ne.depth);for(let ye=0,Je=Se.length;ye<Je;ye++)if(me=Se[ye],M.format!==En)if(xe!==null)if(we){if(Ee)if(M.layerUpdates.size>0){let Oe=ch(me.width,me.height,M.format,M.type);for(let Le of M.layerUpdates){let nt=me.data.subarray(Le*Oe/me.data.BYTES_PER_ELEMENT,(Le+1)*Oe/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Le,me.width,me.height,1,xe,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,me.width,me.height,ne.depth,xe,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,F,me.width,me.height,ne.depth,0,me.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,me.width,me.height,ne.depth,xe,Te,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,F,me.width,me.height,ne.depth,0,xe,Te,me.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{we&&Me&&t.texStorage2D(i.TEXTURE_2D,Ve,F,Se[0].width,Se[0].height);for(let ye=0,Je=Se.length;ye<Je;ye++)me=Se[ye],M.format!==En?xe!==null?we?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,me.width,me.height,xe,me.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,F,me.width,me.height,0,me.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Ee&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,me.width,me.height,xe,Te,me.data):t.texImage2D(i.TEXTURE_2D,ye,F,me.width,me.height,0,xe,Te,me.data)}else if(M.isDataArrayTexture)if(we){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,F,ne.width,ne.height,ne.depth),Ee)if(M.layerUpdates.size>0){let ye=ch(ne.width,ne.height,M.format,M.type);for(let Je of M.layerUpdates){let Oe=ne.data.subarray(Je*ye/ne.data.BYTES_PER_ELEMENT,(Je+1)*ye/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,ne.width,ne.height,1,xe,Te,Oe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,xe,Te,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,ne.width,ne.height,ne.depth,0,xe,Te,ne.data);else if(M.isData3DTexture)we?(Me&&t.texStorage3D(i.TEXTURE_3D,Ve,F,ne.width,ne.height,ne.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,xe,Te,ne.data)):t.texImage3D(i.TEXTURE_3D,0,F,ne.width,ne.height,ne.depth,0,xe,Te,ne.data);else if(M.isFramebufferTexture){if(Me)if(we)t.texStorage2D(i.TEXTURE_2D,Ve,F,ne.width,ne.height);else{let ye=ne.width,Je=ne.height;for(let Oe=0;Oe<Ve;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,F,ye,Je,0,xe,Te,null),ye>>=1,Je>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ye=i.canvas;if(ye.getAttribute("content")!=="drawable"&&ye.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==ye){ye.appendChild(ne),f.add(M),ye.onpaint=nt=>{let It=nt.changedElements;for(let Ut of f)It.includes(Ut.image)&&(Ut.needsUpdate=!0)},ye.requestPaint();return}let Je;try{Je=ye.getElementImageDefaultSize(ne)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;ye.requestPaint();return}let Oe=Math.ceil(Je.width),Le=Math.ceil(Je.height);if(Oe===0||Le===0)return;(Me||A.__width!==Oe||A.__height!==Le)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Oe,Le,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Oe,A.__height=Le),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ne,{width:Oe,height:Le}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(we&&Me){let ye=ie(Se[0]);t.texStorage2D(i.TEXTURE_2D,Ve,F,ye.width,ye.height)}for(let ye=0,Je=Se.length;ye<Je;ye++)me=Se[ye],we?Ee&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,xe,Te,me):t.texImage2D(i.TEXTURE_2D,ye,F,xe,Te,me);M.generateMipmaps=!1}else if(we){if(Me){let ye=ie(ne);t.texStorage2D(i.TEXTURE_2D,Ve,F,ye.width,ye.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Te,ne)}else t.texImage2D(i.TEXTURE_2D,0,F,xe,Te,ne);S(M)&&M.mipmapsAutoUpdate===!0&&_(B),$.__version=X.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function yt(A,M,P){if(M.image.length!==6)return;let B=Xe(A,M),O=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+P);let X=n.get(O);if(O.version!==X.__version||B===!0){t.activeTexture(i.TEXTURE0+P);let $=lt.getPrimaries(lt.workingColorSpace),Q=M.colorSpace===Wn?null:lt.getPrimaries(M.colorSpace),ne=M.colorSpace===Wn||$===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let xe=M.isCompressedTexture||M.image[0].isCompressedTexture,Te=M.image[0]&&M.image[0].isDataTexture,F=[];for(let Le=0;Le<6;Le++)!xe&&!Te?F[Le]=v(M.image[Le],!0,s.maxCubemapSize):F[Le]=Te?M.image[Le].image:M.image[Le],F[Le]=re(M,F[Le]);let me=F[0],Se=r.convert(M.format,M.colorSpace),we=r.convert(M.type),Me=w(M.internalFormat,Se,we,M.normalized,M.colorSpace),Ee=M.isVideoTexture!==!0,Ve=X.__version===void 0||B===!0,ye=O.dataReady,Je=b(M,me);We(i.TEXTURE_CUBE_MAP,M);let Oe;if(M.isDepthTexture){if(Me=x(M.format===si,M.type),Ve)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,me.width,me.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Me,me.width,me.height,0,Se,we,null)}else if(xe){Ee&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Me,me.width,me.height);for(let Le=0;Le<6;Le++){Oe=F[Le].mipmaps;for(let nt=0;nt<Oe.length;nt++){let It=Oe[nt];M.format!==En?Se!==null?Ee?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,nt,0,0,It.width,It.height,Se,It.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,nt,Me,It.width,It.height,0,It.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,nt,0,0,It.width,It.height,Se,we,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,nt,Me,It.width,It.height,0,Se,we,It.data)}}}else{if(Oe=M.mipmaps,Ee&&Ve){Oe.length>0&&Je++;let Le=ie(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Me,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(Te){Ee?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,F[Le].width,F[Le].height,Se,we,F[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Me,F[Le].width,F[Le].height,0,Se,we,F[Le].data);for(let nt=0;nt<Oe.length;nt++){let Ut=Oe[nt].image[Le].image;Ee?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,nt+1,0,0,Ut.width,Ut.height,Se,we,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,nt+1,Me,Ut.width,Ut.height,0,Se,we,Ut.data)}}else{Ee?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Se,we,F[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Me,Se,we,F[Le]);for(let nt=0;nt<Oe.length;nt++){let It=Oe[nt];Ee?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,nt+1,0,0,Se,we,It.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,nt+1,Me,Se,we,It.image[Le])}}}S(M)&&M.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),X.__version=O.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function k(A,M,P,B,O,X){let $=r.convert(P.format,P.colorSpace),Q=r.convert(P.type),ne=w(P.internalFormat,$,Q,P.normalized,P.colorSpace),xe=n.get(M),Te=n.get(P);if(Te.__renderTarget=M,!xe.__hasExternalTextures){let F=Math.max(1,M.width>>X),me=Math.max(1,M.height>>X);O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?t.texImage3D(O,X,ne,F,me,M.depth,0,$,Q,null):t.texImage2D(O,X,ne,F,me,0,$,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),U(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,O,Te.__webglTexture,0,q(M)):(O===i.TEXTURE_2D||O>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,O,Te.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(A,M,P){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let B=M.depthTexture,O=B&&B.isDepthTexture?B.type:null,X=x(M.stencilBuffer,O),$=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;U(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q(M),X,M.width,M.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,q(M),X,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,X,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,A)}else{let B=M.textures;for(let O=0;O<B.length;O++){let X=B[O],$=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),ne=w(X.internalFormat,$,Q,X.normalized,X.colorSpace);U(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q(M),ne,M.width,M.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,q(M),ne,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ne,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(A,M,P){let B=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let O=n.get(M.depthTexture);O.__renderTarget=M;let X=B?M.depthTexture.image[0]:M.depthTexture.image;(!O.__webglTexture||X.width!==M.width||X.height!==M.height)&&(X.width=M.width,X.height=M.height,M.depthTexture.needsUpdate=!0),B?ce(M.depthTexture,0):le(M.depthTexture,0);let $=O.__webglTexture,Q=q(M),ne=B?i.TEXTURE_CUBE_MAP_POSITIVE_X+P:i.TEXTURE_2D,xe=M.depthTexture.format===si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===jn)U(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ne,$,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ne,$,0);else if(M.depthTexture.format===si)U(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ne,$,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ne,$,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(A){let M=n.get(A),P=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let B=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),B){let O=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,B.removeEventListener("dispose",O)};B.addEventListener("dispose",O),M.__depthDisposeCallback=O}M.__boundDepthTexture=B}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(P)for(let B=0;B<6;B++)ve(M.__webglFramebuffer[B],A,B);else A.texture.mipmaps.length>0?ve(M.__webglFramebuffer[0],A,0):ve(M.__webglFramebuffer,A,0);else if(P){M.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[B]),M.__webglDepthbuffer[B]===void 0)M.__webglDepthbuffer[B]=i.createRenderbuffer(),_e(M.__webglDepthbuffer[B],A,!1);else{let O=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=M.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,X)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),_e(M.__webglDepthbuffer,A,!1);else{let O=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,X)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function G(A,M,P){let B=n.get(A);M!==void 0&&k(B.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&Re(A)}function Z(A){let M=A.texture,P=n.get(A),B=n.get(M);A.addEventListener("dispose",N),I(A);let O=A.textures,X=A.isWebGLCubeRenderTarget===!0,$=O.length>1;if($||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=M.version,o.memory.textures++),X){P.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0){P.__webglFramebuffer[Q]=[];for(let ne=0;ne<M.mipmaps.length;ne++)P.__webglFramebuffer[Q][ne]=i.createFramebuffer()}else P.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(M.mipmaps.length>0){P.__webglFramebuffer=[];for(let Q=0;Q<M.mipmaps.length;Q++)P.__webglFramebuffer[Q]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if($)for(let Q=0,ne=O.length;Q<ne;Q++){let xe=n.get(O[Q]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&U(A)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let Q=0;Q<O.length;Q++){let ne=O[Q];P.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[Q]);let xe=r.convert(ne.format,ne.colorSpace),Te=r.convert(ne.type),F=w(ne.internalFormat,xe,Te,ne.normalized,ne.colorSpace,A.isXRRenderTarget===!0),me=q(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,F,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,P.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(P.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),We(i.TEXTURE_CUBE_MAP,M);for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0)for(let ne=0;ne<M.mipmaps.length;ne++)k(P.__webglFramebuffer[Q][ne],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ne);else k(P.__webglFramebuffer[Q],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(M)?_(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if($){for(let Q=0,ne=O.length;Q<ne;Q++){let xe=O[Q],Te=n.get(xe),F=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(F=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,Te.__webglTexture),We(F,xe),k(P.__webglFramebuffer,A,xe,i.COLOR_ATTACHMENT0+Q,F,0),S(xe)&&_(F)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,B.__webglTexture),We(Q,M),M.mipmaps.length>0)for(let ne=0;ne<M.mipmaps.length;ne++)k(P.__webglFramebuffer[ne],A,M,i.COLOR_ATTACHMENT0,Q,ne);else k(P.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,Q,0);S(M)?_(Q):M.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Re(A)}function R(A){let M=A.textures;for(let P=0,B=M.length;P<B;P++){let O=M[P];if(S(O)&&O.mipmapsAutoUpdate===!0){let X=T(A),$=n.get(O).__webglTexture;t.bindTexture(X,$),_(X),t.unbindTexture()}}}let ue=[];function W(A){if(A.samples>0){if(U(A)===!1){let M=A.textures,P=A.width,B=A.height,O=i.COLOR_BUFFER_BIT,X=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=n.get(A),Q=M.length>1;if(Q)for(let xe=0;xe<M.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,$.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,$.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let xe=0;xe<M.length;xe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(O|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(O|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,$.__webglColorRenderbuffer[xe]);let Te=n.get(M[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,P,B,0,0,P,B,O,i.NEAREST),c===!0&&(ue.length=0,ue.push(i.COLOR_ATTACHMENT0+xe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ue.push(X),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let xe=0;xe<M.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,$.__webglColorRenderbuffer[xe]);let Te=n.get(M[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,$.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function q(A){return Math.min(s.maxSamples,A.samples)}function U(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ee(A){let M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function re(A,M){let P=A.colorSpace,B=A.format,O=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||P!==Sr&&P!==Wn&&(lt.getTransfer(P)===xt?(B!==En||O!==$t)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",P)),M}function ie(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Ae,this.resetTextureUnits=oe,this.getTextureUnits=de,this.setTextureUnits=pe,this.setTexture2D=le,this.setTexture2DArray=be,this.setTexture3D=se,this.setTextureCube=ce,this.rebindTextures=G,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=k,this.useMultisampledRTT=U,this.dispose=J}function Sv(i,e){function t(n,s=Wn){let r,o=lt.getTransfer(s);if(n===$t)return i.UNSIGNED_BYTE;if(n===Xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qc)return i.BYTE;if(n===Yc)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===Wa)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===Kc)return i.ALPHA;if(n===jc)return i.RGB;if(n===En)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===si)return i.DEPTH_STENCIL;if(n===Mi)return i.RED;if(n===Ya)return i.RED_INTEGER;if(n===Bi)return i.RG;if(n===Za)return i.RG_INTEGER;if(n===Ja)return i.RGBA_INTEGER;if(n===io||n===so||n===ro||n===oo)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===ja||n===Qa||n===$a)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===tl||n===nl||n===il||n===sl||n===ao||n===rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===el||n===tl)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===il)return r.COMPRESSED_R11_EAC;if(n===sl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ao)return r.COMPRESSED_RG11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ol)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yl||n===Ml||n===Sl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yl)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===wl||n===lo||n===Tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ln({vertexShader:bv,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends Qn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null,y=typeof XRWebGLBinding<"u",m=new wh,g={},v=t.getContextAttributes(),S=null,_=null,T=[],w=[],x=new Fe,b=null,I=null,C=new qt;C.viewport=new ft;let L=new qt;L.viewport=new ft;let N=[C,L],D=new ka,z=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let le=T[j];return le===void 0&&(le=new Os,T[j]=le),le.getTargetRaySpace()},this.getControllerGrip=function(j){let le=T[j];return le===void 0&&(le=new Os,T[j]=le),le.getGripSpace()},this.getHand=function(j){let le=T[j];return le===void 0&&(le=new Os,T[j]=le),le.getHandSpace()};function ae(j){let le=w.indexOf(j.inputSource);if(le===-1)return;let be=T[le];be!==void 0&&(be.update(j.inputSource,j.frame,l||o),be.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){s.removeEventListener("select",ae),s.removeEventListener("selectstart",ae),s.removeEventListener("selectend",ae),s.removeEventListener("squeeze",ae),s.removeEventListener("squeezestart",ae),s.removeEventListener("squeezeend",ae),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",te);for(let j=0;j<T.length;j++){let le=w[j];le!==null&&(w[j]=null,T[j].disconnect(le))}z=null,J=null,m.reset();for(let j in g)delete g[j];if(e.setRenderTarget(S),d=null,u=null,f=null,s=null,_=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",ae),s.addEventListener("selectstart",ae),s.addEventListener("selectend",ae),s.addEventListener("squeeze",ae),s.addEventListener("squeezestart",ae),s.addEventListener("squeezeend",ae),s.addEventListener("end",V),s.addEventListener("inputsourceschange",te),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,se=null,ce=null;v.depth&&(ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=v.stencil?si:jn,se=v.stencil?as:Hn);let Ce={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ce),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new an(u.textureWidth,u.textureHeight,{format:En,type:$t,depthTexture:new _i(u.textureWidth,u.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let be={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new an(d.framebufferWidth,d.framebufferHeight,{format:En,type:$t,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ae.setContext(s),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(j){for(let le=0;le<j.removed.length;le++){let be=j.removed[le],se=w.indexOf(be);se>=0&&(w[se]=null,T[se].disconnect(be))}for(let le=0;le<j.added.length;le++){let be=j.added[le],se=w.indexOf(be);if(se===-1){for(let Ce=0;Ce<T.length;Ce++)if(Ce>=w.length){w.push(be),se=Ce;break}else if(w[Ce]===null){w[Ce]=be,se=Ce;break}if(se===-1)break}let ce=T[se];ce&&ce.connect(be)}}function K(j,le){le===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(le.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let le=j.near,be=j.far;m.texture!==null&&(m.depthNear>0&&(le=m.depthNear),m.depthFar>0&&(be=m.depthFar)),D.near=L.near=C.near=le,D.far=L.far=C.far=be,(z!==D.near||J!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,J=D.far),D.layers.mask=j.layers.mask|6,C.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let se=j.parent,ce=D.cameras;K(D,se);for(let Ce=0;Ce<ce.length;Ce++)K(ce[Ce],se);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),oe(j,D,se)};function oe(j,le,be){be===null?j.matrix.copy(le.matrixWorld):(j.matrix.copy(be.matrixWorld),j.matrix.invert(),j.matrix.multiply(le.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(le.projectionMatrix),j.projectionMatrixInverse.copy(le.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ns*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(j){return g[j]};let de=null;function pe(j,le){if(h=le.getViewerPose(l||o),p=le,h!==null){let be=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let se=!1;be.length!==D.cameras.length&&(D.cameras.length=0,se=!0);for(let Ue=0;Ue<be.length;Ue++){let We=be[Ue],Xe=null;if(d!==null)Xe=d.getViewport(We);else{let pt=f.getViewSubImage(u,We);Xe=pt.viewport,Ue===0&&(e.setRenderTargetTextures(_,pt.colorTexture,pt.depthStencilTexture),e.setRenderTarget(_))}let qe=N[Ue];qe===void 0&&(qe=new qt,qe.layers.enable(Ue),qe.viewport=new ft,N[Ue]=qe),qe.matrix.fromArray(We.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(We.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Ue===0&&(D.matrix.copy(qe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),se===!0&&D.cameras.push(qe)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Ue=f.getDepthInformation(be[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,s.renderState)}if(ce&&ce.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let Ue=0;Ue<be.length;Ue++){let We=be[Ue].camera;if(We){let Xe=g[We];Xe||(Xe=new Dr,g[We]=Xe);let qe=f.getCameraImage(We);Xe.sourceTexture=qe}}}}for(let be=0;be<T.length;be++){let se=w[be],ce=T[be];se!==null&&ce!==void 0&&ce.update(se,le,l||o)}de&&de(j,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),p=null}let Ae=new Qf;Ae.setAnimationLoop(pe),this.setAnimationLoop=function(j){de=j},this.dispose=function(){}}},Tv=new et,ld=new tt;ld.set(-1,0,0,0,1,0,0,0,1);function Av(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,oh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,S,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,v,S):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Zt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Zt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),S=v.envMap,_=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ld),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Zt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ev(i,e,t,n){let s={},r={};function o(v,S){let _=S.program;n.uniformBlockBinding(v,_,s[v.id])}function a(v,S){let _=s[v.id];_===void 0&&(p(v),_=c(v),s[v.id]=_,v.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(v,T);let w=e.render.frame;r[v.id]!==w&&(l(v),r[v.id]=w)}function c(v){let S=i.createBuffer(),_=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(v){let S=s[v.id],_=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,x=_.length;w<x;w++){let b=_[w];if(Array.isArray(b))for(let I=0,C=b.length;I<C;I++)h(b[I],w,I,T);else h(b,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,_,T){if(u(v,S,_,T)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let I=0;I<x.length;I++){let C=x[I],L=y(C,!0);f(C,v.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function f(v,S,_){typeof v=="number"||typeof v=="boolean"?S[_]=v:v.isMatrix3?(S[_]=v.elements[0],S[_+1]=v.elements[1],S[_+2]=v.elements[2],S[_+3]=0,S[_+4]=v.elements[3],S[_+5]=v.elements[4],S[_+6]=v.elements[5],S[_+7]=0,S[_+8]=v.elements[6],S[_+9]=v.elements[7],S[_+10]=v.elements[8],S[_+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-_),_):v.toArray(S,_)}function u(v,S,_,T){let w=v.value,x=S+"_"+_;if(Array.isArray(w)){T[x]===void 0&&(T[x]=[]);let b=T[x],I=!1;for(let C=0;C<w.length;C++)d(w[C],b,C)===!0&&(I=!0);return I}return d(w,T,x)}function d(v,S,_){if(S[_]===void 0)return typeof v=="number"||typeof v=="boolean"?S[_]=v:ArrayBuffer.isView(v)?S[_]=v.slice():S[_]=v.clone(),!0;{let T=S[_];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return S[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let S=v.uniforms,_=0,T=16;for(let x=0,b=S.length;x<b;x++){let I=Array.isArray(S[x])?S[x]:[S[x]];for(let C=0,L=I.length;C<L;C++){let N=I[C],D=Array.isArray(N.value)?N.value:[N.value],z=Array.isArray(S[x])||Array.isArray(N.value),J=_;for(let V=0,te=D.length;V<te;V++){let K=D[V],oe=y(K,z),de=_%T,pe=de%oe.boundary,Ae=de+pe;_+=pe,Ae!==0&&T-Ae<oe.storage&&(_+=T-Ae),V===0&&(J=_),_+=oe.storage}let ae=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new ae((_-J)/Float32Array.BYTES_PER_ELEMENT),N.__offset=J}}let w=_%T;return w>0&&(_+=T-w),v.__size=_,v.__cache={},this}function y(v,S){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let S=v.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var Cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function Rv(){return ri===null&&(ri=new Nt(Cv,16,16,Bi,Mn),ri.name="DFG_LUT",ri.minFilter=ut,ri.magFilter=ut,ri.wrapS=Jn,ri.wrapT=Jn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var Dl=class{constructor(e={}){let{canvas:t=vf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=$t}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=d,m=new Set([Ja,Za,Ya]),g=new Set([$t,Hn,Xs,as,Xa,qa]),v=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,x=[],b=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,N=null,D=null,z=null,J=null;this._outputColorSpace=Ht;let ae=0,V=0,te=null,K=-1,oe=null,de=new ft,pe=new ft,Ae=null,j=new Be(0),le=0,be=t.width,se=t.height,ce=1,Ce=null,Ge=null,Ue=new ft(0,0,be,se),We=new ft(0,0,be,se),Xe=!1,qe=new ti,pt=new _a,rt=!1,yt=!1,k=new et,_e=new H,ve=new ft,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G=!1;function Z(){return te===null?ce:1}let R=n;function ue(E,Y){return t.getContext(E,Y)}let W,q,U,ee,re,ie,A,M,P,B,O,X,$,Q,ne,xe,Te,F,me,Se,we,Me,Ee;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Le,!1),R===null){let Y="webgl2";if(R=ue(Y,E),R===null)throw ue(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(E){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Qe("WebGLRenderer: "+E.message),E}function Ve(){W=new k1(R),W.init(),we=new Sv(R,W),q=new R1(R,W,e,we),U=new yv(R,W),q.reversedDepthBuffer&&u&&U.buffers.depth.setReversed(!0),D=R.createFramebuffer(),z=R.createFramebuffer(),J=R.createFramebuffer(),ee=new H1(R),re=new ov,ie=new Mv(R,W,U,re,q,we,ee),A=new z1(C),M=new Gm(R),Me=new E1(R,M),P=new V1(R,M,ee,Me),B=new X1(R,P,M,Me,ee),F=new W1(R,q,ie),ne=new P1(re),O=new rv(C,A,W,q,Me,ne),X=new Av(C,re),$=new lv,Q=new pv(W),Te=new A1(C,A,U,B,p,c),xe=new _v(C,B,q),Ee=new Ev(R,ee,q,U),me=new C1(R,W,ee),Se=new G1(R,W,ee),ee.programs=O.programs,C.capabilities=q,C.extensions=W,C.properties=re,C.renderLists=$,C.shadowMap=xe,C.state=U,C.info=ee}y!==$t&&(I=new Y1(y,t.width,t.height,a,s,r));let ye=new Th(C,R);this.xr=ye,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let E=W.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=W.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(E){E===void 0||E===ce||(ce=E,this.setSize(be,se,!1))},this.getSize=function(E){return E.set(be,se)},this.setSize=function(E,Y,ge=!0){if(ye.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}be=E,se=Y,t.width=Math.floor(E*ce),t.height=Math.floor(Y*ce),ge===!0&&(t.style.width=E+"px",t.style.height=Y+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,Y)},this.getDrawingBufferSize=function(E){return E.set(be*ce,se*ce).floor()},this.setDrawingBufferSize=function(E,Y,ge){be=E,se=Y,ce=ge,t.width=Math.floor(E*ge),t.height=Math.floor(Y*ge),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,Y)},this.setEffects=function(E){if(y===$t){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let Y=0;Y<E.length;Y++)if(E[Y].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(de)},this.getViewport=function(E){return E.copy(Ue)},this.setViewport=function(E,Y,ge,he){E.isVector4?Ue.set(E.x,E.y,E.z,E.w):Ue.set(E,Y,ge,he),U.viewport(de.copy(Ue).multiplyScalar(Z()).round())},this.getScissor=function(E){return E.copy(We)},this.setScissor=function(E,Y,ge,he){E.isVector4?We.set(E.x,E.y,E.z,E.w):We.set(E,Y,ge,he),U.scissor(pe.copy(We).multiplyScalar(Z()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(E){U.setScissorTest(Xe=E)},this.setOpaqueSort=function(E){Ce=E},this.setTransparentSort=function(E){Ge=E},this.getClearColor=function(E){return E.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(E=!0,Y=!0,ge=!0){let he=0;if(E){let fe=!1;if(te!==null){let Pe=te.texture.format;fe=m.has(Pe)}if(fe){let Pe=te.texture.type,ze=g.has(Pe),Ie=Te.getClearColor(),Ne=Te.getClearAlpha(),Ze=Ie.r,$e=Ie.g,at=Ie.b;ze?(v[0]=Ze,v[1]=$e,v[2]=at,v[3]=Ne,R.clearBufferuiv(R.COLOR,0,v)):(S[0]=Ze,S[1]=$e,S[2]=at,S[3]=Ne,R.clearBufferiv(R.COLOR,0,S))}else he|=R.COLOR_BUFFER_BIT}Y&&(he|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ge&&(he|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he!==0&&R.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),I!==null&&I.dispose(),Te.dispose(),$.dispose(),Q.dispose(),ie.dispose(),re.dispose(),A.dispose(),B.dispose(),P.dispose(),Me.dispose(),Ee.dispose(),O.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Co),ye.removeEventListener("sessionend",or),Xn.stop()};function Je(E){E.preventDefault(),nh("WebGLRenderer: Context Lost."),L=!0}function Oe(){nh("WebGLRenderer: Context Restored."),L=!1;let E=ee.autoReset,Y=xe.enabled,ge=xe.autoUpdate,he=xe.needsUpdate,fe=xe.type;Ve(),ee.autoReset=E,xe.enabled=Y,xe.autoUpdate=ge,xe.needsUpdate=he,xe.type=fe}function Le(E){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function nt(E){let Y=E.target;Y.removeEventListener("dispose",nt),It(Y)}function It(E){Ut(E),re.remove(E)}function Ut(E){let Y=re.get(E).programs;Y!==void 0&&(Y.forEach(function(ge){O.releaseProgram(ge)}),(E.isShaderMaterial||E.isNodeMaterial)&&O.releaseShaderCache(E))}this.renderBufferDirect=function(E,Y,ge,he,fe,Pe){Y===null&&(Y=Re);let ze=fe.isMesh&&fe.matrixWorld.determinantAffine()<0,Ie=cp(E,Y,ge,he,fe);U.setMaterial(he,ze);let Ne=ge.index,Ze=1;if(he.wireframe===!0){if(Ne=P.getWireframeAttribute(ge),Ne===void 0)return;Ze=2}let $e=ge.drawRange,at=ge.attributes.position,He=$e.start*Ze,ot=($e.start+$e.count)*Ze;Pe!==null&&(He=Math.max(He,Pe.start*Ze),ot=Math.min(ot,(Pe.start+Pe.count)*Ze)),Ne!==null?(He=Math.max(He,0),ot=Math.min(ot,Ne.count)):at!=null&&(He=Math.max(He,0),ot=Math.min(ot,at.count));let Lt=ot-He;if(Lt<0||Lt===1/0)return;Me.setup(fe,he,Ie,ge,Ne);let wt,bt=me;if(Ne!==null&&(wt=M.get(Ne),bt=Se,bt.setIndex(wt)),fe.isMesh)he.wireframe===!0?(U.setLineWidth(he.wireframeLinewidth*Z()),bt.setMode(R.LINES)):bt.setMode(R.TRIANGLES);else if(fe.isLine){let Jt=he.linewidth;Jt===void 0&&(Jt=1),U.setLineWidth(Jt*Z()),fe.isLineSegments?bt.setMode(R.LINES):fe.isLineLoop?bt.setMode(R.LINE_LOOP):bt.setMode(R.LINE_STRIP)}else fe.isPoints?bt.setMode(R.POINTS):fe.isSprite&&bt.setMode(R.TRIANGLES);if(fe.isBatchedMesh)if(W.get("WEBGL_multi_draw"))bt.renderMultiDraw(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount);else{let Jt=fe._multiDrawStarts,ke=fe._multiDrawCounts,rn=fe._multiDrawCount,mt=Ne?M.get(Ne).bytesPerElement:1,qi=re.get(he).currentProgram.getUniforms();for(let Kt=0;Kt<rn;Kt++)qi.setValue(R,"_gl_DrawID",Kt),bt.render(Jt[Kt]/mt,ke[Kt])}else if(fe.isInstancedMesh)bt.renderInstances(He,Lt,fe.count);else if(ge.isInstancedBufferGeometry){let Jt=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,ke=Math.min(ge.instanceCount,Jt);bt.renderInstances(He,Lt,ke)}else bt.render(He,Lt)};function Xt(E,Y,ge,he){N!==null&&E.isNodeMaterial&&N.setObject(he,E),rt===!0&&ne.setState(E,ge,!1),E.transparent===!0&&E.side===pn&&E.forceSinglePass===!1?(E.side=Zt,E.needsUpdate=!0,ar(E,Y,he),E.side=Fi,E.needsUpdate=!0,ar(E,Y,he),E.side=pn):ar(E,Y,he)}this.compile=function(E,Y,ge=null){ge===null&&(ge=E),N!==null&&N.renderStart(E,Y,ge),w=Q.get(ge),w.init(Y),b.push(w),ge.traverseVisible(function(fe){fe.isLight&&fe.layers.test(Y.layers)&&(w.pushLight(fe),fe.castShadow&&w.pushShadow(fe))}),E!==ge&&E.traverseVisible(function(fe){fe.isLight&&fe.layers.test(Y.layers)&&(w.pushLight(fe),fe.castShadow&&w.pushShadow(fe))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),yt=this.localClippingEnabled,rt=ne.init(this.clippingPlanes,yt),rt===!0&&ne.setGlobalState(this.clippingPlanes,Y),N!==null&&xe.render(w.state.shadowsArray,ge,Y);let he=new Set;return E.traverse(function(fe){if(!(fe.isMesh||fe.isPoints||fe.isLine||fe.isSprite))return;let Pe=fe.material;if(Pe)if(Array.isArray(Pe))for(let ze=0;ze<Pe.length;ze++){let Ie=Pe[ze];Xt(Ie,ge,Y,fe),he.add(Ie)}else Xt(Pe,ge,Y,fe),he.add(Pe)}),w=b.pop(),N!==null&&N.renderEnd(),he},this.compileAsync=function(E,Y,ge=null){let he=this.compile(E,Y,ge);return new Promise(fe=>{function Pe(){if(he.forEach(function(ze){let Ne=re.get(ze).currentProgram;(Ne===void 0||Ne.isReady())&&he.delete(ze)}),he.size===0){fe(E);return}setTimeout(Pe,10)}W.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Xi=null;function Eo(E){Xi&&Xi(E)}function Co(){Xn.stop()}function or(){Xn.start()}let Xn=new Qf;Xn.setAnimationLoop(Eo),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(E){Xi=E,ye.setAnimationLoop(E),E===null?Xn.stop():Xn.start()},ye.addEventListener("sessionstart",Co),ye.addEventListener("sessionend",or),this.render=function(E,Y){if(Y!==void 0&&Y.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(E,Y);let ge=ye.enabled===!0&&ye.isPresenting===!0,he=I!==null&&(te===null||ge)&&I.begin(C,te);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(Y),Y=ye.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,Y,te),w=Q.get(E,b.length),w.init(Y),w.state.textureUnits=ie.getTextureUnits(),b.push(w),k.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?pt.setFromArrayCamera(Y):qe.setFromProjectionMatrix(k,Tn,Y.reversedDepth),yt=this.localClippingEnabled,rt=ne.init(this.clippingPlanes,yt),T=$.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let ze=C.xr.getDepthSensingMesh();ze!==null&&ms(ze,Y,-1/0,C.sortObjects)}ms(E,Y,0,C.sortObjects),T.finish(),N!==null&&N.updateLights(w.state.lightsArray),C.sortObjects===!0&&T.sort(Ce,Ge),G=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,G&&Te.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),rt===!0&&ne.beginShadows();let fe=w.state.shadowsArray;if(xe.render(fe,E,Y),rt===!0&&ne.endShadows(),(he&&I.hasRenderPass())===!1){let ze=T.opaque,Ie=T.transmissive;if(w.setupLights(),Y.isArrayCamera){let Ne=Y.cameras;if(Ie.length>0)for(let Ze=0,$e=Ne.length;Ze<$e;Ze++){let at=Ne[Ze];Hh(ze,Ie,E,at)}G&&Te.render(E);for(let Ze=0,$e=Ne.length;Ze<$e;Ze++){let at=Ne[Ze];Gh(T,E,at,at.viewport)}}else Ie.length>0&&Hh(ze,Ie,E,Y),G&&Te.render(E),Gh(T,E,Y)}te!==null&&V===0&&(ie.updateMultisampleRenderTarget(te),ie.updateRenderTargetMipmap(te)),he&&I.end(C),E.isScene===!0&&E.onAfterRender(C,E,Y),Me.resetDefaultState(),K=-1,oe=null,b.pop(),b.length>0?(w=b[b.length-1],ie.setTextureUnits(w.state.textureUnits),rt===!0&&ne.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,N!==null&&N.renderEnd()};function ms(E,Y,ge,he){if(E.visible===!1)return;if(E.layers.test(Y.layers)){if(E.isGroup)ge=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Y);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let ze=Y.isArrayCamera?pt:qe;if(!E.frustumCulled||E.intersectsFrustum(ze)){he&&ve.setFromMatrixPosition(E.matrixWorld).applyMatrix4(k);let Ie=B.update(E),Ne=E.material;Ne.visible&&T.push(E,Ie,Ne,ge,ve.z,null,Y)}}else if(E.isMesh||E.isLine||E.isPoints){let ze=Y.isArrayCamera?pt:qe;if(!E.frustumCulled||E.intersectsFrustum(ze)){let Ie=B.update(E),Ne=E.material;if(he&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ve.copy(E.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),ve.copy(Ie.boundingSphere.center)),ve.applyMatrix4(E.matrixWorld).applyMatrix4(k)),Array.isArray(Ne)){let Ze=Ie.groups;for(let $e=0,at=Ze.length;$e<at;$e++){let He=Ze[$e],ot=Ne[He.materialIndex];ot&&ot.visible&&T.push(E,Ie,ot,ge,ve.z,He,Y)}}else Ne.visible&&T.push(E,Ie,Ne,ge,ve.z,null,Y)}}}let Pe=E.children;for(let ze=0,Ie=Pe.length;ze<Ie;ze++)ms(Pe[ze],Y,ge,he)}function Gh(E,Y,ge,he){let{opaque:fe,transmissive:Pe,transparent:ze}=E;w.setupLightsView(ge),rt===!0&&ne.setGlobalState(C.clippingPlanes,ge),he&&U.viewport(de.copy(he)),fe.length>0&&Ro(fe,Y,ge),Pe.length>0&&Ro(Pe,Y,ge),ze.length>0&&Ro(ze,Y,ge),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function Hh(E,Y,ge,he){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[he.id]===void 0){let He=W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[he.id]=new an(1,1,{generateMipmaps:!0,type:He?Mn:$t,minFilter:Dt,samples:Math.max(4,q.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let Pe=w.state.transmissionRenderTarget[he.id],ze=he.viewport||de;Pe.setSize(ze.z*C.transmissionResolutionScale,ze.w*C.transmissionResolutionScale);let Ie=C.getRenderTarget(),Ne=C.getActiveCubeFace(),Ze=C.getActiveMipmapLevel();C.setRenderTarget(Pe),C.getClearColor(j),le=C.getClearAlpha(),le<1&&C.setClearColor(16777215,.5),C.clear(),G&&Te.render(ge);let $e=C.toneMapping;C.toneMapping=ii;let at=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),w.setupLightsView(he),rt===!0&&ne.setGlobalState(C.clippingPlanes,he),Ro(E,ge,he),ie.updateMultisampleRenderTarget(Pe),ie.updateRenderTargetMipmap(Pe),W.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let ot=0,Lt=Y.length;ot<Lt;ot++){let wt=Y[ot],{object:bt,geometry:Jt,material:ke,group:rn}=wt;if(ke.side===pn&&bt.layers.test(he.layers)){let mt=ke.side;ke.side=Zt,ke.needsUpdate=!0,Wh(bt,ge,he,Jt,ke,rn),ke.side=mt,ke.needsUpdate=!0,He=!0}}He===!0&&(ie.updateMultisampleRenderTarget(Pe),ie.updateRenderTargetMipmap(Pe))}C.setRenderTarget(Ie,Ne,Ze),C.setClearColor(j,le),at!==void 0&&(he.viewport=at),C.toneMapping=$e}function Ro(E,Y,ge){let he=Y.isScene===!0?Y.overrideMaterial:null;for(let fe=0,Pe=E.length;fe<Pe;fe++){let ze=E[fe],{object:Ie,geometry:Ne,group:Ze}=ze,$e=ze.material;$e.allowOverride===!0&&he!==null&&($e=he),Ie.layers.test(ge.layers)&&Wh(Ie,Y,ge,Ne,$e,Ze)}}function Wh(E,Y,ge,he,fe,Pe){N!==null&&fe.isNodeMaterial&&N.setObject(E,fe),E.onBeforeRender(C,Y,ge,he,fe,Pe),E.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),fe.onBeforeRender(C,Y,ge,he,E,Pe),fe.transparent===!0&&fe.side===pn&&fe.forceSinglePass===!1?(fe.side=Zt,fe.needsUpdate=!0,C.renderBufferDirect(ge,Y,he,fe,E,Pe),fe.side=Fi,fe.needsUpdate=!0,C.renderBufferDirect(ge,Y,he,fe,E,Pe),fe.side=pn):C.renderBufferDirect(ge,Y,he,fe,E,Pe),E.onAfterRender(C,Y,ge,he,fe,Pe)}function Xh(E){let Y=0;for(let ge of E)ge.texture!==null&&Y++;return Y}function ar(E,Y,ge){Y.isScene!==!0&&(Y=Re);let he=re.get(E),fe=w.state.lights,Pe=w.state.shadowsArray,ze=fe.state.version,Ie=O.getParameters(E,fe.state,Pe,Y,ge,w.state.lightProbeGridArray),Ne=O.getProgramCacheKey(Ie),Ze=he.programs;he.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?Y.environment:null,he.fog=Y.fog;let $e=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;he.envMap=A.get(E.envMap||he.environment,$e),he.envMapRotation=he.environment!==null&&E.envMap===null?Y.environmentRotation:E.envMapRotation,Ze===void 0&&(E.addEventListener("dispose",nt),Ze=new Map,he.programs=Ze,he.programVariants=new Map);let at=Ze.get(Ne);if(at!==void 0){if(he.currentProgram===at&&he.lightsStateVersion===ze)return Yh(E,Ie),at}else Ie.uniforms=O.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,ge,Ie),E.onBeforeCompile(Ie,C),at=O.acquireProgram(Ie,Ne),Ze.set(Ne,at),he.uniforms=Ie.uniforms;let He=he.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(He.clippingPlanes=ne.uniform),Yh(E,Ie),he.needsLights=up(E),he.lightsStateVersion=ze,he.needsLights&&(He.ambientLightColor.value=fe.state.ambient,He.sunLights.value=fe.state.sun,He.sunLightShadows.value=fe.state.sunShadow,He.directionalLights.value=fe.state.directional,He.directionalLightShadows.value=fe.state.directionalShadow,He.spotLights.value=fe.state.spot,He.spotLightShadows.value=fe.state.spotShadow,He.rectAreaLights.value=fe.state.rectArea,He.ltc_1.value=fe.state.rectAreaLTC1,He.ltc_2.value=fe.state.rectAreaLTC2,He.pointLights.value=fe.state.point,He.pointLightShadows.value=fe.state.pointShadow,He.hemisphereLights.value=fe.state.hemi,He.sunShadowMatrix.value=fe.state.sunShadowMatrix,He.sunShadowCascade.value=fe.state.sunShadowCascade,He.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,He.spotLightMatrix.value=fe.state.spotLightMatrix,He.spotLightMap.value=fe.state.spotLightMap,He.pointShadowMatrix.value=fe.state.pointShadowMatrix),he.numLightProbeGrids=Xh(w.state.lightProbeGridArray),he.currentProgram=at,he.uniformsList=null,at}function lp(E,Y,ge,he,fe){let Pe=re.get(E),ze=Pe.currentProgram.id+","+he+","+fe,Ie=Pe.programVariants.get(ze);return Ie===void 0?(Ie=ar(E,Y,ge),Pe.programVariants.set(ze,Ie)):(Pe.currentProgram=Ie,Pe.uniformsList=null,Pe.outputColorSpace=he,Pe.toneMapping=fe),Ie}function qh(E){if(E.uniformsList===null){let Y=E.currentProgram.getUniforms();E.uniformsList=qs.seqWithValue(Y.seq,E.uniforms)}return E.uniformsList}function Yh(E,Y){let ge=re.get(E);ge.outputColorSpace=Y.outputColorSpace,ge.batching=Y.batching,ge.batchingColor=Y.batchingColor,ge.instancing=Y.instancing,ge.instancingColor=Y.instancingColor,ge.instancingMorph=Y.instancingMorph,ge.skinning=Y.skinning,ge.morphTargets=Y.morphTargets,ge.morphNormals=Y.morphNormals,ge.morphColors=Y.morphColors,ge.morphTargetsCount=Y.morphTargetsCount,ge.numClippingPlanes=Y.numClippingPlanes,ge.numIntersection=Y.numClipIntersection,ge.vertexAlphas=Y.vertexAlphas,ge.vertexTangents=Y.vertexTangents,ge.toneMapping=Y.toneMapping}function cp(E,Y,ge,he,fe){Y.isScene!==!0&&(Y=Re),ie.resetTextureUnits();let Pe=Y.fog,ze=he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial?Y.environment:null,Ie=te===null?C.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:lt.workingColorSpace,Ne=he.isMeshStandardMaterial||he.isMeshLambertMaterial&&!he.envMap||he.isMeshPhongMaterial&&!he.envMap,Ze=A.get(he.envMap||ze,Ne),$e=he.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,at=!!ge.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),He=!!ge.morphAttributes.position,ot=!!ge.morphAttributes.normal,Lt=!!ge.morphAttributes.color,wt=ii;he.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(wt=C.toneMapping);let bt=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,Jt=bt!==void 0?bt.length:0,ke=re.get(he),rn=w.state.lights;if(rt===!0&&(yt===!0||E!==oe)){let Tt=E===oe&&he.id===K;ne.setState(he,E,Tt)}let mt=!1,qi=!1;he.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==rn.state.version||fe.isBatchedMesh&&ke.batching===!1||!fe.isBatchedMesh&&ke.batching===!0||fe.isBatchedMesh&&ke.batchingColor===!0&&fe._colorsTexture===null||fe.isBatchedMesh&&ke.batchingColor===!1&&fe._colorsTexture!==null||fe.isInstancedMesh&&ke.instancing===!1||!fe.isInstancedMesh&&ke.instancing===!0||fe.isSkinnedMesh&&ke.skinning===!1||!fe.isSkinnedMesh&&ke.skinning===!0||fe.isInstancedMesh&&ke.instancingColor===!0&&fe.instanceColor===null||fe.isInstancedMesh&&ke.instancingColor===!1&&fe.instanceColor!==null||fe.isInstancedMesh&&ke.instancingMorph===!0&&fe.morphTexture===null||fe.isInstancedMesh&&ke.instancingMorph===!1&&fe.morphTexture!==null||ke.envMap!==Ze||he.fog===!0&&ke.fog!==Pe||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ne.numPlanes||ke.numIntersection!==ne.numIntersection)||ke.vertexAlphas!==$e||ke.vertexTangents!==at||ke.morphTargets!==He||ke.morphNormals!==ot||ke.morphColors!==Lt||ke.morphTargetsCount!==Jt||ke.numLightProbeGrids!==Xh(w.state.lightProbeGridArray)?mt=!0:(ke.outputColorSpace!==Ie||ke.toneMapping!==wt)&&(qi=!0):(mt=!0,ke.__version=he.version);let Kt=ke.currentProgram;(mt===!0||qi===!0)&&(Kt=qi===!0?lp(he,Y,fe,Ie,wt):ar(he,Y,fe),N&&he.isNodeMaterial&&N.onUpdateProgram(he,Kt,ke));let Po=!1,wi=!1,Yi=!1,ht=Kt.getUniforms(),Gt=ke.uniforms;if(U.useProgram(Kt.program)&&(Po=!0,wi=!0,Yi=!0),he.id!==K&&(K=he.id,wi=!0),Po||oe!==E){U.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ht.setValue(R,"projectionMatrix",E.projectionMatrix),ht.setValue(R,"viewMatrix",E.matrixWorldInverse);let Bt=ht.map.cameraPosition;Bt!==void 0&&Bt.setValue(R,_e.setFromMatrixPosition(E.matrixWorld)),q.logarithmicDepthBuffer&&ht.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&ht.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),oe!==E&&(oe=E,wi=!0,Yi=!0)}if(ke.needsLights&&(rn.state.sunShadowMap.length>0&&ht.setValue(R,"sunShadowMap",rn.state.sunShadowMap,ie),rn.state.directionalShadowMap.length>0&&ht.setValue(R,"directionalShadowMap",rn.state.directionalShadowMap,ie),rn.state.spotShadowMap.length>0&&ht.setValue(R,"spotShadowMap",rn.state.spotShadowMap,ie),rn.state.pointShadowMap.length>0&&ht.setValue(R,"pointShadowMap",rn.state.pointShadowMap,ie)),fe.isSkinnedMesh){ht.setOptional(R,fe,"bindMatrix"),ht.setOptional(R,fe,"bindMatrixInverse");let Tt=fe.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),ht.setValue(R,"boneTexture",Tt.boneTexture,ie))}fe.isBatchedMesh&&(ht.setOptional(R,fe,"batchingTexture"),ht.setValue(R,"batchingTexture",fe._matricesTexture,ie),ht.setOptional(R,fe,"batchingIdTexture"),ht.setValue(R,"batchingIdTexture",fe._indirectTexture,ie),ht.setOptional(R,fe,"batchingColorTexture"),fe._colorsTexture!==null&&ht.setValue(R,"batchingColorTexture",fe._colorsTexture,ie));let Dn=ge.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&F.update(fe,ge,Kt),(wi||ke.receiveShadow!==fe.receiveShadow)&&(ke.receiveShadow=fe.receiveShadow,ht.setValue(R,"receiveShadow",fe.receiveShadow)),(he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial)&&he.envMap===null&&Y.environment!==null&&(Gt.envMapIntensity.value=Y.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=Rv()),wi){if(ht.setValue(R,"toneMappingExposure",C.toneMappingExposure),ke.needsLights&&hp(Gt,Yi),Pe&&he.fog===!0&&X.refreshFogUniforms(Gt,Pe),X.refreshMaterialUniforms(Gt,he,ce,se,w.state.transmissionRenderTarget[E.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Tt=_,Bt=0;for(let qn of w.state.lightProbeGridArray)qn.texture!==null&&(Tt.textures[Bt]=qn.texture,Tt.min[Bt]=qn.boundingBox.min,Tt.max[Bt]=qn.boundingBox.max,Tt.resolution[Bt]=qn.resolution,Tt.intensity[Bt]=qn.intensity,Bt++);for(let qn in Tt)Tt[qn].length=Bt;Gt.probesSH.value=Tt.textures,Gt.probesMin.value=Tt.min,Gt.probesMax.value=Tt.max,Gt.probesResolution.value=Tt.resolution,Gt.probesIntensity.value=Tt.intensity}qs.upload(R,qh(ke),Gt,ie)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(qs.upload(R,qh(ke),Gt,ie),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&ht.setValue(R,"center",fe.center),ht.setValue(R,"modelViewMatrix",fe.modelViewMatrix),ht.setValue(R,"normalMatrix",fe.normalMatrix),ht.setValue(R,"modelMatrix",fe.matrixWorld),he.uniformsGroups!==void 0){let Tt=he.uniformsGroups;for(let Bt=0,qn=Tt.length;Bt<qn;Bt++){let Jh=Tt[Bt];Ee.update(Jh,Kt),Ee.bind(Jh,Kt)}}return Kt}function hp(E,Y){E.ambientLightColor.needsUpdate=Y,E.sunLights.needsUpdate=Y,E.sunLightShadows.needsUpdate=Y,E.directionalLights.needsUpdate=Y,E.directionalLightShadows.needsUpdate=Y,E.pointLights.needsUpdate=Y,E.pointLightShadows.needsUpdate=Y,E.spotLights.needsUpdate=Y,E.spotLightShadows.needsUpdate=Y,E.rectAreaLights.needsUpdate=Y,E.hemisphereLights.needsUpdate=Y}function up(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(E,Y,ge){let he=re.get(E);he.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),re.get(E.texture).__webglTexture=Y,re.get(E.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:ge,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Y){let ge=re.get(E);ge.__webglFramebuffer=Y,ge.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(E,Y=0,ge=0){te=E,ae=Y,V=ge;let he=null,fe=!1,Pe=!1;if(E){let Ie=re.get(E);if(Ie.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(R.FRAMEBUFFER,Ie.__webglFramebuffer),de.copy(E.viewport),pe.copy(E.scissor),Ae=E.scissorTest,U.viewport(de),U.scissor(pe),U.setScissorTest(Ae),K=-1;return}else if(Ie.__webglFramebuffer===void 0)ie.setupRenderTarget(E);else if(Ie.__hasExternalTextures)ie.rebindTextures(E,re.get(E.texture).__webglTexture,re.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let $e=E.depthTexture;if(Ie.__boundDepthTexture!==$e){if($e!==null&&re.has($e)&&(E.width!==$e.image.width||E.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(E)}}let Ne=E.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Pe=!0);let Ze=re.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ze[Y])?he=Ze[Y][ge]:he=Ze[Y],fe=!0):E.samples>0&&ie.useMultisampledRTT(E)===!1?he=re.get(E).__webglMultisampledFramebuffer:Array.isArray(Ze)?he=Ze[ge]:he=Ze,de.copy(E.viewport),pe.copy(E.scissor),Ae=E.scissorTest}else de.copy(Ue).multiplyScalar(ce).round(),pe.copy(We).multiplyScalar(ce).round(),Ae=Xe;if(ge!==0&&(he=D),U.bindFramebuffer(R.FRAMEBUFFER,he)&&U.drawBuffers(E,he),U.viewport(de),U.scissor(pe),U.setScissorTest(Ae),fe){let Ie=re.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ie.__webglTexture,ge)}else if(Pe){let Ie=Y;for(let Ne=0;Ne<E.textures.length;Ne++){let Ze=re.get(E.textures[Ne]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ne,Ze.__webglTexture,ge,Ie)}}else if(E!==null&&ge!==0){let Ie=re.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ie.__webglTexture,ge)}K=-1};function Zh(E){let Y=re.get(E);return(Y.__readFormat!==E.format||Y.__readType!==E.type)&&(Y.__readFormat=E.format,Y.__readType=E.type,Y.__formatReadable=q.textureFormatReadable(E.format),Y.__typeReadable=q.textureTypeReadable(E.type)),Y}this.readRenderTargetPixels=function(E,Y,ge,he,fe,Pe,ze,Ie=0){if(!(E&&E.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(Ne=Ne[ze]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let Ze=U.getBoundFramebuffer(R.READ_FRAMEBUFFER);U.bindFramebuffer(R.READ_FRAMEBUFFER,Ne);try{let $e=E.textures[Ie],at=$e.format,He=$e.type;E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ie);let ot=Zh($e);if(ot.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=E.width-he&&ge>=0&&ge<=E.height-fe&&R.readPixels(Y,ge,he,fe,we.convert(at),we.convert(He),Pe)}finally{U.bindFramebuffer(R.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(E,Y,ge,he,fe,Pe,ze,Ie=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(Ne=Ne[ze]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(Y>=0&&Y<=E.width-he&&ge>=0&&ge<=E.height-fe){let Ze=U.getBoundFramebuffer(R.READ_FRAMEBUFFER);U.bindFramebuffer(R.READ_FRAMEBUFFER,Ne);let $e=E.textures[Ie],at=$e.format,He=$e.type;E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ie);let ot=Zh($e);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Lt),R.bufferData(R.PIXEL_PACK_BUFFER,Pe.byteLength,R.STREAM_READ),R.readPixels(Y,ge,he,fe,we.convert(at),we.convert(He),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),U.bindFramebuffer(R.READ_FRAMEBUFFER,Ze);let wt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await yf(R,wt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Lt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Pe),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(Lt),R.deleteSync(wt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Y=null,ge=0){let he=Math.pow(2,-ge),fe=Math.floor(E.image.width*he),Pe=Math.floor(E.image.height*he),ze=Y!==null?Y.x:0,Ie=Y!==null?Y.y:0;ie.setTexture2D(E,0),U.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,ge,0,0,ze,Ie,fe,Pe),U.unbindTexture()},this.copyTextureToTexture=function(E,Y,ge=null,he=null,fe=0,Pe=0){let ze,Ie,Ne,Ze,$e,at,He,ot,Lt,wt=E.isCompressedTexture?E.mipmaps[Pe]:E.image;if(ge!==null)ze=ge.max.x-ge.min.x,Ie=ge.max.y-ge.min.y,Ne=ge.isBox3?ge.max.z-ge.min.z:1,Ze=ge.min.x,$e=ge.min.y,at=ge.isBox3?ge.min.z:0;else{let ht=Math.pow(2,-fe);ze=Math.floor(E.width*ht),Ie=Math.floor(E.height*ht),E.isDataArrayTexture?Ne=wt.depth:E.isData3DTexture?Ne=Math.floor(wt.depth*ht):Ne=1,Ze=0,$e=0,at=0}he!==null?(He=he.x,ot=he.y,Lt=he.z):(He=0,ot=0,Lt=0);let bt=we.convert(Y.format),Jt=we.convert(Y.type),ke;Y.isData3DTexture?(ie.setTexture3D(Y,0),ke=R.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ie.setTexture2DArray(Y,0),ke=R.TEXTURE_2D_ARRAY):(ie.setTexture2D(Y,0),ke=R.TEXTURE_2D),U.activeTexture(R.TEXTURE0),U.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,Y.flipY),U.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),U.pixelStorei(R.UNPACK_ALIGNMENT,Y.unpackAlignment);let rn=U.getParameter(R.UNPACK_ROW_LENGTH),mt=U.getParameter(R.UNPACK_IMAGE_HEIGHT),qi=U.getParameter(R.UNPACK_SKIP_PIXELS),Kt=U.getParameter(R.UNPACK_SKIP_ROWS),Po=U.getParameter(R.UNPACK_SKIP_IMAGES);U.pixelStorei(R.UNPACK_ROW_LENGTH,wt.width),U.pixelStorei(R.UNPACK_IMAGE_HEIGHT,wt.height),U.pixelStorei(R.UNPACK_SKIP_PIXELS,Ze),U.pixelStorei(R.UNPACK_SKIP_ROWS,$e),U.pixelStorei(R.UNPACK_SKIP_IMAGES,at);let wi=E.isDataArrayTexture||E.isData3DTexture,Yi=Y.isDataArrayTexture||Y.isData3DTexture;if(E.isDepthTexture){let ht=re.get(E),Gt=re.get(Y),Dn=re.get(ht.__renderTarget),Tt=re.get(Gt.__renderTarget);U.bindFramebuffer(R.READ_FRAMEBUFFER,Dn.__webglFramebuffer),U.bindFramebuffer(R.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Bt=0;Bt<Ne;Bt++)wi&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,re.get(E).__webglTexture,fe,at+Bt),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,re.get(Y).__webglTexture,Pe,Lt+Bt)),R.blitFramebuffer(Ze,$e,Ze+ze,$e+Ie,He,ot,He+ze,ot+Ie,R.DEPTH_BUFFER_BIT,R.NEAREST);U.bindFramebuffer(R.READ_FRAMEBUFFER,null),U.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(fe!==0||E.isRenderTargetTexture||re.has(E)){let ht=re.get(E),Gt=re.get(Y);U.bindFramebuffer(R.READ_FRAMEBUFFER,z),U.bindFramebuffer(R.DRAW_FRAMEBUFFER,J);for(let Dn=0;Dn<Ne;Dn++)wi?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ht.__webglTexture,fe,at+Dn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ht.__webglTexture,fe),Yi?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Gt.__webglTexture,Pe,Lt+Dn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Gt.__webglTexture,Pe),fe!==0?R.blitFramebuffer(Ze,$e,Ze+ze,$e+Ie,He,ot,He+ze,ot+Ie,R.COLOR_BUFFER_BIT,R.NEAREST):Yi?R.copyTexSubImage3D(ke,Pe,He,ot,Lt+Dn,Ze,$e,ze,Ie):R.copyTexSubImage2D(ke,Pe,He,ot,Ze,$e,ze,Ie);U.bindFramebuffer(R.READ_FRAMEBUFFER,null),U.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Yi?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(ke,Pe,He,ot,Lt,ze,Ie,Ne,bt,Jt,wt.data):Y.isCompressedArrayTexture?R.compressedTexSubImage3D(ke,Pe,He,ot,Lt,wt.width,wt.height,Ne,bt,wt.data):R.texSubImage3D(ke,Pe,He,ot,Lt,ze,Ie,Ne,bt,Jt,wt):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Pe,He,ot,ze,Ie,bt,Jt,wt.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Pe,He,ot,wt.width,wt.height,bt,wt.data):R.texSubImage2D(R.TEXTURE_2D,Pe,He,ot,ze,Ie,bt,Jt,wt);U.pixelStorei(R.UNPACK_ROW_LENGTH,rn),U.pixelStorei(R.UNPACK_IMAGE_HEIGHT,mt),U.pixelStorei(R.UNPACK_SKIP_PIXELS,qi),U.pixelStorei(R.UNPACK_SKIP_ROWS,Kt),U.pixelStorei(R.UNPACK_SKIP_IMAGES,Po),Pe===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&R.generateMipmap(ke),U.unbindTexture()},this.initRenderTarget=function(E){re.get(E).__webglFramebuffer===void 0&&ie.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ie.setTextureCube(E,0):E.isData3DTexture?ie.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ie.setTexture2DArray(E,0):ie.setTexture2D(E,0),U.unbindTexture()},this.resetState=function(){ae=0,V=0,te=null,U.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};function hd(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Mt;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=cd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][u]);let p=cd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function cd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?en:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ct(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<t;p++){let y=h.getComponent(u,p);a.setComponent(u+f,p,y)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Pv=new Float64Array(1),UM=new Int32Array(Pv.buffer);var ud=[[-510,-300],[-255,-238],[-152,-210],[-45,-189],[9,-169],[73,-130],[97,-101],[108,-95],[140,-103],[109,-51],[92,-43],[90,-38],[89,31],[72,56],[68,65],[67,77],[68,96],[74,158],[76,177],[109,268],[190,390],[72,495],[-490,560]],Iv=[[106,-77],[105,-69],[99,-59],[90,-51],[81,-44],[81,-24],[81,28],[78,34],[64,55],[62,73],[62,88],[69,151]],po=[[68,180],[56,84],[57,66],[62,32],[61,25],[56,10],[56,-6],[62,-28],[61,-44],[78,-48],[90,-55],[99,-65],[102,-75],[100,-84],[95,-90],[-3,-162],[-64,-184]],mo=[[104,-77,146,-77],[146,-77,170.5,-64.7]],go=[[146,-77,4.35],[170.5,-64.7,6.5]],hs={x:78.8,z:-20.16,yaw:.499,pitch:.018};function fd(i){let e=Math.min(31,1.79-(120.77-hs.x)*Math.tan(i-.081));return{...hs,z:e,yaw:i-.041}}function Fl(i,e,[t,n,s,r]){let o=s-t,a=r-n,c=Math.max(0,Math.min(1,((i-t)*o+(e-n)*a)/(o*o+a*a)));return Math.hypot(i-t-o*c,e-n-a*c)}function Lv(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[o,a]=t[s],[c,l]=t[r];a>e!=l>e&&i<(c-o)*(e-a)/(l-a)+o&&(n=!n)}return n}var Dv=[[-210,-100],[61,-100],[87,-93],[101,-85],[106,-78],...Iv,[-210,151]];function dd(){let i=[],e=[[0,0,5.55]],t=(c,l,h,f)=>i.push([c,l,h*.5+.32,f*.5+.32]),n=(c,l,h)=>e.push([c,l,h+.3]);function s(c,l){return!Lv(c,l,Dv)&&!mo.some(h=>Fl(c,l,h)<1.48)&&!go.some(([h,f,u])=>Math.hypot(c-h,l-f)<u-.38)?!1:r(c,l)}function r(c,l){return!i.some(([h,f,u,d])=>Math.abs(c-h)<u&&Math.abs(l-f)<d)&&!e.some(([h,f,u])=>(c-h)**2+(l-f)**2<u*u)}function o(c,l,h,f){let u=Math.max(1,Math.ceil(Math.hypot(h,f)/.18));for(let d=1;d<=u;d++)if(!r(c+h*d/u,l+f*d/u))return(d-1)/u;return 1}function a(c,l,h){let f=Math.max(1,Math.ceil(Math.hypot(l,h)/.14));l/=f,h/=f;for(let u=0;u<f;u++)s(c.x+l,c.z+h)?(c.x+=l,c.z+=h):s(c.x+l,c.z)?c.x+=l:s(c.x,c.z+h)&&(c.z+=h)}return{block:t,round:n,valid:s,move:a,sight:o}}var Js=`
 const vec4 deepX=vec4(.234,.372,.478,.303),deepZ=vec4(.12,-.052,.266,-.288);
 const vec4 deepA=vec4(.146,.093,.074,.054),deepP=vec4(1.,3.,5.,.4);
 const vec4 chopX=vec4(.812,1.12,.739,1.64),chopZ=vec4(-.238,.545,.73,.14);
 const vec4 chopA=vec4(.065,.041,.031,.023),chopP=vec4(.4,5.,.9,2.2);
 vec4 oceanPhase(vec2 p,float t,vec4 kx,vec4 kz,vec4 offsets){
  vec4 k=sqrt(kx*kx+kz*kz);
  vec4 cycles=floor(sqrt(9.81*k)*(2400./6.2831853)+.5);
  return kx*p.x+kz*p.y+fract(t/2400.*cycles)*6.2831853+offsets;
 }
 float crest(vec4 amplitude,vec4 s){return dot(amplitude,s+.17*(s*s-.5));}
 float breakers(vec2 p,float t){
  return crest(deepA,sin(oceanPhase(p,t,deepX,deepZ,deepP)))+
         crest(chopA,sin(oceanPhase(p,t,chopX,chopZ,chopP)));
 }
`;var{sin:ki,cos:Ol,abs:md,exp:Uv,pow:Nv,min:Ks,max:xo}=Math,Ah=(i,e)=>Math.sign(i)*Nv(md(i),e);function pd(i,e,t){let n=new Wr(1,e?t?17:23:10,e?t?11:14:7),s=n.attributes.position,r=[],o=new Be,a=new H;for(let c=0;c<s.count;c++){a.fromBufferAttribute(s,c);let{x:l,y:h,z:f}=a;l=Ah(l,.79),f=Ah(f,.72),h=Ah(h,.8);let u=l*.95+f*.37+h*.36,d=f*.93-l*.43,p=Uv(-md(ki(3.1*u+.38*ki(d*4.6)+i))*11),y=.082*ki(4.1*l+8*f+i)*Ol(6*h+1.9*i)+.045*Ol(13*h+l*5+i+7*f),m=.09*ki(5*f-h*4+i)+.06*l-.066*f,g=1+y-.098*p,v=.62+.05*ki(i*1.8);s.setXYZ(c,l*g+.072*h,Ks(h*.89,v+h*.14)+m+y-.065*p,f*g+.065*ki(i+h*4)),o.setHex([8618366,7695720,6907749,8353132,8090475,8617592][i]),o.multiplyScalar(xo(.25,.79+.28*h+1.12*y-.32*p)).toArray(r,c*3)}return n.computeVertexNormals(),n.setAttribute("color",new je(r,3)),n}function Fv(i,e){let t=Uint8Array.from({length:110592},()=>e()*256),n=new Ri(t,48,48,48);n.format=Mi,n.magFilter=ut,n.minFilter=Dt,n.wrapS=n.wrapT=n.wrapR=Yt,n.generateMipmaps=!0,n.needsUpdate=!0;let s=new zt({vertexColors:!0,roughness:.79});return s.onBeforeCompile=r=>{r.uniforms.screeTime=i,r.uniforms.crystal={value:n},r.vertexShader=Js+`varying vec3 littoral;
   varying vec2 strand;
   uniform float screeTime;
  `+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   littoral=(instanceMatrix*vec4(position,1.)).xyz;
   float now=breakers(littoral.xz,screeTime);
   float recent=breakers(littoral.xz,screeTime-.86);
   strand=vec2(now,max(now,recent-.057));`),r.fragmentShader=`varying vec3 littoral;
   varying vec2 strand;
   uniform highp sampler3D crystal;
   float stoneNoise(vec3 p){return texture(crystal,p).r-.5;}
  `+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 rP=littoral;
    float oxide=stoneNoise(rP*.038);
    float crust=stoneNoise(rP*.226);
    float grit=stoneNoise(rP*1.47);
    float salt=stoneNoise(rP*4.76);
    // Two crossing joint sets, dragged along the local sediment bed.
    vec2 j=vec2(dot(rP,vec3(2.78,1.04,-1.68)),dot(rP,vec3(.76,4.16,1.32)));
    j+=vec2(1.,.32)*(oxide+.146*crust+.036*grit);
    vec2 line=abs(sin(j)),pixel=max(fwidth(j),vec2(.015));
    vec2 fissure=(1.-smoothstep(vec2(.014),vec2(.054)+pixel,line))/(1.+12.*pixel);
    float vein=max(fissure.x,fissure.y*.66)*smoothstep(-.37,.08,crust+oxide);
    float elevation=rP.y+2.7+.17*oxide+.091*crust+.047*grit;
    float waterline=elevation-strand.x;
    float wet=1.-smoothstep(.08,.58,elevation-strand.y);
    float wash=1.-smoothstep(-.012,.102,waterline);
    float film=max(wash,.68*wet+.24*(1.-smoothstep(.06,.33,waterline)));
    float weed=wet*smoothstep(.02,.43,oxide+.65*crust+grit*.49);
    float seams=.29*oxide+.35*crust+.47*grit+.55*salt;
    vec3 nWorld=transformDirectionByInverseViewMatrix(normalize(vNormal),viewMatrix);
    float pool=smoothstep(.82,.98,nWorld.y)*smoothstep(.07,.18,crust*.16-oxide)*smoothstep(-.01,.24,elevation);
    float barnacles=smoothstep(.25,.49,grit+salt*.32)*smoothstep(.01,.26,elevation)*(1.-smoothstep(.25,.95,elevation));
    diffuseColor.rgb*=max(.14,1.+seams-.8*vein-.56*wet);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.046,.06,.017)*(.88+seams),weed*.82);
    diffuseColor.rgb+=vec3(.188,.161,.117)*barnacles;
    diffuseColor.rgb*=1.-.62*pool;
    diffuseColor.rgb+=vec3(.25,.304,.319)*(1.-smoothstep(0.,.048,abs(waterline)))*smoothstep(-.22,.31,crust+grit);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
    roughnessFactor=mix(roughnessFactor+.105*grit-.635*film+.087*weed,.081,pool);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
    float relief=.21*crust+.115*grit+.066*salt-.31*vein+.095*barnacles;
    vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
    vec3 s1=cross(dy,normal),s2=cross(normal,dx);
    float det=dot(dx,s1);
    vec3 reliefSlope=dFdx(relief)*s1+dFdy(relief)*s2;
    normal=normalize(normal-.011*reliefSlope*sign(det)/max(abs(det),.000018));
    normal=normalize(mix(normal,mat3(viewMatrix)*vec3(0.,1.,0.),pool));`)},s}function gd(i,e,t,{clock:n=new gt(0)}={}){let s=773541,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,o=Fv(n,r),a=[],c=[],l=512,h=1024,f=new Uint8Array(l*h),u=(v,S,_,T,w)=>{let x=Ol(w),b=ki(w),I=(v-52)*4,C=(S+118)*4,L=Math.ceil((xo(_,T)+2.2)*4);for(let N=xo(0,Math.floor(C)-L);N<=Ks(h-1,C+L);N++)for(let D=xo(0,Math.floor(I)-L);D<=Ks(l-1,I+L);D++){let z=(D+.5-I)*.25,J=(N+.5-C)*.25,ae=(Math.sqrt(((x*z-b*J)/_)**2+((b*z+x*J)/T)**2)-1)*Ks(_,T),V=N*l+D;f[V]=xo(f[V],Ks(255,Math.round(191.25-85*ae)))}};e.forEach((v,S)=>{let _=pd(S,!1,t),T=pd(S,!0,t),w=[[],[],[],[]];for(let[x,b]of v){let I=new H,C=new dn,L=new H;x.decompose(I,C,L);let{x:N,z:D}=I;if(N>85&&N<100&&D>-38&&D<30){let ae=St.smoothstep(N,85,89)*(1-St.smoothstep(N,95,100));L.y*=1-.64*ae,I.y-=.2*ae;let V=new An().setFromQuaternion(C,"YXZ");V.x*=.45,V.z*=.36,C.setFromEuler(V),x.compose(I,C,L)}let z=Math.atan2(-x.elements[2],x.elements[0]);I.y+L.y*.9>-2.84&&u(N,D,L.x*.925,L.z*.925,z);let J=N>92&&D<-32&&D>-110?N>124?3:0:D>-45&&D<45&&N>74?1:2;if(w[J].push([x,b]),N>72&&D>-105&&D<53&&L.x>.94)for(let ae=0;ae<(t?2:4);ae++){let V=r()*Math.PI*2,te=.06+r()*.28,K=N+Ol(V)*L.x,oe=D+ki(V)*L.z,de=new Ot;de.position.set(K,-2.77+r()*.17,oe),de.scale.set(te*1.6,te*.72,te),de.rotation.set(r(),r()*3,r()*.33),de.updateMatrix(),c.push([de.matrix,new Be().setScalar(.36+r()*.74)])}}w.forEach((x,b)=>{if(!x.length)return;let I=new vn(_,o,x.length);I.name="Littoral basalt",I.userData.reef=!0,x.forEach(([C,L],N)=>{I.setMatrixAt(N,C),I.setColorAt(N,L)}),I.computeBoundingSphere(),I.boundingSphere.radius+=3,I.receiveShadow=!0,I.castShadow=b!==2,i.add(I),b!==2&&a.push({mesh:I,coarse:_,fine:T,i:b})})});let d=new is(1,0),p=[];for(let v=0;v<d.attributes.position.count;v++){let S=.13+.046*d.attributes.position.getY(v);p.push(S,S*.95,S*.91)}d.setAttribute("color",new je(p,3));let y=new vn(d,o,c.length);c.forEach(([v,S],_)=>{y.setMatrixAt(_,v),y.setColorAt(_,S)}),y.name="Tide pebbles",y.receiveShadow=!0,i.add(y);let m=new Nt(f,l,h,Mi);return m.magFilter=m.minFilter=ut,m.needsUpdate=!0,Object.assign((v,S)=>{let{x:_,z:T}=v.position,w=Math.hypot(Math.max(0,97-_,_-159),Math.max(0,-103-T,T+32)),x=Math.hypot(Math.max(0,85-_),Math.max(0,Math.abs(T)-40)),b=Math.hypot(Math.max(0,124-_,_-151),Math.max(0,-70-T,T+29));for(let I of a){let L=(I.i===1?x:I.i===3?b:w)<(t?11:24)*S+(I.mesh.geometry===I.fine?5:0);I.mesh.geometry=L?I.fine:I.coarse}y.visible=Ks(x,w)<(t?35:58)*S},{field:m})}var Ov="aGrceVJv8nhjYPWDX3f3iHNS8oZ0Yvh5d3T2cXdy8ZNocPtzcH39dntu/XJ6ev5ra3D6k3pq+45ve/yMe3b9gml22LhoWOSiVmvvp3dv7bloY/WsdFf0qmZ58LJ3ePWzcWP5nmxu+q97aPupd3H8pl14+Klue/upeXv8mnl4/baFWPVzhVn2lIRq+XqIa/yPi3v3b4d1/nGCdfaWhXn9jaFb6Y+YWvWBknntgady8YKUbfl3mXf7e5Jp+JaWd/qRg03osqNU4LiJduezqXPktYle8KyHdvKwnl3yraBv86eBYfmrhW/7ppFg+K2Sbfqsg3r+pYN5+beMev2wk3n2qU2H7ZNdivaYdovpgHCL9pdghee7eYnqtGCH9bV2hvSuWKbfolub7adzrumNd7Xhu2Cc8YR3nvaDaqD0oHil8bJngvtxY471d2mE+4tskPyPeYb8cHiC/YZ0kPl2eI38j2WD+6lxh/ywd4j9nnuB/bFmkPmsb5b4rnuP+q94n/mnh4raoZCL7aeJiPOMiI/ztoux64yHofaIhp7nuYuo8qqwiOqQrY7ltqCv3LOgoeyppYj0ip6d7HulhO+0m5zztoeC/XmEkvt3hYb8j4KU+5KUhPpxk5H0d5SE+ZGSlviWhYP5oYWE+7eEjvyohp73qJGF/KqlfviqkJP5tp2O9qliYcDUZ1LY21Bw2tZzbdziZV3p0XlX6NpdcujWdnflzl9m8cZxZu/HfmHzxnpp8N5fd/LMbXbw1Hl58sV4e/Dhp2XI1Ylx09WHStjXmHTe3IZj5dSgYOPViHjp4Jx26deKWvLRhm7zxIV88MSJdfPflWbvzKhr8MGUdvHDonjz02GUxtxtrtXZU4ze2HiR2tNfiOzbY6LmyXaL5tx7o+jcXYnzymyG8sNjmvDGcJHw1HyH88B8i/Lde5Xww3ij8syUi7XYmZHV1Iys3dazltjZkIzmz4yu6c+uhefVnpzm1ImH8MSMivDfiZTzy4qg8MuWhfLLpozzzJuV8NGWpO/PaWr3z3Vk+Mpxc/vEc3T61Hpu+bp6avrbe3L6x31y/dFrevjBdHz6yml5+Nl2e/7Zfnn4xXt7/sl8evzPfn7644Jo+8WEcfvFhmz51YN0/NyOafnGiXb9zo9y982adPjNh3r3yoV7/ceHfPjWgn3+0416+sGWevrDi3r92JN7+t1sg/nBdIP9xWqD+NhygvvSeIP3xX2B/MN7gvnTeoT+1G6L+MpvmPjOdI37w3OL+9h9ivzDeov6z3qW98N8lPnag4L4woSF/cqChffQg4P92oWL+cOGivzbgY/8zoOc+MeNgf3GjIP81pKE98CXhfnYjIj5z4qT+tKXjfrLk5T20C/Xl5uPwBQUOJjM6l/3XldXcnJyfd3GnraxoKAHFYoXzR0JCVBQcXNwCyVHTXt7X01yLzkKIjY2mcyMHBnEP/rb0sbI56zztpOAEhg3tqYZlIuUmkNzXkVvt7mPj6Sk0pCQlIGCAQghNpyKxBo4OhOOFlJwbbOyooISFRs50iMsbN2clIuIFBkaOtfM8EVZc3NzV3J81sbdtpGBAgIENDQawBseVlZxVQsLJXau9+/3TU1xcA4PLjacmUSoWXlvuu3zzs3OztOfkIABCiu2EBwbODaXzB8X+r3fm8+PhhIGNpKSgREBCAopKTgaGzk4IznmU2Vts6OCghQ5PDw9JHRuPdAgIAIMGUVh+szR0dt6Xl9fQ3nHx5e2kQICAQUjLjgZGjtiV10JCwokbPqs9npUQkJUDg4jNp2ZFkRdb76ayfHk4eXl59+VhAEKK5UTRlxeYTs4idi9vrnPi4uGAVA5mJgEAQhQCS0sIzk8HzwlL/nvv7e0hoKCGT58c3d7dz0KCgoFGA0PcrH85M7f+fnx9u+r48fVn5ERBQgDDycvNR08Ly/lQ1BQVHR/+uzsWQkFBQUNDA0undTBw5q42cfOPR/IzNnn89+mTFQtN9KHXHpiDwoinba+raSLxcJEAw8mO5ZDUVAJcHAPIzk8cnB835u9to+GghI9YW97e7r0CiVUUAwPJQ8nN93k5/v62drx5MrLy96dlAIFBlJTYmGuXWN0PtnsXU5fZ3742czhQ1EJDw4OVXaf0sPP3tbRzdnMxMDH1szmvK6qTHEtLjlVVQ9VVXBos7amoozFFQJSV1dif7RMUVZwcFVyPDx4dnzz37aTj8qiqHtvt7vv58lWcGASAw8lD2JsfuTn+NzZ3D3CyeHr89QgBSJ2rk5lv+7p7VRy/PTq6fe69OXN2c3hXV9fU1dzf//t9e/2+dnx5cnDyvL529qeNUVEUSUtMg8PDw8PYW2zuYeCEggKCmJlTWRrrqhMU3Fxc3N6eDwvP+ffn5uLyqSqu7+5rejjR4fEGhIIJHVlZ2+64+fZ3NzZ5cnl4eHhHg0iL7z8rru7r+nrYne79OzhWh49mvHxzeXh4+1dX3t+uu72uu7s8fHk4+f2/fbP3t6ZmYwBCywuDw8PDw8vs5OWpoIBCAolLC9ga7Kq4qtOTWV7X197X3d88fmf0ouEhu3//fzMjcoXGhobQU1tb7+//e3o6+f5+Hns6uHhyc1ZQm2y/f67u7urquv9b67q7OpSDg052M3Z5eLL2/b3935+6uzwrOHx287J5vH06urx09Obq0AJJSw1Dw8PcGwzlZSHgkACIiUlKm6xuaTi7a5Pe2buuq6uRfH4+N7TxRTEvPzxjhOJwTg8PGNPZ7+/u/fv7eTr7/X+el7h4cgbOR+0s6Cuvr65raRG6v+4yc7Z5AMDDy/aztnZ4+vz+XnsfvTkzc3w9O7rzsna+/zqXlpaW9aHqFFxdXgeVXJ3a2ncmIWBEggiKnV3vNeWpKTt8EflxtLSxsLD2/q45T0dHXr62BcNAgIaG3x+fru7u/+6rq6r66339/R5R8jIDBs5PG6zoKm2uY+Pj6nq8pnBipzMQQMPJCfz8c7m7e/z+Pg+E46697u1p6rJw968/F5dWVpeemOlSWVn7utad39pYY7MwBIDUlUraf/53dSL4uvlF8KL3tvN5rSn9ZEbPB5b+PjyWwlQUFU8fvy8nrS4uDU1W6ni3jJFWz4XyMpSQnd+vbOghpWVi4vFjcCLFRUhNjIWUVRwfPnly9ry5OfV1T6O/L6yo6aDgsCb+fu8uq9PS09nZ6/pr+7r7+96njExmqyoQVJTVWy2vPLz1cbFpqeljPL+9e20v7AWJkUexNPf3vHuQlBQVHo+OdCYMTAwICw1Fhk5OtDRxInD6+lfZ2OelYCCITGYxZvKhhQVES4uNo5GWnze2MzL3tjLy9PV0dGXloWFhYSIw/n+/r2+tbKhS0tLpejJ4anzrB0NISgxlBZBUlJTbGm89PLy44+9sKBE/v7yy/uxRBZ6o+DLz9/7uJpEA1BUYiYnGxgpNCAsfTWMDDk/3MzBGDmaY2ZFExUwkhFDbp+blo+GHBk4Nz99uEYdPt7Tx9vx8efn89vH0JiYFYrBwOe6+J6ebra3tKamp6OCjMbCw9UbDA4nLighNBZSVk13afrM8u3g5ZOSgMKe1szL35aNqezM4fbv//+HiYkWUAslcCcdUHQ/Kmy8zIxBHj/6qRwMIzcyE4kRAiEpKDIylZSYhYQSHBs3fb1jRkF8/+3z+Pjx8vb26OPH0iMPPc3s9F7k05ydtpOWh4OBgYHAx8LHxBoMHnJyciM3jlxeum+82Nj5ycjCmIXBzNjV1e37m8XS5OHz9uyaMhEVnI1QCyVzch1RdXd1abjkRU5fb2+qSVInK5ESAhgMHiMrKBEgMDAwFBRYWn1ubvCpTmdm6u3x+PHb2/Cp4Ov1cg8n+Ox5R8jM3Z2VlYWBgYGEhMXRwh8bOXhzc3NXcnz87u7x+vDy+djCyI3HzeHZ2NXduPDOzvDw5/XxyBgVFDidmlFWc69TVVW8/77+kY4TkWZmY0dJSVN2o0AMJ3NDVy8rYEJCBhoXRU5Pa73dzMzuruzlrOz08vatz8vg6vZaCXD6PT0bGR8/NzOchYSEiMDD09nnWVphd2dnSkpf/PqsWeXV1tzYxsbAw9vl4c7T0pycNeT0uObO+PBGHBgMYGlmTl976FxTcny9vocYBAQoM2NjR1yqTmemQFNzc0JTcmixSktcH2C3S0q///zO2vxeo7uj7v339+7p6+vt9l5WYrjJPVtZHz43M5yJicDK4+vz2c5be2u/urqupenz3j0fycPSOorBxcPL8eXh446KISkxmbyajRsuNYYcYGZraqGq7/Tj6E5Nd7a0RAgICyszMjUXyOCur6RBUlUnck1la2lgRIwZM7Onpa782vP5/l5msqHpY366rqrp6e737q/39O7u7lxZPC42MAUNxcvz7VkePDxhabjZmhMWys/e1T3k6x4KIiIFDTnY5VrrUAgFICkomJSJHicujUlnarOwgBCa2O7vr09OL5UQAQtUbJ/WmcTCzo6OjAMIDyd/Z2e/moqEiBmdtpatq+bb8/ndPT+whhY5M76nparq7PReXejlY2Ne6FxXci4uBgvZ8fPnWVdXcmxuFz2aH8LK59vZ2c3hHAklJQ8PLC8ncldRUU1xdCo0MC4nHnZ+r2dtJCoAUWJ+rq26rqpDLoUDcHFrvNWZxMnMxBQCAwgnbLf//K2NFAIcWX22l4+kytPV1dSZODARGA03sJOjpaquul7g4MncPczjT0pKSndFVHL29q3qV0NDbG5gZmZEyMPL09XZxhkMVHBwcU1lYR54d01KTU1xYx0/LyMmdm+7Z2VlZEhKZXvk5LhFqatCrOd+frj42dXMH+XIAg0OUnFstPnajxwDDkNPb7aThYSJOJjS0tDQ0A0NJi4xkpKDpqenq+Li49vY2eb8sWRLS65XY46OiokVFSEokJywkaOo4cvz+c4fW3p7ZWVlZ7JOWT76Y09OTl9eXWMvJmJ/bjImm5aREF2urOTk8I6NR6zq9vH42dnZ29l5rIwDHh5ad3Q/2vmNAw5VcmAynJyJFBghITrU0tLEGyM4FSEwMZKSlIvKyuPn5vHx29XUk5Gi4OV5whg4GhgYODo2NjAwkoLIzdvZW1p6/fb9u7tjRUQdPDczNeDpXfdPX3d3Z/ycNDSUhYWFE5qOjo+OiRQ0NRcf0dHR1dnlzdEQEhweeHx3d3za2o0DDlUnIxg71xcMDA0jLjvT0R8fxNDEGTs6Npg0mIvK5u3t7fLlzD02kojC8fRcTmdfTl1afH0/PD8jDR5VcCUPcHJ55fmbipQRFBg5Ozcyjs3t9+7p9764ycWYioohLtHSmcaFioURFSE0mR/N1dz4+OXJwRgMQ3tzeGH/uuEbGchaV3JVHT43BwMMDycvbvPxW15eXl6uZkc+npnUmczy9O7urMjCGjs4F/Lx9OqvZqpdTl13f3d6eVVwYlVVDyUlJz7ZxYoVISEHeFs8P57H2/H26uj22tXm49vRCiUtNYuYhTg4BBUaPz/ZzOX4+ri4jo3CW1pzYEMeLjO0qlxSDh5yVVVHHTc1QVJycmy0z5kyfk9PT2dLXXo+1dPf2NnYrEcWwBg4Ojo/8vD69O7kyB1aXXt/eDw9HicHBQ8PcHAn0dqNDA0mJ3hFWzw/+vHx+mNd6O3n+fLiHgsKJCrSwBU0eHJDHTJutM7Z2dk1MzJEFMQmVXI8CQ52aGmnSU5TQ2JiZaVGPyocDCdifzUYDSu2Zk9PrujqXvT9///yzIoVFRUUGBghNjc1GzsyMo2pXXtfX3x57M7DGg0iKmVlTVr4vKpBHnJydtgdeXz6eez6YUep5Ft4FwwLCwt0tOaoRnliYkJOZ7Hmy9vb0Tg2lRAcJi8ncmNWVm1otq2lSU5Oc2tqoUl7YRwOJy0sIg8JLTO0raaGGcbM+f1j8MzAFBUVFRgYDSp9blVUJSIhi4+tuqZFcoeDhRoND2Bqakuq6/m8o0llZ3t77erx+93c8PieF8AbeHgOCQtUcX645qvpXicnHl608/P17R8bGzeQgBJydnJ+u09Od2m+ua2hSEFyabGiSE9PQVpidHALcFR0aZeWhhIYONTXvPDMwsAZDAwMDAwnbGj+Yk1WVgkKI5fayx0eBwINDydwbLCwEIzK05wyXXtmru6u7+/z39bRmZmJGHh3rkxWcXFj+o7NzMgeelp629vz9fXoWEVha7ACBSp2a7r0Rer8l5WUm6agQHNpk4KorkRBWnB0cXFwVHVol5aCEg05P268rMjDylhSV1NSHnZsaXZ8Y01WUVBwLDXm4kVJTHNzcXVoaIEUwsgf1JyZNSYXzPTu7uve1pmZFBg/b7RFRU5NRc3ExMTN4V7qWefn9f79/V1OZ2ujAQEKLWy0rMzEH83SnJyVk6JJX7aRhMjgRlxPZWVlTWVlbWu0j4ISOT4+bjOJiAfmXFNXUlIedmhsJC24qalSUFRwL9GHGhBDZWVlc2xuj0YdHR85Li4iIibe2fDq6OU9OTIMHn2RiRghMo7CxsbG0dn0Y8LDx9PZvP737q+7u6lAUFR0N52ZF87T5/b0edSVg4LJlorQyeDo6fe79/f397tvvpaGghI+Pj43kgQAKmZJTFNSQXN3bHR0bJqNwI0OCyU1lBgaO3l7e19FP5WLFhwdHVsnJyIiL97a3I7hWloeOSYeLzoFBSI0xMjlW+H43PqawsMfOT59vbmr7bhjqkBRVnAsNjrEy/P59Hms5dGKwcbM8fBb5OHt8XmOzNjM1ZuUhYSCHD76eTkgBnWzsKBEDlhTc3V0dGxu5IzKGAUicAcZGjxpa7WvphAYKDLIHB1ZenJVDyItm84mIgZUVUMdOSYjIgoGCiyUzF5bW3k+NY7j4lp4f729luLy9EdHQFFWVAst19HN8fiOx9HZ7OHn7PF5PVvlrOzs5cfH1dnV0sSKzERIsmZeRWK/v7aAAEJCXVdzdHR0bvoXFhIICnB1q1g8Pm5qZquCEg0vYOBZXl5zclUJcC0qCiUlJSVw7l16QgwiIiUJJSyeE8Q95XnczeHqWXp/vfvPy9655MiMQVBUcXV/8fH4zsfT3vjs6uzl5Y4amdnZzOWsrva6tbWnqVuerK9LS6r3vrnYkxJCt6PpX01xdW360cSIAwlwdHfoXF5/aWlgRKJAYn2eW+rv715NU1ZxdSUNIyRwcvTtq+5EAyIsJAlUdpYZ0NHZ+PDkzOTue3+9+++rz9PDyutcTE1lb2P09/btq/P43D5b4eEfGw053PLmurW1p7WysqGk4trWnrhFqu/8zMyLCHK85OvuTWVttOHOzB1DTWV3uORRX2+9bjKGpKVP/txbW+PP9btPSmRKVh48L57cmtj0rqIBDy0tVHL586lFMtjV0R/Z2fy/v//5z+LL08/o7alEXn5jfmeuWfCmy97e3XnIwh0ODycvh/K8saOjo5aTg6Li896enhNErruu6MIJKt3Mw9q4Y7S0rursWl16tLjyFwtxb76emYmMqav1+D0fwpb7vLRmZqVMWDw5IyEhOjKOpElNbf559fX9o2a1pczQ0dX5/re/7/KLjeLz2kfIw8Pa+m9vu0YdNabr8/PfPcgZDg4PJyM4ijqVkpKFkpKBhOLmz9aciTK3sqGoHQ8s3R/D3p7Mlr6yqllH4ObT044LC3S8uMyJhBQN2Obb0RQYLp7dnjKOjaIcPDw5IyMpKDKo6a+79/b18fpjsbKhpambsr++k5ObjYmLj87MxMjCzvy+vv+tqFx+o+mjFzqZwuNaDg8NDSEhNjMyh4uLlNLG5+3vrcnAnZCxoKJBCSwuDQ9ydmG+t6ak4B/JyZb/QlBwf724h4QEBSUuzsvFDAgsK93YmYOEEhk8PDwnDycrnqnr/ffu9vbxPTQxkKGhoUuhsntiLj+GwNDQxMGKwsvz/r25m4uDFz+W6qNIci/m6+pTUgwNDSN9abKnr6/39vby5JqHjcvWlZWDoEAJdHVycXFxd7O0h6JGycnJ+7GhUXX/vq2GAgUKCimUGwkOWnZu+s6LgRQHWloeeGJVJ32f5O3weV7q7OwfFDCQkKGhoaOjq6thYaSox4rBitLy6v36npuPhhghIZyZtKFLakuvX1xBUg4nL2y2uaurXl7q5eTJxBnEx9idk4OCAWJtZqyaMjQxk5aHghLExs3XabBIZr65jYIBCgUFKSwLVFZadm685owSB3dnX197ZVdzfZWKiSAseObk4cgcBSiQsaOjhYWLj2GxgoLDx8XT+/pe9vjc3s+kWHh23diXsaGhoaGlqqpBU3J3aLb7puBbyMjNyeFZWR8f0JeVg4JBd7QQFIoVISgxlYQSAQ/Mz5+2sKDik5aGggMKCAg3KyQkcU97vriOpEFif2Pu97uvX+4eIiAVNC14ycPCjUZcfTGQkYGBkpIxM5GBiNNb4fPdPz1b5dnU0sLq7v252p6QkYOmpqSkqqpOZW+9tt+NyeXI4vPmH1lZWVs9n5CEwOH8hxQXBx4eJjaSlEdOTe7r+zOQoKLZi4SMqFNSWT8rLXZhe2a4ExgUHGFrru30Y+7pXU1xc11vaLjIwMHEHVl8nTGSgQAEKJCQgYjD/XtPq9k70MSZ0dHRxMbM2NjOmTGSkpKSg4bg6Omv/fuflIXGzODq9uvhWVlZWVszk4zG0dXm6F5CHSYHLjZpt6elqun9fTORoqrkyOioQVNcY2x2l56ZkRUYGBgNaLej4tqerOrp7ntfr2e0ycgcHR8fHz59NwQASE1skIGEh/6+/6elq/HMxdDSmdDQ0NDUmdGZMDAwkjAwFRoXPefz1dSYxdLRzOXl4+vq6l1dWW6xouPV1fmuUAYdFxs/brOxpo+r6ff415WDokasqahSVFN3bXI1mJgVOBoZGz9otqKk09cyzObmzMzyuI6Hq1xcWVsfYX9iBkIGZbGUFY7+/7m5tKGl6skdHjk40NTQ0NTU0cACAgUonDkjDTk8zc7R1NLe+PDG2PDh5+e6r6VJb7Gg4t7e+6xBVk1OTnydkJOPra3v7+3ZnZOChvRERlNXc2JiVR450Dk5GxkbLzOQgcrz2tLV5uvPz96ZwJSxSVxZWVt9aWACBS12owg1+P772t+TpqKoHR5aDh7c1cbH193wFgEIQmi8JycnJzzL5+bb+PrczMve8OHn8/u5q6X3noLK897dPUZeY09OX2E2lZibra3i483XnIKruagDVVVyciZVDh41NXh6X3N3Lzo4xtjY2vy67u/v9eaMMrZJSV1dXCUoAAIGbXYXUfS9ffmbi5WUhkQOHh4OJ/nbzdv7+nlEQFF1vj8nJycn+Of27fX43NDQ09zw4ef19drPq6odwuvt89f44Mg/uF1OXWGfnNSbi8PJ5dXUxrStqEFVJ1UnJw8OHmFme7v37l56PDnU1Nz4+twXjo7m7aNqt6RJQUNRCSwhB3FheI5R/f7dPcWJLpGBAg4nHg5y9efn8/v68KlGTbt4DSMnJ3b58/Hn89jGxdPemhOH3trPz5uPhozn7ers+fupRny85F1fZXLW1tTBxNj09vHN1pakQVJVVScnDwwebGmu/KwWHTw8G9HX3NzdmRgFITSUtLGmpIYSBQMIJCYvbCYmeHH3/dzGzeMmkhUMB2JzTXvv6+/2/t2ayOvv7lNVJycnfPnazsvPDQ052vzYFjSc09PT04vAyvKsDlV23UdTc3zz9l5XDiPW0tLV3Pr07OrblsqoU1dXekcOCiUtn87ZHxlbPFsfPtfd+NyZCAsLCiI3kIYWEhINB1F1YCcoNC5ud/fq583Z5B0NIwdib2a7r+nr9vf28A0PtLVPTkpkZGB83tPHwxkKCiIu3JpEG5XS0sWLicDFmxcDDSkvcFRwcvX27FIOJ5nH3tXd3dzl4ePRi8rgXur26lJUdH3+9ezh4VtbW1s83d3c2MYeVlZWcW6ViRYcRnNzZWRKSSNhYW5pR+Dj29HG4ENyYriaNDKaq+/99F5XQgtssaevtbJLpUMmGhqJBQoKLC/UmRYcOpyKhYUEBSMuJgMILCskC3B29efmWFNeW9ne3t/d3NnJ4+bO4OHs7O2uT0pka//27qngFzxbWVt83dHR0dnx9O56+tKKFxxcXmP/b65JTk+7/vo9yMrLx9V5R1665g0FIDGa7fR5eV6lVmy2re//p6eiQA8KBQUKCgskP9aZhxIbOhUVISAKJSwkCFB0KywlJHy67e3oWexZW9zf+/j42c7n7eHq6uzu6ve1S0tm9vAXRAwbOTV4en7wx9LW+PDMxtg9PcwfHR1bPvr6mqtO5vn53MbCyePL3tXN8fTqUgklKZzH2czMzI7of7a59bmmpqJAVkNSVHALcHa5jooVGUVhBxk5IyUlJSRQUHAvLCUl19jk4ePjzVlefv7++Nnb283Dx+Xs9u5PZ76mEBMbORYDCAkPIz95eeXL3t2ePcLH0tA9PVtZWWZnfvT0rKnt9fg9wsLJ5OPT1dPb1fCpUVRsfdrbx8ea8u3YnJyblpaHgkRFrk5NVnF7/YeEFTg5YWZBWHhhYXh2dFRWWj4tJS373tnk6OLLzfH8/PjZ29vOw8DFJnLsY7unz4QUJnh6RlEJCQkiLtTR2ev1/NzEy/Pz09LRzOVjZ7JiYngH5O3sPR/Cw8fM4PH529vemomNcry8/OXn5v60pomYmJWUhYGCwNr07k5OermahhIbP39/o0FOZ2dkTWVxWkdHPC0lbLa6uq6uqujn8fjZ1d759eQMCAosLdncl4/Khh5+/66qQFAJCSRs3t758fb05dvz9e3v89XZ8X60rUcmByb0zB8fHx/J2+Xh5tnMzd6HAg0jN9fczHn0/paCFJnW1zQVicDm/f1eQ1NXHnhdqk9va2+uXU+1u2VWVlRSRUVHPC1sbjIyNROpqe3xzjk73N75qQMODS+fztLUi8CJ+77/rqqiUQlWZbv99fz08OX09vb29u3t8fDwnpmLi8QYOZ7GxBobH1t57Ofn29vP+URMZWV/3dHQO9abi4gZO5yeNUfo7fR+eldDQ1NXcrpPT2d+fPTu97r0rENQVEJkoUhHbDecMDAwMDCO4Y4ZDS4uP7ykHBkbbpfDi9aKhDgzbn9FqaJJTWRn9/b19ebT2Xn09GPu5MnF1JnR1AUFBRWc1PJHGxo5P/rs6+v29vb86l9PrrTRwTg6lZuPHBwNOjacNeTt9Pp5WldDV1d6PRd4Rzw/NY6JlNjy7k1NbbKggBk3NjAEICAgKZTMjQwPIytuvERJT2dqkRQ4mIkZP25uNRMTpaFLS0vp7Pb15s/b0ZncNROJixghOpnWrFFQBiyfmodZW3n4+uzjDie89PTsRwcMIpkZGjs3n6ZAUAkKKTacmeTy3D3MyeHkc65bPDwbGzs5FBUhNJO0qkOxkYISFz4jIgoKCgosN5SICA8iKzMyE6OnsqMMDBs4FcRuabQaijV/sqenoUnh/P3uq+PH0tSKBATEVQ8iOtSZFkNWdX+K0Lju7vv5zlIJCjO0rkccCAgKNRs8fH+2h0BQCQskP52f5Ozx8MzJycz8pkY8Gxc8fBsZHSUsK5ASGDCSEkl791dUCwsKJSRshxQbGzkrLCAgNJeHEgweWh0bOZ2Qg8HQ1DOTj4+koqjevKzg4+PalhQIKn9dVgkiOiEFCj8ylCM73Zrk+fnx61EONzMTExYICSR4Xn5rvpaCAQtQVHR/aZPw8OTweeTJz9+tqFk8W3l4HVlUVCUrKAIFIiGH6a+vTlALCwskbWkWHFted3UlCiIsnYkcDB4eHVV2bjfQx9XVnZeHj42iqPPe0cji6/RFCAl0saZRUQkiICIiIzgNYn/6x8fe+JqsRBx9KwUMDlJTerr3vre5ixIICglUd3+0Ii6ZwZmZzMnz39riXV7u9ltaWldWVHQjBQoPJS7a/a5JTEpKTWVrtFxcc2VkZFYLJS2fxkZYelpTV3Zu+vj89vGfl4uPjYao7dvVzOGsVQ5QCS2TG2FKUQklJCRVDyZrtK3z9fz4xouGHH0tBlRU7u/v/Pzf35uGEgYKCiR/vAYFKNbDxdLVzvHV0o+vT0/u6llaV1dXclUPDw8PLTee8ulPZ0tPZ2/9SkpKZGtFQUJtbWunqk5nZ09Kej85P7xj6tWVlIuJjUepydvOzR5iQlAGJitia6BITHFtZlNyd7Tmy/P8+uXKGBEZM2hWVnGu4ubO1ZvS0hYDCQsLdCoGBSY/l+bn89rZ2Li6v7VLpUbh7FpaV1dzTU1NcVVwLX387azkjuTy/LG1S6GnRRYMYmu/v6ekq767r6VOeDk3tmOp59SShYUVMDAaOT3mWmKhSEpkZGuxh0FOZ7+jXHNsnIvP+fr6rKkDAw59sEVNR+TKw8fT0ouZjUFRVnF1Yg4eeT47mcnH1ry6v7KysaOiqOjLw+VjZ2RKSkpMUCRsbrh5qcrT2vG0t7GjooKGAgdsvbmWj6QfnJ64pUhcPG62RanjyQwFBQUEICAgLpmHM7FLS2ZmuBMHDFf9mhMHByMjO97x8JrMHVJTQ2xuMkXIwMPPy9Obm9+5qk5KZ2dzQ1o9PTuYwcfXvbe0uZaWloaiyMPL3/u3p6OuREBCdWu02DXIytPcYWuzloeCghIYOSuTlpuPhgwunZdFSEFafZAwicTgU1FQCAkiLCwsBw0pMzKOjsyOyAkPJ8wUAgUKCnRs+vDM0JkmUlNzd24yiYgUGNLPz9r1//+ur6+1T0NSDjk5G9TSx5+Xl5aWlpaFgYTAy8/fn5yFgYGERHNruMzH0cAZ0TVstpaLi4YSWFlbNpKVlIsUDicrM5SCQAcjKSAgIjXjqANQCXB0bHVCQmJobq3v9qlBCXAmwgIICgsLdW9j5I0bIzJCTWd7eBoVAggKLpvP/P//uGOurrhFQUEDDTkbPt7Pn5+cnJSUgYGEFdLb9vXemBUVNDJjZvDGxs3Gwx1Vdr2fi4uLEKWlTlwfOjYxJg5Vci8uMBIDAw8sLCQimcbKHFBUcW9ra7unZ7+9tK+npQMJDxMICAslJSRru+ztqQ4iLJFju0cdGQwJCQkv3/X/urz5mheJijQQSUxSPD0++PW5nDAwkpKBMBUb1Nb48e3CGRd+b2Pkw8fGwcXFzld2l5SFipljoKCopFxbO50yQ1UnJyIYBwNRVS0tIjnWx8NYU3tnb7d+9Lq7uv62t6eiAQYPCggICyUlbWqu7q5EUA8iKJ/MFh0dHlUJCXS9/7r8/PyOEhghLjOhSEFXfH7+ekUMBAQEBAQ6ORk5190+6l1fe//+rMituqPK09PVNSM0MDSe15OFgYjK6+5efW4eVVUPDg9iSkxWdSR4enlbW1lXd2+3tWau2J49tLOxo4IBDw8JCQkLJXRoaayurqVISkp1M5kWWB1aVVZNd770sbW1r+hJTnNhbrBASV97fn54HVJSUlVVDy81GTVu3d097K6m89/k4Lq/oaXp8dUbDQ0hN5/fi8DAyq2/sktqsq5aVQ4HJ2igQEJhe2d7Xl5eVVV2bGuxp6Wr2JlusYOCggEJcAkJVlZxdWi8rPK4ZqGhoBA2nUdcZmZKSme7/WO3saOr6KuqrkWckKNIS196PDwdU01NU1NVdjUffG76+NzZzubz36zo+JGjoFwOzT1DDid9n9rOyuKtv7WysqGg6exYAwoqN4cBLJf7tK5PT05TVXZoabSmpKTi1JWQgYESQVNVVVZlZGRka5qb2pqDgYGAAiudMkVrsqFLr+/9/7aTh6St6+ipiQQpkLGhSV14G2BmS6GqTk13Xll/bmN5+PDt7Obe2MjHmJIRAAlwfF5Tc2yfz87g6/22kZGQgIDA5IxQCy2TREAkn9/79bmmSUFXdmiQlIWFhobBMZIwMBtDU1Nzc2O0u7K6i4uUlIWEAQNSL5UwMWm0pqqvu6etNDCRj62rpIwUDSMoMZOjpU5aaLCgoKrpp19dXnxu+nk9mTVH5Pn44MvHGAUICwt0eF97b//m8uTr+ZyFipiYmNA9RlAIIigQROvf19eb0osXSU53fZyFMDCFhBggICk3PB4dWl5VIjucno6FBCAgMIQWQ1NwLCAos7Smq6enphIEIDGVlIeMjEFVDyMrlZGipAcokICAjKysWUdaPH2eFxk4NhMf2Pjq6OtZVAsLJXR29fW8+szw5O3nw8XHx9v5+jVGAQgKLDoYPPj719LF0pnkrntjxIgUODSJAw8lK24eHh4eHgkJLJyYhQUKCiIgIAcHV1ZVcWizlo+mpoeCEggNLjGcjuKoSVNXZX+dlYQSCCIpBAQNJhsHekdHbm7kFhs6nMfV3B/k6qkDBgokdvvb29aZ0NHMzOTo6+bb3vncPchAUVR2PB54fv742cfFmJXa5MbD4lkfPodBCXBsbkdeWVlVCQlwP4sYCwsLVHALCiUnV1dxabaWj4OBgYTAUh0bKZAyq6uqTl+6/NXUwRxTV3J4eCYNJmF7Tl9vuu5ERj7X1dXR0NAXFgIKCnR9+fHlxtCY1NHMzMnh5c7V1tw9yahMX2d7c3N/fvTnjcA4NpeO4+bpXFg++KtOZG1uuK7q6lVUVHPzww5NTVZUVFRUcC9yc2Vuk5SDgRERMpGuSRwjKJ2OqalG4PD07fPxXu7p7/27Zkp7b2aqX//6R6hc9N7evGOmwsGJQVR1f/7x5eXIw9LX3NnMwsLExtXd8OXm6FFNZ3tfZ29+7O2rREd9bo7j2/BEqnt+9q+7Zvo9F1lZWlrs9ufmXq6l6VdUVHFlZXt+MjuVkoEQYE+muLGiRjwrM5kTiRTEPris7fHy5uS0v7WyoUu7uOrr89wXjOLn27xvsqGq4/WvSmW+/KwfHx3q8d3W0cbAGSZ4/7676uSOBgaajpq4uPSs5O2qT2+82snO0c3u9/f2uPC4uPCOFBPO583O4/W6ionD7V1NZWdmq1UNItSYk7ehoaQyk0RGemw3mYmIGT0+3fqur6foj763u7SyoaqOzMnO0cHAws24vba0q6Wq92NP9/2sEw05zuXk09LSxAwPcndrt62kwsYGCyYNIzeePY7C2O3uudLSzcvb2/DMyRcmJiaOiYQEINTTzg8KJpw4ODl57f2++pqpUAoi1J62s5GCqPqTRFhefJ7RiRkfPj98vbenoaLmtpePuZGCosqKwcTBwcHHzL22vZuPpKrqzImZ2I0ZIi3y8ePP3tkbDlUvbGiWi4TDxkJi4hk5Ly6KiTLc5ebKz9rZ5PHYGw0KDw8iITAEBAUsN9oPCAogITk8PDw++dramRMDHTncbraTgYCInpGIHVs+OzkZHR8+N92fk4OBgsudk4uUkoukqKkZxBrFz8vZvbbfz8+PpKjih9CcjUFwdrjh5O3x8UdXV3ZskYWFis4edaOoHWFhDw0YO5fM8Ovv9fF57OUdDyUPBgUEBQUGBnVgHgoICCIjNDs+PHz+rcgyB0FZeX9ptoOAEZnQisEfW1s+Ix5HWicvn9bSisDA29eYhZicm49EqFgfMman6fbdnZ+tz8/KjI0Qmm6sXU13uMgfE83ZrEdH+ZeLwIvX3Al0kRxZf2BDT09+PdCZzHms5Xl5rk9NcVUDCAgKCgZ0bbBQBggICiE3fXphb2+rAyqxSUxXbrORgBF67cvL23le7lonJ0dSDy0v3/zk4uPGNDrU3Zubi4kWRlt/t6Gq7tydlZaPjYSIDDJvu6yprNiayBka0Z64RePe3s3q7fvcVXaHHDVpt09moxYTODo4OMQ9PnyxskulXFFRUVALJGhoEAEgQkpKR2drZ2drY6hAbbFMTFEtkIMQe/fp6ev1/mNFDicvJlJVLSu82I7KjQwKLC7d0piLwRkcrG6Xg4LJzNedlYWEwMADbLFFwsHBxdIXFh+xsbKhq/X18uTy/vRX2I0SNWhpRUUWQAgNIyM4NNTWnm6xoKKkX09KSkpkbbBIQGJvtUtKZ7+6/5oTjFppuVZRTHErh1+yrqjIyfP7hwMOJy94Q1FwK7zZjuLiHAktLd3Mx8XCGR08kJSBwcnn+dechYSLDFVsMozDy8vb3uVGYLOwEIDj/fLn49j6rOTOyFh8aCuUE6lETE1zJx4719Y3M5CDguK697VLSkqwkYCgRZ4yYU+u9drYjsLCH5+Xo1FRVnVh97REAQIFIZyLAw4nKn9DTmVrvMaa5KhYVnVt/67p9qkdGzk4ITW89Oz1+I4VBDR4c/7WyePj49v4eUd+sIERMNba8q3KmZ49yc7IU3QtLCDSHgNgoUpNU3LXOSyVMJKEw9r8tEVEABEwEQQFIipoY+Hz8/Hh4eHJ35WUEghUdfrwjRIBAgUpKzJSVWJsYV5eZv+aGTmWpKVkZ7+1r6dLqlhZHicnfLzx7Oz0qAEaN5+589vO5eDj29x5Rz6SAgd2vPK5h4gaO9TMzMkJJC0kdWADCCuwoEhJQyciLCEhBJTS2p68MhCCREVCDg8qbGhjjcfS0sTG5erzOyEFCiUqnsyIAQEMDSpssUxTc241W3g8PRsMOTe5tUu1v7Wnp6Glqu9fc2dru6/q7LikQB19N57j29vN4ert+PpHRRkMYn//urRERnlh+PDkyQglLC6RgAIFKSiAERERKnRyPA8iLJXY+p4yEBb3tUtKTW1rYY7FxdPHxsc9F+E8CgoLJSueyYYBCA4qbLa0RFx4NTJhRVseHh0efba3S7u3tLm3paKlr++7arKyoen29BABUnx9nsnOzdl5Wer8+mNEAw8tbpaRlICpfmA9iorBCCUtIiAgBQdiQgIEBAd2vu+tUlUiKJeamYQRmba+p6FLv7iZicvT1dXOzsfR0R4LCwsl3Z6OpEhMTHVsvZuNWA4KK7OhT0VDQ3i9trajrbyWm5emoqSl6fG2saaiqOzkA1BCZ2u87azs8Xlb7f24rBIBIi0tIgUFBSZ8FwwNGhoKJXQLCyUqbWpIUVIeL52T2ubiCQ8rM6OMiBSdtpuWpKnwjsbDW8ve3OXky9PVDwsLVHD73tirS0tKZL+52q1PTlYrkJGjoUlffrmflZaPi5Gcl4eipOKoy52Th4aMzslBTGWxt7quru7s+PTu9/SHAQMvbHVNVkJCc3paU1paWh52d2VKcW1qoKABUg45Ojae5utDVWxpsEAARb22m5aHjMTBxR8e4fHYzM3N8/VyVFRxd7r28vK6o6ChrfLx/GalTFUpMZGDoquam5+fm4+GipWXk6KMwMrL15WFhBnN8e6qq9qck2CprKz0uLisrERAUnZsYUVFZ0tLT19dU1NaV3y9v0hKbbOCggNSVVt4fZcbPalTbGmwQEK199+Li4kZwhgjI3jk29nNzefz/OxzZWV+8fCs/LgQEQAHh5memRZBHBopMZiHwMGbvfubm4bJ1JWTgobC4OHcOorBxvHlPUXiyzk2koWKE5QwMDSaqEBTdX8yGCppsqCrr09OSkpKZ768REqzo6JATk5Tenp/NQ0jwhdoaRBAdbCm5sfGxs7gDicvuMvb2eXlWx/V2H5jY+XOzNi4joQCICQGIi6ZFxZBWmw3vKOijZ+2m9PFixk4NpWBiMQfH8bQ0NP5/FkfzehdXA0gICAEBAQhKJfiSVF0vI4eLTORg8O5tKWvtUuv//ztb7GDqKqqSUxzfnwPDycfz52QB0NFKpGky+bn2+hDc3rPy9vb2cwfH9Xf3T4fzcnzvJqMAQgkJFQLJzs9R0lTdn22saClvra5rY+NwIo2koSIwdDGx9Pf+/5j4Ob2u0tIQQ4lIg8PDy8rn+akUXCexls+nZKL05uUhIWcmqz29PS8l40WyOKoQXpiDw9wcufn1TYoKqILkI3L5vPy6+6v7+vt7efxyR883N/dPdHZ5fyamYYBQnUkCws+P2GjRA4vN52QgKC0l5OWh4aI0NSYwcPH1c7n9fu9f16p5/y3sqFITldwcFdVdmi+5uJcc+bb+NnW1NX5jhQUNJzWmdiajpnUE8jIy+BcWg8PYnWu4ezx2CszoAEpnOby8uTj2/Pr5PSs48aJGjnd+/jZ8fHw8MmLhgB1ZEJQHj41M4BAVTw7OjAwMJIwkpKFhBTH09Pz6+v19Oz9//o1F8jn/LaxoqKlXXNxQlJsaLTg6Oju6s3c2dvX3dnkRklhvt7W2M7P3tXBwMLJychSVWJ1Zujr7fHy/pOCASw32NqaGRgu1s7H2IeIwRoaO5+8/Li4rPTwyI0SCGixSExYPD03MkFTWT47PDw5FSEhISEFHtv1/PHs49vcednR1CEhmc28tpONoqJOZWVRUmy2vOTo4eRY4dXZ5t7X2PmrXbu68tra8vXzzsPCwsbCyB0HLTM1F+jt9f1vloxAdW7a0okUGC7U0MWYFRgbGx8/fb1jY6zw8I7JqUABKzOjokZbYWFiVUJYPD4+ellaJycnJ3J6/f+67OHjx949GiEgIiI71deXlouGqKa6o0lObLa89EbgH1nq9H7s89/d2Obm8tzk5t7a8fHkqcrDxsbIDg8tLSInRer9/vqPDFJzvNqLFBQYN27GGRoaGx4eeH99vbiaycwXwYqJhgEsMZGCRGNvamRKSElZPt35Rg4PJyd2d7v3Y3nl4+Pn/BcICiUlJS0+15WUi8rgzBsjRU+/+90yFuDsXln0fF7n+dfW8q3th4mU2trYzBdEqavo5alYcHQlIi/crPH4PcIMHmH85soZGA19sRZcXmdnT197d32f1pnM5MkXBwwDAyYoMRBFb2pqsqGhQFx5fbxGAw9wcGy3ukUHIjzq6u6sAwgldCV0dfze0tKYi8jhDyUqY/f9+T0X6OxeWXl8R8ne39/6Y0WCACv7uJrEFDK7p6ro6FxxcXFxYtbZ+PRaQ1IPLpfyqKhYPH2XRE57Z7WlT19zLy40mJmOye2uTkxMSnMuIT9psWmTpqJATl98vERBcnAlLSuREgB0fFvhW0cDUCV0dW339u3t5tPQxMLCCiw3uEXJ2MzJ5VtZ9HwW5vz8+7z6RBBCt7m4RcjC+rSrpKn06V9lZe7v+fn+uEddXFInL5riqFx6f71F7mZvskhJQ1ceJyM6mJjB0JSHQ2ZIUVUnKzOdl5OmoqSrXX74yEZacHAtK5EAdLSsH8IfH0FQcHRta67t9u+r6+bOw8kPIjeehxnQmcbN5eHxmkWs/Lj6+j9ESbW/uf+mqEW9uY+GHXnl7fRj6uv9fpqKhZSpUXF/8uPo6f3/+nk9tLOxoUhJUx4eHh45nD9CACE0KgADDycraG6XkYGCjMvt9OTJ4llyVHQrkUP+/OXJyDnYUlNlbW9jR+T9uqvr6+3o6lokbp4UGRo61vLm48OKipTR3Nw+NcLhubn1+Y2MuL71yozI2Nvb29jk5/o1FBUhNJRHZf/t4ePr9fj43DJus5ODoKJBWh4eHnxpaqFJCCIgBAIPIyszl5aKNIzi9fLkyMvjVXpzc3bYz/vxycgDKvhaX3exkzKO9GOsq+np6l5H6Hq8FxkZGzqd2MnAFBSRYDWYnNTQ0Jnc3tqLwIy8to+GhsLx8fHz2ubm2BMUCAsiKZGevOTJy+f28fjZ0ZWVlIWBjKhcWh4ef2mxgkBRDgoKDw8PLzGVm667p6js5eDg41ULcPD8/Nr5+czCDEJ1v+7uRRMhMZzc8OXkrqrgH8LJ3tYfHR0dPn2ejYgZsGqhRCA2ldLH0d3c08XAybyXj4aMmv3259r58eTJjlJWVgkiKSgxisvn9uzs8c4aNjEwhYrM6OhZWnp/toOEA0FTVHFWTWV3aLZuu6emqOHMyehWVFQlOdX5/v394UdDZWu7ruikAwYrndTczMw9REbCyefz3tvqXFl6vZqIGWBqsKBAViUrl8PT19zNwhkbO5eDhgx8/qzi29jY5eDLrFdRUAkiKSk2+fbs7Ozmwx05OpzW3NHJ6+vqfr2ThsAOUk5NcWVf9363t765lqSkWD3lrFZUCQsk+vv7fu7q7ve7Y2NHROKoV7TX19zM0T0WFsrn7Oz19fbpXX6+q6pParORhqhPTW1h5/P7+uSpUg8jNoECJn/6rODn1dU94MvZuE5MUVUlLWz+7Ozs7OjiUlUnP9eZNdnmyR0nN5TAw80OV/fu9vbr9Z+2l5uPjYYMJjm4Q1BQVHR39fv6eequu7tmjocTyMjCNJWdno7G0MTI6Pbs8fz19e3v/f/ur7WypoSEiYsytLituvw9PY4DDg8hFQwvvPzm4O32/D3g4/Pfrk5MTXFsaP5H7PHs6KhBCQ83n5oPno7IDCMuOMfLyw9y+e327evz152ci4uEhBQaOjSRUlBCbb/v///397uyo6ASBSEWGRkaOp2djsPFx+Surqzy/PT27+31/GNjua2kHBQUODqYmJiUExU6xBwODyYmYn++9urq7Ozszc3r7///r0lMTW1o+uTk8PDj4kFSVS29hw4umkYOJyd88svLHif69vbt6PX535SFhRUCGR89O5xjTWVvuu7///25uZaHggEGYRwcHR0/Nzacj/Py8BMTGp769P2t6fX8Y6y5uaRAWFg8OTqYOiEVODvcWFJVc2Z7//s9W+TNzMzOzo7Mnp60pUlKZGtjyMbY5OPiqFBVLZ+OUna86Fxadn+sys95cn/09Orq9v38jhQYDQ0eW3l5brRHY/ub2Pqbm5uLgYERAHVmQUZYWXx9OzbX/KyNFAUgKTrXvKbi7fjc8Lm0pKJBWFp4eDU7OTVhfD/gXWV3fv382dHExMLH2+bhGxo0nJ0ypK+3uBMMJzs95OuoUFVwfbhO9/3uqk53YMrL3vJ+fnl5F8jM+vSpXFpaHh5yY15/P3hF2tKZmJiYhYERBABtu+3oSU5fe2M8N52ehxICCiUsK5+fh43D0dbYm5ODokBYW3phZ3t7frR8Pnnu7vR5eY7G0MfHx9757VgdGxo2nYqJlpuJGA8HIZzY46hRcXF/vu729PRFqvbM4ufz2djcPT3Iw9OeNUfoXVlaW3B0dWFykabLx8SKmJiFAgBCbbGu4sqp6e57X158fZ6GAQgLJS0tlZyKwMXQ1NAVMJKBEhmsY2+yp6dHOT07O5nL1T0TwMHQ0Mfb+PztRlgdW/qf0gUglBgFBRE4Np7mqk5lZGu85I4TihOOyebm7ebG0DqZPUfo5taeF8jgHR5idW11RVIu0sPOF8LROwxCdbe0msLKyDzs6/ZFX35vtEQDCQskdCwgIZKLxdA6OBUwFREYF3y9vriPjwwNODs70sfZxsHBxcfROSf6+vKrql17/fnmUnBiDAwCGj5uabrk6We1r+2NiBU4NIqJ2PDgyR85Ozs1xBOH2p49FhkMYG1qSnVFAwrU1eXh4VUlClVpvI7Gx8kdYLLp7c2auLyaREBWVHF2IgoiIZjFxTo4GBoXQ156fH0zj63vSVImPt3W0dHCysvT29vZL57c2eSqr/fv9fXv76YdUlhjb2ux8Nvx+ripjYgZGzw5Gho7nuDgWVs8OzgVFYqYnJnIDkJtarKnRRYBCCwumuXsWgsKIiueycvMExlpsKFEidA6OpmNRFJxc1UKCgslI8XQ1DkdW3leX3p6PjeW5rqiQB6e397V2ubr6+fx8VsnN57wxo5HrO31/ObJGR/ur2e/fzXO8Xk+PeGoHB1bWnhaWvjf5OBZXno+PR0dHzU2nltCZGq3pqaGiAEIJCwj2ezgUAolKzfDz8MZNWmwoIISOC47OonAHmJVVVRWBid4Hjw/PFtbeHhaPCY8f7z18uhAUj8/YW9nta+q6PHZHlUvl8QaGjg4zPHwyQwOfLquu7gn3vP07OXZ8KpERnh4d3td8/v0XV1eXnp5WVleenxub2S1uZaWgoAWAQskJS1/7FxCTWRrZuvP4kZ8trCAghw8Pjs5GAwjKlVzTVEOeHhaeGF4Hh4vJg4eOTt9kdryrKpOe3dsa7WyoaWo4VsPDywuDQ0NOTnV1czICCI3vPCaBiz7/fDMzNqaqaJGYWtnS6gf155HWXpPe09dU1RUcH1pt6aPj4OAAKNMUSR0bP/sWEOxZmtm6e+rr/+9nIRAQXp8PB4eJmJ3ZXOjQUN8eGBnskpTHicjJ1JaLywsP/HwXaVdcmi2uaaChkZZVQ8PLy8eHnJ4edXV0cgDDyyVNBMILW76F8y4urqsREl+sbQQEho6NtJ5fmf3r6VRCQslLWiTpoOEEQej96FMZWV+2snIJtaZnDXJ9u6v9/S8pkBBeHx4el9zb7+vQgcSHT94a7OySElaVXBwVVdxcHS85T01RlgeaLaWi4iIF1lTVVV8dlp68MzR0dHRHVJVCiE0igovnzXEPbS3p6uqSV07kYQSGzk3n7m8mhcXjAEGCwstK5WUgog8uLisqV27ZuTF04wm+tnW0dnb2trm5vqwQBwyf2d7X/f/tEWGDAxga2tvs7SiSE5fcXBidXFxdp7N2T0XXENoto+MEhk99F1NT2e67ebCw9HR1dhHQ1IJDy46JS+fmdCetrGmpMhGSR00ERwbOX22uJkhIg2GASp1VnArnZSG4rnazMaOzJrGw8uLhC7X5dXV1drah4cTnBNESWu3Zu3m29qZERJYWmpqoe6Xk6alSF1NVHRgc3F8283Zx83hXX+zragcHT//r6/3ta/r4+DK1dzZ+PRdUVBVdn90dt3Q1deQkIOGwMmoRh0ZHB18vZOKhQUgIhZRcWBTc39u1uPo5seKiorRjsfM5IwCKZ2a8djV+PoQDAUumamvtbrk4+fz2sQYG1pFa7OgqNeclIOi6e5WcC8y5fjx8fLn8+XqabOmpEAdfW5H7Li46Kno4OLO3Nz4+qxJUU13b3r62cfY0jExg4zJwsKoWFlDXX+9ExQVODsscKdNeB56f7705eQdBgYFIzSKx9GHAQglNzOZ2NXdMhZCQicv2u3yh87r6/WPHB48GzJpsYIW3NScicLh6kMJJ9HH3D5596/27Kxps6GiQFg3N8TZ0dHM4ODg6Ov5+PjdmlxOZWe6897O2disbraPjcjCyalGWVp6fj0ZHXp8dXVxe19OWmFru+jh5ENQUAkKIi7V0cIBUHp9OjSc1CM0mbhLSm+5jok4mczn9upcWh54a7Oxghzc1dXOyeXsR1Bw+M34Yb67r+nJtLOwo6BISXKe0djZ0ZnC4eqqXHn4mzJtTU1FRY7H1cfVnr63uY/DyMDGjuhdX3p6Wlpzc3d/YfS4t0tLarFFqeDkQ1BQUAkLcD48F1BWeno8NTucCgounZpFuqaIFDg61NPYR0Rde/ezs4CCwJvfmo7b8/KpUXFjXn63v7nrpKi2kJGRgqKiBtbW3MzGOMQ9rOhBVSUqbWpLRBQRFNDS09U=",Sn;function xd(){if(Sn)return Sn;let i=atob(Ov),e=new Uint8Array(16384*4);for(let t=0;t<16384;t++){let n=4*i.charCodeAt(1024+t);for(let s=0;s<4;s++)e[4*t+s]=i.charCodeAt(n+s)}return Sn=new Nt(e,128,128),Sn.colorSpace=Wn,Sn.flipY=!1,Sn.wrapS=Sn.wrapT=Yt,Sn.generateMipmaps=!0,Sn.minFilter=Dt,Sn.magFilter=ut,Sn.anisotropy=2,Sn.needsUpdate=!0,Sn}var Bv=`
 float hashCell(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
 float groove(float d,float r,float aa){return (1.-smoothstep(max(.0,r-aa),r+aa,d))*min(1.,r/aa);}
 vec2 jointMask(vec2 d,vec2 r,vec2 aa){
  return (1.-smoothstep(max(vec2(0.),r-aa),r+aa,d))*min(vec2(1.),r/aa);
 }
`,zv=`
 vec2 uvStone=vMapUv*vec2(10.,16.);
 // The base colour tile's top-down row 15 is UV row 0: align the joints
 // to the actual block colours rather than putting a seam mid-stone.
 uvStone.x-=.5*mod(floor(uvStone.y)+1.,2.);
 vec2 tile=floor(uvStone),st=fract(uvStone);
 vec2 fw=max(fwidth(vMapUv)*3.6,vec2(.0004));
 vec2 joint=min(st,1.-st)*vec2(.6,.375);
 float wear=hashCell(tile),oxide=hashCell(tile+vec2(2.6,.9));
 // Each cut exposes a different patch. Explicit gradients keep the offset
 // between blocks out of the mip selection. One lookup for XY, AO and polish.
 vec2 field=vNormalMapUv*12.83;
 vec4 grit=textureGrad(normalMap,field+vec2(wear,oxide),dFdx(field),dFdy(field));
 float quartz=.72-grit.a;
 float pit=1.-grit.b;
 vec2 chip=vec2(clamp(.0034+.0016*(wear-.5)+.014*pit-.003*quartz,.0022,.008));
 vec2 gap=jointMask(joint,chip,fw);
 vec2 lip=jointMask(joint,chip+.0055,fw);
 vec2 damp=jointMask(joint,chip+.018,fw);
 float mortar=max(gap.x,gap.y);
 float border=max(damp.x,damp.y);
 float rim=max(lip.x,lip.y)-mortar;
 float block=1.-smoothstep(.052,.21,max(fw.x,fw.y));
 vec3 tint=mix(vec3(.91,.95,1.01),vec3(1.08,1.025,.96),oxide);
 diffuseColor.rgb*=mix(vec3(1.),tint*(.885+.295*wear),block);
 diffuseColor.rgb*=(1.+.57*quartz+.105*rim-.14*border);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.057,.049,.044)*(.92+quartz),mortar*.94);
 vec2 slope=(grit.rg*2.-1.)*.81+sign(st-.5)*(lip-gap)*(.39*block);
 float occlusion=grit.b*(1.-.31*mortar-.085*border);
 float finishRough=grit.a+.13*border+.11*(wear-.5)*block;
`,kv=`
 vec2 wood=vMapUv*4.;
 float plank=floor(wood.y*8.);
 float edgeShift=hashCell(vec2(plank,2.4));
 vec2 board=vec2(wood.x*.5+edgeShift,wood.y*8.);
 vec2 st=fract(board),joint=min(st,1.-st)*vec2(2.,.125);
 vec2 fw=max(vec2(.00025),fwidth(wood)*.6);
 float boardDetail=1.-smoothstep(.018,.078,fw.y);
 float seed=hashCell(floor(board));
 vec2 gap=jointMask(joint,vec2(.0031,.0027),fw);
 vec2 lip=jointMask(joint,vec2(.008,.0068),fw);
 float seam=max(gap.x,gap.y),bevel=max(lip.x,lip.y);
 float knotX=(st.x-.13-seed*.74)*2.,knotY=(st.y-.19-.61*edgeShift)*.125;
 float knotD=length(vec2(knotX*.48,knotY));
 float curl=exp(-knotD*38.)*smoothstep(.22,.45,seed)*boardDetail;
 // Earlywood bends around the knot, with narrow, darker latewood streaks.
 float fibre=wood.y+sin(wood.x*2.1+seed*5.)*.008+sin(wood.x*5.8+seed*17.)*.0026
           -curl*.025*clamp(knotY*78.,-1.,1.);
 float phase=fibre*425.+sin(fibre*206.+edgeShift*25.)*1.28+seed*91.;
 float detail=1.-smoothstep(1.15,3.5,fwidth(phase));
 float rings=sin(phase);
 float latewood=smoothstep(.5,1.,rings);
 // Stretch the mipmapped pore field along the board rather than drawing
 // another high-frequency sine. No discrete screen-space relief derivatives.
 vec4 pores=texture2D(normalMap,vec2(wood.x*.17+seed,fibre*3.1));
 float grain=detail*(.06-.23*latewood-.074*rings)+.55*(.72-pores.a);
 float rot=seed*23.;vec2 flange=joint-vec2(.035,.023);
 float aa=max(fw.x,fw.y);
 float cap=groove(length(flange),.0051,aa);
 float head=groove(length(flange),.0036,aa);
 float slot=groove(abs(dot(flange,vec2(sin(rot),cos(rot)))),.0007,aa)*head;
 float cut=mix(.5,seed,boardDetail);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.31,.237,.17),.22+cut*.22);
 diffuseColor.rgb*=max(.29,.9+.28*cut+grain-.85*curl+.16*curl*rings*detail);
 diffuseColor.rgb*=(1.-.77*seam)*(1.-.28*bevel);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.038),cap);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.425,.395,.352),head-slot);
 vec2 slope=sign(st-.5)*(lip-gap)*(.46*boardDetail);
 slope.y+=.49*(pores.g-.5)+.052*cos(phase)*detail;
 slope+=sign(st-.5)*flange*58.*(cap-head);
 float occlusion=1.-.4*seam-.17*bevel-.2*(cap-head);
 float finishRough=.58+.16*cut+.09*latewood*detail+.23*(pores.a-.72)-.41*head;
`;function vd(i,e){return i.normalMap=xd(),i.customProgramCacheKey=()=>e?"coastal-pine":"flamed-granite",i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("void main() {",Bv+`
void main() {`).replace("#include <color_fragment>",`#include <color_fragment>
`+(e?kv:zv)).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(finishRough,.16,.98);").replace("#include <normal_fragment_maps>","normal=normalize(tbn*vec3(slope,1.));").replace("#include <aomap_fragment>",`#include <aomap_fragment>
     reflectedLight.indirectDiffuse*=occlusion;
     reflectedLight.indirectSpecular*=occlusion;`)},i}var us=Math.PI,Rn=2*us,mn=(i,e,t)=>new H(i,e,t),Vv=mn(0,1,0),js=i=>()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296;function Bl(i,e,t){let n=i==="stone",s=i==="wood",r=i==="grass",o=i==="tar",a=n?320:256,c=256,l=new Uint8ClampedArray(a*c*4),h=n?[177,171,164]:s?[148,112,88]:r?[141,125,78]:[85,85,90],f=Float32Array.from({length:160},()=>22*e()-11);for(let p=0;p<c;p++){let y=15-(p>>4),m=f[31-(p>>3)];for(let g=0;g<a;g++){let v=(p*a+g)*4,S=(g+(y&1)*16)%a>>5,T=(n?f[y*10+S]:s?m:0)+(e()+e()-1)*(o?63:r?57:35);l[v]=h[0]+T,l[v+1]=h[1]+T,l[v+2]=h[2]+T;let w=(p>>5)*8,x=w+8&63,b=g>>5,I=b+1&7,C=(g&31)/32,L=(p&31)/32;l[v+3]=n||s?255:128+11*((f[w+b]*(1-C)+f[w+I]*C)*(1-L)+(f[x+b]*(1-C)+f[x+I]*C)*L)}}if(r)for(let p=0;p<5800;p++){let y=e()*a,m=e()*c,g=e()-.78,v=e()-.58,S=3+e()*7,_=e()<.47?-43:51;for(let T=0;T<S;T++){let w=((m&255)*a+(y&255))*4;l[w]=l[w]*.58+(h[0]+_)*.42,l[w+1]=l[w+1]*.58+(h[1]+_)*.42,l[w+2]=l[w+2]*.58+(h[2]+_*.78)*.42,y+=g,m+=v}}let u=new Nt(new Uint8Array(l.buffer),a,c);u.colorSpace=Ht,u.wrapS=u.wrapT=Yt,u.generateMipmaps=!0,u.magFilter=ut,u.minFilter=Dt,u.anisotropy=t?2:4,u.needsUpdate=!0;let d=new zt({map:u,vertexColors:!0,roughness:.88});return s||n?vd(d,s):(d.customProgramCacheKey=()=>i,d.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec4 grain=texture2D(map,${r?"mat2(9.,-3.,2.,4.)":"mat2(5.,-3.,3.,5.)"}*vMapUv);
   float patchiness=texture2D(map,vMapUv*.193).a+.46*sampledDiffuseColor.a-.73;
   float speck=grain.r-${r?".269":".099"};
   diffuseColor.rgb*=max(.37,1.+${r?"1.52":"2.3"}*speck+.49*patchiness);
   ${r?"diffuseColor.rgb*=mix(vec3(.73,.92,.87),vec3(1.14,1.02,1.12),smoothstep(-.29,.26,patchiness+.29*grain.a-.145));":""}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(.85+.23*patchiness+.32*speck,.54,.99);").replace("#include <normal_fragment_maps>",`vec2 slope=vec2(dFdx(speck),dFdy(speck));
    normal=normalize(normal-vec3(slope*1.7,0.));`)},d)}function Gv(i){let e=js(20097),t=i?128:256,n=t-1,s=Float32Array.from({length:384},e),r=new Float32Array(t*t),o=new Uint8ClampedArray(t*t*4);for(let l=0;l<t;l++){let h=l/t,f=.21*Math.sin(Rn*h*3)+.059*Math.sin(Rn*h*14);for(let u=0;u<t;u++){let d=u/t,p=16*d+f+.063*(e()-.5),y=8*h+.17*Math.sin(Rn*d*6+f),m=Math.floor(p),g=Math.floor(y),v=10,S=10,_=0;for(let x=g-1;x<=g+1;x++)for(let b=m-1;b<=m+1;b++){let I=((x&7)*16+(b&15))*3,C=p-b-s[I],L=y-x-s[I+1],N=C*C+L*L;N<v?(S=v,v=N,_=s[I+2]):N<S&&(S=N)}let T=Math.min(1,(S-v)*5),w=u+t*l;r[w]=.23+(.43+.23*_)*T+.15*(e()-.5)-.18*v,o[w*4+2]=r[w]*255,o[w*4+3]=255*(.63*_+.37*e())}}for(let l=0;l<t;l++)for(let h=0;h<t;h++){let f=4*(l*t+h);o[f]=127.5+.36*t*(r[l*t+(h-1&n)]-r[l*t+(h+1&n)]),o[f+1]=127.5+.27*t*(r[(l-1&n)*t+h]-r[(l+1&n)*t+h])}let a=new Nt(new Uint8Array(o.buffer),t,t);a.wrapS=a.wrapT=Yt,a.magFilter=ut,a.minFilter=Dt,a.generateMipmaps=!0,a.needsUpdate=!0;let c=new zt({vertexColors:!0,normalMap:a,roughness:.91});return c.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec4 plate=texture2D(normalMap,vNormalMapUv);
    vec4 flake=texture2D(normalMap,vNormalMapUv*vec2(3.7,2.8));
    float crust=smoothstep(.62,.89,.67*plate.a+.41*flake.a);
    vec3 rind=mix(vec3(.79,.84,.88),vec3(1.14,1.02,.95),plate.a);
    diffuseColor.rgb=mix(diffuseColor.rgb*rind,vec3(.205,.218,.153),crust*.72);
    diffuseColor.rgb*=max(.18,(.06+1.47*plate.b)*(.54+.73*flake.b));`).replace("#include <normal_fragment_maps>","normal=normalize(tbn*vec3(2.2*(plate.rg-.5)+1.2*(flake.rg-.5),1.));")},c}function _d(i,e,t,n,s,r){let{p:o,uv:a,rgb:c,indices:l}=i,h=mn(),f=mn(),u=mn(),d=mn(),p=new Be(r),y=s*Rn,m=0;for(let g=0;g<e.length;g++){let v=o.length/3,S=t[g],_=e[g];g&&(m+=_.distanceTo(e[g-1])),h.subVectors(e[Math.min(g+1,e.length-1)],e[Math.max(g-1,0)]).normalize(),f.set(h.y,-h.x,0).normalize(),u.crossVectors(f,h);for(let T=0;T<=n;T++){let w=Rn*T/n+y,x=Math.cos(w*5+s)+.53*Math.cos(w*3-.27*m),b=S*(1+x*(_.y<.1?.145:.047));d.copy(_).addScaledVector(f,b*Math.cos(w)).addScaledVector(u,b*Math.sin(w)),o.push(d.x,d.y,d.z),a.push(T/n,s+m/(n>6?1.19:.63));let I=255*(_.y<.1?.52:1+.075*x);if(c.push(Math.round(p.r*I),Math.round(p.g*I),Math.round(p.b*I)),g&&T<n){let C=v+T,L=C-n-1;l.push(L,C,L+1,C,C+1,L+1)}}}}function Ch({p:i,uv:e,rgb:t,indices:n,normals:s}){let r=new Mt;return r.setAttribute("position",new je(i,3)),r.setAttribute("uv",new je(e,2)),r.setAttribute("color",new Vn(t,3,!0)),r.setIndex(n),s?r.setAttribute("normal",new je(s,3)):r.computeVertexNormals(),r}function Hv(i){let e=document.createElement("canvas"),t=i?256:384;e.width=e.height=t;let n=e.getContext("2d"),s=js(7341),r=Array.from({length:7},()=>[]),o=(l,h,f,u,d)=>r[l].push(h,f,u,d);for(let l=-5;l<=5;l++){let f=249-Math.abs(l)*2,u=l*.23+(s()-.5)*.18,d=198-Math.abs(l)*22+s()*14,p=Math.sin(u)*d,y=-Math.cos(u)*d;o(0,128,f,128+p,f+y);for(let m=0;m<13;m++){let g=.16+.064*m,v=u+(m%2?1:-1)*(.39+.74*s())*(1.32-.71*g),S=128+p*g,_=f+y*g,T=(.14+.12*s())*d,w=Math.sin(v)*T,x=-Math.cos(v)*T;o(1,S,_,S+w,_+x);for(let b=0;b<28;b++){let I=.23+s()*.77,C=v+(b%2?1:-1)*s()*1.18,L=7+s()*13,N=S+I*w,D=_+I*x,z=2+Math.min(4,Math.floor(1.57*g+1.16*I+s()*2.36));o(z,N,D,N+Math.sin(C)*L,D-Math.cos(C)*L)}}}n.translate(t*.5,t*.974),n.scale(t/324,t/290),n.translate(-128,-249),n.lineCap="round";let a=["#b38865","#967554","#728067","#94a47c","#bcc896","#d2dca6","#f5eab4"];r.forEach((l,h)=>{n.beginPath(),n.strokeStyle=a[h],n.lineWidth=[3.5,1.75,1.72,1.54,1.32,1.06,.81][h];for(let f=0;f<l.length;f+=4)n.moveTo(l[f],l[f+1]),n.lineTo(l[f+2],l[f+3]);n.stroke()});let c=new es(e);return c.colorSpace=Ht,c.anisotropy=i?1:2,c}function Eh(i){let e=[],t=[],n=[],s=[],r=[];for(let o=0;o<i;o++){let a=o*2.4,c=Math.cos(a),l=Math.sin(a),h=.76+.12*Math.sin(o*17),f=.91+.26*Math.cos(o*7),u=e.length/3;for(let d=0;d<=2;d++)for(let p of[-1,1]){let y=d*.5,m=p*h,g=(y-.035)*1.32*f;e.push(m*c+g*l,(y-.035)*(.42+.83*Math.sin(o*5.5))+y*y*.33,g*c-m*l),r.push(.61*l+p*.52*c,.19+.33*y,.61*c-p*.52*l),t.push((p+1)*.5,y);let v=106+139*y;if(n.push(v,v,v),d&&p===1){let S=u+2*d;s.push(S-2,S-1,S,S,S-1,S+1)}}}return Ch({p:e,uv:t,rgb:n,indices:s,normals:r})}function Wv(i){let e=js(5591),t=[],n=[],s=[],r=[],o=[];for(let a=0;a<(i?10:17);a++){let c=2.4*a,l=Math.cos(c),h=Math.sin(c),f=.22*e(),u=a<2,d=u?.011:.014+.022*e(),p=u?.26:.27+.49*e(),y=u?1.28+e()*.25:.45+.62*e(),m=u?[0,.7,.82,1]:[0,.56,1];for(let g of m){let v=u&&g===.82?.036:d*(1-.97*g),S=t.length/3,_=(.31+.68*g)*(.78+.21*e());for(let T of g===1?[0]:[-1,1]){let w=f+g*g*p;t.push(l*w-h*v*T,g*y*(u?1:1.45-.6*g),h*w+l*v*T),o.push(.43*l,.73,.43*h),n.push((T+1)*.5,g),s.push(255*_,(u?231:194)*_,(u?163:99)*_)}g>0&&r.push(S-2,S-1,S),g>0&&g<1&&r.push(S-1,S+1,S)}}return Ch({p:t,uv:n,rgb:s,indices:r,normals:o})}function yd(i,e,t,n){let s=new qr({map:e,vertexColors:!0,side:pn,alphaTest:e?.29:0,alphaToCoverage:!!e&&!t});return s.customProgramCacheKey=()=>e?"windbreak":"tussock",s.onBeforeCompile=r=>{r.uniforms.breezeClock=i,e||(r.uniforms.grassRange=n),r.vertexShader=`uniform float breezeClock, grassRange;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   mat3 basis=mat3(instanceMatrix);
   vec3 stem=instanceMatrix[3].xyz;
   ${e?"":`float d=distance(cameraPosition,stem);
    float coverage=1.-smoothstep(grassRange*.60,grassRange,d);
    transformed*=coverage;`}
   float cycle=breezeClock*(6.2831853/2400.);
   float phase=dot(stem.xz,vec2(.53,.23));
   float front=sin(phase+cycle*572.)+.44*sin(1.87*phase+cycle*1190.-stem.y*.55);
   float flutter=sin(phase*4.96+cycle*2304.+position.x*1.6);
   float tip=uv.y*uv.y;
   float bend=${e?"(.18+.75*tip)*(.065*front+.017*flutter)*smoothstep(.5,4.,stem.y)":"tip*(.025*front+.007*flutter)*coverage"};
   vec3 displacement=vec3(-bend,-.22*abs(bend),-.36*bend);
   // Undo instance rotation and non-uniform scale; bend is in metres.
   transformed+=(displacement*basis)/vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));`),r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
   normal*=faceDirection;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
    #if NUM_DIR_LIGHTS > 0
     float through=max(0.,dot(directionalLights[0].direction,-normalize(vViewPosition)));
     reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*(.009+.087*pow(through,5.));
    #endif`),e&&(r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
   diffuseColor.rgb/=max(.34,sampledDiffuseColor.a);`))},s}function Md(i,e,t,n={}){let s=js(82171),r=js(712039),o=[],a=(k,_e,ve,Re,G)=>o.push([k,_e,ve,Re,G]);a(0,.021,0,14.6,14.6),a(41,-.015,-63,12,12);let c=Bl("stone",s,t),l=Bl("grass",s,t),h=Bl("wood",s,t),f=Bl("tar",s,t),u=js(1487584939),d=new zt({vertexColors:!0,roughness:.41,metalness:.37}),p=new zt({vertexColors:!0,roughness:.82}),y=new ei({vertexColors:!0}),m=new Map;function g(k,_e,ve,Re,G,Z,R=0,ue=0){if(ue){let ee=k.attributes.position,re=k.attributes.normal;for(let ie=0;ie<ee.count;ie++){let A=Math.abs(re.getY(ie))<.6,M=A&&Math.abs(re.getX(ie))>.7?ee.getZ(ie):ee.getX(ie);k.attributes.uv.setXY(ie,(M+Re)/ue,((A?-ee.getY(ie):ee.getZ(ie))+Z)/ue)}}typeof R=="number"?k.rotateY(R):k.applyQuaternion(R),k.translate(Re,G,Z);let W=k.attributes.position,q=new Be(ve).multiplyScalar(255),U=new Uint8ClampedArray(W.count*3);for(let ee=0;ee<W.count;ee++)q.toArray(U,ee*3);k.setAttribute("color",new Ct(new Uint8Array(U.buffer),3,!0)),m.has(_e)||m.set(_e,[]),m.get(_e).push(k)}let v=(k,_e,ve,Re,G,Z,R,ue,W=0,q=0)=>g(new ni(Z,R,ue),k,_e,ve,Re,G,W,q),S=(k,_e,ve,Re,G,Z,R,ue,W=16)=>g(new ts(Z,R,ue,W),k,_e,ve,Re,G);function _(k,_e,ve,Re,G,Z=7){let R=Re.clone().sub(ve),ue=ve.clone().lerp(Re,.5);g(new ts(G,G,R.length(),Z),k,_e,ue.x,ue.y,ue.z,new dn().setFromUnitVectors(Vv,R.normalize()))}function T(k,_e,ve,Re,G){let Z=new Hr(new Vs(ve.map(([R,ue])=>new Fe(R,-ue))));Z.rotateX(-us/2),g(Z,k,_e,0,Re,0,0,G)}let w=ud.map(k=>k[0]===140?[110,-92]:k[0]===109&&k[1]===-51?[107,-56]:k);T(l,12829613,w.flatMap(k=>k[0]===90?[[90,-38],[89,-38],[82.25,-38]]:k[0]===89?[[82.25,29],[89,29],[89,31]]:[k]),-.045,7),T(c,16777215,[[-211,-27],[0,-27],[82.28,-24],[82.28,29],[79,35],[63,53],[60,40],[-11,40],[-11,24],[-211,20]],-.012,6),T(c,15657705,[[2,-42],[80,-42],[95,-55],[106,-72],[109,-86],[96,-99],[0,-168],[-5,-114]],-.022,6),T(c,14800850,[[57,53],[65,51],[65,93],[73,159],[64,159],[53,91]],-.02,6);function x(k,_e){for(let ve=1;ve<k.length;ve++){let[Re,G]=k[ve-1],[Z,R]=k[ve],ue=Math.hypot(Z-Re,R-G),W=Math.atan2(G-R,Z-Re);_e(ue,W,(U,ee=0)=>[Re+(Z-Re)*U+Math.sin(W)*ee,G+(R-G)*U+Math.cos(W)*ee],ve)}}x(po,(k,_e,ve,Re)=>{let[G,Z]=ve(.5);v(f,16777215,G,-.101+Re*6e-4,Z,k+1.5,.22,7.2,_e,5);for(let R of[-3.24,3.24,0]){let[ue,W]=ve(.5,R);v(p,R?13814200:14983996,ue,.034,W,k,.007,.105,_e)}});for(let k=-4;k<=4;k++)v(p,16117469,56,.046,k,6.2,.008,.46);for(let k of[-23,-21,18,20,-5,5])v(c,9867148,-80,-.003,k,252,.015,.37,0,5);for(let k=-203;k<49;k+=12)v(c,13286316,k,-.005,-1,1,.01,44,0,6);for(let k of[8,8.38,12.5,13.3,18]){let _e=new Gr(k,k+(k===13.3?.68:.18),128);_e.rotateX(-us/2),g(_e,c,11571577,0,.011,0,0,6)}for(let[k,_e,ve,Re]of[[5.32,.075,.18,9537670],[5.04,.19,.16,11839902],[4.83,.285,.1,4802641],[4.51,.34,.08,5399915],[2.1,.415,.2,4012857],[1.87,.598,.246,7561817]])S(p,Re,0,_e,0,k,k+.018,ve,96);for(let k of[4.68,3.7,2.38])g(new Xr(k,.047,8,100).rotateX(us/2),d,13209929,0,.39,0);for(let k=0;k<48;k++)v(d,11766359,3.03*Math.cos(k*Rn/48),.389,3.03*Math.sin(k*Rn/48),1.08,.025,.056,-k*Rn/48);let b=Array.from({length:6},()=>[]);function I(k,_e,ve,Re){let G=new Ot;G.position.set(k,_e,ve),G.rotation.set(u()*.38,u()*us,u()*.32),G.scale.set(Re*(1+u()),Re*(.34+u()*.62),Re),G.updateMatrix(),b[Math.floor(u()*6)].push([G.matrix,new Be().setScalar(.51+u()*.7)])}x([...w,w[0]],(k,_e,ve,Re)=>{for(let G=0;G<Math.ceil(k/2);G++){let[Z,R]=ve(G/Math.ceil(k/2));if((Z<88||R<-38||R>29||Z>90)&&v(f,8947594,Z,-2.1,R,2.5,4,.6,_e,2),Math.abs(R)<205&&Z>42)for(let ue=0;ue<3;ue++){let[W,q]=ve((G+u())/Math.ceil(k/2),-u()*7);I(W,-2.82,q,.34+u()*1.8)}}});for(let k=0;k<106;k++)I(135+(u()+u()-1)*17,-2.6,-44+(u()+u()-1)*21,1+u()*3.35);for(let k=0;k<74;k++)I(116+(u()-.5)*22,-2.95,-83+(u()-.5)*33,.55+u()*2.45);for(let k=0;k<176;k++)u();let C=gd(i,b,t,n);for(let k=0;k<=12;k++)v(c,k>9?7761512:12761515,82.65+k*.53,-.14-k*.207,-4.5,1.1,.263,67.4,0,3.8);function L(k,_e=.02){x(k,(ve,Re,G)=>{let Z=Math.ceil(ve/2.15);for(let R=0;R<=Z;R++){let[ue,W]=G(R/Z);S(d,3883335,ue,_e+.52,W,.047,.073,1.04,8),S(p,6513251,ue,_e+.08,W,.1,.12,.16,8)}for(let R of[.24,.49,.73,1.03])_(d,R>1?10387555:9606037,mn(G(0)[0],_e+R,G(0)[1]),mn(G(1)[0],_e+R,G(1)[1]),R>1?.057:.019)})}L([[107,-74],[106,-69],[100,-58],[91,-50],[82,-43],[82,-20]]),L([[82,-5],[82,29],[79,35],[65,56],[63,73],[63,88],[70,151]]);for(let[k,_e,ve]of go){g(new ts(ve,ve,.51,48),h,16777215,k,-.216,_e,0,4);let Re=[];for(let G=0;G<=64;G++){let Z=G*Rn/64,R=k+(ve-.09)*Math.cos(Z),ue=_e+(ve-.09)*Math.sin(Z);if(Math.abs(Z-us)<(k<150?.51:0)||Math.abs(Z-3.61)<(k>150?.35:0)||k<150&&Math.abs(Z-.465)<.54){L(Re.splice(0));continue}Re.push([R,ue]),G%7===0&&S(p,4931904,R,-2.31,ue,.18,.3,4.2)}L(Re)}mo.forEach(([k,_e,ve,Re],G)=>x([[k,_e],[ve,Re]],(Z,R,ue)=>{let W=G?3.83:0,q=G?5.98:3.85,[U,ee]=ue(.5);v(h,16447990,U,-.21,ee,Z,.484,3.9,R,4);for(let re of[-1.85,1.85]){L([ue(W/Z,re),ue(1-q/Z,re)]);for(let ie=W+1;ie<Z-q;ie+=5){let[A,M]=ue(ie/Z,re*.8);S(p,4932928,A,-2.47,M,.17,.28,4.7)}}}));let N=[];function D(k,_e,ve=5.6){N.push([k,_e]),a(k,.026,_e,.86,.86),e.round(k,_e,.19),S(d,4210496,k,ve*.5,_e,.055,.108,ve),S(d,4735818,k,.32,_e,.14,.2,.64);for(let Re of[-1,1])_(d,4735558,mn(k,ve-.65,_e),mn(k+Re*.82,ve,_e),.044),S(y,16768941,k+.82*Re,ve,_e,.18,.12,.22),S(d,4342342,k+.82*Re,ve+.15,_e,.08,.26,.12)}for(let k=-198;k<=42;k+=24)D(k,-21.8),D(k,19.8);for(let k of[-36,-19,17,36,62,82,108])D(k<35?66:54,k);for(let k=-8;k<=8;k++)for(let _e of[49,64])if(Math.abs(k)>2){let ve=k*2.3;S(d,5460309,_e,.39,ve,.097,.1,.78,10),S(d,12296056,_e,.71,ve,.102,.102,.064,10),e.round(_e,ve,.11)}for(let k of[-19,19])for(let _e=-184;_e<39;_e+=24){e.block(_e,k,2.35,.65),a(_e,.019,k,3.85,1.52);for(let ve of[-.88,.88])v(d,3419952,_e+ve,.235,k,.11,.46,.55);for(let ve=-2;ve<=2;ve++)v(p,9330751,_e,.47,k+ve*.109,2.35,.072,.096);for(let ve=0;ve<3;ve++)v(p,8673084,_e,.605+ve*.14,k+Math.sign(k)*.28,2.35,.11,.063)}let z=new Map,J=Gv(t),ae=n.clock??new gt(0),V=new Ot;function te(k,_e,ve){let Re=k<-248,G=Re?"ridge":k>0?"strip":Math.floor(k/65)*2+(_e>0?1:0);z.has(G)||z.set(G,{foliage:[],tufts:[],leaders:[],forks:[],distant:Re});let{foliage:Z,tufts:R,leaders:ue,forks:W}=z.get(G);a(k,-.037,_e,ve*.62,ve*.58),e.round(k,_e,.18);let q=mn(k+u()*1.3-.65,ve*.78,_e+u()-.5),U=mn(k,-.15,_e),ee=U.clone().lerp(q,.46).add(mn(-.22,.012,.16*Math.sin(k))),re=U.clone().lerp(ee,.17),ie=U.clone().lerp(ee,.51);ie.z+=.058*Math.cos(_e),ie.x+=.053*Math.sin(k),ue.push([[U,re,ie,ee,q],[.035*ve,.031*ve,.026*ve,.022*ve,.008*ve],Re?6:t?9:12,r(),7427912]);let A=Rn*r();for(let M=0;M<9;M++){let P=A+M*2.38+.38*(r()-.5),B=ve*(.32-M*.032),O=q.clone().add(mn(B*Math.sin(P),(.05*M-.19)*ve,B*Math.cos(P))),X=ee.clone().lerp(q,.084+M*.105),$=X.clone().lerp(O,.62);if($.y-=.135,$.x+=r()*.16-.08,$.z+=r()*.16-.08,ue.push([[X,$,O],[.061,.039,.013],Re?3:5,r(),6573633]),!Re)for(let Q of[-1,1]){let ne=O.clone().add(mn(.098+Q*ve*.103*Math.cos(P),.132,-Q*ve*.112*Math.sin(P)));W.push([[$,ne],[.027,.009],4,r(),6705216])}V.position.copy(O),V.rotation.set(u()*.4-.2,P,u()*.36-.18,"YXZ"),V.scale.set(ve*.23,ve*(.07+u()*.07),ve*.18),V.updateMatrix(),Z.push([V.matrix.clone(),new Be([5465922,6320967,5269321,7501893][M%4]).multiplyScalar(.77+u()*.63)])}if(!Re)for(let M=0;M<8;M++){let P=Rn*r(),B=.31+r()**2*2.6,O=k+Math.cos(P)*B,X=_e+Math.sin(P)*B,$=r(),Q=.065+.19*r()**2;for(let ne=0;ne<4;ne++){let xe=O+(r()-.5)*.64,Te=X+(r()-.5)*.38,F=Q*(.54+r()*.85);xe>0&&(Te<-41.5||Te>-27+.0365*xe-.4)||(V.position.set(xe,-.048,Te),V.rotation.set(0,Rn*r(),0),V.scale.set(F,F*(.85+r()*.47),F),V.updateMatrix(),R.push([V.matrix.clone(),new Be($<.26?10067544:$<.69?13084780:15324833)]))}}}for(let k=0;k<155;k++){let _e=-219+u()*229,ve=(u()<.48?-1:1)*(30+u()*61);_e>-169&&_e<-109&&ve<0||_e>-95&&_e<-47&&ve<0||_e<-163&&ve>0&&ve<40||_e>-14||te(_e,ve,3+u()*6)}for(let k=0;k<26;k++)te(4+u()*42,-30-u()*10,3.4+u()*3.6);for(let k=0;k<40;k++)te(-274-u()*95,u()*368-180,8+u()*10);let K=128,oe=new Uint8Array(K*K*4);for(let k=0;k<K*K;k++){let _e=Math.hypot((k%K+.5)/64-1,((k/K|0)+.5)/64-1);oe.set([24,16,21,Math.round(138*Math.min(1,Math.max(0,(1-_e)*1.68))**2)],k*4)}let de=new Nt(oe,K,K);de.magFilter=ut,de.needsUpdate=!0;let pe=new vn(new Gn(1,1).rotateX(-us/2),new ei({map:de,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),o.length);o.forEach(([k,_e,ve,Re,G],Z)=>pe.setMatrixAt(Z,new et().makeScale(Re,1,G).setPosition(k,_e,ve))),i.add(pe);let Ae=new Nt(oe.map((k,_e)=>_e%4===3?k:255),K,K);Ae.magFilter=ut,Ae.needsUpdate=!0;let j=new ei({transparent:!0,depthWrite:!1,blending:$r,map:Ae,color:16760693,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),le=new vn(pe.geometry,j,N.length);N.forEach(([k,_e],ve)=>le.setMatrixAt(ve,new et().makeScale(14,1,11).setPosition(k,.017,_e))),i.add(le);let be=new gt(30),se=yd(ae,Hv(t),t),ce=yd(ae,null,t,be),Ce=Eh(t?6:9),Ge=Eh(5),Ue=Eh(3),We=Wv(t),Xe=[];function qe(k,_e,ve,Re){let G=new vn(k,_e,ve.length);return ve.forEach(([Z,R],ue)=>{G.setMatrixAt(ue,Z),G.setColorAt(ue,R)}),G.name=Re,G.receiveShadow=!0,G.computeBoundingBox(),G.computeBoundingSphere(),G.boundingSphere.radius+=.25,i.add(G),G}for(let{foliage:k,tufts:_e,leaders:ve,forks:Re,distant:G}of z.values()){let Z={p:[],rgb:[],uv:[],indices:[]};for(let U of ve)_d(Z,...U);let R=Z.indices.length;for(let U of Re)_d(Z,...U);let ue=new vt(Ch(Z),J);ue.name="Black pine \xB7 split bark",ue.castShadow=ue.receiveShadow=!0,i.add(ue);let W=qe(Ce,se,k,"Black pine \xB7 terminal sprays");if(W.castShadow=!0,G){W.geometry=Ue;continue}let q=qe(We,ce,_e,"Winter sedge");Xe.push({trunks:ue,leaves:W,grass:q,coarse:R})}z.clear();for(let k=0;k<18*(1+258*2+216);k++)u();let pt=new is(1,1);pt.setAttribute("color",new Vn(new Uint8Array(pt.attributes.position.count*3).fill(255),3,!0));let rt=new vn(pt,p,55);for(let k=0;k<55;k++){let _e=1.21+k*.07,ve=540+u()*164,Re=12+u()*62;rt.setMatrixAt(k,new et().makeScale(118,Re,145).setPosition(ve*Math.cos(_e),-10,ve*Math.sin(_e))),rt.setColorAt(k,new Be(5396322))}rt.name="Inland ridge",i.add(rt);let yt;for(let[k,_e]of m){let ve=new vt(hd(_e),k);ve.castShadow=k!==y&&k!==l&&k!==f,ve.receiveShadow=!0,i.add(ve),k===h&&(yt=ve)}return Object.assign((k,_e,ve)=>{let Re=1-St.smoothstep(n.sun?.y??1,-.092,.028);y.color.setScalar(.52+2.9*Re),j.opacity=.41*Re,le.visible=Re>.001,C(_e,ve),be.value=(t?18:30)*ve;for(let{leaves:G,trunks:Z,grass:R,coarse:ue}of Xe){let W=G.boundingBox.distanceToPoint(_e.position),q=G.geometry,U=W<(t?17:32)*ve+(q===Ce?4:0),ee=W<(t?66:104)*ve+(q!==Ue?9:0);G.geometry=U?Ce:ee?Ge:Ue,Z.geometry.setDrawRange(0,U?1/0:ue),R.visible=R.boundingBox.distanceToPoint(_e.position)<be.value+(R.visible?4:0)}},{field:C.field,deck:yt,canopy:se.map,bark:J.normalMap})}function Sd(i,e){let t={...hs},n=new Set,s=document.querySelector("aside"),r=s.firstElementChild,o,a,c,l=0,h=0,f=0,u=0,d=1,p=!1,y=!1,m=T=>{d=Math.max(.65,Math.min(1.85,d*T))};i.addEventListener("wheel",T=>{p&&!T.ctrlKey&&(m(Math.exp(.001*T.deltaY)),T.preventDefault())},{passive:!1});let g=(T,w)=>{(T||w)&&(y=!0),t.yaw+=T,t.pitch=Math.max(-1.42,Math.min(1.42,t.pitch+w))};function v(){n.clear(),o=a=c=null,l=h=f=u=0,r.style.transform="",s.className="",s.style.cssText=""}addEventListener("blur",v),document.addEventListener("visibilitychange",v),addEventListener("keydown",T=>{!p||T.ctrlKey||T.metaKey||T.altKey||(n.add(T.code),T.code.startsWith("Arrow")&&T.preventDefault())}),addEventListener("keyup",T=>n.delete(T.code)),i.oncontextmenu=T=>T.preventDefault(),i.onpointerdown=T=>{if(!p)return;let w=T.pointerType!=="mouse",x={id:T.pointerId,x:T.clientX,y:T.clientY};if(w&&x.x<innerWidth*.43&&x.y>innerHeight*.53&&!a)a=x,s.style.left=a.x+"px",s.style.top=a.y+"px",s.className="active";else if(!o)o=x;else if(w&&!c&&!a)c=x;else return;i.setPointerCapture(T.pointerId)},i.onpointermove=T=>{if(a?.id===T.pointerId){let w=T.clientX-a.x,x=T.clientY-a.y,b=Math.max(38,Math.hypot(w,x));l=w/b,h=-x/b,r.style.transform=`translate(${38*l}px,${-38*h}px)`}else if(o&&c&&(o.id===T.pointerId||c.id===T.pointerId)){let w=()=>Math.max(12,Math.hypot(o.x-c.x,o.y-c.y)),x=w(),b=o.id===T.pointerId?o:c;b.x=T.clientX,b.y=T.clientY,m(x/w())}else if(o?.id===T.pointerId){let w=2.25/Math.max(320,Math.min(innerWidth,innerHeight));g((o.x-T.clientX)*w,(T.clientY-o.y)*w),o.x=T.clientX,o.y=T.clientY}},i.onpointercancel=i.onlostpointercapture=i.onpointerup=T=>{a?.id===T.pointerId&&(a=null,l=h=0,r.style.transform="",s.className="",s.style.cssText=""),o?.id===T.pointerId&&(o=c,c=null),c?.id===T.pointerId&&(c=null)};let S=(...T)=>+T.some(w=>n.has(w));function _(T){if(!p)return;g((S("KeyE")-S("KeyQ"))*1.65*T,(S("PageUp")-S("PageDown"))*T);let w=l+S("KeyD","ArrowRight")-S("KeyA","ArrowLeft"),x=h+S("KeyW","ArrowUp")-S("KeyS","ArrowDown"),b=(S("ShiftLeft","ShiftRight")?6:a?3.9:2.85)/Math.max(1,Math.hypot(x,w)),I=1-Math.exp(-T*18),C=Math.cos(t.yaw),L=Math.sin(t.yaw);f+=((C*x-L*w)*b-f)*I,u+=((L*x+C*w)*b-u)*I,(x||w)&&(y=!0),e.move(t,f*T,u*T)}return{p:t,nav:e,advance:_,clear:v,enable(){v(),p=!0},get zoom(){return d},get moved(){return y}}}var _o=Object.freeze({latitude:36.0767677,longitude:129.5687222}),nn=Math.PI/180,yo=16/60*nn,Ad=-50/60*nn,Pn=864e5,bd=9*36e5,Ed=_o.latitude*nn,{sin:cn,cos:Qs,tan:Cd,atan2:Xv,asin:qv,sqrt:Yv,floor:vo}=Math,wd=cn(Ed),Td=Qs(Ed),zl=i=>vo((i+bd)/Pn)*Pn-bd,Rh=i=>String(i).padStart(2,"0");function Ph(i,e=!1){let t=vo((i-zl(i))/1e3);return Rh(vo(t/3600))+":"+Rh(vo(t/60)%60)+(e?":"+Rh(t%60):"")}var Ih=i=>Ph(i+3e4);function Rd(i,e){let t=i/Pn-10957.5,n=t/36525,s=(280.46646+n*(36000.76983+3032e-7*n))%360*nn,r=(357.52911+n*(35999.05029-1537e-7*n))*nn,o=.016708634-n*(42037e-9+1267e-10*n),a=cn(r)*(1.914602-n*(.004817+14e-6*n))+cn(2*r)*(.019993-101e-6*n)+289e-6*cn(3*r),c=(125.04-1934.136*n)*nn,l=s+(a-.00569-.00478*cn(c))*nn,h=(23+(26+(21.448-n*(46.815+n*(59e-5-.001813*n)))/60)/60+.00256*Qs(c))*nn,f=Cd(h/2)**2,u=f*cn(2*s)-2*o*cn(r)+4*o*f*cn(r)*Qs(2*s)-.5*f*f*cn(4*s)-1.25*o*o*cn(2*r),d=(i%Pn/Pn*360+_o.longitude-180)*nn+u,p=cn(h)*cn(l),y=Yv(1-p*p),m=y*Qs(d),g=qv(wd*p+Td*m);return e&&(e.yaw=Xv(wd*m-Td*p,-y*cn(d)),e.sidereal=(280.46061837+360.98564736629*t+_o.longitude)%360*nn),g}function Pd(i){return 1.02/(60*Cd((i+10.3/(i+5.11))*nn))}var Zv=34/60/Pd(-50/60);function Jv(i){let e=i/nn;if(i<Ad){let n=e+.8333333333333334,s=Math.max(0,1+n/3);return(34/60-.14*n)*nn*s*s*(3-2*s)}let t=1-Math.min(1,(e+50/60)/6);return nn*Pd(e)*(1+(Zv-1)*t*t)}function kl(i,e={}){e.altitude=Rd(i,e),e.apparent=e.altitude+Jv(e.altitude);let t=Qs(e.apparent);return e.x=t*Qs(e.yaw),e.y=cn(e.apparent),e.z=t*cn(e.yaw),e}function Lh(i){let e=zl(i);function t(n){let s=n?e:e+Pn/2,r=s+Pn/2;for(;r-s>1;){let o=vo((s+r)/2);Rd(o)>=Ad===n?r=o:s=o}return r}return{day:e,rise:t(!0),set:t(!1)}}var{sin:In,cos:$s,PI:Id,exp:Kv,abs:er}=Math,Ye=i=>Kv(-i*i),dt=(i,e,t)=>St.smoothstep(t,i,e);function Dh({points:i,faces:e}){let t=i.length/6,n=e.length/4,s=new Map,r=new Float32Array((t+3*n)*6),o=new Uint16Array(n*16),a=new Uint8Array(t),c=new Uint16Array(4),l=0;for(let h=0;h<n;h++){let f=t+h;for(let u=0;u<4;u++){let d=e[h*4+u],p=e[h*4+(u+1)%4],y=d<p?d*t+p:p*t+d,m=s.get(y);if(m===void 0){m=t+n+s.size,s.set(y,m);for(let g=0;g<6;g++)r[6*m+g]=(i[6*d+g]+i[6*p+g])*.25}c[u]=m,a[d]++;for(let g=0;g<6;g++)r[6*f+g]+=i[6*d+g]*.25}for(let u=0;u<4;u++){let d=e[h*4+u],p=e[h*4+(u+1)%4],y=c[u];o[l++]=d,o[l++]=y,o[l++]=f,o[l++]=c[(u+3)%4];for(let m=0;m<6;m++)r[6*y+m]+=r[6*f+m]*.25,r[6*d+m]+=i[6*p+m]+r[6*f+m]}}for(let h=0;h<t;h++){let f=a[h];for(let u=6*h;u<6*h+6;u++)r[u]=r[u]/(f*f)+i[u]*(1-2/f)}return{points:r,faces:o}}var jv=[[0,0,0,1.49,1.14],[.12,0,0,1.48,1.13],[1.31,.07,.05,1.31,.98],[2.53,.12,.15,1.095,.786],[3.04,.11,.145,1.16,.748],[3.54,.08,.05,1.08,.665],[4.02,.02,-.15,1.42,.76],[4.58,-.08,-.37,1.7,.695],[5.14,-.2,-.57,1.875,.57],[5.61,-.26,-.685,1.96,.475],[5.91,-.29,-.655,1.985,.41]],Qv=[[[-1.81,5.55,-.1],[-2.21,6.46,.25],[-2.28,7.22,.89],[-2.29,7.68,1.45]],[[-.86,5.86,-.5],[-1.14,7.04,-.14],[-1.19,7.86,.55],[-1.03,8.34,1.29]],[[.17,5.98,-.66],[.04,7.29,-.41],[.09,8.12,.26],[.17,8.53,1.09]],[[1.2,5.88,-.4],[1.4,6.97,-.1],[1.58,7.7,.58],[1.63,8.08,1.32]],[[2.18,4.16,.09],[2.44,5.31,.73],[2.36,6.25,1.31],[1.975,6.97,1.88]]],$v=[[.124,1.035],[.297,.885],[.422,1.055],[.553,.817],[.706,.956],[.804,.874],[.92,.79],[.978,.55]],e_=[.39,.449,.469,.433,.539],Uh=(i,e,t)=>new H(i,e,t);function t_(i){let e=[],t=[],n=[];function s(l,h,f,u=0,d=0,p=0){return e.push(l,h,f,u,d,p),e.length/6-1}function r(l,h,f=!1){for(let u=0;u<h.length;u++){if(f&&(u===8||u===9))continue;let d=(u+1)%h.length;t.push(l[u],l[d],h[d],h[u])}}function o(l,h,f=!1){for(let u=0;u<l.length;u+=2){let d=l[u],p=l[u+1],y=l[(u+2)%l.length];f?t.push(y,p,d,h):t.push(d,p,y,h)}}for(let[l,[h,f,u,d,p]]of jv.entries()){let y=[],m=dt(3,5.31,h),g=dt(4.57,5.9,h);for(let v=0;v<20;v++){if(l===6&&v===9){y.push(null);continue}let S=(v-4)*Id/10,_=v<=8?v:v===9?8:v===19?0:18-v,T=(_-4)/4,w=v<=8?1:v>=10&&v<=18?-1:0,x=w&&er(T)===1?.83:1,b=f+d*((1-m)*In(S)+m*T*(w?.975:1.03)),I=h+g*(-.295*T*T+.185*T+(_%2?.108:-.05)),C=p*((1-m)*$s(S)+m*x*w),L=u+C+T*T*m*(.426-.181*T)+g*w*(_%2?.105:-.074);y.push(s(b,I,L))}l?r(n[l-1],y,l===6||l===7):o(y,s(0,0,0),!0),n.push(y)}let a=n.at(-1),c=[a[19]];for(let l=2;l<=6;l+=2){let h=a[l]*6,f=a[18-l]*6;c.push(s(e[h],e[h+1]-(l===2?.202:l===4?.148:.175),.42*e[h+2]+.58*e[f+2]))}c.push(a[9]);for(let[l,h]of Qv.entries()){let f=l*2,u=l===4,d=u?[n[7][8],n[6][8],n[5][8],n[5][9],n[5][10],n[6][10],n[7][10],n[7][9]]:[a[f],a[f+1],a[f+2],c[l+1],a[16-f],a[17-f],a[18-f],c[l]],p=new Ii(h.map(([m,g,v],S)=>Uh(m+(i?0:(l-1.55)*.028*S),g,v+(i?0:.036*S*S))));for(let[m,g]of $v){let v=p.getPointAt(m),S=p.getTangentAt(m),_=Uh(1,0,0);u&&_.set(.65,-1+1.1*m,m*.87);let T=_.clone().cross(S).normalize();_.crossVectors(S,T);let w=[];for(let x=0;x<8;x++){let b=(x-1)*Id/4+(u?.285:.135*(l-1.7))*m,I=In(b),C=$s(b),L=e_[l]*g*(x%2?1.058:1.19),N=v.clone().addScaledVector(_,L*I).addScaledVector(T,L*C*(C>0?1.11:.94-.115*dt(.73,.92,m))).addScaledVector(S,.049*C*dt(.75,.985,m));w.push(s(N.x,N.y,N.z,u?-m:m,I,C))}r(d,w),d=w}let y=p.getPointAt(1).addScaledVector(p.getTangentAt(1),.045);o(d,s(y.x,y.y,y.z,u?-1.03:1.03,0,0))}return{points:e,faces:t}}var Ld=[.421,.705],n_=[.365,.687];function i_(i,e,t,n,s,r,o,a){let c=0,l=0,h=0,f=a?.035:.044;if(n<.12){let u=dt(-.39,.23,t+.67*dt(3.57,5.7,e)),d=1-u,p=Ye((e-3.3)/1.3),y=dt(3.22,4.15,e)*(1-dt(5.2,5.9,e)),m=.17+.455*(e-4.29)**2+.016*In(9*e),g=Ye((i+.22)/.84)*Ye((e-4.86)/.68);c+=u*y*(.31*Ye((i-m-.55)/.68)+.203*Ye((i+1.16+.24*(e-4.3))/.485)-.137*g),c+=u*(.139*Ye((i-.56-1.08*(e-3.74))/.54)*Ye((e-4.14)/.67)-.087*Ye((i-1.42)/.335)*Ye((e-5.06)/.36)),h=u*(.42*g+.57*Ye((i-1.44)/.47)*Ye((e-5.24)/.6));let v=a?.085:.059;l+=u*y*(Ye((i-m+.05)/v)+.41*Ye((i-m+.173)/(.82*v)));let S=e-4.88-.325*i+.086*i*i+.026*In(6*i);if(l+=u*Ye((i+.7)/1.08)*Ye((e-5.19+.069*i-.13*i*i)/v),l+=u*Ye((i-.1)/1.12)*(Ye(S/v)+.49*Ye((S-.14+.12*i)/(.84*v))),l+=u*Ye((i+.32)/.37)*Ye((i+.4-.21*(e-4.39)**2)/v)*Ye((e-4.3)/.64)*.53,l+=u*Ye(i/.85)*(Ye((e-3.49-.083*i*i-.081*i)/v)+.68*Ye((e-3.28+.074*i)/v)),u&&e>4.66){let T=i+.285,w=e-5.56+.083*T*T-.092*T;c+=u*Ye(w/.237)*(.082-.048*$s(6.47*T))*dt(4.66,5.18,e)}if(c+=p*(.096*u*Ye((i+.16-.105*(e-3))/.164)+.074*Ye((i-.41+.15*(e-3))/.136)),c+=.126*Ye((i+1.012)/.225)*Ye((e-3.115)/.215),c+=.096*Ye((i-1.14)/.24)*Ye((e-3.29)/.278),c+=u*.082*Ye((i+.694+.34*(e-3.5))/.247)*Ye((e-3.62)/.5),c+=u*Ye((e-1.89)/1.27)*(.066*Ye((i-.69+.14*e)/.222)+.052*Ye((i+.74-.172*e)/.115)),d>0){for(let w=0;w<4;w++){let x=i+.13-(w-1.65)*(.38+.226*(e-3.22));c+=d*(.067*Ye(x/.152)*Ye((e-4.54)/1.61)+.118*Ye(x/.31)*Ye((e-5.8+.043*i*i)/.24))}let T=i+.46-.123*In(3*e)-.053*In(6.2*e)-.19*(e-3);c+=d*(.047*Ye(T/.074)*Ye((e-3.16)/2.5)+.033*Ye((T+.64*(e-4.3))/.062)*Ye((e-4.88)/.61))}let _=1-dt(0,.12,n);c*=_,l*=_,h*=_}if(n>.04){let u=dt(.01,.71,r),d=dt(.1,.62,-r),p=n+.034*s*s-.012*s+.004*In(18*i),y=1-(o?dt(2.04,2.32,i):dt(1.84,2.13,-i)),m=a?.009*y:0;f=St.lerp(.049,f,y);for(let _=0;_<2;_++){let T=o?St.lerp(Ld[_],n_[_],y):Ld[_],w=p-T;l+=u*(Ye(w/(.017+m))+.45*Ye((w-.048)/(.014+m))),l+=.39*d*(Ye((w+.035)/(.012+m))+Ye((w-.017)/(.013+m))),c+=(.052*d+.022*s*s)*Ye(w/.044)}let g=Ye((n-.245)/.107),v=Ye((n-.56)/.089);l+=.8*u*Ye((p-.121)/(.019+m))*(o?1-y:1),c+=u*(.051*Ye((n-.861)/.083)+.025*Ye((n-.29)/.093)),c+=y*(u*((o?.074:.025)*g+.048*v)-s*s*(o?.012:.033)*g);let S=o?-s:s*(i+.3)<0?er(s):er(s)*(1-dt(.7,1.38,er(i+.3)));if(h+=dt(.03,.14,n)*(1-dt(.15,.58,n))*dt(.1,.83,S),d&&n>.735){let _=((s/(o?.63:.564))**4+((n-.867+.009*s*s)/.087)**4)**.25;c+=d*.033*(1-dt(.82,1.05,_)),l+=d*.72*Ye((_-1.07)/.129)}}return[c-f*l,Math.min(1,h+.68*l)]}function s_(i,e){let t=Dh(Dh(t_(i)));e||(t=Dh(t));let{points:n,faces:s}=t,r=n.length/6,o=new Mt,a=new Float32Array(r*3),c=new Uint8Array(r*2),l=new Uint16Array(s.length*1.5);for(let d=0,p=0;d<s.length;d+=4){let y=s[d],m=s[d+1],g=s[d+2],v=s[d+3];l[p++]=y,l[p++]=m,l[p++]=g,l[p++]=g,l[p++]=v,l[p++]=y}for(let d=0;d<r;d++)for(let p=0;p<3;p++)a[3*d+p]=n[6*d+p];o.setIndex(new Ct(l,1)),o.setAttribute("position",new Ct(a,3)),o.computeVertexNormals();let h=o.attributes.normal.array,f=0;for(let d=0;d<r;d++){let p=3*d,y=a[p],m=a[p+1],g=a[p+2],v=n[2*p+3],S=er(v),[_,T]=i_(y,m,g,S,n[2*p+4],n[2*p+5],v<0,e),w=In(4*y+3*m+In(8*g))*In(5*g-4*m)+.52*$s(11*y+9*m)*In(12*g+3*y),x=dt(5.12,5.44,m)*(1-dt(.025,.128,S)),b=(_+.012*w+.004*In(27*y+11*g)*$s(21*m-7*g))*dt(.06,.4,m)*(1-x),I=i?1:.735,C=(i?1:.53)*(.241*dt(0,3.46,m)-.65*dt(3.37,6.69,m));a[p]=(i?-1:1)*I*(g+b*h[p+2]-.22*dt(3.22,6.3,m)),a[p+1]=m+b*h[p+1]-(i?0:1.26*dt(0,3.67,m)),a[p+2]=I*(y+b*h[p]+C),f=Math.max(f,a[p+1]);let L=x*dt(5.42,5.9,m)*dt(-.28,.62,$s((y+.29)*6.48))*(1-dt(1.5,1.92,er(y+.29))),N=Math.min(1,T+.67*L+.78*(1-dt(0,.165,m)));c[d*2]=Math.round(255*N),c[d*2+1]=Math.round(255*(1-N)*dt(.009,.114,_+.023*w+.037*dt(.78,.925,S)))}if(!i)for(let d=0;d<l.length;d+=3){let p=l[d];l[d]=l[d+1],l[d+1]=p}let u=(i?8.5:5.5)/f;for(let d=1;d<a.length;d+=3)a[d]*=u;return o.setAttribute("castSurface",new Ct(c,2,!0)),o.computeVertexNormals(),o}function r_({sun:i=Uh(.876,.065,.477),clock:e=new gt(0),solarRGB:t=new gt(new Be(1,.48,.19))}){let n=new Uint8Array(32768),s=713;for(let a=0;a<n.length;a++)s=Math.imul(s,1664525)+1013904223>>>0,n[a]=s>>>24;let r=new Ri(n,32,32,32);r.format=Mi,r.wrapS=r.wrapT=r.wrapR=Yt,r.magFilter=ut,r.minFilter=Dt,r.generateMipmaps=!0,r.needsUpdate=!0;let o=new zt({metalness:.74,roughness:.39});return o.onBeforeCompile=a=>{a.uniforms.castNoise=new gt(r),a.uniforms.castSun=new gt(i),a.uniforms.castTime=e,a.uniforms.castTint=t;let c=`varying vec4 castPos; varying vec4 castWear;
`;a.vertexShader=Js+`uniform float castTime; attribute vec2 castSurface;
`+c+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       castPos=vec4(position,1.-step(0.,modelMatrix[3].y));
       castPos.y+=modelMatrix[3].y;
       castWear=vec4(castSurface,normal.y,0.);
       // The foamy waterline and bronze share the exact spectral phases.
       // Skip the two wave samples entirely above the splash zone.
       if(castPos.y < -1.1){
         vec2 p=(modelMatrix*vec4(position,1.)).xz;
         castWear.w=max(breakers(p,castTime),breakers(p,castTime-.86)-.057);
       }`),a.fragmentShader=c+`
      uniform highp sampler3D castNoise;
      uniform vec3 castSun;
      uniform vec3 castTint;
    `+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float cavity=castWear.x,wear=castWear.y,marine=castPos.w;
        float ledge=smoothstep(.04,.82,castWear.z);
        float bloom=texture(castNoise,castPos.xyz*vec3(.107,.056,.107)).r-.5;
        float runs=texture(castNoise,castPos.xyz*vec3(.77,.082,.77)+.049*bloom).r-.5;
        float grain=texture(castNoise,castPos.xyz*1.41+.052*runs).r-.5;
        float pits=texture(castNoise,castPos.xyz*5.9).r-.5;
        // Streaks collect in recesses, but the raised bronze stays burnished.
        float stain=bloom+.58*runs+.46*grain+.34*pits+.12*marine+.21*cavity-.17*wear;
        float tarnish=smoothstep(-.04,.42,stain);
        float polish=wear*(1.-.8*tarnish);
        float spray=castPos.y+2.7+.37*bloom+.26*runs+.18*grain;
        float brine=1.-smoothstep(.44,1.22,spray);
        float wet=1.-smoothstep(.045,.49,spray-castWear.w);
        float crystals=smoothstep(-.08,.43,grain+pits+.69*runs);
        float crust=(1.-wet)*crystals*(.76*brine+.22*ledge*(.29+.71*marine));
        vec3 alloy=vec3(.173,.093,.047)+vec3(.10,.069,.032)*polish;
        vec3 oxide=mix(vec3(.047,.098,.086),vec3(.086,.194,.164),smoothstep(.22,.63,stain));
        vec3 coating=mix(alloy,oxide,tarnish);
        coating*=clamp(1.+.28*bloom+.33*runs+.39*grain+.52*pits-.12*cavity-.14*wet,.56,1.58);
        diffuseColor.rgb*=mix(coating,vec3(.36,.333,.263),crust);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor+=.188*tarnish+.075*cavity+.095*grain+.112*pits+.21*crust-.084*polish;
        roughnessFactor=mix(roughnessFactor,.194+.072*tarnish+.044*grain,wet);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor=(metalnessFactor+.116*polish-.448*tarnish)*(1.-crust)*(1.-.2*wet);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        // Surface gradient in metres. Mips suppress subpixel pores and the
        // tangent-plane projection keeps bumps attached at grazing angles.
        float relief=(.0021*runs+.0026*grain+.0012*pits+.002*crust)*(1.-.62*wet);
        vec3 du=-dFdx(vViewPosition),dv=-dFdy(vViewPosition);
        vec3 r1=cross(dv,normal),r2=cross(normal,du);
        float det=dot(du,r1);
        vec3 slope=(dFdx(relief)*r1+dFdy(relief)*r2)*sign(det);
        normal=normalize(max(abs(det),1.e-9)*normal-slope);`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        // Occlude the sky under curled fingers, not the moving direct sun.
        reflectedLight.indirectDiffuse*=1.-.33*cavity;
        reflectedLight.indirectSpecular*=1.-.42*cavity;`).replace("#include <opaque_fragment>",`// Glancing light off the rough cast, only towards the dawn.
        vec3 keyDir=normalize(mat3(viewMatrix)*castSun);
        float beam=smoothstep(-.00465,.008,castSun.y);
        float backlight=beam*smoothstep(.945,.9995,-dot(geometryViewDir,keyDir));
        float grazing=pow4(1.-saturate(dot(normal,geometryViewDir)));
        float edge=backlight*grazing*smoothstep(-.365,.072,dot(normal,keyDir));
        // Light scattered in the last few metres veils the silhouette close to the sun.
        float veil=beam*exp(-32.*length(geometryViewDir+keyDir));
        outgoingLight+=vec3(.008,.009,.011)*backlight*(1.+.41*bloom+.35*grain-.32*cavity);
        vec3 tint=mix(castTint,vec3(1.,.73,.56),.19);
        outgoingLight+=tint*(.093*veil+.59*edge*(1.+grain+.67*wet+.28*polish-.43*cavity));
        #include <opaque_fragment>`)},o.addEventListener("dispose",()=>r.dispose()),o}function Dd(i,e,t={}){let n=r_(t);function s(r,o,a,c,l){let h=new vt(s_(r,e),n);return h.name=r?"Homigot \u2022 Sea right hand":"Homigot \u2022 Land left hand",h.castShadow=h.receiveShadow=!0,h.position.set(o,a,c),h.rotation.y=l,i.add(h),h}return s(!1,0,.72,0,-.21),s(!0,120.77,-3.04,1.79,-.275)}function Vl(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function Ud(i,e,t,n){let s=new Nt(new Uint8Array(i.buffer),e,t);return s.wrapS=s.wrapT=Yt,s.magFilter=ut,s.minFilter=Dt,s.generateMipmaps=!0,s.anisotropy=n?1:4,s.needsUpdate=!0,s}function o_(i){let e=i?128:256,t=Vl(9321),n=new Uint8ClampedArray(e*e*4),s=new Float32Array(64*e);for(let o=0;o<s.length;o++)s[o]=t()-.5;function r(o,a,c,l){let h=o*c,f=a*l,u=Math.floor(h),d=Math.floor(f),p=d*e,y=(d+1&l-1)*e,m=u+1&c-1,g=s[p+u]*(1-h+u)+s[p+m]*(h-u),v=s[y+u]*(1-h+u)+s[y+m]*(h-u);return g+(v-g)*(f-d)}for(let o=0;o<e;o++)for(let a=0;a<e;a++){let c=a/e,l=o/e,h=4*(o*e+a);n[h]=128+173*r(c,l,8,8)+91*r(c,l,32,32),n[h+1]=128+159*r(c,l,64,4)+113*r(c,l,128,16),n[h+2]=128+225*r(c,l,64,64),n[h+3]=t()*255}return Ud(n,e,e,i)}function a_(i){let e=i?16:24,t=e*8,n=t*2,s=Vl(714),r=new Uint8ClampedArray(n*t*4),o=new Float32Array(n*t),a=Float32Array.from({length:64},s);for(let c=0;c<t;c++){let l=Math.floor(c/e),h=(c%e+.5)/e,f=l%2*e;for(let u=0;u<n;u++){let d=(u+f)%n,p=(d%(2*e)+.5)/e,y=a[l*8+Math.floor(d/(2*e))]-.5,m=s()-.5,g=c*n+u,v=Math.min(p,2-p)*110,S=Math.min(h,1-h)*80,_=Math.min(v,S)-.047*Math.max(0,8-Math.abs(v-S))**2+1.85*m,T=St.smoothstep(_,1.3,9.6+2.4*y);r[4*g+2]=185+56*T+16*y+11*m,r[4*g+3]=255*(1-T),o[g]=T*(.0032+.0015*y)+56e-5*m}}for(let c=0;c<t;c++)for(let l=0;l<n;l++){let h=c*n+l,f=l?h-1:h+n-1,u=l===n-1?h-n+1:h+1,d=c?h-n:h+n*(t-1),p=c===t-1?h-n*(t-1):h+n;r[4*h]=127.5*(1+(o[f]-o[u])*n/(2*1.76)),r[4*h+1]=127.5*(1+(o[d]-o[p])*t/(2*.64))}return{normalMap:Ud(r,n,t,i)}}function l_(i,e){let t=new gt(o_(e)),n=new gt(i.sun??new H);function s(r,o,a,c){let l=new zt({vertexColors:!0,roughness:o,metalness:a,...c});return l.defines[r]=1,e&&(l.defines.ARCH_LOW=1),l.onBeforeCompile=h=>{h.uniforms.coastalWear=t,h.uniforms.facadeSun=n,h.vertexShader=`
        varying vec3 vCoat;
        #ifndef ARCH_BRICK
          attribute vec4 edgeDistance;
          varying vec4 vEdges;
        #endif
        #ifdef ARCH_GLASS
          varying vec2 vBay;
        #endif
      `+h.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float across = abs(normal.x) > .85 ? position.z : position.x;
        vec2 wallUV = abs(normal.y) > .7 ? position.xz : vec2(across,position.y);
        vCoat = vec3(wallUV,position.y);
        #ifndef ARCH_BRICK
          vEdges = edgeDistance * (1./512.);
        #endif
        #ifdef ARCH_GLASS
          vBay = uv;
        #endif`),h.fragmentShader=`
        uniform sampler2D coastalWear;
        varying vec3 vCoat;
        #ifndef ARCH_BRICK
          varying vec4 vEdges;
        #endif
        #ifdef ARCH_GLASS
          uniform vec3 facadeSun;
          varying vec2 vBay;
        #endif
      `+h.fragmentShader.replace("#include <normal_fragment_maps>",`
        #ifdef ARCH_BRICK
          vec4 bond = texture2D(normalMap,vNormalMapUv);
        #endif
        vec4 wash = texture2D(coastalWear,vCoat.xy*vec2(.257,.151))-.5;
        #ifdef ARCH_LOW
          vec4 grain = wash;
        #else
          vec4 grain = texture2D(coastalWear,vCoat.xy*1.37)-.5;
        #endif
        float damp = 1.-smoothstep(.035,.65,vCoat.z+.21*wash.r+.09*wash.g);
        float runs = smoothstep(.08,.44,wash.g+.23*wash.r);
        #ifndef ARCH_BRICK
          vec2 edge = min(vEdges.xy,vEdges.zw);
          vec2 aa = max(fwidth(vEdges.xy),vec2(.0001));
        #endif
        #ifdef ARCH_GLASS
          // Sealant and accumulated salt along the bottom of a recessed pane.
          vec2 inset = smoothstep(vec2(.003),vec2(.041)+aa,edge);
          float seal = dot(1.-inset,vec2(.04)/(.04+aa));
          seal = min(seal,1.);
          float film = .45*runs + (1.-smoothstep(0.,.16,vEdges.y))*(.55+wash.r);
          diffuseColor.rgb *= (.95-.54*seal+.16*wash.r)*(1.-.24*damp);
          roughnessFactor += .075*film+.1*seal+.035*grain.a;
          vec2 bow = (vEdges.xy-vEdges.zw)/max(vEdges.xy+vEdges.zw,vec2(.01));
          vec2 bend = .009*bow+.008*wash.rg+.006*(max(vBay.yx,vec2(0.))-.5);
          vec3 upright = viewMatrix[1].xyz;
          vec3 acrossPane = cross(upright,normal);
          normal = normalize(normal + acrossPane*bend.x + upright*bend.y);
        #else
          float wear = .078*wash.r-.052*runs+.055*grain.b+.061*grain.a;
          diffuseColor.rgb *= (1.+wear)*(1.-damp*vec3(.36,.34,.32));
          roughnessFactor += .083*grain.r+.06*wash.g-.13*damp;
          #ifdef ARCH_BRICK
            // The mortar takes up moisture first. Washed-out lime high on
            // the wall gives way to mineral streaks under each drip course.
            float gap = vCoat.z > 19.5 ? 21.51-vCoat.z : min(19.15-vCoat.z,mod(3.75-vCoat.z,3.14));
            float drip = exp(-max(0.,gap)*2.6);
            float splash = 1.-smoothstep(.68,1.74,vCoat.z+.25*wash.r+.13*grain.b);
            float stain = (.11+.44*runs)*drip+.19*splash+.14*runs+.12*bond.a;
            float fleck = smoothstep(.31,.57,grain.b+.29*grain.a+.16*wash.r);
            diffuseColor.rgb *= bond.b*(1.-vec3(.63,.78,.98)*(stain+.18*fleck));
            diffuseColor.rgb *= 1.-.28*drip*drip*drip;
            roughnessFactor += .09*bond.a-.18*splash-.08*drip;
            normal = normalize(tbn*vec3((bond.rg*2.-1.)+.098*grain.ba,1.));
          #else
            // A filtered rolled edge catches the grazing key. Use face derivatives
            // rather than a fixed axis, including on diagonals and roof ribs.
            #ifdef ARCH_ALLOY
              float radius = .006;
              roughnessFactor += .11*runs;
              metalnessFactor *= 1.-.27*runs;
            #else
              float radius = .0035;
            #endif
            #if defined(ARCH_ALLOY) || !defined(ARCH_LOW)
              vec2 curve = (1.-smoothstep(vec2(0.),aa+radius,edge))*radius/(aa+radius);
              vec2 slope = sign(vEdges.xy-vEdges.zw)*curve;
              vec3 along = dFdy(vViewPosition)*dFdx(vEdges.y)-dFdx(vViewPosition)*dFdy(vEdges.y);
              along *= inversesqrt(max(1.e-22,dot(along,along)));
              normal = normalize(normal+.78*(slope.x*along+slope.y*cross(normal,along)));
            #endif
            normal = normalize(normal+mat3(viewMatrix)*vec3(grain.b,grain.a,grain.r)*.074);
          #endif
        #endif`),r==="ARCH_GLASS"&&(h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
        // Reuse Three's filtered scene probe and shadowed key, including their
        // actual colour and intensity. No second sky, cube pass or painted sun.
        vec3 ray = transformDirectionByInverseViewMatrix(reflect(-geometryViewDir,normal),viewMatrix);
        float lobe = smoothstep(.988,1.,dot(ray,facadeSun));
        float facing = clamp(dot(geometryViewDir,normal),0.,1.);
        float horizon = smoothstep(-.16,.075,ray.y);
        vec3 sky = reflectedLight.indirectSpecular * mix(1.12,3.18,facing)*(.48+.52*horizon);
        vec3 gleam = reflectedLight.directSpecular * (.73+.39*lobe);
        float dusk = 1.-smoothstep(-.075,.052,facadeSun.y);
        vec3 inside = totalDiffuse * (.42+.2*vBay.y);
        // Opaque, depth-writing panes. Project the sightline into a shallow
        // reveal and onto an interior plane, independent of facade rotation.
        vec2 slope = vec2(dot(geometryViewDir,acrossPane),dot(geometryViewDir,upright))/max(.12,facing);
        vec2 size = vEdges.xy+vEdges.zw;
        vec2 back = vEdges.xy-slope*.135;
        vec2 reveal = smoothstep(-aa,aa,min(back,size-back));
        float openPane = reveal.x*reveal.y;
        if (vBay.x < -.5) {
          // The lantern's annular Fresnel optic is shared across all 16
          // panes. Use one cylinder in site space to keep the rings aligned.
          vec3 eye = cameraPosition-vec3(41.,23.44,-63.);
          vec3 dir = transformDirectionByInverseViewMatrix(-geometryViewDir,viewMatrix);
          vec2 axis = dir.xz*inversesqrt(max(.001,dot(dir.xz,dir.xz)));
          float offset = dot(eye.xz,vec2(-axis.y,axis.x));
          float chord = sqrt(max(0.,.84*.84-offset*offset));
          float lensY = eye.y-(dot(eye.xz,axis)+chord)*dir.y/max(.1,length(dir.xz));
          float rim = max(abs(offset)-.84,abs(lensY)-.78);
          float blur = max(.008,fwidth(rim));
          float lens = 1.-smoothstep(-blur,blur,rim);
          float rings = cos(72.*lensY)*(1.-smoothstep(.018,.052,fwidth(lensY)));
          float core = exp(-3.8*offset*offset-6.*lensY*lensY);
          inside *= .5+.96*lens;
          inside += lens*(.88+.23*rings)*(sky*.44+vec3(1.,.66,.31)*dusk*(.7+6.*core));
        } else {
          // A rolled shade and recessed slats, fading to their average
          // reflectance when a pixel covers more than half a slat.
          float depthY = vEdges.y-.36*slope.y;
          float shadeY = size.y*(.56+.39*vBay.x)-depthY;
          float penumbra = .012+aa.y;
          float shade = smoothstep(-penumbra,penumbra,-shadeY);
          float slats = cos(84.*depthY)*(1.-smoothstep(.015,.037,fwidth(depthY)));
          inside *= mix(.7,1.8+.42*slats,shade)*(.46+.54*openPane);
          float lit = smoothstep(.69,.91,vBay.x)*dusk;
          inside += vec3(.33,.151,.054)*lit*(.67+.22*wash.r)*(.45+.55*openPane)*(1.-.62*shade);
        }
        outgoingLight = (inside*(.34+.66*facing)+sky+gleam)*(1.-.68*seal-.08*film);
        #include <opaque_fragment>`))},l}return{weather:t.value,solid:s("ARCH_COAT",.8,0),alloy:s("ARCH_ALLOY",.32,.47),brick:s("ARCH_BRICK",.84,0,a_(e)),glass:s("ARCH_GLASS",.165,.18)}}function*Nd(i,e,t={},n=!1){let s=Math.PI,r=s/2,o=s,a=-r,{sin:c,cos:l,tan:h}=Math,f=16052712,u=11907238,d=12174280,p=7569029,y=3424328,m=2238764,g=4350059,v=11371867,S=new zn;S.name="\uD638\uBBF8\uACF6 \uAC74\uCD95",i.add(S);let _=Vl(3264873162),T=Vl(1947),{weather:w,solid:x,alloy:b,brick:I,glass:C}=l_(t,n);yield;let L=typeof document<"u"?document.createElement("canvas"):null,N,D,z=new Map;if(L){L.width=2048,L.height=1024,N=L.getContext("2d");let W=new es(L);W.colorSpace=Ht,W.anisotropy=4,D=new zt({map:W,alphaTest:.32,roughness:.6,vertexColors:!0})}let J=new Map,ae=new Be,V=new Map,te,K,oe,de;function pe(W,q,U=0){te=W,K=q,oe=l(U),de=c(U)}function Ae(W){for(let[q,U]of J){let ee=new Mt;ee.setAttribute("position",new je(U.p,3)),ee.setAttribute("color",new Vn(U.rgb,3,!0)),U.uv.length&&ee.setAttribute("uv",new je(U.uv,2)),U.edges.length&&ee.setAttribute("edgeDistance",new $n(U.edges,4)),ee.setAttribute("normal",new Rr(U.normals,3,!0));let re=U.index.length;ee.setIndex(U.trim.length?U.index.concat(U.trim):U.index),ee.computeBoundingSphere();let ie=new vt(ee,q);if(ie.name=W,ie.castShadow=q!==D,ie.receiveShadow=!0,ie.matrixAutoUpdate=!1,U.trim.length&&re){let{center:A,radius:M}=ee.boundingSphere,P=ee.index.count;ie.onBeforeShadow=()=>ee.setDrawRange(0,re);let B=!0;ie.onBeforeRender=(O,X,$)=>{B=$.position.distanceTo(A)-M<(B?56:49)*Math.max(1,$.projectionMatrix.elements[5]*.5),ee.setDrawRange(0,B?P:re)}}S.add(ie)}J.clear()}function j(W,q,U=x,ee,re){let ie=J.get(U);ie||(ie={p:[],rgb:[],normals:[],index:[],trim:[],uv:[],edges:[]},J.set(U,ie));let A=ie.p.length/3,M=U===b||U===C||U===x&&!n,P=M&&W.length===4,B=W[0],O=W[1],X=W[W.length-1],$=O[0]-B[0],Q=O[1]-B[1],ne=O[2]-B[2],xe=X[0]-B[0],Te=X[1]-B[1],F=X[2]-B[2],me=Q*F-ne*Te,Se=ne*xe-$*F,we=$*Te-Q*xe,Me=32767/(Math.sqrt(me*me+Se*Se+we*we)||1),Ee=Math.round((me*oe+we*de)*Me),Ve=Math.round(Se*Me),ye=Math.round((we*oe-me*de)*Me),Je=P?Math.round(512*Math.sqrt($*$+Q*Q+ne*ne)):0,Oe=P?Math.round(512*Math.sqrt(xe*xe+Te*Te+F*F)):0,nt=(U===b||U===x)&&W.length===4&&Math.min($*$+Q*Q+ne*ne,xe*xe+Te*Te+F*F)<.06*.06&&(B[1]<19||Math.max($*$+Q*Q+ne*ne,xe*xe+Te*Te+F*F)<.0225)?ie.trim:ie.index,It=U===C?T():0,Ut=V.get(q);Ut||(ae.setHex(q),Ut=[Math.round(255*ae.r),Math.round(255*ae.g),Math.round(255*ae.b)],V.set(q,Ut));for(let Xt=0;Xt<W.length;Xt++){let Xi=W[Xt],Eo=Xi[0],Co=Xi[1],or=Xi[2];if(ie.p.push(te+Eo*oe+or*de,Co,K+or*oe-Eo*de),ie.normals.push(Ee,Ve,ye),re?ie.rgb.push(Math.round(Ut[0]*re[Xt]),Math.round(Ut[1]*re[Xt]),Math.round(Ut[2]*re[Xt])):ie.rgb.push(Ut[0],Ut[1],Ut[2]),U===C?ie.uv.push(ee??0,It):ee&&ie.uv.push(ee[Xt*2],ee[Xt*2+1]),P){let Xn=Xt===1||Xt===2?Je:0,ms=Xt>=2?Oe:0;ie.edges.push(Xn,ms,Je-Xn,Oe-ms)}else M&&ie.edges.push(512,512,512,512);Xt>=2&&nt.push(A,A+Xt-1,A+Xt)}}function le(W,q,U,ee,re,ie,A,M,P){let B=W-ee/2,O=B+ee,X=q-re/2,$=X+re;j([[B,X,U],[O,X,U],[O,$,U],[B,$,U]],ie,A,M,P)}function be(W,q,U,ee,re=!0){re&&(j(W.slice().reverse(),U,ee),j(q,U,ee));for(let ie=0;ie<W.length;ie++){let A=(ie+1)%W.length;j([W[ie],W[A],q[A],q[ie]],U,ee)}}function se(W,q,U,ee,re,ie,A,M,P){let B=W-ee/2,O=B+ee,X=U+ie/2,$=X-ie,Q=ne=>[[B,ne,X],[O,ne,X],[O,ne,$],[B,ne,$]];be(Q(q-re/2),Q(q+re/2),A,M,P)}function ce(W,q,U,ee,re=x,ie=U){let A=new H().fromArray(q).sub(new H().fromArray(W)).normalize(),M=new H(0,0,1);Math.abs(A.z)>.96&&M.set(0,1,0),M.cross(A).normalize().multiplyScalar(U/2);let P=A.clone().cross(M).normalize().multiplyScalar(ie/2),B=O=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([X,$])=>[O[0]+X*M.x+$*P.x,O[1]+X*M.y+$*P.y,O[2]+X*M.z+$*P.z]);be(B(W),B(q),ee,re)}function Ce(W,q,U,ee,re,ie,A=f){if(!N)return;let M=z.get(W)??z.size,P=M%4*512,B=Math.floor(M/4)*128;z.has(W)||(z.set(W,M),N.fillStyle="#fff",N.font='800 94px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',N.textAlign="center",N.textBaseline="middle",N.fillText(W,P+256,B+68,488),D.map.needsUpdate=!0);let O=(P+5)/2048,X=(P+507)/2048,$=1-(B+124)/1024,Q=1-(B+4)/1024;le(q,U,ee,re,ie,A,D,[O,$,X,$,X,Q,O,Q])}function Ge(W,q,U,ee,re,ie,A,M,P=x,B=!0,O=null){let X=2*s/U,$=h(s/U),Q=[];for(let ne=0;ne<U;ne++){pe(W,q,ne*X);let xe=ie*$,Te=A*$,F=ne*3/8,me=P===I?[F-xe/1.76,ee/.64,F+xe/1.76,ee/.64,F+Te/1.76,re/.64,F-Te/1.76,re/.64]:O;j([[-xe,ee,ie],[xe,ee,ie],[Te,re,A],[-Te,re,A]],M,P,me),Q.push([-Te*oe+A*de,re,A*oe+Te*de])}pe(W,q),B&&j(Q,M,P)}function Ue(W,q,U,ee,re=!0){let ie=Math.ceil(W/ee);for(let A=0;A<ie+(re?0:1);A++){let M=-W/2+W*A/ie;se(M,q+.53,U,.042,1.06,.042,y,b,!1),A%3||(se(M,q+.035,U,.106,.07,.094,p,b),se(M,q+.987,U,.072,.054,.064,6452091,b,!1))}for(let A of[.17,.59,1.04])se(0,q+A,U,W+.025,A===1.04?.055:.032,.045,A===1.04?4740186:y,b)}function We(){let U=h(s/8),ee=1.5/U,re=(M,P,B,O,X=f,$=x)=>Ge(41,-63,8,M,M+P,B,O,X,$,!1),ie=M=>ee-.073*M;e(41,-63,7.68,3.35),e(41,-63,3.35,7.68),e(41,-63,5.72,5.72),re(0,.26,ee+.24,ee+.24,u),re(.26,0,ee+.24,ee+.19,u),re(.26,.25,ee+.19,ee+.05),re(.51,.18,ee+.05,ie(.69)),re(.69,18.46,ie(.69),ie(19.15),f,I);for(let M of[3.75,6.89,10.03,13.17,16.31]){let P=ie(M);re(M,0,P,P+.015,u),re(M,.08,P+.015,P+.077,13289151),re(M+.08,.09,P+.077,P+.077),re(M+.17,.08,P+.077,ie(M+.25))}for(let M=0;M<8;M++){pe(41,-63,M*s/4);let P=ie(.69),B=ie(19.15);ce([-P*U+.055,.69,P],[-B*U+.055,19.15,B],.104,15592163,x,.082);for(let O of[-1,1])se(O*.56,18.93,2.32,.24,.59,.35,f),ce([O*.56,18.62,2.26],[O*.56,19.23,2.78],.19,14210251,x,.23);for(let O=0;O<6;O++){let X=M===0&&O===0;if(!X&&(M%2||(M===2||M===6)&&O%2===0))continue;let $=X?.45:1.05+O*3.14,Q=X?2.36:1.47,ne=X?1.31:.79,xe=ie($)+.042,Te=$+Q,F=ie(Te)+.042,me=(Me,Ee,Ve,ye,Je,Oe)=>{let Le=xe-.073*Ee+ye,nt=xe-.073*Ve+ye;j([[-Me/2,$+Ee,Le],[Me/2,$+Ee,Le],[Me/2,$+Ve,nt],[-Me/2,$+Ve,nt]],Je,Oe)};me(ne+.3,-.07,Q+.14,0,9341313),me(ne+.06,0,Q,.017,m),me(ne-.07,.055,Q-.055,.03,X?4015431:2506572,X?x:C);for(let Me of[-1,1]){let Ee=Me*(ne/2+.091);ce([Ee,$,xe+.061],[Ee,Te,F+.061],.15,f,x,.18),se(Ee,Te-.059,F+.09,.226,.126,.24,f),se(Ee,$+.094,xe+.092,.205,.19,.23,f);let Ve=Me*(ne/2-.024);if(ce([Ve,$,xe+.048],[Ve,Te,F+.048],.034,X?y:u,b,.04),X){for(let ye of[.44,1.28]){let Je=xe-.073*ye+.088;se(Me*.312,$+ye,Je-.033,.49,.62,.065,5594461),le(Me*.312,$+ye,Je,.418,.55,3226686),le(Me*.312,$+ye,Je+.003,.386,.512,4674131)}for(let ye of[.31,1.62])se(Me*.58,$+ye,xe-.073*ye+.055,.085,.123,.036,p,b);le(Me*.312,$+2.105,F+.071,.53,.294,3426646,C,.76);for(let ye of[.92,1.2])se(Me*.112,$+ye,xe-.073*ye+.07,.052,.042,.105,v,b);se(Me*.112,1.51,xe+.04,.038,.34,.052,v,b)}}ce([0,$,xe+.055],[0,Te,F+.055],.048,X?m:u);for(let Me of X?[.81]:[.38,.71])se(0,$+Q*Me,xe-.073*Q*Me+.06,ne,.055,.05,u);se(0,$-.055,xe+.07,ne+.49,.136,.39,f),se(0,$-.147,xe+.048,ne+.33,.05,.29,u),se(0,Te+.033,F+.081,ne+.54,.135,.38,f),se(0,Te-.055,F+.061,ne+.32,.042,.25,14078664);let Se=ne/2+.28,we=Te+.118;j([[-Se,we,F+.1],[Se,we,F+.1],[0,we+.39,F+.1]],14342092);for(let Me of[-1,1])ce([Me*Se,we,F+.1],[0,we+.42,F+.1],.107,f,x,.35);if(se(0,we+.1,F+.153,.132,.19,.163,f),X){for(let Me=0;Me<3;Me++)se(0,.067+Me*.13,4.3-.275*Me,2.06-Me*.08,.14,.38,u);e(41,-63+4.08,2.06,.84),se(1.02,1.58,xe-.066,.39,.57,.088,y);for(let Me of[-1,1])for(let Ee of[-1,1])se(1.02+Me*.158,1.58+Ee*.247,xe-.02,.017,.017,.012,v,b);Ce("\uD638\uBBF8\uACF6\uB4F1\uB300",1.02,1.61,xe-.016,.355,.127,15385745)}}}re(19.15,0,ie(19.15),2.26,u),re(19.15,.23,2.26,2.76),re(19.38,.12,2.76,2.82,u),re(19.5,0,2.82,2.94,u),re(19.5,.25,2.94,2.94),re(19.75,0,2.94,2.98,y,b),Ge(41,-63,8,19.75,19.82,2.98,2.98,p,b),re(19.82,1.69,1.98,1.9,f,I),re(21.51,.27,1.9,2.33),re(21.78,0,2.33,2.39,u),Ge(41,-63,8,21.78,21.97,2.39,2.39,f);for(let M=0;M<8;M++)pe(41,-63,M*s/4),Ue(5.72*U,19.82,2.86,.37),Ue(4.56*U,21.97,2.28,.58),M%2||(se(0,20.61,1.96,.69,1.46,.11,y),le(0,20.74,2.022,.57,1.01,g,C));let A=(M,P,B,O,X,$=b)=>Ge(41,-63,16,M,M+P,B,O,X,$,!1);A(21.97,.46,1.64,1.64,f,x),A(22.43,0,1.64,1.7,p),A(22.43,.14,1.7,1.7,y),A(22.57,0,1.7,1.53,p),Ge(41,-63,16,22.57,24.31,1.53,1.53,7377047,C,!1,-1);for(let M=0;M<16;M++)pe(41,-63,M*s/8),se(-1.53*h(s/16),23.44,1.55,.058,1.78,.075,y,b),ce([-.3,22.57,1.55],[.3,24.31,1.55],.022,y,b),se(0,23.44,1.55,.62,.028,.043,y,b);A(24.31,0,1.53,1.62,p),A(24.31,.16,1.62,1.86,y),A(24.47,.09,1.86,1.86,p),A(24.56,.57,1.86,1.12,4410706),A(25.13,.34,1.12,.32,5266785),A(25.47,0,.32,.27,p),A(25.47,.17,.27,.27,y),Ge(41,-63,16,25.64,25.64,.27,.055,p,b),Ge(41,-63,8,25.64,26.4,.046,.022,y,b)}We(),Ae("\uD638\uBBF8\uACF6\uB4F1\uB300"),yield;function Xe(W,q,U,ee,re,ie,A=!1,M=d){let P=ee/ie,B=M===f?x:b,O=T();function X(Q,ne){let xe=ne===ie?.033:.0325;le(Q,q+re/2,U+.066,xe*2,re,M,B);for(let Te of[-1,1]){if(!A&&(Te<0?ne!==0:ne!==ie))continue;let F=Q+Te*xe,me=U+.066,Se=U+.012,we=Te<0?Se:me,Me=Te<0?me:Se;j([[F,q,we],[F,q,Me],[F,q+re,Me],[F,q+re,we]],M,B,null,[.71,.71,.62,.62])}}function $(Q,ne,xe,Te){let F=W-ne/2,me=W+ne/2,Se=Q-xe/2,we=Q+xe/2,Me=ye=>[[F,Se,ye],[me,Se,ye],[me,we,ye],[F,we,ye]],Ee=Me(U-.044),Ve=Me(Te);j(Ve,M,B);for(let ye=0;ye<4;ye++){let Je=(ye+1)%4;j([Ee[ye],Ee[Je],Ve[Je],Ve[ye]],M,B)}}le(W,q+re/2,U+.018,ee+.14,re+.15,m);for(let Q=0;Q<ie;Q++){let ne=W-ee/2+Q*P,xe=[g,4348002,5400691,3559001][Math.floor(_()*4)];le(ne+P/2,q+re/2,U+.034,P-.055,re-.06,xe,C,O,[.82,.82,.53,.53]),X(ne,Q)}if(X(W+ee/2,ie),$(q,ee+.17,.09,U+.166),$(q+re,ee+.18,.092,U+.188),le(W,q+re*.76,U+.074,ee,.055,M,B),A){for(let Q of[-1,1]){se(W+Q*P,q+re*.38,U+.09,.08,re*.76,.1,M,B,!1),se(W+Q*.114,q+1.03,U+.146,.037,.59,.047,d,b);for(let ne of[.8,1.26])se(W+Q*.114,q+ne,U+.089,.049,.047,.114,p,b);le(W+Q*P*.5,q+.158,U+.079,P-.084,.21,p,b)}le(W,q+.51,U+.084,P*2,.105,f)}}function qe(W,q,U){se(W,q+.14,U,2.38,.28,1.57,p),se(W,q+.77,U,2.16,1.14,1.31,14013900),le(W,q+.73,U+.662,1.88,.83,y);for(let ee=0;ee<6;ee++)le(W,q+.39+ee*.136,U+.68,1.9,.06,d);se(W+1.55,q+.71,U,.99,.56,.65,d,b),se(W+2,q+.49,U,.58,.97,.65,p,b)}function pt(W,q,U,ee,re){let ie=W/2+.38,A=U/2+.38,M=ie*.64,P=(O,X)=>[O,q,X],B=O=>[O,q+ee,0];se(0,q-.103,0,2*ie,.22,2*A,y);for(let O of[-1,1]){j([P(-ie*O,A*O),P(ie*O,A*O),B(M*O),B(-M*O)],re,b),j([P(ie*O,A*O),P(ie*O,-A*O),B(M*O)],re,b);for(let X of[-1,1])ce(B(M*O),P(ie*O,X*A),.11,y);for(let X=-Math.floor(M);X<=Math.floor(M);X++)ce(B(X),P(X,A*O),.046,p)}se(0,q+ee,0,M*2+.24,.155,.165,y)}function rt(W,q,U,ee,re,ie,A){let M=Math.abs(ie)===r;e(W,q,M?ee:U,M?U:ee),pe(W,q,ie);for(let P=0;P<4;P++){pe(W,q,ie+P*r);let B=P%2?ee:U,O=(P%2?U:ee)/2;le(0,.58,O,B,1.16,A,x,null,[.5,.5,1,1]),le(0,re/2+.32,O,B,re-1.68,A),le(0,re-.26,O,B,.52,A,x,null,[1,1,.52,.52])}pe(W,q,ie),se(0,.238,0,U+.13,.48,ee+.13,u),se(0,re-.23,0,U+.14,.13,ee+.14,p),se(0,re-.069,0,U+.32,.16,ee+.32,f)}function yt(W,q,U,ee,re,ie,A,M){rt(W,q,U,ee,ie,re,f),A?pt(U,ie+.12,ee,1.54,5793397):qe(U*.16,ie,0);for(let P=0;P<4;P++){pe(W,q,re+P*r);let B=P%2?ee:U,O=(P%2?U:ee)/2,X=2*Math.floor(B/7)+1;for(let $=0;$<X;$++){let Q=!P&&$===(X-1)/2,ne=($-(X-1)/2)*B/X;Xe(ne,Q?.09:.91,O,Q?2.16:B/X*.61,Q?2.64:1.73,2,Q,f)}for(let $ of[-1,1])se($*(B/2-.28),ie/2,O+.052,.102,ie-.19,.105,p,b);if(!P){se(0,2.98,O+.67,3.55,.168,1.58,p,b);for(let $ of[-1,1])ce([$*1.46,3.66,O],[$*1.46,3.02,O+1.35],.047,y);M&&Ce(M,0,4.39,O+.12,9,1.3,y)}}}yt(21,-75,18,16,0,4.11,!0),yt(24.5,-51.5,19,11,0,3.89,!0),yt(57.5,-60,12,15,a,3.82,!1),yt(57,-75,12,10,r,3.98,!0),yt(50.5,-85.5,19,11,o,4.04,!1),yt(19.5,-108,21,22,0,6.35,!0,"\uB4F1\uB300\uC5ED\uC0AC\uAD00"),Ae("\uB4F1\uB300 \uAD00\uC0AC\uC640 \uC5ED\uC0AC\uAD00"),yield;function k(W,q,U,ee,re,ie,A){rt(W,q,U,ee,re,ie,A);for(let M=0;M<4;M++){pe(W,q,ie+M*r);let P=M%2?ee:U,B=(M%2?U:ee)/2,O=Math.max(2,Math.round(P/6));for(let X=0;X<O;X++){let $=(X+.5-O/2)*P/O;se($-P/O/2+.24,re/2,B+.09,.34,re,.34,f),Xe($,1.12,B,P/O*.65,2.35,3,!1,y),re>8&&Xe($,re-3.71,B,P/O*.78,2.26,3,!1,y)}se(0,4.24,B+.27,P+.32,.27,.82,d,b),se(0,re+.26,B,P+.36,.55,.39,f)}pe(W,q,ie);for(let M=-1;M<=1;M++)qe(U*.26*M,re,0)}k(-57,-155,122,30,9.25,0,14013905),k(-99,-125.5,38,29,11.72,0,12041662),k(-18,-127.5,44,25,7.26,0,15591386),k(-60,-134,40,12,5.2,0,y);let _e=(W,q,U,ee,re=b)=>Ge(-60,-124,24,W,q,U,U,ee,re);e(-60,-124,23,12),e(-60,-124,12,23),e(-60,-124,18,18),_e(0,.45,11.45,u,x),_e(.45,6.15,11.38,g,C),_e(6.15,7.99,11.87,f,x),_e(7.99,8.26,12.28,d),_e(8.26,10.2,8.1,g,C),Ge(-60,-124,24,10.2,11.4,8.46,2.65,d,b);for(let W=0;W<24;W++)pe(-60,-124,s*W/12),se(-1.5,3.24,11.43,.13,5.94,.24,d,b),se(0,4.2,11.41,3.06,.09,.12,d,b),se(-1.07,9.25,8.13,.09,2,.13,f);pe(-60,-124),Xe(0,.06,11.57,5.75,3.25,4,!0),se(0,3.68,11.75,10.42,.38,2.42,f),se(0,7.02,11.78,13.12,1.7,.33,f),Ce("\uAD6D\uB9BD\uB4F1\uB300\uBC15\uBB3C\uAD00",0,7.02,11.97,10.4,1.53,y),Ae("\uAD6D\uB9BD\uB4F1\uB300\uBC15\uBB3C\uAD00"),yield;function ve(){rt(-259,-11.5,42,38,16.8,r,12108229);for(let P of[-1,1]){pe(-259,-11.5+21*P,P>0?0:o);for(let B=0;B<3;B++)Xe(0,2.17+4.71*B,0,34,2.42,18);for(let B=-4;B<=4;B++)se(B*4,8.37,.29,.32,16.73,.89,d,b);se(0,16.97,0,38.4,.48,1.72,d,b)}pe(-259,-11.5,a);for(let P=0;P<3;P++)Xe(0,2.1+4.72*P,19,38.75,2.3,20);for(let P of[-12,0,12])qe(P,16.85,6);let U=40,ee=40,re=24.28,ie=2*s/U;for(let P=0;P<16;P++){let B=(P-7.5)*re/8,O=ee*Math.sqrt(1-(B/re)**2);e(-255+O/2,-11.5+B,O,re/8)}let A=(P,B,O=0)=>[-255+(ee+O)*l(ie*P),B,-11.5-(re+O)*c(ie*P)];pe(0,0);for(let P=-10;P<10;P++){let B=(O,X,$,Q,ne,xe=b)=>{j([A(P,O,$),A(P+1,O,$),A(P+1,X,Q),A(P,X,Q)],ne,xe)};for(let O=0;O<4;O++){let X=O*4.72,$=1.15+O*.34;B(X,X+3.22,0,0,O===0?g:5533820,C),B(X+3.22,X+3.32,0,$,y),B(X+3.32,X+4.01,$,$+.13,12897229),B(X+4.01,X+4.06,$+.13,$+.13,p),B(X+4.06,X+4.66,$+.13,$+.24,d),B(X+4.66,X+4.72,$+.24,0,f),ce(A(P,X,.058),A(P,X+3.22,.058),.13,d,b),ce(A(P,X+3.32,$+.018),A(P,X+4.66,$+.265),.049,p);for(let Q of[1.02,2.48])ce(A(P,X+Q,.03),A(P+1,X+Q,.03),.077,p)}j([[-255,18.88,-11.5],A(P,18.88),A(P+1,18.88)],u),ce(A(P,18.88),A(P,20.08),.09,p,b);for(let O of[19.32,20.07])ce(A(P,O),A(P+1,O),.066,d,b)}se(-247,18.01,-11.5,16,1.74,42,d,b);for(let P of[-1,1])se(-255+.055,9.43,-11.5+P*22.46,.22,18.86,7.93,d,b),se(-255+7.85,9.44,-11.5+P*21.28,15.7,18.88,.46,p,b);let M=(P,B,O,X,$=b)=>Ge(-241,-11.5,32,P,B,O,O,X,$);M(18.88,20.12,11.7,d),M(20.12,23.63,10.86,g,C),M(23.63,24.24,12.44,f),Ge(-241,-11.5,32,24.24,25.77,12.44,3.75,d,b);for(let P=0;P<32;P++)pe(-241,-11.5,s*P/16),se(1.07,21.85,10.9,.14,3.61,.23,d,b),ce([0,24.28,12.45],[0,25.8,3.72],.078,p);pe(-215,-11.5,r),Xe(0,.05,.16,7.48,3.12,6,!0),se(0,3.85,.48,16.5,.49,4.85,d,b),se(0,8.72,1.51,17.47,1.31,.58,d,b),Ce("\uC0C8\uCC9C\uB144\uAE30\uB150\uAD00",0,8.71,1.83,12.8,1.46,y)}ve(),Ae("\uC0C8\uCC9C\uB144\uAE30\uB150\uAD00"),yield;function Re(){pe(-137.5,-44.5),e(-137.5,-44.5,45,21.9),e(-137.5,-44.5,46.5,7),se(0,.637,0,45,1.274,21.9,u),se(0,1.31,0,45.38,.16,22.26,13945271),se(0,5.2,-8,32,7.7,5,7433577),le(0,5.24,-5.47,22.4,7.1,m),le(0,5.22,-5.43,21.87,6.64,2700343);for(let q of[-1,1]){for(let U=0;U<7;U++)se(q*(11.6+.64*U),5.29,-5.43,.53,7.66,.28,10779483);se(q*18.86,3.31,-6.2,5.4,3.9,8.3,f),se(q*18.86,5.3,-6.2,5.6,.21,8.5,p),se(q*18.86,2.65,-2.01,1.62,2.57,.18,y);for(let U=0;U<7;U++)se(q*16.62,8.31+U*.42,4.1,.94,.38,.78,m);ce([q*16.62,11.2,4.1],[q*16.62,13.36,4.1],.07,y)}let W=(q,U,ee=0)=>{let re=s*(q/32-.5),ie=U/8;return[(18.4+6.1*ie)*c(re),1.41+(10.34+5.92*ie)*l(re)+ee,-11.5+23*ie]};for(let q=0;q<32;q++){for(let U=0;U<8;U++){let ee=re=>[W(q,U,re),W(q+1,U,re),W(q+1,U+1,re),W(q,U+1,re)];j(ee(0),13554385),j(ee(.35).reverse(),q%4?f:14804454,b),q%2===0&&ce(W(q,U,.36),W(q,U+1,.36),.09,p,b),U%2===0&&ce(W(q,U),W(q+1,U),.19,d,b)}ce(W(q,8),W(q+1,8),.67,f,x,.48),ce(W(q,8,-.94),W(q+1,8,-.94),.18,d,b),ce(W(q,8,q%2?-.94:0),W(q+1,8,q%2?0:-.94),.096,p,b),ce(W(q,0),W(q+1,0),.41,f)}for(let q of[-1,1])ce([q*21.35,1.31,-6],[q*24.45,1.31,11.5],1.02,f),e(-137.5+q*23.6,-37.75,2.52,9.5);for(let q=0;q<4;q++){let U=.33*(q+1);se(0,U/2,11.46-q*.32,27,U,.36,u)}e(-137.5,-33.13,27,.66)}Re(),Ae("\uD574\uB9DE\uC774\uAD11\uC7A5 \uC57C\uC678\uBB34\uB300"),yield;let G=["\uD574\uB9DE\uC774\uC2DD\uB2F9","\uBC14\uB2E4\uB9C8\uC744","\uD638\uBBF8\uACF6 \uAE30\uB150\uD488","\uD574\uB3CB\uC774 \uCE74\uD398","\uB3D9\uD574 \uD69F\uC9D1","\uD3EC\uD56D\uBB3C\uD68C","\uD574\uD48D \uAC74\uC5B4\uBB3C","\uB4F1\uB300\uB2E4\uBC29","\uAD6C\uB8E1\uD3EC \uACFC\uBA54\uAE30","\uBC14\uB2E4\uAD6D\uC218","\uB3CC\uBB38\uC5B4\uC9D1","\uC0C8\uBCBD\uC0C1\uD68C","\uD574\uB9DE\uC774\uBE75","\uBB38\uC5B4\uB77C\uBA74","\uC218\uD3C9\uC120","\uC624\uC9D5\uC5B4\uAD6C\uC774","\uD574\uC548\uC2DD\uB2F9","\uD574\uB140\uC758 \uC9D1"],Z=[2380401,9780786,3301208,5850168,3097416,10041653],R=[15328213,13290177,14340543,12032387,9936799,15197665];function ue(W,q,U,ee,re,ie,A){let M=Z[W%6],P=4.51+(A-1)*3.31+_()*.43,B=re/2;rt(q,U,ee,re,P,ie,R[W*5%6]);let O=ee-1.15;Xe(0,.1,B,O,2.76,2*Math.max(3,Math.round(O/2.8)),!0,y),se(0,3.65,B+.147,ee-.29,1.04,.31,M),Ce(G[W],0,3.68,B+.315,Math.min(ee*.91,G[W].length*1.08),1.04),se(0,4.211,B+.18,ee-.09,.081,.51,d,b);for(let X of[-1,1])se(X*(ee/2-.26),1.52,B+.1,.39,3.04,.27,p),se(X*(ee/2-.113),P*.5,B+.264,.092,P-.27,.11,d,b),W%3===1&&(se(X*ee*.343,1.39,B+.09,1.34,.68,.03,M),Ce("\uC601\uC5C5\uC911",X*ee*.343,1.4,B+.111,1.17,.43));if(W%3!==1){let X=Math.ceil(ee/.57);for(let $=0;$<X;$++){let Q=($/X-.5)*ee,ne=Q+ee/X,xe=$%2&&W%2?f:M;j([[Q,2.49,B+1.32],[ne,2.49,B+1.32],[ne,3.12,B+.19],[Q,3.12,B+.19]],xe),j([[Q,3.12,B+.19],[ne,3.12,B+.19],[ne,2.49,B+1.32],[Q,2.49,B+1.32]],11250339),le((Q+ne)/2,2.405,B+1.32,ne-Q,.175,xe)}for(let $ of[-1,1])ce([$*O/2,2.98,B],[$*O/2,2.45,B+1.32],.046,y)}for(let X=1;X<A;X++){let $=4.69+(X-1)*3.31;Xe(0,$,B,O,2.28,Math.ceil(O/1.52),!1,W%2?f:y),W%3===0&&(se(0,$-.18,B+.42,O,.22,1.05,u),Ue(O,$-.09,B+.87,.63,!1))}if(W%5===2)pt(ee,P+.12,re,1.19,5989480);else{for(let X of[-1,1])se(0,P+.19,X*B,ee,.45,.193,u),se(X*ee/2,P+.19,0,.19,.45,re,u);qe(-ee*.18,P,-re*.21),A>1&&(se(ee*.233,P+1.21,-re*.17,3.24,2.42,3.7,u),se(ee*.233,P+2.47,-re*.17,3.56,.16,4.01,p))}for(let X of[-1,1])pe(q,U,ie+X*r),Xe(0,1.03,ee/2,re*.58,1.6,4),A>1&&Xe(0,5.13,ee/2,re*.74,1.74,5),se(-X*re*.32,P/2,ee/2+.083,.082,P,.116,p,b);pe(q,U,ie+s),Xe(-ee*.186,1.61,B,ee*.38,.96,3),se(ee*.303,1.206,B+.086,1.36,2.41,.18,p)}ue(0,-2.7,53.2,12.6,16.4,o,2),ue(1,11.45,52.8,12.5,14.7,o,1),ue(2,23.95,52.2,11.28,14.4,o,1),ue(3,38.86,52.23,15.42,14.46,o,2),ue(4,38.4,67.11,12.96,17.2,r,2),ue(5,39.4,82.65,13.83,15.2,r,1),ue(6,20.91,71.29,14.69,14.19,a,1),ue(7,-.54,79.05,14.56,15.27,0,2),Ae("\uAD11\uC7A5 \uC0C1\uAC00"),yield;for(let W=0;W<5;W++){let q=13.5+_()*2.8;ue(8+W,49-q/2,96+W*12,10.55+_()*.99,q,r,[2,1,2,1,3][W]),ue(13+W,19.54,96+W*12,10.32+_()*.87,14.72,r,1+W%2)}return Ae("\uD574\uC548 \uC0C1\uAC00"),[D?.map,w,I.normalMap].filter(Boolean)}var Fd=[[-184,-19,2.35,.65],[-160,-19,2.35,.65],[-136,-19,2.35,.65],[-112,-19,2.35,.65],[-88,-19,2.35,.65],[-64,-19,2.35,.65],[-40,-19,2.35,.65],[-16,-19,2.35,.65],[8,-19,2.35,.65],[32,-19,2.35,.65],[-184,19,2.35,.65],[-160,19,2.35,.65],[-136,19,2.35,.65],[-112,19,2.35,.65],[-88,19,2.35,.65],[-64,19,2.35,.65],[-40,19,2.35,.65],[-16,19,2.35,.65],[8,19,2.35,.65],[32,19,2.35,.65],[41,-63,7.68,3.35],[41,-63,3.35,7.68],[41,-63,5.72,5.72],[41,-58.92,2.06,.84],[21,-75,18,16],[24.5,-51.5,19,11],[57.5,-60,15,12],[57,-75,10,12],[50.5,-85.5,19,11],[19.5,-108,21,22],[-57,-155,122,30],[-99,-125.5,38,29],[-18,-127.5,44,25],[-60,-134,40,12],[-60,-124,23,12],[-60,-124,12,23],[-60,-124,18,18],[-259,-11.5,38,42],[-248.0402945464625,-34.2625,13.919410907075044,3.035],[-243.34077618363898,-31.2275,23.318447632722044,3.035],[-240.47631245172218,-28.192500000000003,29.04737509655562,3.035],[-238.4640543058463,-25.1575,33.07189138830738,3.035],[-237.0156317875773,-22.122500000000002,35.968736424845396,3.035],[-236.00164480803667,-19.0875,37.99671038392666,3.035],[-235.35470794312286,-16.052500000000002,39.29058411375428,3.035],[-235.03910072166087,-13.0175,39.921798556678276,3.035],[-235.03910072166087,-9.9825,39.921798556678276,3.035],[-235.35470794312286,-6.9475,39.29058411375428,3.035],[-236.00164480803667,-3.9124999999999996,37.99671038392666,3.035],[-237.0156317875773,-.8774999999999995,35.968736424845396,3.035],[-238.4640543058463,2.1575000000000006,33.07189138830738,3.035],[-240.47631245172218,5.192500000000003,29.04737509655562,3.035],[-243.34077618363898,8.2275,23.318447632722044,3.035],[-248.0402945464625,11.262500000000003,13.919410907075044,3.035],[-137.5,-44.5,45,21.9],[-137.5,-44.5,46.5,7],[-161.1,-37.75,2.52,9.5],[-113.9,-37.75,2.52,9.5],[-137.5,-33.13,27,.66],[-2.7,53.2,12.6,16.4],[11.45,52.8,12.5,14.7],[23.95,52.2,11.28,14.4],[38.86,52.23,15.42,14.46],[38.4,67.11,17.2,12.96],[39.4,82.65,15.2,13.83],[20.91,71.29,14.19,14.69],[-.54,79.05,14.56,15.27],[40.868228586018084,96,16.26354282796383,10.969585624404719],[19.54,96,14.72,10.402401915814263],[41.3295889002271,108,15.340822199545801,11.268700858883095],[19.54,108,14.72,10.598459845371545],[41.655411957390605,120,14.689176085218786,11.110141690878663],[19.54,120,14.72,10.45216709283879],[40.891711762454364,132,16.21657647509128,10.733217756447848],[19.54,132,14.72,11.145290840039962],[41.62007422931492,144,14.759851541370153,10.779075208504219],[19.54,144,14.72,10.361939358254896]];var h_=-2.7;function u_(){let e=new Uint8ClampedArray(262144),t=new Float32Array(256*256),n=new Float32Array(256*256),s=748913,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296),o=l=>l*l*(3-2*l);for(let l=4;l<=128;l*=2){let h=Float32Array.from({length:l*l},()=>r()-.5),f=l/256,u=.57**Math.log2(l/4);for(let d=0;d<256;d++){let p=Math.floor(d*f),y=o(d*f-p),m=p*l,g=(p+1)%l*l;for(let v=0;v<256;v++){let S=Math.floor(v*f),_=(S+1)%l,T=o(v*f-S),w=h[m+S]*(1-T)+h[m+_]*T,x=h[g+S]*(1-T)+h[g+_]*T,b=(w+y*(x-w))*u;n[d*256+v]+=b,l>=16&&(t[d*256+v]+=b)}}}let a=Float32Array.from({length:256*2},r);for(let l=0;l<256;l++)for(let h=0;h<256;h++){let f=l*256+h,u=t[l*256+(h+1&255)]-t[l*256+(h-1&255)],d=t[f+256&65535]-t[f-256&65535],p=8,y=8;for(let m=(l>>4)-1;m<=(l>>4)+1;m++)for(let g=(h>>4)-1;g<=(h>>4)+1;g++){let v=2*((m&15)*16+(g&15)),S=g+a[v]-h/16,_=m+a[v+1]-l/16,T=S*S+_*_;y=Math.min(y,Math.max(p,T)),p=Math.min(p,T)}e[4*f]=127.5+1230*u,e[4*f+1]=127.5+1230*d,e[4*f+2]=127.5+160*n[f],e[4*f+3]=330*(Math.sqrt(y)-Math.sqrt(p))}let c=new Nt(new Uint8Array(e.buffer),256,256);return c.wrapS=c.wrapT=Yt,c.magFilter=ut,c.minFilter=Dt,c.generateMipmaps=!0,c.needsUpdate=!0,c}var Od=`
    gl_FragColor = vec4(radiance, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    // Interleaved gradient noise, at most half an output code value.
    float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    gl_FragColor.rgb += (grain - 0.5) / 255.0;
`,f_=`
  varying vec3 sight;
  void main() {
    sight = position;
    vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
    gl_Position = clip.xyww;
  }
`;function d_(i){function e(o,a,c){let l=[];for(let h=o;h<a;h+=c)l.push(h);l.push(a);for(let h=c;h<395;h*=1.205)l.unshift(l[0]-h),l.push(l[l.length-1]+h);return l}let t=e(68,163,i?.9:.51),n=e(-91,72,i?1.21:.73),s=new Gn(1,1,t.length-1,n.length-1),r=s.attributes.position;for(let o=0;o<n.length;o++)for(let a=0;a<t.length;a++)r.setXYZ(o*t.length+a,t[a],h_,n[o]);return s.deleteAttribute("normal"),s.deleteAttribute("uv"),s}var Bd=`
 uniform vec3 sunlight;
 uniform float seconds;
 uniform float quality;
 uniform sampler2D field;
 uniform vec3 skyCycle; // UTC day fraction, cos and sin of local sidereal angle
 const float radius=${yo};
 float daylight(){return smoothstep(.05,.315,sunlight.y);}
 float twilight(){return smoothstep(-.185,.018,sunlight.y);}
 float direct(){return smoothstep(-radius,radius,sunlight.y);}
 uniform vec3 solarRGB;
 vec3 beam(){return solarRGB;}
 // Integer shifts of a repeating field close seamlessly at the UTC day
 // boundary. Compute each octave's shift separately, after domain warping.
 vec2 skyDrift(vec2 cycles){return fract(floor(cycles+.5)*skyCycle.x);}
 const mat2 wind = mat2(.889,-.458,.458,.889);
 float density(vec2 p){return texture2D(field,p).b;}
 float sq(float x){return x*x;}
 // A low layer of marine mist, direction-dependent in world space. Both
 // hemispheres meet continuously, even if you walk all the way round the pier.
 float vapour(vec3 d){
  vec2 p=d.xz*2.9+vec2(3.1,33.2)*d.y;
  return .63*density(p+skyDrift(vec2(35.,-3.)))+.37*density(p*vec2(2.14,3.3)+skyDrift(vec2(76.,-11.)));
 }
 // The last few arc minutes are dominated by the same irregular sea mist
 // on both sides of the geometric horizon, not by the edge of the grid.
 vec3 inversion(vec3 d,float mist){
  float towards=pow(max(dot(d.xz,sunlight.xz),0.),3.);
  vec3 sunrise=mix(vec3(.158,.155,.208),vec3(.453,.147,.045),towards);
  vec3 noon=mix(vec3(.347,.506,.686),vec3(.625,.716,.79),towards);
  return mix(vec3(.016,.034,.067),mix(sunrise,noon,daylight()),twilight())*(.82+.4*mist);
 }
 vec3 airLight(vec3 d){
  // Finite curved slant path, three broad spectral bands in linear light.
  // The two terms have different scale heights; do not tint the whole sky
  // with the direct beam. A shorter column overhead stays distinctly blue.
  float h=max(d.y,0.),mu=clamp(dot(d,sunlight),-1.,1.),east=sq(max(dot(d.xz,sunlight.xz),0.));
  float air=2./(h+sqrt(h*h+.0035));
  float rayleigh=.75*(1.+mu*mu);
  vec3 molecular=1.-exp(-vec3(.065,.149,.327)*air);
  float mie=.021*inversesqrt(pow(max(.034,1.64-1.6*mu),3.));
  float aerosol=1.-exp(-.084*air);
  vec3 scatter=molecular*vec3(.79,1.15,1.57)*(.65+.35*rayleigh);
  vec3 noon=scatter+vec3(.30,.28,.251)*aerosol+solarRGB*(.35+.72*aerosol)*mie;
  float horizon=exp(-(12.2-3.5*east)*h);
  float warm=smoothstep(-.13,.003,sunlight.y);
  vec3 zenith=mix(vec3(.008,.033,.112),vec3(.023,.079,.209),warm)+scatter*vec3(.39,.24,.19);
  vec3 low=mix(vec3(.259,.214,.346),vec3(1.16,.283,.037),east);
  vec3 dawn=mix(zenith,low,horizon);
  // Multiple scattering at the marine boundary and the pink, anti-solar
  // edge of Earth's shadow. These rotate with solar azimuth, not the camera.
  dawn+=vec3(.39,.157,.019)*east*exp(-sq((h-.069)/.088));
  dawn+=vec3(.23,.079,.073)*sq(min(mu,0.))*exp(-sq((h+sunlight.y-.042)/.054));
  dawn+=vec3(.318,.103,.011)*mie+vec3(.121,.044,.013)*east*exp(-sq((h-.142)/.127));
  dawn*=mix(vec3(.22,.39,.8),vec3(1.),warm);
  vec3 dark=mix(vec3(.0035,.008,.023),vec3(.024,.041,.075),exp(-6.4*h));
  return mix(dark,mix(dawn,noon,daylight()),twilight());
 }
`,p_=`
 ${Bd}
 varying vec3 sight;
 // The slant through the cloud layer changes with altitude. Integrate
 // extinction and self-shadow along three to five samples of a sheared bank.
 float cloud(vec2 p, float z){
  vec2 uv=p+vec2(.044,-.029)*z;
  float n=density(uv+skyDrift(vec2(-97.,21.)));
  float wr=density(uv*3.82+.03*z+skyDrift(vec2(-369.,81.)));
  float f=.53*n+.259*wr+.211*density(uv*16.2+vec2(wr*.16,n*.085)+skyDrift(vec2(-1571.,340.)));
  return smoothstep(.481,.626,f-.124*sq(z-.26*(n-wr)));
 }
 // A sparse procedural star field, fixed on a sphere about the polar axis.
 // It turns with sidereal time; it is not intended as a star catalogue.
 float stars(vec3 d){
  const float lat=${_o.latitude*nn};
  float m=d.y*cos(lat)+d.z*sin(lat),pole=d.y*sin(lat)-d.z*cos(lat);
  vec3 p=vec3(m*skyCycle.y-d.x*skyCycle.z,m*skyCycle.z+d.x*skyCycle.y,pole)*164.;
  vec3 cell=fract(floor(p)*vec3(.1031,.11369,.13787));
  cell+=dot(cell,cell.yzx+19.19);
  float seed=fract((cell.x+cell.y)*cell.z);
  float width=clamp(length(fwidth(p))*.34,.067,.26);
  vec3 v=fract(p)-.5;
  return smoothstep(.941,1.,seed)*exp(-dot(v,v)/sq(width))*.013/sq(width);
 }
 void main(){
  vec3 d=normalize(sight);
  float h=max(d.y,0.), a=length(d-sunlight);
  float east=max(0.,dot(d.xz,sunlight.xz));
  float mist=vapour(d);
  vec3 radiance=airLight(d);
  float noon=daylight(),light=twilight();
  vec3 gold=beam();
  vec2 p=wind*d.xz;
  vec2 high=p*vec2(.135,.044)/(h+.091);
  high.y+=.15*(density(high*.74+skyDrift(vec2(-27.,6.)))-.5);
  float silk=.64*density(high+skyDrift(vec2(-37.,8.)))+.23*density(high*vec2(2.3,5.1)+skyDrift(vec2(-85.,41.)))+.13*density(high*vec2(4.7,12.5)+skyDrift(vec2(-175.,102.)));
  vec3 ice=mix(vec3(.42,.44,.55),vec3(1.07,.471,.178),east*exp(-2.5*h));
  ice=mix(vec3(.014,.022,.045),mix(ice,vec3(.85,.98,1.2),noon),light);
  radiance=mix(radiance,ice,.53*smoothstep(.485,.752,silk)*smoothstep(.025,.25,h));
  // The projected base approaches a finite tangent at the horizon. A
  // second, higher layer is stretched by a different wind shear above it.
  vec2 uv=p*vec2(.071,.157)/sqrt(.0051+h*h)+vec2(.23,.48);
  uv.y+=.062*(density(uv*.73+skyDrift(vec2(-71.,15.)))-.5);
  float mass=0.,rim=0.,tr=1.,lightLeak=0.;
  vec2 along=wind*sunlight.xz*vec2(.048,.079);
  float alphaScale=mix(3.8,2.05,smoothstep(.01,.46,h));
  #ifdef LIGHTWEIGHT
   const int STEPS=3;
  #else
   const int STEPS=5;
  #endif
  float count=quality<.72?2.:min(float(STEPS),quality<.85?3.:5.);
  for(int i=0;i<STEPS;i++){
   if(float(i)>=count)break;
   float z=(float(i)+.5)*2./count-1.;
   vec2 q=uv+p*z*.023/(h+.21);
   float rho=cloud(q,z);
   float alpha=1.-exp(-rho*alphaScale/count);
   vec2 samplePoint=q+vec2(.044,-.029)*z+skyDrift(vec2(-97.,21.));
   float optical=density(samplePoint+along*.67);
   #ifndef LIGHTWEIGHT
    if(quality>.84)optical=mix(optical,density(samplePoint+along*1.98),.31);
   #endif
   float sunTr=exp(-max(0.,optical-.41)*7.4*(1.-.47*noon)-.74*rho);
   rim+=tr*alpha*sunTr;
   lightLeak+=tr*alpha*(1.-rho)*sunTr;
   mass+=tr*alpha;tr*=1.-alpha;
  }
  vec3 shadow=mix(vec3(.062,.089,.159),vec3(.136,.088,.116),east);
  vec3 fire=mix(vec3(.271,.282,.369),vec3(1.34,.537,.145),east*exp(-2.4*h));
  float masking=smoothstep(.005,.048,h)*mix(.45,1.,smoothstep(.012,.115,a));
  // Wispy, scoured underside. Retain a smaller scale than the integrated
  // density so the brightest fringes are not just blurred cloud outlines.
  shadow=mix(vec3(.006,.014,.031),mix(shadow,vec3(.31,.416,.547),noon),light);
  fire=mix(vec3(.011,.021,.038),mix(fire,vec3(1.19,1.23,1.31),noon),light*light);
  float filaments=density(uv*vec2(29.,53.)+vec2(silk,0.)+skyDrift(vec2(-2542.,1071.)));
  float broken=clamp(.61+.83*filaments,.64,1.37);
  float shaft=(.091+.95*exp(-6.5*a))*lightLeak;
  radiance=mix(radiance,shadow,masking*mass*.95)+masking*broken*(fire*rim+gold*shaft*light);
  radiance+=fire*.048*east*smoothstep(.12,.19,h);
  // A cooler, irregular inversion layer separates the warm gap from the sea.
  float driftMist=density(d.xz*vec2(7.7,10.4)+h*vec2(12.,92.)+skyDrift(vec2(-30.,6.)));
  float bank=1.-smoothstep(-.002,.0045,d.y-.007*(mist+.62*driftMist-.67));
  float fog=smoothstep(.31,.79,mist*.73+.27*driftMist)*exp(-h*54.);
  vec3 veil=inversion(d,mist);
  radiance=mix(radiance,veil,fog*.77);
  radiance=mix(radiance,veil*(.66+.29*noon),bank*(.28+.46*mist));
  // A veiled solar aureole and a finite photosphere; no screen-space bloom.
  // Forward-peaked sea spray and narrow veiling glare. The solid angle of
  // the actual disc below is unchanged even at very long focal lengths.
  float corona=(.17*exp(-9.6*a)+.67*exp(-37.*a)+2.79*exp(-191.*a))
               *(1.-.58*smoothstep(.016,.075,sunlight.y));
  float transmission=(1.-.68*mass*masking)*(1.-.38*fog);
  float halo=smoothstep(-.036,.031,sunlight.y);
  radiance+=corona*gold*transmission*halo*(1.-.37*noon);
  float humid=smoothstep(-.002+.0026*(mist-.5),.003+.0038*(mist-.5),d.y);
  radiance=mix(veil,radiance,humid);
  // The apparent centre reaches -16 arcmin at first contact. Clip only the
  // hidden portion, not the whole disk, and never brighten the sea at night.
  float aa=max(.00013,.55*fwidth(a));
  float disc=1.-smoothstep(radius-aa,radius+aa,a);
  float above=smoothstep(-.5*fwidth(d.y),.5*fwidth(d.y)+.000001,d.y);
  disc*=above*smoothstep(-radius,-radius+.00024,sunlight.y);
  vec3 core=mix(vec3(9.,2.05,.16),vec3(28.,17.,5.3),smoothstep(0.,.047,sunlight.y));
  float limb=.74+.26*sqrt(max(0.,1.-sq(a/radius)));
  radiance+=mix(core,vec3(30.,29.,25.),noon)*disc*transmission*limb;
  #ifndef PROBE
   if(sunlight.y<-.104)radiance+=vec3(.79,.85,1.)*stars(d)*tr*tr*(1.-smoothstep(-.225,-.104,sunlight.y))*smoothstep(.025,.342,h);
  #endif
  #ifdef PROBE
   radiance=mix(mix(vec3(.005,.009,.019),vec3(.047,.052,.068)+vec3(.074,.052,.029)*east,light),radiance,smoothstep(-.065,.015,d.y));
  #endif
  ${Od}
 }
`,m_=`
 ${Js}
 #if NUM_DIR_LIGHT_SHADOWS > 0 && defined(USE_SHADOWMAP)
  uniform mat4 directionalShadowMatrix[NUM_DIR_LIGHT_SHADOWS];
  varying vec3 waveCoord;
 #endif
 uniform float seconds;
 varying vec3 surface;
 varying vec2 gradient;
 varying float breaking;
 void train(vec2 p,vec4 kx,vec4 kz,vec4 amplitude,vec4 offsets,float skew){
  vec4 k=sqrt(kx*kx+kz*kz);
  // Nearest whole number of dispersion cycles in 40 minutes. The phase
  // stays small on the GPU and wraps without a jump, including after sleep.
  vec4 theta=oceanPhase(p,seconds,kx,kz,offsets);
  vec4 c=cos(theta),s=sin(theta);
  vec4 slope=c*amplitude*(1.+.34*s);
  gradient+=vec2(dot(slope,kx),dot(slope,kz));
  vec4 sideways=skew*c*amplitude/k;
  surface.xz+=vec2(dot(sideways,kx),dot(sideways,kz));
  surface.y+=crest(amplitude,s);
  breaking+=dot(amplitude*k,s);
 }
 void main(){
  surface=position;gradient=vec2(0.);breaking=0.;vec2 p=position.xz;
  float D=length(p-cameraPosition.xz);
  float edge=length(max(abs(p-vec2(115.,-9.))-vec2(46.,80.),0.));
  float shelf=1.-smoothstep(11.,93.,edge);
  float g=1.-smoothstep(110.,680.,D);
  train(p,deepX,deepZ,deepA*g,deepP,.69);
  train(p,chopX,chopZ,chopA*shelf,chopP,.54);
  surface.y-=min(.41,D*D*.0000000785);
  #if NUM_DIR_LIGHT_SHADOWS > 0 && defined(USE_SHADOWMAP)
   waveCoord=(directionalShadowMatrix[0]*vec4(surface+vec3(0.,.04,0.),1.)).xyz;
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
 }
`,g_=`
 ${Bd}
 varying vec3 surface;
 varying vec2 gradient;
 varying float breaking;
 // The shadow map is orthographic and PCF filtered by WebGL. Fade only
 // direct highlights, never the skylight, in a coastal object's penumbra.
 #if NUM_DIR_LIGHT_SHADOWS > 0 && defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF)
  uniform highp sampler2DShadow directionalShadowMap[NUM_DIR_LIGHT_SHADOWS];
  varying vec3 waveCoord;
 #endif
 float exposed(){
  #if NUM_DIR_LIGHT_SHADOWS > 0 && defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF)
   vec3 uv=waveCoord-vec3(0.,0.,.000085);
   float margin=.5-max(abs(uv.x-.5),abs(uv.y-.5));
   float v=texture(directionalShadowMap[0],uv);
   return mix(1.,v,.89*smoothstep(.001,.034,margin));
  #else
   return 1.;
  #endif
 }
 uniform samplerCube horizon;
 uniform sampler2D reflection;
 uniform sampler2D wetRocks;
 uniform mat4 mirrorVP;
 const vec2 hand=vec2(120.77,1.79);
 float mirror(vec2 slope,float D){
  vec4 h=mirrorVP*vec4(surface.x,-2.7,surface.z,1.);
  vec2 p=h.xy/max(.001,h.w)*.5+.5;
  vec2 toward=normalize(surface.xz-cameraPosition.xz);
  vec2 offset=vec2(dot(slope,vec2(-toward.y,toward.x)), -dot(slope,toward))*vec2(.184,.5)*min(1.,36./D);
  vec2 uv=p+offset;
  float area=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
  return textureLod(reflection,uv,1.25+smoothstep(60.,140.,D)).a*smoothstep(0.,.027,area);
 }
 // Interference fronts reach the rocks at different times. Fast inflow,
 // slower dissipation, and old foam cells advected behind the new front.
 float surf(vec2 p,vec2 slope,float wave,float D){
  if(D>155.)return 0.;
  float t=seconds/2400.;
  float edge=89.-21.*smoothstep(31.,65.,p.y)+20.*smoothstep(38.,51.,-p.y)+.596*max(-51.-p.y,0.);
  float shore=p.x-edge;
  float wrist=length(p-hand)-1.28;
  vec2 atlas=(p-vec2(52.,-118.))/vec2(128.,256.);
  float edgeFade=smoothstep(0.,.025,min(min(atlas.x,1.-atlas.x),min(atlas.y,1.-atlas.y)));
  float ledge=2.25-3.*textureLod(wetRocks,atlas,0.).r*edgeFade;
  float pockets=density(p*.08+slope*.12+vec2(96.,5.)*t);
  float ebb=density(p*.155+vec2(-19.,53.)*t);
  float run=.49+.51*sin(6.2831853*fract(642.*t)+1.72*shore+4.*ebb+wave*1.8);
  float wash=(1.-smoothstep(.16,5.3,shore+3.6*(pockets-.5)-1.42*run))*smoothstep(-2.5,-.4,shore);
  float splash=sin(6.2831853*fract(779.*t)+2.4*ledge+3.7*pockets)+wave*2.;
  float rush=smoothstep(-.19,.31,wave+.32*breaking);
  float front=ledge-.28*splash-.63*rush+.63*(ebb-.5)+.36*(pockets-.5);
  float swellWash=smoothstep(-.87,-.055,ledge+.22*run)*(1.-smoothstep(.09,1.37,front));
  wash=max(wash*.69,swellWash);
  float impact=sin(6.2831853*fract(840.*t)+wrist*2.9+3.7*pockets);
  wash=max(wash,1.-smoothstep(.04,1.45,wrist+.34*impact+1.7*(ebb-.5)-wave));
  vec2 flow=p+vec2(pockets,ebb)*.91+slope*.32+vec2(.24,.073)*rush;
  float spray=(1.-smoothstep(.09,.47,abs(front)))*(1.-smoothstep(1.88,2.12,ledge));
  vec2 foam=texture2D(field,flow*vec2(.23,.159)+vec2(88.,12.)*t).ba;
  float bubbles=1.-smoothstep(.015,.275,foam.y);
  float remnant=1.-smoothstep(.04,.21,texture2D(field,flow*.72+vec2(108.,-9.)*t).a);
  float lace=.3*bubbles+.185*remnant+.22*foam.x+.2*pockets+.14*ebb;
  float residue=wash*smoothstep(.33,1.,.47*wash+lace+.22*wave);
  float caps=smoothstep(.17,.303,breaking+.095*(pockets-.5))*smoothstep(.35,.64,ebb);
  float froth=.52*spray*(.48+.52*remnant)*(.36+rush)+residue*(.39+.47*bubbles+.24*remnant);
  return clamp(froth+caps*lace,0.,1.)*(1.-smoothstep(84.,147.,D));
 }
 void main(){
  vec3 delta=surface-cameraPosition;
  float D=length(delta),t=seconds/2400.;
  float noon=daylight(),light=twilight();
  float sunlit=exposed();
  vec3 gold=beam()*direct()*sunlit;
  vec3 ray=delta/D;
  vec2 p=surface.xz,q=wind*p;
  // Mip-filter wind bands with different advection, direction and warp.
  // Gradients in wind coordinates are rotated back to world coordinates.
  float foot=clamp(length(fwidth(p)),0.,6.);
  // Include angular footprint: resolve swell further into a telephoto shot.
  float farMix=smoothstep(92.,294.,D+min(55.,foot*14.));
  vec2 trunk=texture2D(field,q*vec2(.014,.009)+vec2(42.,-4.)*t).rg-.5;
  // A short wave may move almost a whole texel in a phone frame. Integrate
  // the unresolved band as roughness rather than sampling its peaks at 30Hz.
  #ifdef LIGHTWEIGHT
   const float bias=1.25,unresolved=.0048;
  #else
   const float bias=.43,unresolved=.00092;
  #endif
  // Cross-wind wavelets shear the long crests. Varying the transverse
  // wavelength avoids a stack of parallel highlights in the telephoto view.
  vec2 mid=texture2D(field,(q+trunk*.45)*vec2(.058,.047)+vec2(101.,-10.)*t,-.38+bias).rg-.5;
  vec2 shortWave=texture2D(field,(q+trunk.yx*.126)*vec2(.146,.171)+vec2(157.,-15.)*t,-.52+bias).rg-.5;
  vec2 capillary=texture2D(field,(wind*q)*vec2(.34,.47)+vec2(170.,53.)*t,-.44+bias).rg-.5;
  vec2 swell=gradient+trunk*vec2(.165,.103)*wind;
  #ifdef LIGHTWEIGHT
   vec2 ripples=mid*vec2(.246,.183)+shortWave*vec2(.175,.132)+capillary*vec2(.069,.054);
  #else
   vec2 ripples=mid*vec2(.291,.206)+shortWave*vec2(.285,.198)+capillary*vec2(.154,.123);
   ripples+=(texture2D(field,q*vec2(.59,.861)+vec2(284.,-27.)*t,-.36).rg-.5)*vec2(.107,.101);
  #endif
  float gust=.82+.31*density(q*vec2(.017,.035)+vec2(53.,-23.)*t);
  vec2 slope=swell+gust*ripples*wind;
  vec3 n=normalize(vec3(-slope.x,1.,-slope.y)),r=reflect(ray,n);
  float facing=clamp(dot(n,-ray),0.,1.);
  float fresnel=.027+.973*pow(1.-facing,5.);
  float up=smoothstep(-.025,.165,r.y);
  float side=length(normalize(ray.xz)-normalize(sunlight.xz));
  float facingSun=exp(-6.6*side);
  vec3 sea=mix(vec3(.010,.020,.036),vec3(.026,.079,.098),clamp(.41+(surface.y+2.7)+1.4*dot(n,sunlight),0.,1.));
  sea=mix(vec3(.006,.013,.027),sea+vec3(.004,.037,.069)*noon,light);
  // The same procedural sky as the bronze, filtered to suppress sub-pixel
  // solar fireflies. A separate analytic glint handles the solar disc.
  vec3 sky=min(textureCube(horizon,vec3(r.x,abs(r.y)+.052,r.z)).rgb,vec3(2.,1.45,1.37));
  float trough=clamp(.83+2.13*dot(swell,normalize(sunlight.xz))+.64*breaking,.31,1.23);
  float transmission=smoothstep(.02,.265,breaking)*smoothstep(-.04,.33,surface.y+2.7);
  sea+=vec3(.009,.119,.109)*transmission*light*(.5+.5*sunlit);
  vec3 water=mix(sea,sky*(.39+.34*up),(.094+.777*fresnel)*(.11+.89*up))*trough;
  // Broaden the solar BRDF by the unresolved normal variance instead of
  // thresholding single-pixel highlights. Short and broad lobes conserve a
  // continuous field of broken gold through the foreground.
  vec3 err=r-sunlight;
  // Integrate a shutter-width range of facet directions. Clamp the tail
  // at occlusion edges where a quad can span both sides of a crest.
  vec3 footprint=fwidth(r);
  float spread=min(.0038,.081*dot(footprint,footprint));
  float variance=.00056+unresolved+spread+.0016*smoothstep(.024,.39,foot)+.00198*farMix;
  float d2=dot(err,err);
  float points=exp(-d2/variance)*(.0105/variance);
  float streak=exp(-d2/(.0058+.009*farMix))*.51;
  // Unresolved tilted facets still catch light at the foot of a swell.
  // Broadening is governed by footprint and approach, not screen position.
  float nearLobe=smoothstep(.065,.225,-ray.y);
  #ifdef LIGHTWEIGHT
   // A phone frame can span several of the shortest facets. Retain their
   // integrated lobe but form the broken path from slower crosswind detail.
   float flake=dot(mid,vec2(.91,.37))+.24*shortWave.x+.12*trunk.y;
  #else
   float flake=dot(mid,vec2(.89,.35))+.43*shortWave.x+.09*capillary.y;
  #endif
  float facet=smoothstep(.031,.454,flake+.51*dot(swell,normalize(ray.xz)));
  float width=.056+.047*nearLobe+.016*gust;
  float coronaPath=exp(-sq(side/width))*(.011+1.68*facet*(.42+nearLobe));
  water+=gold*(points+streak+coronaPath*(1.-noon))*(.21+.79*sqrt(fresnel))*trough;
  float reflectionWeight=mirror(slope,D);
  water=mix(water,vec3(.011,.012,.016),reflectionWeight*(.49+.37*fresnel)*(1.-.48*facet));
  // The long-way footprint eventually spans many metres per pixel. Use a
  // cylindrical, continuous angular spectrum then, not flat fog-colour bands.
  vec2 band=ray.xz*vec2(5.8,6.7)+vec2(3.8,52.)*ray.y;
  float l=density(band+vec2(7.,41.)*t);
  vec3 fine=texture2D(field,band*vec2(1.76,2.5)+vec2(29.,106.)*t).rgb-.5;
  vec2 chop=texture2D(field,ray.xz*vec2(13.2,17.1)+vec2(7.,32.)*ray.y+vec2(5.,55.)*t,-.64).rg-.5;
  float facets=1.38*chop.x+.86*chop.y+1.29*fine.z+1.51*(l-.5)+1.32*breaking;
  // Perspective bed of unresolved wind fronts, continuous around azimuth.
  facets+=.78*(density(wind*ray.xz*11.+vec2(9.,174.)*ray.y+vec2(9.,67.)*t)-.5);
  float seaGrain=clamp(.81+facets,.15,1.94);
  vec3 offshore=mix(vec3(.039,.058,.091),vec3(.087,.048,.04),facingSun);
  offshore=mix(vec3(.009,.021,.039),mix(offshore,vec3(.057,.143,.231),noon),light);
  offshore+=gold*(1.-noon)*(.052*facingSun+exp(-sq(side/.053))*(.186+1.27*smoothstep(.06,.82,facets)));
  float mist=vapour(ray);
  float haze=clamp(.15+.44*mist+.09*sin(ray.z*74.+l*2.),.12,.65);
  offshore=offshore*seaGrain+mix(vec3(.045,.029,.025),vec3(.044,.084,.097),noon)*haze*light;
  // Extinction on the last stretch is strongest where sea fog is thick.
  // Keep the angular pattern shared across both sides of the horizon.
  float air=1.-exp(-max(0.,D-110.)*(.00052+.0014*mist));
  float edge=min(-.0046,-.0084+.0083*(mist-.5)+.0018*facets);
  float veil=smoothstep(edge,-.00265,ray.y);
  water=mix(water,offshore,farMix);
  water=mix(water,inversion(ray,mist),mix(.59*air,1.,veil));
  float foam=surf(p,slope,surface.y+2.7,D);
  vec3 spume=mix(vec3(.222,.269,.33),vec3(.84,.57,.309),clamp(.29+2.7*dot(n,sunlight),0.,1.));
  spume=mix(vec3(.027,.047,.081),mix(spume,vec3(.74,.829,.902),noon),light);
  spume*=mix(1.,.49+.51*sunlit,direct());
  vec3 radiance=mix(water,spume,foam);
  ${Od}
 }
`;function zd(i,e,t,n=new gt(0),s=null,r=new gt(new H(0,1,0)),o=new gt(new Be)){let a=new gt(t?.78:1),c={seconds:n,quality:a,skyCycle:r,solarRGB:o,sunlight:new gt(e),field:new gt(u_())},l=t?{LIGHTWEIGHT:1}:{},h=new vt(new ni,new ln({uniforms:c,defines:l,vertexShader:f_,fragmentShader:p_,side:Zt,depthWrite:!1})),f={...El.clone(De.lights),...c,horizon:new gt(null),wetRocks:new gt(s),reflection:new gt(null),mirrorVP:new gt(new et)},u=new vt(d_(t),new ln({uniforms:f,lights:!0,defines:l,vertexShader:m_,fragmentShader:g_}));return u.receiveShadow=!0,h.name="Dawn sky",u.name="East Sea",h.frustumCulled=u.frustumCulled=!1,u.renderOrder=900,h.renderOrder=901,i.add(h,u),Object.assign((p,y,m=1)=>{n.value=p,a.value=t?Math.min(.78,m):m},{sky:h,sea:u})}var{smoothstep:Mo}=St;function kd(i,e,t){let n=new H,s=new gt(0),r=new gt(new H),o={},a=new gt(new Be),c=new Jr(12637430,8876908,.71),l=new Qr(16759404,3.15);l.target.position.set(18,0,-12),l.castShadow=!0,e.add(l,l.target,c);let h=i.shadowMap;h.enabled=!0,h.type=ss,h.autoUpdate=!1;let f=l.shadow;f.mapSize.set(t?1536:3072,t?768:1536),f.bias=-57e-6,f.normalBias=.031,f.radius=1.25,Object.assign(f.camera,{left:-192,right:192,top:49,bottom:-29,near:15,far:850}),f.camera.updateProjectionMatrix(),e.fog=new Er(10982289,.00335);let u=-1/0;function d(p,y,m,g){n.copy(kl(p,o)),s.value=y,r.value.set(p%Pn/Pn,Math.cos(o.sidereal),Math.sin(o.sidereal));let v=n.y,S=Mo(v,-.18,.048),_=Mo(v,.05,.315),T=Mo(o.apparent,-yo,yo),w=Mo(v,-.005,.068),x=1-Mo(v,-.195,-.063),b=Math.max(0,o.apparent)*180/Math.PI,I=1/(Math.max(0,v)+.50572*(6.07995+b)**-1.6364),C=Math.exp(-.064*I),L=S*(1-w);a.value.setRGB(1,.966*Math.exp(-.037*I),.949*Math.exp(-.101*I)),l.color.copy(a.value),l.intensity=T*(.34+7.85*C),i.toneMappingExposure=1.19-.18*S-.29*_+.16*x-.046*T,c.color.setRGB(.31+.251*S-.045*L,.49+.195*S,.947+.045*L),c.groundColor.setRGB(.119+.145*S,.145+.052*S,.25-.077*S),c.intensity=.142+1.05*S+.48*_+.128*x,e.environmentIntensity=.42+.184*S+.097*_,e.fog.color.setRGB(.011+.358*S+.107*_,.022+.278*S+.314*_,.047+.276*S+.469*_),e.fog.density=.00432-89e-5*S-.00104*_+37e-5*L,l.position.copy(l.target.position).addScaledVector(n,460);let N=(t?1470:640)*(m<.72?3:m<.9?1.6:1);if(g||T>0&&Math.abs(p-u)>N){let D=Math.max(0,v)*185;f.camera.top=49+D,f.camera.bottom=-29-D,f.camera.updateProjectionMatrix(),i.shadowMap.needsUpdate=!0,u=p}}return{sun:n,clock:s,skyCycle:r,solarRGB:a,update:d,state:o}}function Vd(i,e,t,n,s){let r=new cs(n?64:128,{type:i.extensions.has("EXT_color_buffer_float")?Mn:$t}),o=new Ni(.1,10,r),a=new gi,c=t.clone();c.material=t.material.clone(),c.material.uniforms=t.material.uniforms,c.material.defines={...t.material.defines,PROBE:1},c.material.toneMapped=!1,a.add(c),s.material.uniforms.horizon.value=r.texture;let l=-1/0;return function(f,u=!1,d=1){let p=Math.abs(t.material.uniforms.sunlight.value.y)<.12;!u&&Math.abs(f-l)<(p?7500:26e3)*(n?1.8:1)/d||(l=f,o.update(i,a),e.environment=r.texture,i.shadowMap.needsUpdate=!0)}}function Gd(i,e,t,n,s){let r=new qt,o=new gi,a=-2.7,c=new an(s?384:832,s?288:624,{minFilter:Dt,generateMipmaps:!0}),l=new ln({vertexShader:`varying float height;
 void main(){vec4 p=vec4(position,1.);
 #ifdef USE_INSTANCING
 p=instanceMatrix*p;
 #endif
 p=modelMatrix*p;height=p.y;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:"varying float height;void main(){if(height < -2.74)discard;gl_FragColor=vec4(0.,0.,0.,smoothstep(-2.74,-2.63,height));}"});e.traverse(v=>{if(v.isMesh&&(v.userData.reef||v.name.includes("Sea right hand"))){let S=v.isInstancedMesh?new vn(v.geometry,l,v.count):new vt(v.geometry,l);v.isInstancedMesh&&(S.instanceMatrix=v.instanceMatrix),v.updateWorldMatrix(!0,!1),S.matrix.copy(v.matrixWorld),S.matrixAutoUpdate=!1,o.add(S)}});let h=n.material.uniforms;h.reflection.value=c.texture;let f=new H,u=new H,d=new et,p=new Be,y=!0,m=-1/0,g=(v,S)=>{if(t.updateMatrixWorld(),!y&&d.equals(t.matrixWorld)&&r.fov===t.fov&&r.aspect===t.aspect)return;let _=S<.72?82:S<.89?48:s?30:0;if(!y&&v-m<_&&t.aspect===r.aspect&&Math.abs(r.fov-t.fov)<1)return;y=!1,m=v,d.copy(t.matrixWorld),r.zoom=.83,r.fov=t.fov,r.aspect=t.aspect,r.near=.08,r.far=550,r.updateProjectionMatrix(),f.copy(t.position),f.y=2*a-f.y,r.position.copy(f),t.getWorldDirection(u),u.y*=-1,r.lookAt(u.add(f)),r.updateMatrixWorld(),h.mirrorVP.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i.getClearColor(p);let T=i.getClearAlpha(),w=i.getRenderTarget(),x=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1,i.setRenderTarget(c),i.setClearColor(0,0),i.render(o,r),i.setRenderTarget(w),i.setClearColor(p,T),i.shadowMap.needsUpdate=x};return g.reset=()=>{y=!0},g}var{sin:hn,cos:tr,PI:Vi,atan2:Hd}=Math,Et=(i,e,t)=>St.smoothstep(t,i,e),Wd=St.lerp,Si=i=>new Be(i);function x_(i){let e=i.geometry.attributes.position,t=1/0,n=-1/0,s=0;for(let r=0;r<e.count;r++)t=Math.min(t,e.getZ(r));for(let r=0;r<e.count;r++)e.getZ(r)<t+.77&&e.getY(r)>n&&(n=e.getY(r),s=r);return i.localToWorld(new H().fromBufferAttribute(e,s))}function v_(i){let e=[],t=[],n=[],s=[],r=[],o=[],a=[],c=Si(16775401),l=Si(14870249),h=Si(10792891),f=Si(7898777),u=Si(2106162),d=Si(16758069),p=Si(14764324),y=Si(14257197),m=Si(1052179);function g(V,te,K,oe){let de=new Pi;return de.position.set(te/1e3,K/1e3,oe/1e3),V&&V.add(de),a.push(de),de}let v=g(null,0,0,0),S=g(v,93,72,0),_=g(v,-98,8,0),T=g(null,0,-50,0),w=g(T,0,-91,0),x=[];function b(V,te,K,oe,de,pe=de,Ae=0,j=[V,te,K]){e.push(V/1e3,te/1e3,K/1e3),t.push(j[0]/1e3,j[1]/1e3,j[2]/1e3),n.push(oe.r,oe.g,oe.b),r.push(a.indexOf(de),a.indexOf(pe),0,0),o.push(1-Ae,Ae,0,0)}function I(V,te,K,oe=!1,de=!1){let pe=e.length/3;for(let Ae=0;Ae<V;Ae++)for(let j=0;j<te;j++){if(K(Ae,j),!Ae||!oe&&!j)continue;let le=pe+(Ae-1)*te+j,be=pe+(Ae-1)*te+(j+te-1)%te;de?s.push(be,be+te,le,le,be+te,le+te):s.push(be,le,be+te,le,le+te,be+te)}}function C(V,te,K=i?10:16,oe=0){I(te.length,K,(de,pe)=>{let[Ae,j,le,be,se,ce]=te[de],Ce=2*Vi*pe/K,Ge=ce?se.clone().lerp(ce,Et(.12,.8,tr(Ce))):se;b(Ae,j+le*tr(Ce),oe+be*hn(Ce),Ge,V)},!0)}C(v,[[-167,8,1,2,c],[-140,6,19,31,c,h],[-104,3,32,47,l,h],[-62,0,51,58,l,f],[-12,-4,66,64,c,h],[28,-4,70,62,c,h],[65,2,63,55,c,l],[94,11,48,43,c],[109,20,32,29,c],[114,24,5,7,c]]);let L=[[3,66,40],[33,76,46],[62,86,39],[85,99,33]];I(L.length,12,(V,te)=>{let[K,oe,de]=L[V],pe=te*Vi/6;b(oe+de*tr(pe),K,de*hn(pe),c,v,S,Et(18,81,K))},!0,!0),C(S,[[50,77,5,4,l],[57,79,24,23,l],[73,81,36,34,c],[94,84,41,39,c],[114,84,38,36,c],[132,82,30,28,c],[146,80,16,16,c],[149,81,4,4,c]]),C(S,[[130,80,13,14,y],[145,80,11,11,d],[169,79,8,7,d],[175,79,9,7,d],[176,79,9,7,u],[184,79,9,6,u],[185,78,9,6,p],[191,76,7,5,p],[195,71,1,1,y]],8);for(let V of[-1,1]){for(let[oe,de,pe]of[[34,7,p],[35,5.9,d],[36,4.1,m],[37.1,1,c]]){let Ae=de===1?115:117,j=de===1?94:92;C(S,[[Ae-de,j,.3,.4,pe],[Ae,j,de,2,pe],[Ae+de,j,.3,.4,pe]],8,V*oe)}let te=V*23,K=[[-45,5,8],[-86,-9,4],[-93,-10,5.6],[-99,-8,4],[-143,0,3.6]];I(K.length,7,(oe,de)=>{let[pe,Ae,j]=K[oe],le=de*2*Vi/7;b(Ae+j*tr(le),pe,te+j*hn(le),oe?d:l,T)},!0),I(2,3,(oe,de)=>b(oe?de===1?34:25:0,oe?-148:-141,te+(de-1)*(oe?17:4),y,w));for(let oe=-1;oe<=1;oe++){let de=oe?30:39;I(3,5,(pe,Ae)=>{let j=Ae*2*Vi/5,le=3.3-pe*1.2;b(-3+de*pe*.5,-142-pe*3+le*tr(j),te+9*oe*pe+le*hn(j),d,w)},!0)}}let N=i?8:12;for(let V=0;V<N;V++)I(6,3,(te,K)=>{let oe=[0,.61,.65,.91,.94,1][te],de=(2*V+1)/N-1,pe=de*(32+24*oe)+(K-1)*(te===5?49:70)/N;b(-95-oe*(139-11*de*de),10+5*oe-6*de*de-(K-1)**2,pe,te===2||te===3?u:c,_)},!1,!0);let D=[[31,65,-90,22,17,72,8,26,33,42],[82,54,-102,26,18,66,-9,49,49,65],[152,33,-119,30,14,25,-22,58,69,79],[225,49,-117,25,11,-33,-21,52,65,74],[294,81,-96,14,10,-82,-14,40,58,60],[360,78,-86,8,8,-118,-7,32,54,47],[425,56,-94,2,6,-151,1,23,42,36],[493,10,-110,-5,4,-185,9,14,33,24],[542,-42,-112,-11,2,-216,15,8,21,13],[575,-97,-100,-15,1,-242,19,4,2,3]];for(let V of[-1,1]){let oe=function(pe,Ae,j,le){let be=1;for(;D[be][0]<pe;)be++;let se=D[be-1],ce=D[be],Ce=(pe-se[0])/(ce[0]-se[0]),[,Ge,Ue,We,Xe,qe,pt,rt,yt,k]=se.map((ve,Re)=>Wd(ve,ce[Re],Ce)),_e=hn(Vi*Ae)*Xe+j;b(Wd(Ge,Ue,Ae),We+_e,V*pe,le,te,K,Et(230,352,pe),[qe-yt*Ae,pt+k*Ae,V*(rt+_e*.8-11*Ae*Ae)])},te=g(v,28,22,V*38),K=g(te,0,-8,V*256);x.push({arm:te,wrist:K,side:V});let de=i?16:24;for(let pe=0;pe<de;pe++){let Ae=538/de,j=32+Ae*(pe+.5),le=18+112*Et(230,570,j),be=Et(350,478,j),se=f.clone().lerp(u,be);I(5,3,(ce,Ce)=>{let Ge=[0,.58,.83,.95,1][ce],Ue=[.67,.74,.65,.49,.16][ce],We=St.clamp(j-le*(1-Ge)+(Ce-1)*Ae*Ue,31,575),Xe=se.clone().lerp(c,Et(.8,1,Ge)*(be<.8?1:.29));Xe.multiplyScalar(Ce===1?1.13:.91),oe(We,.29+.71*Ge,(Ce===1?1.3:0)-1.7*(1-Ge),Xe)},!1,V>0)}I(D.length,6,(pe,Ae)=>{let j=D[pe][0],le=h.clone().lerp(u,Et(346,528,j));oe(j,[0,.1,.29,.44,.58,.68][Ae],Ae===0?-3:1.5,le.multiplyScalar(Ae===5?.82:1))},!1,V<0)}let z=new Mt;z.setIndex(s),z.setAttribute("color",new je(n,3)),z.setAttribute("skinIndex",new $n(r,4)),z.setAttribute("skinWeight",new je(o,4)),z.setAttribute("position",new je(t,3)),z.computeVertexNormals(),z.morphAttributes.position=[z.attributes.position],z.morphAttributes.normal=[z.attributes.normal],z.deleteAttribute("normal"),z.setAttribute("position",new je(e,3)),z.computeVertexNormals();let J=new zt({side:pn,vertexColors:!0,roughness:.84});J.onBeforeCompile=V=>{V.fragmentShader=V.fragmentShader.replace("#include <opaque_fragment>",`
      #if NUM_DIR_LIGHTS > 0
        vec3 lightDir=directionalLights[0].direction;
        float back=smoothstep(.82,1.,-dot(geometryViewDir,lightDir));
        float rim=pow(1.-saturate(dot(normal,geometryViewDir)),3.);
        outgoingLight+=directionalLights[0].color*diffuseColor.rgb*back*(.018+.24*rim);
      #endif
      #include <opaque_fragment>`)};let ae=new $i(z,J);return ae.name="Black-tailed gull",ae.add(v,T),ae.bind(new vi(a)),ae.boundingSphere=new Wt(new H,.72),{bird:ae,body:v,legs:T,feet:w,head:S,tail:_,wings:x}}function Xd(i,e,t){let n=x_(e),{bird:s,body:r,head:o,tail:a,legs:c,feet:l,wings:h}=v_(t);i.add(s);let f=Vi/2-.499,u=new H(0,1,0),d=new Ii([[0,0,0],[1,.62,-.2],[3.7,1.5,-1],[6.1,2,-3.9],[6.8,1.87,-8],[5.9,.8,-13.4],[4.2,-.63,-17.8],[1.8,-1.62,-20.35],[-.6,-1.88,-19.35],[-1.36,-1.54,-15.8],[.2,-.58,-10.9],[3,.45,-5],[5.5,1.45,2.6],[6.4,1.5,8.9],[5,1,14.4],[2.1,1.02,16.45],[-.87,1.92,14.8],[-1.48,2.38,10.5],[-1.32,2.08,5.4],[-1,1.57,2.45],[-.56,.93,.65],[-.24,.42,.12],[0,0,0]].map(v=>new H(...v)));d.arcLengthDivisions=420;let p=new H,y=new H,m=new H;function g(v){let S=v%24-5.6,_=13.5-S,T=v*(2*Vi/2400),w=Et(-.38,.03,S)*Et(-.73,-.05,_),x=Et(0,.54,S)*Et(0,.8,_),b=Et(.16,.91,S)*Et(.4,1.36,_),I=Et(-.45,.05,_)*(1-Et(.2,1.43,_)),C=Et(-.56,-.19,S)*(1-Et(-.19,.09,S))+.75*Et(-.04,.1,-_)*(1-Et(.1,.46,-_)),L=0,N=0,D=0;if(s.position.copy(n),S>0&&_>0){let oe=(S-.48+Math.max(0,.96-S)**2/1.92-Math.max(0,1.5-_)**2/3)/12.27;d.getPointAt(oe,m),s.position.add(m.applyAxisAngle(u,f)),d.getPointAt(Math.max(0,oe-.014),p).sub(d.getPointAt(oe,m)).negate(),d.getPointAt(Math.min(1,oe+.014),y).sub(m),m.addVectors(p,y).normalize(),L=-Hd(m.z,m.x)*Et(0,.38,S)*Et(0,.5,_),N=.82*x*Hd(p.x*y.z-p.z*y.x,p.x*y.x+p.z*y.z),D=St.clamp(m.y,-.28,.42)*x}let z=(oe,de)=>Et(oe-.3,oe,S)*(1-Et(de,de+.33,S)),J=z(0,1.68)+.74*z(4.35,5.54)+.55*z(6.44,7.21)+.7*z(9.55,10.69)+z(12.14,13.32),ae=2*Vi*(3.12*Math.max(S,0)+.13*hn(Math.max(0,S)*2.7)),V=tr(ae),te=J*w;s.position.y+=.148-.018*V*te*x,s.rotation.set(N,f+L,D+.035*x,"YZX"),r.position.y=-.023*C+.002*hn(1261*T)*(1-x),r.rotation.z=.17*I-.085*C+.026*hn(ae)*te,o.position.set(.093+.029*x,.072-.044*x-.006*C,0);let K=Et(.78,1.03,S+5.6)-Et(2.2,2.51,S+5.6);o.rotation.set(-.48*N,(.13*hn(630*T)+.61*K)*(1-x),-.59*D-.17*I-.17*K+.055*hn(1108*T),"YXZ"),c.rotation.z=-1.31*b+.19*I*x,l.rotation.z=-1.47*b,a.scale.z=1+.32*x+.6*I+.26*te,a.rotation.z=.055+.31*I+.041*hn(ae)*te,s.morphTargetInfluences[0]=1-w;for(let{arm:oe,wrist:de,side:pe}of h){let Ae=.106+.035*hn(802*T+pe)+.19*I+.71*J*V+.63*(1-x);oe.rotation.set(-pe*Ae*w,-pe*.1*te*(1-V),0),de.rotation.set(pe*w*(.21+.49*J*hn(ae+.48)),-pe*w*(.08+.28*J*(1-hn(ae))*.5),-.1*te*hn(ae))}}return g(0),g}var{sin:ct,cos:_t,abs:So,sqrt:qd,pow:Yd,PI:ai,exp:Gl}=Math,li=2*ai,Gi=(i,e,t)=>i+(e-i)*t,Xl=(i,e)=>Math.sign(i)*Yd(So(i),e),Hi=(i,e,t)=>St.smoothstep(i,e,t),un=(i,e,t)=>new H(i,e,t),ci=0,Wi=1,Hl=2,fs=3,nr=4,__=5,Zd=6,Nh=7,Wl=8;function y_(){let i=new zt({vertexColors:!0});return i.name="\uB3D9\uD574 \xB7 winter cloth",i.onBeforeCompile=e=>{e.vertexShader=`attribute vec4 yarn; varying vec4 weave;
`+e.vertexShader.replace("#include <skinbase_vertex>","mat4 jointPose=bindMatrixInverse*getBoneMatrix(skinIndex.x)*bindMatrix;").replace("#include <skinnormal_vertex>",`
    // Blinking and trouser compression are the only nonuniform scales.
    objectNormal.y/=max(.001,dot(jointPose[1].xyz,jointPose[1].xyz));
    objectNormal=mat3(jointPose)*objectNormal;`).replace("#include <skinning_vertex>","transformed=(jointPose*vec4(transformed,1.)).xyz; weave=yarn;"),e.fragmentShader=`varying vec4 weave;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=weave.z;").replace("#include <metalnessmap_fragment>","float textile=floor(weave.w+.5); float metalnessFactor=textile==3.? .68:0.;").replace("#include <normal_fragment_maps>",`
    float fiber=0.;
    vec2 uv=weave.xy, du=dFdx(uv), dv=dFdy(uv), span=abs(du)+abs(dv);
    vec3 dx=dFdx(-vViewPosition), dy=dFdy(-vViewPosition);
    if(textile==1. || textile==6.){
      float strand=cos(6.2831853*uv.x);
      float loop=6.2831853*(uv.y-.84*abs(fract(uv.x+.5)-.5));
      float relief=(.54*strand+.46*cos(loop))*(1.-smoothstep(.15,.85,max(span.x,span.y)));
      float ribs=cos(3.14159265*uv.x)*(1.-smoothstep(.3,1.45,span.x));
      // Plied yarn, with a darker valley where the two legs of a stitch meet.
      float twist=cos(12.56637*uv.x+2.*loop)*(1.-smoothstep(.07,.38,max(span.x,span.y)));
      float height=.48*ribs+relief+.17*twist;
      diffuseColor.rgb*=1.+.145*height;
      roughnessFactor=clamp(roughnessFactor-.065*height,.56,1.);
      vec3 a=cross(dy,normal), b=cross(normal,dx);
      float area=dot(dx,a);
      normal=normalize(normal-.00036*sign(area)*(a*dFdx(height)+b*dFdy(height))/max(abs(area),1e-10));
      fiber=.65;
      if(textile==6.){
        // Two-colour, stepped diamond pattern around the turned brim.
        vec2 p=abs(mod(floor(uv)+vec2(5.,0.),vec2(10.,40.))-vec2(5.,6.));
        float edge=abs(p.x+p.y-3.);
        float motif=max(1.-step(.5,edge),1.-step(.5,p.x+p.y));
        motif=max(motif,1.-step(.5,abs(p.y-5.)));
        vec3 thread=diffuseColor.g>.25?vec3(.53,.042,.044):vec3(1.,.77,.43);
        diffuseColor.rgb=mix(diffuseColor.rgb,thread,motif*(1.-smoothstep(.38,2.,max(span.x,span.y)))*.92);
      }
    }else if(textile==8.){
      // Bias-cut cloth: broad slubs survive longer than the diagonal floats.
      float twill=cos(6.2831853*(uv.x+uv.y))*(1.-smoothstep(.1,.8,span.x+span.y));
      float slub=cos(1.5707963*uv.x+.42*sin(uv.y))*(1.-smoothstep(.5,2.,span.x));
      diffuseColor.rgb*=1.+.072*twill+.036*slub;
      roughnessFactor-=.047*twill;
      fiber=.36;
    }else if(textile==2.) fiber=1.;
   `).replace("#include <opaque_fragment>",`
    float edgeLight=pow(1.-saturate(dot(normal,geometryViewDir)),2.5);
    float floorLight=.065;
    #if NUM_DIR_LIGHTS > 0
      vec3 sunbeam=directionalLights[0].direction;
      vec3 sunshine=directLight.color;
      if(textile==7.){
        // Constant-u curves follow the combed fringe and the twist of each plait.
        // Two shifted longitudinal reflection lobes: pale surface, warm undercoat.
        vec3 strandAxis=dy*du.x-dx*dv.x;
        strandAxis*=inversesqrt(max(dot(strandAxis,strandAxis),1.e-16));
        float comb=cos(6.2831853*uv.x+.4*sin(uv.y*8.))*(1.-smoothstep(.16,.92,span.x));
        vec3 bisector=normalize(sunbeam+geometryViewDir+normal*.0001);
        float tilt=dot(bisector,strandAxis)+.022*comb;
        float gloss=exp(-62.*(tilt-.075)*(tilt-.075));
        float warm=exp(-15.*(tilt+.19)*(tilt+.19));
        outgoingLight*=1.+.105*comb;
        outgoingLight+=sunshine*saturate(.25+.75*dot(sunbeam,normal))*(1.+.24*comb)*
          (vec3(.041,.034,.031)*gloss+vec3(.028,.011,.008)*warm);
        fiber=.24;
      }
      floorLight-=.036*smoothstep(.05,3.,sunshine.r);
      float behind=smoothstep(.2,.97,-dot(sunbeam,geometryViewDir));
      float wrap=saturate(.5+.5*dot(sunbeam,normal));
      outgoingLight+=sunshine*diffuseColor.rgb*(fiber*edgeLight*(.038+.19*behind)+
        (textile==4.? .053*wrap:0.));
    #endif
    outgoingLight+=diffuseColor.rgb*(floorLight+fiber*.044*edgeLight);
    if(textile==5.) outgoingLight+=diffuseColor.rgb*.85;
    #include <opaque_fragment>`)},i}var M_=y_();function ds(i,e,t=0,n=0,s=0){let r=new Pi;return r.name=e,r.position.set(t*.001,n*.001,s*.001),i&&i.add(r),r}function S_(i,e){let t=[],n=[],s=[],r=[],o=[],a=[],c=[],l=[],h=new Map,f=m=>m.isColor?m:(h.has(m)||h.set(m,new Be(m)),h.get(m));function u(m,g=0,v=0,S=0){let _=a.push(m)-1,T=un(g,v,S);for(let x=m;x;x=x.parent)T.addScaledVector(x.position,-1e3);function w(x,b,I,C,L,N,D,z=0,J=0){let ae=f(C);c.push(_,0,0,0),l.push(1,0,0,0),t.push((x-T.x)*.001,(b-T.y)*.001,(I-T.z)*.001),n.push(ae.r*L,ae.g*L,ae.b*L),s.push(z,J,N,!e&&(D===Wi||D>=Zd)?ci:D)}return{grid:d,vertex:w,dye:f,...p(w)}}function d(m,g,v,S=!1){let _=S?g+1:g;for(let T=0;T<=m;T++){let w=t.length/3;for(let x=0;x<_;x++)if(v(T,x%g,x/g),T&&x<g){let b=w+x,I=w+(S?x+1:(x+1)%g);r.push(b-_,I-_,b,b,I-_,I)}S&&o.push(w,w+g)}}function p(m){function g(_,T,w,{power:x=1,r:b=.85,k:I=ci,wales:C=0,warp:L}={}){let N=e?_.length-1:Math.min(_.length-1,3);d(N,w,(D,z,J)=>{let ae=Math.round(D*(_.length-1)/N),[V,te,K,oe=0,de=1,pe=0,Ae=T]=_[ae],j=z*li/w,le=un(pe+te*Xl(ct(j),x),V,oe+K*Xl(_t(j),x)),be=de;L&&(be*=L(le,j,ae)??1),m(le.x,le.y,le.z,Ae,be,b,I,J*C,(V-_[0][0])/6)},e&&!!C)}function v(_,T,w,x,b,I,C,L,N,D=.68,z=ci,J){let ae=[];for(let V=0;V<=N;V++){let te=ai*(V/N-.5),K=Math.max(.004,_t(te));ae.push([T+b*ct(te),x*K,I*K,w,.91+.09*ct(te),_])}g(ae,C,L,{r:D,k:z,warp:J})}function S(_,T,w,x=.65,b=ci,I=1,C){let L=_.map(J=>un(...J)),N=C?.clone()||un(1,0,0),D=un(),z=un();d(L.length-1,w,(J,ae,V)=>{let te=L[J],K=_[J][3],oe=li*ae/w;ae||(z.subVectors(L[Math.min(J+1,L.length-1)],L[Math.max(0,J-1)]).normalize(),N.addScaledVector(z,-N.dot(z)),N.lengthSq()<.001&&N.set(0,1,0).addScaledVector(z,-z.y),N.normalize(),D.crossVectors(N,z));let de=K*ct(oe),pe=K*I*_t(oe);m(te.x+N.x*de+D.x*pe,te.y+N.y*de+D.y*pe,te.z+N.z*de+D.z*pe,_[J][4]??T,(_[J][5]??1)*(.92+.08*_t(2*oe)),x,b,V*24,J/(L.length-1))},e&&b===Nh)}return{loft:g,sweep:S,oval:v}}function y(){let m=new Mt;m.setAttribute("position",new je(t,3)),m.setAttribute("color",new je(n,3)),m.setAttribute("yarn",new je(s,4)),m.setAttribute("skinIndex",new Vn(c,4)),m.setAttribute("skinWeight",new Vn(l,4)),m.setIndex(r),m.computeVertexNormals();let g=m.attributes.normal,v=un(),S=un();for(let T=0;T<o.length;T+=2){let w=o[T],x=o[T+1];v.fromBufferAttribute(g,w).add(S.fromBufferAttribute(g,x)).normalize(),g.setXYZ(w,v.x,v.y,v.z),g.setXYZ(x,v.x,v.y,v.z)}let _=new $i(m,M_);_.name="winter suit",_.receiveShadow=!0,i.add(_),i.updateMatrixWorld(!0),_.bind(new vi(a),_.matrixWorld),_.boundingSphere=new Wt(un(0,.76,0),1.11)}return{make:u,finish:y}}function Jd(i=0,e=2){let t=i===1,n=e===2,s=e>0,r=(G,Z,R)=>n?G:s?Z:R,o=r(32,12,8),a=r(12,6,4),c=r(6,3,3),l=r(7,3,2),h=ds(null,"body"),f=ds(h,"head",0,910,0),u=[],d=[],p=[],y=[],m=ds(h,"scarf",-103,846,161),{make:g,finish:v}=S_(h,s),S=g(f,0,910,0),_=g(h),T=t?16771267:15024425,w=t?16773327:16759619,x=t?14790780:13661737,b=t?12000825:1530250,I=t?7543088:1126230,C=t?14235205:2520224,L=t?2060654:12070692,N=7420972,D=16168777,z=t?3284264:2957347,J=t?5516336:4665387,ae=2168090,V=16762001,te=15887970,K=16774105,oe=7493,de=()=>(oe=Math.imul(oe,1664525)+1013904223>>>0)/4294967296;_.loft([[830,74,79,0,.44],[901,93,87,3,.64],[977,95,88,2,.8]],V,a,{k:nr});let pe=[[898,2,2,43],[906,67,83,50],[924,118,137,39],[947,161,166,29],[976,195,188,22],[1005,211,198,16],[1048,218,202,9],[1095,219,204,4],[1143,215,200,1],[1194,199,184,0],[1245,144,141,0],[1275,2,2,0]],Ae=(G,Z)=>10*Gl(-G*G/300-(Z-1016)**2/163)+4*Gl(-((So(G)-123)**2)/2300-(Z-1008)**2/930);function j(G,Z){let R=1;for(;R<pe.length-1&&pe[R][0]<Z;)R++;let ue=pe[R-1],W=pe[R],q=(Z-ue[0])/(W[0]-ue[0]),U=ee=>Gi(ue[ee],W[ee],q);return U(3)+U(2)*qd(Math.max(0,1-(G/U(1))**2))+Ae(G,Z)}let le=r(43,13,6),be=r(64,26,10),se=S.dye(te);S.grid(le,be,(G,Z)=>{let R=li*Z/be,ue=898+377*G/le,W=1;for(;pe[W][0]<ue;)W++;let q=pe[W-1],U=pe[W],ee=(ue-q[0])/(U[0]-q[0]),re=X=>Gi(q[X],U[X],ee),ie=ct(R)*re(1),A=re(3)+_t(R)*re(2),M=Hi(_t(R),0,.5),P=.72*Gl(-(((So(ie)-126)/44)**2)-((ue-1009)/25)**2)+.48*Gl(-ie*ie/289-((ue-1017)/13)**2),B=S.dye(V).clone().lerp(se,P*M),O=.7+.3*Hi(ue,912,968)-.23*Hi(ue,1104,1186)-.09*(1-M);S.vertex(ie,ue,A+M*Ae(ie,ue),B,O,.84,nr)});for(let G of[1,-1]){let Z=G===1?"L":"R",R=G*91,ue=1055,W=j(R,ue),q=ds(f,"eye"+Z,R,ue-910,W),U=g(q,R,ue,W);y.push(q),s&&S.oval(G*214,1024,-3,29,42,29,15964539,a,l,.86,nr),s&&S.oval(G*222,1024,17,16,24,10,12145479,a,l,.8,nr);let ee=t?30:28,re=t?37:34,ie=r(28,12,7),A=n?[1,.87,.76,.66,.48,.04]:s?[1,.8,.56,.01]:[1,.01];U.grid(A.length-1,ie,(P,B)=>{let O=B*li/ie,X=A[P],$=R+ee*X*_t(O),Q=ue+re*X*ct(O),ne=s&&(P===1||P===2)?Hi(-ct(O),-.4,1):0,xe=U.dye(ae).clone().lerp(U.dye(10836778),ne);U.vertex($,Q,j($,Q)+3+7*(1-X*X),xe,1,.26,ci)});let M=(P,B,O)=>U.oval(P,B,j(P,B)+9,O,.97*O,.68*O,16777215,a,l,.16,__);if(M(R-8,ue+12,7.8),s){n&&M(R+11,ue-12,3.25);let P=[],B=[];for(let O=0;O<=l;O++){let X=O/l,$=ai*(.94-X*.9),Q=R+G*(ee+1)*_t($),ne=ue+re*ct($);P.push([Q,ne,j(Q,ne)+4,1+3*ct(X*ai*.81)]);let xe=R+G*(X-.5)*55,Te=1113+8*ct(X*ai)-4*X;B.push([xe,Te,j(xe,Te)+3,1.1+4.6*ct(ai*X)**.6])}if(t&&P.push([R+G*39,ue+16,j(R+G*39,ue+16)+4,.6]),U.sweep(P,ae,c),S.sweep(B,z,c),n)for(let O=0;O<3;O++){let X=G*(119+10*O),$=1007+2*ct(O*2);S.sweep([[X-2,$-3,j(X-2,$-3)+1,.55],[X+2,$+3,j(X+2,$+3)+1,1.3]],14641750,5,.8,nr)}}}let ce=[];for(let G=0;G<=l;G++){let Z=G/l,R=(Z-.5)*(t?53:60),ue=970+11*(R/29)**2+1.4*ct(Z*li);ce.push([R,ue,j(R,ue)+3,1.4+2.3*Yd(ct(ai*Z),.42)])}S.sweep(ce,8600374,c),s&&!n&&S.oval(0,1016,215,11,8,9,16225650,a,l,.89,nr),S.loft([[920,167,163,-15,.66],[956,209,195,-14,.92],[1027,232,219,-11],[1127,235,223,-8],[1201,213,210,-8],[1254,149,140,-6],[1288,2,2]],z,o,{r:.58,k:Nh,wales:124,warp:(G,Z,R)=>{G.y+=Hi(_t(Z),-.12,.79)*[224,199,141,56,15,0,0][R]}});function Ce(G,Z,R=.48,ue){S.sweep(G,Z,r(9,5,3),.58,Nh,R,ue)}let Ge=t?[[-173,-192,1071,33],[-148,-165,1107,40],[-102,-124,1142,47],[-62,-74,1143,43],[-31,-24,1140,37],[17,21,1146,38],[52,83,1137,46],[94,139,1136,42],[140,179,1102,39],[173,195,1068,34]]:[[-164,-189,1086,39],[-129,-167,1117,44],[-82,-132,1143,51],[-33,-93,1139,48],[9,-49,1115,46],[50,8,1128,44],[85,61,1147,41],[120,146,1129,50],[166,191,1086,40]];for(let[G,Z,R,ue]of Ge){if(!s&&So(Z)<150)continue;let W=[];for(let q=0;q<=l;q++){let U=q/l,ee=Gi(G,Z,U*U),re=Gi(1222,R,U),ie=j(ee,re)+Gi(10,5,U)+21*ct(ai*U);W.push([ee,re,ie,Gi(ue,2,U**3),z,.69+.32*ct(U*ai)])}Ce(W,z,.48,un(1,0,-Z/200)),n&&S.sweep(W.slice(2,-1).map(([q,U,ee,re])=>[q-3,U,ee+re*.48,1.6]),J,5)}for(let G of[1,-1]){if(Ce([[202*G,1162,72,42],[220*G,1115,65,37],[220*G,1055,69,23],[201*G,t?978:1015,78,1]],z,.71,un(0,0,1)),n)for(let Z=0;Z<7;Z++){let R=(Z+.24)*.213,ue=ct(R)*G,W=-_t(R),q=t?953:917+de()*40;Ce([[204*ue,1175,209*W-6,42],[226*ue,1084,215*W-8,38],[229*ue,1001,214*W-8,33],[214*ue,q+20,192*W-23,24],[193*ue+11*G,q,177*W-21,1]],Z%3?z:3744554,.36,un(-W,0,ue))}if(t){let Z=n?3:1,R=r(28,10,4);for(let W=0;W<Z;W++){let q=[];for(let U=0;U<=R;U++){let ee=U/R,re=W*li/3+ee*li*2.4;q.push([G*(171+54*ct(ee*2.11)+(n?17*ct(re):0)),1023-280*ee,-132-43*ee+(n?11*_t(2*re):0),(n?28:43+3*ct(re*2))*(1-.29*ee),W===1?4334892:z,.72+.27*ct(ee*2.7)])}Ce(q,z,.91)}let ue=217*G;if(Ce([[ue,759,-174,14],[ue+3*G,718,-177,31],[ue+13*G,680,-168,19],[ue+6*G,660,-157,1]],z,.81),s)for(let W of[1,-1])S.sweep([[ue,742,-192,9],[ue+W*31,746,-193,24],[ue+W*41,750,-190,4]],C,c,.86,ci,.57,un(0,1,0));S.oval(ue,741,-202,14,15,11,D,a,l,.33,fs)}}let Ue=r(144,24,10),We=(G,Z,R)=>{let ue=n?2.8*_t(36*Z)+1.1*_t(72*Z):0;return G.y+=25*_t(Z)+6*ct(Z),G.x+=ct(Z)*ue,G.z+=_t(Z)*ue,.95+.05*ct(9*Z+R*.2)};S.loft([[1167,247,237,-10,.64],[1214,258,246,-13,.9],[1261,252,245,-20],[1305,230,226,-33],[1344,187,186,-48],[1371,130,125,-66],[1387,66,71,-74,.81],[1391,6,6,-77,.65]],T,Ue,{k:Wi,wales:144,warp:(G,Z,R)=>{let ue=_t(12*Z+.38*R)+.42*_t(20*Z);return G.x+=ct(Z)*ue*3,G.z+=_t(Z)*ue*3,G.y+=23*_t(Z)*(1-R/7),1+.065*ue}}),S.loft([[1143,232,230,-7,.51],[1145,254,246,-8,.85],[1154,266,255,-9],[1174,269,258,-9],[1206,268,258,-11],[1218,265,254,-12],[1225,254,247,-12,.85],[1224,243,230,-11,.5]],T,Ue,{k:Zd,wales:150,warp:We}),s&&(S.oval(-146,1200,208,23,24,8,N,a,l,.54),S.oval(-146,1200,214,15,16,7,D,a,l,.36,fs));let Xe=t?K:16737600;if(S.oval(0,1451,-81,75,74,75,Xe,r(36,12,7),r(20,7,4),1,Hl,(G,Z,R)=>{let ue=un(G.x,G.y-1451,G.z+81).normalize(),W=3*_t(11*Z+R*1.39)+2.4*ct(7*Z-R*.57);return G.addScaledVector(ue,W),.89+.033*W}),n)for(let Z=0;Z<380;Z++){let R=2.39996*Z,ue=2*(Z+.5)/380-1,W=qd(1-ue*ue),q=_t(R)*W,U=ct(R)*W,ee=75+de()*9;S.sweep([[66*q,1451+66*ue,-81+66*U,4.7],[75*q+U*2,1451+74*ue,-81+75*U-q*2,2.6],[ee*q+U*5,1451+ee*ue,-81+ee*U-q*5,.14]],Z%6?Xe:T,3,1,Hl)}let qe=t?[[368,16,14],[369,198,156,0,.65],[377,218,171],[396,219,172],[430,215,168],[533,196,153],[596,182,145],[691,187,153],[747,198,158],[791,191,146],[832,133,112],[852,35,30]]:[[392,40,25],[395,173,132,0,.5],[408,191,148,0,.9],[420,192,150],[424,185,144,0,.66],[438,200,158],[471,205,162],[500,199,157],[510,189,150,0,.72],[525,201,160],[555,205,163],[586,201,160],[596,189,149,0,.7],[608,201,160],[645,207,166],[678,203,163],[688,192,153,0,.7],[701,204,162],[744,211,168],[771,202,158,0,.87],[805,189,146],[838,120,103],[848,24,22]],pt=.84,rt=s?qe:(t?[2,6,8,10]:[2,10,18,21]).map(G=>qe[G]);if(_.loft(rt,b,o,{power:pt,r:t?.94:.71,k:Wl,wales:172,warp:(G,Z)=>(G.y+=3*_t(3*Z)+1.5*ct(Z*5+G.y*.03),(.76+.24*Hi(G.y,389,457)-.32*Hi(G.y,725,832))*(1-.16*Hi(-_t(Z),.3,.87)))}),s){let G=qe.slice(2,-2).map(([Z,,R])=>[0,Z,R+2,t?14:10]);if(_.sweep(G,t?I:1126219,c,.8,ci,.38),n)for(let Z of[-1,1]){let R=Z*(t?9:6);for(let ue=1;ue<G.length;ue++){let[,W,q]=G[ue-1],[,U,ee]=G[ue],re=Math.round((U-W)/12),ie=A=>[R,Gi(W,U,A),Gi(q,ee,A)+(t?4.5:3.5),1.15];for(let A=0;A<re;A++)_.sweep([ie((A+.1)/re),ie((A+.71)/re)],C,3,.93)}}t||_.sweep(G.map(([Z,R,ue])=>[Z,R,ue+4,2.5]),8166569,c,.6);for(let Z of[1,-1]){let R=Z*119,ue=t?137:147;_.sweep([[R+Z*25,463,ue-23,4],[R,507,ue+2,11],[R-Z*24,549,ue+7,5]],I,c,.81),n&&_.sweep([[R+Z*24,469,ue-17,1.6],[R,507,ue+12,2.4],[R-Z*24,549,ue+11,1.6]],C,c);let W=t?N:3681323;_.sweep([[Z*169,519,-73,14],[Z*185,545,42,17],[Z*161,611,113,20],[Z*142,719,138,20],[Z*144,788,116,21],[Z*149,823,31,22],[Z*139,821,-79,21],[Z*113,757,-150,18]],W,a,.66,ci,.43),_.oval(Z*158,641,133,18,11,6,D,a,l,.39,fs)}for(let Z of t?[486,593,697]:[524,624,716]){let R=t?Z===486?161:Z===593?147:155:165;t?(_.sweep([[-47,Z,R-2,6],[-12,Z,R+8,4],[29,Z,R+7,4],[42,Z,R,6]],N,c),_.sweep([[-31,Z,R+13,3],[-26,Z,R+15,9],[12,Z,R+15,6],[20,Z,R+15,2]],16041348,c,.45)):_.oval(0,Z,R+4,6,6,4,D,a,l,.42,fs)}}let yt=t?1406324:12413235,k=t?1460306:7617069;if(_.loft([[435,11,9,-180,.5],[440,118,61,-180,.7],[463,153,76,-180],[518,161,86,-180],[639,160,85,-180],[710,151,80,-178],[748,126,61,-170],[762,68,38,-166],[765,7,7,-165]],yt,o,{power:.53,k:Wl,wales:154}),s){_.loft([[671,111,57,-193,.47],[678,141,77,-191],[708,151,81,-184],[742,138,71,-175],[759,102,56,-164],[767,15,15,-160]],k,o,{power:.56}),_.sweep([[-53,748,-189,9],[-49,784,-183,10],[-30,795,-178,10],[29,795,-178,10],[49,784,-183,10],[53,748,-189,9]],N,c);for(let G of[1,-1]){let Z=G*105;_.sweep([[Z,623,-252,11],[Z,654,-261,13],[Z,707,-258,13],[Z,749,-219,13]],N,c,.72,ci,.49),_.oval(Z,647,-265,14,12,5,D,a,l,.38,fs),_.sweep([[G*138,499,-233,3],[G*143,543,-236,4],[G*142,640,-235,4],[G*131,669,-238,4]],x,c)}_.loft([[441,84,43,-177,.6],[449,138,73,-181],[482,158,85,-181],[491,157,85,-181,.86]],k,o,{power:.55})}let _e=582;if(s&&_.oval(0,_e,-264,83,83,8,16306571,o,l,.89),_.oval(0,_e,-269,75,75,7,1586259,o,l,.95),_.oval(0,_e+10,-275,34,34,5,16746291,a,l,.84),s){for(let G=0;G<7;G++){let Z=ai*(.08+.84*G/6),R=_t(Z),ue=ct(Z);_.sweep([[42*R,_e+10+42*ue,-277,2.7],[54*R,_e+10+54*ue,-277,1.7]],D,c)}for(let G=0;G<4;G++){let Z=[];for(let R=0;R<=a;R++){let ue=(R/a*2-1)*(65-G*G*2.25);Z.push([ue,_e-6-14*G+3*ct(.115*ue+G),-282,4.9])}_.sweep(Z,G===0?K:G===2?6410700:2724511,c)}if(n)for(let G=0;G<42;G++){let Z=R=>[79*ct(R),_e+79*_t(R),-268,1.35];_.sweep([Z(G*li/42),Z((G+.55)*li/42)],N,5)}}if(n){_.sweep([[-111,648,-266,2],[-118,625,-273,3],[-111,602,-278,3],[-104,625,-273,3],[-111,648,-266,2]],D,c);for(let Z of[1,-1])_.sweep([[-111,606,-278,4],[-111+15*Z,619,-277,4],[-111+22*Z,608,-278,4],[-111+16*Z,596,-278,4],[-111,606,-278,4]],t?D:2606772,c);_.oval(-111,588,-277,9,11,9,D,a,l,.36,fs);for(let Z=0;Z<19;Z++){let R=de()-.5;_.sweep([[-111+9*R,581,-276,2.8],[-111+16*R,566,-276,3],[-111+31*R,513+de()*8,-274+de()*6,2]],Z%4?13773109:D,5,.8)}}if(!s)_.loft([[776,146,138],[804,209,192],[884,209,194],[919,124,113]],w,o);else for(let G of[0,1]){let Z=G?831:776;_.loft([[Z,140,135,0,.53],[Z+7,192,175,0,.88],[Z+24,207,190],[Z+55,208,193],[Z+77,190,174],[Z+84,159,133,0,.64],[Z+77,108,99,0,.5]],w,o,{k:Wi,wales:104,warp:(R,ue)=>{R.y+=(G?1:-1)*(14*ct(ue)+7*ct(2*ue))+(G?13:10)*(1-_t(ue))}})}let ve=g(m,-103,846,161),Re=[[598,35,11,179,.78,-94],[605,39,13,179,1,-94],[627,40,13,185,1,-92],[643,41,13,184,1,-93],[685,42,14,178,1,-97],[753,41,14,177,.95,-103],[810,43,17,175,.79,-101],[842,38,14,157,.55,-103]];if(ve.loft(Re,w,a,{k:Wi,power:.49,wales:20,warp:G=>{G.y+=.15*(G.x+100)}}),s){for(let G of[619,633])ve.sweep([[-131,G-6,187,2.8],[-102,G,199,3],[-75,G+4,198,3],[-54,G+6,189,2.8]],x,c);if(n)for(let G=0;G<10;G++){let Z=-127+G*7.3,R=599+(Z+100)*.15;ve.sweep([[Z,R+5,179,3.5],[Z,R-11,180,3],[Z+de()*6,R-24-de()*6,182,2.2]],w,5,.91,Hl)}}for(let G of[1,-1]){let Z=G===1?"L":"R",R=ds(h,"arm"+Z,192*G,785,0),ue=ds(h,"leg"+Z,101*G,445,0);u.push(R),d.push(ue);let W=ds(h,"boot"+Z,101*G);p.push(W);let q=g(R),U=g(ue),ee=g(W,0,-445),re=[[-283,41,43,36,.6,68*G],[-264,64,66,32,1,68*G],[-205,70,72,16,1,63*G],[-173,65,66,11,.8,60*G],[-151,76,76,7,1,58*G],[-104,79,80,0,1,49*G],[-76,75,76,0,.84,43*G],[-55,84,83,0,1,38*G],[-8,87,86,0,1,22*G],[23,77,78,0,.92,12*G],[46,50,59,0,.76,1*G],[55,6,6,0,.56]];q.loft(s?re:[1,4,8,10].map(M=>re[M]),b,r(22,9,6),{r:t?.95:.74,k:Wl,wales:68}),q.loft([[-310,48,48,45,.6,69*G],[-301,58,57,42,1,69*G],[-265,61,61,32,1,67*G],[-261,48,46,32,.6,67*G]],I,a,{k:Wi,wales:32}),q.loft([[-422,8,6,66,.8,71*G],[-411,35,37,64,.95,71*G],[-383,50,59,64,1,72*G],[-345,53,62,57,1,71*G],[-304,44,46,44,.8,70*G],[-293,15,18,41,.55,68*G]],L,a,{k:Wi,wales:32}),s&&q.sweep([[66*G,-320,76,9],[46*G,-337,99,24],[40*G,-362,117,22],[42*G,-381,124,4]],L,a,.94,Hl),s&&(q.loft([[-321,46,51,49,.7,70*G],[-318,49,54,48,1,70*G],[-310,48,53,46,1,70*G]],w,a,{k:Wi,wales:36}),q.oval(128*G,-376,47,5,17,17,w,a,l)),U.loft([[-289,61,65,-3,.55],[-233,71,73,-5,.83],[-198,71,74,-4,1],[-166,75,76,1],[-114,76,79,6],[-81,78,82,2,.88],[-17,87,92,0,.65],[38,37,46,0,.52]],t?4664642:2308185,r(16,8,6),{k:Wl,wales:68});let ie=G*8,A=3155243;if(!s){ee.loft([[-445,75,106,37,.6,ie],[-410,89,130,37,1,ie],[-357,83,112,26,1,ie,N],[-238,78,82,-4,.8,0,N]],A,6,{power:.7});continue}if(ee.loft([[-445,.3,.4,37,.46,ie],[-445,67,106,37,.46,ie],[-441,87,129,37,.77,ie],[-420,89,130,37,1,ie],[-416,89,130,37,.77,ie],[-412,89,130,37,1,ie,13075795],[-408,80,122,37,.61,ie]],A,a,{power:.73}),n){let M=(P,B,O)=>[ie+89*Xl(ct(P),.73),B,37+130*Xl(_t(P),.73),O];for(let P=0;P<32;P++){let B=li*P/32;So(_t(B)+.17)>.18&&ee.sweep([M(B,-440,3),M(B,-433,5),M(B,-424,4)],A,4,.76,ci,1.65,un(ct(B),0,_t(B))),ee.sweep([M(B,-413,1.35),M(B+.115,-413,1.35)],16765850,4,.85)}}if(ee.loft([[-413,83,123,37,.71,ie],[-393,87,128,37,1,ie],[-365,84,122,33,1,ie],[-345,82,105,20,1,ie],[-324,79,84,0],[-265,79,84,-4,.9],[-253,74,79,-4,.53]],t?N:9851433,a,{power:.83,r:.58}),ee.loft([[-275,77,83,-5,.71],[-267,85,89,-4],[-238,84,89,-5],[-230,73,78,-5,.71],[-233,60,63,-5,.32],[-243,1,1,-5,.17]],t?K:13871739,a,{k:Wi,wales:42}),s){for(let M=0;M<3;M++){let P=-282-M*23,B=[80,85,109][M];if(ee.sweep([[-44,P,B-10,3],[3,P-6,B+7,4],[47,P+1,B-7,3]],x,c),n)for(let O of[1,-1])ee.oval(46*O,P,B-10,6,6,4,D,8,4,.41,fs)}ee.sweep([[-18,-295,-86,5],[-15,-248,-98,6],[0,-228,-95,6],[15,-248,-98,6],[18,-295,-86,5]],N,c)}}return v(),{body:h,head:f,arms:u,legs:d,boots:p,eyes:y,scarf:m}}var Fh="/v1/coast";var Kd=["\uC548\uB155\uD558\uC138\uC694!","\uC0C8\uD574 \uBCF5 \uB9CE\uC774 \uBC1B\uC73C\uC138\uC694!","\uACE0\uB9C8\uC6CC\uC694! \uC0C8\uD574 \uBCF5 \uB9CE\uC774 \uBC1B\uC73C\uC138\uC694!"],ps=i=>Math.atan2(Math.sin(i),Math.cos(i)),ir=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z);function Oh(i=new Set){let e=crypto.getRandomValues(new Uint32Array(1))[0]%9e4;for(let t=0;t<9e4;t++){let n=1e4+(e+t)%9e4;if(!i.has(n))return n}throw Error("No free number")}var{PI:Ln,sin:sn,cos:fn,abs:b_,atan:jd,tan:Qd,hypot:ql,exp:wo}=Math,{clamp:bo,smoothstep:bi}=St,Bh=new Map;function ep(i,e){let t=i*3+e;return Bh.has(t)||Bh.set(t,Jd(i,e).body),Bh.get(t)}function w_(i,e){let t=ep(i,e).clone(),n=a=>t.getObjectByName(a),s=a=>[n(a+"L"),n(a+"R")],r=n("winter suit"),o=r.skeleton;return r.skeleton=new vi(o.bones.map(a=>n(a.name)),o.boneInverses),t.updateMatrixWorld(!0),{body:t,head:n("head"),eyes:s("eye"),arms:s("arm"),legs:s("leg"),boots:s("boot"),scarf:n("scarf"),suit:r}}var T_=new H(0,-1,0),zh=new H,tp=4.7;function A_(i,e,t,n,s=-1,r=0,o=0){let a=s<0?0:bi(r,0,.31)*(1-bi(r,1.55,2.02)),c=a*(s===0||s===2),l=a*(s===1||s===2)*(.5-.5*fn(Ln*Math.min(2,r*1.21))),h=sn(t)*(.55+.22*n)*n,f=sn(e*2.74),u=l*.38+n*.065,d=-fn(t-.17)*n,p=(1-n)*sn(1.8*e),y=-.027*d+.007*p;i.body.position.set(.013*d+.007*p+.445*sn(y),.445*(1-fn(u)*fn(y))+n*(.016*fn(2*t)-.012)+.002*f,-.445*sn(u)),i.body.rotation.set(u,0,y,"ZXY"),i.head.rotation.set(-.02+.025*f+l*.47+.032*c,o+.067*sn(1.14*e),.033*fn(1.61*e)-.09*c),i.scarf.rotation.set(-.09-.1*n-.045*sn(5.3*e),.04*sn(3.7*e),.052*sn(4.1*e));let m=bi(n,0,.83)*2*Ln/tp,g=Math.max(.07,Math.min(1,b_((e+1.3)%3.9-1.95)*10));for(let v=0;v<2;v++){let S=1-2*v,_=v?c:0;i.eyes[v].scale.y=g;let T=(t/(2*Ln)+.68+.5*v)%1,w=bi(T,.36,1),x=sn(Ln*bo((T-.36)/.64,0,1)),b=(.18+w-T)*m,I=n*(.39*wo(-((T-.4)**2)/.024)-.19*fn(Ln*T)**12),C=sn(I),L=fn(I),N=.084*x**4*n,D=Math.max(.143*C,-.069*C,.166*C-.004*L,-.092*C-.004*L,.17*C-.005*L,-.096*C-.005*L),z=i.boots[v],J=i.legs[v];z.quaternion.copy(i.body.quaternion).invert(),z.position.set(S*.101,D+N,b-.044*C).sub(i.body.position).applyQuaternion(z.quaternion),z.rotateX(I),zh.set(0,.174,0).applyQuaternion(z.quaternion).add(z.position).sub(J.position),J.scale.y=zh.length()/.271,J.quaternion.setFromUnitVectors(T_,zh.normalize()),i.arms[v].rotation.set((S*.82*h-.035)*(1-_)-.42*_-l*.28,.09*S,S*(.075+.022*f+_*(2.06+.36*sn(r*13))))}}var E_=po.slice(1).map((i,e)=>[...po[e],...i]);function C_(i,e){if(i>104&&(mo.some(t=>Fl(i,e,t)<1.98)||go.some(([t,n,s])=>ql(t-i,n-e)<s)))return .039;for(let t of E_)if(Fl(i,e,t)<3.65)return .031;return-.009}var To=new Gn(1,1).rotateX(-Ln/2);function R_(){let i=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let s=ql((n-31.5)/32,(t-31.5)/32);i.set([18,11,25,Math.round(205*(1-bi(s,.16,.98))**1.4)],4*(64*t+n))}let e=new Nt(i,64,64);return e.magFilter=ut,e.needsUpdate=!0,e}var P_=R_(),kh=new ei({map:P_,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3}),$d=kh.clone(),np=kh.clone();np.vertexColors=!0;function I_(){let i=new Mt,e=new Ct(new Float32Array(36),3),t=new Ct(new Float32Array(48).fill(1),4);i.setAttribute("position",e.setUsage(Al)),i.setAttribute("color",t.setUsage(Al)),i.setAttribute("uv",new je([...To.attributes.uv.array,...To.attributes.uv.array,...To.attributes.uv.array],2)),i.setIndex([0,2,1,2,3,1,4,6,5,6,7,5,8,10,9,10,11,9]),i.boundingSphere=new Wt(new H,.87);function n(o,a,c,l,h,f){for(let u=0;u<4;u++)e.setXYZ(o+u,a+(u%2-.5)*l,.012,c+(u<2?-.5:.5)*h),t.setW(o+u,f)}n(0,0,0,1.04,.78,.58);let s=new vt(i,np),r=new H;return{mesh:s,update(o){for(let a=0;a<2;a++){r.copy(o.boots[a].position).applyQuaternion(o.body.quaternion).add(o.body.position);let c=bi(r.y,.01,.122);n(4+4*a,r.x,r.z+.037,.35+.08*c,.47+.1*c,.87-.72*c)}e.needsUpdate=t.needsUpdate=!0}}}function Vh(i,e,t){let n=new zn,s=I_(),r=s.mesh,o=new vt(To,$d),a=w_(e,t),c=new vt(To,kh);c.scale.set(1.04,1,.78),c.position.y=.026,n.name="Winter walker",i.add(n,o),n.add(t?r:c,a.body);let l=t,h=0,f=0,u=-1,d=0;function p(y){l!==y&&(a.suit.geometry=ep(e,y).getObjectByName("winter suit").geometry,(l===0||y===0)&&(n.remove(l?r:c),n.add(y?r:c)),l=y)}return{root:n,style:e,detail:p,say(y,m){u=y,d=m},get action(){return u},get level(){return l},hide(){n.visible=o.visible=!1},remove(){i.remove(n,o),r.geometry.dispose(),a.suit.skeleton.dispose()},draw(y,m,g,v,S,_,T,w=0,x=0){let b=v>0&&_<1?_/v:0;if(f+=(Math.min(1,b*.29)-f)*(1-wo(-v*14)),h+=Math.min(.85,_)*tp,S-d>2.02&&(u=-1),n.visible=!0,n.position.set(y,C_(y,m),m),n.rotation.y=Ln/2-g,A_(a,S+w,h,f,u,S-d,x),l>0&&s.update(a),o.visible=T.y>.003,o.visible){let I=1.15/Math.max(.25,T.y),C=-T.x*I,L=-T.z*I;o.rotation.y=Math.atan2(C,L),o.position.set(y+C*.5,n.position.y+.023,m+L*.5),o.scale.set(.96,1,ql(C,L)*1.52+.6),$d.opacity=.61*bi(T.y,.003,.19)}}}}function ip(i,e,t){let n=Array.from(document.querySelectorAll("[data-style]")),s=n.map((g,v)=>{let S=Vh(i,v,2);return g.onpointerenter=g.onfocus=()=>{S.focus=!0},g.onpointerleave=g.onblur=()=>{S.focus=!1},S.turn=0,S}),r=e.p,o,a=r.yaw,c=!0,l=0,h=r.x,f=r.z,u=!0,d=document.querySelector("#view");d.onclick=()=>{o&&(c=!c,u=!0,d.querySelector("span").textContent=c?"\uD48D\uACBD":"3\uC778\uCE6D",d.setAttribute("aria-label",c?"\uD48D\uACBD \uBCF4\uAE30":"3\uC778\uCE6D\uC73C\uB85C \uB3CC\uC544\uAC00\uAE30"))};function p(g){if(!o){o=s[g],s[1-g].remove(),s.length=0;for(let v of n)v.onpointerenter=v.onfocus=v.onpointerleave=v.onblur=null;e.enable(),document.body.classList.add("inside"),document.querySelector("#pick").hidden=!0}}function y(g,v,S,_){let T=g.aspect,w=bi(1.2-T,0,.73),x=2*Qd(g.fov*Ln/360),b=3.82+w*1.32,I=.773-w*.065,C=1.85,L=Math.min(.155,T*.222),N=jd((I-.5)*x)-jd(C/b),D=L*x*(b*fn(N)-C*sn(N)),z=t.yaw,J=fn(z),ae=sn(z),V=77.82,te=t.z;g.position.set(V-b*J,C,te-b*ae),g.rotation.set(N,-Ln/2-z,0,"YXZ");for(let K=0;K<2;K++){let oe=s[K],de=2*K-1;oe.turn+=(+!!oe.focus-oe.turn)*(1-wo(-12*S)),oe.draw(V-de*D*ae,te+de*D*J,z+Ln+de*(.17+.06*fn(_*1.8+K)+oe.turn*.2),S,_,0,v,1.3*K,de*.06),n[K].style.left=`${50+de*L/T*100}%`,n[K].style.top=`${100*I}%`}}function m(g,v,S,_){if(!o){y(g,v,S,_);return}let T=r.x-h,w=r.z-f,x=ql(T,w);h=r.x,f=r.z,x>6e-4&&x<.85&&(a+=ps(Math.atan2(w,T)-a)*(1-wo(-S*16)));let b=bo(r.pitch-.185,-1.05,.23),I=fn(r.yaw),C=sn(r.yaw),L=g.aspect*Qd(g.fov*Ln/360),N=bo(1.55/L,4.43,6.3)*e.zoom,D=fn(b)*N,z=c?N*e.nav.sight(r.x,r.z,-D*I,-D*C):0;l=u?z:Math.min(z,l+(z-l)*(1-wo(-S*12))),u=!1;let J=bi(l,1.08,2.68),ae=l*J,V=c?b*J+r.pitch*(1-J):r.pitch,te=1.62+J*(bo(.345*ae,.91,1.59)-1.62);g.position.set(r.x-ae*I*fn(V),Math.max(.39,te-ae*sn(V)),r.z-ae*C*fn(V)),g.rotation.set(V,-Ln/2-r.yaw,0,"YXZ"),ae>1.42?o.draw(r.x,r.z,a,S,_,x,v,0,bo(ps(a-r.yaw),-.47,.47)*.72):o.hide()}return{enter:p,follow:m,toggle:d,get home(){return o},get heading(){return ps(a)},get third(){return c},get reach(){return l},get active(){return!!o}}}var D_="wss://new-year-village-2-square.banjjak-skdl3965.workers.dev",U_=["127.0.0.1","localhost"].includes(location.hostname),Ao=location.protocol==="file:"||new URLSearchParams(location.search).has("solo")?null:U_?"ws://127.0.0.1:8787"+Fh:location.origin==="https://arthong1.github.io"?D_+Fh:null,rr=i=>document.getElementById(i),sr=new H;function sp(i){let e=document.createElement("div"),t=document.createElement("b"),n=document.createElement("span");e.append(n,t),e.hidden=!0,i?t.textContent=i:e.className="self",rr("labels").append(e);let s=0,r=0,o=0;return{box:e,bubble:n,show(a,c){n.textContent=Kd[a],s=c+4200,r=0},draw(a,c,l,h,f){if(l>=s&&n.textContent&&(n.textContent="",r=0),!h||!i&&l>=s){e.hidden=!0;return}if(sr.set(c.x,1.62,c.z).project(a),Math.abs(sr.z)>=1||Math.abs(sr.x)>1||Math.abs(sr.y)>1){e.hidden=!0;return}r||(e.hidden=!1,r=e.offsetWidth*.5+5,o=e.offsetHeight+5);let u=St.clamp((1+sr.x)*innerWidth*.5,r,innerWidth-r),d=(1-sr.y)*innerHeight*.5,p=d;for(let v of f)Math.abs(u-v.x)<r+v.half&&p>v.top&&p-o<v.bottom&&(p=v.top);let y=l<s?112:12;if(e.hidden=d-p>y||p-o<5||p>innerHeight-20,e.hidden)return;let m=p-o,g=f.length;for(;g&&f[g-1].top<m;)g--;f.splice(g,0,{x:u,half:r,top:m,bottom:p}),e.style.transform=`translate(${u.toFixed(1)}px,${p.toFixed(1)}px) translate(-50%,-100%)`}}}function rp(i,e,t,n){let s=e.p,r=new Map,o=rr("online"),a=rr("name"),c=sp(),l=rr("reply"),h=rr("wave"),f=rr("bow"),u,d,p="",y,m=!1,g,v,S,_=0,T=900,w,x,b=0,I=0,C=()=>performance.now();function L(){o.className=m?"live":"",o.textContent=m?`${y}\uAD11\uC7A5 \xB7 ${r.size+1}\uBA85`:Ao?u?"\uC5F0\uACB0 \uC911":"\uD63C\uC790 \uAC77\uAE30 \xB7 \uC7AC\uC5F0\uACB0 \uC911":"\uD63C\uC790 \uAC77\uAE30",a.textContent=w||"\xB7\xB7\xB7\xB7\xB7"}function N(le){let be=r.get(le);be&&(x===le&&(l.hidden=!0),be.actor.remove(),be.badge.box.remove(),r.delete(le))}function D([le,be,se,ce,Ce]){le===w||r.has(le)||r.set(le,{id:le,style:be,x:se,z:ce,yaw:Ce,to:{x:se,z:ce,yaw:Ce},actor:Vh(i,be,1),badge:sp(le),visible:!0})}function z(le){u?.readyState===1&&u.send(JSON.stringify(le))}function J(){let le=u;u=null,m=!1,le&&(le.onopen=le.onclose=le.onmessage=null,le.close());for(let be of r.keys())N(be);_=C()+T*(1+.28*Math.random()),T=Math.min(T*1.9,25e3),w??(w=Oh()),L()}function ae(){if(!Ao||u||d==null||document.hidden||!navigator.onLine)return;v=C();try{u=new WebSocket(Ao)}catch{J();return}L();let le;u.onopen=()=>{le={x:s.x,z:s.z,yaw:t.heading},z(["hi",d,s.x,s.z,le.yaw,p])},u.onclose=J,u.onmessage=be=>{let[se,ce,Ce,Ge,Ue]=JSON.parse(be.data),We=C();if(se==="s"){m=!0,w=ce[0],p=Ue,y=Ge,T=900,S=We;let Xe=s.x-le.x,qe=s.z-le.z;s.x=ce[2],s.z=ce[3],e.nav.move(s,Xe,qe),g={x:ce[2],z:ce[3],yaw:ce[4],at:We,ping:We},Ce.forEach(D),L()}else if(se==="p")S=We;else if(se==="c")s.x=ce,s.z=Ce,g.x=ce,g.z=Ce;else if(se==="+")D(ce),L();else if(se==="-")N(ce),L();else if(r.has(ce)){let Xe=r.get(ce);se==="m"&&(Xe.to={x:Ce,z:Ge,yaw:Ue}),se==="g"&&(Xe.actor.say(Ce,We/1e3),Xe.badge.show(Ce,We),Ce!==2&&(x=ce,b=We+7400,l.textContent=`${ce}\uB2D8\uAED8 \uB2F5\uC778\uC0AC`,l.hidden=!1))}}}function V(le,be=0){let se=C();d==null||se<I||le===2&&(l.hidden||se>=b)||(I=se+2050,t.home.say(le,se/1e3),c.show(le,se),m&&z(["g",le,be]),le===2&&(l.hidden=!0))}h.onclick=()=>V(0),f.onclick=()=>V(1),l.onclick=()=>V(2,x),addEventListener("keydown",le=>{le.repeat||le.metaKey||le.ctrlKey||le.altKey||d==null||(le.code==="KeyG"&&V(0),le.code==="KeyH"&&V(1),le.code==="KeyV"&&t.toggle.click())});function te(){u&&J()}function K(){_=0,d!=null&&!u&&ae()}addEventListener("pagehide",te),addEventListener("pageshow",K),addEventListener("offline",te),addEventListener("online",K),document.addEventListener("visibilitychange",()=>document.hidden?te():K());function oe(le){d==null&&(d=le,t.enter(le),(!Ao||!navigator.onLine)&&(w=Oh()),L(),ae())}let de=new et,pe=new ti,Ae=new Wt(new H,1.08);function j(le,be,se,ce,Ce=1){if(d==null)return;Ao&&(!u&&ce>=_&&ae(),u&&ce-(m?S:v)>(m?33e3:9200)&&J(),m&&(ce-g.at>=(r.size>=12?200:127)&&(ir(s,g)>.004||Math.abs(ps(t.heading-g.yaw))>.016)&&(z(["m",s.x,s.z,t.heading]),Object.assign(g,{at:ce,x:s.x,z:s.z,yaw:t.heading})),ce-g.ping>14e3&&(g.ping=ce,z(["p"]))));let Ge=ce<I;Ge!==h.disabled&&(h.disabled=f.disabled=l.disabled=Ge),!l.hidden&&(ce>=b||!r.has(x)||ir(r.get(x),s)>13)&&(l.hidden=!0);let Ue=[],We=le.position;c.draw(le,s,ce,t.home.root.visible,Ue);let Xe=Math.hypot(s.x-We.x,s.z-We.z),qe=Math.cos(s.yaw),pt=Math.sin(s.yaw);r.size&&pe.setFromProjectionMatrix(de.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse));let rt=Math.max(1,Math.round((n?3:r.size>10?4:6)*Ce)),yt=[...r.values()].sort((k,_e)=>ir(k,s)-ir(_e,s));for(let k of yt){let _e=k.to.x-k.x,ve=k.to.z-k.z,Re=1-Math.exp(-15*se),G=Re*Math.hypot(_e,ve);k.x+=_e*Re,k.z+=ve*Re,k.yaw+=Re*ps(k.to.yaw-k.yaw);let Z=ir(k,We),R=(k.x-s.x)*qe+(k.z-s.z)*pt,ue=(k.z-s.z)*qe-(k.x-s.x)*pt,W=R<.12&&R>-Xe&&Math.abs(ue)<.56;Ae.center.set(k.x,.78,k.z);let q=t.third&&!W&&Z<=(n?52:90)&&Z>.63&&pe.intersectsSphere(Ae);if(q){let ee=Z<(k.actor.level?15:13)*Ce&&rt-- >0?!n&&Z<(k.actor.level===2?5.75:5.1)*Ce?2:1:0;k.actor.detail(ee),k.actor.draw(k.x,k.z,k.yaw,se,ce/1e3,G,be,k.id%29)}else k.actor.hide();q&&Z<19&&(ce-k.checked>220||!k.checked)&&(k.visible=e.nav.sight(We.x,We.z,k.x-We.x,k.z-We.z)===1,k.checked=ce),k.badge.draw(le,k,ce,q&&Z<19&&k.visible,Ue)}}return{enter:oe,tick:j,others:r,get own(){return w},get ready(){return m},get room(){return y}}}function op(i){let e=i?[1,.87,.73,.61]:[1,.91,.8,.69],t=i?34.9:20.2,n=i?25.6:17.9,s=0,r=0,o=0,a=0,c=0,l=0;function h(){r=o=a=c=l=0}function f(u){if(l>0)return l--,!1;if(o+=Math.min(u,75),a+=+(u>t),r++,r<48)return!1;let d=o/r,p=a/r;return r=o=a=0,d>t||p>.24?(c=0,s===e.length-1?!1:(s++,l=28,!0)):(c=d<n&&p<.045?c+1:0,c>=4&&s>0?(s--,c=0,l=75,!0):!1)}return{measure:f,reset:h,get scale(){return e[s]}}}var Yl=document.querySelector("canvas"),Zl=document.querySelector("main"),ap=matchMedia("(pointer: coarse)").matches,bn=ap||navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4;function N_(){let i=new Dl({canvas:Yl,antialias:!bn,powerPreference:"high-performance",alpha:!1});i.toneMapping=eo;let e=new gi,t=new qt(21,1,.08,2600),n=kd(i,e,bn),s=dd(),r=Dd(e,bn,n),o=Xd(e,r,bn);for(let se of Fd)s.block(...se);let a=Md(e,{round:s.round,block:()=>{}},bn,n),c=Nd(e,()=>{},n,bn),l=zd(e,n.sun,bn,n.clock,a.field,n.skyCycle,n.solarRGB),h=Sd(Yl,s),f=h.p,u=document.querySelector("time"),d=document.querySelector("header span"),p,y=-1,m;function g(se){let ce=Math.floor(se/1e3);ce!==y&&(y=ce,u.textContent=Ph(se,!0),(!p||zl(se)!==p.day)&&(p=Lh(se),d.textContent=`\uC77C\uCD9C ${Ih(p.rise)} \xB7 \uC77C\uBAB0 ${Ih(p.set)}`))}let v=Date.now();g(v);let S=v>p.set?Lh(v+Pn).rise:p.rise,_=v<=S+45*6e4?fd(kl(S).yaw):hs,T=s.valid(_.x,_.z)?_:hs;Object.assign(f,T);let w=ip(e,h,T),x=rp(e,h,w,bn);for(let se of document.querySelectorAll("[data-style]"))se.onclick=()=>x.enter(Number(se.dataset.style));let b=Gd(i,e,t,l.sea,bn),I=Vd(i,e,l.sky,bn,l.sea),C=op(bn),L=0,N=0,D=1,z=!1,J=!1,ae=-1,V=[],te=0,K=21,oe=54,de,pe;function Ae(){let se=te*te*(3-2*te),ce=de??(w.active?w.third?oe:K+(oe-K)*se:45+(oe-54)*.55);ce!==t.fov&&(t.fov=ce,t.updateProjectionMatrix())}function j(){let se=innerWidth,ce=innerHeight;if(!se||!ce)return;t.aspect=se/ce;let Ce=St.smoothstep(1.2-se/ce,0,.65);K=21+15*Ce,oe=54+10*Ce,Ae(),t.updateProjectionMatrix();let Ge=Math.min(bn?1.85:1.6,devicePixelRatio,Math.sqrt((bn?104e4:245e4)/(se*ce)))*D;i.setSize(Math.round(se*Ge),Math.round(ce*Ge),!1)}addEventListener("resize",j),j();let le=()=>{L=0,C.reset()};document.addEventListener("visibilitychange",le),addEventListener("pageshow",le),Yl.addEventListener("webglcontextlost",se=>{se.preventDefault(),z=!0,h.clear(),Zl.textContent="\uADF8\uB798\uD53D \uC5F0\uACB0\uC744 \uBCF5\uAD6C\uD558\uB294 \uC911\uC785\uB2C8\uB2E4."}),Yl.addEventListener("webglcontextrestored",()=>{b.reset(),j(),ae=N+1,z=!1,le(),Zl.textContent=""});function be(se){if(z||document.hidden)return;let ce=Date.now(),Ce=!L||Math.abs(ce-m)>1500,Ge=L?Math.min(.1,(se-L)/1e3):0;L=se,m=ce,g(ce);let Ue=pe??ce%24e5/1e3;if(h.advance(Ge),h.moved&&te<1&&(te=Math.min(1,te+Ge/.88)),Ae(),n.update(ce,Ue,D,Ce),w.follow(t,n.sun,Ge,se/1e3),t.updateMatrixWorld(),x.tick(t,n.sun,Ge,se,D),l(Ue,t,D),a(Ue,t,D),o(Ue),I(ce,Ce,D),b(se,D),i.render(e,t),N||(Zl.textContent="",document.body.classList.add("ready"),document.querySelector("small").textContent=ap?"\uC67C\uCABD \uD328\uB4DC\uB85C \uC774\uB3D9 \xB7 \uD654\uBA74\uC744 \uBC00\uC5B4 \uB458\uB7EC\uBCF4\uAE30":"W A S D \uB610\uB294 \uBC29\uD5A5\uD0A4\uB85C \uAC77\uAE30\u3000\xB7\u3000\uB4DC\uB798\uADF8\uB85C \uB458\uB7EC\uBCF4\uAE30"),N===1)i.initTexture(a.deck.material.map),i.compileAsync(a.deck,t,e);else if(N>1&&!J){let We=c.next();J=We.done,J&&(i.shadowMap.needsUpdate=!0,ae=N+1,V=[...We.value,a.canopy,a.bark])}else N===ae?i.compileAsync(e,t):J&&N>ae&&N<=ae+V.length&&i.initTexture(V[N-ae-1]);N++,N>15&&Ge>0&&C.measure(Ge*1e3)&&(D=C.scale,j())}navigator.webdriver&&(window.__homi={p:f,nav:s,view:w,square:x,renderer:i,scene:e,camera:t,walker:h,sun:n.sun,get wallTime(){return m},get frames(){return N},get complete(){return J},get quality(){return D},review(se,ce){de=se,pe=ce,Ae()}}),i.setAnimationLoop(be)}try{N_()}catch(i){console.error(i),Zl.textContent="3D \uC7A5\uBA74\uC744 \uC5F4\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. WebGL 2\uC640 \uD558\uB4DC\uC6E8\uC5B4 \uAC00\uC18D\uC774 \uCF1C\uC9C4 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694."}
