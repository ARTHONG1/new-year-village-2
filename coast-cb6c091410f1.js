/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var jf=0,Uu=1,Qf=2;var Bi=1,$f=2,Rr=3,ts=0,en=1,Yt=2,Ds=0,Ir=1,Us=2,Nu=3,Fu=4,ed=5;var Ns=100,td=101,nd=102,id=103,sd=104,rd=200,od=201,ad=202,ld=203,Ou=204,Bu=205,cd=206,ud=207,hd=208,fd=209,dd=210,pd=211,md=212,gd=213,xd=214,nl=0,il=1,sl=2,dr=3,rl=4,ol=5,al=6,ll=7,Ul=0,vd=1,yd=2,Xn=0,zu=1,ku=2,Vu=3,qo=4,Gu=5,Hu=6,Wu=7,_u="attached",_d="detached",Xu=300,zi=301,ns=302,Fs=303,Yo=304,qt=1e3,di=1001,cl=1002,Ft=1003,Nl=1004;var qu=1005;var ht=1006,Md=1007;var Ut=1008;var jt=1009,Yu=1010,Zu=1011,Pr=1012,Fl=1013,Un=1014,on=1015,dn=1016,Ol=1017,Bl=1018,Os=1020,Ju=35902,Ku=35899,ju=1021,Qu=1022,Sn=1023,pi=1026,yi=1027,ki=1028,zl=1029,is=1030,kl=1031;var Vl=1033,Zo=33776,Jo=33777,Ko=33778,jo=33779,Gl=35840,Hl=35841,Wl=35842,Xl=35843,ql=36196,Yl=37492,Zl=37496,Jl=37488,Kl=37489,Qo=37490,jl=37491,Ql=37808,$l=37809,ec=37810,tc=37811,nc=37812,ic=37813,sc=37814,rc=37815,oc=37816,ac=37817,lc=37818,cc=37819,uc=37820,hc=37821,fc=36492,dc=36494,pc=36495,mc=36283,gc=36284,$o=36285,xc=36286;var po=2300,ul=2301,el=2302,Mu=2303,bu=2400,Su=2401,wu=2402;var bd=3200;var ea=0,Sd=1,Nn="",kt="srgb",mo="srgb-linear",go="linear",Mt="srgb";var tl=7680;var wd=519,Td=512,Ad=513,Ed=514,$u=515,Cd=516,Rd=517,eh=518,th=519,nh=35044,ai=35048;var ih="300 es",kn=2e3,pr=2001;function Wm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Xm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xm.Float16Array=Float16Array);function qm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Id(){let i=xo("canvas");return i.style.display="block",i}var of={},mr=null;function vo(...i){let e="THREE."+i.shift();mr?mr("log",e,...i):console.log(e,...i)}function Pd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=Pd(i);let e="THREE."+i.shift();if(mr)mr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=Pd(i);let e="THREE."+i.shift();if(mr)mr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Vn(...i){let e=i.join(" ");e in of||(of[e]=!0,je(...i))}function Ld(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Dd={[nl]:nl,[sl]:al,[rl]:rl,[dr]:ol,[il]:il,[al]:sl,[ll]:ll,[ol]:dr},mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],af=1234567,co=Math.PI/180,gr=180/Math.PI;function _i(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function sh(i,e){return(i%e+e)%e}function Ym(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Zm(i,e,t){return i!==e?(t-i)/(e-i):0}function uo(i,e,t){return(1-t)*i+t*e}function Jm(i,e,t,n){return uo(i,e,1-Math.exp(-t*n))}function Km(i,e=1){return e-Math.abs(sh(i,e*2)-e)}function jm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Qm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function $m(i,e){return i+Math.floor(Math.random()*(e-i+1))}function e0(i,e){return i+Math.random()*(e-i)}function t0(i){return i*(.5-Math.random())}function n0(i){i!==void 0&&(af=i);let e=af+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function i0(i){return i*co}function s0(i){return i*gr}function r0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function o0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ta(i){return Math.pow(2,Math.floor(Math.log2(i)))}function a0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*f,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*u,a*c);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function oh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var bt={DEG2RAD:co,RAD2DEG:gr,generateUUID:_i,clamp:st,euclideanModulo:sh,mapLinear:Ym,inverseLerp:Zm,lerp:uo,damp:Jm,pingpong:Km,smoothstep:jm,smootherstep:Qm,randInt:$m,randFloat:e0,randFloatSpread:t0,seededRandom:n0,degToRad:i0,radToDeg:s0,isPowerOfTwo:r0,ceilPowerOfTwo:o0,floorPowerOfTwo:ta,setQuaternionFromProperEuler:a0,normalize:oh,denormalize:rh},fh=class fh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fh.prototype.isVector2=!0;var Re=fh,Mn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(f!==_||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*_;m<0&&(h=-h,d=-d,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,a=Math.sin(a*v)/M,l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+_*a}else{l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+_*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-a*d,e[t+2]=c*p+u*d+a*h-l*f,e[t+3]=u*p-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dh=class dh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qc.copy(this).projectOnVector(e),this.sub(qc)}reflect(e){return this.sub(qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dh.prototype.isVector3=!0;var H=dh,qc=new H,lf=new Mn,ph=class ph{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],M=s[4],y=s[7],w=s[2],S=s[5],x=s[8];return r[0]=o*_+a*v+l*w,r[3]=o*m+a*M+l*S,r[6]=o*g+a*y+l*x,r[1]=c*_+u*v+f*w,r[4]=c*m+u*M+f*S,r[7]=c*g+u*y+f*x,r[2]=h*_+d*v+p*w,r[5]=h*m+d*M+p*S,r[8]=h*g+d*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=f*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yc.makeScale(e,t)),this}rotate(e){return Vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yc.makeRotation(-e)),this}translate(e,t){return Vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ph.prototype.isMatrix3=!0;var nt=ph,Yc=new nt,cf=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function l0(){let i={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mo]:{primaries:e,whitePoint:n,transfer:go,toXYZ:cf,fromXYZ:uf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:cf,fromXYZ:uf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var ct=l0();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ys===void 0&&(Ys=xo("canvas")),Ys.width=e.width,Ys.height=e.height;let s=Ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},c0=0,xr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=_i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zc(s[o].image)):r.push(Zc(s[o]))}else r=Zc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var u0=0,Jc=new H,fn=class i extends mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=di,s=di,r=ht,o=Ut,a=Sn,l=jt,c=i.DEFAULT_ANISOTROPY,u=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=_i(),this.name="",this.source=new xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qt:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qt:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Xu;fn.DEFAULT_ANISOTROPY=1;var mh=class mh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(d+1)/2,w=(g+1)/2,S=(u+h)/4,x=(f+_)/4,b=(p+m)/4;return M>y&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=x/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-_)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mh.prototype.isVector4=!0;var gt=mh,fl=class extends mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends fl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yo=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ji=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Dl=class Dl{constructor(e,t,n,s,r,o,a,l,c,u,f,h,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,_,m)}set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Zs.setFromMatrixColumn(e,0).length(),r=1/Zs.setFromMatrixColumn(e,1).length(),o=1/Zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,_=c*f;t[0]=h+_*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,_=c*f;t[0]=h-_*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,_=a*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+_,t[1]=l*f,t[5]=_*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=_-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-_*f}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+_,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(h0,e,f0)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Xi.crossVectors(n,En),Xi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Xi.crossVectors(n,En)),Xi.normalize(),ba.crossVectors(En,Xi),s[0]=Xi.x,s[4]=ba.x,s[8]=En.x,s[1]=Xi.y,s[5]=ba.y,s[9]=En.y,s[2]=Xi.z,s[6]=ba.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],M=n[7],y=n[11],w=n[15],S=s[0],x=s[4],b=s[8],I=s[12],R=s[1],F=s[5],O=s[9],U=s[13],k=s[2],j=s[6],se=s[10],X=s[14],ie=s[3],Q=s[7],ne=s[11],le=s[15];return r[0]=o*S+a*R+l*k+c*ie,r[4]=o*x+a*F+l*j+c*Q,r[8]=o*b+a*O+l*se+c*ne,r[12]=o*I+a*U+l*X+c*le,r[1]=u*S+f*R+h*k+d*ie,r[5]=u*x+f*F+h*j+d*Q,r[9]=u*b+f*O+h*se+d*ne,r[13]=u*I+f*U+h*X+d*le,r[2]=p*S+_*R+m*k+g*ie,r[6]=p*x+_*F+m*j+g*Q,r[10]=p*b+_*O+m*se+g*ne,r[14]=p*I+_*U+m*X+g*le,r[3]=v*S+M*R+y*k+w*ie,r[7]=v*x+M*F+y*j+w*Q,r[11]=v*b+M*O+y*se+w*ne,r[15]=v*I+M*U+y*X+w*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],_=e[7],m=e[11],g=e[15],v=l*d-c*h,M=a*d-c*f,y=a*h-l*f,w=o*d-c*u,S=o*h-l*u,x=o*f-a*u;return t*(_*v-m*M+g*y)-n*(p*v-m*w+g*S)+s*(p*M-_*w+g*x)-r*(p*y-_*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],_=e[13],m=e[14],g=e[15],v=t*a-n*o,M=t*l-s*o,y=t*c-r*o,w=n*l-s*a,S=n*c-r*a,x=s*c-r*l,b=u*_-f*p,I=u*m-h*p,R=u*g-d*p,F=f*m-h*_,O=f*g-d*_,U=h*g-d*m,k=v*U-M*O+y*F+w*R-S*I+x*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/k;return e[0]=(a*U-l*O+c*F)*j,e[1]=(s*O-n*U-r*F)*j,e[2]=(_*x-m*S+g*w)*j,e[3]=(h*S-f*x-d*w)*j,e[4]=(l*R-o*U-c*I)*j,e[5]=(t*U-s*R+r*I)*j,e[6]=(m*y-p*x-g*M)*j,e[7]=(u*x-h*y+d*M)*j,e[8]=(o*O-a*R+c*b)*j,e[9]=(n*R-t*O-r*b)*j,e[10]=(p*S-_*y+g*v)*j,e[11]=(f*y-u*S-d*v)*j,e[12]=(a*I-o*F-l*b)*j,e[13]=(t*F-n*I+s*b)*j,e[14]=(_*M-p*w-m*v)*j,e[15]=(u*w-f*M+h*v)*j,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,p=r*f,_=o*u,m=o*f,g=a*f,v=l*c,M=l*u,y=l*f,w=n.x,S=n.y,x=n.z;return s[0]=(1-(_+g))*w,s[1]=(d+y)*w,s[2]=(p-M)*w,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(h+g))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(p+M)*x,s[9]=(m-v)*x,s[10]=(1-(h+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Zs.set(s[0],s[1],s[2]).length(),a=Zs.set(s[4],s[5],s[6]).length(),l=Zs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),$n.copy(this);let c=1/o,u=1/a,f=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,t.setFromRotationMatrix($n),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=kn,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===kn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===pr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=kn,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===kn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===pr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Dl.prototype.isMatrix4=!0;var Qe=Dl,Zs=new H,$n=new Qe,h0=new H(0,0,0),f0=new H(1,1,1),Xi=new H,ba=new H,En=new H,hf=new Qe,ff=new Mn,Gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ff.setFromEuler(this),this.setFromQuaternion(ff,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},d0=0,df=new H,Js=new Mn,Ci=new Qe,Sa=new H,jr=new H,p0=new H,m0=new Mn,pf=new H(1,0,0),mf=new H(0,1,0),gf=new H(0,0,1),xf={type:"added"},g0={type:"removed"},Ks={type:"childadded",child:null},Kc={type:"childremoved",child:null},jc=!0,Qc=!0,Et=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Gn,n=new Mn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new nt}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=jc,this.matrixWorldAutoUpdate=Qc,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(pf,e)}rotateY(e){return this.rotateOnAxis(mf,e)}rotateZ(e){return this.rotateOnAxis(gf,e)}translateOnAxis(e,t){return df.copy(e).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pf,e)}translateY(e){return this.translateOnAxis(mf,e)}translateZ(e){return this.translateOnAxis(gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sa.copy(e):Sa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(jr,Sa,this.up):Ci.lookAt(Sa,jr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(Ci),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xf),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(g0),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xf),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,e,p0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,m0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qc=e}};Et.DEFAULT_UP=new H(0,1,0);var _n=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},x0={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(x0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},xs={h:0,s:0,l:0};function $c(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=sh(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=$c(o,r,e+1/3),this.g=$c(o,r,e),this.b=$c(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=Ud[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return ct.workingToColorSpace(rn.copy(this),e),Math.round(st(rn.r*255,0,255))*65536+Math.round(st(rn.g*255,0,255))*256+Math.round(st(rn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=kt){ct.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(xs),ei.s===0&&(ei.h=xs.h),xs.s===0&&(xs.h=ei.h);let n=uo(ei.h,xs.h,t),s=uo(ei.s,xs.s,t),r=uo(ei.l,xs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Fe;Fe.NAMES=Ud;var _o=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ii=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ti=new H,Ri=new H,eu=new H,Ii=new H,js=new H,Qs=new H,vf=new H,tu=new H,nu=new H,iu=new H,su=new gt,ru=new gt,ou=new gt,_r=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ti.subVectors(s,t),Ri.subVectors(n,t),eu.subVectors(e,t);let o=ti.dot(ti),a=ti.dot(Ri),l=ti.dot(eu),c=Ri.dot(Ri),u=Ri.dot(eu),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return su.setScalar(0),ru.setScalar(0),ou.setScalar(0),su.fromBufferAttribute(e,t),ru.fromBufferAttribute(e,n),ou.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(su,r.x),o.addScaledVector(ru,r.y),o.addScaledVector(ou,r.z),o}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),Ri.subVectors(e,t),ti.cross(Ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ti.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;js.subVectors(s,n),Qs.subVectors(r,n),tu.subVectors(e,n);let l=js.dot(tu),c=Qs.dot(tu);if(l<=0&&c<=0)return t.copy(n);nu.subVectors(e,s);let u=js.dot(nu),f=Qs.dot(nu);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(js,o);iu.subVectors(e,r);let d=js.dot(iu),p=Qs.dot(iu);if(p>=0&&d<=p)return t.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Qs,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return vf.subVectors(r,s),a=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(vf,a);let g=1/(m+_+h);return o=_*g,a=h*g,t.copy(n).addScaledVector(js,o).addScaledVector(Qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},In=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Qr),Ta.subVectors(this.max,Qr),$s.subVectors(e.a,Qr),er.subVectors(e.b,Qr),tr.subVectors(e.c,Qr),!au(v0,$s,er,tr,Ta)))return!1;qi.subVectors(er,$s),Yi.subVectors(tr,er),vs.subVectors($s,tr);let t=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-vs.z,vs.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,vs.z,0,-vs.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-vs.y,vs.x,0];return au(t,$s,er,tr,Ta)?(Aa.crossVectors(qi,Yi),t=[Aa.x,Aa.y,Aa.z],au(t,$s,er,tr,Ta)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new H,new H,new H,new H,new H,new H,new H,new H],ni=new H,wa=new In,$s=new H,er=new H,tr=new H,qi=new H,Yi=new H,vs=new H,Qr=new H,Ta=new H,Aa=new H,ys=new H,v0=[1,0,0,0,1,0,0,0,1];function au(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ys.fromArray(i,r);let a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),l=e.dot(ys),c=t.dot(ys),u=n.dot(ys);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var zt=new H,Ea=new Re,y0=0,At=class extends mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nh,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=e!==void 0?vc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):oh(e,this.array)}};var si=class extends At{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var Mo=class extends At{constructor(e,t,n){super(new Int16Array(e),t,n)}},gi=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Mr=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},_0=new In,$r=new H,lu=new H,Gt=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);let t=$r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($r,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(lu)),this.expandByPoint($r.copy(e.center).sub(lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},M0=0,zn=new Qe,cu=new Et,nr=new H,Cn=new In,eo=new In,hi=new H,Ca=new H,Ra=new H,ut=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wm(e)?Mr:gi)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return cu.lookAt(e),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ca.addVectors(this.boundingBox.min,Cn.min),Ra.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Ca),this.boundingBox.expandByPoint(Ra)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ca.addVectors(Cn.min,eo.min),Ra.addVectors(Cn.max,eo.max),Cn.expandByPoint(Ca),Cn.expandByPoint(Ra)):(Cn.expandByPoint(eo.min),Cn.expandByPoint(eo.max))}Cn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)hi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(hi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)hi.fromBufferAttribute(a,c),l&&(nr.fromBufferAttribute(e,c),hi.add(nr)),s=Math.max(s,n.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new H,l[I]=new H;let u=new H,f=new H,h=new H,d=new Re,p=new Re,_=new Re,m=new H,g=new H;function v(I,R,F){c[I]=c[R]=c[F]=1,u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,R),h.fromBufferAttribute(n,F),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,F),f.sub(u),h.sub(u),p.sub(d),_.sub(d);let O=1/(p.x*_.y-_.x*p.y);isFinite(O)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(O),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(O),a[I].add(m),a[R].add(m),a[F].add(m),l[I].add(g),l[R].add(g),l[F].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,R=M.length;I<R;++I){let F=M[I],O=F.start,U=F.count;for(let k=O,j=Math.min(e.count,O+U);k<j;k+=3)v(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let y=new H,w=new H,S=new H,x=new H;function b(I){S.fromBufferAttribute(s,I),x.copy(S);let R=a[I];y.copy(R),y.sub(S.multiplyScalar(S.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),w.crossVectors(x,R);let O=w.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,O)}for(let I=0,R=n.count;I<R;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,u=new H,f=new H;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hi.fromBufferAttribute(e,t),hi.normalize(),e.setXYZ(t,hi.x,hi.y,hi.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new At(h,u,f)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},bo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nh,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=_i()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var hn=new H,br=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?vc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){vo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){vo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):oh(e,this.data.array)}},uu=new H,b0=new H,S0=new nt,Rn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=uu.subVectors(n,t).cross(b0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(uu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||S0.getNormalMatrix(e),s=this.coplanarPoint(uu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},w0=0,xi=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=Ir,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ou,this.blendDst=Bu,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tl,this.stencilZFail=tl,this.stencilZPass=tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Sr=class extends xi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ir,to=new H,sr=new H,rr=new H,or=new Re,no=new Re,Nd=new Qe,Ia=new H,io=new H,Pa=new H,_f=new Re,hu=new Re,Mf=new Re,So=class extends Et{constructor(e=new Sr){if(super(),this.isSprite=!0,this.type="Sprite",ir===void 0){ir=new ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bo(t,5);ir.setIndex([0,1,2,0,2,3]),ir.setAttribute("position",new br(n,3,0,!1)),ir.setAttribute("uv",new br(n,2,3,!1))}this.geometry=ir,this.material=e,this.center=new Re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&$e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sr.setFromMatrixScale(this.matrixWorld),Nd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),rr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-rr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;La(Ia.set(-.5,-.5,0),rr,o,sr,s,r),La(io.set(.5,-.5,0),rr,o,sr,s,r),La(Pa.set(.5,.5,0),rr,o,sr,s,r),_f.set(0,0),hu.set(1,0),Mf.set(1,1);let a=e.ray.intersectTriangle(Ia,io,Pa,!1,to);if(a===null&&(La(io.set(-.5,.5,0),rr,o,sr,s,r),hu.set(0,1),a=e.ray.intersectTriangle(Ia,Pa,io,!1,to),a===null))return;let l=e.ray.origin.distanceTo(to);l<e.near||l>e.far||t.push({distance:l,point:to.clone(),uv:_r.getInterpolation(to,Ia,io,Pa,_f,hu,Mf,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function La(i,e,t,n,s,r){or.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(no.x=r*or.x-s*or.y,no.y=s*or.x+r*or.y):no.copy(or),i.copy(e),i.x+=no.x,i.y+=no.y,i.applyMatrix4(Nd)}var Li=new H,fu=new H,Da=new H,Ua=new H,wr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fu.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),Ua.copy(this.origin).sub(fu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Da),a=Ua.dot(this.direction),l=-Ua.dot(Da),c=Ua.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let _=1/u;f*=_,h*=_,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(fu).addScaledVector(Da,h),d}intersectSphere(e,t){if(e.radius<0)return null;Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=n.x-o.x,v=n.y-o.y,M=n.z-o.z,y=Math.abs(l),w=Math.abs(c),S=Math.abs(u),x,b,I,R,F,O,U,k,j,se,X,ie;if(y>=w&&y>=S?(I=l,O=f,j=p,ie=g,l>=0?(x=c,b=u,R=h,F=d,U=_,k=m,se=v,X=M):(x=u,b=c,R=d,F=h,U=m,k=_,se=M,X=v)):w>=S?(I=c,O=h,j=_,ie=v,c>=0?(x=u,b=l,R=d,F=f,U=m,k=p,se=M,X=g):(x=l,b=u,R=f,F=d,U=p,k=m,se=g,X=M)):(I=u,O=d,j=m,ie=M,u>=0?(x=l,b=c,R=f,F=h,U=p,k=_,se=g,X=v):(x=c,b=l,R=h,F=f,U=_,k=p,se=v,X=g)),I===0)return null;let Q=x/I,ne=b/I,le=1/I,fe=R-Q*O,Te=F-ne*O,K=U-Q*j,ye=k-ne*j,Ee=se-Q*ie,me=X-ne*ie,_e=Ee*ye-me*K,Ae=fe*me-Te*Ee,Pe=K*Te-ye*fe;if(s){if(_e<0||Ae<0||Pe<0)return null}else if((_e<0||Ae<0||Pe<0)&&(_e>0||Ae>0||Pe>0))return null;let Ne=_e+Ae+Pe;if(Ne===0)return null;let Ze=le*(_e*O+Ae*j+Pe*ie);return(Ne>0?Ze<0:Ze>0)?null:this.at(Ze/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bf=new Qe,_s=new wr,Na=new Gt,Sf=new H,Fa=new H,Oa=new H,Ba=new H,wf=new H,Tf=new H,Af=new H,za=new Re,ka=new Re,Va=new Re,du=new gt,Ga=new gt,Ef=new H,Ha=new H,yt=class extends Et{constructor(e=new ut,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Ga.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(du.fromBufferAttribute(o[c],t),a?Ga.addScaledVector(du,f):Ga.addScaledVector(du.sub(n),f))}n.add(Ga)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(r),_s.copy(e.ray).recast(e.near),!(Na.containsPoint(_s.origin)===!1&&(_s.intersectSphere(Na,Sf)===null||_s.origin.distanceToSquared(Sf)>(e.far-e.near)**2))&&(bf.copy(r).invert(),_s.copy(e.ray).applyMatrix4(bf),!(n.boundingBox!==null&&_s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,w=M;y<w;y+=3){let S=a.getX(y),x=a.getX(y+1),b=a.getX(y+2);s=Wa(this,g,e,n,c,u,f,S,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=Wa(this,o,e,n,c,u,f,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,w=M;y<w;y+=3){let S=y,x=y+1,b=y+2;s=Wa(this,g,e,n,c,u,f,S,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=m,M=m+1,y=m+2;s=Wa(this,o,e,n,c,u,f,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function T0(i,e,t,n,s,r,o,a){let l;if(e.side===en?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ts,a),l===null)return null;Ha.copy(a),Ha.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ha);return c<t.near||c>t.far?null:{distance:c,point:Ha.clone(),object:i}}function Wa(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Fa),i.getVertexAttribute("position",l,Oa),i.getVertexAttribute("position",c,Ba);let u=T0(i,e,t,n,Fa,Oa,Ba,Ef);if(u){let f=new H;_r.getBarycoord(Ef,Fa,Oa,Ba,f),s&&(i.getVertexAttribute("uv",a,za),i.getVertexAttribute("uv",l,ka),i.getVertexAttribute("uv",c,Va),u.uv=new Re().addScaledVector(za,f.x).addScaledVector(ka,f.y).addScaledVector(Va,f.z)),r&&(i.getVertexAttribute("uv1",a,za),i.getVertexAttribute("uv1",l,ka),i.getVertexAttribute("uv1",c,Va),u.uv1=new Re().addScaledVector(za,f.x).addScaledVector(ka,f.y).addScaledVector(Va,f.z)),o&&(i.getVertexAttribute("normal",a,wf),i.getVertexAttribute("normal",l,Tf),i.getVertexAttribute("normal",c,Af),u.normal=new H().addScaledVector(wf,f.x).addScaledVector(Tf,f.y).addScaledVector(Af,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new H,materialIndex:0};_r.getNormal(Fa,Oa,Ba,h.normal),u.face=h,u.barycoord=f}return u}var so=new gt,Cf=new gt,Rf=new gt,If=new gt,ro=new gt,Xa=new H,pu=new Gt,Pf=new Qe,mu=new wr,bs=class extends yt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_u,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xa),this.boundingBox.expandByPoint(Xa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xa),this.boundingSphere.expandByPoint(Xa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pu.copy(this.boundingSphere),pu.applyMatrix4(s),e.ray.intersectsSphere(pu)!==!1&&(Pf.copy(s).invert(),mu.copy(e.ray).applyMatrix4(Pf),!(this.boundingBox!==null&&mu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,mu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ro.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ro),n.x=ro.x,n.y=ro.y,n.z=ro.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_u?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_d?this.bindMatrixInverse.copy(this.bindMatrix).invert():je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Cf.fromBufferAttribute(s.attributes.skinIndex,e),Rf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(so.copy(t),t.set(0,0,0,0)):(so.set(t.x,t.y,t.z,1),t.set(0,0,0)),so.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Rf.getComponent(r);if(o!==0){let a=Cf.getComponent(r);If.copy(so).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(If,o)}}return t.isVector4&&(t.w=so.w),t.applyMatrix4(this.bindMatrixInverse)}},Ki=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ot=class extends fn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ft,u=Ft,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Lf=new Qe,A0=new Qe,Ni=class i{constructor(e=[],t=[]){this.uuid=_i(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:A0;Lf.multiplyMatrices(a,t[r]),Lf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ot(t,e,e,Sn,on);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(je("Skeleton: No bone found with UUID:",r),o=new Ki),this.bones.push(o),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Fi=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ar=new Qe,Df=new Qe,qa=[],Uf=new In,E0=new Qe,oo=new yt,ao=new Gt,Ht=class extends yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,E0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),Uf.copy(e.boundingBox).applyMatrix4(ar),this.boundingBox.union(Uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),ao.copy(e.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(n),e.ray.intersectsSphere(ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),Df.multiplyMatrices(n,ar),oo.matrixWorld=Df,oo.raycast(e,qa);for(let o=0,a=qa.length;o<a;o++){let l=qa[o];l.instanceId=r,l.object=this,t.push(l)}qa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ot(new Float32Array(s*this.count),s,this.count,ki,on));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ms=new Gt,C0=new Re(.5,.5),Ya=new H,Hn=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,r=new Rn,o=new Rn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],M=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,d-u,g-p,w-v).normalize(),s[1].setComponents(c+o,d+u,g+p,w+v).normalize(),s[2].setComponents(c+a,d+f,g+_,w+M).normalize(),s[3].setComponents(c-a,d-f,g-_,w-M).normalize(),n)s[4].setComponents(l,h,m,y).normalize(),s[5].setComponents(c-l,d-h,g-m,w-y).normalize();else if(s[4].setComponents(c-l,d-h,g-m,w-y).normalize(),t===kn)s[5].setComponents(c+l,d+h,g+m,w+y).normalize();else if(t===pr)s[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);let t=C0.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ya.x=s.normal.x>0?e.max.x:e.min.x,Ya.y=s.normal.y>0?e.max.y:e.min.y,Ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nf=new Qe,dl=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Nf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hn),n[s].setFromProjectionMatrix(Nf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var wo=class extends fn{constructor(e=[],t=zi,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ri=class extends fn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oi=class extends fn{constructor(e,t,n=Un,s,r,o,a=Ft,l=Ft,c,u=pi,f=1){if(u!==pi&&u!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},To=class extends oi{constructor(e,t=Un,n=zi,s,r,o=Ft,a=Ft,l,c=pi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ao=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wn=class i extends ut{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(f,2));function p(_,m,g,v,M,y,w,S,x,b,I){let R=y/x,F=w/b,O=y/2,U=w/2,k=S/2,j=x+1,se=b+1,X=0,ie=0,Q=new H;for(let ne=0;ne<se;ne++){let le=ne*F-U;for(let fe=0;fe<j;fe++){let Te=fe*R-O;Q[_]=Te*v,Q[m]=le*M,Q[g]=k,c.push(Q.x,Q.y,Q.z),Q[_]=0,Q[m]=0,Q[g]=S>0?1:-1,u.push(Q.x,Q.y,Q.z),f.push(fe/x),f.push(1-ne/b),X+=1}}for(let ne=0;ne<b;ne++)for(let le=0;le<x;le++){let fe=h+le+j*ne,Te=h+le+j*(ne+1),K=h+(le+1)+j*(ne+1),ye=h+(le+1)+j*ne;l.push(fe,Te,ye),l.push(Te,K,ye),ie+=6}a.addGroup(d,ie,I),d+=ie,h+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Eo=class i extends ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new H,u=new Re;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Oi=class i extends ut{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,_=[],m=n/2,g=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ve(f,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(d,2));function v(){let y=new H,w=new H,S=0,x=(t-e)/n;for(let b=0;b<=r;b++){let I=[],R=b/r,F=R*(t-e)+e;for(let O=0;O<=s;O++){let U=O/s,k=U*l+a,j=Math.sin(k),se=Math.cos(k);w.x=F*j,w.y=-R*n+m,w.z=F*se,f.push(w.x,w.y,w.z),y.set(j,x,se).normalize(),h.push(y.x,y.y,y.z),d.push(U,1-R),I.push(p++)}_.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let R=_[I][b],F=_[I+1][b],O=_[I+1][b+1],U=_[I][b+1];(e>0||I!==0)&&(u.push(R,F,U),S+=3),(t>0||I!==r-1)&&(u.push(F,O,U),S+=3)}c.addGroup(g,S,0),g+=S}function M(y){let w=p,S=new Re,x=new H,b=0,I=y===!0?e:t,R=y===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*R,0),h.push(0,R,0),d.push(.5,.5),p++;let F=p;for(let O=0;O<=s;O++){let k=O/s*l+a,j=Math.cos(k),se=Math.sin(k);x.x=I*se,x.y=m*R,x.z=I*j,f.push(x.x,x.y,x.z),h.push(0,R,0),S.x=j*.5+.5,S.y=se*.5*R+.5,d.push(S.x,S.y),p++}for(let O=0;O<s;O++){let U=w+O,k=F+O;y===!0?u.push(k,k+1,U):u.push(k+1,k,U),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pl=class i extends ut{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(r.slice(),3)),this.setAttribute("uv",new Ve(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new H,y=new H,w=new H;for(let S=0;S<t.length;S+=3)d(t[S+0],M),d(t[S+1],y),d(t[S+2],w),l(M,y,w,v)}function l(v,M,y,w){let S=w+1,x=[];for(let b=0;b<=S;b++){x[b]=[];let I=v.clone().lerp(y,b/S),R=M.clone().lerp(y,b/S),F=S-b;for(let O=0;O<=F;O++)O===0&&b===S?x[b][O]=I:x[b][O]=I.clone().lerp(R,O/F)}for(let b=0;b<S;b++)for(let I=0;I<2*(S-b)-1;I++){let R=Math.floor(I/2);I%2===0?(h(x[b][R+1]),h(x[b+1][R]),h(x[b][R])):(h(x[b][R+1]),h(x[b+1][R+1]),h(x[b+1][R]))}}function c(v){let M=new H;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let v=new H;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=m(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;o.push(y,1-w)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let M=o[v+0],y=o[v+2],w=o[v+4],S=Math.max(M,y,w),x=Math.min(M,y,w);S>.9&&x<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function d(v,M){let y=v*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function p(){let v=new H,M=new H,y=new H,w=new H,S=new Re,x=new Re,b=new Re;for(let I=0,R=0;I<r.length;I+=9,R+=6){v.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),S.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),w.copy(v).add(M).add(y).divideScalar(3);let F=m(w);_(S,R+0,v,F),_(x,R+2,M,F),_(b,R+4,y,F)}}function _(v,M,y,w){w<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Re:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new Qe;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(st(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(st(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Tr=class extends Pn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ml=class extends Tr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ah(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ff=new H,Of=new H,gu=new ah,xu=new ah,vu=new ah,vi=class extends Pn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Of.subVectors(s[0],s[1]).add(s[0]),c=Of);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ff.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ff),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),gu.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,_,m),xu.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,_,m),vu.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(gu.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),xu.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),vu.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(gu.calc(l),xu.calc(l),vu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function R0(i,e){let t=1-i;return t*t*e}function I0(i,e){return 2*(1-i)*i*e}function P0(i,e){return i*i*e}function ho(i,e,t,n){return R0(i,e)+I0(i,t)+P0(i,n)}function L0(i,e){let t=1-i;return t*t*t*e}function D0(i,e){let t=1-i;return 3*t*t*i*e}function U0(i,e){return 3*(1-i)*i*i*e}function N0(i,e){return i*i*i*e}function fo(i,e,t,n,s){return L0(i,e)+D0(i,t)+U0(i,n)+N0(i,s)}var Co=class extends Pn{constructor(e=new Re,t=new Re,n=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(e,s.x,r.x,o.x,a.x),fo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gl=class extends Pn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(e,s.x,r.x,o.x,a.x),fo(e,s.y,r.y,o.y,a.y),fo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ro=class extends Pn{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends Pn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends Pn{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ho(e,s.x,r.x,o.x),ho(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends Pn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ho(e,s.x,r.x,o.x),ho(e,s.y,r.y,o.y),ho(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ss=class extends Pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Bf(a,l.x,c.x,u.x,f.x),Bf(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},Tu=Object.freeze({__proto__:null,ArcCurve:ml,CatmullRomCurve3:vi,CubicBezierCurve:Co,CubicBezierCurve3:gl,EllipseCurve:Tr,LineCurve:Ro,LineCurve3:xl,QuadraticBezierCurve:Io,QuadraticBezierCurve3:Po,SplineCurve:Ss}),vl=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Tu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Lo=class extends vl{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ro(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Io(this.currentPoint.clone(),new Re(e,t),new Re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Co(this.currentPoint.clone(),new Re(e,t),new Re(n,s),new Re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ss(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Tr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ar=class extends Lo{constructor(e){super(e),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Lo().fromJSON(s))}return this}};function F0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Fd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=V0(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,f=l;for(let h=t;h<s;h+=t){let d=i[h],p=i[h+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Do(r,o,t,a,l,c,0),o}function Fd(i,e,t,n,s){let r;if(s===Q0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=zf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=zf(o/n|0,i[o],i[o+1],r);return r&&Er(r,r.next)&&(No(r),r=r.next),r}function ws(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Er(t,t.next)||Nt(t.prev,t,t.next)===0)){if(No(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Do(i,e,t,n,s,r,o){if(!i)return;!o&&r&&q0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?B0(i,n,s,r):O0(i)){e.push(l.i,i.i,c.i),No(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=z0(ws(i),e),Do(i,e,t,n,s,r,2)):o===2&&k0(i,e,t,n,s,r):Do(ws(i),e,t,n,s,r,1);break}}}function O0(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),f=Math.min(a,l,c),h=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&lo(s,a,r,l,o,c,p.x,p.y)&&Nt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function B0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,h=o.y,d=Math.min(a,l,c),p=Math.min(u,f,h),_=Math.max(a,l,c),m=Math.max(u,f,h),g=Au(d,p,e,t,n),v=Au(_,m,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&lo(a,u,l,f,c,h,M.x,M.y)&&Nt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&lo(a,u,l,f,c,h,y.x,y.y)&&Nt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&lo(a,u,l,f,c,h,M.x,M.y)&&Nt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&lo(a,u,l,f,c,h,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function z0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Er(n,s)&&Bd(n,t,t.next,s)&&Uo(n,s)&&Uo(s,n)&&(e.push(n.i,t.i,s.i),No(t),No(t.next),t=i=s),t=t.next}while(t!==i);return ws(t)}function k0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&J0(o,a)){let l=zd(o,a);o=ws(o,o.next),l=ws(l,l.next),Do(o,e,t,n,s,r,0),Do(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function V0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Fd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Z0(c))}s.sort(G0);for(let r=0;r<s.length;r++)t=H0(s[r],t);return t}function G0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function H0(i,e){let t=W0(i,e);if(!t)return e;let n=zd(t,i);return ws(n,n.next),ws(t,t.next)}function W0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Er(i,t))return t;do{if(Er(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Od(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Uo(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&X0(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function X0(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function q0(i,e,t,n){let s=i;do s.z===0&&(s.z=Au(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Y0(s)}function Y0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Au(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Z0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Od(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function lo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Od(i,e,t,n,s,r,o,a)}function J0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!K0(i,e)&&(Uo(i,e)&&Uo(e,i)&&j0(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||Er(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Er(i,e){return i.x===e.x&&i.y===e.y}function Bd(i,e,t,n){let s=Ja(Nt(i,e,t)),r=Ja(Nt(i,e,n)),o=Ja(Nt(t,n,i)),a=Ja(Nt(t,n,e));return!!(s!==r&&o!==a||s===0&&Za(i,t,e)||r===0&&Za(i,n,e)||o===0&&Za(t,i,n)||a===0&&Za(t,e,n))}function Za(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ja(i){return i>0?1:i<0?-1:0}function K0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Uo(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function j0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zd(i,e){let t=Eu(i.i,i.x,i.y),n=Eu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function zf(i,e,t,n){let s=Eu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function No(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Eu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Q0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Cu=class{static triangulate(e,t,n=2){return F0(e,t,n)}},fr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];kf(e),Vf(n,e);let o=e.length;t.forEach(kf);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Vf(n,t[l]);let a=Cu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function kf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ts=class i extends pl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Fo=class i extends ut{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=st(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,f=new H,h=new Re,d=new H,p=new H,_=new H,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let v=0;v<=t;v++){let M=n+v*u*s,y=Math.sin(M),w=Math.cos(M);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*y,f.y=e[S].y,f.z=e[S].x*w,o.push(f.x,f.y,f.z),h.x=v/t,h.y=S/(e.length-1),a.push(h.x,h.y);let x=l[3*S+0]*y,b=l[3*S+1],I=l[3*S+0]*w;c.push(x,b,I)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){let y=M+v*e.length,w=y,S=y+e.length,x=y+e.length+1,b=y+1;r.push(w,S,b),r.push(x,b,S)}this.setIndex(r),this.setAttribute("position",new Ve(o,3)),this.setAttribute("uv",new Ve(a,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ln=class i extends ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,d=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let v=g*h-o;for(let M=0;M<c;M++){let y=M*f-r;p.push(y,-v,0),_.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let M=v+c*g,y=v+c*(g+1),w=v+1+c*(g+1),S=v+1+c*g;d.push(M,y,S),d.push(y,w,S)}this.setIndex(d),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},As=class i extends ut{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],f=e,h=(t-e)/s,d=new H,p=new Re;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}f+=h}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let v=g+m,M=v,y=v+n+1,w=v+n+2,S=v+1;a.push(M,y,S),a.push(y,w,S)}}this.setIndex(a),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Oo=class i extends ut{constructor(e=new Ar([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(r,3)),this.setAttribute("uv",new Ve(o,2));function c(u){let f=s.length/3,h=u.extractPoints(t),d=h.shape,p=h.holes;fr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];fr.isClockWise(v)===!0&&(p[m]=v.reverse())}let _=fr.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];d=d.concat(v)}for(let m=0,g=d.length;m<g;m++){let v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=_.length;m<g;m++){let v=_[m],M=v[0]+f,y=v[1]+f,w=v[2]+f;n.push(M,y,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return $0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function $0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Es=class i extends ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new H,h=new H,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,y=o+M*a,w=e*Math.cos(y),S=Math.sqrt(e*e-w*w),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let I=b/t,R=s+I*r;f.x=-S*Math.cos(R),f.y=w,f.z=S*Math.sin(R),p.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),m.push(I+x,1-M),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let M=u[g][v+1],y=u[g][v],w=u[g+1][v],S=u[g+1][v+1];(g!==0||o>0)&&d.push(M,y,S),(g!==n-1||l<Math.PI)&&d.push(y,w,S)}this.setIndex(d),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cs=class i extends ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new H,d=new H,p=new H;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(g/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,M=(s+1)*(_-1)+m,y=(s+1)*_+m;l.push(g,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Bo=class i extends ut{constructor(e=new Po(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new Re,u=new H,f=[],h=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Ve(f,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(d,2));function _(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),v(),g()}function m(M){u=e.getPointAt(M/t,u);let y=o.normals[M],w=o.binormals[M];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,b=Math.sin(x),I=-Math.cos(x);l.x=I*y.x+b*w.x,l.y=I*y.y+b*w.y,l.z=I*y.z+b*w.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let w=(s+1)*(M-1)+(y-1),S=(s+1)*M+(y-1),x=(s+1)*M+y,b=(s+1)*(M-1)+y;p.push(w,S,b),p.push(S,x,b)}}function v(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Tu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Gf(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Gf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=Bs(i[t]);for(let s in n)e[s]=n[s]}return e}function Gf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function eg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var yc={clone:Bs,merge:an},tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tg,this.fragmentShader=ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=eg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yl=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rt=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zo=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ko=class extends xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_l=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ml=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ji=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bl=class extends ji{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bu,endingEnd:bu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Su:r=e,a=2*t-n;break;case wu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Su:o=e,l=2*n-t;break;case wu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-h*m+2*h*_-h*p,v=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,M=(-1-d)*m+(1.5+d)*_+.5*p,y=d*m-d*_;for(let w=0;w!==a;++w)r[w]=g*o[u+w]+v*o[c+w]+M*o[l+w]+y*o[f+w];return r}},Sl=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},wl=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Tl=class extends ji{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=d*h+p*2,v=f[g],M=f[g+1],y=e*h+p*2,w=u[y],S=u[y+1],x=sg(n,t,v,w,s);r[p]=kd(x,_,M,S,m)}return r}};function kd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ig(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function sg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=kd(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ig(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lr(t,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lr(e.times,Array),values:lr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ka(e.settings)&&(n.settings={inTangents:lr(e.settings.inTangents,Array),outTangents:lr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case po:t=this.InterpolantFactoryMethodDiscrete;break;case ul:t=this.InterpolantFactoryMethodLinear;break;case el:t=this.InterpolantFactoryMethodSmooth;break;case Mu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return el;case this.InterpolantFactoryMethodBezier:return Mu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ka(this.settings)&&(Hf(this.settings.inTangents,e),Hf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ka(this.settings)&&(Wf(this.settings.inTangents,e),Wf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){$e("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&qm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===el,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let _=t[f+p];if(_!==t[h+p]||_!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Wf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=ul;var Qi=class extends Dn{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=po;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Al.prototype.ValueTypeName="color";var El=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};El.prototype.ValueTypeName="number";var Cl=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Mn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vo=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}};Vo.prototype.ValueTypeName="quaternion";Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Dn{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=po;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Rl.prototype.ValueTypeName="vector";var Il=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vd=new Il,Pl=class{constructor(e){this.manager=e!==void 0?e:Vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=class extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Rs=class extends Cr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yu=new Qe,Xf=new H,qf=new H,Go=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=jt,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hn,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xf),qf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){yu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===pr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(yu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ja=new H,Qa=new Mn,fi=new H,Is=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ja,Qa,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ja,Qa,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zi=new H,Yf=new Re,Zf=new Re,Vt=class extends Is{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Yf,Zf),t.subVectors(Zf,Yf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(co*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ru=class extends Go{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}},Ho=class extends Cr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ru}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ps=class extends Is{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Iu=class extends Go{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends Cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Iu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var cr=-90,ur=1,es=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(cr,ur,e,t);s.layers=this.layers,this.add(s);let r=new Vt(cr,ur,e,t);r.layers=this.layers,this.add(r);let o=new Vt(cr,ur,e,t);o.layers=this.layers,this.add(o);let a=new Vt(cr,ur,e,t);a.layers=this.layers,this.add(a);let l=new Vt(cr,ur,e,t);l.layers=this.layers,this.add(l);let c=new Vt(cr,ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ll=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ch="\\[\\]\\.:\\/",rg=new RegExp("["+ch+"]","g"),uh="[^"+ch+"]",og="[^"+ch.replace("\\.","")+"]",ag=/((?:WC+[\/:])*)/.source.replace("WC",uh),lg=/(WCOD+)?/.source.replace("WCOD",og),cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),hg=new RegExp("^"+ag+lg+cg+ug+"$"),fg=["material","materials","bones","map"],$a=["__proto__","constructor","prototype"],Pu=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rg,"")}static parseTrackName(e){let t=hg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if($a.includes(n)||$a.includes(t.objectIndex)||$a.includes(s)||$a.includes(r)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Pu;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V_=new Float32Array(1);var _t=class i{constructor(e){this.value=e}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}};var Jf=new Qe,Wo=class{constructor(e,t,n=0,s=1/0){this.ray=new wr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jf),this}intersectObject(e,t=!0,n=[]){return Lu(e,this,n,t),n.sort(Kf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Lu(e[s],this,n,t);return n.sort(Kf),n}};function Kf(i,e){return i.distance-e.distance}function Lu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Lu(r[o],e,t,!0)}}var gh=class gh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};gh.prototype.isMatrix2=!0;var Du=gh;var Di=dg();function dg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function pg(i){Math.abs(i)>65504&&je("DataUtils.toHalfFloat(): Value out of range."),i=st(i,-65504,65504),Di.floatView[0]=i;let e=Di.uint32View[0],t=e>>23&511;return Di.baseTable[t]+((e&8388607)>>Di.shiftTable[t])}function mg(i){let e=i>>10;return Di.uint32View[0]=Di.mantissaTable[Di.offsetTable[e]+(i&1023)]+Di.exponentTable[e],Di.floatView[0]}var Xo=class{static toHalfFloat(e){return pg(e)}static fromHalfFloat(e){return mg(e)}};function hh(i,e,t,n){let s=gg(n);switch(t){case ju:return i*e;case ki:return i*e/s.components*s.byteLength;case zl:return i*e/s.components*s.byteLength;case is:return i*e*2/s.components*s.byteLength;case kl:return i*e*2/s.components*s.byteLength;case Qu:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case Vl:return i*e*4/s.components*s.byteLength;case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ko:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:case Xl:return Math.max(i,16)*Math.max(e,8)/4;case Gl:case Wl:return Math.max(i,8)*Math.max(e,8)/2;case ql:case Yl:case Jl:case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zl:case Qo:case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fc:case dc:case pc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mc:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $o:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gg(i){switch(i){case jt:case Yu:return{byteLength:1,components:1};case Pr:case Zu:case dn:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case Un:case Fl:case on:return{byteLength:4,components:1};case Ju:case Ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function cp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mg(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let _=h[d],m=h[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,_=h.length;p<_;p++){let m=h[p];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sg=`#ifdef USE_ALPHAHASH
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
#endif`,wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cg=`#ifdef USE_AOMAP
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
#endif`,Rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ig=`#ifdef USE_BATCHING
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
#endif`,Pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ng=`#ifdef USE_IRIDESCENCE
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
#endif`,Fg=`#ifdef USE_BUMPMAP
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xg=`#define PI 3.141592653589793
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
} // validated`,qg=`vec3 transformedNormal = objectNormal;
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
#endif`,Yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$g=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l1=`#ifdef USE_GRADIENTMAP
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
}`,c1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,d1=`#ifdef USE_ANISOTROPY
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
#endif`,p1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v1=`PhysicalMaterial material;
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
#endif`,y1=`uniform sampler2D dfgLUT;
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
}`,_1=`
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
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
#endif`,b1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P1=`#if defined( USE_POINTS_UV )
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
#endif`,L1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N1=`#if defined( USE_MORPHCOLORS )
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
#endif`,F1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`#ifdef USE_MORPHTARGETS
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
#endif`,B1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,W1=`#ifdef USE_NORMALMAP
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
#endif`,X1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ox=`float getShadowMask() {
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
}`,ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lx=`#ifdef USE_SKINNING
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
#endif`,cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bx=`uniform sampler2D t2D;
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform float backgroundBlurriness;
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`#include <common>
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
}`,Cx=`#if DEPTH_PACKING == 3200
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
}`,Rx=`#define DISTANCE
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
}`,Ix=`#define DISTANCE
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`uniform float scale;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#define LAMBERT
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
}`,Bx=`#define LAMBERT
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
}`,zx=`#define MATCAP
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
}`,kx=`#define MATCAP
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
}`,Vx=`#define NORMAL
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
}`,Gx=`#define NORMAL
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
}`,Hx=`#define PHONG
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
}`,Wx=`#define PHONG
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
}`,Xx=`#define STANDARD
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
}`,qx=`#define STANDARD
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
}`,Yx=`#define TOON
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
}`,Zx=`#define TOON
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
}`,Jx=`uniform float size;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,Qx=`uniform vec3 color;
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
}`,$x=`uniform float rotation;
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
}`,ev=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:bg,alphahash_pars_fragment:Sg,alphamap_fragment:wg,alphamap_pars_fragment:Tg,alphatest_fragment:Ag,alphatest_pars_fragment:Eg,aomap_fragment:Cg,aomap_pars_fragment:Rg,batching_pars_vertex:Ig,batching_vertex:Pg,begin_vertex:Lg,beginnormal_vertex:Dg,bsdfs:Ug,iridescence_fragment:Ng,bumpmap_pars_fragment:Fg,clipping_planes_fragment:Og,clipping_planes_pars_fragment:Bg,clipping_planes_pars_vertex:zg,clipping_planes_vertex:kg,color_fragment:Vg,color_pars_fragment:Gg,color_pars_vertex:Hg,color_vertex:Wg,common:Xg,defaultnormal_vertex:qg,displacementmap_pars_vertex:Yg,displacementmap_vertex:Zg,emissivemap_fragment:Jg,emissivemap_pars_fragment:Kg,colorspace_fragment:jg,colorspace_pars_fragment:Qg,envmap_fragment:$g,envmap_common_pars_fragment:e1,envmap_pars_fragment:t1,envmap_pars_vertex:n1,envmap_physical_pars_fragment:d1,envmap_vertex:i1,fog_vertex:s1,fog_pars_vertex:r1,fog_fragment:o1,fog_pars_fragment:a1,gradientmap_pars_fragment:l1,lightmap_pars_fragment:c1,lights_lambert_fragment:u1,lights_lambert_pars_fragment:h1,lights_pars_begin:f1,lights_toon_fragment:p1,lights_toon_pars_fragment:m1,lights_phong_fragment:g1,lights_phong_pars_fragment:x1,lights_physical_fragment:v1,lights_physical_pars_fragment:y1,lights_fragment_begin:_1,lights_fragment_maps:M1,lights_fragment_end:b1,lightprobes_pars_fragment:S1,logdepthbuf_fragment:w1,logdepthbuf_pars_fragment:T1,logdepthbuf_pars_vertex:A1,logdepthbuf_vertex:E1,map_fragment:C1,map_pars_fragment:R1,map_particle_fragment:I1,map_particle_pars_fragment:P1,metalnessmap_fragment:L1,metalnessmap_pars_fragment:D1,morphinstance_vertex:U1,morphcolor_vertex:N1,morphnormal_vertex:F1,morphtarget_pars_vertex:O1,morphtarget_vertex:B1,normal_fragment_begin:z1,normal_fragment_maps:k1,normal_pars_fragment:V1,normal_pars_vertex:G1,normal_vertex:H1,normalmap_pars_fragment:W1,clearcoat_normal_fragment_begin:X1,clearcoat_normal_fragment_maps:q1,clearcoat_pars_fragment:Y1,iridescence_pars_fragment:Z1,opaque_fragment:J1,packing:K1,premultiplied_alpha_fragment:j1,project_vertex:Q1,dithering_fragment:$1,dithering_pars_fragment:ex,roughnessmap_fragment:tx,roughnessmap_pars_fragment:nx,shadowmap_pars_fragment:ix,shadowmap_pars_vertex:sx,shadowmap_vertex:rx,shadowmask_pars_fragment:ox,skinbase_vertex:ax,skinning_pars_vertex:lx,skinning_vertex:cx,skinnormal_vertex:ux,specularmap_fragment:hx,specularmap_pars_fragment:fx,tonemapping_fragment:dx,tonemapping_pars_fragment:px,transmission_fragment:mx,transmission_pars_fragment:gx,uv_pars_fragment:xx,uv_pars_vertex:vx,uv_vertex:yx,worldpos_vertex:_x,background_vert:Mx,background_frag:bx,backgroundCube_vert:Sx,backgroundCube_frag:wx,cube_vert:Tx,cube_frag:Ax,depth_vert:Ex,depth_frag:Cx,distance_vert:Rx,distance_frag:Ix,equirect_vert:Px,equirect_frag:Lx,linedashed_vert:Dx,linedashed_frag:Ux,meshbasic_vert:Nx,meshbasic_frag:Fx,meshlambert_vert:Ox,meshlambert_frag:Bx,meshmatcap_vert:zx,meshmatcap_frag:kx,meshnormal_vert:Vx,meshnormal_frag:Gx,meshphong_vert:Hx,meshphong_frag:Wx,meshphysical_vert:Xx,meshphysical_frag:qx,meshtoon_vert:Yx,meshtoon_frag:Zx,points_vert:Jx,points_frag:Kx,shadow_vert:jx,shadow_frag:Qx,sprite_vert:$x,sprite_frag:ev},zs=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Ds});r.uniforms.tEquirect.value=t;let o=new yt(s,r),a=t.minFilter;return t.minFilter===Ut&&(t.minFilter=ht),new es(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},bc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new es(1,10,null),this._boxMesh=new yt(new Wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===zi||e.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sc(i,e,t){return new zs(i,{minFilter:Ut,generateMipmaps:e,type:dn,colorSpace:mo,depthBuffer:t})}function Ur(i,e,t){return new $t({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:en,blending:Ds,depthTest:!1,depthWrite:!1})}function Gd(i){return Ur(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hd(i){return Ur(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tv=256,Wd=256,nv=512,yh=class{constructor(e){this._cubeMapGenerator=new bc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ta(6/r),16),tv),a=Math.min(2*o,Wd),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Sc(o,!1,!1),n.texture.minFilter=ht);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=iv());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===zi||e.mapping===ns?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ta(s),Wd),nv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function iv(){return Ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Oe={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},bi={basic:{uniforms:an([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:an([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:an([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:an([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:an([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:an([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:an([Oe.points,Oe.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:an([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:an([Oe.common,Oe.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:an([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:an([Oe.sprite,Oe.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:an([Oe.common,Oe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:an([Oe.lights,Oe.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};bi.physical={uniforms:an([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var _c={r:0,b:0,g:0},sv=new Qe,up=new nt;up.set(-1,0,0,0,1,0,0,0,1);function rv(i,e,t,n,s,r){let o=new Fe(0),a=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function _(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let x=S.mapping;(x===zi||x===ns||x===Fs||x===Yo)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=e.get(S)}return S}function m(w){let S=w.background,x=d.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(w,x));let b=w.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==b){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new yh(i)),x.renderTarget=p.fromTexture(S,b,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(w){let S=!1,x=_(w);x===null?M(o,a):x&&x.isColor&&(M(x,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new yt(new Wn(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Bs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(up),c.material.toneMapped=ct.getTransfer(x.colorSpace)!==Mt,(u!==x||f!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new yt(new Ln(2,2),new $t({name:"BackgroundMaterial",uniforms:Bs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ct.getTransfer(x.colorSpace)!==Mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,S){w.getRGB(_c,lh(i)),t.buffers.color.setClear(_c.r,_c.g,_c.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),a=S,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,M(o,a)},render:g,addToRenderList:v,dispose:y}}function ov(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(F,O,U,k,j){let se=!1,X=f(F,k,U,O);r!==X&&(r=X,c(r.object)),se=d(F,k,U,j),se&&p(F,k,U,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(se||o)&&(o=!1,y(F,O,U,k),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function f(F,O,U,k){let j=k.wireframe===!0,se=n[O.id];se===void 0&&(se={},n[O.id]=se);let X=F.isInstancedMesh===!0?F.id:0,ie=se[X];ie===void 0&&(ie={},se[X]=ie);let Q=ie[U.id];Q===void 0&&(Q={},ie[U.id]=Q);let ne=Q[j];return ne===void 0&&(ne=h(l()),Q[j]=ne),ne}function h(F){let O=[],U=[],k=[];for(let j=0;j<t;j++)O[j]=0,U[j]=0,k[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:k,object:F,attributes:{},index:null}}function d(F,O,U,k){let j=r.attributes,se=O.attributes,X=0,ie=U.getAttributes();for(let Q in ie)if(ie[Q].location>=0){let le=j[Q],fe=se[Q];if(fe===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(fe=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(fe=F.instanceColor)),le===void 0||le.attribute!==fe||fe&&le.data!==fe.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function p(F,O,U,k){let j={},se=O.attributes,X=0,ie=U.getAttributes();for(let Q in ie)if(ie[Q].location>=0){let le=se[Q];le===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(le=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(le=F.instanceColor));let fe={};fe.attribute=le,le&&le.data&&(fe.data=le.data),j[Q]=fe,X++}r.attributes=j,r.attributesNum=X,r.index=k}function _(){let F=r.newAttributes;for(let O=0,U=F.length;O<U;O++)F[O]=0}function m(F){g(F,0)}function g(F,O){let U=r.newAttributes,k=r.enabledAttributes,j=r.attributeDivisors;U[F]=1,k[F]===0&&(i.enableVertexAttribArray(F),k[F]=1),j[F]!==O&&(i.vertexAttribDivisor(F,O),j[F]=O)}function v(){let F=r.newAttributes,O=r.enabledAttributes;for(let U=0,k=O.length;U<k;U++)O[U]!==F[U]&&(i.disableVertexAttribArray(U),O[U]=0)}function M(F,O,U,k,j,se,X){X===!0?i.vertexAttribIPointer(F,O,U,j,se):i.vertexAttribPointer(F,O,U,k,j,se)}function y(F,O,U,k){_();let j=k.attributes,se=U.getAttributes(),X=O.defaultAttributeValues;for(let ie in se){let Q=se[ie];if(Q.location>=0){let ne=j[ie];if(ne===void 0&&(ie==="instanceMatrix"&&F.instanceMatrix&&(ne=F.instanceMatrix),ie==="instanceColor"&&F.instanceColor&&(ne=F.instanceColor)),ne!==void 0){let le=ne.normalized,fe=ne.itemSize,Te=e.get(ne);if(Te===void 0)continue;let K=Te.buffer,ye=Te.type,Ee=Te.bytesPerElement,me=ye===i.INT||ye===i.UNSIGNED_INT||ne.gpuType===Fl;if(ne.isInterleavedBufferAttribute){let _e=ne.data,Ae=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Pe=ne.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Ne=0;Ne<Q.locationSize;Ne++)g(Q.location+Ne,_e.meshPerAttribute);F.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ne=0;Ne<Q.locationSize;Ne++)m(Q.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ne=0;Ne<Q.locationSize;Ne++)M(Q.location+Ne,fe/Q.locationSize,ye,le,Ae*Ee,(Pe+fe/Q.locationSize*Ne)*Ee,me)}else{if(ne.isInstancedBufferAttribute){for(let _e=0;_e<Q.locationSize;_e++)g(Q.location+_e,ne.meshPerAttribute);F.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let _e=0;_e<Q.locationSize;_e++)m(Q.location+_e);i.bindBuffer(i.ARRAY_BUFFER,K);for(let _e=0;_e<Q.locationSize;_e++)M(Q.location+_e,fe/Q.locationSize,ye,le,fe*Ee,fe/Q.locationSize*_e*Ee,me)}}else if(X!==void 0){let le=X[ie];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(Q.location,le);break;case 3:i.vertexAttrib3fv(Q.location,le);break;case 4:i.vertexAttrib4fv(Q.location,le);break;default:i.vertexAttrib1fv(Q.location,le)}}}}v()}function w(){I();for(let F in n){let O=n[F];for(let U in O){let k=O[U];for(let j in k){let se=k[j];for(let X in se)u(se[X].object),delete se[X];delete k[j]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;let O=n[F.id];for(let U in O){let k=O[U];for(let j in k){let se=k[j];for(let X in se)u(se[X].object),delete se[X];delete k[j]}}delete n[F.id]}function x(F){for(let O in n){let U=n[O];for(let k in U){let j=U[k];if(j[F.id]===void 0)continue;let se=j[F.id];for(let X in se)u(se[X].object),delete se[X];delete j[F.id]}}}function b(F){for(let O in n){let U=n[O],k=F.isInstancedMesh===!0?F.id:0,j=U[k];if(j!==void 0){for(let se in j){let X=j[se];for(let ie in X)u(X[ie].object),delete X[ie];delete j[se]}delete U[k],Object.keys(U).length===0&&delete n[O]}}}function I(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function av(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function lv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Sn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==jt&&x!==on&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:S}}function cv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Rn,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=u(p,h,M,d);for(let w=0;w!==M;++w)y[w]=t[w];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=d;M!==_;++M,y+=4)o.copy(f[M]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Xd=256,uv=3,hv=20,hp=256,fp=16,fv=3,dv=new H,pv=new Fe,wc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=dv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(pv));let m=new es(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xd,ta(e))}_fromTexture(e,t){e.mapping===zi||e.mapping===ns?this._setSize(e.image.length===0?Xd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sc(e,!1,!1),n=Math.log2(e)-uv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mv(),this._integrationMaterial=gv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/fp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-fv)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(hp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function mv(){return Ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hp}u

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
	`)}function gv(){return Ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fp}},`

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
	`)}function xv(){return Ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hv}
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
	`)}function vv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Fs||d===Yo)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new zs(p.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Fs||d===Yo,_=d===zi||d===ns;if(p||_){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new wc(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new wc(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===Fs?h.mapping=zi:d===Yo&&(h.mapping=ns),h}function l(h){let d=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function yv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Vn("WebGLRenderer: "+n+" extension not supported."),s}}}function _v(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,M=m.count>=65535?Mr:gi,y=new M(Math.ceil(v/3)*6,1),w=y.array;if(_!==null){let x=_.array;g=_.version;for(let b=0,I=0;b<v;b+=3){let R=x[b+0],F=x[b+1],O=x[b+2];w[I++]=R,w[I++]=F,w[I++]=F,w[I++]=O,w[I++]=O,w[I++]=R}}else{g=m.version;for(let x=0,b=0;x<v;x+=3){let I=x+0,R=x+1,F=x+2;w[b++]=I,w[b++]=R,w[b++]=R,w[b++]=F,w[b++]=F,w[b++]=I}}y.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,y)}function h(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function Mv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=h[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function bv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sv(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let y=a.attributes.position.count*M,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*w*4*f),x=new yo(S,y,w,f);x.type=on,x.needsUpdate=!0;let b=M*4;for(let R=0;R<f;R++){let F=m[R],O=g[R],U=v[R],k=y*w*4*R;for(let j=0;j<F.count;j++){let se=j*b;d===!0&&(s.fromBufferAttribute(F,j),S[k+se+0]=s.x,S[k+se+1]=s.y,S[k+se+2]=s.z,S[k+se+3]=0),p===!0&&(s.fromBufferAttribute(O,j),S[k+se+4]=s.x,S[k+se+5]=s.y,S[k+se+6]=s.z,S[k+se+7]=0),_===!0&&(s.fromBufferAttribute(U,j),S[k+se+8]=s.x,S[k+se+9]=s.y,S[k+se+10]=s.z,S[k+se+11]=U.itemSize===4?s.w:1)}}h={count:f,texture:x,size:new Re(y,w)},n.set(a,h),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function wv(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Tv={[zu]:"LINEAR_TONE_MAPPING",[ku]:"REINHARD_TONE_MAPPING",[Vu]:"CINEON_TONE_MAPPING",[qo]:"ACES_FILMIC_TONE_MAPPING",[Hu]:"AGX_TONE_MAPPING",[Wu]:"NEUTRAL_TONE_MAPPING",[Gu]:"CUSTOM_TONE_MAPPING"};function Av(i,e,t,n,s,r){let o=new Qt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new ut;u.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let f=new yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new yt(u,f),d=new Ps(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,M=[],y=!1,w=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let b=0;b<M.length;b++){let I=M[b];I.setSize&&I.setSize(S,x)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let x=o.width,b=o.height;M.length>0&&a===null&&(a=new Qt(x,b,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new Qt(x,b,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&M.some(R=>R.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new oi(x,b),r===!0&&(c.format=yi,c.type=Os)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let R=0;R<M.length;R++){let F=M[R];F.setSize&&F.setSize(x,b),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===Xn&&M.length===0)return!1;if(v=x,x!==null){let b=x.width,I=x.height;(o.width!==b||o.height!==I)&&this.setSize(b,I)}return y===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Xn,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),b=(x-w)/1e3;w=x;let I=o,R=a;for(let F=0;F<M.length;F++){let O=M[F];O.enabled!==!1&&(O.render(S,R,I,b),O.needsSwap!==!1&&(I=R,R=R===a?l:a))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,f.defines={},ct.getTransfer(p)===Mt&&(f.defines.SRGB_TRANSFER="");let F=Tv[_];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(v),S.render(h,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var dp=new fn,pp=new oi(1,1),mp=new To(1),gp=new yo,xp=new Ji,vp=new wo,qd=[],Yd=[],Zd=new Float32Array(16),Jd=new Float32Array(9),Kd=new Float32Array(4);function Nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=qd[s];if(r===void 0&&(r=new Float32Array(s),qd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tc(i,e){let t=Yd[e];t===void 0&&(t=new Int32Array(e),Yd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ev(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function Pv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Kd.set(n),i.uniformMatrix2fv(this.addr,!1,Kd),Jt(t,n)}}function Lv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Jd.set(n),i.uniformMatrix3fv(this.addr,!1,Jd),Jt(t,n)}}function Dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Zd.set(n),i.uniformMatrix4fv(this.addr,!1,Zd),Jt(t,n)}}function Uv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function Bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function Ac(i){return i.version===0&&(i.compareFunction=th,i.needsUpdate=!0),i}function Gv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ac(pp):r=dp,t.setTexture2D(e||r,s)}function Hv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xp,s)}function Wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ac(mp):r=vp,t.setTextureCube(e||r,s)}function Xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gp,s)}function qv(i){switch(i){case 5126:return Ev;case 35664:return Cv;case 35665:return Rv;case 35666:return Iv;case 35674:return Pv;case 35675:return Lv;case 35676:return Dv;case 5124:case 35670:return Uv;case 35667:case 35671:return Nv;case 35668:case 35672:return Fv;case 35669:case 35673:return Ov;case 5125:return Bv;case 36294:return zv;case 36295:return kv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return Xv}}function Yv(i,e){i.uniform1fv(this.addr,e)}function Zv(i,e){let t=Nr(e,this.size,2);i.uniform2fv(this.addr,t)}function Jv(i,e){let t=Nr(e,this.size,3);i.uniform3fv(this.addr,t)}function Kv(i,e){let t=Nr(e,this.size,4);i.uniform4fv(this.addr,t)}function jv(i,e){let t=Nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qv(i,e){let t=Nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $v(i,e){let t=Nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function e2(i,e){i.uniform1iv(this.addr,e)}function t2(i,e){i.uniform2iv(this.addr,e)}function n2(i,e){i.uniform3iv(this.addr,e)}function i2(i,e){i.uniform4iv(this.addr,e)}function s2(i,e){i.uniform1uiv(this.addr,e)}function r2(i,e){i.uniform2uiv(this.addr,e)}function o2(i,e){i.uniform3uiv(this.addr,e)}function a2(i,e){i.uniform4uiv(this.addr,e)}function l2(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ac(pp):o=dp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function c2(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xp,r[o])}function u2(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ac(mp):o=vp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function h2(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gp,r[o])}function f2(i){switch(i){case 5126:return Yv;case 35664:return Zv;case 35665:return Jv;case 35666:return Kv;case 35674:return jv;case 35675:return Qv;case 35676:return $v;case 5124:case 35670:return e2;case 35667:case 35671:return t2;case 35668:case 35672:return n2;case 35669:case 35673:return i2;case 5125:return s2;case 36294:return r2;case 36295:return o2;case 36296:return a2;case 35678:case 36198:case 36298:case 36306:case 35682:return l2;case 35679:case 36299:case 36307:return c2;case 35680:case 36300:case 36308:case 36293:return u2;case 36289:case 36303:case 36311:case 36292:return h2}}var _h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qv(t.type)}},Mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f2(t.type)}},bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function jd(i,e){i.seq.push(e),i.map[e.id]=e}function d2(i,e,t){let n=i.name,s=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),o=xh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jd(t,c===void 0?new _h(a,i,e):new Mh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new bh(a),jd(t,f)),t=f}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);d2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Qd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var p2=37297,m2=0;function g2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var $d=new nt;function x2(i){ct._getMatrix($d,ct.workingColorSpace,i);let e=`mat3( ${$d.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case go:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ep(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+g2(i.getShaderSource(e),a)}else return r}function v2(i,e){let t=x2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var y2={[zu]:"Linear",[ku]:"Reinhard",[Vu]:"Cineon",[qo]:"ACESFilmic",[Hu]:"AgX",[Wu]:"Neutral",[Gu]:"Custom"};function _2(i,e){let t=y2[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Mc=new H;function M2(){ct.getLuminanceCoefficients(Mc);let i=Mc.x.toFixed(4),e=Mc.y.toFixed(4),t=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function S2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function w2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ia(i){return i!==""}function tp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function np(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var T2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(i){return i.replace(T2,A2)}function A2(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sh(t)}var E2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(i){return i.replace(E2,C2)}function C2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var R2={[Bi]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function I2(i){return R2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var P2={[ns]:"ENVMAP_MODE_REFRACTION"};function L2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":P2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var D2={[Ul]:"ENVMAP_BLENDING_MULTIPLY",[vd]:"ENVMAP_BLENDING_MIX",[yd]:"ENVMAP_BLENDING_ADD"};function U2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":D2[i.combine]||"ENVMAP_BLENDING_NONE"}function N2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=I2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=L2(t),f=U2(t),h=b2(t),d=S2(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ia).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ia).join(`
`),m.length>0&&(m+=`
`)):(_=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),m=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?rt.tonemapping_pars_fragment:"",t.toneMapping!==Xn?_2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,v2("linearToOutputTexel",t.outputColorSpace),M2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ia).join(`
`)),o=Sh(o),o=tp(o,t),o=np(o,t),a=Sh(a),a=tp(a,t),a=np(a,t),o=ip(o),a=ip(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+o,M=g+m+a,y=Qd(s,s.VERTEX_SHADER,v),w=Qd(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(w)||"",k=F.trim(),j=O.trim(),se=U.trim(),X=!0,ie=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,w);else{let Q=ep(s,y,"vertex"),ne=ep(s,w,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+Q+`
`+ne)}else k!==""?je("WebGLProgram: Program Info Log:",k):(j===""||se==="")&&(ie=!1);ie&&(R.diagnostics={runnable:X,programLog:k,vertexShader:{log:j,prefix:_},fragmentShader:{log:se,prefix:m}})}s.deleteShader(y),s.deleteShader(w),x=new Lr(s,p),b=w2(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,p2)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=m2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var F2=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Th(e),t.set(e,n)),n}},Th=class{constructor(e){this.id=F2++,this.code=e,this.usedTimes=0}};function O2(i){return i===is||i===Qo||i===$o}function B2(i,e,t,n,s,r){let o=new vr,a=new wh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,I,R,F,O){let U=R.fog,k=F.geometry,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,se=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=e.get(x.envMap||j,se),ie=h[x.type],Q=n.precision;x.precision!==null&&(Q=n.getMaxPrecision(x.precision),Q!==x.precision&&je("WebGLProgram.getParameters:",x.precision,"not supported, using",Q,"instead."));let ne=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,le=ne!==void 0?ne.length:0,fe=0;k.morphAttributes.position!==void 0&&(fe=1),k.morphAttributes.normal!==void 0&&(fe=2),k.morphAttributes.color!==void 0&&(fe=3);let Te,K,ye,Ee;if(ie){let Ie=bi[ie];Te=Ie.vertexShader,K=Ie.fragmentShader}else{Te=x.vertexShader,K=x.fragmentShader;let Ie=a.getVertexShaderStage(x),tt=a.getFragmentShaderStage(x);a.update(x,Ie,tt),ye=Ie.id,Ee=tt.id}let me=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Ae=F.isInstancedMesh===!0,Pe=F.isBatchedMesh===!0,Ne=!!x.map,Ze=!!x.matcap,Ge=!!X,Xe=Ge&&X.isPMREMTexture===!0,ot=!!x.aoMap,it=!!x.lightMap,pt=!!x.bumpMap&&x.wireframe===!1,Z=!!x.normalMap,xe=!!x.displacementMap,Me=!!x.emissiveMap,Le=!!x.metalnessMap,Ce=!!x.roughnessMap,J=x.anisotropy>0,A=x.clearcoat>0,re=x.diffuseRoughness>0,B=x.dispersion>0,q=x.retroreflectivity>0,N=x.iridescence>0,te=x.sheen>0,$=x.transmission>0,oe=J&&!!x.anisotropyMap,E=A&&!!x.clearcoatMap,T=A&&!!x.clearcoatNormalMap,L=A&&!!x.clearcoatRoughnessMap,V=re&&!!x.diffuseRoughnessMap,G=N&&!!x.iridescenceMap,P=N&&!!x.iridescenceThicknessMap,z=te&&!!x.sheenColorMap,W=te&&!!x.sheenRoughnessMap,Y=!!x.specularMap,ae=!!x.specularColorMap,ce=!!x.specularIntensityMap,D=$&&!!x.transmissionMap,ue=$&&!!x.thicknessMap,ge=!!x.gradientMap,Se=!!x.alphaMap,ve=x.alphaTest>0,we=!!x.alphaHash,ze=!!x.extensions,he=Xn;x.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(he=i.toneMapping);let qe=Xe?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,ke={shaderID:ie,shaderType:x.type,shaderName:x.name,vertexShader:Te,fragmentShader:K,defines:x.defines,customVertexShaderID:ye,customFragmentShaderID:Ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Q,batching:Pe,batchingColor:Pe&&F._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&F.instanceColor!==null,instancingMorph:Ae&&F.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ne,matcap:Ze,envMap:Ge,envMapMode:Ge&&X.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?qe.length-1:null,envMapSize:Xe?qe[0].width:null,aoMap:ot,lightMap:it,bumpMap:pt,normalMap:Z,displacementMap:xe,emissiveMap:Me,normalMapObjectSpace:Z&&x.normalMapType===Sd,normalMapTangentSpace:Z&&x.normalMapType===ea,packedNormalMap:Z&&x.normalMapType===ea&&O2(x.normalMap.format),metalnessMap:Le,roughnessMap:Ce,anisotropy:J,anisotropyMap:oe,clearcoat:A,clearcoatMap:E,clearcoatNormalMap:T,clearcoatRoughnessMap:L,diffuseRoughness:re,diffuseRoughnessMap:V,dispersion:B,retroreflection:q,iridescence:N,iridescenceMap:G,iridescenceThicknessMap:P,sheen:te,sheenColorMap:z,sheenRoughnessMap:W,specularMap:Y,specularColorMap:ae,specularIntensityMap:ce,transmission:$,transmissionMap:D,thicknessMap:ue,gradientMap:ge,opaque:x.transparent===!1&&x.blending===Ir&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:ve,alphaHash:we,combine:x.combine,mapUv:Ne&&d(x.map.channel),aoMapUv:ot&&d(x.aoMap.channel),lightMapUv:it&&d(x.lightMap.channel),bumpMapUv:pt&&d(x.bumpMap.channel),normalMapUv:Z&&d(x.normalMap.channel),displacementMapUv:xe&&d(x.displacementMap.channel),emissiveMapUv:Me&&d(x.emissiveMap.channel),metalnessMapUv:Le&&d(x.metalnessMap.channel),roughnessMapUv:Ce&&d(x.roughnessMap.channel),anisotropyMapUv:oe&&d(x.anisotropyMap.channel),clearcoatMapUv:E&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:V&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:G&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:P&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:z&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:W&&d(x.sheenRoughnessMap.channel),specularMapUv:Y&&d(x.specularMap.channel),specularColorMapUv:ae&&d(x.specularColorMap.channel),specularIntensityMapUv:ce&&d(x.specularIntensityMap.channel),transmissionMapUv:D&&d(x.transmissionMap.channel),thicknessMapUv:ue&&d(x.thicknessMap.channel),alphaMapUv:Se&&d(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Z||J),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(Ne||Se),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&Z===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:fe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:Ne&&x.map.isVideoTexture===!0&&ct.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:Me&&x.emissiveMap.isVideoTexture===!0&&ct.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Yt,flipSided:x.side===en,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ze&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&x.extensions.multiDraw===!0||Pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let b=h[x.type],I;if(b){let R=bi[b];I=yc.clone(R.uniforms)}else I=x.uniforms;return I}function M(x,b){let I=u.get(b);return I!==void 0?++I.usedTimes:(I=new N2(i,b,x,s),c.push(I),u.set(b,I)),I}function y(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:S}}function z2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function k2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function rp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function op(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,_,m,g){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:g},i[e]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=p,v.materialVariant=o(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=m,v.group=g),e++,v}function l(h,d,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let M=a(h,d,p,_,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(h,d,p,_,m,g){let v=a(h,d,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,d){t.length>1&&t.sort(h||k2),n.length>1&&n.sort(d||rp),s.length>1&&s.sort(d||rp)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function V2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new op,i.set(n,[o])):s>=r.length?(o=new op,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function G2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Fe};break;case"SpotLight":t={position:new H,direction:new H,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function H2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var W2=0;function X2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function q2(i){let e=new G2,t=H2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new Qe,o=new Qe;function a(c){let u=0,f=0,h=0,d=0,p=0,_=0,m=0,g=0,v=0,M=0,y=0,w=0,S=0,x=0,b=0,I=0;c.sort(X2);for(let F=0,O=c.length;F<O;F++){let U=c[F],k=U.color,j=U.intensity,se=U.distance,X=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===is?X=U.shadow.map.texture:X=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=k.r*j,f+=k.g*j,h+=k.b*j;else if(U.isSunLight){let ie=e.get(U);if(ie.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Q=U.shadow,ne=t.get(U);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[p]=ne,n.sunShadowMap[p]=X;let le=Q.getViewportCount();for(let fe=0;fe<le;fe++)n.sunShadowMatrix[_+fe]=Q.getMatrix(fe),n.sunShadowCascade[_+fe]=Q._cascadeData[fe];_+=le,p++}n.sun[d]=ie,d++}else if(U.isDirectionalLight){let ie=e.get(U);if(ie.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Q=U.shadow,ne=t.get(U);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize=Q.mapSize,n.directionalShadow[m]=ne,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=U.shadow.matrix,w++}n.directional[m]=ie,m++}else if(U.isSpotLight){let ie=e.get(U);ie.position.setFromMatrixPosition(U.matrixWorld),ie.color.copy(k).multiplyScalar(j),ie.distance=se,ie.coneCos=Math.cos(U.angle),ie.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ie.decay=U.decay,n.spot[v]=ie;let Q=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,Q.updateMatrices(U),U.castShadow&&I++),n.spotLightMatrix[v]=Q.matrix,U.castShadow){let ne=t.get(U);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize=Q.mapSize,n.spotShadow[v]=ne,n.spotShadowMap[v]=X,x++}v++}else if(U.isRectAreaLight){let ie=e.get(U);ie.color.copy(k).multiplyScalar(j),ie.halfWidth.set(U.width*.5,0,0),ie.halfHeight.set(0,U.height*.5,0),n.rectArea[M]=ie,M++}else if(U.isPointLight){let ie=e.get(U);if(ie.color.copy(U.color).multiplyScalar(U.intensity),ie.distance=U.distance,ie.decay=U.decay,U.castShadow){let Q=U.shadow,ne=t.get(U);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize=Q.mapSize,ne.shadowCameraNear=Q.camera.near,ne.shadowCameraFar=Q.camera.far,n.pointShadow[g]=ne,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=U.shadow.matrix,S++}n.point[g]=ie,g++}else if(U.isHemisphereLight){let ie=e.get(U);ie.skyColor.copy(U.color).multiplyScalar(j),ie.groundColor.copy(U.groundColor).multiplyScalar(j),n.hemi[y]=ie,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==M||R.hemiLength!==y||R.numSunShadows!==p||R.numDirectionalShadows!==w||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=M,R.hemiLength=y,R.numSunShadows=p,R.numDirectionalShadows=w,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=b,n.version=W2++)}function l(c,u){let f=0,h=0,d=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),h++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function ap(i){let e=new q2(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Y2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ap(i),e.set(s,[a])):r>=o.length?(a=new ap(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Z2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J2=`uniform sampler2D shadow_pass;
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
}`,K2=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],j2=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],lp=new Qe,na=new H,vh=new H;function Q2(i,e,t){let n=new Hn,s=new Re,r=new Re,o=new gt,a=new _l,l=new Ml,c={},u=t.maxTextureSize,f={[ts]:en,[en]:ts,[Yt]:Yt},h=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Z2,fragmentShader:J2}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new ut;p.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new yt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bi;let g=this.type;this.render=function(S,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===$f&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bi);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ds),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=g!==this.type;U&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(j=>j.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,j=S.length;k<j;k++){let se=S[k],X=se.shadow;if(X===void 0){je("WebGLShadowMap:",se,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ie=X.getFrameExtents();s.multiply(ie),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,X.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Q,X.map===null||U===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Rr){if(se.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Qt(s.x,s.y,{format:is,type:dn,minFilter:ht,magFilter:ht,generateMipmaps:!1}),X.map.texture.name=se.name+".shadowMap",X.map.depthTexture=new oi(s.x,s.y,on),X.map.depthTexture.name=se.name+".shadowMapDepth",X.map.depthTexture.format=pi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ft,X.map.depthTexture.magFilter=Ft}else se.isPointLight?(X.map=new zs(s.x),X.map.depthTexture=new To(s.x,Un)):(X.map=new Qt(s.x,s.y),X.map.depthTexture=new oi(s.x,s.y,Un)),X.map.depthTexture.name=se.name+".shadowMap",X.map.depthTexture.format=pi,this.type===Bi?(X.map.depthTexture.compareFunction=Q?eh:$u,X.map.depthTexture.minFilter=ht,X.map.depthTexture.magFilter=ht):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ft,X.map.depthTexture.magFilter=Ft);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ne=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();se.isPointLight!==!0&&X.updateMatrices(se,b);let le=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let fe=0;fe<ne;fe++){let Te=X.getCamera(fe);if(se.isPointLight){let K=X.camera,ye=X.matrix,Ee=se.distance||K.far;Ee!==K.far&&(K.far=Ee,K.updateProjectionMatrix()),na.setFromMatrixPosition(se.matrixWorld),K.position.copy(na),vh.copy(K.position),vh.add(K2[fe]),K.up.copy(j2[fe]),K.lookAt(vh),K.updateMatrixWorld(),ye.makeTranslation(-na.x,-na.y,-na.z),lp.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),X._frustum.setFromProjectionMatrix(lp,K.coordinateSystem,K.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(X.map),i.clear());let K=X.getViewport(fe);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),O.viewport(o)}n=X.getFrustum(fe),y(x,b,Te,se,le,this.type)}X.isPointLightShadow!==!0&&this.type===Rr&&v(X,b),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,R,F)};function v(S,x){let b=e.update(_);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Qt(s.x,s.y,{format:is,type:dn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,b,h,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,b,d,_,null)}function M(S,x,b,I){let R=null,F=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)R=F;else if(R=b.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=R.uuid,U=x.uuid,k=c[O];k===void 0&&(k={},c[O]=k);let j=k[U];j===void 0&&(j=R.clone(),k[U]=j,x.addEventListener("dispose",w)),R=j}if(R.visible=x.visible,R.wireframe=x.wireframe,I===Rr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=b}return R}function y(S,x,b,I,R,F){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===Rr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let k=e.update(S),j=S.material;if(Array.isArray(j)){let se=k.groups;for(let X=0,ie=se.length;X<ie;X++){let Q=se[X],ne=j[Q.materialIndex];if(ne&&ne.visible){let le=M(S,ne,I,F);S.onBeforeShadow(i,S,x,b,k,le,Q),i.renderBufferDirect(b,null,k,le,S,Q),S.onAfterShadow(i,S,x,b,k,le,Q)}}}else if(j.visible){let se=M(S,j,I,F);S.onBeforeShadow(i,S,x,b,k,se,null),i.renderBufferDirect(b,null,k,se,S,null),S.onAfterShadow(i,S,x,b,k,se,null)}}let U=S.children;for(let k=0,j=U.length;k<j;k++)y(U[k],x,b,I,R,F)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let I=c[b],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function $2(i,e){function t(){let D=!1,ue=new gt,ge=null,Se=new gt(0,0,0,0);return{setMask:function(ve){ge!==ve&&!D&&(i.colorMask(ve,ve,ve,ve),ge=ve)},setLocked:function(ve){D=ve},setClear:function(ve,we,ze,he,qe){qe===!0&&(ve*=he,we*=he,ze*=he),ue.set(ve,we,ze,he),Se.equals(ue)===!1&&(i.clearColor(ve,we,ze,he),Se.copy(ue))},reset:function(){D=!1,ge=null,Se.set(-1,0,0,0)}}}function n(){let D=!1,ue=!1,ge=null,Se=null,ve=null;return{setReversed:function(we){if(ue!==we){let ze=e.get("EXT_clip_control");we?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),ue=we;let he=ve;ve=null,this.setClear(he)}},getReversed:function(){return ue},setTest:function(we){we?_e(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(we){ge!==we&&!D&&(i.depthMask(we),ge=we)},setFunc:function(we){if(ue&&(we=Dd[we]),Se!==we){switch(we){case nl:i.depthFunc(i.NEVER);break;case il:i.depthFunc(i.ALWAYS);break;case sl:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case rl:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case al:i.depthFunc(i.GREATER);break;case ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=we}},setLocked:function(we){D=we},setClear:function(we){ve!==we&&(ve=we,ue&&(we=1-we),i.clearDepth(we))},reset:function(){D=!1,ge=null,Se=null,ve=null,ue=!1}}}function s(){let D=!1,ue=null,ge=null,Se=null,ve=null,we=null,ze=null,he=null,qe=null;return{setTest:function(ke){D||(ke?_e(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(ke){ue!==ke&&!D&&(i.stencilMask(ke),ue=ke)},setFunc:function(ke,Ie,tt){(ge!==ke||Se!==Ie||ve!==tt)&&(i.stencilFunc(ke,Ie,tt),ge=ke,Se=Ie,ve=tt)},setOp:function(ke,Ie,tt){(we!==ke||ze!==Ie||he!==tt)&&(i.stencilOp(ke,Ie,tt),we=ke,ze=Ie,he=tt)},setLocked:function(ke){D=ke},setClear:function(ke){qe!==ke&&(i.clearStencil(ke),qe=ke)},reset:function(){D=!1,ue=null,ge=null,Se=null,ve=null,we=null,ze=null,he=null,qe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,w=null,S=null,x=null,b=new Fe(0,0,0),I=0,R=!1,F=null,O=null,U=null,k=null,j=null,se=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ie=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(Q)[1]),X=ie>=1):Q.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),X=ie>=2);let ne=null,le={},fe=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),K=new gt().fromArray(fe),ye=new gt().fromArray(Te);function Ee(D,ue,ge,Se){let ve=new Uint8Array(4),we=i.createTexture();i.bindTexture(D,we),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<ge;ze++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(ue+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return we}let me={};me[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(i.DEPTH_TEST),o.setFunc(dr),Z(!1),xe(Uu),_e(i.CULL_FACE),it(Ds);function _e(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Ae(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Pe(D,ue){return D===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===ue&&h[i.READ_FRAMEBUFFER]===ue?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ue),h[i.DRAW_FRAMEBUFFER]=ue,h[i.READ_FRAMEBUFFER]=ue,!0):h[D]===ue?!1:(i.bindFramebuffer(D,ue),h[D]=ue,!0)}function Ne(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),h[D]||null}function Ze(D,ue){let ge=p,Se=!1;if(D){ge=d.get(ue),ge===void 0&&(ge=[],d.set(ue,ge));let ve=D.textures;if(ge.length!==ve.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let we=0,ze=ve.length;we<ze;we++)ge[we]=i.COLOR_ATTACHMENT0+we;ge.length=ve.length,Se=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ge)}function Ge(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let Xe={[Ns]:i.FUNC_ADD,[td]:i.FUNC_SUBTRACT,[nd]:i.FUNC_REVERSE_SUBTRACT};Xe[id]=i.MIN,Xe[sd]=i.MAX;let ot={[rd]:i.ZERO,[od]:i.ONE,[ad]:i.SRC_COLOR,[Ou]:i.SRC_ALPHA,[dd]:i.SRC_ALPHA_SATURATE,[hd]:i.DST_COLOR,[cd]:i.DST_ALPHA,[ld]:i.ONE_MINUS_SRC_COLOR,[Bu]:i.ONE_MINUS_SRC_ALPHA,[fd]:i.ONE_MINUS_DST_COLOR,[ud]:i.ONE_MINUS_DST_ALPHA,[pd]:i.CONSTANT_COLOR,[md]:i.ONE_MINUS_CONSTANT_COLOR,[gd]:i.CONSTANT_ALPHA,[xd]:i.ONE_MINUS_CONSTANT_ALPHA};function it(D,ue,ge,Se,ve,we,ze,he,qe,ke){if(D===Ds){m===!0&&(Ae(i.BLEND),m=!1);return}if(m===!1&&(_e(i.BLEND),m=!0),D!==ed){if(D!==g||ke!==R){if((v!==Ns||w!==Ns)&&(i.blendEquation(i.FUNC_ADD),v=Ns,w=Ns),ke)switch(D){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFunc(i.ONE,i.ONE);break;case Nu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",D);break}else switch(D){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nu:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fu:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",D);break}M=null,y=null,S=null,x=null,b.set(0,0,0),I=0,g=D,R=ke}return}ve=ve||ue,we=we||ge,ze=ze||Se,(ue!==v||ve!==w)&&(i.blendEquationSeparate(Xe[ue],Xe[ve]),v=ue,w=ve),(ge!==M||Se!==y||we!==S||ze!==x)&&(i.blendFuncSeparate(ot[ge],ot[Se],ot[we],ot[ze]),M=ge,y=Se,S=we,x=ze),(he.equals(b)===!1||qe!==I)&&(i.blendColor(he.r,he.g,he.b,qe),b.copy(he),I=qe),g=D,R=!1}function pt(D,ue){D.side===Yt?Ae(i.CULL_FACE):_e(i.CULL_FACE);let ge=D.side===en;ue&&(ge=!ge),Z(ge),D.blending===Ir&&D.transparent===!1?it(Ds):it(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Se=D.stencilWrite;a.setTest(Se),Se&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Le(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(D){F!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),F=D)}function xe(D){D!==jf?(_e(i.CULL_FACE),D!==O&&(D===Uu?i.cullFace(i.BACK):D===Qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),O=D}function Me(D){D!==U&&(X&&i.lineWidth(D),U=D)}function Le(D,ue,ge){D?(_e(i.POLYGON_OFFSET_FILL),(k!==ue||j!==ge)&&(k=ue,j=ge,o.getReversed()&&(ue=-ue,ge=-ge),i.polygonOffset(ue,ge))):Ae(i.POLYGON_OFFSET_FILL)}function Ce(D){D?_e(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function J(D){D===void 0&&(D=i.TEXTURE0+se-1),ne!==D&&(i.activeTexture(D),ne=D)}function A(D,ue,ge){ge===void 0&&(ne===null?ge=i.TEXTURE0+se-1:ge=ne);let Se=le[ge];Se===void 0&&(Se={type:void 0,texture:void 0},le[ge]=Se),(Se.type!==D||Se.texture!==ue)&&(ne!==ge&&(i.activeTexture(ge),ne=ge),i.bindTexture(D,ue||me[D]),Se.type=D,Se.texture=ue)}function re(){let D=le[ne];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function B(){try{i.compressedTexImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function N(){try{i.texSubImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function te(){try{i.texSubImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function oe(){try{i.compressedTexSubImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function E(){try{i.texStorage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function T(){try{i.texStorage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function L(){try{i.texImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function V(){try{i.texImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function G(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function P(D,ue){f[D]!==ue&&(i.pixelStorei(D,ue),f[D]=ue)}function z(D){K.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function W(D){ye.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ye.copy(D))}function Y(D,ue){let ge=c.get(ue);ge===void 0&&(ge=new WeakMap,c.set(ue,ge));let Se=ge.get(D);Se===void 0&&(Se=i.getUniformBlockIndex(ue,D.name),i.uniformBlockBinding(ue,Se,Se),ge.set(D,Se))}function ae(D,ue,ge){let ve=c.get(ue).get(D);l[ve]!==ge&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,ge),l[ve]=ge)}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},ne=null,le={},h={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,w=null,S=null,x=null,b=new Fe(0,0,0),I=0,R=!1,F=null,O=null,U=null,k=null,j=null,K.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_e,disable:Ae,bindFramebuffer:Pe,getBoundFramebuffer:Ne,drawBuffers:Ze,useProgram:Ge,setBlending:it,setMaterial:pt,setFlipSided:Z,setCullFace:xe,setLineWidth:Me,setPolygonOffset:Le,setScissorTest:Ce,activeTexture:J,bindTexture:A,unbindTexture:re,compressedTexImage2D:B,compressedTexImage3D:q,texImage2D:L,texImage3D:V,pixelStorei:P,getParameter:G,updateUBOMapping:Y,uniformBlockBinding:ae,texStorage2D:E,texStorage3D:T,texSubImage2D:N,texSubImage3D:te,compressedTexSubImage2D:$,compressedTexSubImage3D:oe,scissor:z,viewport:W,reset:ce}}function ey(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,_=new FinalizationRegistry(E=>p.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,T){return m?new OffscreenCanvas(E,T):xo("canvas")}function v(E,T,L){let V=1,G=oe(E);if((G.width>L||G.height>L)&&(V=L/Math.max(G.width,G.height)),V<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let P=Math.floor(V*G.width),z=Math.floor(V*G.height);h===void 0&&(h=g(P,z));let W=T?g(P,z):h;return W.width=P,W.height=z,W.getContext("2d").drawImage(E,0,0,P,z),je("WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+P+"x"+z+")."),W}else return"data"in E&&je("WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),E;return E}function M(E){return E.type===on&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function y(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,T,L,V,G,P=!1){if(E!==null){if(i[E]!==void 0)return i[E];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let z;V&&(z=e.get("EXT_texture_norm16"),z||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=T;if(T===i.RED&&(L===i.FLOAT&&(W=i.R32F),L===i.HALF_FLOAT&&(W=i.R16F),L===i.UNSIGNED_BYTE&&(W=i.R8),L===i.UNSIGNED_SHORT&&z&&(W=z.R16_EXT),L===i.SHORT&&z&&(W=z.R16_SNORM_EXT)),T===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(W=i.R8UI),L===i.UNSIGNED_SHORT&&(W=i.R16UI),L===i.UNSIGNED_INT&&(W=i.R32UI),L===i.BYTE&&(W=i.R8I),L===i.SHORT&&(W=i.R16I),L===i.INT&&(W=i.R32I)),T===i.RG&&(L===i.FLOAT&&(W=i.RG32F),L===i.HALF_FLOAT&&(W=i.RG16F),L===i.UNSIGNED_BYTE&&(W=i.RG8),L===i.UNSIGNED_SHORT&&z&&(W=z.RG16_EXT),L===i.SHORT&&z&&(W=z.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(W=i.RG8UI),L===i.UNSIGNED_SHORT&&(W=i.RG16UI),L===i.UNSIGNED_INT&&(W=i.RG32UI),L===i.BYTE&&(W=i.RG8I),L===i.SHORT&&(W=i.RG16I),L===i.INT&&(W=i.RG32I)),T===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(W=i.RGB8UI),L===i.UNSIGNED_SHORT&&(W=i.RGB16UI),L===i.UNSIGNED_INT&&(W=i.RGB32UI),L===i.BYTE&&(W=i.RGB8I),L===i.SHORT&&(W=i.RGB16I),L===i.INT&&(W=i.RGB32I)),T===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),L===i.UNSIGNED_INT&&(W=i.RGBA32UI),L===i.BYTE&&(W=i.RGBA8I),L===i.SHORT&&(W=i.RGBA16I),L===i.INT&&(W=i.RGBA32I)),T===i.RGB&&(L===i.UNSIGNED_SHORT&&z&&(W=z.RGB16_EXT),L===i.SHORT&&z&&(W=z.RGB16_SNORM_EXT),L===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),T===i.RGBA){let Y=P?go:ct.getTransfer(G);L===i.FLOAT&&(W=i.RGBA32F),L===i.HALF_FLOAT&&(W=i.RGBA16F),L===i.UNSIGNED_BYTE&&(W=Y===Mt?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT&&z&&(W=z.RGBA16_EXT),L===i.SHORT&&z&&(W=z.RGBA16_SNORM_EXT),L===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function x(E,T){let L;return E?T===null||T===Un||T===Os?L=i.DEPTH24_STENCIL8:T===on?L=i.DEPTH32F_STENCIL8:T===Pr&&(L=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Un||T===Os?L=i.DEPTH_COMPONENT24:T===on?L=i.DEPTH_COMPONENT32F:T===Pr&&(L=i.DEPTH_COMPONENT16),L}function b(E,T){return M(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ft&&E.minFilter!==ht?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function I(E){let T=new WeakRef(E);n.get(E).__ref=T,p.add(T),_.register(E,T,T)}function R(E){let T=n.get(E).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function F(E){U(E.target)}function O(E){k(E.target)}function U(E){E.removeEventListener("dispose",F),R(E),se(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&f.delete(E)}function k(E){E.removeEventListener("dispose",O),R(E),ie(E)}function j(){for(let E of p){let T=E.deref();T!==void 0&&(T.isRenderTarget===!0?k(T):U(T))}p.clear(),f.clear()}function se(E){let T=n.get(E);if(T.__webglInit===void 0)return;let L=E.source,V=d.get(L);if(V){let G=V[T.__cacheKey];G.usedTimes--,G.usedTimes===0&&X(E),Object.keys(V).length===0&&d.delete(L)}n.remove(E)}function X(E){let T=n.get(E);i.deleteTexture(T.__webglTexture);let L=E.source,V=d.get(L);delete V[T.__cacheKey],o.memory.textures--}function ie(E){let T=n.get(E);T.__depthDisposeCallback&&T.__depthDisposeCallback();let L=E.depthTexture;if(L&&L.renderTarget===E&&U(L),E.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(T.__webglFramebuffer[G]))for(let P=0;P<T.__webglFramebuffer[G].length;P++)i.deleteFramebuffer(T.__webglFramebuffer[G][P]);else i.deleteFramebuffer(T.__webglFramebuffer[G]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[G])}else{if(Array.isArray(T.__webglFramebuffer))for(let G=0;G<T.__webglFramebuffer.length;G++)i.deleteFramebuffer(T.__webglFramebuffer[G]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let G=0;G<T.__webglColorRenderbuffer.length;G++)T.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[G]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let V=E.textures;for(let G=0,P=V.length;G<P;G++){let z=n.get(V[G]);z.__webglTexture&&(i.deleteTexture(z.__webglTexture),o.memory.textures--),n.remove(V[G])}n.remove(E)}let Q=0;function ne(){Q=0}function le(){return Q}function fe(E){Q=E}function Te(){let E=Q;return E>=s.maxTextures&&je("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,E}function K(E){let T=[];return T.push(E.wrapS),T.push(E.wrapT),T.push(E.wrapR||0),T.push(E.magFilter),T.push(E.minFilter),T.push(E.anisotropy),T.push(E.internalFormat),T.push(E.format),T.push(E.type),T.push(E.generateMipmaps),T.push(E.mipmapsAutoUpdate),T.push(E.premultiplyAlpha),T.push(E.flipY),T.push(E.unpackAlignment),T.push(E.colorSpace),T.join()}function ye(E,T){let L=n.get(E);if(E.isVideoTexture&&te(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&L.__version!==E.version){let V=E.image;if(V===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{it(L,E,T);return}}else E.isExternalTexture&&(L.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+T)}function Ee(E,T){let L=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&L.__version!==E.version){it(L,E,T);return}else E.isExternalTexture&&(L.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+T)}function me(E,T){let L=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&L.__version!==E.version){it(L,E,T);return}t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+T)}function _e(E,T){let L=n.get(E);if(E.version>0&&L.__version!==E.version){pt(L,E,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+T)}let Ae={[qt]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[cl]:i.MIRRORED_REPEAT},Pe={[Ft]:i.NEAREST,[Nl]:i.NEAREST_MIPMAP_NEAREST,[qu]:i.NEAREST_MIPMAP_LINEAR,[ht]:i.LINEAR,[Md]:i.LINEAR_MIPMAP_NEAREST,[Ut]:i.LINEAR_MIPMAP_LINEAR},Ne={[Td]:i.NEVER,[th]:i.ALWAYS,[Ad]:i.LESS,[$u]:i.LEQUAL,[Ed]:i.EQUAL,[eh]:i.GEQUAL,[Cd]:i.GREATER,[Rd]:i.NOTEQUAL};function Ze(E,T){let L=T.magFilter,V=T.minFilter;if(T.type===on&&T.format!==pi&&T.format!==yi&&e.has("OES_texture_float_linear")===!1&&((L!==Ft||V!==Ft&&V!==Nl)&&Vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),L=Ft,V=V!==Ft&&V!==ht&&T.mipmaps.length>0?Nl:Ft),i.texParameteri(E,i.TEXTURE_WRAP_S,Ae[T.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Ae[T.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Ae[T.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Pe[L]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Pe[V]),T.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ne[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ft||T.minFilter!==qu&&T.minFilter!==Ut||T.type===on&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ge(E,T){let L=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",F),I(T));let V=T.source,G=d.get(V);G===void 0&&(G={},d.set(V,G));let P=K(T);if(P!==E.__cacheKey){G[P]===void 0&&(G[P]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,L=!0),G[P].usedTimes++;let z=G[E.__cacheKey];z!==void 0&&(G[E.__cacheKey].usedTimes--,z.usedTimes===0&&X(T)),E.__cacheKey=P,E.__webglTexture=G[P].texture}return L}function Xe(E,T,L){return Math.floor(Math.floor(E/L)/T)}function ot(E,T,L,V){let P=E.updateRanges;if(P.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,L,V,T.data);else{P.sort((ce,D)=>ce.start-D.start);let z=0;for(let ce=1;ce<P.length;ce++){let D=P[z],ue=P[ce],ge=D.start+D.count,Se=Xe(ue.start,T.width,4),ve=Xe(D.start,T.width,4);ue.start<=ge+1&&Se===ve&&Xe(ue.start+ue.count-1,T.width,4)===Se?D.count=Math.max(D.count,ue.start+ue.count-D.start):(++z,P[z]=ue)}P.length=z+1;let W=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let ce=0,D=P.length;ce<D;ce++){let ue=P[ce],ge=Math.floor(ue.start/4),Se=Math.ceil(ue.count/4),ve=ge%T.width,we=Math.floor(ge/T.width),ze=Se,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,we),t.texSubImage2D(i.TEXTURE_2D,0,ve,we,ze,he,L,V,T.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,W),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function it(E,T,L){let V=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(V=i.TEXTURE_3D);let G=Ge(E,T),P=T.source;t.bindTexture(V,E.__webglTexture,i.TEXTURE0+L);let z=n.get(P);if(P.version!==z.__version||G===!0){if(t.activeTexture(i.TEXTURE0+L),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let he=ct.getPrimaries(ct.workingColorSpace),qe=T.colorSpace===Nn?null:ct.getPrimaries(T.colorSpace),ke=T.colorSpace===Nn||he===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let Y=v(T.image,!1,s.maxTextureSize);Y=$(T,Y);let ae=r.convert(T.format,T.colorSpace),ce=r.convert(T.type),D=S(T.internalFormat,ae,ce,T.normalized,T.colorSpace,T.isVideoTexture);Ze(V,T);let ue,ge=T.mipmaps,Se=T.isVideoTexture!==!0,ve=z.__version===void 0||G===!0,we=P.dataReady,ze=b(T,Y);if(T.isDepthTexture)D=x(T.format===yi,T.type),ve&&(Se?t.texStorage2D(i.TEXTURE_2D,1,D,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,D,Y.width,Y.height,0,ae,ce,null));else if(T.isDataTexture)if(ge.length>0){Se&&ve&&t.texStorage2D(i.TEXTURE_2D,ze,D,ge[0].width,ge[0].height);for(let he=0,qe=ge.length;he<qe;he++)ue=ge[he],Se?we&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ue.width,ue.height,ae,ce,ue.data):t.texImage2D(i.TEXTURE_2D,he,D,ue.width,ue.height,0,ae,ce,ue.data);T.generateMipmaps=!1}else Se?(ve&&t.texStorage2D(i.TEXTURE_2D,ze,D,Y.width,Y.height),we&&ot(T,Y,ae,ce)):t.texImage2D(i.TEXTURE_2D,0,D,Y.width,Y.height,0,ae,ce,Y.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Se&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,D,ge[0].width,ge[0].height,Y.depth);for(let he=0,qe=ge.length;he<qe;he++)if(ue=ge[he],T.format!==Sn)if(ae!==null)if(Se){if(we)if(T.layerUpdates.size>0){let ke=hh(ue.width,ue.height,T.format,T.type);for(let Ie of T.layerUpdates){let tt=ue.data.subarray(Ie*ke/ue.data.BYTES_PER_ELEMENT,(Ie+1)*ke/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Ie,ue.width,ue.height,1,ae,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,ue.width,ue.height,Y.depth,ae,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,D,ue.width,ue.height,Y.depth,0,ue.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,ue.width,ue.height,Y.depth,ae,ce,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,D,ue.width,ue.height,Y.depth,0,ae,ce,ue.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Se&&ve&&t.texStorage2D(i.TEXTURE_2D,ze,D,ge[0].width,ge[0].height);for(let he=0,qe=ge.length;he<qe;he++)ue=ge[he],T.format!==Sn?ae!==null?Se?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,ue.width,ue.height,ae,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,he,D,ue.width,ue.height,0,ue.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?we&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ue.width,ue.height,ae,ce,ue.data):t.texImage2D(i.TEXTURE_2D,he,D,ue.width,ue.height,0,ae,ce,ue.data)}else if(T.isDataArrayTexture)if(Se){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,D,Y.width,Y.height,Y.depth),we)if(T.layerUpdates.size>0){let he=hh(Y.width,Y.height,T.format,T.type);for(let qe of T.layerUpdates){let ke=Y.data.subarray(qe*he/Y.data.BYTES_PER_ELEMENT,(qe+1)*he/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,Y.width,Y.height,1,ae,ce,ke)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ae,ce,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,Y.width,Y.height,Y.depth,0,ae,ce,Y.data);else if(T.isData3DTexture)Se?(ve&&t.texStorage3D(i.TEXTURE_3D,ze,D,Y.width,Y.height,Y.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ae,ce,Y.data)):t.texImage3D(i.TEXTURE_3D,0,D,Y.width,Y.height,Y.depth,0,ae,ce,Y.data);else if(T.isFramebufferTexture){if(ve)if(Se)t.texStorage2D(i.TEXTURE_2D,ze,D,Y.width,Y.height);else{let he=Y.width,qe=Y.height;for(let ke=0;ke<ze;ke++)t.texImage2D(i.TEXTURE_2D,ke,D,he,qe,0,ae,ce,null),he>>=1,qe>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let he=i.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==he){he.appendChild(Y),f.add(T),he.onpaint=tt=>{let St=tt.changedElements;for(let Dt of f)St.includes(Dt.image)&&(Dt.needsUpdate=!0)},he.requestPaint();return}let qe;try{qe=he.getElementImageDefaultSize(Y)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;he.requestPaint();return}let ke=Math.ceil(qe.width),Ie=Math.ceil(qe.height);if(ke===0||Ie===0)return;(ve||E.__width!==ke||E.__height!==Ie)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ke,Ie,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=ke,E.__height=Ie),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:ke,height:Ie}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ge.length>0){if(Se&&ve){let he=oe(ge[0]);t.texStorage2D(i.TEXTURE_2D,ze,D,he.width,he.height)}for(let he=0,qe=ge.length;he<qe;he++)ue=ge[he],Se?we&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ae,ce,ue):t.texImage2D(i.TEXTURE_2D,he,D,ae,ce,ue);T.generateMipmaps=!1}else if(Se){if(ve){let he=oe(Y);t.texStorage2D(i.TEXTURE_2D,ze,D,he.width,he.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,ce,Y)}else t.texImage2D(i.TEXTURE_2D,0,D,ae,ce,Y);M(T)&&T.mipmapsAutoUpdate===!0&&y(V),z.__version=P.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function pt(E,T,L){if(T.image.length!==6)return;let V=Ge(E,T),G=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+L);let P=n.get(G);if(G.version!==P.__version||V===!0){t.activeTexture(i.TEXTURE0+L);let z=ct.getPrimaries(ct.workingColorSpace),W=T.colorSpace===Nn?null:ct.getPrimaries(T.colorSpace),Y=T.colorSpace===Nn||z===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ae=T.isCompressedTexture||T.image[0].isCompressedTexture,ce=T.image[0]&&T.image[0].isDataTexture,D=[];for(let Ie=0;Ie<6;Ie++)!ae&&!ce?D[Ie]=v(T.image[Ie],!0,s.maxCubemapSize):D[Ie]=ce?T.image[Ie].image:T.image[Ie],D[Ie]=$(T,D[Ie]);let ue=D[0],ge=r.convert(T.format,T.colorSpace),Se=r.convert(T.type),ve=S(T.internalFormat,ge,Se,T.normalized,T.colorSpace),we=T.isVideoTexture!==!0,ze=P.__version===void 0||V===!0,he=G.dataReady,qe=b(T,ue);Ze(i.TEXTURE_CUBE_MAP,T);let ke;if(T.isDepthTexture){if(ve=x(T.format===yi,T.type),ze)if(we)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,ue.width,ue.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ve,ue.width,ue.height,0,ge,Se,null)}else if(ae){we&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,ve,ue.width,ue.height);for(let Ie=0;Ie<6;Ie++){ke=D[Ie].mipmaps;for(let tt=0;tt<ke.length;tt++){let St=ke[tt];T.format!==Sn?ge!==null?we?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,tt,0,0,St.width,St.height,ge,St.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,tt,ve,St.width,St.height,0,St.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,tt,0,0,St.width,St.height,ge,Se,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,tt,ve,St.width,St.height,0,ge,Se,St.data)}}}else{if(ke=T.mipmaps,we&&ze){ke.length>0&&qe++;let Ie=oe(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,ve,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(ce){we?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,D[Ie].width,D[Ie].height,ge,Se,D[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ve,D[Ie].width,D[Ie].height,0,ge,Se,D[Ie].data);for(let tt=0;tt<ke.length;tt++){let Dt=ke[tt].image[Ie].image;we?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,tt+1,0,0,Dt.width,Dt.height,ge,Se,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,tt+1,ve,Dt.width,Dt.height,0,ge,Se,Dt.data)}}else{we?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ge,Se,D[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ve,ge,Se,D[Ie]);for(let tt=0;tt<ke.length;tt++){let St=ke[tt];we?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,tt+1,0,0,ge,Se,St.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,tt+1,ve,ge,Se,St.image[Ie])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),P.__version=G.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function Z(E,T,L,V,G,P){let z=r.convert(L.format,L.colorSpace),W=r.convert(L.type),Y=S(L.internalFormat,z,W,L.normalized,L.colorSpace),ae=n.get(T),ce=n.get(L);if(ce.__renderTarget=T,!ae.__hasExternalTextures){let D=Math.max(1,T.width>>P),ue=Math.max(1,T.height>>P);G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?t.texImage3D(G,P,Y,D,ue,T.depth,0,z,W,null):t.texImage2D(G,P,Y,D,ue,0,z,W,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),N(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,G,ce.__webglTexture,0,q(T)):(G===i.TEXTURE_2D||G>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,G,ce.__webglTexture,P),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(E,T,L){if(i.bindRenderbuffer(i.RENDERBUFFER,E),T.depthBuffer){let V=T.depthTexture,G=V&&V.isDepthTexture?V.type:null,P=x(T.stencilBuffer,G),z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;N(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q(T),P,T.width,T.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,q(T),P,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,P,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,E)}else{let V=T.textures;for(let G=0;G<V.length;G++){let P=V[G],z=r.convert(P.format,P.colorSpace),W=r.convert(P.type),Y=S(P.internalFormat,z,W,P.normalized,P.colorSpace);N(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q(T),Y,T.width,T.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,q(T),Y,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Y,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(E,T,L){let V=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let G=n.get(T.depthTexture);G.__renderTarget=T;let P=V?T.depthTexture.image[0]:T.depthTexture.image;(!G.__webglTexture||P.width!==T.width||P.height!==T.height)&&(P.width=T.width,P.height=T.height,T.depthTexture.needsUpdate=!0),V?_e(T.depthTexture,0):ye(T.depthTexture,0);let z=G.__webglTexture,W=q(T),Y=V?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,ae=T.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===pi)N(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,Y,z,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,ae,Y,z,0);else if(T.depthTexture.format===yi)N(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,Y,z,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,ae,Y,z,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(E){let T=n.get(E),L=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let V=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),V){let G=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,V.removeEventListener("dispose",G)};V.addEventListener("dispose",G),T.__depthDisposeCallback=G}T.__boundDepthTexture=V}if(E.depthTexture&&!T.__autoAllocateDepthBuffer)if(L)for(let V=0;V<6;V++)Me(T.__webglFramebuffer[V],E,V);else E.texture.mipmaps.length>0?Me(T.__webglFramebuffer[0],E,0):Me(T.__webglFramebuffer,E,0);else if(L){T.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[V]),T.__webglDepthbuffer[V]===void 0)T.__webglDepthbuffer[V]=i.createRenderbuffer(),xe(T.__webglDepthbuffer[V],E,!1);else{let G=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=T.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,P),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,P)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),xe(T.__webglDepthbuffer,E,!1);else{let G=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,P),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,P)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(E,T,L){let V=n.get(E);T!==void 0&&Z(V.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&Le(E)}function J(E){let T=E.texture,L=n.get(E),V=n.get(T);E.addEventListener("dispose",O),I(E);let G=E.textures,P=E.isWebGLCubeRenderTarget===!0,z=G.length>1;if(z||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=T.version,o.memory.textures++),P){L.__webglFramebuffer=[];for(let W=0;W<6;W++)if(T.mipmaps.length>0){L.__webglFramebuffer[W]=[];for(let Y=0;Y<T.mipmaps.length;Y++)L.__webglFramebuffer[W][Y]=i.createFramebuffer()}else L.__webglFramebuffer[W]=i.createFramebuffer()}else{if(T.mipmaps.length>0){L.__webglFramebuffer=[];for(let W=0;W<T.mipmaps.length;W++)L.__webglFramebuffer[W]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(z)for(let W=0,Y=G.length;W<Y;W++){let ae=n.get(G[W]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&N(E)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let W=0;W<G.length;W++){let Y=G[W];L.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[W]);let ae=r.convert(Y.format,Y.colorSpace),ce=r.convert(Y.type),D=S(Y.internalFormat,ae,ce,Y.normalized,Y.colorSpace,E.isXRRenderTarget===!0),ue=q(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,D,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,L.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(L.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(P){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,T);for(let W=0;W<6;W++)if(T.mipmaps.length>0)for(let Y=0;Y<T.mipmaps.length;Y++)Z(L.__webglFramebuffer[W][Y],E,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Y);else Z(L.__webglFramebuffer[W],E,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);M(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(z){for(let W=0,Y=G.length;W<Y;W++){let ae=G[W],ce=n.get(ae),D=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(D=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,ce.__webglTexture),Ze(D,ae),Z(L.__webglFramebuffer,E,ae,i.COLOR_ATTACHMENT0+W,D,0),M(ae)&&y(D)}t.unbindTexture()}else{let W=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(W=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,V.__webglTexture),Ze(W,T),T.mipmaps.length>0)for(let Y=0;Y<T.mipmaps.length;Y++)Z(L.__webglFramebuffer[Y],E,T,i.COLOR_ATTACHMENT0,W,Y);else Z(L.__webglFramebuffer,E,T,i.COLOR_ATTACHMENT0,W,0);M(T)?y(W):T.mipmaps.length>0&&i.texParameteri(W,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Le(E)}function A(E){let T=E.textures;for(let L=0,V=T.length;L<V;L++){let G=T[L];if(M(G)&&G.mipmapsAutoUpdate===!0){let P=w(E),z=n.get(G).__webglTexture;t.bindTexture(P,z),y(P),t.unbindTexture()}}}let re=[];function B(E){if(E.samples>0){if(N(E)===!1){let T=E.textures,L=E.width,V=E.height,G=i.COLOR_BUFFER_BIT,P=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=n.get(E),W=T.length>1;if(W)for(let ae=0;ae<T.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,z.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglFramebuffer);for(let ae=0;ae<T.length;ae++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(G|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(G|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,z.__webglColorRenderbuffer[ae]);let ce=n.get(T[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,L,V,0,0,L,V,G,i.NEAREST),l===!0&&(re.length=0,re.push(i.COLOR_ATTACHMENT0+ae),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&re.push(P),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let ae=0;ae<T.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,z.__webglColorRenderbuffer[ae]);let ce=n.get(T[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let T=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function q(E){return Math.min(s.maxSamples,E.samples)}function N(E){let T=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function te(E){let T=o.render.frame;u.get(E)!==T&&(u.set(E,T),E.update())}function $(E,T){let L=E.colorSpace,V=E.format,G=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||L!==mo&&L!==Nn&&(ct.getTransfer(L)===Mt?(V!==Sn||G!==jt)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",L)),T}function oe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Te,this.resetTextureUnits=ne,this.getTextureUnits=le,this.setTextureUnits=fe,this.setTexture2D=ye,this.setTexture2DArray=Ee,this.setTexture3D=me,this.setTextureCube=_e,this.rebindTextures=Ce,this.setupRenderTarget=J,this.updateRenderTargetMipmap=A,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=N,this.dispose=j}function ty(i,e){function t(n,s=Nn){let r,o=ct.getTransfer(s);if(n===jt)return i.UNSIGNED_BYTE;if(n===Ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yu)return i.BYTE;if(n===Zu)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===Fl)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===ju)return i.ALPHA;if(n===Qu)return i.RGB;if(n===Sn)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===ki)return i.RED;if(n===zl)return i.RED_INTEGER;if(n===is)return i.RG;if(n===kl)return i.RG_INTEGER;if(n===Vl)return i.RGBA_INTEGER;if(n===Zo||n===Jo||n===Ko||n===jo)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gl||n===Hl||n===Wl||n===Xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ql||n===Yl||n===Zl||n===Jl||n===Kl||n===Qo||n===jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ql||n===Yl)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jl)return r.COMPRESSED_R11_EAC;if(n===Kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qo)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ql||n===$l||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===uc||n===hc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ql)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$l)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ic)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ac)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===dc||n===pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fc)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mc||n===gc||n===$o||n===xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iy=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:ny,fragmentShader:iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends mi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new Ah,g={},v=t.getContextAttributes(),M=null,y=null,w=[],S=[],x=new Re,b=null,I=null,R=new Vt;R.viewport=new gt;let F=new Vt;F.viewport=new gt;let O=[R,F],U=new Ll,k=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ye=w[K];return ye===void 0&&(ye=new yr,w[K]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(K){let ye=w[K];return ye===void 0&&(ye=new yr,w[K]=ye),ye.getGripSpace()},this.getHand=function(K){let ye=w[K];return ye===void 0&&(ye=new yr,w[K]=ye),ye.getHandSpace()};function se(K){let ye=S.indexOf(K.inputSource);if(ye===-1)return;let Ee=w[ye];Ee!==void 0&&(Ee.update(K.inputSource,K.frame,c||o),Ee.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",se),s.removeEventListener("selectstart",se),s.removeEventListener("selectend",se),s.removeEventListener("squeeze",se),s.removeEventListener("squeezestart",se),s.removeEventListener("squeezeend",se),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ie);for(let K=0;K<w.length;K++){let ye=S[K];ye!==null&&(S[K]=null,w[K].disconnect(ye))}k=null,j=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(M),d=null,h=null,f=null,s=null,y=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),I!==null){let K=I.camera;K.fov=I.fov,K.zoom=I.zoom,K.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",se),s.addEventListener("selectstart",se),s.addEventListener("selectend",se),s.addEventListener("squeeze",se),s.addEventListener("squeezestart",se),s.addEventListener("squeezeend",se),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ie),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,me=null,_e=null;v.depth&&(_e=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?yi:pi,me=v.stencil?Os:Un);let Ae={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Ae),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Qt(h.textureWidth,h.textureHeight,{format:Sn,type:jt,depthTexture:new oi(h.textureWidth,h.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Qt(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Te.setContext(s),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(K){for(let ye=0;ye<K.removed.length;ye++){let Ee=K.removed[ye],me=S.indexOf(Ee);me>=0&&(S[me]=null,w[me].disconnect(Ee))}for(let ye=0;ye<K.added.length;ye++){let Ee=K.added[ye],me=S.indexOf(Ee);if(me===-1){for(let Ae=0;Ae<w.length;Ae++)if(Ae>=S.length){S.push(Ee),me=Ae;break}else if(S[Ae]===null){S[Ae]=Ee,me=Ae;break}if(me===-1)break}let _e=w[me];_e&&_e.connect(Ee)}}function Q(K,ye){ye===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ye.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ye=K.near,Ee=K.far;m.texture!==null&&(m.depthNear>0&&(ye=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),U.near=F.near=R.near=ye,U.far=F.far=R.far=Ee,(k!==U.near||j!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),k=U.near,j=U.far),U.layers.mask=K.layers.mask|6,R.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;let me=K.parent,_e=U.cameras;Q(U,me);for(let Ae=0;Ae<_e.length;Ae++)Q(_e[Ae],me);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&K.isPerspectiveCamera&&(I={camera:K,fov:K.fov,zoom:K.zoom}),ne(K,U,me)};function ne(K,ye,Ee){Ee===null?K.matrix.copy(ye.matrixWorld):(K.matrix.copy(Ee.matrixWorld),K.matrix.invert(),K.matrix.multiply(ye.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ye.projectionMatrix),K.projectionMatrixInverse.copy(ye.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=gr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(K){return g[K]};let le=null;function fe(K,ye){if(u=ye.getViewerPose(c||o),p=ye,u!==null){let Ee=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let me=!1;Ee.length!==U.cameras.length&&(U.cameras.length=0,me=!0);for(let Ne=0;Ne<Ee.length;Ne++){let Ze=Ee[Ne],Ge=null;if(d!==null)Ge=d.getViewport(Ze);else{let ot=f.getViewSubImage(h,Ze);Ge=ot.viewport,Ne===0&&(e.setRenderTargetTextures(y,ot.colorTexture,ot.depthStencilTexture),e.setRenderTarget(y))}let Xe=O[Ne];Xe===void 0&&(Xe=new Vt,Xe.layers.enable(Ne),Xe.viewport=new gt,O[Ne]=Xe),Xe.matrix.fromArray(Ze.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Ze.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),Ne===0&&(U.matrix.copy(Xe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),me===!0&&U.cameras.push(Xe)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Ne=f.getDepthInformation(Ee[0]);Ne&&Ne.isValid&&Ne.texture&&m.init(Ne,s.renderState)}if(_e&&_e.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let Ne=0;Ne<Ee.length;Ne++){let Ze=Ee[Ne].camera;if(Ze){let Ge=g[Ze];Ge||(Ge=new Ao,g[Ze]=Ge);let Xe=f.getCameraImage(Ze);Ge.sourceTexture=Xe}}}}for(let Ee=0;Ee<w.length;Ee++){let me=S[Ee],_e=w[Ee];me!==null&&_e!==void 0&&_e.update(me,ye,c||o)}le&&le(K,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),p=null}let Te=new cp;Te.setAnimationLoop(fe),this.setAnimationLoop=function(K){le=K},this.dispose=function(){}}},sy=new Qe,yp=new nt;yp.set(-1,0,0,0,1,0,0,0,1);function ry(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,lh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===en&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===en&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(sy.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(yp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function oy(i,e,t,n){let s={},r={};function o(v,M){let y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,M){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let w=M.program;n.updateUBOMapping(v,w);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let M=i.createBuffer(),y=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],y=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,x=y.length;S<x;S++){let b=y[S];if(Array.isArray(b))for(let I=0,R=b.length;I<R;I++)u(b[I],S,I,w);else u(b,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,M,y,w){if(h(v,M,y,w)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let I=0;I<x.length;I++){let R=x[I],F=_(R,!0);f(R,v.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function f(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function h(v,M,y,w){let S=v.value,x=M+"_"+y;if(Array.isArray(S)){w[x]===void 0&&(w[x]=[]);let b=w[x],I=!1;for(let R=0;R<S.length;R++)d(S[R],b,R)===!0&&(I=!0);return I}return d(S,w,x)}function d(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let w=M[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let M=v.uniforms,y=0,w=16;for(let x=0,b=M.length;x<b;x++){let I=Array.isArray(M[x])?M[x]:[M[x]];for(let R=0,F=I.length;R<F;R++){let O=I[R],U=Array.isArray(O.value)?O.value:[O.value],k=Array.isArray(M[x])||Array.isArray(O.value),j=y;for(let X=0,ie=U.length;X<ie;X++){let Q=U[X],ne=_(Q,k),le=y%w,fe=le%ne.boundary,Te=le+fe;y+=fe,Te!==0&&w-Te<ne.storage&&(y+=w-Te),X===0&&(j=y),y+=ne.storage}let se=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new se((y-j)/Float32Array.BYTES_PER_ELEMENT),O.__offset=j}}let S=y%w;return S>0&&(y+=w-S),v.__size=y,v.__cache={},this}function _(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):je("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var ay=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function ly(){return Mi===null&&(Mi=new Ot(ay,16,16,is,dn),Mi.name="DFG_LUT",Mi.minFilter=ht,Mi.magFilter=ht,Mi.wrapS=di,Mi.wrapT=di,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var Dr=class{constructor(e={}){let{canvas:t=Id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=jt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,m=new Set([Vl,kl,zl]),g=new Set([jt,Un,Pr,Os,Ol,Bl]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,x=[],b=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,O=null,U=null,k=null,j=null;this._outputColorSpace=kt;let se=0,X=0,ie=null,Q=-1,ne=null,le=new gt,fe=new gt,Te=null,K=new Fe(0),ye=0,Ee=t.width,me=t.height,_e=1,Ae=null,Pe=null,Ne=new gt(0,0,Ee,me),Ze=new gt(0,0,Ee,me),Ge=!1,Xe=new Hn,ot=new dl,it=!1,pt=!1,Z=new Qe,xe=new H,Me=new gt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function J(){return ie===null?_e:1}let A=n;function re(C,ee){return t.getContext(C,ee)}let B,q,N,te,$,oe,E,T,L,V,G,P,z,W,Y,ae,ce,D,ue,ge,Se,ve,we;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),A===null){let ee="webgl2";if(A=re(ee,C),A===null)throw re(ee)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(C){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),$e("WebGLRenderer: "+C.message),C}function ze(){B=new yv(A),B.init(),Se=new ty(A,B),q=new lv(A,B,e,Se),N=new $2(A,B),q.reversedDepthBuffer&&h&&N.buffers.depth.setReversed(!0),U=A.createFramebuffer(),k=A.createFramebuffer(),j=A.createFramebuffer(),te=new bv(A),$=new z2,oe=new ey(A,B,N,$,q,Se,te),E=new vv(R),T=new Mg(A),ve=new ov(A,T),L=new _v(A,T,te,ve),V=new wv(A,L,T,ve,te),D=new Sv(A,q,oe),Y=new cv($),G=new B2(R,E,B,q,ve,Y),P=new ry(R,$),z=new V2,W=new Y2(B),ce=new rv(R,E,N,V,p,l),ae=new Q2(R,V,q),we=new oy(A,te,q,N),ue=new av(A,B,te),ge=new Mv(A,B,te),te.programs=G.programs,R.capabilities=q,R.extensions=B,R.properties=$,R.renderLists=z,R.shadowMap=ae,R.state=N,R.info=te}_!==jt&&(I=new Av(_,t.width,t.height,a,s,r));let he=new Eh(R,A);this.xr=he,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let C=B.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=B.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(C){C===void 0||C===_e||(_e=C,this.setSize(Ee,me,!1))},this.getSize=function(C){return C.set(Ee,me)},this.setSize=function(C,ee,be=!0){if(he.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=C,me=ee,t.width=Math.floor(C*_e),t.height=Math.floor(ee*_e),be===!0&&(t.style.width=C+"px",t.style.height=ee+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,C,ee)},this.getDrawingBufferSize=function(C){return C.set(Ee*_e,me*_e).floor()},this.setDrawingBufferSize=function(C,ee,be){Ee=C,me=ee,_e=be,t.width=Math.floor(C*be),t.height=Math.floor(ee*be),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,C,ee)},this.setEffects=function(C){if(_===jt){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let ee=0;ee<C.length;ee++)if(C[ee].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(le)},this.getViewport=function(C){return C.copy(Ne)},this.setViewport=function(C,ee,be,de){C.isVector4?Ne.set(C.x,C.y,C.z,C.w):Ne.set(C,ee,be,de),N.viewport(le.copy(Ne).multiplyScalar(J()).round())},this.getScissor=function(C){return C.copy(Ze)},this.setScissor=function(C,ee,be,de){C.isVector4?Ze.set(C.x,C.y,C.z,C.w):Ze.set(C,ee,be,de),N.scissor(fe.copy(Ze).multiplyScalar(J()).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(C){N.setScissorTest(Ge=C)},this.setOpaqueSort=function(C){Ae=C},this.setTransparentSort=function(C){Pe=C},this.getClearColor=function(C){return C.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor(...arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha(...arguments)},this.clear=function(C=!0,ee=!0,be=!0){let de=0;if(C){let pe=!1;if(ie!==null){let De=ie.texture.format;pe=m.has(De)}if(pe){let De=ie.texture.type,He=g.has(De),Ue=ce.getClearColor(),Be=ce.getClearAlpha(),Ke=Ue.r,et=Ue.g,lt=Ue.b;He?(v[0]=Ke,v[1]=et,v[2]=lt,v[3]=Be,A.clearBufferuiv(A.COLOR,0,v)):(M[0]=Ke,M[1]=et,M[2]=lt,M[3]=Be,A.clearBufferiv(A.COLOR,0,M))}else de|=A.COLOR_BUFFER_BIT}ee&&(de|=A.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),be&&(de|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),de!==0&&A.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),O=C},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),I!==null&&I.dispose(),ce.dispose(),z.dispose(),W.dispose(),oe.dispose(),$.dispose(),E.dispose(),V.dispose(),L.dispose(),ve.dispose(),we.dispose(),G.dispose(),he.dispose(),he.removeEventListener("sessionstart",Jr),he.removeEventListener("sessionend",ps),ci.stop()};function qe(C){C.preventDefault(),vo("WebGLRenderer: Context Lost."),F=!0}function ke(){vo("WebGLRenderer: Context Restored."),F=!1;let C=te.autoReset,ee=ae.enabled,be=ae.autoUpdate,de=ae.needsUpdate,pe=ae.type;ze(),te.autoReset=C,ae.enabled=ee,ae.autoUpdate=be,ae.needsUpdate=de,ae.type=pe}function Ie(C){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function tt(C){let ee=C.target;ee.removeEventListener("dispose",tt),St(ee)}function St(C){Dt(C),$.remove(C)}function Dt(C){let ee=$.get(C).programs;ee!==void 0&&(ee.forEach(function(be){G.releaseProgram(be)}),(C.isShaderMaterial||C.isNodeMaterial)&&G.releaseShaderCache(C))}this.renderBufferDirect=function(C,ee,be,de,pe,De){ee===null&&(ee=Le);let He=pe.isMesh&&pe.matrixWorld.determinantAffine()<0,Ue=Vm(C,ee,be,de,pe);N.setMaterial(de,He);let Be=be.index,Ke=1;if(de.wireframe===!0){if(Be=L.getWireframeAttribute(be),Be===void 0)return;Ke=2}let et=be.drawRange,lt=be.attributes.position,Ye=et.start*Ke,at=(et.start+et.count)*Ke;De!==null&&(Ye=Math.max(Ye,De.start*Ke),at=Math.min(at,(De.start+De.count)*Ke)),Be!==null?(Ye=Math.max(Ye,0),at=Math.min(at,Be.count)):lt!=null&&(Ye=Math.max(Ye,0),at=Math.min(at,lt.count));let Bt=at-Ye;if(Bt<0||Bt===1/0)return;ve.setup(pe,de,Ue,be,Be);let Ct,Tt=ue;if(Be!==null&&(Ct=T.get(Be),Tt=ge,Tt.setIndex(Ct)),pe.isMesh)de.wireframe===!0?(N.setLineWidth(de.wireframeLinewidth*J()),Tt.setMode(A.LINES)):Tt.setMode(A.TRIANGLES);else if(pe.isLine){let tn=de.linewidth;tn===void 0&&(tn=1),N.setLineWidth(tn*J()),pe.isLineSegments?Tt.setMode(A.LINES):pe.isLineLoop?Tt.setMode(A.LINE_LOOP):Tt.setMode(A.LINE_STRIP)}else pe.isPoints?Tt.setMode(A.POINTS):pe.isSprite&&Tt.setMode(A.TRIANGLES);if(pe.isBatchedMesh)if(B.get("WEBGL_multi_draw"))Tt.renderMultiDraw(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount);else{let tn=pe._multiDrawStarts,We=pe._multiDrawCounts,un=pe._multiDrawCount,vt=Be?T.get(Be).bytesPerElement:1,ms=$.get(de).currentProgram.getUniforms();for(let nn=0;nn<un;nn++)ms.setValue(A,"_gl_DrawID",nn),Tt.render(tn[nn]/vt,We[nn])}else if(pe.isInstancedMesh)Tt.renderInstances(Ye,Bt,pe.count);else if(be.isInstancedBufferGeometry){let tn=be._maxInstanceCount!==void 0?be._maxInstanceCount:1/0,We=Math.min(be.instanceCount,tn);Tt.renderInstances(Ye,Bt,We)}else Tt.render(Ye,Bt)};function Wt(C,ee,be,de){O!==null&&C.isNodeMaterial&&O.setObject(de,C),it===!0&&Y.setState(C,be,!1),C.transparent===!0&&C.side===Yt&&C.forceSinglePass===!1?(C.side=en,C.needsUpdate=!0,Kr(C,ee,de),C.side=ts,C.needsUpdate=!0,Kr(C,ee,de),C.side=Yt):Kr(C,ee,de)}this.compile=function(C,ee,be=null){be===null&&(be=C),O!==null&&O.renderStart(C,ee,be),S=W.get(be),S.init(ee),b.push(S),be.traverseVisible(function(pe){pe.isLight&&pe.layers.test(ee.layers)&&(S.pushLight(pe),pe.castShadow&&S.pushShadow(pe))}),C!==be&&C.traverseVisible(function(pe){pe.isLight&&pe.layers.test(ee.layers)&&(S.pushLight(pe),pe.castShadow&&S.pushShadow(pe))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),pt=this.localClippingEnabled,it=Y.init(this.clippingPlanes,pt),it===!0&&Y.setGlobalState(this.clippingPlanes,ee),O!==null&&ae.render(S.state.shadowsArray,be,ee);let de=new Set;return C.traverse(function(pe){if(!(pe.isMesh||pe.isPoints||pe.isLine||pe.isSprite))return;let De=pe.material;if(De)if(Array.isArray(De))for(let He=0;He<De.length;He++){let Ue=De[He];Wt(Ue,be,ee,pe),de.add(Ue)}else Wt(De,be,ee,pe),de.add(De)}),S=b.pop(),O!==null&&O.renderEnd(),de},this.compileAsync=function(C,ee,be=null){let de=this.compile(C,ee,be);return new Promise(pe=>{function De(){if(de.forEach(function(He){let Be=$.get(He).currentProgram;(Be===void 0||Be.isReady())&&de.delete(He)}),de.size===0){pe(C);return}setTimeout(De,10)}B.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let Ei=null;function Hi(C){Ei&&Ei(C)}function Jr(){ci.stop()}function ps(){ci.start()}let ci=new cp;ci.setAnimationLoop(Hi),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(C){Ei=C,he.setAnimationLoop(C),C===null?ci.stop():ci.start()},he.addEventListener("sessionstart",Jr),he.addEventListener("sessionend",ps),this.render=function(C,ee){if(ee!==void 0&&ee.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(C,ee);let be=he.enabled===!0&&he.isPresenting===!0,de=I!==null&&(ie===null||be)&&I.begin(R,ie);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(ee),ee=he.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,ee,ie),S=W.get(C,b.length),S.init(ee),S.state.textureUnits=oe.getTextureUnits(),b.push(S),Z.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),ee.isArrayCamera?ot.setFromArrayCamera(ee):Xe.setFromProjectionMatrix(Z,kn,ee.reversedDepth),pt=this.localClippingEnabled,it=Y.init(this.clippingPlanes,pt),w=z.get(C,x.length),w.init(),x.push(w),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let He=R.xr.getDepthSensingMesh();He!==null&&qs(He,ee,-1/0,R.sortObjects)}qs(C,ee,0,R.sortObjects),w.finish(),O!==null&&O.updateLights(S.state.lightsArray),R.sortObjects===!0&&w.sort(Ae,Pe),Ce=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Ce&&ce.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),it===!0&&Y.beginShadows();let pe=S.state.shadowsArray;if(ae.render(pe,C,ee),it===!0&&Y.endShadows(),(de&&I.hasRenderPass())===!1){let He=w.opaque,Ue=w.transmissive;if(S.setupLights(),ee.isArrayCamera){let Be=ee.cameras;if(Ue.length>0)for(let Ke=0,et=Be.length;Ke<et;Ke++){let lt=Be[Ke];Qh(He,Ue,C,lt)}Ce&&ce.render(C);for(let Ke=0,et=Be.length;Ke<et;Ke++){let lt=Be[Ke];jh(w,C,lt,lt.viewport)}}else Ue.length>0&&Qh(He,Ue,C,ee),Ce&&ce.render(C),jh(w,C,ee)}ie!==null&&X===0&&(oe.updateMultisampleRenderTarget(ie),oe.updateRenderTargetMipmap(ie)),de&&I.end(R),C.isScene===!0&&C.onAfterRender(R,C,ee),ve.resetDefaultState(),Q=-1,ne=null,b.pop(),b.length>0?(S=b[b.length-1],oe.setTextureUnits(S.state.textureUnits),it===!0&&Y.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,O!==null&&O.renderEnd()};function qs(C,ee,be,de){if(C.visible===!1)return;if(C.layers.test(ee.layers)){if(C.isGroup)be=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(ee);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let He=ee.isArrayCamera?ot:Xe;if(!C.frustumCulled||C.intersectsFrustum(He)){de&&Me.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Z);let Ue=V.update(C),Be=C.material;Be.visible&&w.push(C,Ue,Be,be,Me.z,null,ee)}}else if(C.isMesh||C.isLine||C.isPoints){let He=ee.isArrayCamera?ot:Xe;if(!C.frustumCulled||C.intersectsFrustum(He)){let Ue=V.update(C),Be=C.material;if(de&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Me.copy(C.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Me.copy(Ue.boundingSphere.center)),Me.applyMatrix4(C.matrixWorld).applyMatrix4(Z)),Array.isArray(Be)){let Ke=Ue.groups;for(let et=0,lt=Ke.length;et<lt;et++){let Ye=Ke[et],at=Be[Ye.materialIndex];at&&at.visible&&w.push(C,Ue,at,be,Me.z,Ye,ee)}}else Be.visible&&w.push(C,Ue,Be,be,Me.z,null,ee)}}}let De=C.children;for(let He=0,Ue=De.length;He<Ue;He++)qs(De[He],ee,be,de)}function jh(C,ee,be,de){let{opaque:pe,transmissive:De,transparent:He}=C;S.setupLightsView(be),it===!0&&Y.setGlobalState(R.clippingPlanes,be),de&&N.viewport(le.copy(de)),pe.length>0&&_a(pe,ee,be),De.length>0&&_a(De,ee,be),He.length>0&&_a(He,ee,be),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function Qh(C,ee,be,de){if((be.isScene===!0?be.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[de.id]===void 0){let Ye=B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[de.id]=new Qt(1,1,{generateMipmaps:!0,type:Ye?dn:jt,minFilter:Ut,samples:Math.max(4,q.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let De=S.state.transmissionRenderTarget[de.id],He=de.viewport||le;De.setSize(He.z*R.transmissionResolutionScale,He.w*R.transmissionResolutionScale);let Ue=R.getRenderTarget(),Be=R.getActiveCubeFace(),Ke=R.getActiveMipmapLevel();R.setRenderTarget(De),R.getClearColor(K),ye=R.getClearAlpha(),ye<1&&R.setClearColor(16777215,.5),R.clear(),Ce&&ce.render(be);let et=R.toneMapping;R.toneMapping=Xn;let lt=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),S.setupLightsView(de),it===!0&&Y.setGlobalState(R.clippingPlanes,de),_a(C,be,de),oe.updateMultisampleRenderTarget(De),oe.updateRenderTargetMipmap(De),B.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let at=0,Bt=ee.length;at<Bt;at++){let Ct=ee[at],{object:Tt,geometry:tn,material:We,group:un}=Ct;if(We.side===Yt&&Tt.layers.test(de.layers)){let vt=We.side;We.side=en,We.needsUpdate=!0,$h(Tt,be,de,tn,We,un),We.side=vt,We.needsUpdate=!0,Ye=!0}}Ye===!0&&(oe.updateMultisampleRenderTarget(De),oe.updateRenderTargetMipmap(De))}R.setRenderTarget(Ue,Be,Ke),R.setClearColor(K,ye),lt!==void 0&&(de.viewport=lt),R.toneMapping=et}function _a(C,ee,be){let de=ee.isScene===!0?ee.overrideMaterial:null;for(let pe=0,De=C.length;pe<De;pe++){let He=C[pe],{object:Ue,geometry:Be,group:Ke}=He,et=He.material;et.allowOverride===!0&&de!==null&&(et=de),Ue.layers.test(be.layers)&&$h(Ue,ee,be,Be,et,Ke)}}function $h(C,ee,be,de,pe,De){O!==null&&pe.isNodeMaterial&&O.setObject(C,pe),C.onBeforeRender(R,ee,be,de,pe,De),C.modelViewMatrix.multiplyMatrices(be.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),pe.onBeforeRender(R,ee,be,de,C,De),pe.transparent===!0&&pe.side===Yt&&pe.forceSinglePass===!1?(pe.side=en,pe.needsUpdate=!0,R.renderBufferDirect(be,ee,de,pe,C,De),pe.side=ts,pe.needsUpdate=!0,R.renderBufferDirect(be,ee,de,pe,C,De),pe.side=Yt):R.renderBufferDirect(be,ee,de,pe,C,De),C.onAfterRender(R,ee,be,de,pe,De)}function ef(C){let ee=0;for(let be of C)be.texture!==null&&ee++;return ee}function Kr(C,ee,be){ee.isScene!==!0&&(ee=Le);let de=$.get(C),pe=S.state.lights,De=S.state.shadowsArray,He=pe.state.version,Ue=G.getParameters(C,pe.state,De,ee,be,S.state.lightProbeGridArray),Be=G.getProgramCacheKey(Ue),Ke=de.programs;de.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?ee.environment:null,de.fog=ee.fog;let et=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;de.envMap=E.get(C.envMap||de.environment,et),de.envMapRotation=de.environment!==null&&C.envMap===null?ee.environmentRotation:C.envMapRotation,Ke===void 0&&(C.addEventListener("dispose",tt),Ke=new Map,de.programs=Ke,de.programVariants=new Map);let lt=Ke.get(Be);if(lt!==void 0){if(de.currentProgram===lt&&de.lightsStateVersion===He)return nf(C,Ue),lt}else Ue.uniforms=G.getUniforms(C),O!==null&&C.isNodeMaterial&&O.build(C,be,Ue),C.onBeforeCompile(Ue,R),lt=G.acquireProgram(Ue,Be),Ke.set(Be,lt),de.uniforms=Ue.uniforms;let Ye=de.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ye.clippingPlanes=Y.uniform),nf(C,Ue),de.needsLights=Hm(C),de.lightsStateVersion=He,de.needsLights&&(Ye.ambientLightColor.value=pe.state.ambient,Ye.sunLights.value=pe.state.sun,Ye.sunLightShadows.value=pe.state.sunShadow,Ye.directionalLights.value=pe.state.directional,Ye.directionalLightShadows.value=pe.state.directionalShadow,Ye.spotLights.value=pe.state.spot,Ye.spotLightShadows.value=pe.state.spotShadow,Ye.rectAreaLights.value=pe.state.rectArea,Ye.ltc_1.value=pe.state.rectAreaLTC1,Ye.ltc_2.value=pe.state.rectAreaLTC2,Ye.pointLights.value=pe.state.point,Ye.pointLightShadows.value=pe.state.pointShadow,Ye.hemisphereLights.value=pe.state.hemi,Ye.sunShadowMatrix.value=pe.state.sunShadowMatrix,Ye.sunShadowCascade.value=pe.state.sunShadowCascade,Ye.directionalShadowMatrix.value=pe.state.directionalShadowMatrix,Ye.spotLightMatrix.value=pe.state.spotLightMatrix,Ye.spotLightMap.value=pe.state.spotLightMap,Ye.pointShadowMatrix.value=pe.state.pointShadowMatrix),de.numLightProbeGrids=ef(S.state.lightProbeGridArray),de.currentProgram=lt,de.uniformsList=null,lt}function km(C,ee,be,de,pe){let De=$.get(C),He=De.currentProgram.id+","+de+","+pe,Ue=De.programVariants.get(He);return Ue===void 0?(Ue=Kr(C,ee,be),De.programVariants.set(He,Ue)):(De.currentProgram=Ue,De.uniformsList=null,De.outputColorSpace=de,De.toneMapping=pe),Ue}function tf(C){if(C.uniformsList===null){let ee=C.currentProgram.getUniforms();C.uniformsList=Lr.seqWithValue(ee.seq,C.uniforms)}return C.uniformsList}function nf(C,ee){let be=$.get(C);be.outputColorSpace=ee.outputColorSpace,be.batching=ee.batching,be.batchingColor=ee.batchingColor,be.instancing=ee.instancing,be.instancingColor=ee.instancingColor,be.instancingMorph=ee.instancingMorph,be.skinning=ee.skinning,be.morphTargets=ee.morphTargets,be.morphNormals=ee.morphNormals,be.morphColors=ee.morphColors,be.morphTargetsCount=ee.morphTargetsCount,be.numClippingPlanes=ee.numClippingPlanes,be.numIntersection=ee.numClipIntersection,be.vertexAlphas=ee.vertexAlphas,be.vertexTangents=ee.vertexTangents,be.toneMapping=ee.toneMapping}function Vm(C,ee,be,de,pe){ee.isScene!==!0&&(ee=Le),oe.resetTextureUnits();let De=ee.fog,He=de.isMeshStandardMaterial||de.isMeshLambertMaterial||de.isMeshPhongMaterial?ee.environment:null,Ue=ie===null?R.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:ct.workingColorSpace,Be=de.isMeshStandardMaterial||de.isMeshLambertMaterial&&!de.envMap||de.isMeshPhongMaterial&&!de.envMap,Ke=E.get(de.envMap||He,Be),et=de.vertexColors===!0&&!!be.attributes.color&&be.attributes.color.itemSize===4,lt=!!be.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),Ye=!!be.morphAttributes.position,at=!!be.morphAttributes.normal,Bt=!!be.morphAttributes.color,Ct=Xn;de.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ct=R.toneMapping);let Tt=be.morphAttributes.position||be.morphAttributes.normal||be.morphAttributes.color,tn=Tt!==void 0?Tt.length:0,We=$.get(de),un=S.state.lights;if(it===!0&&(pt===!0||C!==ne)){let It=C===ne&&de.id===Q;Y.setState(de,C,It)}let vt=!1,ms=!1;de.version===We.__version?We.needsLights&&We.lightsStateVersion!==un.state.version||pe.isBatchedMesh&&We.batching===!1||!pe.isBatchedMesh&&We.batching===!0||pe.isBatchedMesh&&We.batchingColor===!0&&pe._colorsTexture===null||pe.isBatchedMesh&&We.batchingColor===!1&&pe._colorsTexture!==null||pe.isInstancedMesh&&We.instancing===!1||!pe.isInstancedMesh&&We.instancing===!0||pe.isSkinnedMesh&&We.skinning===!1||!pe.isSkinnedMesh&&We.skinning===!0||pe.isInstancedMesh&&We.instancingColor===!0&&pe.instanceColor===null||pe.isInstancedMesh&&We.instancingColor===!1&&pe.instanceColor!==null||pe.isInstancedMesh&&We.instancingMorph===!0&&pe.morphTexture===null||pe.isInstancedMesh&&We.instancingMorph===!1&&pe.morphTexture!==null||We.envMap!==Ke||de.fog===!0&&We.fog!==De||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Y.numPlanes||We.numIntersection!==Y.numIntersection)||We.vertexAlphas!==et||We.vertexTangents!==lt||We.morphTargets!==Ye||We.morphNormals!==at||We.morphColors!==Bt||We.morphTargetsCount!==tn||We.numLightProbeGrids!==ef(S.state.lightProbeGridArray)?vt=!0:(We.outputColorSpace!==Ue||We.toneMapping!==Ct)&&(ms=!0):(vt=!0,We.__version=de.version);let nn=We.currentProgram;(vt===!0||ms===!0)&&(nn=ms===!0?km(de,ee,pe,Ue,Ct):Kr(de,ee,pe),O&&de.isNodeMaterial&&O.onUpdateProgram(de,nn,We));let Ma=!1,Wi=!1,gs=!1,mt=nn.getUniforms(),Kt=We.uniforms;if(N.useProgram(nn.program)&&(Ma=!0,Wi=!0,gs=!0),de.id!==Q&&(Q=de.id,Wi=!0),Ma||ne!==C){N.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),mt.setValue(A,"projectionMatrix",C.projectionMatrix),mt.setValue(A,"viewMatrix",C.matrixWorldInverse);let Xt=mt.map.cameraPosition;Xt!==void 0&&Xt.setValue(A,xe.setFromMatrixPosition(C.matrixWorld)),q.logarithmicDepthBuffer&&mt.setValue(A,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&mt.setValue(A,"isOrthographic",C.isOrthographicCamera===!0),ne!==C&&(ne=C,Wi=!0,gs=!0)}if(We.needsLights&&(un.state.sunShadowMap.length>0&&mt.setValue(A,"sunShadowMap",un.state.sunShadowMap,oe),un.state.directionalShadowMap.length>0&&mt.setValue(A,"directionalShadowMap",un.state.directionalShadowMap,oe),un.state.spotShadowMap.length>0&&mt.setValue(A,"spotShadowMap",un.state.spotShadowMap,oe),un.state.pointShadowMap.length>0&&mt.setValue(A,"pointShadowMap",un.state.pointShadowMap,oe)),pe.isSkinnedMesh){mt.setOptional(A,pe,"bindMatrix"),mt.setOptional(A,pe,"bindMatrixInverse");let It=pe.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),mt.setValue(A,"boneTexture",It.boneTexture,oe))}pe.isBatchedMesh&&(mt.setOptional(A,pe,"batchingTexture"),mt.setValue(A,"batchingTexture",pe._matricesTexture,oe),mt.setOptional(A,pe,"batchingIdTexture"),mt.setValue(A,"batchingIdTexture",pe._indirectTexture,oe),mt.setOptional(A,pe,"batchingColorTexture"),pe._colorsTexture!==null&&mt.setValue(A,"batchingColorTexture",pe._colorsTexture,oe));let Qn=be.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&D.update(pe,be,nn),(Wi||We.receiveShadow!==pe.receiveShadow)&&(We.receiveShadow=pe.receiveShadow,mt.setValue(A,"receiveShadow",pe.receiveShadow)),(de.isMeshStandardMaterial||de.isMeshLambertMaterial||de.isMeshPhongMaterial)&&de.envMap===null&&ee.environment!==null&&(Kt.envMapIntensity.value=ee.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=ly()),Wi){if(mt.setValue(A,"toneMappingExposure",R.toneMappingExposure),We.needsLights&&Gm(Kt,gs),De&&de.fog===!0&&P.refreshFogUniforms(Kt,De),P.refreshMaterialUniforms(Kt,de,_e,me,S.state.transmissionRenderTarget[C.id]),We.needsLights&&We.numLightProbeGrids>0){let It=y,Xt=0;for(let ui of S.state.lightProbeGridArray)ui.texture!==null&&(It.textures[Xt]=ui.texture,It.min[Xt]=ui.boundingBox.min,It.max[Xt]=ui.boundingBox.max,It.resolution[Xt]=ui.resolution,It.intensity[Xt]=ui.intensity,Xt++);for(let ui in It)It[ui].length=Xt;Kt.probesSH.value=It.textures,Kt.probesMin.value=It.min,Kt.probesMax.value=It.max,Kt.probesResolution.value=It.resolution,Kt.probesIntensity.value=It.intensity}Lr.upload(A,tf(We),Kt,oe)}if(de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(Lr.upload(A,tf(We),Kt,oe),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&mt.setValue(A,"center",pe.center),mt.setValue(A,"modelViewMatrix",pe.modelViewMatrix),mt.setValue(A,"normalMatrix",pe.normalMatrix),mt.setValue(A,"modelMatrix",pe.matrixWorld),de.uniformsGroups!==void 0){let It=de.uniformsGroups;for(let Xt=0,ui=It.length;Xt<ui;Xt++){let rf=It[Xt];we.update(rf,nn),we.bind(rf,nn)}}return nn}function Gm(C,ee){C.ambientLightColor.needsUpdate=ee,C.sunLights.needsUpdate=ee,C.sunLightShadows.needsUpdate=ee,C.directionalLights.needsUpdate=ee,C.directionalLightShadows.needsUpdate=ee,C.pointLights.needsUpdate=ee,C.pointLightShadows.needsUpdate=ee,C.spotLights.needsUpdate=ee,C.spotLightShadows.needsUpdate=ee,C.rectAreaLights.needsUpdate=ee,C.hemisphereLights.needsUpdate=ee}function Hm(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(C,ee,be){let de=$.get(C);de.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),$.get(C.texture).__webglTexture=ee,$.get(C.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:be,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,ee){let be=$.get(C);be.__webglFramebuffer=ee,be.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(C,ee=0,be=0){ie=C,se=ee,X=be;let de=null,pe=!1,De=!1;if(C){let Ue=$.get(C);if(Ue.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(A.FRAMEBUFFER,Ue.__webglFramebuffer),le.copy(C.viewport),fe.copy(C.scissor),Te=C.scissorTest,N.viewport(le),N.scissor(fe),N.setScissorTest(Te),Q=-1;return}else if(Ue.__webglFramebuffer===void 0)oe.setupRenderTarget(C);else if(Ue.__hasExternalTextures)oe.rebindTextures(C,$.get(C.texture).__webglTexture,$.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let et=C.depthTexture;if(Ue.__boundDepthTexture!==et){if(et!==null&&$.has(et)&&(C.width!==et.image.width||C.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(C)}}let Be=C.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(De=!0);let Ke=$.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ke[ee])?de=Ke[ee][be]:de=Ke[ee],pe=!0):C.samples>0&&oe.useMultisampledRTT(C)===!1?de=$.get(C).__webglMultisampledFramebuffer:Array.isArray(Ke)?de=Ke[be]:de=Ke,le.copy(C.viewport),fe.copy(C.scissor),Te=C.scissorTest}else le.copy(Ne).multiplyScalar(_e).round(),fe.copy(Ze).multiplyScalar(_e).round(),Te=Ge;if(be!==0&&(de=U),N.bindFramebuffer(A.FRAMEBUFFER,de)&&N.drawBuffers(C,de),N.viewport(le),N.scissor(fe),N.setScissorTest(Te),pe){let Ue=$.get(C.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ue.__webglTexture,be)}else if(De){let Ue=ee;for(let Be=0;Be<C.textures.length;Be++){let Ke=$.get(C.textures[Be]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Be,Ke.__webglTexture,be,Ue)}}else if(C!==null&&be!==0){let Ue=$.get(C.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ue.__webglTexture,be)}Q=-1};function sf(C){let ee=$.get(C);return(ee.__readFormat!==C.format||ee.__readType!==C.type)&&(ee.__readFormat=C.format,ee.__readType=C.type,ee.__formatReadable=q.textureFormatReadable(C.format),ee.__typeReadable=q.textureTypeReadable(C.type)),ee}this.readRenderTargetPixels=function(C,ee,be,de,pe,De,He,Ue=0){if(!(C&&C.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=$.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Be=Be[He]),Array.isArray(Be)&&(Be=Be[0]),Be){let Ke=N.getBoundFramebuffer(A.READ_FRAMEBUFFER);N.bindFramebuffer(A.READ_FRAMEBUFFER,Be);try{let et=C.textures[Ue],lt=et.format,Ye=et.type;C.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ue);let at=sf(et);if(at.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=C.width-de&&be>=0&&be<=C.height-pe&&A.readPixels(ee,be,de,pe,Se.convert(lt),Se.convert(Ye),De)}finally{N.bindFramebuffer(A.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(C,ee,be,de,pe,De,He,Ue=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=$.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Be=Be[He]),Array.isArray(Be)&&(Be=Be[0]),Be)if(ee>=0&&ee<=C.width-de&&be>=0&&be<=C.height-pe){let Ke=N.getBoundFramebuffer(A.READ_FRAMEBUFFER);N.bindFramebuffer(A.READ_FRAMEBUFFER,Be);let et=C.textures[Ue],lt=et.format,Ye=et.type;C.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ue);let at=sf(et);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Bt),A.bufferData(A.PIXEL_PACK_BUFFER,De.byteLength,A.STREAM_READ),A.readPixels(ee,be,de,pe,Se.convert(lt),Se.convert(Ye),0),A.bindBuffer(A.PIXEL_PACK_BUFFER,null),N.bindFramebuffer(A.READ_FRAMEBUFFER,Ke);let Ct=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Ld(A,Ct,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Bt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,De),A.bindBuffer(A.PIXEL_PACK_BUFFER,null),A.deleteBuffer(Bt),A.deleteSync(Ct),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,ee=null,be=0){let de=Math.pow(2,-be),pe=Math.floor(C.image.width*de),De=Math.floor(C.image.height*de),He=ee!==null?ee.x:0,Ue=ee!==null?ee.y:0;oe.setTexture2D(C,0),N.activeTexture(A.TEXTURE0),A.copyTexSubImage2D(A.TEXTURE_2D,be,0,0,He,Ue,pe,De),N.unbindTexture()},this.copyTextureToTexture=function(C,ee,be=null,de=null,pe=0,De=0){let He,Ue,Be,Ke,et,lt,Ye,at,Bt,Ct=C.isCompressedTexture?C.mipmaps[De]:C.image;if(be!==null)He=be.max.x-be.min.x,Ue=be.max.y-be.min.y,Be=be.isBox3?be.max.z-be.min.z:1,Ke=be.min.x,et=be.min.y,lt=be.isBox3?be.min.z:0;else{let mt=Math.pow(2,-pe);He=Math.floor(C.width*mt),Ue=Math.floor(C.height*mt),C.isDataArrayTexture?Be=Ct.depth:C.isData3DTexture?Be=Math.floor(Ct.depth*mt):Be=1,Ke=0,et=0,lt=0}de!==null?(Ye=de.x,at=de.y,Bt=de.z):(Ye=0,at=0,Bt=0);let Tt=Se.convert(ee.format),tn=Se.convert(ee.type),We;ee.isData3DTexture?(oe.setTexture3D(ee,0),We=A.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(oe.setTexture2DArray(ee,0),We=A.TEXTURE_2D_ARRAY):(oe.setTexture2D(ee,0),We=A.TEXTURE_2D),N.activeTexture(A.TEXTURE0),N.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,ee.flipY),N.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),N.pixelStorei(A.UNPACK_ALIGNMENT,ee.unpackAlignment);let un=N.getParameter(A.UNPACK_ROW_LENGTH),vt=N.getParameter(A.UNPACK_IMAGE_HEIGHT),ms=N.getParameter(A.UNPACK_SKIP_PIXELS),nn=N.getParameter(A.UNPACK_SKIP_ROWS),Ma=N.getParameter(A.UNPACK_SKIP_IMAGES);N.pixelStorei(A.UNPACK_ROW_LENGTH,Ct.width),N.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ct.height),N.pixelStorei(A.UNPACK_SKIP_PIXELS,Ke),N.pixelStorei(A.UNPACK_SKIP_ROWS,et),N.pixelStorei(A.UNPACK_SKIP_IMAGES,lt);let Wi=C.isDataArrayTexture||C.isData3DTexture,gs=ee.isDataArrayTexture||ee.isData3DTexture;if(C.isDepthTexture){let mt=$.get(C),Kt=$.get(ee),Qn=$.get(mt.__renderTarget),It=$.get(Kt.__renderTarget);N.bindFramebuffer(A.READ_FRAMEBUFFER,Qn.__webglFramebuffer),N.bindFramebuffer(A.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Xt=0;Xt<Be;Xt++)Wi&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,$.get(C).__webglTexture,pe,lt+Xt),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,$.get(ee).__webglTexture,De,Bt+Xt)),A.blitFramebuffer(Ke,et,Ke+He,et+Ue,Ye,at,Ye+He,at+Ue,A.DEPTH_BUFFER_BIT,A.NEAREST);N.bindFramebuffer(A.READ_FRAMEBUFFER,null),N.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(pe!==0||C.isRenderTargetTexture||$.has(C)){let mt=$.get(C),Kt=$.get(ee);N.bindFramebuffer(A.READ_FRAMEBUFFER,k),N.bindFramebuffer(A.DRAW_FRAMEBUFFER,j);for(let Qn=0;Qn<Be;Qn++)Wi?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,mt.__webglTexture,pe,lt+Qn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,mt.__webglTexture,pe),gs?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Kt.__webglTexture,De,Bt+Qn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Kt.__webglTexture,De),pe!==0?A.blitFramebuffer(Ke,et,Ke+He,et+Ue,Ye,at,Ye+He,at+Ue,A.COLOR_BUFFER_BIT,A.NEAREST):gs?A.copyTexSubImage3D(We,De,Ye,at,Bt+Qn,Ke,et,He,Ue):A.copyTexSubImage2D(We,De,Ye,at,Ke,et,He,Ue);N.bindFramebuffer(A.READ_FRAMEBUFFER,null),N.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else gs?C.isDataTexture||C.isData3DTexture?A.texSubImage3D(We,De,Ye,at,Bt,He,Ue,Be,Tt,tn,Ct.data):ee.isCompressedArrayTexture?A.compressedTexSubImage3D(We,De,Ye,at,Bt,Ct.width,Ct.height,Be,Tt,Ct.data):A.texSubImage3D(We,De,Ye,at,Bt,He,Ue,Be,Tt,tn,Ct):C.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,De,Ye,at,He,Ue,Tt,tn,Ct.data):C.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,De,Ye,at,Ct.width,Ct.height,Tt,Ct.data):A.texSubImage2D(A.TEXTURE_2D,De,Ye,at,He,Ue,Tt,tn,Ct);N.pixelStorei(A.UNPACK_ROW_LENGTH,un),N.pixelStorei(A.UNPACK_IMAGE_HEIGHT,vt),N.pixelStorei(A.UNPACK_SKIP_PIXELS,ms),N.pixelStorei(A.UNPACK_SKIP_ROWS,nn),N.pixelStorei(A.UNPACK_SKIP_IMAGES,Ma),De===0&&ee.generateMipmaps===!0&&ee.mipmapsAutoUpdate===!0&&A.generateMipmap(We),N.unbindTexture()},this.initRenderTarget=function(C){$.get(C).__webglFramebuffer===void 0&&oe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?oe.setTextureCube(C,0):C.isData3DTexture?oe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?oe.setTexture2DArray(C,0):oe.setTexture2D(C,0),N.unbindTexture()},this.resetState=function(){se=0,X=0,ie=null,N.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};function Ec(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ut;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=_p(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][h]);let p=_p(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function _p(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?on:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new At(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,d=u.count;h<d;h++)for(let p=0;p<t;p++){let _=u.getComponent(h,p);a.setComponent(h+f,p,_)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var cy=new Float64Array(1),Ib=new Int32Array(cy.buffer);var Mp=[[-510,-300],[-255,-238],[-152,-210],[-45,-189],[9,-169],[73,-130],[97,-101],[108,-95],[140,-103],[109,-51],[92,-43],[90,-38],[89,31],[72,56],[68,65],[67,77],[68,96],[74,158],[76,177],[109,268],[190,390],[72,495],[-490,560]],uy=[[106,-77],[105,-69],[99,-59],[90,-51],[81,-44],[81,-24],[81,28],[78,34],[64,55],[62,73],[62,88],[69,151]],sa=[[68,180],[56,84],[57,66],[62,32],[61,25],[56,10],[56,-6],[62,-28],[61,-44],[78,-48],[90,-55],[99,-65],[102,-75],[100,-84],[95,-90],[-3,-162],[-64,-184]],ra=[[104,-77,146,-77],[146,-77,170.5,-64.7]],oa=[[146,-77,4.35],[170.5,-64.7,6.5]],ks={x:78.8,z:-20.16,yaw:.499,pitch:.018};function bp(i){let e=Math.min(31,1.79-(120.77-ks.x)*Math.tan(i-.081));return{...ks,z:e,yaw:i-.041}}function Cc(i,e,[t,n,s,r]){let o=s-t,a=r-n,l=Math.max(0,Math.min(1,((i-t)*o+(e-n)*a)/(o*o+a*a)));return Math.hypot(i-t-o*l,e-n-a*l)}function hy(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[o,a]=t[s],[l,c]=t[r];a>e!=c>e&&i<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}var fy=[[-210,-100],[61,-100],[87,-93],[101,-85],[106,-78],...uy,[-210,151]];function Sp(){let i=new Map,e=u=>Math.floor(u/8),t=(u,f)=>u*4096+f;function n(u,f,h,d,p){let _={x:u,z:f,u:h,v:d,circle:p};for(let m=e(u-h);m<=e(u+h);m++)for(let g=e(f-d);g<=e(f+d);g++){let v=t(m,g);i.has(v)||i.set(v,[]),i.get(v).push(_)}}n(0,0,5.55,5.55,!0);let s=(u,f,h,d)=>n(u,f,h*.5+.32,d*.5+.32,!1),r=(u,f,h)=>n(u,f,h+.3,h+.3,!0);function o(u,f){return!hy(u,f,fy)&&!ra.some(h=>Cc(u,f,h)<1.48)&&!oa.some(([h,d,p])=>Math.hypot(u-h,f-d)<p-.38)?!1:a(u,f)}function a(u,f){let h=i.get(t(e(u),e(f)));if(h)for(let d of h){let p=u-d.x,_=f-d.z;if(d.circle?p*p+_*_<d.u*d.u:Math.abs(p)<d.u&&Math.abs(_)<d.v)return!1}return!0}function l(u,f,h,d){let p=Math.max(1,Math.ceil(Math.hypot(h,d)/.18));for(let _=1;_<=p;_++)if(!a(u+h*_/p,f+d*_/p))return(_-1)/p;return 1}function c(u,f,h){let d=Math.max(1,Math.ceil(Math.hypot(f,h)/.14));f/=d,h/=d;for(let p=0;p<d;p++)o(u.x+f,u.z+h)?(u.x+=f,u.z+=h):o(u.x+f,u.z)?u.x+=f:o(u.x,u.z+h)&&(u.z+=h)}return{block:s,round:r,valid:o,move:c,sight:l}}var Fr=`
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
`;var{sin:ss,cos:Rc,abs:Tp,exp:dy,pow:py,min:Or,max:aa}=Math,Ch=(i,e)=>Math.sign(i)*py(Tp(i),e);function wp(i,e,t){let n=new Es(1,e?t?17:23:10,e?t?11:14:7),s=n.attributes.position,r=[],o=new Fe,a=new H;for(let l=0;l<s.count;l++){a.fromBufferAttribute(s,l);let{x:c,y:u,z:f}=a;c=Ch(c,.79),f=Ch(f,.72),u=Ch(u,.8);let h=c*.95+f*.37+u*.36,d=f*.93-c*.43,p=dy(-Tp(ss(3.1*h+.38*ss(d*4.6)+i))*11),_=.082*ss(4.1*c+8*f+i)*Rc(6*u+1.9*i)+.045*Rc(13*u+c*5+i+7*f),m=.09*ss(5*f-u*4+i)+.06*c-.066*f,g=1+_-.098*p,v=.62+.05*ss(i*1.8);s.setXYZ(l,c*g+.072*u,Or(u*.89,v+u*.14)+m+_-.065*p,f*g+.065*ss(i+u*4)),o.setHex([8618366,7695720,6907749,8353132,8090475,8617592][i]),o.multiplyScalar(aa(.25,.79+.28*u+1.12*_-.32*p)).toArray(r,l*3)}return n.computeVertexNormals(),n.setAttribute("color",new Ve(r,3)),n}function my(i,e){let t=Uint8Array.from({length:110592},()=>e()*256),n=new Ji(t,48,48,48);n.format=ki,n.magFilter=ht,n.minFilter=Ut,n.wrapS=n.wrapT=n.wrapR=qt,n.generateMipmaps=!0,n.needsUpdate=!0;let s=new Rt({vertexColors:!0,roughness:.79});return s.onBeforeCompile=r=>{r.uniforms.screeTime=i,r.uniforms.crystal={value:n},r.vertexShader=Fr+`varying vec3 littoral;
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
    normal=normalize(mix(normal,mat3(viewMatrix)*vec3(0.,1.,0.),pool));`)},s}function Ap(i,e,t,{clock:n=new _t(0)}={}){let s=773541,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,o=my(n,r),a=[],l=[],c=512,u=1024,f=new Uint8Array(c*u),h=(v,M,y,w,S)=>{let x=Rc(S),b=ss(S),I=(v-52)*4,R=(M+118)*4,F=Math.ceil((aa(y,w)+2.2)*4);for(let O=aa(0,Math.floor(R)-F);O<=Or(u-1,R+F);O++)for(let U=aa(0,Math.floor(I)-F);U<=Or(c-1,I+F);U++){let k=(U+.5-I)*.25,j=(O+.5-R)*.25,se=(Math.sqrt(((x*k-b*j)/y)**2+((b*k+x*j)/w)**2)-1)*Or(y,w),X=O*c+U;f[X]=aa(f[X],Or(255,Math.round(191.25-85*se)))}};e.forEach((v,M)=>{let y=wp(M,!1,t),w=wp(M,!0,t),S=[[],[],[],[]];for(let[x,b]of v){let I=new H,R=new Mn,F=new H;x.decompose(I,R,F);let{x:O,z:U}=I;if(O>85&&O<100&&U>-38&&U<30){let se=bt.smoothstep(O,85,89)*(1-bt.smoothstep(O,95,100));F.y*=1-.64*se,I.y-=.2*se;let X=new Gn().setFromQuaternion(R,"YXZ");X.x*=.45,X.z*=.36,R.setFromEuler(X),x.compose(I,R,F)}let k=Math.atan2(-x.elements[2],x.elements[0]);I.y+F.y*.9>-2.84&&h(O,U,F.x*.925,F.z*.925,k);let j=O>92&&U<-32&&U>-110?O>124?3:0:U>-45&&U<45&&O>74?1:2;if(S[j].push([x,b]),O>72&&U>-105&&U<53&&F.x>.94)for(let se=0;se<(t?2:4);se++){let X=r()*Math.PI*2,ie=.06+r()*.28,Q=O+Rc(X)*F.x,ne=U+ss(X)*F.z,le=new Et;le.position.set(Q,-2.77+r()*.17,ne),le.scale.set(ie*1.6,ie*.72,ie),le.rotation.set(r(),r()*3,r()*.33),le.updateMatrix(),l.push([le.matrix,new Fe().setScalar(.36+r()*.74)])}}S.forEach((x,b)=>{if(!x.length)return;let I=new Ht(y,o,x.length);I.name="Littoral basalt",I.userData.reef=!0,x.forEach(([R,F],O)=>{I.setMatrixAt(O,R),I.setColorAt(O,F)}),I.computeBoundingSphere(),I.boundingSphere.radius+=3,I.receiveShadow=!0,I.castShadow=b!==2,i.add(I),b!==2&&a.push({mesh:I,coarse:y,fine:w,i:b})})});let d=new Ts(1,0),p=[];for(let v=0;v<d.attributes.position.count;v++){let M=.13+.046*d.attributes.position.getY(v);p.push(M,M*.95,M*.91)}d.setAttribute("color",new Ve(p,3));let _=new Ht(d,o,l.length);l.forEach(([v,M],y)=>{_.setMatrixAt(y,v),_.setColorAt(y,M)}),_.name="Tide pebbles",_.receiveShadow=!0,i.add(_);let m=new Ot(f,c,u,ki);return m.magFilter=m.minFilter=ht,m.needsUpdate=!0,Object.assign((v,M)=>{let{x:y,z:w}=v.position,S=Math.hypot(Math.max(0,97-y,y-159),Math.max(0,-103-w,w+32)),x=Math.hypot(Math.max(0,85-y),Math.max(0,Math.abs(w)-40)),b=Math.hypot(Math.max(0,124-y,y-151),Math.max(0,-70-w,w+29));for(let I of a){let F=(I.i===1?x:I.i===3?b:S)<(t?11:24)*M+(I.mesh.geometry===I.fine?5:0);I.mesh.geometry=F?I.fine:I.coarse}_.visible=Or(x,S)<(t?35:58)*M},{field:m})}var gy="aGrceVJv8nhjYPWDX3f3iHNS8oZ0Yvh5d3T2cXdy8ZNocPtzcH39dntu/XJ6ev5ra3D6k3pq+45ve/yMe3b9gml22LhoWOSiVmvvp3dv7bloY/WsdFf0qmZ58LJ3ePWzcWP5nmxu+q97aPupd3H8pl14+Klue/upeXv8mnl4/baFWPVzhVn2lIRq+XqIa/yPi3v3b4d1/nGCdfaWhXn9jaFb6Y+YWvWBknntgady8YKUbfl3mXf7e5Jp+JaWd/qRg03osqNU4LiJduezqXPktYle8KyHdvKwnl3yraBv86eBYfmrhW/7ppFg+K2Sbfqsg3r+pYN5+beMev2wk3n2qU2H7ZNdivaYdovpgHCL9pdghee7eYnqtGCH9bV2hvSuWKbfolub7adzrumNd7Xhu2Cc8YR3nvaDaqD0oHil8bJngvtxY471d2mE+4tskPyPeYb8cHiC/YZ0kPl2eI38j2WD+6lxh/ywd4j9nnuB/bFmkPmsb5b4rnuP+q94n/mnh4raoZCL7aeJiPOMiI/ztoux64yHofaIhp7nuYuo8qqwiOqQrY7ltqCv3LOgoeyppYj0ip6d7HulhO+0m5zztoeC/XmEkvt3hYb8j4KU+5KUhPpxk5H0d5SE+ZGSlviWhYP5oYWE+7eEjvyohp73qJGF/KqlfviqkJP5tp2O9qliYcDUZ1LY21Bw2tZzbdziZV3p0XlX6NpdcujWdnflzl9m8cZxZu/HfmHzxnpp8N5fd/LMbXbw1Hl58sV4e/Dhp2XI1Ylx09WHStjXmHTe3IZj5dSgYOPViHjp4Jx26deKWvLRhm7zxIV88MSJdfPflWbvzKhr8MGUdvHDonjz02GUxtxtrtXZU4ze2HiR2tNfiOzbY6LmyXaL5tx7o+jcXYnzymyG8sNjmvDGcJHw1HyH88B8i/Lde5Xww3ij8syUi7XYmZHV1Iys3dazltjZkIzmz4yu6c+uhefVnpzm1ImH8MSMivDfiZTzy4qg8MuWhfLLpozzzJuV8NGWpO/PaWr3z3Vk+Mpxc/vEc3T61Hpu+bp6avrbe3L6x31y/dFrevjBdHz6yml5+Nl2e/7Zfnn4xXt7/sl8evzPfn7644Jo+8WEcfvFhmz51YN0/NyOafnGiXb9zo9y982adPjNh3r3yoV7/ceHfPjWgn3+0416+sGWevrDi3r92JN7+t1sg/nBdIP9xWqD+NhygvvSeIP3xX2B/MN7gvnTeoT+1G6L+MpvmPjOdI37w3OL+9h9ivzDeov6z3qW98N8lPnag4L4woSF/cqChffQg4P92oWL+cOGivzbgY/8zoOc+MeNgf3GjIP81pKE98CXhfnYjIj5z4qT+tKXjfrLk5T20C/Xl5uPwBQUOJjM6l/3XldXcnJyfd3GnraxoKAHFYoXzR0JCVBQcXNwCyVHTXt7X01yLzkKIjY2mcyMHBnEP/rb0sbI56zztpOAEhg3tqYZlIuUmkNzXkVvt7mPj6Sk0pCQlIGCAQghNpyKxBo4OhOOFlJwbbOyooISFRs50iMsbN2clIuIFBkaOtfM8EVZc3NzV3J81sbdtpGBAgIENDQawBseVlZxVQsLJXau9+/3TU1xcA4PLjacmUSoWXlvuu3zzs3OztOfkIABCiu2EBwbODaXzB8X+r3fm8+PhhIGNpKSgREBCAopKTgaGzk4IznmU2Vts6OCghQ5PDw9JHRuPdAgIAIMGUVh+szR0dt6Xl9fQ3nHx5e2kQICAQUjLjgZGjtiV10JCwokbPqs9npUQkJUDg4jNp2ZFkRdb76ayfHk4eXl59+VhAEKK5UTRlxeYTs4idi9vrnPi4uGAVA5mJgEAQhQCS0sIzk8HzwlL/nvv7e0hoKCGT58c3d7dz0KCgoFGA0PcrH85M7f+fnx9u+r48fVn5ERBQgDDycvNR08Ly/lQ1BQVHR/+uzsWQkFBQUNDA0undTBw5q42cfOPR/IzNnn89+mTFQtN9KHXHpiDwoinba+raSLxcJEAw8mO5ZDUVAJcHAPIzk8cnB835u9to+GghI9YW97e7r0CiVUUAwPJQ8nN93k5/v62drx5MrLy96dlAIFBlJTYmGuXWN0PtnsXU5fZ3742czhQ1EJDw4OVXaf0sPP3tbRzdnMxMDH1szmvK6qTHEtLjlVVQ9VVXBos7amoozFFQJSV1dif7RMUVZwcFVyPDx4dnzz37aTj8qiqHtvt7vv58lWcGASAw8lD2JsfuTn+NzZ3D3CyeHr89QgBSJ2rk5lv+7p7VRy/PTq6fe69OXN2c3hXV9fU1dzf//t9e/2+dnx5cnDyvL529qeNUVEUSUtMg8PDw8PYW2zuYeCEggKCmJlTWRrrqhMU3Fxc3N6eDwvP+ffn5uLyqSqu7+5rejjR4fEGhIIJHVlZ2+64+fZ3NzZ5cnl4eHhHg0iL7z8rru7r+nrYne79OzhWh49mvHxzeXh4+1dX3t+uu72uu7s8fHk4+f2/fbP3t6ZmYwBCywuDw8PDw8vs5OWpoIBCAolLC9ga7Kq4qtOTWV7X197X3d88fmf0ouEhu3//fzMjcoXGhobQU1tb7+//e3o6+f5+Hns6uHhyc1ZQm2y/f67u7urquv9b67q7OpSDg052M3Z5eLL2/b3935+6uzwrOHx287J5vH06urx09Obq0AJJSw1Dw8PcGwzlZSHgkACIiUlKm6xuaTi7a5Pe2buuq6uRfH4+N7TxRTEvPzxjhOJwTg8PGNPZ7+/u/fv7eTr7/X+el7h4cgbOR+0s6Cuvr65raRG6v+4yc7Z5AMDDy/aztnZ4+vz+XnsfvTkzc3w9O7rzsna+/zqXlpaW9aHqFFxdXgeVXJ3a2ncmIWBEggiKnV3vNeWpKTt8EflxtLSxsLD2/q45T0dHXr62BcNAgIaG3x+fru7u/+6rq6r66339/R5R8jIDBs5PG6zoKm2uY+Pj6nq8pnBipzMQQMPJCfz8c7m7e/z+Pg+E46697u1p6rJw968/F5dWVpeemOlSWVn7utad39pYY7MwBIDUlUraf/53dSL4uvlF8KL3tvN5rSn9ZEbPB5b+PjyWwlQUFU8fvy8nrS4uDU1W6ni3jJFWz4XyMpSQnd+vbOghpWVi4vFjcCLFRUhNjIWUVRwfPnly9ry5OfV1T6O/L6yo6aDgsCb+fu8uq9PS09nZ6/pr+7r7+96njExmqyoQVJTVWy2vPLz1cbFpqeljPL+9e20v7AWJkUexNPf3vHuQlBQVHo+OdCYMTAwICw1Fhk5OtDRxInD6+lfZ2OelYCCITGYxZvKhhQVES4uNo5GWnze2MzL3tjLy9PV0dGXloWFhYSIw/n+/r2+tbKhS0tLpejJ4anzrB0NISgxlBZBUlJTbGm89PLy44+9sKBE/v7yy/uxRBZ6o+DLz9/7uJpEA1BUYiYnGxgpNCAsfTWMDDk/3MzBGDmaY2ZFExUwkhFDbp+blo+GHBk4Nz99uEYdPt7Tx9vx8efn89vH0JiYFYrBwOe6+J6ebra3tKamp6OCjMbCw9UbDA4nLighNBZSVk13afrM8u3g5ZOSgMKe1szL35aNqezM4fbv//+HiYkWUAslcCcdUHQ/Kmy8zIxBHj/6qRwMIzcyE4kRAiEpKDIylZSYhYQSHBs3fb1jRkF8/+3z+Pjx8vb26OPH0iMPPc3s9F7k05ydtpOWh4OBgYHAx8LHxBoMHnJyciM3jlxeum+82Nj5ycjCmIXBzNjV1e37m8XS5OHz9uyaMhEVnI1QCyVzch1RdXd1abjkRU5fb2+qSVInK5ESAhgMHiMrKBEgMDAwFBRYWn1ubvCpTmdm6u3x+PHb2/Cp4Ov1cg8n+Ox5R8jM3Z2VlYWBgYGEhMXRwh8bOXhzc3NXcnz87u7x+vDy+djCyI3HzeHZ2NXduPDOzvDw5/XxyBgVFDidmlFWc69TVVW8/77+kY4TkWZmY0dJSVN2o0AMJ3NDVy8rYEJCBhoXRU5Pa73dzMzuruzlrOz08vatz8vg6vZaCXD6PT0bGR8/NzOchYSEiMDD09nnWVphd2dnSkpf/PqsWeXV1tzYxsbAw9vl4c7T0pycNeT0uObO+PBGHBgMYGlmTl976FxTcny9vocYBAQoM2NjR1yqTmemQFNzc0JTcmixSktcH2C3S0q///zO2vxeo7uj7v339+7p6+vt9l5WYrjJPVtZHz43M5yJicDK4+vz2c5be2u/urqupenz3j0fycPSOorBxcPL8eXh446KISkxmbyajRsuNYYcYGZraqGq7/Tj6E5Nd7a0RAgICyszMjUXyOCur6RBUlUnck1la2lgRIwZM7Onpa782vP5/l5msqHpY366rqrp6e737q/39O7u7lxZPC42MAUNxcvz7VkePDxhabjZmhMWys/e1T3k6x4KIiIFDTnY5VrrUAgFICkomJSJHicujUlnarOwgBCa2O7vr09OL5UQAQtUbJ/WmcTCzo6OjAMIDyd/Z2e/moqEiBmdtpatq+bb8/ndPT+whhY5M76nparq7PReXejlY2Ne6FxXci4uBgvZ8fPnWVdXcmxuFz2aH8LK59vZ2c3hHAklJQ8PLC8ncldRUU1xdCo0MC4nHnZ+r2dtJCoAUWJ+rq26rqpDLoUDcHFrvNWZxMnMxBQCAwgnbLf//K2NFAIcWX22l4+kytPV1dSZODARGA03sJOjpaquul7g4MncPczjT0pKSndFVHL29q3qV0NDbG5gZmZEyMPL09XZxhkMVHBwcU1lYR54d01KTU1xYx0/LyMmdm+7Z2VlZEhKZXvk5LhFqatCrOd+frj42dXMH+XIAg0OUnFstPnajxwDDkNPb7aThYSJOJjS0tDQ0A0NJi4xkpKDpqenq+Li49vY2eb8sWRLS65XY46OiokVFSEokJywkaOo4cvz+c4fW3p7ZWVlZ7JOWT76Y09OTl9eXWMvJmJ/bjImm5aREF2urOTk8I6NR6zq9vH42dnZ29l5rIwDHh5ad3Q/2vmNAw5VcmAynJyJFBghITrU0tLEGyM4FSEwMZKSlIvKyuPn5vHx29XUk5Gi4OV5whg4GhgYODo2NjAwkoLIzdvZW1p6/fb9u7tjRUQdPDczNeDpXfdPX3d3Z/ycNDSUhYWFE5qOjo+OiRQ0NRcf0dHR1dnlzdEQEhweeHx3d3za2o0DDlUnIxg71xcMDA0jLjvT0R8fxNDEGTs6Npg0mIvK5u3t7fLlzD02kojC8fRcTmdfTl1afH0/PD8jDR5VcCUPcHJ55fmbipQRFBg5Ozcyjs3t9+7p9764ycWYioohLtHSmcaFioURFSE0mR/N1dz4+OXJwRgMQ3tzeGH/uuEbGchaV3JVHT43BwMMDycvbvPxW15eXl6uZkc+npnUmczy9O7urMjCGjs4F/Lx9OqvZqpdTl13f3d6eVVwYlVVDyUlJz7ZxYoVISEHeFs8P57H2/H26uj22tXm49vRCiUtNYuYhTg4BBUaPz/ZzOX4+ri4jo3CW1pzYEMeLjO0qlxSDh5yVVVHHTc1QVJycmy0z5kyfk9PT2dLXXo+1dPf2NnYrEcWwBg4Ojo/8vD69O7kyB1aXXt/eDw9HicHBQ8PcHAn0dqNDA0mJ3hFWzw/+vHx+mNd6O3n+fLiHgsKJCrSwBU0eHJDHTJutM7Z2dk1MzJEFMQmVXI8CQ52aGmnSU5TQ2JiZaVGPyocDCdifzUYDSu2Zk9PrujqXvT9///yzIoVFRUUGBghNjc1GzsyMo2pXXtfX3x57M7DGg0iKmVlTVr4vKpBHnJydtgdeXz6eez6YUep5Ft4FwwLCwt0tOaoRnliYkJOZ7Hmy9vb0Tg2lRAcJi8ncmNWVm1otq2lSU5Oc2tqoUl7YRwOJy0sIg8JLTO0raaGGcbM+f1j8MzAFBUVFRgYDSp9blVUJSIhi4+tuqZFcoeDhRoND2Bqakuq6/m8o0llZ3t77erx+93c8PieF8AbeHgOCQtUcX645qvpXicnHl608/P17R8bGzeQgBJydnJ+u09Od2m+ua2hSEFyabGiSE9PQVpidHALcFR0aZeWhhIYONTXvPDMwsAZDAwMDAwnbGj+Yk1WVgkKI5fayx0eBwINDydwbLCwEIzK05wyXXtmru6u7+/z39bRmZmJGHh3rkxWcXFj+o7NzMgeelp629vz9fXoWEVha7ACBSp2a7r0Rer8l5WUm6agQHNpk4KorkRBWnB0cXFwVHVol5aCEg05P268rMjDylhSV1NSHnZsaXZ8Y01WUVBwLDXm4kVJTHNzcXVoaIEUwsgf1JyZNSYXzPTu7uve1pmZFBg/b7RFRU5NRc3ExMTN4V7qWefn9f79/V1OZ2ujAQEKLWy0rMzEH83SnJyVk6JJX7aRhMjgRlxPZWVlTWVlbWu0j4ISOT4+bjOJiAfmXFNXUlIedmhsJC24qalSUFRwL9GHGhBDZWVlc2xuj0YdHR85Li4iIibe2fDq6OU9OTIMHn2RiRghMo7CxsbG0dn0Y8LDx9PZvP737q+7u6lAUFR0N52ZF87T5/b0edSVg4LJlorQyeDo6fe79/f397tvvpaGghI+Pj43kgQAKmZJTFNSQXN3bHR0bJqNwI0OCyU1lBgaO3l7e19FP5WLFhwdHVsnJyIiL97a3I7hWloeOSYeLzoFBSI0xMjlW+H43PqawsMfOT59vbmr7bhjqkBRVnAsNjrEy/P59Hms5dGKwcbM8fBb5OHt8XmOzNjM1ZuUhYSCHD76eTkgBnWzsKBEDlhTc3V0dGxu5IzKGAUicAcZGjxpa7WvphAYKDLIHB1ZenJVDyItm84mIgZUVUMdOSYjIgoGCiyUzF5bW3k+NY7j4lp4f729luLy9EdHQFFWVAst19HN8fiOx9HZ7OHn7PF5PVvlrOzs5cfH1dnV0sSKzERIsmZeRWK/v7aAAEJCXVdzdHR0bvoXFhIICnB1q1g8Pm5qZquCEg0vYOBZXl5zclUJcC0qCiUlJSVw7l16QgwiIiUJJSyeE8Q95XnczeHqWXp/vfvPy9655MiMQVBUcXV/8fH4zsfT3vjs6uzl5Y4amdnZzOWsrva6tbWnqVuerK9LS6r3vrnYkxJCt6PpX01xdW360cSIAwlwdHfoXF5/aWlgRKJAYn2eW+rv715NU1ZxdSUNIyRwcvTtq+5EAyIsJAlUdpYZ0NHZ+PDkzOTue3+9+++rz9PDyutcTE1lb2P09/btq/P43D5b4eEfGw053PLmurW1p7WysqGk4trWnrhFqu/8zMyLCHK85OvuTWVttOHOzB1DTWV3uORRX2+9bjKGpKVP/txbW+PP9btPSmRKVh48L57cmtj0rqIBDy0tVHL586lFMtjV0R/Z2fy/v//5z+LL08/o7alEXn5jfmeuWfCmy97e3XnIwh0ODycvh/K8saOjo5aTg6Li896enhNErruu6MIJKt3Mw9q4Y7S0rursWl16tLjyFwtxb76emYmMqav1+D0fwpb7vLRmZqVMWDw5IyEhOjKOpElNbf559fX9o2a1pczQ0dX5/re/7/KLjeLz2kfIw8Pa+m9vu0YdNabr8/PfPcgZDg4PJyM4ijqVkpKFkpKBhOLmz9aciTK3sqGoHQ8s3R/D3p7Mlr6yqllH4ObT044LC3S8uMyJhBQN2Obb0RQYLp7dnjKOjaIcPDw5IyMpKDKo6a+79/b18fpjsbKhpambsr++k5ObjYmLj87MxMjCzvy+vv+tqFx+o+mjFzqZwuNaDg8NDSEhNjMyh4uLlNLG5+3vrcnAnZCxoKJBCSwuDQ9ydmG+t6ak4B/JyZb/QlBwf724h4QEBSUuzsvFDAgsK93YmYOEEhk8PDwnDycrnqnr/ffu9vbxPTQxkKGhoUuhsntiLj+GwNDQxMGKwsvz/r25m4uDFz+W6qNIci/m6+pTUgwNDSN9abKnr6/39vby5JqHjcvWlZWDoEAJdHVycXFxd7O0h6JGycnJ+7GhUXX/vq2GAgUKCimUGwkOWnZu+s6LgRQHWloeeGJVJ32f5O3weV7q7OwfFDCQkKGhoaOjq6thYaSox4rBitLy6v36npuPhhghIZyZtKFLakuvX1xBUg4nL2y2uaurXl7q5eTJxBnEx9idk4OCAWJtZqyaMjQxk5aHghLExs3XabBIZr65jYIBCgUFKSwLVFZadm685owSB3dnX197ZVdzfZWKiSAseObk4cgcBSiQsaOjhYWLj2GxgoLDx8XT+/pe9vjc3s+kWHh23diXsaGhoaGlqqpBU3J3aLb7puBbyMjNyeFZWR8f0JeVg4JBd7QQFIoVISgxlYQSAQ/Mz5+2sKDik5aGggMKCAg3KyQkcU97vriOpEFif2Pu97uvX+4eIiAVNC14ycPCjUZcfTGQkYGBkpIxM5GBiNNb4fPdPz1b5dnU0sLq7v252p6QkYOmpqSkqqpOZW+9tt+NyeXI4vPmH1lZWVs9n5CEwOH8hxQXBx4eJjaSlEdOTe7r+zOQoKLZi4SMqFNSWT8rLXZhe2a4ExgUHGFrru30Y+7pXU1xc11vaLjIwMHEHVl8nTGSgQAEKJCQgYjD/XtPq9k70MSZ0dHRxMbM2NjOmTGSkpKSg4bg6Omv/fuflIXGzODq9uvhWVlZWVszk4zG0dXm6F5CHSYHLjZpt6elqun9fTORoqrkyOioQVNcY2x2l56ZkRUYGBgNaLej4tqerOrp7ntfr2e0ycgcHR8fHz59NwQASE1skIGEh/6+/6elq/HMxdDSmdDQ0NDUmdGZMDAwkjAwFRoXPefz1dSYxdLRzOXl4+vq6l1dWW6xouPV1fmuUAYdFxs/brOxpo+r6ff415WDokasqahSVFN3bXI1mJgVOBoZGz9otqKk09cyzObmzMzyuI6Hq1xcWVsfYX9iBkIGZbGUFY7+/7m5tKGl6skdHjk40NTQ0NTU0cACAgUonDkjDTk8zc7R1NLe+PDG2PDh5+e6r6VJb7Gg4t7e+6xBVk1OTnydkJOPra3v7+3ZnZOChvRERlNXc2JiVR450Dk5GxkbLzOQgcrz2tLV5uvPz96ZwJSxSVxZWVt9aWACBS12owg1+P772t+TpqKoHR5aDh7c1cbH193wFgEIQmi8JycnJzzL5+bb+PrczMve8OHn8/u5q6X3noLK897dPUZeY09OX2E2lZibra3i483XnIKruagDVVVyciZVDh41NXh6X3N3Lzo4xtjY2vy67u/v9eaMMrZJSV1dXCUoAAIGbXYXUfS9ffmbi5WUhkQOHh4OJ/nbzdv7+nlEQFF1vj8nJycn+Of27fX43NDQ09zw4ef19drPq6odwuvt89f44Mg/uF1OXWGfnNSbi8PJ5dXUxrStqEFVJ1UnJw8OHmFme7v37l56PDnU1Nz4+twXjo7m7aNqt6RJQUNRCSwhB3FheI5R/f7dPcWJLpGBAg4nHg5y9efn8/v68KlGTbt4DSMnJ3b58/Hn89jGxdPemhOH3trPz5uPhozn7ers+fupRny85F1fZXLW1tTBxNj09vHN1pakQVJVVScnDwwebGmu/KwWHTw8G9HX3NzdmRgFITSUtLGmpIYSBQMIJCYvbCYmeHH3/dzGzeMmkhUMB2JzTXvv6+/2/t2ayOvv7lNVJycnfPnazsvPDQ052vzYFjSc09PT04vAyvKsDlV23UdTc3zz9l5XDiPW0tLV3Pr07OrblsqoU1dXekcOCiUtn87ZHxlbPFsfPtfd+NyZCAsLCiI3kIYWEhINB1F1YCcoNC5ud/fq583Z5B0NIwdib2a7r+nr9vf28A0PtLVPTkpkZGB83tPHwxkKCiIu3JpEG5XS0sWLicDFmxcDDSkvcFRwcvX27FIOJ5nH3tXd3dzl4ePRi8rgXur26lJUdH3+9ezh4VtbW1s83d3c2MYeVlZWcW6ViRYcRnNzZWRKSSNhYW5pR+Dj29HG4ENyYriaNDKaq+/99F5XQgtssaevtbJLpUMmGhqJBQoKLC/UmRYcOpyKhYUEBSMuJgMILCskC3B29efmWFNeW9ne3t/d3NnJ4+bO4OHs7O2uT0pka//27qngFzxbWVt83dHR0dnx9O56+tKKFxxcXmP/b65JTk+7/vo9yMrLx9V5R1665g0FIDGa7fR5eV6lVmy2re//p6eiQA8KBQUKCgskP9aZhxIbOhUVISAKJSwkCFB0KywlJHy67e3oWexZW9zf+/j42c7n7eHq6uzu6ve1S0tm9vAXRAwbOTV4en7wx9LW+PDMxtg9PcwfHR1bPvr6mqtO5vn53MbCyePL3tXN8fTqUgklKZzH2czMzI7of7a59bmmpqJAVkNSVHALcHa5jooVGUVhBxk5IyUlJSRQUHAvLCUl19jk4ePjzVlefv7++Nnb283Dx+Xs9u5PZ76mEBMbORYDCAkPIz95eeXL3t2ePcLH0tA9PVtZWWZnfvT0rKnt9fg9wsLJ5OPT1dPb1fCpUVRsfdrbx8ea8u3YnJyblpaHgkRFrk5NVnF7/YeEFTg5YWZBWHhhYXh2dFRWWj4tJS373tnk6OLLzfH8/PjZ29vOw8DFJnLsY7unz4QUJnh6RlEJCQkiLtTR2ev1/NzEy/Pz09LRzOVjZ7JiYngH5O3sPR/Cw8fM4PH529vemomNcry8/OXn5v60pomYmJWUhYGCwNr07k5OermahhIbP39/o0FOZ2dkTWVxWkdHPC0lbLa6uq6uqujn8fjZ1d759eQMCAosLdncl4/Khh5+/66qQFAJCSRs3t758fb05dvz9e3v89XZ8X60rUcmByb0zB8fHx/J2+Xh5tnMzd6HAg0jN9fczHn0/paCFJnW1zQVicDm/f1eQ1NXHnhdqk9va2+uXU+1u2VWVlRSRUVHPC1sbjIyNROpqe3xzjk73N75qQMODS+fztLUi8CJ+77/rqqiUQlWZbv99fz08OX09vb29u3t8fDwnpmLi8QYOZ7GxBobH1t57Ofn29vP+URMZWV/3dHQO9abi4gZO5yeNUfo7fR+eldDQ1NXcrpPT2d+fPTu97r0rENQVEJkoUhHbDecMDAwMDCO4Y4ZDS4uP7ykHBkbbpfDi9aKhDgzbn9FqaJJTWRn9/b19ebT2Xn09GPu5MnF1JnR1AUFBRWc1PJHGxo5P/rs6+v29vb86l9PrrTRwTg6lZuPHBwNOjacNeTt9Pp5WldDV1d6PRd4Rzw/NY6JlNjy7k1NbbKggBk3NjAEICAgKZTMjQwPIytuvERJT2dqkRQ4mIkZP25uNRMTpaFLS0vp7Pb15s/b0ZncNROJixghOpnWrFFQBiyfmodZW3n4+uzjDie89PTsRwcMIpkZGjs3n6ZAUAkKKTacmeTy3D3MyeHkc65bPDwbGzs5FBUhNJO0qkOxkYISFz4jIgoKCgosN5SICA8iKzMyE6OnsqMMDBs4FcRuabQaijV/sqenoUnh/P3uq+PH0tSKBATEVQ8iOtSZFkNWdX+K0Lju7vv5zlIJCjO0rkccCAgKNRs8fH+2h0BQCQskP52f5Ozx8MzJycz8pkY8Gxc8fBsZHSUsK5ASGDCSEkl791dUCwsKJSRshxQbGzkrLCAgNJeHEgweWh0bOZ2Qg8HQ1DOTj4+koqjevKzg4+PalhQIKn9dVgkiOiEFCj8ylCM73Zrk+fnx61EONzMTExYICSR4Xn5rvpaCAQtQVHR/aZPw8OTweeTJz9+tqFk8W3l4HVlUVCUrKAIFIiGH6a+vTlALCwskbWkWHFted3UlCiIsnYkcDB4eHVV2bjfQx9XVnZeHj42iqPPe0cji6/RFCAl0saZRUQkiICIiIzgNYn/6x8fe+JqsRBx9KwUMDlJTerr3vre5ixIICglUd3+0Ii6ZwZmZzMnz39riXV7u9ltaWldWVHQjBQoPJS7a/a5JTEpKTWVrtFxcc2VkZFYLJS2fxkZYelpTV3Zu+vj89vGfl4uPjYao7dvVzOGsVQ5QCS2TG2FKUQklJCRVDyZrtK3z9fz4xouGHH0tBlRU7u/v/Pzf35uGEgYKCiR/vAYFKNbDxdLVzvHV0o+vT0/u6llaV1dXclUPDw8PLTee8ulPZ0tPZ2/9SkpKZGtFQUJtbWunqk5nZ09Kej85P7xj6tWVlIuJjUepydvOzR5iQlAGJitia6BITHFtZlNyd7Tmy/P8+uXKGBEZM2hWVnGu4ubO1ZvS0hYDCQsLdCoGBSY/l+bn89rZ2Li6v7VLpUbh7FpaV1dzTU1NcVVwLX387azkjuTy/LG1S6GnRRYMYmu/v6ekq767r6VOeDk3tmOp59SShYUVMDAaOT3mWmKhSEpkZGuxh0FOZ7+jXHNsnIvP+fr6rKkDAw59sEVNR+TKw8fT0ouZjUFRVnF1Yg4eeT47mcnH1ry6v7KysaOiqOjLw+VjZ2RKSkpMUCRsbrh5qcrT2vG0t7GjooKGAgdsvbmWj6QfnJ64pUhcPG62RanjyQwFBQUEICAgLpmHM7FLS2ZmuBMHDFf9mhMHByMjO97x8JrMHVJTQ2xuMkXIwMPPy9Obm9+5qk5KZ2dzQ1o9PTuYwcfXvbe0uZaWloaiyMPL3/u3p6OuREBCdWu02DXIytPcYWuzloeCghIYOSuTlpuPhgwunZdFSEFafZAwicTgU1FQCAkiLCwsBw0pMzKOjsyOyAkPJ8wUAgUKCnRs+vDM0JkmUlNzd24yiYgUGNLPz9r1//+ur6+1T0NSDjk5G9TSx5+Xl5aWlpaFgYTAy8/fn5yFgYGERHNruMzH0cAZ0TVstpaLi4YSWFlbNpKVlIsUDicrM5SCQAcjKSAgIjXjqANQCXB0bHVCQmJobq3v9qlBCXAmwgIICgsLdW9j5I0bIzJCTWd7eBoVAggKLpvP/P//uGOurrhFQUEDDTkbPt7Pn5+cnJSUgYGEFdLb9vXemBUVNDJjZvDGxs3Gwx1Vdr2fi4uLEKWlTlwfOjYxJg5Vci8uMBIDAw8sLCQimcbKHFBUcW9ra7unZ7+9tK+npQMJDxMICAslJSRru+ztqQ4iLJFju0cdGQwJCQkv3/X/urz5mheJijQQSUxSPD0++PW5nDAwkpKBMBUb1Nb48e3CGRd+b2Pkw8fGwcXFzld2l5SFipljoKCopFxbO50yQ1UnJyIYBwNRVS0tIjnWx8NYU3tnb7d+9Lq7uv62t6eiAQYPCggICyUlbWqu7q5EUA8iKJ/MFh0dHlUJCXS9/7r8/PyOEhghLjOhSEFXfH7+ekUMBAQEBAQ6ORk5190+6l1fe//+rMituqPK09PVNSM0MDSe15OFgYjK6+5efW4eVVUPDg9iSkxWdSR4enlbW1lXd2+3tWau2J49tLOxo4IBDw8JCQkLJXRoaayurqVISkp1M5kWWB1aVVZNd770sbW1r+hJTnNhbrBASV97fn54HVJSUlVVDy81GTVu3d097K6m89/k4Lq/oaXp8dUbDQ0hN5/fi8DAyq2/sktqsq5aVQ4HJ2igQEJhe2d7Xl5eVVV2bGuxp6Wr2JlusYOCggEJcAkJVlZxdWi8rPK4ZqGhoBA2nUdcZmZKSme7/WO3saOr6KuqrkWckKNIS196PDwdU01NU1NVdjUffG76+NzZzubz36zo+JGjoFwOzT1DDid9n9rOyuKtv7WysqGg6exYAwoqN4cBLJf7tK5PT05TVXZoabSmpKTi1JWQgYESQVNVVVZlZGRka5qb2pqDgYGAAiudMkVrsqFLr+/9/7aTh6St6+ipiQQpkLGhSV14G2BmS6GqTk13Xll/bmN5+PDt7Obe2MjHmJIRAAlwfF5Tc2yfz87g6/22kZGQgIDA5IxQCy2TREAkn9/79bmmSUFXdmiQlIWFhobBMZIwMBtDU1Nzc2O0u7K6i4uUlIWEAQNSL5UwMWm0pqqvu6etNDCRj62rpIwUDSMoMZOjpU5aaLCgoKrpp19dXnxu+nk9mTVH5Pn44MvHGAUICwt0eF97b//m8uTr+ZyFipiYmNA9RlAIIigQROvf19eb0osXSU53fZyFMDCFhBggICk3PB4dWl5VIjucno6FBCAgMIQWQ1NwLCAos7Smq6enphIEIDGVlIeMjEFVDyMrlZGipAcokICAjKysWUdaPH2eFxk4NhMf2Pjq6OtZVAsLJXR29fW8+szw5O3nw8XHx9v5+jVGAQgKLDoYPPj719LF0pnkrntjxIgUODSJAw8lK24eHh4eHgkJLJyYhQUKCiIgIAcHV1ZVcWizlo+mpoeCEggNLjGcjuKoSVNXZX+dlYQSCCIpBAQNJhsHekdHbm7kFhs6nMfV3B/k6qkDBgokdvvb29aZ0NHMzOTo6+bb3vncPchAUVR2PB54fv742cfFmJXa5MbD4lkfPodBCXBsbkdeWVlVCQlwP4sYCwsLVHALCiUnV1dxabaWj4OBgYTAUh0bKZAyq6uqTl+6/NXUwRxTV3J4eCYNJmF7Tl9vuu5ERj7X1dXR0NAXFgIKCnR9+fHlxtCY1NHMzMnh5c7V1tw9yahMX2d7c3N/fvTnjcA4NpeO4+bpXFg++KtOZG1uuK7q6lVUVHPzww5NTVZUVFRUcC9yc2Vuk5SDgRERMpGuSRwjKJ2OqalG4PD07fPxXu7p7/27Zkp7b2aqX//6R6hc9N7evGOmwsGJQVR1f/7x5eXIw9LX3NnMwsLExtXd8OXm6FFNZ3tfZ29+7O2rREd9bo7j2/BEqnt+9q+7Zvo9F1lZWlrs9ufmXq6l6VdUVHFlZXt+MjuVkoEQYE+muLGiRjwrM5kTiRTEPris7fHy5uS0v7WyoUu7uOrr89wXjOLn27xvsqGq4/WvSmW+/KwfHx3q8d3W0cbAGSZ4/7676uSOBgaajpq4uPSs5O2qT2+82snO0c3u9/f2uPC4uPCOFBPO583O4/W6ionD7V1NZWdmq1UNItSYk7ehoaQyk0RGemw3mYmIGT0+3fqur6foj763u7SyoaqOzMnO0cHAws24vba0q6Wq92NP9/2sEw05zuXk09LSxAwPcndrt62kwsYGCyYNIzeePY7C2O3uudLSzcvb2/DMyRcmJiaOiYQEINTTzg8KJpw4ODl57f2++pqpUAoi1J62s5GCqPqTRFhefJ7RiRkfPj98vbenoaLmtpePuZGCosqKwcTBwcHHzL22vZuPpKrqzImZ2I0ZIi3y8ePP3tkbDlUvbGiWi4TDxkJi4hk5Ly6KiTLc5ebKz9rZ5PHYGw0KDw8iITAEBAUsN9oPCAogITk8PDw++dramRMDHTncbraTgYCInpGIHVs+OzkZHR8+N92fk4OBgsudk4uUkoukqKkZxBrFz8vZvbbfz8+PpKjih9CcjUFwdrjh5O3x8UdXV3ZskYWFis4edaOoHWFhDw0YO5fM8Ovv9fF57OUdDyUPBgUEBQUGBnVgHgoICCIjNDs+PHz+rcgyB0FZeX9ptoOAEZnQisEfW1s+Ix5HWicvn9bSisDA29eYhZicm49EqFgfMman6fbdnZ+tz8/KjI0Qmm6sXU13uMgfE83ZrEdH+ZeLwIvX3Al0kRxZf2BDT09+PdCZzHms5Xl5rk9NcVUDCAgKCgZ0bbBQBggICiE3fXphb2+rAyqxSUxXbrORgBF67cvL23le7lonJ0dSDy0v3/zk4uPGNDrU3Zubi4kWRlt/t6Gq7tydlZaPjYSIDDJvu6yprNiayBka0Z64RePe3s3q7fvcVXaHHDVpt09moxYTODo4OMQ9PnyxskulXFFRUVALJGhoEAEgQkpKR2drZ2drY6hAbbFMTFEtkIMQe/fp6ev1/mNFDicvJlJVLSu82I7KjQwKLC7d0piLwRkcrG6Xg4LJzNedlYWEwMADbLFFwsHBxdIXFh+xsbKhq/X18uTy/vRX2I0SNWhpRUUWQAgNIyM4NNTWnm6xoKKkX09KSkpkbbBIQGJvtUtKZ7+6/5oTjFppuVZRTHErh1+yrqjIyfP7hwMOJy94Q1FwK7zZjuLiHAktLd3Mx8XCGR08kJSBwcnn+dechYSLDFVsMozDy8vb3uVGYLOwEIDj/fLn49j6rOTOyFh8aCuUE6lETE1zJx4719Y3M5CDguK697VLSkqwkYCgRZ4yYU+u9drYjsLCH5+Xo1FRVnVh97REAQIFIZyLAw4nKn9DTmVrvMaa5KhYVnVt/67p9qkdGzk4ITW89Oz1+I4VBDR4c/7WyePj49v4eUd+sIERMNba8q3KmZ49yc7IU3QtLCDSHgNgoUpNU3LXOSyVMJKEw9r8tEVEABEwEQQFIipoY+Hz8/Hh4eHJ35WUEghUdfrwjRIBAgUpKzJSVWJsYV5eZv+aGTmWpKVkZ7+1r6dLqlhZHicnfLzx7Oz0qAEaN5+589vO5eDj29x5Rz6SAgd2vPK5h4gaO9TMzMkJJC0kdWADCCuwoEhJQyciLCEhBJTS2p68MhCCREVCDg8qbGhjjcfS0sTG5erzOyEFCiUqnsyIAQEMDSpssUxTc241W3g8PRsMOTe5tUu1v7Wnp6Glqu9fc2dru6/q7LikQB19N57j29vN4ert+PpHRRkMYn//urRERnlh+PDkyQglLC6RgAIFKSiAERERKnRyPA8iLJXY+p4yEBb3tUtKTW1rYY7FxdPHxsc9F+E8CgoLJSueyYYBCA4qbLa0RFx4NTJhRVseHh0efba3S7u3tLm3paKlr++7arKyoen29BABUnx9nsnOzdl5Wer8+mNEAw8tbpaRlICpfmA9iorBCCUtIiAgBQdiQgIEBAd2vu+tUlUiKJeamYQRmba+p6FLv7iZicvT1dXOzsfR0R4LCwsl3Z6OpEhMTHVsvZuNWA4KK7OhT0VDQ3i9trajrbyWm5emoqSl6fG2saaiqOzkA1BCZ2u87azs8Xlb7f24rBIBIi0tIgUFBSZ8FwwNGhoKJXQLCyUqbWpIUVIeL52T2ubiCQ8rM6OMiBSdtpuWpKnwjsbDW8ve3OXky9PVDwsLVHD73tirS0tKZL+52q1PTlYrkJGjoUlffrmflZaPi5Gcl4eipOKoy52Th4aMzslBTGWxt7quru7s+PTu9/SHAQMvbHVNVkJCc3paU1paWh52d2VKcW1qoKABUg45Ojae5utDVWxpsEAARb22m5aHjMTBxR8e4fHYzM3N8/VyVFRxd7r28vK6o6ChrfLx/GalTFUpMZGDoquam5+fm4+GipWXk6KMwMrL15WFhBnN8e6qq9qck2CprKz0uLisrERAUnZsYUVFZ0tLT19dU1NaV3y9v0hKbbOCggNSVVt4fZcbPalTbGmwQEK199+Li4kZwhgjI3jk29nNzefz/OxzZWV+8fCs/LgQEQAHh5memRZBHBopMZiHwMGbvfubm4bJ1JWTgobC4OHcOorBxvHlPUXiyzk2koWKE5QwMDSaqEBTdX8yGCppsqCrr09OSkpKZ768REqzo6JATk5Tenp/NQ0jwhdoaRBAdbCm5sfGxs7gDicvuMvb2eXlWx/V2H5jY+XOzNi4joQCICQGIi6ZFxZBWmw3vKOijZ+2m9PFixk4NpWBiMQfH8bQ0NP5/FkfzehdXA0gICAEBAQhKJfiSVF0vI4eLTORg8O5tKWvtUuv//ztb7GDqKqqSUxzfnwPDycfz52QB0NFKpGky+bn2+hDc3rPy9vb2cwfH9Xf3T4fzcnzvJqMAQgkJFQLJzs9R0lTdn22saClvra5rY+NwIo2koSIwdDGx9Pf+/5j4Ob2u0tIQQ4lIg8PDy8rn+akUXCexls+nZKL05uUhIWcmqz29PS8l40WyOKoQXpiDw9wcufn1TYoKqILkI3L5vPy6+6v7+vt7efxyR883N/dPdHZ5fyamYYBQnUkCws+P2GjRA4vN52QgKC0l5OWh4aI0NSYwcPH1c7n9fu9f16p5/y3sqFITldwcFdVdmi+5uJcc+bb+NnW1NX5jhQUNJzWmdiajpnUE8jIy+BcWg8PYnWu4ezx2CszoAEpnOby8uTj2/Pr5PSs48aJGjnd+/jZ8fHw8MmLhgB1ZEJQHj41M4BAVTw7OjAwMJIwkpKFhBTH09Pz6+v19Oz9//o1F8jn/LaxoqKlXXNxQlJsaLTg6Oju6s3c2dvX3dnkRklhvt7W2M7P3tXBwMLJychSVWJ1Zujr7fHy/pOCASw32NqaGRgu1s7H2IeIwRoaO5+8/Li4rPTwyI0SCGixSExYPD03MkFTWT47PDw5FSEhISEFHtv1/PHs49vcednR1CEhmc28tpONoqJOZWVRUmy2vOTo4eRY4dXZ5t7X2PmrXbu68tra8vXzzsPCwsbCyB0HLTM1F+jt9f1vloxAdW7a0okUGC7U0MWYFRgbGx8/fb1jY6zw8I7JqUABKzOjokZbYWFiVUJYPD4+ellaJycnJ3J6/f+67OHjx949GiEgIiI71deXlouGqKa6o0lObLa89EbgH1nq9H7s89/d2Obm8tzk5t7a8fHkqcrDxsbIDg8tLSInRer9/vqPDFJzvNqLFBQYN27GGRoaGx4eeH99vbiaycwXwYqJhgEsMZGCRGNvamRKSElZPt35Rg4PJyd2d7v3Y3nl4+Pn/BcICiUlJS0+15WUi8rgzBsjRU+/+90yFuDsXln0fF7n+dfW8q3th4mU2trYzBdEqavo5alYcHQlIi/crPH4PcIMHmH85soZGA19sRZcXmdnT197d32f1pnM5MkXBwwDAyYoMRBFb2pqsqGhQFx5fbxGAw9wcGy3ukUHIjzq6u6sAwgldCV0dfze0tKYi8jhDyUqY/f9+T0X6OxeWXl8R8ne39/6Y0WCACv7uJrEFDK7p6ro6FxxcXFxYtbZ+PRaQ1IPLpfyqKhYPH2XRE57Z7WlT19zLy40mJmOye2uTkxMSnMuIT9psWmTpqJATl98vERBcnAlLSuREgB0fFvhW0cDUCV0dW339u3t5tPQxMLCCiw3uEXJ2MzJ5VtZ9HwW5vz8+7z6RBBCt7m4RcjC+rSrpKn06V9lZe7v+fn+uEddXFInL5riqFx6f71F7mZvskhJQ1ceJyM6mJjB0JSHQ2ZIUVUnKzOdl5OmoqSrXX74yEZacHAtK5EAdLSsH8IfH0FQcHRta67t9u+r6+bOw8kPIjeehxnQmcbN5eHxmkWs/Lj6+j9ESbW/uf+mqEW9uY+GHXnl7fRj6uv9fpqKhZSpUXF/8uPo6f3/+nk9tLOxoUhJUx4eHh45nD9CACE0KgADDycraG6XkYGCjMvt9OTJ4llyVHQrkUP+/OXJyDnYUlNlbW9jR+T9uqvr6+3o6lokbp4UGRo61vLm48OKipTR3Nw+NcLhubn1+Y2MuL71yozI2Nvb29jk5/o1FBUhNJRHZf/t4ePr9fj43DJus5ODoKJBWh4eHnxpaqFJCCIgBAIPIyszl5aKNIzi9fLkyMvjVXpzc3bYz/vxycgDKvhaX3exkzKO9GOsq+np6l5H6Hq8FxkZGzqd2MnAFBSRYDWYnNTQ0Jnc3tqLwIy8to+GhsLx8fHz2ubm2BMUCAsiKZGevOTJy+f28fjZ0ZWVlIWBjKhcWh4ef2mxgkBRDgoKDw8PLzGVm667p6js5eDg41ULcPD8/Nr5+czCDEJ1v+7uRRMhMZzc8OXkrqrgH8LJ3tYfHR0dPn2ejYgZsGqhRCA2ldLH0d3c08XAybyXj4aMmv3259r58eTJjlJWVgkiKSgxisvn9uzs8c4aNjEwhYrM6OhZWnp/toOEA0FTVHFWTWV3aLZuu6emqOHMyehWVFQlOdX5/v394UdDZWu7ruikAwYrndTczMw9REbCyefz3tvqXFl6vZqIGWBqsKBAViUrl8PT19zNwhkbO5eDhgx8/qzi29jY5eDLrFdRUAkiKSk2+fbs7Ozmwx05OpzW3NHJ6+vqfr2ThsAOUk5NcWVf9363t765lqSkWD3lrFZUCQsk+vv7fu7q7ve7Y2NHROKoV7TX19zM0T0WFsrn7Oz19fbpXX6+q6pParORhqhPTW1h5/P7+uSpUg8jNoECJn/6rODn1dU94MvZuE5MUVUlLWz+7Ozs7OjiUlUnP9eZNdnmyR0nN5TAw80OV/fu9vbr9Z+2l5uPjYYMJjm4Q1BQVHR39fv6eequu7tmjocTyMjCNJWdno7G0MTI6Pbs8fz19e3v/f/ur7WypoSEiYsytLituvw9PY4DDg8hFQwvvPzm4O32/D3g4/Pfrk5MTXFsaP5H7PHs6KhBCQ83n5oPno7IDCMuOMfLyw9y+e327evz152ci4uEhBQaOjSRUlBCbb/v///397uyo6ASBSEWGRkaOp2djsPFx+Surqzy/PT27+31/GNjua2kHBQUODqYmJiUExU6xBwODyYmYn++9urq7Ozszc3r7///r0lMTW1o+uTk8PDj4kFSVS29hw4umkYOJyd88svLHif69vbt6PX535SFhRUCGR89O5xjTWVvuu7///25uZaHggEGYRwcHR0/Nzacj/Py8BMTGp769P2t6fX8Y6y5uaRAWFg8OTqYOiEVODvcWFJVc2Z7//s9W+TNzMzOzo7Mnp60pUlKZGtjyMbY5OPiqFBVLZ+OUna86Fxadn+sys95cn/09Orq9v38jhQYDQ0eW3l5brRHY/ub2Pqbm5uLgYERAHVmQUZYWXx9OzbX/KyNFAUgKTrXvKbi7fjc8Lm0pKJBWFp4eDU7OTVhfD/gXWV3fv382dHExMLH2+bhGxo0nJ0ypK+3uBMMJzs95OuoUFVwfbhO9/3uqk53YMrL3vJ+fnl5F8jM+vSpXFpaHh5yY15/P3hF2tKZmJiYhYERBABtu+3oSU5fe2M8N52ehxICCiUsK5+fh43D0dbYm5ODokBYW3phZ3t7frR8Pnnu7vR5eY7G0MfHx9757VgdGxo2nYqJlpuJGA8HIZzY46hRcXF/vu729PRFqvbM4ufz2djcPT3Iw9OeNUfoXVlaW3B0dWFykabLx8SKmJiFAgBCbbGu4sqp6e57X158fZ6GAQgLJS0tlZyKwMXQ1NAVMJKBEhmsY2+yp6dHOT07O5nL1T0TwMHQ0Mfb+PztRlgdW/qf0gUglBgFBRE4Np7mqk5lZGu85I4TihOOyebm7ebG0DqZPUfo5taeF8jgHR5idW11RVIu0sPOF8LROwxCdbe0msLKyDzs6/ZFX35vtEQDCQskdCwgIZKLxdA6OBUwFREYF3y9vriPjwwNODs70sfZxsHBxcfROSf6+vKrql17/fnmUnBiDAwCGj5uabrk6We1r+2NiBU4NIqJ2PDgyR85Ozs1xBOH2p49FhkMYG1qSnVFAwrU1eXh4VUlClVpvI7Gx8kdYLLp7c2auLyaREBWVHF2IgoiIZjFxTo4GBoXQ156fH0zj63vSVImPt3W0dHCysvT29vZL57c2eSqr/fv9fXv76YdUlhjb2ux8Nvx+ripjYgZGzw5Gho7nuDgWVs8OzgVFYqYnJnIDkJtarKnRRYBCCwumuXsWgsKIiueycvMExlpsKFEidA6OpmNRFJxc1UKCgslI8XQ1DkdW3leX3p6PjeW5rqiQB6e397V2ubr6+fx8VsnN57wxo5HrO31/ObJGR/ur2e/fzXO8Xk+PeGoHB1bWnhaWvjf5OBZXno+PR0dHzU2nltCZGq3pqaGiAEIJCwj2ezgUAolKzfDz8MZNWmwoIISOC47OonAHmJVVVRWBid4Hjw/PFtbeHhaPCY8f7z18uhAUj8/YW9nta+q6PHZHlUvl8QaGjg4zPHwyQwOfLquu7gn3vP07OXZ8KpERnh4d3td8/v0XV1eXnp5WVleenxub2S1uZaWgoAWAQskJS1/7FxCTWRrZuvP4kZ8trCAghw8Pjs5GAwjKlVzTVEOeHhaeGF4Hh4vJg4eOTt9kdryrKpOe3dsa7WyoaWo4VsPDywuDQ0NOTnV1czICCI3vPCaBiz7/fDMzNqaqaJGYWtnS6gf155HWXpPe09dU1RUcH1pt6aPj4OAAKNMUSR0bP/sWEOxZmtm6e+rr/+9nIRAQXp8PB4eJmJ3ZXOjQUN8eGBnskpTHicjJ1JaLywsP/HwXaVdcmi2uaaChkZZVQ8PLy8eHnJ4edXV0cgDDyyVNBMILW76F8y4urqsREl+sbQQEho6NtJ5fmf3r6VRCQslLWiTpoOEEQej96FMZWV+2snIJtaZnDXJ9u6v9/S8pkBBeHx4el9zb7+vQgcSHT94a7OySElaVXBwVVdxcHS85T01RlgeaLaWi4iIF1lTVVV8dlp68MzR0dHRHVJVCiE0igovnzXEPbS3p6uqSV07kYQSGzk3n7m8mhcXjAEGCwstK5WUgog8uLisqV27ZuTF04wm+tnW0dnb2trm5vqwQBwyf2d7X/f/tEWGDAxga2tvs7SiSE5fcXBidXFxdp7N2T0XXENoto+MEhk99F1NT2e67ebCw9HR1dhHQ1IJDy46JS+fmdCetrGmpMhGSR00ERwbOX22uJkhIg2GASp1VnArnZSG4rnazMaOzJrGw8uLhC7X5dXV1drah4cTnBNESWu3Zu3m29qZERJYWmpqoe6Xk6alSF1NVHRgc3F8283Zx83hXX+zragcHT//r6/3ta/r4+DK1dzZ+PRdUVBVdn90dt3Q1deQkIOGwMmoRh0ZHB18vZOKhQUgIhZRcWBTc39u1uPo5seKiorRjsfM5IwCKZ2a8djV+PoQDAUumamvtbrk4+fz2sQYG1pFa7OgqNeclIOi6e5WcC8y5fjx8fLn8+XqabOmpEAdfW5H7Li46Kno4OLO3Nz4+qxJUU13b3r62cfY0jExg4zJwsKoWFlDXX+9ExQVODsscKdNeB56f7705eQdBgYFIzSKx9GHAQglNzOZ2NXdMhZCQicv2u3yh87r6/WPHB48GzJpsYIW3NScicLh6kMJJ9HH3D5596/27Kxps6GiQFg3N8TZ0dHM4ODg6Ov5+PjdmlxOZWe6897O2disbraPjcjCyalGWVp6fj0ZHXp8dXVxe19OWmFru+jh5ENQUAkKIi7V0cIBUHp9OjSc1CM0mbhLSm+5jok4mczn9upcWh54a7Oxghzc1dXOyeXsR1Bw+M34Yb67r+nJtLOwo6BISXKe0djZ0ZnC4eqqXHn4mzJtTU1FRY7H1cfVnr63uY/DyMDGjuhdX3p6Wlpzc3d/YfS4t0tLarFFqeDkQ1BQUAkLcD48F1BWeno8NTucCgounZpFuqaIFDg61NPYR0Rde/ezs4CCwJvfmo7b8/KpUXFjXn63v7nrpKi2kJGRgqKiBtbW3MzGOMQ9rOhBVSUqbWpLRBQRFNDS09U=",Fn;function Ep(){if(Fn)return Fn;let i=atob(gy),e=new Uint8Array(16384*4);for(let t=0;t<16384;t++){let n=4*i.charCodeAt(1024+t);for(let s=0;s<4;s++)e[4*t+s]=i.charCodeAt(n+s)}return Fn=new Ot(e,128,128),Fn.colorSpace=Nn,Fn.flipY=!1,Fn.wrapS=Fn.wrapT=qt,Fn.generateMipmaps=!0,Fn.minFilter=Ut,Fn.magFilter=ht,Fn.anisotropy=2,Fn.needsUpdate=!0,Fn}var xy=`
 float hashCell(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
 float groove(float d,float r,float aa){return (1.-smoothstep(max(.0,r-aa),r+aa,d))*min(1.,r/aa);}
 vec2 jointMask(vec2 d,vec2 r,vec2 aa){
  return (1.-smoothstep(max(vec2(0.),r-aa),r+aa,d))*min(vec2(1.),r/aa);
 }
`,vy=`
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
`,yy=`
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
`;function Cp(i,e){return i.normalMap=Ep(),i.customProgramCacheKey=()=>e?"coastal-pine":"flamed-granite",i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("void main() {",xy+`
void main() {`).replace("#include <color_fragment>",`#include <color_fragment>
`+(e?yy:vy)).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(finishRough,.16,.98);").replace("#include <normal_fragment_maps>","normal=normalize(tbn*vec3(slope,1.));").replace("#include <aomap_fragment>",`#include <aomap_fragment>
     reflectedLight.indirectDiffuse*=occlusion;
     reflectedLight.indirectSpecular*=occlusion;`)},i}var Vs=Math.PI,qn=2*Vs,Tn=(i,e,t)=>new H(i,e,t),_y=Tn(0,1,0),Br=i=>()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296;function Ic(i,e,t){let n=i==="stone",s=i==="wood",r=i==="grass",o=i==="tar",a=n?320:256,l=256,c=new Uint8ClampedArray(a*l*4),u=n?[177,171,164]:s?[148,112,88]:r?[141,125,78]:[85,85,90],f=Float32Array.from({length:160},()=>22*e()-11);for(let p=0;p<l;p++){let _=15-(p>>4),m=f[31-(p>>3)];for(let g=0;g<a;g++){let v=(p*a+g)*4,M=(g+(_&1)*16)%a>>5,w=(n?f[_*10+M]:s?m:0)+(e()+e()-1)*(o?63:r?57:35);c[v]=u[0]+w,c[v+1]=u[1]+w,c[v+2]=u[2]+w;let S=(p>>5)*8,x=S+8&63,b=g>>5,I=b+1&7,R=(g&31)/32,F=(p&31)/32;c[v+3]=n||s?255:128+11*((f[S+b]*(1-R)+f[S+I]*R)*(1-F)+(f[x+b]*(1-R)+f[x+I]*R)*F)}}if(r)for(let p=0;p<5800;p++){let _=e()*a,m=e()*l,g=e()-.78,v=e()-.58,M=3+e()*7,y=e()<.47?-43:51;for(let w=0;w<M;w++){let S=((m&255)*a+(_&255))*4;c[S]=c[S]*.58+(u[0]+y)*.42,c[S+1]=c[S+1]*.58+(u[1]+y)*.42,c[S+2]=c[S+2]*.58+(u[2]+y*.78)*.42,_+=g,m+=v}}let h=new Ot(new Uint8Array(c.buffer),a,l);h.colorSpace=kt,h.wrapS=h.wrapT=qt,h.generateMipmaps=!0,h.magFilter=ht,h.minFilter=Ut,h.anisotropy=t?2:4,h.needsUpdate=!0;let d=new Rt({map:h,vertexColors:!0,roughness:.88});return s||n?Cp(d,s):(d.customProgramCacheKey=()=>i,d.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec4 grain=texture2D(map,${r?"mat2(9.,-3.,2.,4.)":"mat2(5.,-3.,3.,5.)"}*vMapUv);
   float patchiness=texture2D(map,vMapUv*.193).a+.46*sampledDiffuseColor.a-.73;
   float speck=grain.r-${r?".269":".099"};
   diffuseColor.rgb*=max(.37,1.+${r?"1.52":"2.3"}*speck+.49*patchiness);
   ${r?"diffuseColor.rgb*=mix(vec3(.73,.92,.87),vec3(1.14,1.02,1.12),smoothstep(-.29,.26,patchiness+.29*grain.a-.145));":""}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(.85+.23*patchiness+.32*speck,.54,.99);").replace("#include <normal_fragment_maps>",`vec2 slope=vec2(dFdx(speck),dFdy(speck));
    normal=normalize(normal-vec3(slope*1.7,0.));`)},d)}function My(i){let e=Br(20097),t=i?128:256,n=t-1,s=Float32Array.from({length:384},e),r=new Float32Array(t*t),o=new Uint8ClampedArray(t*t*4);for(let c=0;c<t;c++){let u=c/t,f=.21*Math.sin(qn*u*3)+.059*Math.sin(qn*u*14);for(let h=0;h<t;h++){let d=h/t,p=16*d+f+.063*(e()-.5),_=8*u+.17*Math.sin(qn*d*6+f),m=Math.floor(p),g=Math.floor(_),v=10,M=10,y=0;for(let x=g-1;x<=g+1;x++)for(let b=m-1;b<=m+1;b++){let I=((x&7)*16+(b&15))*3,R=p-b-s[I],F=_-x-s[I+1],O=R*R+F*F;O<v?(M=v,v=O,y=s[I+2]):O<M&&(M=O)}let w=Math.min(1,(M-v)*5),S=h+t*c;r[S]=.23+(.43+.23*y)*w+.15*(e()-.5)-.18*v,o[S*4+2]=r[S]*255,o[S*4+3]=255*(.63*y+.37*e())}}for(let c=0;c<t;c++)for(let u=0;u<t;u++){let f=4*(c*t+u);o[f]=127.5+.36*t*(r[c*t+(u-1&n)]-r[c*t+(u+1&n)]),o[f+1]=127.5+.27*t*(r[(c-1&n)*t+u]-r[(c+1&n)*t+u])}let a=new Ot(new Uint8Array(o.buffer),t,t);a.wrapS=a.wrapT=qt,a.magFilter=ht,a.minFilter=Ut,a.generateMipmaps=!0,a.needsUpdate=!0;let l=new Rt({vertexColors:!0,normalMap:a,roughness:.91});return l.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec4 plate=texture2D(normalMap,vNormalMapUv);
    vec4 flake=texture2D(normalMap,vNormalMapUv*vec2(3.7,2.8));
    float crust=smoothstep(.62,.89,.67*plate.a+.41*flake.a);
    vec3 rind=mix(vec3(.79,.84,.88),vec3(1.14,1.02,.95),plate.a);
    diffuseColor.rgb=mix(diffuseColor.rgb*rind,vec3(.205,.218,.153),crust*.72);
    diffuseColor.rgb*=max(.18,(.06+1.47*plate.b)*(.54+.73*flake.b));`).replace("#include <normal_fragment_maps>","normal=normalize(tbn*vec3(2.2*(plate.rg-.5)+1.2*(flake.rg-.5),1.));")},l}function Rp(i,e,t,n,s,r){let{p:o,uv:a,rgb:l,indices:c}=i,u=Tn(),f=Tn(),h=Tn(),d=Tn(),p=new Fe(r),_=s*qn,m=0;for(let g=0;g<e.length;g++){let v=o.length/3,M=t[g],y=e[g];g&&(m+=y.distanceTo(e[g-1])),u.subVectors(e[Math.min(g+1,e.length-1)],e[Math.max(g-1,0)]).normalize(),f.set(u.y,-u.x,0).normalize(),h.crossVectors(f,u);for(let w=0;w<=n;w++){let S=qn*w/n+_,x=Math.cos(S*5+s)+.53*Math.cos(S*3-.27*m),b=M*(1+x*(y.y<.1?.145:.047));d.copy(y).addScaledVector(f,b*Math.cos(S)).addScaledVector(h,b*Math.sin(S)),o.push(d.x,d.y,d.z),a.push(w/n,s+m/(n>6?1.19:.63));let I=255*(y.y<.1?.52:1+.075*x);if(l.push(Math.round(p.r*I),Math.round(p.g*I),Math.round(p.b*I)),g&&w<n){let R=v+w,F=R-n-1;c.push(F,R,F+1,R,R+1,F+1)}}}}function Ih({p:i,uv:e,rgb:t,indices:n,normals:s}){let r=new ut;return r.setAttribute("position",new Ve(i,3)),r.setAttribute("uv",new Ve(e,2)),r.setAttribute("color",new si(t,3,!0)),r.setIndex(n),s?r.setAttribute("normal",new Ve(s,3)):r.computeVertexNormals(),r}function by(i){let e=document.createElement("canvas"),t=i?256:384;e.width=e.height=t;let n=e.getContext("2d"),s=Br(7341),r=Array.from({length:7},()=>[]),o=(c,u,f,h,d)=>r[c].push(u,f,h,d);for(let c=-5;c<=5;c++){let f=249-Math.abs(c)*2,h=c*.23+(s()-.5)*.18,d=198-Math.abs(c)*22+s()*14,p=Math.sin(h)*d,_=-Math.cos(h)*d;o(0,128,f,128+p,f+_);for(let m=0;m<13;m++){let g=.16+.064*m,v=h+(m%2?1:-1)*(.39+.74*s())*(1.32-.71*g),M=128+p*g,y=f+_*g,w=(.14+.12*s())*d,S=Math.sin(v)*w,x=-Math.cos(v)*w;o(1,M,y,M+S,y+x);for(let b=0;b<28;b++){let I=.23+s()*.77,R=v+(b%2?1:-1)*s()*1.18,F=7+s()*13,O=M+I*S,U=y+I*x,k=2+Math.min(4,Math.floor(1.57*g+1.16*I+s()*2.36));o(k,O,U,O+Math.sin(R)*F,U-Math.cos(R)*F)}}}n.translate(t*.5,t*.974),n.scale(t/324,t/290),n.translate(-128,-249),n.lineCap="round";let a=["#b38865","#967554","#728067","#94a47c","#bcc896","#d2dca6","#f5eab4"];r.forEach((c,u)=>{n.beginPath(),n.strokeStyle=a[u],n.lineWidth=[3.5,1.75,1.72,1.54,1.32,1.06,.81][u];for(let f=0;f<c.length;f+=4)n.moveTo(c[f],c[f+1]),n.lineTo(c[f+2],c[f+3]);n.stroke()});let l=new ri(e);return l.colorSpace=kt,l.anisotropy=i?1:2,l}function Rh(i){let e=[],t=[],n=[],s=[],r=[];for(let o=0;o<i;o++){let a=o*2.4,l=Math.cos(a),c=Math.sin(a),u=.76+.12*Math.sin(o*17),f=.91+.26*Math.cos(o*7),h=e.length/3;for(let d=0;d<=2;d++)for(let p of[-1,1]){let _=d*.5,m=p*u,g=(_-.035)*1.32*f;e.push(m*l+g*c,(_-.035)*(.42+.83*Math.sin(o*5.5))+_*_*.33,g*l-m*c),r.push(.61*c+p*.52*l,.19+.33*_,.61*l-p*.52*c),t.push((p+1)*.5,_);let v=106+139*_;if(n.push(v,v,v),d&&p===1){let M=h+2*d;s.push(M-2,M-1,M,M,M-1,M+1)}}}return Ih({p:e,uv:t,rgb:n,indices:s,normals:r})}function Sy(i){let e=Br(5591),t=[],n=[],s=[],r=[],o=[];for(let a=0;a<(i?10:17);a++){let l=2.4*a,c=Math.cos(l),u=Math.sin(l),f=.22*e(),h=a<2,d=h?.011:.014+.022*e(),p=h?.26:.27+.49*e(),_=h?1.28+e()*.25:.45+.62*e(),m=h?[0,.7,.82,1]:[0,.56,1];for(let g of m){let v=h&&g===.82?.036:d*(1-.97*g),M=t.length/3,y=(.31+.68*g)*(.78+.21*e());for(let w of g===1?[0]:[-1,1]){let S=f+g*g*p;t.push(c*S-u*v*w,g*_*(h?1:1.45-.6*g),u*S+c*v*w),o.push(.43*c,.73,.43*u),n.push((w+1)*.5,g),s.push(255*y,(h?231:194)*y,(h?163:99)*y)}g>0&&r.push(M-2,M-1,M),g>0&&g<1&&r.push(M-1,M+1,M)}}return Ih({p:t,uv:n,rgb:s,indices:r,normals:o})}function Ip(i,e,t,n){let s=new ko({map:e,vertexColors:!0,side:Yt,alphaTest:e?.29:0,alphaToCoverage:!!e&&!t});return s.customProgramCacheKey=()=>e?"windbreak":"tussock",s.onBeforeCompile=r=>{r.uniforms.breezeClock=i,e||(r.uniforms.grassRange=n),r.vertexShader=`uniform float breezeClock, grassRange;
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
   diffuseColor.rgb/=max(.34,sampledDiffuseColor.a);`))},s}function Pp(i,e,t,n={}){let s=Br(82171),r=Br(712039),o=[],a=(Z,xe,Me,Le,Ce)=>o.push([Z,xe,Me,Le,Ce]);a(0,.021,0,14.6,14.6),a(41,-.015,-63,12,12);let l=Ic("stone",s,t),c=Ic("grass",s,t),u=Ic("wood",s,t),f=Ic("tar",s,t),h=Br(1487584939),d=new Rt({vertexColors:!0,roughness:.41,metalness:.37}),p=new Rt({vertexColors:!0,roughness:.82}),_=new bn({vertexColors:!0}),m=new Map;function g(Z,xe,Me,Le,Ce,J,A=0,re=0){if(re){let te=Z.attributes.position,$=Z.attributes.normal;for(let oe=0;oe<te.count;oe++){let E=Math.abs($.getY(oe))<.6,T=E&&Math.abs($.getX(oe))>.7?te.getZ(oe):te.getX(oe);Z.attributes.uv.setXY(oe,(T+Le)/re,((E?-te.getY(oe):te.getZ(oe))+J)/re)}}typeof A=="number"?Z.rotateY(A):Z.applyQuaternion(A),Z.translate(Le,Ce,J);let B=Z.attributes.position,q=new Fe(Me).multiplyScalar(255),N=new Uint8ClampedArray(B.count*3);for(let te=0;te<B.count;te++)q.toArray(N,te*3);Z.setAttribute("color",new At(new Uint8Array(N.buffer),3,!0)),m.has(xe)||m.set(xe,[]),m.get(xe).push(Z)}let v=(Z,xe,Me,Le,Ce,J,A,re,B=0,q=0)=>g(new Wn(J,A,re),Z,xe,Me,Le,Ce,B,q),M=(Z,xe,Me,Le,Ce,J,A,re,B=16)=>g(new Oi(J,A,re,B),Z,xe,Me,Le,Ce);function y(Z,xe,Me,Le,Ce,J=7){let A=Le.clone().sub(Me),re=Me.clone().lerp(Le,.5);g(new Oi(Ce,Ce,A.length(),J),Z,xe,re.x,re.y,re.z,new Mn().setFromUnitVectors(_y,A.normalize()))}function w(Z,xe,Me,Le,Ce){let J=new Oo(new Ar(Me.map(([A,re])=>new Re(A,-re))));J.rotateX(-Vs/2),g(J,Z,xe,0,Le,0,0,Ce)}let S=Mp.map(Z=>Z[0]===140?[110,-92]:Z[0]===109&&Z[1]===-51?[107,-56]:Z);w(c,12829613,S.flatMap(Z=>Z[0]===90?[[90,-38],[89,-38],[82.25,-38]]:Z[0]===89?[[82.25,29],[89,29],[89,31]]:[Z]),-.045,7),w(l,16777215,[[-211,-27],[0,-27],[82.28,-24],[82.28,29],[79,35],[63,53],[60,40],[-11,40],[-11,24],[-211,20]],-.012,6),w(l,15657705,[[2,-42],[80,-42],[95,-55],[106,-72],[109,-86],[96,-99],[0,-168],[-5,-114]],-.022,6),w(l,14800850,[[57,53],[65,51],[65,93],[73,159],[64,159],[53,91]],-.02,6);function x(Z,xe){for(let Me=1;Me<Z.length;Me++){let[Le,Ce]=Z[Me-1],[J,A]=Z[Me],re=Math.hypot(J-Le,A-Ce),B=Math.atan2(Ce-A,J-Le);xe(re,B,(N,te=0)=>[Le+(J-Le)*N+Math.sin(B)*te,Ce+(A-Ce)*N+Math.cos(B)*te],Me)}}x(sa,(Z,xe,Me,Le)=>{let[Ce,J]=Me(.5);v(f,16777215,Ce,-.101+Le*6e-4,J,Z+1.5,.22,7.2,xe,5);for(let A of[-3.24,3.24,0]){let[re,B]=Me(.5,A);v(p,A?13814200:14983996,re,.034,B,Z,.007,.105,xe)}});for(let Z=-4;Z<=4;Z++)v(p,16117469,56,.046,Z,6.2,.008,.46);for(let Z of[-23,-21,18,20,-5,5])v(l,9867148,-80,-.003,Z,252,.015,.37,0,5);for(let Z=-203;Z<49;Z+=12)v(l,13286316,Z,-.005,-1,1,.01,44,0,6);for(let Z of[8,8.38,12.5,13.3,18]){let xe=new As(Z,Z+(Z===13.3?.68:.18),128);xe.rotateX(-Vs/2),g(xe,l,11571577,0,.011,0,0,6)}for(let[Z,xe,Me,Le]of[[5.32,.075,.18,9537670],[5.04,.19,.16,11839902],[4.83,.285,.1,4802641],[4.51,.34,.08,5399915],[2.1,.415,.2,4012857],[1.87,.598,.246,7561817]])M(p,Le,0,xe,0,Z,Z+.018,Me,96);for(let Z of[4.68,3.7,2.38])g(new Cs(Z,.047,8,100).rotateX(Vs/2),d,13209929,0,.39,0);for(let Z=0;Z<48;Z++)v(d,11766359,3.03*Math.cos(Z*qn/48),.389,3.03*Math.sin(Z*qn/48),1.08,.025,.056,-Z*qn/48);let b=Array.from({length:6},()=>[]);function I(Z,xe,Me,Le){let Ce=new Et;Ce.position.set(Z,xe,Me),Ce.rotation.set(h()*.38,h()*Vs,h()*.32),Ce.scale.set(Le*(1+h()),Le*(.34+h()*.62),Le),Ce.updateMatrix(),b[Math.floor(h()*6)].push([Ce.matrix,new Fe().setScalar(.51+h()*.7)])}x([...S,S[0]],(Z,xe,Me,Le)=>{for(let Ce=0;Ce<Math.ceil(Z/2);Ce++){let[J,A]=Me(Ce/Math.ceil(Z/2));if((J<88||A<-38||A>29||J>90)&&v(f,8947594,J,-2.1,A,2.5,4,.6,xe,2),Math.abs(A)<205&&J>42)for(let re=0;re<3;re++){let[B,q]=Me((Ce+h())/Math.ceil(Z/2),-h()*7);I(B,-2.82,q,.34+h()*1.8)}}});for(let Z=0;Z<106;Z++)I(135+(h()+h()-1)*17,-2.6,-44+(h()+h()-1)*21,1+h()*3.35);for(let Z=0;Z<74;Z++)I(116+(h()-.5)*22,-2.95,-83+(h()-.5)*33,.55+h()*2.45);for(let Z=0;Z<176;Z++)h();let R=Ap(i,b,t,n);for(let Z=0;Z<=12;Z++)v(l,Z>9?7761512:12761515,82.65+Z*.53,-.14-Z*.207,-4.5,1.1,.263,67.4,0,3.8);function F(Z,xe=.02){x(Z,(Me,Le,Ce)=>{let J=Math.ceil(Me/2.15);for(let A=0;A<=J;A++){let[re,B]=Ce(A/J);M(d,3883335,re,xe+.52,B,.047,.073,1.04,8),M(p,6513251,re,xe+.08,B,.1,.12,.16,8)}for(let A of[.24,.49,.73,1.03])y(d,A>1?10387555:9606037,Tn(Ce(0)[0],xe+A,Ce(0)[1]),Tn(Ce(1)[0],xe+A,Ce(1)[1]),A>1?.057:.019)})}F([[107,-74],[106,-69],[100,-58],[91,-50],[82,-43],[82,-20]]),F([[82,-5],[82,29],[79,35],[65,56],[63,73],[63,88],[70,151]]);for(let[Z,xe,Me]of oa){g(new Oi(Me,Me,.51,48),u,16777215,Z,-.216,xe,0,4);let Le=[];for(let Ce=0;Ce<=64;Ce++){let J=Ce*qn/64,A=Z+(Me-.09)*Math.cos(J),re=xe+(Me-.09)*Math.sin(J);if(Math.abs(J-Vs)<(Z<150?.51:0)||Math.abs(J-3.61)<(Z>150?.35:0)||Z<150&&Math.abs(J-.465)<.54){F(Le.splice(0));continue}Le.push([A,re]),Ce%7===0&&M(p,4931904,A,-2.31,re,.18,.3,4.2)}F(Le)}ra.forEach(([Z,xe,Me,Le],Ce)=>x([[Z,xe],[Me,Le]],(J,A,re)=>{let B=Ce?3.83:0,q=Ce?5.98:3.85,[N,te]=re(.5);v(u,16447990,N,-.21,te,J,.484,3.9,A,4);for(let $ of[-1.85,1.85]){F([re(B/J,$),re(1-q/J,$)]);for(let oe=B+1;oe<J-q;oe+=5){let[E,T]=re(oe/J,$*.8);M(p,4932928,E,-2.47,T,.17,.28,4.7)}}}));let O=[];function U(Z,xe,Me=5.6){O.push([Z,xe]),a(Z,.026,xe,.86,.86),e.round(Z,xe,.19),M(d,4210496,Z,Me*.5,xe,.055,.108,Me),M(d,4735818,Z,.32,xe,.14,.2,.64);for(let Le of[-1,1])y(d,4735558,Tn(Z,Me-.65,xe),Tn(Z+Le*.82,Me,xe),.044),M(_,16768941,Z+.82*Le,Me,xe,.18,.12,.22),M(d,4342342,Z+.82*Le,Me+.15,xe,.08,.26,.12)}for(let Z=-198;Z<=42;Z+=24)U(Z,-21.8),U(Z,19.8);for(let Z of[-36,-19,17,36,62,82,108])U(Z<35?66:54,Z);for(let Z=-8;Z<=8;Z++)for(let xe of[49,64])if(Math.abs(Z)>2){let Me=Z*2.3;M(d,5460309,xe,.39,Me,.097,.1,.78,10),M(d,12296056,xe,.71,Me,.102,.102,.064,10),e.round(xe,Me,.11)}for(let Z of[-19,19])for(let xe=-184;xe<39;xe+=24){e.block(xe,Z,2.35,.65),a(xe,.019,Z,3.85,1.52);for(let Me of[-.88,.88])v(d,3419952,xe+Me,.235,Z,.11,.46,.55);for(let Me=-2;Me<=2;Me++)v(p,9330751,xe,.47,Z+Me*.109,2.35,.072,.096);for(let Me=0;Me<3;Me++)v(p,8673084,xe,.605+Me*.14,Z+Math.sign(Z)*.28,2.35,.11,.063)}let k=new Map,j=My(t),se=n.clock??new _t(0),X=new Et;function ie(Z,xe,Me){let Le=Z<-248,Ce=Le?"ridge":Z>0?"strip":Math.floor(Z/65)*2+(xe>0?1:0);k.has(Ce)||k.set(Ce,{foliage:[],tufts:[],leaders:[],forks:[],distant:Le});let{foliage:J,tufts:A,leaders:re,forks:B}=k.get(Ce);a(Z,-.037,xe,Me*.62,Me*.58),e.round(Z,xe,.18);let q=Tn(Z+h()*1.3-.65,Me*.78,xe+h()-.5),N=Tn(Z,-.15,xe),te=N.clone().lerp(q,.46).add(Tn(-.22,.012,.16*Math.sin(Z))),$=N.clone().lerp(te,.17),oe=N.clone().lerp(te,.51);oe.z+=.058*Math.cos(xe),oe.x+=.053*Math.sin(Z),re.push([[N,$,oe,te,q],[.035*Me,.031*Me,.026*Me,.022*Me,.008*Me],Le?6:t?9:12,r(),7427912]);let E=qn*r();for(let T=0;T<9;T++){let L=E+T*2.38+.38*(r()-.5),V=Me*(.32-T*.032),G=q.clone().add(Tn(V*Math.sin(L),(.05*T-.19)*Me,V*Math.cos(L))),P=te.clone().lerp(q,.084+T*.105),z=P.clone().lerp(G,.62);if(z.y-=.135,z.x+=r()*.16-.08,z.z+=r()*.16-.08,re.push([[P,z,G],[.061,.039,.013],Le?3:5,r(),6573633]),!Le)for(let W of[-1,1]){let Y=G.clone().add(Tn(.098+W*Me*.103*Math.cos(L),.132,-W*Me*.112*Math.sin(L)));B.push([[z,Y],[.027,.009],4,r(),6705216])}X.position.copy(G),X.rotation.set(h()*.4-.2,L,h()*.36-.18,"YXZ"),X.scale.set(Me*.23,Me*(.07+h()*.07),Me*.18),X.updateMatrix(),J.push([X.matrix.clone(),new Fe([5465922,6320967,5269321,7501893][T%4]).multiplyScalar(.77+h()*.63)])}if(!Le)for(let T=0;T<8;T++){let L=qn*r(),V=.31+r()**2*2.6,G=Z+Math.cos(L)*V,P=xe+Math.sin(L)*V,z=r(),W=.065+.19*r()**2;for(let Y=0;Y<4;Y++){let ae=G+(r()-.5)*.64,ce=P+(r()-.5)*.38,D=W*(.54+r()*.85);ae>0&&(ce<-41.5||ce>-27+.0365*ae-.4)||(X.position.set(ae,-.048,ce),X.rotation.set(0,qn*r(),0),X.scale.set(D,D*(.85+r()*.47),D),X.updateMatrix(),A.push([X.matrix.clone(),new Fe(z<.26?10067544:z<.69?13084780:15324833)]))}}}for(let Z=0;Z<155;Z++){let xe=-219+h()*229,Me=(h()<.48?-1:1)*(30+h()*61);xe>-169&&xe<-109&&Me<0||xe>-95&&xe<-47&&Me<0||xe<-163&&Me>0&&Me<40||xe>-14||ie(xe,Me,3+h()*6)}for(let Z=0;Z<26;Z++)ie(4+h()*42,-30-h()*10,3.4+h()*3.6);for(let Z=0;Z<40;Z++)ie(-274-h()*95,h()*368-180,8+h()*10);let Q=128,ne=new Uint8Array(Q*Q*4);for(let Z=0;Z<Q*Q;Z++){let xe=Math.hypot((Z%Q+.5)/64-1,((Z/Q|0)+.5)/64-1);ne.set([24,16,21,Math.round(138*Math.min(1,Math.max(0,(1-xe)*1.68))**2)],Z*4)}let le=new Ot(ne,Q,Q);le.magFilter=ht,le.needsUpdate=!0;let fe=new Ht(new Ln(1,1).rotateX(-Vs/2),new bn({map:le,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),o.length);o.forEach(([Z,xe,Me,Le,Ce],J)=>fe.setMatrixAt(J,new Qe().makeScale(Le,1,Ce).setPosition(Z,xe,Me))),i.add(fe);let Te=new Ot(ne.map((Z,xe)=>xe%4===3?Z:255),Q,Q);Te.magFilter=ht,Te.needsUpdate=!0;let K=new bn({transparent:!0,depthWrite:!1,blending:Us,map:Te,color:16760693,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),ye=new Ht(fe.geometry,K,O.length);O.forEach(([Z,xe],Me)=>ye.setMatrixAt(Me,new Qe().makeScale(14,1,11).setPosition(Z,.017,xe))),i.add(ye);let Ee=new _t(30),me=Ip(se,by(t),t),_e=Ip(se,null,t,Ee),Ae=Rh(t?6:9),Pe=Rh(5),Ne=Rh(3),Ze=Sy(t),Ge=[];function Xe(Z,xe,Me,Le){let Ce=new Ht(Z,xe,Me.length);return Me.forEach(([J,A],re)=>{Ce.setMatrixAt(re,J),Ce.setColorAt(re,A)}),Ce.name=Le,Ce.receiveShadow=!0,Ce.computeBoundingBox(),Ce.computeBoundingSphere(),Ce.boundingSphere.radius+=.25,i.add(Ce),Ce}for(let{foliage:Z,tufts:xe,leaders:Me,forks:Le,distant:Ce}of k.values()){let J={p:[],rgb:[],uv:[],indices:[]};for(let N of Me)Rp(J,...N);let A=J.indices.length;for(let N of Le)Rp(J,...N);let re=new yt(Ih(J),j);re.name="Black pine \xB7 split bark",re.castShadow=re.receiveShadow=!0,i.add(re);let B=Xe(Ae,me,Z,"Black pine \xB7 terminal sprays");if(B.castShadow=!0,Ce){B.geometry=Ne;continue}let q=Xe(Ze,_e,xe,"Winter sedge");Ge.push({trunks:re,leaves:B,grass:q,coarse:A})}k.clear();for(let Z=0;Z<18*(1+258*2+216);Z++)h();let ot=new Ts(1,1);ot.setAttribute("color",new si(new Uint8Array(ot.attributes.position.count*3).fill(255),3,!0));let it=new Ht(ot,p,55);for(let Z=0;Z<55;Z++){let xe=1.21+Z*.07,Me=540+h()*164,Le=12+h()*62;it.setMatrixAt(Z,new Qe().makeScale(118,Le,145).setPosition(Me*Math.cos(xe),-10,Me*Math.sin(xe))),it.setColorAt(Z,new Fe(5396322))}it.name="Inland ridge",i.add(it);let pt;for(let[Z,xe]of m){let Me=new yt(Ec(xe),Z);Me.castShadow=Z!==_&&Z!==c&&Z!==f,Me.receiveShadow=!0,i.add(Me),Z===u&&(pt=Me)}return Object.assign((Z,xe,Me)=>{let Le=1-bt.smoothstep(n.sun?.y??1,-.092,.028);_.color.setScalar(.52+2.9*Le),K.opacity=.41*Le,ye.visible=Le>.001,R(xe,Me),Ee.value=(t?18:30)*Me;for(let{leaves:Ce,trunks:J,grass:A,coarse:re}of Ge){let B=Ce.boundingBox.distanceToPoint(xe.position),q=Ce.geometry,N=B<(t?17:32)*Me+(q===Ae?4:0),te=B<(t?66:104)*Me+(q!==Ne?9:0);Ce.geometry=N?Ae:te?Pe:Ne,J.geometry.setDrawRange(0,N?1/0:re),A.visible=A.boundingBox.distanceToPoint(xe.position)<Ee.value+(A.visible?4:0)}},{field:R.field,deck:pt,canopy:me.map,bark:j.normalMap})}function Lp(i,e){let t={...ks},n=new Set,s=document.querySelector("aside"),r=s.firstElementChild,o,a,l,c=0,u=0,f=0,h=0,d=1,p=!1,_=!1,m=w=>{d=Math.max(.65,Math.min(1.85,d*w))};i.addEventListener("wheel",w=>{p&&!w.ctrlKey&&(m(Math.exp(.001*w.deltaY)),w.preventDefault())},{passive:!1});let g=(w,S)=>{(w||S)&&(_=!0),t.yaw+=w,t.pitch=Math.max(-1.42,Math.min(1.42,t.pitch+S))};function v(){n.clear(),o=a=l=null,c=u=f=h=0,r.style.transform="",s.className="",s.style.cssText=""}addEventListener("blur",v),document.addEventListener("visibilitychange",v),addEventListener("keydown",w=>{!p||w.ctrlKey||w.metaKey||w.altKey||(n.add(w.code),w.code.startsWith("Arrow")&&w.preventDefault())}),addEventListener("keyup",w=>n.delete(w.code)),i.oncontextmenu=w=>w.preventDefault(),i.onpointerdown=w=>{if(!p)return;let S=w.pointerType!=="mouse",x={id:w.pointerId,x:w.clientX,y:w.clientY};if(S&&x.x<innerWidth*.43&&x.y>innerHeight*.53&&!a)a=x,s.style.left=a.x+"px",s.style.top=a.y+"px",s.className="active";else if(!o)o=x;else if(S&&!l&&!a)l=x;else return;i.setPointerCapture(w.pointerId)},i.onpointermove=w=>{if(a?.id===w.pointerId){let S=w.clientX-a.x,x=w.clientY-a.y,b=Math.max(38,Math.hypot(S,x));c=S/b,u=-x/b,r.style.transform=`translate(${38*c}px,${-38*u}px)`}else if(o&&l&&(o.id===w.pointerId||l.id===w.pointerId)){let S=()=>Math.max(12,Math.hypot(o.x-l.x,o.y-l.y)),x=S(),b=o.id===w.pointerId?o:l;b.x=w.clientX,b.y=w.clientY,m(x/S())}else if(o?.id===w.pointerId){let S=2.25/Math.max(320,Math.min(innerWidth,innerHeight));g((o.x-w.clientX)*S,(w.clientY-o.y)*S),o.x=w.clientX,o.y=w.clientY}},i.onpointercancel=i.onlostpointercapture=i.onpointerup=w=>{a?.id===w.pointerId&&(a=null,c=u=0,r.style.transform="",s.className="",s.style.cssText=""),o?.id===w.pointerId&&(o=l,l=null),l?.id===w.pointerId&&(l=null)};let M=(...w)=>+w.some(S=>n.has(S));function y(w){if(!p)return;g((M("KeyE")-M("KeyQ"))*1.65*w,(M("PageUp")-M("PageDown"))*w);let S=c+M("KeyD","ArrowRight")-M("KeyA","ArrowLeft"),x=u+M("KeyW","ArrowUp")-M("KeyS","ArrowDown"),b=(M("ShiftLeft","ShiftRight")?6:a?3.9:2.85)/Math.max(1,Math.hypot(x,S)),I=1-Math.exp(-w*18),R=Math.cos(t.yaw),F=Math.sin(t.yaw);f+=((R*x-F*S)*b-f)*I,h+=((F*x+R*S)*b-h)*I,(x||S)&&(_=!0),e.move(t,f*w,h*w)}return{p:t,nav:e,advance:y,clear:v,disable(){p=!1;for(let w of[o,a,l])w&&i.hasPointerCapture(w.id)&&i.releasePointerCapture(w.id);v()},restore(w){d=w.zoom,_=w.moved},enable(){v(),p=!0},get zoom(){return d},get moved(){return _}}}var ca=Object.freeze({latitude:36.0767677,longitude:129.5687222}),ln=Math.PI/180,ua=16/60*ln,Fp=-50/60*ln,Yn=864e5,Dp=9*36e5,Op=ca.latitude*ln,{sin:pn,cos:zr,tan:Bp,atan2:wy,asin:Ty,sqrt:Ay,floor:la}=Math,Up=pn(Op),Np=zr(Op),Pc=i=>la((i+Dp)/Yn)*Yn-Dp,Ph=i=>String(i).padStart(2,"0");function Lh(i,e=!1){let t=la((i-Pc(i))/1e3);return Ph(la(t/3600))+":"+Ph(la(t/60)%60)+(e?":"+Ph(t%60):"")}var Dh=i=>Lh(i+3e4);function zp(i,e){let t=i/Yn-10957.5,n=t/36525,s=(280.46646+n*(36000.76983+3032e-7*n))%360*ln,r=(357.52911+n*(35999.05029-1537e-7*n))*ln,o=.016708634-n*(42037e-9+1267e-10*n),a=pn(r)*(1.914602-n*(.004817+14e-6*n))+pn(2*r)*(.019993-101e-6*n)+289e-6*pn(3*r),l=(125.04-1934.136*n)*ln,c=s+(a-.00569-.00478*pn(l))*ln,u=(23+(26+(21.448-n*(46.815+n*(59e-5-.001813*n)))/60)/60+.00256*zr(l))*ln,f=Bp(u/2)**2,h=f*pn(2*s)-2*o*pn(r)+4*o*f*pn(r)*zr(2*s)-.5*f*f*pn(4*s)-1.25*o*o*pn(2*r),d=(i%Yn/Yn*360+ca.longitude-180)*ln+h,p=pn(u)*pn(c),_=Ay(1-p*p),m=_*zr(d),g=Ty(Up*p+Np*m);return e&&(e.yaw=wy(Up*m-Np*p,-_*pn(d)),e.sidereal=(280.46061837+360.98564736629*t+ca.longitude)%360*ln),g}function kp(i){return 1.02/(60*Bp((i+10.3/(i+5.11))*ln))}var Ey=34/60/kp(-50/60);function Cy(i){let e=i/ln;if(i<Fp){let n=e+.8333333333333334,s=Math.max(0,1+n/3);return(34/60-.14*n)*ln*s*s*(3-2*s)}let t=1-Math.min(1,(e+50/60)/6);return ln*kp(e)*(1+(Ey-1)*t*t)}function Lc(i,e={}){e.altitude=zp(i,e),e.apparent=e.altitude+Cy(e.altitude);let t=zr(e.apparent);return e.x=t*zr(e.yaw),e.y=pn(e.apparent),e.z=t*pn(e.yaw),e}function Uh(i){let e=Pc(i);function t(n){let s=n?e:e+Yn/2,r=s+Yn/2;for(;r-s>1;){let o=la((s+r)/2);zp(o)>=Fp===n?r=o:s=o}return r}return{day:e,rise:t(!0),set:t(!1)}}var{sin:Zn,cos:kr,PI:Vp,exp:Ry,abs:Vr}=Math,Je=i=>Ry(-i*i),xt=(i,e,t)=>bt.smoothstep(t,i,e);function Nh({points:i,faces:e}){let t=i.length/6,n=e.length/4,s=new Map,r=new Float32Array((t+3*n)*6),o=new Uint16Array(n*16),a=new Uint8Array(t),l=new Uint16Array(4),c=0;for(let u=0;u<n;u++){let f=t+u;for(let h=0;h<4;h++){let d=e[u*4+h],p=e[u*4+(h+1)%4],_=d<p?d*t+p:p*t+d,m=s.get(_);if(m===void 0){m=t+n+s.size,s.set(_,m);for(let g=0;g<6;g++)r[6*m+g]=(i[6*d+g]+i[6*p+g])*.25}l[h]=m,a[d]++;for(let g=0;g<6;g++)r[6*f+g]+=i[6*d+g]*.25}for(let h=0;h<4;h++){let d=e[u*4+h],p=e[u*4+(h+1)%4],_=l[h];o[c++]=d,o[c++]=_,o[c++]=f,o[c++]=l[(h+3)%4];for(let m=0;m<6;m++)r[6*_+m]+=r[6*f+m]*.25,r[6*d+m]+=i[6*p+m]+r[6*f+m]}}for(let u=0;u<t;u++){let f=a[u];for(let h=6*u;h<6*u+6;h++)r[h]=r[h]/(f*f)+i[h]*(1-2/f)}return{points:r,faces:o}}var Iy=[[0,0,0,1.49,1.14],[.12,0,0,1.48,1.13],[1.31,.07,.05,1.31,.98],[2.53,.12,.15,1.095,.786],[3.04,.11,.145,1.16,.748],[3.54,.08,.05,1.08,.665],[4.02,.02,-.15,1.42,.76],[4.58,-.08,-.37,1.7,.695],[5.14,-.2,-.57,1.875,.57],[5.61,-.26,-.685,1.96,.475],[5.91,-.29,-.655,1.985,.41]],Py=[[[-1.81,5.55,-.1],[-2.21,6.46,.25],[-2.28,7.22,.89],[-2.29,7.68,1.45]],[[-.86,5.86,-.5],[-1.14,7.04,-.14],[-1.19,7.86,.55],[-1.03,8.34,1.29]],[[.17,5.98,-.66],[.04,7.29,-.41],[.09,8.12,.26],[.17,8.53,1.09]],[[1.2,5.88,-.4],[1.4,6.97,-.1],[1.58,7.7,.58],[1.63,8.08,1.32]],[[2.18,4.16,.09],[2.44,5.31,.73],[2.36,6.25,1.31],[1.975,6.97,1.88]]],Ly=[[.124,1.035],[.297,.885],[.422,1.055],[.553,.817],[.706,.956],[.804,.874],[.92,.79],[.978,.55]],Dy=[.39,.449,.469,.433,.539],Fh=(i,e,t)=>new H(i,e,t);function Uy(i){let e=[],t=[],n=[];function s(c,u,f,h=0,d=0,p=0){return e.push(c,u,f,h,d,p),e.length/6-1}function r(c,u,f=!1){for(let h=0;h<u.length;h++){if(f&&(h===8||h===9))continue;let d=(h+1)%u.length;t.push(c[h],c[d],u[d],u[h])}}function o(c,u,f=!1){for(let h=0;h<c.length;h+=2){let d=c[h],p=c[h+1],_=c[(h+2)%c.length];f?t.push(_,p,d,u):t.push(d,p,_,u)}}for(let[c,[u,f,h,d,p]]of Iy.entries()){let _=[],m=xt(3,5.31,u),g=xt(4.57,5.9,u);for(let v=0;v<20;v++){if(c===6&&v===9){_.push(null);continue}let M=(v-4)*Vp/10,y=v<=8?v:v===9?8:v===19?0:18-v,w=(y-4)/4,S=v<=8?1:v>=10&&v<=18?-1:0,x=S&&Vr(w)===1?.83:1,b=f+d*((1-m)*Zn(M)+m*w*(S?.975:1.03)),I=u+g*(-.295*w*w+.185*w+(y%2?.108:-.05)),R=p*((1-m)*kr(M)+m*x*S),F=h+R+w*w*m*(.426-.181*w)+g*S*(y%2?.105:-.074);_.push(s(b,I,F))}c?r(n[c-1],_,c===6||c===7):o(_,s(0,0,0),!0),n.push(_)}let a=n.at(-1),l=[a[19]];for(let c=2;c<=6;c+=2){let u=a[c]*6,f=a[18-c]*6;l.push(s(e[u],e[u+1]-(c===2?.202:c===4?.148:.175),.42*e[u+2]+.58*e[f+2]))}l.push(a[9]);for(let[c,u]of Py.entries()){let f=c*2,h=c===4,d=h?[n[7][8],n[6][8],n[5][8],n[5][9],n[5][10],n[6][10],n[7][10],n[7][9]]:[a[f],a[f+1],a[f+2],l[c+1],a[16-f],a[17-f],a[18-f],l[c]],p=new vi(u.map(([m,g,v],M)=>Fh(m+(i?0:(c-1.55)*.028*M),g,v+(i?0:.036*M*M))));for(let[m,g]of Ly){let v=p.getPointAt(m),M=p.getTangentAt(m),y=Fh(1,0,0);h&&y.set(.65,-1+1.1*m,m*.87);let w=y.clone().cross(M).normalize();y.crossVectors(M,w);let S=[];for(let x=0;x<8;x++){let b=(x-1)*Vp/4+(h?.285:.135*(c-1.7))*m,I=Zn(b),R=kr(b),F=Dy[c]*g*(x%2?1.058:1.19),O=v.clone().addScaledVector(y,F*I).addScaledVector(w,F*R*(R>0?1.11:.94-.115*xt(.73,.92,m))).addScaledVector(M,.049*R*xt(.75,.985,m));S.push(s(O.x,O.y,O.z,h?-m:m,I,R))}r(d,S),d=S}let _=p.getPointAt(1).addScaledVector(p.getTangentAt(1),.045);o(d,s(_.x,_.y,_.z,h?-1.03:1.03,0,0))}return{points:e,faces:t}}var Gp=[.421,.705],Ny=[.365,.687];function Fy(i,e,t,n,s,r,o,a){let l=0,c=0,u=0,f=a?.035:.044;if(n<.12){let h=xt(-.39,.23,t+.67*xt(3.57,5.7,e)),d=1-h,p=Je((e-3.3)/1.3),_=xt(3.22,4.15,e)*(1-xt(5.2,5.9,e)),m=.17+.455*(e-4.29)**2+.016*Zn(9*e),g=Je((i+.22)/.84)*Je((e-4.86)/.68);l+=h*_*(.31*Je((i-m-.55)/.68)+.203*Je((i+1.16+.24*(e-4.3))/.485)-.137*g),l+=h*(.139*Je((i-.56-1.08*(e-3.74))/.54)*Je((e-4.14)/.67)-.087*Je((i-1.42)/.335)*Je((e-5.06)/.36)),u=h*(.42*g+.57*Je((i-1.44)/.47)*Je((e-5.24)/.6));let v=a?.085:.059;c+=h*_*(Je((i-m+.05)/v)+.41*Je((i-m+.173)/(.82*v)));let M=e-4.88-.325*i+.086*i*i+.026*Zn(6*i);if(c+=h*Je((i+.7)/1.08)*Je((e-5.19+.069*i-.13*i*i)/v),c+=h*Je((i-.1)/1.12)*(Je(M/v)+.49*Je((M-.14+.12*i)/(.84*v))),c+=h*Je((i+.32)/.37)*Je((i+.4-.21*(e-4.39)**2)/v)*Je((e-4.3)/.64)*.53,c+=h*Je(i/.85)*(Je((e-3.49-.083*i*i-.081*i)/v)+.68*Je((e-3.28+.074*i)/v)),h&&e>4.66){let w=i+.285,S=e-5.56+.083*w*w-.092*w;l+=h*Je(S/.237)*(.082-.048*kr(6.47*w))*xt(4.66,5.18,e)}if(l+=p*(.096*h*Je((i+.16-.105*(e-3))/.164)+.074*Je((i-.41+.15*(e-3))/.136)),l+=.126*Je((i+1.012)/.225)*Je((e-3.115)/.215),l+=.096*Je((i-1.14)/.24)*Je((e-3.29)/.278),l+=h*.082*Je((i+.694+.34*(e-3.5))/.247)*Je((e-3.62)/.5),l+=h*Je((e-1.89)/1.27)*(.066*Je((i-.69+.14*e)/.222)+.052*Je((i+.74-.172*e)/.115)),d>0){for(let S=0;S<4;S++){let x=i+.13-(S-1.65)*(.38+.226*(e-3.22));l+=d*(.067*Je(x/.152)*Je((e-4.54)/1.61)+.118*Je(x/.31)*Je((e-5.8+.043*i*i)/.24))}let w=i+.46-.123*Zn(3*e)-.053*Zn(6.2*e)-.19*(e-3);l+=d*(.047*Je(w/.074)*Je((e-3.16)/2.5)+.033*Je((w+.64*(e-4.3))/.062)*Je((e-4.88)/.61))}let y=1-xt(0,.12,n);l*=y,c*=y,u*=y}if(n>.04){let h=xt(.01,.71,r),d=xt(.1,.62,-r),p=n+.034*s*s-.012*s+.004*Zn(18*i),_=1-(o?xt(2.04,2.32,i):xt(1.84,2.13,-i)),m=a?.009*_:0;f=bt.lerp(.049,f,_);for(let y=0;y<2;y++){let w=o?bt.lerp(Gp[y],Ny[y],_):Gp[y],S=p-w;c+=h*(Je(S/(.017+m))+.45*Je((S-.048)/(.014+m))),c+=.39*d*(Je((S+.035)/(.012+m))+Je((S-.017)/(.013+m))),l+=(.052*d+.022*s*s)*Je(S/.044)}let g=Je((n-.245)/.107),v=Je((n-.56)/.089);c+=.8*h*Je((p-.121)/(.019+m))*(o?1-_:1),l+=h*(.051*Je((n-.861)/.083)+.025*Je((n-.29)/.093)),l+=_*(h*((o?.074:.025)*g+.048*v)-s*s*(o?.012:.033)*g);let M=o?-s:s*(i+.3)<0?Vr(s):Vr(s)*(1-xt(.7,1.38,Vr(i+.3)));if(u+=xt(.03,.14,n)*(1-xt(.15,.58,n))*xt(.1,.83,M),d&&n>.735){let y=((s/(o?.63:.564))**4+((n-.867+.009*s*s)/.087)**4)**.25;l+=d*.033*(1-xt(.82,1.05,y)),c+=d*.72*Je((y-1.07)/.129)}}return[l-f*c,Math.min(1,u+.68*c)]}function Oy(i,e){let t=Nh(Nh(Uy(i)));e||(t=Nh(t));let{points:n,faces:s}=t,r=n.length/6,o=new ut,a=new Float32Array(r*3),l=new Uint8Array(r*2),c=new Uint16Array(s.length*1.5);for(let d=0,p=0;d<s.length;d+=4){let _=s[d],m=s[d+1],g=s[d+2],v=s[d+3];c[p++]=_,c[p++]=m,c[p++]=g,c[p++]=g,c[p++]=v,c[p++]=_}for(let d=0;d<r;d++)for(let p=0;p<3;p++)a[3*d+p]=n[6*d+p];o.setIndex(new At(c,1)),o.setAttribute("position",new At(a,3)),o.computeVertexNormals();let u=o.attributes.normal.array,f=0;for(let d=0;d<r;d++){let p=3*d,_=a[p],m=a[p+1],g=a[p+2],v=n[2*p+3],M=Vr(v),[y,w]=Fy(_,m,g,M,n[2*p+4],n[2*p+5],v<0,e),S=Zn(4*_+3*m+Zn(8*g))*Zn(5*g-4*m)+.52*kr(11*_+9*m)*Zn(12*g+3*_),x=xt(5.12,5.44,m)*(1-xt(.025,.128,M)),b=(y+.012*S+.004*Zn(27*_+11*g)*kr(21*m-7*g))*xt(.06,.4,m)*(1-x),I=i?1:.735,R=(i?1:.53)*(.241*xt(0,3.46,m)-.65*xt(3.37,6.69,m));a[p]=(i?-1:1)*I*(g+b*u[p+2]-.22*xt(3.22,6.3,m)),a[p+1]=m+b*u[p+1]-(i?0:1.26*xt(0,3.67,m)),a[p+2]=I*(_+b*u[p]+R),f=Math.max(f,a[p+1]);let F=x*xt(5.42,5.9,m)*xt(-.28,.62,kr((_+.29)*6.48))*(1-xt(1.5,1.92,Vr(_+.29))),O=Math.min(1,w+.67*F+.78*(1-xt(0,.165,m)));l[d*2]=Math.round(255*O),l[d*2+1]=Math.round(255*(1-O)*xt(.009,.114,y+.023*S+.037*xt(.78,.925,M)))}if(!i)for(let d=0;d<c.length;d+=3){let p=c[d];c[d]=c[d+1],c[d+1]=p}let h=(i?8.5:5.5)/f;for(let d=1;d<a.length;d+=3)a[d]*=h;return o.setAttribute("castSurface",new At(l,2,!0)),o.computeVertexNormals(),o}function By({sun:i=Fh(.876,.065,.477),clock:e=new _t(0),solarRGB:t=new _t(new Fe(1,.48,.19))}){let n=new Uint8Array(32768),s=713;for(let a=0;a<n.length;a++)s=Math.imul(s,1664525)+1013904223>>>0,n[a]=s>>>24;let r=new Ji(n,32,32,32);r.format=ki,r.wrapS=r.wrapT=r.wrapR=qt,r.magFilter=ht,r.minFilter=Ut,r.generateMipmaps=!0,r.needsUpdate=!0;let o=new Rt({metalness:.74,roughness:.39});return o.onBeforeCompile=a=>{a.uniforms.castNoise=new _t(r),a.uniforms.castSun=new _t(i),a.uniforms.castTime=e,a.uniforms.castTint=t;let l=`varying vec4 castPos; varying vec4 castWear;
`;a.vertexShader=Fr+`uniform float castTime; attribute vec2 castSurface;
`+l+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       castPos=vec4(position,1.-step(0.,modelMatrix[3].y));
       castPos.y+=modelMatrix[3].y;
       castWear=vec4(castSurface,normal.y,0.);
       // The foamy waterline and bronze share the exact spectral phases.
       // Skip the two wave samples entirely above the splash zone.
       if(castPos.y < -1.1){
         vec2 p=(modelMatrix*vec4(position,1.)).xz;
         castWear.w=max(breakers(p,castTime),breakers(p,castTime-.86)-.057);
       }`),a.fragmentShader=l+`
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
        #include <opaque_fragment>`)},o.addEventListener("dispose",()=>r.dispose()),o}function Hp(i,e,t={}){let n=By(t);function s(r,o,a,l,c){let u=new yt(Oy(r,e),n);return u.name=r?"Homigot \u2022 Sea right hand":"Homigot \u2022 Land left hand",u.castShadow=u.receiveShadow=!0,u.position.set(o,a,l),u.rotation.y=c,i.add(u),u}return s(!1,0,.72,0,-.21),s(!0,120.77,-3.04,1.79,-.275)}function Dc(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function Wp(i,e,t,n){let s=new Ot(new Uint8Array(i.buffer),e,t);return s.wrapS=s.wrapT=qt,s.magFilter=ht,s.minFilter=Ut,s.generateMipmaps=!0,s.anisotropy=n?1:4,s.needsUpdate=!0,s}function zy(i){let e=i?128:256,t=Dc(9321),n=new Uint8ClampedArray(e*e*4),s=new Float32Array(64*e);for(let o=0;o<s.length;o++)s[o]=t()-.5;function r(o,a,l,c){let u=o*l,f=a*c,h=Math.floor(u),d=Math.floor(f),p=d*e,_=(d+1&c-1)*e,m=h+1&l-1,g=s[p+h]*(1-u+h)+s[p+m]*(u-h),v=s[_+h]*(1-u+h)+s[_+m]*(u-h);return g+(v-g)*(f-d)}for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=a/e,c=o/e,u=4*(o*e+a);n[u]=128+173*r(l,c,8,8)+91*r(l,c,32,32),n[u+1]=128+159*r(l,c,64,4)+113*r(l,c,128,16),n[u+2]=128+225*r(l,c,64,64),n[u+3]=t()*255}return Wp(n,e,e,i)}function ky(i){let e=i?16:24,t=e*8,n=t*2,s=Dc(714),r=new Uint8ClampedArray(n*t*4),o=new Float32Array(n*t),a=Float32Array.from({length:64},s);for(let l=0;l<t;l++){let c=Math.floor(l/e),u=(l%e+.5)/e,f=c%2*e;for(let h=0;h<n;h++){let d=(h+f)%n,p=(d%(2*e)+.5)/e,_=a[c*8+Math.floor(d/(2*e))]-.5,m=s()-.5,g=l*n+h,v=Math.min(p,2-p)*110,M=Math.min(u,1-u)*80,y=Math.min(v,M)-.047*Math.max(0,8-Math.abs(v-M))**2+1.85*m,w=bt.smoothstep(y,1.3,9.6+2.4*_);r[4*g+2]=185+56*w+16*_+11*m,r[4*g+3]=255*(1-w),o[g]=w*(.0032+.0015*_)+56e-5*m}}for(let l=0;l<t;l++)for(let c=0;c<n;c++){let u=l*n+c,f=c?u-1:u+n-1,h=c===n-1?u-n+1:u+1,d=l?u-n:u+n*(t-1),p=l===t-1?u-n*(t-1):u+n;r[4*u]=127.5*(1+(o[f]-o[h])*n/(2*1.76)),r[4*u+1]=127.5*(1+(o[d]-o[p])*t/(2*.64))}return{normalMap:Wp(r,n,t,i)}}function Vy(i,e){let t=new _t(zy(e)),n=new _t(i.sun??new H);function s(r,o,a,l){let c=new Rt({vertexColors:!0,roughness:o,metalness:a,...l});return c.defines[r]=1,e&&(c.defines.ARCH_LOW=1),c.onBeforeCompile=u=>{u.uniforms.coastalWear=t,u.uniforms.facadeSun=n,u.vertexShader=`
        varying vec3 vCoat;
        #ifndef ARCH_BRICK
          attribute vec4 edgeDistance;
          varying vec4 vEdges;
        #endif
        #ifdef ARCH_GLASS
          varying vec2 vBay;
        #endif
      `+u.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float across = abs(normal.x) > .85 ? position.z : position.x;
        vec2 wallUV = abs(normal.y) > .7 ? position.xz : vec2(across,position.y);
        vCoat = vec3(wallUV,position.y);
        #ifndef ARCH_BRICK
          vEdges = edgeDistance * (1./512.);
        #endif
        #ifdef ARCH_GLASS
          vBay = uv;
        #endif`),u.fragmentShader=`
        uniform sampler2D coastalWear;
        varying vec3 vCoat;
        #ifndef ARCH_BRICK
          varying vec4 vEdges;
        #endif
        #ifdef ARCH_GLASS
          uniform vec3 facadeSun;
          varying vec2 vBay;
        #endif
      `+u.fragmentShader.replace("#include <normal_fragment_maps>",`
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
        #endif`),r==="ARCH_GLASS"&&(u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`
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
        #include <opaque_fragment>`))},c}return{weather:t.value,solid:s("ARCH_COAT",.8,0),alloy:s("ARCH_ALLOY",.32,.47),brick:s("ARCH_BRICK",.84,0,ky(e)),glass:s("ARCH_GLASS",.165,.18)}}function*Xp(i,e,t={},n=!1){let s=Math.PI,r=s/2,o=s,a=-r,{sin:l,cos:c,tan:u}=Math,f=16052712,h=11907238,d=12174280,p=7569029,_=3424328,m=2238764,g=4350059,v=11371867,M=new _n;M.name="\uD638\uBBF8\uACF6 \uAC74\uCD95",i.add(M);let y=Dc(3264873162),w=Dc(1947),{weather:S,solid:x,alloy:b,brick:I,glass:R}=Vy(t,n);yield;let F=typeof document<"u"?document.createElement("canvas"):null,O,U,k=new Map;if(F){F.width=2048,F.height=1024,O=F.getContext("2d");let B=new ri(F);B.colorSpace=kt,B.anisotropy=4,U=new Rt({map:B,alphaTest:.32,roughness:.6,vertexColors:!0})}let j=new Map,se=new Fe,X=new Map,ie,Q,ne,le;function fe(B,q,N=0){ie=B,Q=q,ne=c(N),le=l(N)}function Te(B){for(let[q,N]of j){let te=new ut;te.setAttribute("position",new Ve(N.p,3)),te.setAttribute("color",new si(N.rgb,3,!0)),N.uv.length&&te.setAttribute("uv",new Ve(N.uv,2)),N.edges.length&&te.setAttribute("edgeDistance",new gi(N.edges,4)),te.setAttribute("normal",new Mo(N.normals,3,!0));let $=N.index.length;te.setIndex(N.trim.length?N.index.concat(N.trim):N.index),te.computeBoundingSphere();let oe=new yt(te,q);if(oe.name=B,oe.castShadow=!U||q.map!==U.map,oe.receiveShadow=!0,oe.matrixAutoUpdate=!1,N.trim.length&&$){let{center:E,radius:T}=te.boundingSphere,L=te.index.count;oe.onBeforeShadow=()=>te.setDrawRange(0,$);let V=!0;oe.onBeforeRender=(G,P,z)=>{V=z.position.distanceTo(E)-T<(V?56:49)*Math.max(1,z.projectionMatrix.elements[5]*.5),te.setDrawRange(0,V?L:$)}}M.add(oe)}j.clear()}function K(B,q,N=x,te,$){let oe=j.get(N);oe||(oe={p:[],rgb:[],normals:[],index:[],trim:[],uv:[],edges:[]},j.set(N,oe));let E=oe.p.length/3,T=N===b||N===R||N===x&&!n,L=T&&B.length===4,V=B[0],G=B[1],P=B[B.length-1],z=G[0]-V[0],W=G[1]-V[1],Y=G[2]-V[2],ae=P[0]-V[0],ce=P[1]-V[1],D=P[2]-V[2],ue=W*D-Y*ce,ge=Y*ae-z*D,Se=z*ce-W*ae,ve=32767/(Math.sqrt(ue*ue+ge*ge+Se*Se)||1),we=Math.round((ue*ne+Se*le)*ve),ze=Math.round(ge*ve),he=Math.round((Se*ne-ue*le)*ve),qe=L?Math.round(512*Math.sqrt(z*z+W*W+Y*Y)):0,ke=L?Math.round(512*Math.sqrt(ae*ae+ce*ce+D*D)):0,tt=(N===b||N===x)&&B.length===4&&Math.min(z*z+W*W+Y*Y,ae*ae+ce*ce+D*D)<.06*.06&&(V[1]<19||Math.max(z*z+W*W+Y*Y,ae*ae+ce*ce+D*D)<.0225)?oe.trim:oe.index,St=N===R?w():0,Dt=X.get(q);Dt||(se.setHex(q),Dt=[Math.round(255*se.r),Math.round(255*se.g),Math.round(255*se.b)],X.set(q,Dt));for(let Wt=0;Wt<B.length;Wt++){let Ei=B[Wt],Hi=Ei[0],Jr=Ei[1],ps=Ei[2];if(oe.p.push(ie+Hi*ne+ps*le,Jr,Q+ps*ne-Hi*le),oe.normals.push(we,ze,he),$?oe.rgb.push(Math.round(Dt[0]*$[Wt]),Math.round(Dt[1]*$[Wt]),Math.round(Dt[2]*$[Wt])):oe.rgb.push(Dt[0],Dt[1],Dt[2]),N===R?oe.uv.push(te??0,St):te&&oe.uv.push(te[Wt*2],te[Wt*2+1]),L){let ci=Wt===1||Wt===2?qe:0,qs=Wt>=2?ke:0;oe.edges.push(ci,qs,qe-ci,ke-qs)}else T&&oe.edges.push(512,512,512,512);Wt>=2&&tt.push(E,E+Wt-1,E+Wt)}}function ye(B,q,N,te,$,oe,E,T,L){let V=B-te/2,G=V+te,P=q-$/2,z=P+$;K([[V,P,N],[G,P,N],[G,z,N],[V,z,N]],oe,E,T,L)}function Ee(B,q,N,te,$=!0){$&&(K(B.slice().reverse(),N,te),K(q,N,te));for(let oe=0;oe<B.length;oe++){let E=(oe+1)%B.length;K([B[oe],B[E],q[E],q[oe]],N,te)}}function me(B,q,N,te,$,oe,E,T,L){let V=B-te/2,G=V+te,P=N+oe/2,z=P-oe,W=Y=>[[V,Y,P],[G,Y,P],[G,Y,z],[V,Y,z]];Ee(W(q-$/2),W(q+$/2),E,T,L)}function _e(B,q,N,te,$=x,oe=N){let E=new H().fromArray(q).sub(new H().fromArray(B)).normalize(),T=new H(0,0,1);Math.abs(E.z)>.96&&T.set(0,1,0),T.cross(E).normalize().multiplyScalar(N/2);let L=E.clone().cross(T).normalize().multiplyScalar(oe/2),V=G=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([P,z])=>[G[0]+P*T.x+z*L.x,G[1]+P*T.y+z*L.y,G[2]+P*T.z+z*L.z]);Ee(V(B),V(q),te,$)}function Ae(B,q,N,te,$,oe,E=f,T=0){if(!O)return;let L=k.get(B)??k.size,V=L%4*512,G=Math.floor(L/4)*128;k.has(B)||(k.set(B,L),O.fillStyle="#fff",O.font='800 94px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',O.textAlign="center",O.textBaseline="middle",O.fillText(B,V+256,G+68,488),U.map.needsUpdate=!0);let P=(V+5)/2048,z=(V+507)/2048,W=1-(G+124)/1024,Y=1-(G+4)/1024,ae=T?U.clone():U;T&&ae.emissive.setHex(T),ye(q,N,te,$,oe,E,ae,[P,W,z,W,z,Y,P,Y])}function Pe(B,q,N,te,$,oe,E,T,L=x,V=!0,G=null){let P=2*s/N,z=u(s/N),W=[];for(let Y=0;Y<N;Y++){fe(B,q,Y*P);let ae=oe*z,ce=E*z,D=Y*3/8,ue=L===I?[D-ae/1.76,te/.64,D+ae/1.76,te/.64,D+ce/1.76,$/.64,D-ce/1.76,$/.64]:G;K([[-ae,te,oe],[ae,te,oe],[ce,$,E],[-ce,$,E]],T,L,ue),W.push([-ce*ne+E*le,$,E*ne+ce*le])}fe(B,q),V&&K(W,T,L)}function Ne(B,q,N,te,$=!0){let oe=Math.ceil(B/te);for(let E=0;E<oe+($?0:1);E++){let T=-B/2+B*E/oe;me(T,q+.53,N,.042,1.06,.042,_,b,!1),E%3||(me(T,q+.035,N,.106,.07,.094,p,b),me(T,q+.987,N,.072,.054,.064,6452091,b,!1))}for(let E of[.17,.59,1.04])me(0,q+E,N,B+.025,E===1.04?.055:.032,.045,E===1.04?4740186:_,b)}function Ze(){let N=u(s/8),te=1.5/N,$=(T,L,V,G,P=f,z=x)=>Pe(41,-63,8,T,T+L,V,G,P,z,!1),oe=T=>te-.073*T;e(41,-63,7.68,3.35),e(41,-63,3.35,7.68),e(41,-63,5.72,5.72),$(0,.26,te+.24,te+.24,h),$(.26,0,te+.24,te+.19,h),$(.26,.25,te+.19,te+.05),$(.51,.18,te+.05,oe(.69)),$(.69,18.46,oe(.69),oe(19.15),f,I);for(let T of[3.75,6.89,10.03,13.17,16.31]){let L=oe(T);$(T,0,L,L+.015,h),$(T,.08,L+.015,L+.077,13289151),$(T+.08,.09,L+.077,L+.077),$(T+.17,.08,L+.077,oe(T+.25))}for(let T=0;T<8;T++){fe(41,-63,T*s/4);let L=oe(.69),V=oe(19.15);_e([-L*N+.055,.69,L],[-V*N+.055,19.15,V],.104,15592163,x,.082);for(let G of[-1,1])me(G*.56,18.93,2.32,.24,.59,.35,f),_e([G*.56,18.62,2.26],[G*.56,19.23,2.78],.19,14210251,x,.23);for(let G=0;G<6;G++){let P=T===0&&G===0;if(!P&&(T%2||(T===2||T===6)&&G%2===0))continue;let z=P?.45:1.05+G*3.14,W=P?2.36:1.47,Y=P?1.31:.79,ae=oe(z)+.042,ce=z+W,D=oe(ce)+.042,ue=(ve,we,ze,he,qe,ke)=>{let Ie=ae-.073*we+he,tt=ae-.073*ze+he;K([[-ve/2,z+we,Ie],[ve/2,z+we,Ie],[ve/2,z+ze,tt],[-ve/2,z+ze,tt]],qe,ke)};ue(Y+.3,-.07,W+.14,0,9341313),ue(Y+.06,0,W,.017,m),ue(Y-.07,.055,W-.055,.03,P?4015431:2506572,P?x:R);for(let ve of[-1,1]){let we=ve*(Y/2+.091);_e([we,z,ae+.061],[we,ce,D+.061],.15,f,x,.18),me(we,ce-.059,D+.09,.226,.126,.24,f),me(we,z+.094,ae+.092,.205,.19,.23,f);let ze=ve*(Y/2-.024);if(_e([ze,z,ae+.048],[ze,ce,D+.048],.034,P?_:h,b,.04),P){for(let he of[.44,1.28]){let qe=ae-.073*he+.088;me(ve*.312,z+he,qe-.033,.49,.62,.065,5594461),ye(ve*.312,z+he,qe,.418,.55,3226686),ye(ve*.312,z+he,qe+.003,.386,.512,4674131)}for(let he of[.31,1.62])me(ve*.58,z+he,ae-.073*he+.055,.085,.123,.036,p,b);ye(ve*.312,z+2.105,D+.071,.53,.294,3426646,R,.76);for(let he of[.92,1.2])me(ve*.112,z+he,ae-.073*he+.07,.052,.042,.105,v,b);me(ve*.112,1.51,ae+.04,.038,.34,.052,v,b)}}_e([0,z,ae+.055],[0,ce,D+.055],.048,P?m:h);for(let ve of P?[.81]:[.38,.71])me(0,z+W*ve,ae-.073*W*ve+.06,Y,.055,.05,h);me(0,z-.055,ae+.07,Y+.49,.136,.39,f),me(0,z-.147,ae+.048,Y+.33,.05,.29,h),me(0,ce+.033,D+.081,Y+.54,.135,.38,f),me(0,ce-.055,D+.061,Y+.32,.042,.25,14078664);let ge=Y/2+.28,Se=ce+.118;K([[-ge,Se,D+.1],[ge,Se,D+.1],[0,Se+.39,D+.1]],14342092);for(let ve of[-1,1])_e([ve*ge,Se,D+.1],[0,Se+.42,D+.1],.107,f,x,.35);if(me(0,Se+.1,D+.153,.132,.19,.163,f),P){for(let ve=0;ve<3;ve++)me(0,.067+ve*.13,4.3-.275*ve,2.06-ve*.08,.14,.38,h);e(41,-63+4.08,2.06,.84),me(1.02,1.58,ae-.066,.39,.57,.088,_);for(let ve of[-1,1])for(let we of[-1,1])me(1.02+ve*.158,1.58+we*.247,ae-.02,.017,.017,.012,v,b);Ae("\uD638\uBBF8\uACF6\uB4F1\uB300",1.02,1.61,ae-.016,.355,.127,15385745)}}}$(19.15,0,oe(19.15),2.26,h),$(19.15,.23,2.26,2.76),$(19.38,.12,2.76,2.82,h),$(19.5,0,2.82,2.94,h),$(19.5,.25,2.94,2.94),$(19.75,0,2.94,2.98,_,b),Pe(41,-63,8,19.75,19.82,2.98,2.98,p,b),$(19.82,1.69,1.98,1.9,f,I),$(21.51,.27,1.9,2.33),$(21.78,0,2.33,2.39,h),Pe(41,-63,8,21.78,21.97,2.39,2.39,f);for(let T=0;T<8;T++)fe(41,-63,T*s/4),Ne(5.72*N,19.82,2.86,.37),Ne(4.56*N,21.97,2.28,.58),T%2||(me(0,20.61,1.96,.69,1.46,.11,_),ye(0,20.74,2.022,.57,1.01,g,R));let E=(T,L,V,G,P,z=b)=>Pe(41,-63,16,T,T+L,V,G,P,z,!1);E(21.97,.46,1.64,1.64,f,x),E(22.43,0,1.64,1.7,p),E(22.43,.14,1.7,1.7,_),E(22.57,0,1.7,1.53,p),Pe(41,-63,16,22.57,24.31,1.53,1.53,7377047,R,!1,-1);for(let T=0;T<16;T++)fe(41,-63,T*s/8),me(-1.53*u(s/16),23.44,1.55,.058,1.78,.075,_,b),_e([-.3,22.57,1.55],[.3,24.31,1.55],.022,_,b),me(0,23.44,1.55,.62,.028,.043,_,b);E(24.31,0,1.53,1.62,p),E(24.31,.16,1.62,1.86,_),E(24.47,.09,1.86,1.86,p),E(24.56,.57,1.86,1.12,4410706),E(25.13,.34,1.12,.32,5266785),E(25.47,0,.32,.27,p),E(25.47,.17,.27,.27,_),Pe(41,-63,16,25.64,25.64,.27,.055,p,b),Pe(41,-63,8,25.64,26.4,.046,.022,_,b)}Ze(),Te("\uD638\uBBF8\uACF6\uB4F1\uB300"),yield;function Ge(B,q,N,te,$,oe,E=!1,T=d){let L=te/oe,V=T===f?x:b,G=w();function P(W,Y){let ae=Y===oe?.033:.0325;ye(W,q+$/2,N+.066,ae*2,$,T,V);for(let ce of[-1,1]){if(!E&&(ce<0?Y!==0:Y!==oe))continue;let D=W+ce*ae,ue=N+.066,ge=N+.012,Se=ce<0?ge:ue,ve=ce<0?ue:ge;K([[D,q,Se],[D,q,ve],[D,q+$,ve],[D,q+$,Se]],T,V,null,[.71,.71,.62,.62])}}function z(W,Y,ae,ce){let D=B-Y/2,ue=B+Y/2,ge=W-ae/2,Se=W+ae/2,ve=he=>[[D,ge,he],[ue,ge,he],[ue,Se,he],[D,Se,he]],we=ve(N-.044),ze=ve(ce);K(ze,T,V);for(let he=0;he<4;he++){let qe=(he+1)%4;K([we[he],we[qe],ze[qe],ze[he]],T,V)}}ye(B,q+$/2,N+.018,te+.14,$+.15,m);for(let W=0;W<oe;W++){let Y=B-te/2+W*L,ae=[g,4348002,5400691,3559001][Math.floor(y()*4)];ye(Y+L/2,q+$/2,N+.034,L-.055,$-.06,ae,R,G,[.82,.82,.53,.53]),P(Y,W)}if(P(B+te/2,oe),z(q,te+.17,.09,N+.166),z(q+$,te+.18,.092,N+.188),ye(B,q+$*.76,N+.074,te,.055,T,V),E){for(let W of[-1,1]){me(B+W*L,q+$*.38,N+.09,.08,$*.76,.1,T,V,!1),me(B+W*.114,q+1.03,N+.146,.037,.59,.047,d,b);for(let Y of[.8,1.26])me(B+W*.114,q+Y,N+.089,.049,.047,.114,p,b);ye(B+W*L*.5,q+.158,N+.079,L-.084,.21,p,b)}ye(B,q+.51,N+.084,L*2,.105,f)}}function Xe(B,q,N){me(B,q+.14,N,2.38,.28,1.57,p),me(B,q+.77,N,2.16,1.14,1.31,14013900),ye(B,q+.73,N+.662,1.88,.83,_);for(let te=0;te<6;te++)ye(B,q+.39+te*.136,N+.68,1.9,.06,d);me(B+1.55,q+.71,N,.99,.56,.65,d,b),me(B+2,q+.49,N,.58,.97,.65,p,b)}function ot(B,q,N,te,$){let oe=B/2+.38,E=N/2+.38,T=oe*.64,L=(G,P)=>[G,q,P],V=G=>[G,q+te,0];me(0,q-.103,0,2*oe,.22,2*E,_);for(let G of[-1,1]){K([L(-oe*G,E*G),L(oe*G,E*G),V(T*G),V(-T*G)],$,b),K([L(oe*G,E*G),L(oe*G,-E*G),V(T*G)],$,b);for(let P of[-1,1])_e(V(T*G),L(oe*G,P*E),.11,_);for(let P=-Math.floor(T);P<=Math.floor(T);P++)_e(V(P),L(P,E*G),.046,p)}me(0,q+te,0,T*2+.24,.155,.165,_)}function it(B,q,N,te,$,oe,E){let T=Math.abs(oe)===r;e(B,q,T?te:N,T?N:te),fe(B,q,oe);for(let L=0;L<4;L++){fe(B,q,oe+L*r);let V=L%2?te:N,G=(L%2?N:te)/2;ye(0,.58,G,V,1.16,E,x,null,[.5,.5,1,1]),ye(0,$/2+.32,G,V,$-1.68,E),ye(0,$-.26,G,V,.52,E,x,null,[1,1,.52,.52])}fe(B,q,oe),me(0,.238,0,N+.13,.48,te+.13,h),me(0,$-.23,0,N+.14,.13,te+.14,p),me(0,$-.069,0,N+.32,.16,te+.32,f)}function pt(B,q,N,te,$,oe,E,T){it(B,q,N,te,oe,$,f),E?ot(N,oe+.12,te,1.54,5793397):Xe(N*.16,oe,0);for(let L=0;L<4;L++){fe(B,q,$+L*r);let V=L%2?te:N,G=(L%2?N:te)/2,P=2*Math.floor(V/7)+1;for(let z=0;z<P;z++){let W=!L&&z===(P-1)/2,Y=(z-(P-1)/2)*V/P;Ge(Y,W?.09:.91,G,W?2.16:V/P*.61,W?2.64:1.73,2,W,f)}for(let z of[-1,1])me(z*(V/2-.28),oe/2,G+.052,.102,oe-.19,.105,p,b);if(!L){me(0,2.98,G+.67,3.55,.168,1.58,p,b);for(let z of[-1,1])_e([z*1.46,3.66,G],[z*1.46,3.02,G+1.35],.047,_);T&&Ae(T,0,4.39,G+.12,9,1.3,_)}}}pt(21,-75,18,16,0,4.11,!0),pt(24.5,-51.5,19,11,0,3.89,!0),pt(57.5,-60,12,15,a,3.82,!1),pt(57,-75,12,10,r,3.98,!0),pt(50.5,-85.5,19,11,o,4.04,!1),pt(19.5,-108,21,22,0,6.35,!0,"\uB4F1\uB300\uC5ED\uC0AC\uAD00"),Te("\uB4F1\uB300 \uAD00\uC0AC\uC640 \uC5ED\uC0AC\uAD00"),yield;function Z(B,q,N,te,$,oe,E){it(B,q,N,te,$,oe,E);for(let T=0;T<4;T++){fe(B,q,oe+T*r);let L=T%2?te:N,V=(T%2?N:te)/2,G=Math.max(2,Math.round(L/6));for(let P=0;P<G;P++){let z=(P+.5-G/2)*L/G;me(z-L/G/2+.24,$/2,V+.09,.34,$,.34,f),Ge(z,1.12,V,L/G*.65,2.35,3,!1,_),$>8&&Ge(z,$-3.71,V,L/G*.78,2.26,3,!1,_)}me(0,4.24,V+.27,L+.32,.27,.82,d,b),me(0,$+.26,V,L+.36,.55,.39,f)}fe(B,q,oe);for(let T=-1;T<=1;T++)Xe(N*.26*T,$,0)}Z(-57,-155,122,30,9.25,0,14013905),Z(-99,-125.5,38,29,11.72,0,12041662),Z(-18,-127.5,44,25,7.26,0,15591386),Z(-60,-134,40,12,5.2,0,_);let xe=(B,q,N,te,$=b)=>Pe(-60,-124,24,B,q,N,N,te,$);e(-60,-124,23,12),e(-60,-124,12,23),e(-60,-124,18,18),xe(0,.45,11.45,h,x),xe(.45,6.15,11.38,g,R),xe(6.15,7.99,11.87,f,x),xe(7.99,8.26,12.28,d),xe(8.26,10.2,8.1,g,R),Pe(-60,-124,24,10.2,11.4,8.46,2.65,d,b);for(let B=0;B<24;B++)fe(-60,-124,s*B/12),me(-1.5,3.24,11.43,.13,5.94,.24,d,b),me(0,4.2,11.41,3.06,.09,.12,d,b),me(-1.07,9.25,8.13,.09,2,.13,f);fe(-60,-124),Ge(0,.06,11.57,5.75,3.25,4,!0),me(0,3.68,11.75,10.42,.38,2.42,f),me(0,7.02,11.78,13.12,1.7,.33,f),Ae("\uAD6D\uB9BD\uB4F1\uB300\uBC15\uBB3C\uAD00",0,7.02,11.97,10.4,1.53,_),Te("\uAD6D\uB9BD\uB4F1\uB300\uBC15\uBB3C\uAD00"),yield;function Me(){it(-259,-11.5,42,38,16.8,r,12108229);for(let L of[-1,1]){fe(-259,-11.5+21*L,L>0?0:o);for(let V=0;V<3;V++)Ge(0,2.17+4.71*V,0,34,2.42,18);for(let V=-4;V<=4;V++)me(V*4,8.37,.29,.32,16.73,.89,d,b);me(0,16.97,0,38.4,.48,1.72,d,b)}fe(-259,-11.5,a);for(let L=0;L<3;L++)Ge(0,2.1+4.72*L,19,38.75,2.3,20);for(let L of[-12,0,12])Xe(L,16.85,6);let N=40,te=40,$=24.28,oe=2*s/N;for(let L=0;L<16;L++){let V=(L-7.5)*$/8,G=te*Math.sqrt(1-(V/$)**2);e(-255+G/2,-11.5+V,G,$/8)}let E=(L,V,G=0)=>[-255+(te+G)*c(oe*L),V,-11.5-($+G)*l(oe*L)];fe(0,0);for(let L=-10;L<10;L++){let V=(G,P,z,W,Y,ae=b)=>{K([E(L,G,z),E(L+1,G,z),E(L+1,P,W),E(L,P,W)],Y,ae)};for(let G=0;G<4;G++){let P=G*4.72,z=1.15+G*.34;V(P,P+3.22,0,0,G===0?g:5533820,R),V(P+3.22,P+3.32,0,z,_),V(P+3.32,P+4.01,z,z+.13,12897229),V(P+4.01,P+4.06,z+.13,z+.13,p),V(P+4.06,P+4.66,z+.13,z+.24,d),V(P+4.66,P+4.72,z+.24,0,f),_e(E(L,P,.058),E(L,P+3.22,.058),.13,d,b),_e(E(L,P+3.32,z+.018),E(L,P+4.66,z+.265),.049,p);for(let W of[1.02,2.48])_e(E(L,P+W,.03),E(L+1,P+W,.03),.077,p)}K([[-255,18.88,-11.5],E(L,18.88),E(L+1,18.88)],h),_e(E(L,18.88),E(L,20.08),.09,p,b);for(let G of[19.32,20.07])_e(E(L,G),E(L+1,G),.066,d,b)}me(-247,18.01,-11.5,16,1.74,42,d,b);for(let L of[-1,1])me(-255+.055,9.43,-11.5+L*22.46,.22,18.86,7.93,d,b),me(-255+7.85,9.44,-11.5+L*21.28,15.7,18.88,.46,p,b);let T=(L,V,G,P,z=b)=>Pe(-241,-11.5,32,L,V,G,G,P,z);T(18.88,20.12,11.7,d),T(20.12,23.63,10.86,g,R),T(23.63,24.24,12.44,f),Pe(-241,-11.5,32,24.24,25.77,12.44,3.75,d,b);for(let L=0;L<32;L++)fe(-241,-11.5,s*L/16),me(1.07,21.85,10.9,.14,3.61,.23,d,b),_e([0,24.28,12.45],[0,25.8,3.72],.078,p);fe(-215,-11.5,r),Ge(0,.05,.16,7.48,3.12,6,!0),me(0,3.85,.48,16.5,.49,4.85,d,b),me(0,8.72,1.51,17.47,1.31,.58,d,b),Ae("\uC0C8\uCC9C\uB144\uAE30\uB150\uAD00",0,8.71,1.83,12.8,1.46,_)}Me(),Te("\uC0C8\uCC9C\uB144\uAE30\uB150\uAD00"),yield;function Le(){fe(-137.5,-44.5),e(-137.5,-44.5,45,21.9),e(-137.5,-44.5,46.5,7),me(0,.637,0,45,1.274,21.9,h),me(0,1.31,0,45.38,.16,22.26,13945271),me(0,5.2,-8,32,7.7,5,7433577),ye(0,5.24,-5.47,22.4,7.1,m),ye(0,5.22,-5.43,21.87,6.64,2700343);for(let q of[-1,1]){for(let N=0;N<7;N++)me(q*(11.6+.64*N),5.29,-5.43,.53,7.66,.28,10779483);me(q*18.86,3.31,-6.2,5.4,3.9,8.3,f),me(q*18.86,5.3,-6.2,5.6,.21,8.5,p),me(q*18.86,2.65,-2.01,1.62,2.57,.18,_);for(let N=0;N<7;N++)me(q*16.62,8.31+N*.42,4.1,.94,.38,.78,m);_e([q*16.62,11.2,4.1],[q*16.62,13.36,4.1],.07,_)}let B=(q,N,te=0)=>{let $=s*(q/32-.5),oe=N/8;return[(18.4+6.1*oe)*l($),1.41+(10.34+5.92*oe)*c($)+te,-11.5+23*oe]};for(let q=0;q<32;q++){for(let N=0;N<8;N++){let te=$=>[B(q,N,$),B(q+1,N,$),B(q+1,N+1,$),B(q,N+1,$)];K(te(0),13554385),K(te(.35).reverse(),q%4?f:14804454,b),q%2===0&&_e(B(q,N,.36),B(q,N+1,.36),.09,p,b),N%2===0&&_e(B(q,N),B(q+1,N),.19,d,b)}_e(B(q,8),B(q+1,8),.67,f,x,.48),_e(B(q,8,-.94),B(q+1,8,-.94),.18,d,b),_e(B(q,8,q%2?-.94:0),B(q+1,8,q%2?0:-.94),.096,p,b),_e(B(q,0),B(q+1,0),.41,f)}for(let q of[-1,1])_e([q*21.35,1.31,-6],[q*24.45,1.31,11.5],1.02,f),e(-137.5+q*23.6,-37.75,2.52,9.5);for(let q=0;q<4;q++){let N=.33*(q+1);me(0,N/2,11.46-q*.32,27,N,.36,h)}e(-137.5,-33.13,27,.66)}Le(),Te("\uD574\uB9DE\uC774\uAD11\uC7A5 \uC57C\uC678\uBB34\uB300"),yield;let Ce=["\uD574\uB9DE\uC774\uC2DD\uB2F9","\uBC14\uB2E4\uB9C8\uC744","\uD638\uBBF8\uACF6 \uAE30\uB150\uD488","\uD574\uB3CB\uC774 \uCE74\uD398","\uB3D9\uD574 \uD69F\uC9D1","\uD3EC\uD56D\uBB3C\uD68C","\uD574\uD48D \uAC74\uC5B4\uBB3C","\uB4F1\uB300\uB2E4\uBC29","\uAD6C\uB8E1\uD3EC \uACFC\uBA54\uAE30","\uBC14\uB2E4\uAD6D\uC218","\uB3CC\uBB38\uC5B4\uC9D1","\uC0C8\uBCBD\uC0C1\uD68C","\uD574\uB9DE\uC774\uBE75","\uBB38\uC5B4\uB77C\uBA74","\uC218\uD3C9\uC120","\uC624\uC9D5\uC5B4\uAD6C\uC774","\uD574\uC548\uC2DD\uB2F9","\uD574\uB140\uC758 \uC9D1"],J=[2380401,9780786,3301208,5850168,3097416,10041653],A=[15328213,13290177,14340543,12032387,9936799,15197665];function re(B,q,N,te,$,oe,E){let T=J[B%6],L=4.51+(E-1)*3.31+y()*.43,V=$/2;it(q,N,te,$,L,oe,A[B*5%6]);let G=te-1.15;if(Ge(0,.1,V,G,2.76,2*Math.max(3,Math.round(G/2.8)),!0,_),me(0,3.65,V+.147,te-.29,1.04,.31,T),Ae(Ce[B],0,3.68,V+.315,Math.min(te*.91,Ce[B].length*1.08),1.04),me(0,4.211,V+.18,te-.09,.081,.51,d,b),B===2){let P=new _n;P.name="\uBCF5\uC8FC\uBA38\uB2C8 \uACF5\uBC29",P.position.set(q+V*le,0,N+V*ne),P.rotation.y=oe,M.add(P),me(0,2.276,V+.157,G/2+.07,.05,.076,11827257,b),me(0,2.02,V+.123,2.46,.46,.11,4793893),ye(0,2.02,V+.181,2.414,.424,14921563,b),ye(0,2.02,V+.184,2.384,.394,6627378);for(let z of[-.97,.97]){let W=(Y,ae,ce)=>K([[z-Y,2.02,V+ae],[z,2.02-Y,V+ae],[z+Y,2.02,V+ae],[z,2.02+Y,V+ae]],ce);W(.121,.187,14921563),W(.092,.19,6627378),W(.048,.193,10145965)}Ae(P.name,0,2.02,V+.189,1.54,.376,16772811,8674098)}for(let P of[-1,1])me(P*(te/2-.26),1.52,V+.1,.39,3.04,.27,p),me(P*(te/2-.113),L*.5,V+.264,.092,L-.27,.11,d,b),B%3===1&&(me(P*te*.343,1.39,V+.09,1.34,.68,.03,T),Ae("\uC601\uC5C5\uC911",P*te*.343,1.4,V+.111,1.17,.43));if(B%3!==1){let P=Math.ceil(te/.57);for(let z=0;z<P;z++){let W=(z/P-.5)*te,Y=W+te/P,ae=z%2&&B%2?f:T;K([[W,2.49,V+1.32],[Y,2.49,V+1.32],[Y,3.12,V+.19],[W,3.12,V+.19]],ae),K([[W,3.12,V+.19],[Y,3.12,V+.19],[Y,2.49,V+1.32],[W,2.49,V+1.32]],11250339),ye((W+Y)/2,2.405,V+1.32,Y-W,.175,ae)}for(let z of[-1,1])_e([z*G/2,2.98,V],[z*G/2,2.45,V+1.32],.046,_)}for(let P=1;P<E;P++){let z=4.69+(P-1)*3.31;Ge(0,z,V,G,2.28,Math.ceil(G/1.52),!1,B%2?f:_),B%3===0&&(me(0,z-.18,V+.42,G,.22,1.05,h),Ne(G,z-.09,V+.87,.63,!1))}if(B%5===2)ot(te,L+.12,$,1.19,5989480);else{for(let P of[-1,1])me(0,L+.19,P*V,te,.45,.193,h),me(P*te/2,L+.19,0,.19,.45,$,h);Xe(-te*.18,L,-$*.21),E>1&&(me(te*.233,L+1.21,-$*.17,3.24,2.42,3.7,h),me(te*.233,L+2.47,-$*.17,3.56,.16,4.01,p))}for(let P of[-1,1])fe(q,N,oe+P*r),Ge(0,1.03,te/2,$*.58,1.6,4),E>1&&Ge(0,5.13,te/2,$*.74,1.74,5),me(-P*$*.32,L/2,te/2+.083,.082,L,.116,p,b);fe(q,N,oe+s),Ge(-te*.186,1.61,V,te*.38,.96,3),me(te*.303,1.206,V+.086,1.36,2.41,.18,p)}re(0,-2.7,53.2,12.6,16.4,o,2),re(1,11.45,52.8,12.5,14.7,o,1),re(2,23.95,52.2,11.28,14.4,o,1),re(3,38.86,52.23,15.42,14.46,o,2),re(4,38.4,67.11,12.96,17.2,r,2),re(5,39.4,82.65,13.83,15.2,r,1),re(6,20.91,71.29,14.69,14.19,a,1),re(7,-.54,79.05,14.56,15.27,0,2),Te("\uAD11\uC7A5 \uC0C1\uAC00"),yield;for(let B=0;B<5;B++){let q=13.5+y()*2.8;re(8+B,49-q/2,96+B*12,10.55+y()*.99,q,r,[2,1,2,1,3][B]),re(13+B,19.54,96+B*12,10.32+y()*.87,14.72,r,1+B%2)}return Te("\uD574\uC548 \uC0C1\uAC00"),[U?.map,S,I.normalMap].filter(Boolean)}var qp=[[-184,-19,2.35,.65],[-160,-19,2.35,.65],[-136,-19,2.35,.65],[-112,-19,2.35,.65],[-88,-19,2.35,.65],[-64,-19,2.35,.65],[-40,-19,2.35,.65],[-16,-19,2.35,.65],[8,-19,2.35,.65],[32,-19,2.35,.65],[-184,19,2.35,.65],[-160,19,2.35,.65],[-136,19,2.35,.65],[-112,19,2.35,.65],[-88,19,2.35,.65],[-64,19,2.35,.65],[-40,19,2.35,.65],[-16,19,2.35,.65],[8,19,2.35,.65],[32,19,2.35,.65],[41,-63,7.68,3.35],[41,-63,3.35,7.68],[41,-63,5.72,5.72],[41,-58.92,2.06,.84],[21,-75,18,16],[24.5,-51.5,19,11],[57.5,-60,15,12],[57,-75,10,12],[50.5,-85.5,19,11],[19.5,-108,21,22],[-57,-155,122,30],[-99,-125.5,38,29],[-18,-127.5,44,25],[-60,-134,40,12],[-60,-124,23,12],[-60,-124,12,23],[-60,-124,18,18],[-259,-11.5,38,42],[-248.0402945464625,-34.2625,13.919410907075044,3.035],[-243.34077618363898,-31.2275,23.318447632722044,3.035],[-240.47631245172218,-28.192500000000003,29.04737509655562,3.035],[-238.4640543058463,-25.1575,33.07189138830738,3.035],[-237.0156317875773,-22.122500000000002,35.968736424845396,3.035],[-236.00164480803667,-19.0875,37.99671038392666,3.035],[-235.35470794312286,-16.052500000000002,39.29058411375428,3.035],[-235.03910072166087,-13.0175,39.921798556678276,3.035],[-235.03910072166087,-9.9825,39.921798556678276,3.035],[-235.35470794312286,-6.9475,39.29058411375428,3.035],[-236.00164480803667,-3.9124999999999996,37.99671038392666,3.035],[-237.0156317875773,-.8774999999999995,35.968736424845396,3.035],[-238.4640543058463,2.1575000000000006,33.07189138830738,3.035],[-240.47631245172218,5.192500000000003,29.04737509655562,3.035],[-243.34077618363898,8.2275,23.318447632722044,3.035],[-248.0402945464625,11.262500000000003,13.919410907075044,3.035],[-137.5,-44.5,45,21.9],[-137.5,-44.5,46.5,7],[-161.1,-37.75,2.52,9.5],[-113.9,-37.75,2.52,9.5],[-137.5,-33.13,27,.66],[-2.7,53.2,12.6,16.4],[11.45,52.8,12.5,14.7],[23.95,52.2,11.28,14.4],[38.86,52.23,15.42,14.46],[38.4,67.11,17.2,12.96],[39.4,82.65,15.2,13.83],[20.91,71.29,14.19,14.69],[-.54,79.05,14.56,15.27],[40.868228586018084,96,16.26354282796383,10.969585624404719],[19.54,96,14.72,10.402401915814263],[41.3295889002271,108,15.340822199545801,11.268700858883095],[19.54,108,14.72,10.598459845371545],[41.655411957390605,120,14.689176085218786,11.110141690878663],[19.54,120,14.72,10.45216709283879],[40.891711762454364,132,16.21657647509128,10.733217756447848],[19.54,132,14.72,11.145290840039962],[41.62007422931492,144,14.759851541370153,10.779075208504219],[19.54,144,14.72,10.361939358254896]];var Hy=-2.7;function Wy(){let e=new Uint8ClampedArray(262144),t=new Float32Array(256*256),n=new Float32Array(256*256),s=748913,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296),o=c=>c*c*(3-2*c);for(let c=4;c<=128;c*=2){let u=Float32Array.from({length:c*c},()=>r()-.5),f=c/256,h=.57**Math.log2(c/4);for(let d=0;d<256;d++){let p=Math.floor(d*f),_=o(d*f-p),m=p*c,g=(p+1)%c*c;for(let v=0;v<256;v++){let M=Math.floor(v*f),y=(M+1)%c,w=o(v*f-M),S=u[m+M]*(1-w)+u[m+y]*w,x=u[g+M]*(1-w)+u[g+y]*w,b=(S+_*(x-S))*h;n[d*256+v]+=b,c>=16&&(t[d*256+v]+=b)}}}let a=Float32Array.from({length:256*2},r);for(let c=0;c<256;c++)for(let u=0;u<256;u++){let f=c*256+u,h=t[c*256+(u+1&255)]-t[c*256+(u-1&255)],d=t[f+256&65535]-t[f-256&65535],p=8,_=8;for(let m=(c>>4)-1;m<=(c>>4)+1;m++)for(let g=(u>>4)-1;g<=(u>>4)+1;g++){let v=2*((m&15)*16+(g&15)),M=g+a[v]-u/16,y=m+a[v+1]-c/16,w=M*M+y*y;_=Math.min(_,Math.max(p,w)),p=Math.min(p,w)}e[4*f]=127.5+1230*h,e[4*f+1]=127.5+1230*d,e[4*f+2]=127.5+160*n[f],e[4*f+3]=330*(Math.sqrt(_)-Math.sqrt(p))}let l=new Ot(new Uint8Array(e.buffer),256,256);return l.wrapS=l.wrapT=qt,l.magFilter=ht,l.minFilter=Ut,l.generateMipmaps=!0,l.needsUpdate=!0,l}var Yp=`
    gl_FragColor = vec4(radiance, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    // Interleaved gradient noise, at most half an output code value.
    float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    gl_FragColor.rgb += (grain - 0.5) / 255.0;
`,Xy=`
  varying vec3 sight;
  void main() {
    sight = position;
    vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
    gl_Position = clip.xyww;
  }
`;function qy(i){function e(o,a,l){let c=[];for(let u=o;u<a;u+=l)c.push(u);c.push(a);for(let u=l;u<395;u*=1.205)c.unshift(c[0]-u),c.push(c[c.length-1]+u);return c}let t=e(68,163,i?.9:.51),n=e(-91,72,i?1.21:.73),s=new Ln(1,1,t.length-1,n.length-1),r=s.attributes.position;for(let o=0;o<n.length;o++)for(let a=0;a<t.length;a++)r.setXYZ(o*t.length+a,t[a],Hy,n[o]);return s.deleteAttribute("normal"),s.deleteAttribute("uv"),s}var Zp=`
 uniform vec3 sunlight;
 uniform float seconds;
 uniform float quality;
 uniform sampler2D field;
 uniform vec3 skyCycle; // UTC day fraction, cos and sin of local sidereal angle
 const float radius=${ua};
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
`,Yy=`
 ${Zp}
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
  const float lat=${ca.latitude*ln};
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
  ${Yp}
 }
`,Zy=`
 ${Fr}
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
`,Jy=`
 ${Zp}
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
  ${Yp}
 }
`;function Jp(i,e,t,n=new _t(0),s=null,r=new _t(new H(0,1,0)),o=new _t(new Fe)){let a=new _t(t?.78:1),l={seconds:n,quality:a,skyCycle:r,solarRGB:o,sunlight:new _t(e),field:new _t(Wy())},c=t?{LIGHTWEIGHT:1}:{},u=new yt(new Wn,new $t({uniforms:l,defines:c,vertexShader:Xy,fragmentShader:Yy,side:en,depthWrite:!1})),f={...yc.clone(Oe.lights),...l,horizon:new _t(null),wetRocks:new _t(s),reflection:new _t(null),mirrorVP:new _t(new Qe)},h=new yt(qy(t),new $t({uniforms:f,lights:!0,defines:c,vertexShader:Zy,fragmentShader:Jy}));return h.receiveShadow=!0,u.name="Dawn sky",h.name="East Sea",u.frustumCulled=h.frustumCulled=!1,h.renderOrder=900,u.renderOrder=901,i.add(u,h),Object.assign((p,_,m=1)=>{n.value=p,a.value=t?Math.min(.78,m):m},{sky:u,sea:h})}var{smoothstep:ha}=bt;function Kp(i,e,t){let n=new H,s=new _t(0),r=new _t(new H),o={},a=new _t(new Fe),l=new Rs(12637430,8876908,.71),c=new Ls(16759404,3.15);c.target.position.set(18,0,-12),c.castShadow=!0,e.add(c,c.target,l);let u=i.shadowMap;u.enabled=!0,u.type=Bi,u.autoUpdate=!1;let f=c.shadow;f.mapSize.set(t?1536:3072,t?768:1536),f.bias=-57e-6,f.normalBias=.031,f.radius=1.25,Object.assign(f.camera,{left:-192,right:192,top:49,bottom:-29,near:15,far:850}),f.camera.updateProjectionMatrix(),e.fog=new _o(10982289,.00335);let h=-1/0;function d(p,_,m,g){n.copy(Lc(p,o)),s.value=_,r.value.set(p%Yn/Yn,Math.cos(o.sidereal),Math.sin(o.sidereal));let v=n.y,M=ha(v,-.18,.048),y=ha(v,.05,.315),w=ha(o.apparent,-ua,ua),S=ha(v,-.005,.068),x=1-ha(v,-.195,-.063),b=Math.max(0,o.apparent)*180/Math.PI,I=1/(Math.max(0,v)+.50572*(6.07995+b)**-1.6364),R=Math.exp(-.064*I),F=M*(1-S);a.value.setRGB(1,.966*Math.exp(-.037*I),.949*Math.exp(-.101*I)),c.color.copy(a.value),c.intensity=w*(.34+7.85*R),i.toneMappingExposure=1.19-.18*M-.29*y+.16*x-.046*w,l.color.setRGB(.31+.251*M-.045*F,.49+.195*M,.947+.045*F),l.groundColor.setRGB(.119+.145*M,.145+.052*M,.25-.077*M),l.intensity=.142+1.05*M+.48*y+.128*x,e.environmentIntensity=.42+.184*M+.097*y,e.fog.color.setRGB(.011+.358*M+.107*y,.022+.278*M+.314*y,.047+.276*M+.469*y),e.fog.density=.00432-89e-5*M-.00104*y+37e-5*F,c.position.copy(c.target.position).addScaledVector(n,460);let O=(t?1470:640)*(m<.72?3:m<.9?1.6:1);if(g||w>0&&Math.abs(p-h)>O){let U=Math.max(0,v)*185;f.camera.top=49+U,f.camera.bottom=-29-U,f.camera.updateProjectionMatrix(),i.shadowMap.needsUpdate=!0,h=p}}return{sun:n,clock:s,skyCycle:r,solarRGB:a,update:d,state:o}}function jp(i,e,t,n,s){let r=new zs(n?64:128,{type:i.extensions.has("EXT_color_buffer_float")?dn:jt}),o=new es(.1,10,r),a=new ii,l=t.clone();l.material=t.material.clone(),l.material.uniforms=t.material.uniforms,l.material.defines={...t.material.defines,PROBE:1},l.material.toneMapped=!1,a.add(l),s.material.uniforms.horizon.value=r.texture;let c=-1/0;return function(f,h=!1,d=1){let p=Math.abs(t.material.uniforms.sunlight.value.y)<.12;!h&&Math.abs(f-c)<(p?7500:26e3)*(n?1.8:1)/d||(c=f,o.update(i,a),e.environment=r.texture,i.shadowMap.needsUpdate=!0)}}function Qp(i,e,t,n,s){let r=new Vt,o=new ii,a=-2.7,l=new Qt(s?384:832,s?288:624,{minFilter:Ut,generateMipmaps:!0}),c=new $t({vertexShader:`varying float height;
 void main(){vec4 p=vec4(position,1.);
 #ifdef USE_INSTANCING
 p=instanceMatrix*p;
 #endif
 p=modelMatrix*p;height=p.y;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:"varying float height;void main(){if(height < -2.74)discard;gl_FragColor=vec4(0.,0.,0.,smoothstep(-2.74,-2.63,height));}"});e.traverse(v=>{if(v.isMesh&&(v.userData.reef||v.name.includes("Sea right hand"))){let M=v.isInstancedMesh?new Ht(v.geometry,c,v.count):new yt(v.geometry,c);v.isInstancedMesh&&(M.instanceMatrix=v.instanceMatrix),v.updateWorldMatrix(!0,!1),M.matrix.copy(v.matrixWorld),M.matrixAutoUpdate=!1,o.add(M)}});let u=n.material.uniforms;u.reflection.value=l.texture;let f=new H,h=new H,d=new Qe,p=new Fe,_=!0,m=-1/0,g=(v,M)=>{if(t.updateMatrixWorld(),!_&&d.equals(t.matrixWorld)&&r.fov===t.fov&&r.aspect===t.aspect)return;let y=M<.72?82:M<.89?48:s?30:0;if(!_&&v-m<y&&t.aspect===r.aspect&&Math.abs(r.fov-t.fov)<1)return;_=!1,m=v,d.copy(t.matrixWorld),r.zoom=.83,r.fov=t.fov,r.aspect=t.aspect,r.near=.08,r.far=550,r.updateProjectionMatrix(),f.copy(t.position),f.y=2*a-f.y,r.position.copy(f),t.getWorldDirection(h),h.y*=-1,r.lookAt(h.add(f)),r.updateMatrixWorld(),u.mirrorVP.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i.getClearColor(p);let w=i.getClearAlpha(),S=i.getRenderTarget(),x=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1,i.setRenderTarget(l),i.setClearColor(0,0),i.render(o,r),i.setRenderTarget(S),i.setClearColor(p,w),i.shadowMap.needsUpdate=x};return g.reset=()=>{_=!0},g}var{sin:mn,cos:Gr,PI:rs,atan2:$p}=Math,Lt=(i,e,t)=>bt.smoothstep(t,i,e),em=bt.lerp,Vi=i=>new Fe(i);function Ky(i){let e=i.geometry.attributes.position,t=1/0,n=-1/0,s=0;for(let r=0;r<e.count;r++)t=Math.min(t,e.getZ(r));for(let r=0;r<e.count;r++)e.getZ(r)<t+.77&&e.getY(r)>n&&(n=e.getY(r),s=r);return i.localToWorld(new H().fromBufferAttribute(e,s))}function jy(i){let e=[],t=[],n=[],s=[],r=[],o=[],a=[],l=Vi(16775401),c=Vi(14870249),u=Vi(10792891),f=Vi(7898777),h=Vi(2106162),d=Vi(16758069),p=Vi(14764324),_=Vi(14257197),m=Vi(1052179);function g(X,ie,Q,ne){let le=new Ki;return le.position.set(ie/1e3,Q/1e3,ne/1e3),X&&X.add(le),a.push(le),le}let v=g(null,0,0,0),M=g(v,93,72,0),y=g(v,-98,8,0),w=g(null,0,-50,0),S=g(w,0,-91,0),x=[];function b(X,ie,Q,ne,le,fe=le,Te=0,K=[X,ie,Q]){e.push(X/1e3,ie/1e3,Q/1e3),t.push(K[0]/1e3,K[1]/1e3,K[2]/1e3),n.push(ne.r,ne.g,ne.b),r.push(a.indexOf(le),a.indexOf(fe),0,0),o.push(1-Te,Te,0,0)}function I(X,ie,Q,ne=!1,le=!1){let fe=e.length/3;for(let Te=0;Te<X;Te++)for(let K=0;K<ie;K++){if(Q(Te,K),!Te||!ne&&!K)continue;let ye=fe+(Te-1)*ie+K,Ee=fe+(Te-1)*ie+(K+ie-1)%ie;le?s.push(Ee,Ee+ie,ye,ye,Ee+ie,ye+ie):s.push(Ee,ye,Ee+ie,ye,ye+ie,Ee+ie)}}function R(X,ie,Q=i?10:16,ne=0){I(ie.length,Q,(le,fe)=>{let[Te,K,ye,Ee,me,_e]=ie[le],Ae=2*rs*fe/Q,Pe=_e?me.clone().lerp(_e,Lt(.12,.8,Gr(Ae))):me;b(Te,K+ye*Gr(Ae),ne+Ee*mn(Ae),Pe,X)},!0)}R(v,[[-167,8,1,2,l],[-140,6,19,31,l,u],[-104,3,32,47,c,u],[-62,0,51,58,c,f],[-12,-4,66,64,l,u],[28,-4,70,62,l,u],[65,2,63,55,l,c],[94,11,48,43,l],[109,20,32,29,l],[114,24,5,7,l]]);let F=[[3,66,40],[33,76,46],[62,86,39],[85,99,33]];I(F.length,12,(X,ie)=>{let[Q,ne,le]=F[X],fe=ie*rs/6;b(ne+le*Gr(fe),Q,le*mn(fe),l,v,M,Lt(18,81,Q))},!0,!0),R(M,[[50,77,5,4,c],[57,79,24,23,c],[73,81,36,34,l],[94,84,41,39,l],[114,84,38,36,l],[132,82,30,28,l],[146,80,16,16,l],[149,81,4,4,l]]),R(M,[[130,80,13,14,_],[145,80,11,11,d],[169,79,8,7,d],[175,79,9,7,d],[176,79,9,7,h],[184,79,9,6,h],[185,78,9,6,p],[191,76,7,5,p],[195,71,1,1,_]],8);for(let X of[-1,1]){for(let[ne,le,fe]of[[34,7,p],[35,5.9,d],[36,4.1,m],[37.1,1,l]]){let Te=le===1?115:117,K=le===1?94:92;R(M,[[Te-le,K,.3,.4,fe],[Te,K,le,2,fe],[Te+le,K,.3,.4,fe]],8,X*ne)}let ie=X*23,Q=[[-45,5,8],[-86,-9,4],[-93,-10,5.6],[-99,-8,4],[-143,0,3.6]];I(Q.length,7,(ne,le)=>{let[fe,Te,K]=Q[ne],ye=le*2*rs/7;b(Te+K*Gr(ye),fe,ie+K*mn(ye),ne?d:c,w)},!0),I(2,3,(ne,le)=>b(ne?le===1?34:25:0,ne?-148:-141,ie+(le-1)*(ne?17:4),_,S));for(let ne=-1;ne<=1;ne++){let le=ne?30:39;I(3,5,(fe,Te)=>{let K=Te*2*rs/5,ye=3.3-fe*1.2;b(-3+le*fe*.5,-142-fe*3+ye*Gr(K),ie+9*ne*fe+ye*mn(K),d,S)},!0)}}let O=i?8:12;for(let X=0;X<O;X++)I(6,3,(ie,Q)=>{let ne=[0,.61,.65,.91,.94,1][ie],le=(2*X+1)/O-1,fe=le*(32+24*ne)+(Q-1)*(ie===5?49:70)/O;b(-95-ne*(139-11*le*le),10+5*ne-6*le*le-(Q-1)**2,fe,ie===2||ie===3?h:l,y)},!1,!0);let U=[[31,65,-90,22,17,72,8,26,33,42],[82,54,-102,26,18,66,-9,49,49,65],[152,33,-119,30,14,25,-22,58,69,79],[225,49,-117,25,11,-33,-21,52,65,74],[294,81,-96,14,10,-82,-14,40,58,60],[360,78,-86,8,8,-118,-7,32,54,47],[425,56,-94,2,6,-151,1,23,42,36],[493,10,-110,-5,4,-185,9,14,33,24],[542,-42,-112,-11,2,-216,15,8,21,13],[575,-97,-100,-15,1,-242,19,4,2,3]];for(let X of[-1,1]){let ne=function(fe,Te,K,ye){let Ee=1;for(;U[Ee][0]<fe;)Ee++;let me=U[Ee-1],_e=U[Ee],Ae=(fe-me[0])/(_e[0]-me[0]),[,Pe,Ne,Ze,Ge,Xe,ot,it,pt,Z]=me.map((Me,Le)=>em(Me,_e[Le],Ae)),xe=mn(rs*Te)*Ge+K;b(em(Pe,Ne,Te),Ze+xe,X*fe,ye,ie,Q,Lt(230,352,fe),[Xe-pt*Te,ot+Z*Te,X*(it+xe*.8-11*Te*Te)])},ie=g(v,28,22,X*38),Q=g(ie,0,-8,X*256);x.push({arm:ie,wrist:Q,side:X});let le=i?16:24;for(let fe=0;fe<le;fe++){let Te=538/le,K=32+Te*(fe+.5),ye=18+112*Lt(230,570,K),Ee=Lt(350,478,K),me=f.clone().lerp(h,Ee);I(5,3,(_e,Ae)=>{let Pe=[0,.58,.83,.95,1][_e],Ne=[.67,.74,.65,.49,.16][_e],Ze=bt.clamp(K-ye*(1-Pe)+(Ae-1)*Te*Ne,31,575),Ge=me.clone().lerp(l,Lt(.8,1,Pe)*(Ee<.8?1:.29));Ge.multiplyScalar(Ae===1?1.13:.91),ne(Ze,.29+.71*Pe,(Ae===1?1.3:0)-1.7*(1-Pe),Ge)},!1,X>0)}I(U.length,6,(fe,Te)=>{let K=U[fe][0],ye=u.clone().lerp(h,Lt(346,528,K));ne(K,[0,.1,.29,.44,.58,.68][Te],Te===0?-3:1.5,ye.multiplyScalar(Te===5?.82:1))},!1,X<0)}let k=new ut;k.setIndex(s),k.setAttribute("color",new Ve(n,3)),k.setAttribute("skinIndex",new gi(r,4)),k.setAttribute("skinWeight",new Ve(o,4)),k.setAttribute("position",new Ve(t,3)),k.computeVertexNormals(),k.morphAttributes.position=[k.attributes.position],k.morphAttributes.normal=[k.attributes.normal],k.deleteAttribute("normal"),k.setAttribute("position",new Ve(e,3)),k.computeVertexNormals();let j=new Rt({side:Yt,vertexColors:!0,roughness:.84});j.onBeforeCompile=X=>{X.fragmentShader=X.fragmentShader.replace("#include <opaque_fragment>",`
      #if NUM_DIR_LIGHTS > 0
        vec3 lightDir=directionalLights[0].direction;
        float back=smoothstep(.82,1.,-dot(geometryViewDir,lightDir));
        float rim=pow(1.-saturate(dot(normal,geometryViewDir)),3.);
        outgoingLight+=directionalLights[0].color*diffuseColor.rgb*back*(.018+.24*rim);
      #endif
      #include <opaque_fragment>`)};let se=new bs(k,j);return se.name="Black-tailed gull",se.add(v,w),se.bind(new Ni(a)),se.boundingSphere=new Gt(new H,.72),{bird:se,body:v,legs:w,feet:S,head:M,tail:y,wings:x}}function tm(i,e,t){let n=Ky(e),{bird:s,body:r,head:o,tail:a,legs:l,feet:c,wings:u}=jy(t);i.add(s);let f=rs/2-.499,h=new H(0,1,0),d=new vi([[0,0,0],[1,.62,-.2],[3.7,1.5,-1],[6.1,2,-3.9],[6.8,1.87,-8],[5.9,.8,-13.4],[4.2,-.63,-17.8],[1.8,-1.62,-20.35],[-.6,-1.88,-19.35],[-1.36,-1.54,-15.8],[.2,-.58,-10.9],[3,.45,-5],[5.5,1.45,2.6],[6.4,1.5,8.9],[5,1,14.4],[2.1,1.02,16.45],[-.87,1.92,14.8],[-1.48,2.38,10.5],[-1.32,2.08,5.4],[-1,1.57,2.45],[-.56,.93,.65],[-.24,.42,.12],[0,0,0]].map(v=>new H(...v)));d.arcLengthDivisions=420;let p=new H,_=new H,m=new H;function g(v){let M=v%24-5.6,y=13.5-M,w=v*(2*rs/2400),S=Lt(-.38,.03,M)*Lt(-.73,-.05,y),x=Lt(0,.54,M)*Lt(0,.8,y),b=Lt(.16,.91,M)*Lt(.4,1.36,y),I=Lt(-.45,.05,y)*(1-Lt(.2,1.43,y)),R=Lt(-.56,-.19,M)*(1-Lt(-.19,.09,M))+.75*Lt(-.04,.1,-y)*(1-Lt(.1,.46,-y)),F=0,O=0,U=0;if(s.position.copy(n),M>0&&y>0){let ne=(M-.48+Math.max(0,.96-M)**2/1.92-Math.max(0,1.5-y)**2/3)/12.27;d.getPointAt(ne,m),s.position.add(m.applyAxisAngle(h,f)),d.getPointAt(Math.max(0,ne-.014),p).sub(d.getPointAt(ne,m)).negate(),d.getPointAt(Math.min(1,ne+.014),_).sub(m),m.addVectors(p,_).normalize(),F=-$p(m.z,m.x)*Lt(0,.38,M)*Lt(0,.5,y),O=.82*x*$p(p.x*_.z-p.z*_.x,p.x*_.x+p.z*_.z),U=bt.clamp(m.y,-.28,.42)*x}let k=(ne,le)=>Lt(ne-.3,ne,M)*(1-Lt(le,le+.33,M)),j=k(0,1.68)+.74*k(4.35,5.54)+.55*k(6.44,7.21)+.7*k(9.55,10.69)+k(12.14,13.32),se=2*rs*(3.12*Math.max(M,0)+.13*mn(Math.max(0,M)*2.7)),X=Gr(se),ie=j*S;s.position.y+=.148-.018*X*ie*x,s.rotation.set(O,f+F,U+.035*x,"YZX"),r.position.y=-.023*R+.002*mn(1261*w)*(1-x),r.rotation.z=.17*I-.085*R+.026*mn(se)*ie,o.position.set(.093+.029*x,.072-.044*x-.006*R,0);let Q=Lt(.78,1.03,M+5.6)-Lt(2.2,2.51,M+5.6);o.rotation.set(-.48*O,(.13*mn(630*w)+.61*Q)*(1-x),-.59*U-.17*I-.17*Q+.055*mn(1108*w),"YXZ"),l.rotation.z=-1.31*b+.19*I*x,c.rotation.z=-1.47*b,a.scale.z=1+.32*x+.6*I+.26*ie,a.rotation.z=.055+.31*I+.041*mn(se)*ie,s.morphTargetInfluences[0]=1-S;for(let{arm:ne,wrist:le,side:fe}of u){let Te=.106+.035*mn(802*w+fe)+.19*I+.71*j*X+.63*(1-x);ne.rotation.set(-fe*Te*S,-fe*.1*ie*(1-X),0),le.rotation.set(fe*S*(.21+.49*j*mn(se+.48)),-fe*S*(.08+.28*j*(1-mn(se))*.5),-.1*ie*mn(se))}}return g(0),g}var{sin:ft,cos:wt,abs:fa,sqrt:nm,pow:im,PI:Si,exp:Uc}=Math,wi=2*Si,os=(i,e,t)=>i+(e-i)*t,Oc=(i,e)=>Math.sign(i)*im(fa(i),e),as=(i,e,t)=>bt.smoothstep(i,e,t),gn=(i,e,t)=>new H(i,e,t),Ti=0,ls=1,Nc=2,Gs=3,Hr=4,Qy=5,sm=6,Oh=7,Fc=8;function $y(){let i=new Rt({vertexColors:!0});return i.name="\uB3D9\uD574 \xB7 winter cloth",i.onBeforeCompile=e=>{e.vertexShader=`attribute vec4 yarn; varying vec4 weave;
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
    #include <opaque_fragment>`)},i}var e_=$y();function Hs(i,e,t=0,n=0,s=0){let r=new Ki;return r.name=e,r.position.set(t*.001,n*.001,s*.001),i&&i.add(r),r}function t_(i,e){let t=[],n=[],s=[],r=[],o=[],a=[],l=[],c=[],u=new Map,f=m=>m.isColor?m:(u.has(m)||u.set(m,new Fe(m)),u.get(m));function h(m,g=0,v=0,M=0){let y=a.push(m)-1,w=gn(g,v,M);for(let x=m;x;x=x.parent)w.addScaledVector(x.position,-1e3);function S(x,b,I,R,F,O,U,k=0,j=0){let se=f(R);l.push(y,0,0,0),c.push(1,0,0,0),t.push((x-w.x)*.001,(b-w.y)*.001,(I-w.z)*.001),n.push(se.r*F,se.g*F,se.b*F),s.push(k,j,O,!e&&(U===ls||U>=sm)?Ti:U)}return{grid:d,vertex:S,dye:f,...p(S)}}function d(m,g,v,M=!1){let y=M?g+1:g;for(let w=0;w<=m;w++){let S=t.length/3;for(let x=0;x<y;x++)if(v(w,x%g,x/g),w&&x<g){let b=S+x,I=S+(M?x+1:(x+1)%g);r.push(b-y,I-y,b,b,I-y,I)}M&&o.push(S,S+g)}}function p(m){function g(y,w,S,{power:x=1,r:b=.85,k:I=Ti,wales:R=0,warp:F}={}){let O=e?y.length-1:Math.min(y.length-1,3);d(O,S,(U,k,j)=>{let se=Math.round(U*(y.length-1)/O),[X,ie,Q,ne=0,le=1,fe=0,Te=w]=y[se],K=k*wi/S,ye=gn(fe+ie*Oc(ft(K),x),X,ne+Q*Oc(wt(K),x)),Ee=le;F&&(Ee*=F(ye,K,se)??1),m(ye.x,ye.y,ye.z,Te,Ee,b,I,j*R,(X-y[0][0])/6)},e&&!!R)}function v(y,w,S,x,b,I,R,F,O,U=.68,k=Ti,j){let se=[];for(let X=0;X<=O;X++){let ie=Si*(X/O-.5),Q=Math.max(.004,wt(ie));se.push([w+b*ft(ie),x*Q,I*Q,S,.91+.09*ft(ie),y])}g(se,R,F,{r:U,k,warp:j})}function M(y,w,S,x=.65,b=Ti,I=1,R){let F=y.map(j=>gn(...j)),O=R?.clone()||gn(1,0,0),U=gn(),k=gn();d(F.length-1,S,(j,se,X)=>{let ie=F[j],Q=y[j][3],ne=wi*se/S;se||(k.subVectors(F[Math.min(j+1,F.length-1)],F[Math.max(0,j-1)]).normalize(),O.addScaledVector(k,-O.dot(k)),O.lengthSq()<.001&&O.set(0,1,0).addScaledVector(k,-k.y),O.normalize(),U.crossVectors(O,k));let le=Q*ft(ne),fe=Q*I*wt(ne);m(ie.x+O.x*le+U.x*fe,ie.y+O.y*le+U.y*fe,ie.z+O.z*le+U.z*fe,y[j][4]??w,(y[j][5]??1)*(.92+.08*wt(2*ne)),x,b,X*24,j/(F.length-1))},e&&b===Oh)}return{loft:g,sweep:M,oval:v}}function _(){let m=new ut;m.setAttribute("position",new Ve(t,3)),m.setAttribute("color",new Ve(n,3)),m.setAttribute("yarn",new Ve(s,4)),m.setAttribute("skinIndex",new si(l,4)),m.setAttribute("skinWeight",new si(c,4)),m.setIndex(r),m.computeVertexNormals();let g=m.attributes.normal,v=gn(),M=gn();for(let w=0;w<o.length;w+=2){let S=o[w],x=o[w+1];v.fromBufferAttribute(g,S).add(M.fromBufferAttribute(g,x)).normalize(),g.setXYZ(S,v.x,v.y,v.z),g.setXYZ(x,v.x,v.y,v.z)}let y=new bs(m,e_);y.name="winter suit",y.receiveShadow=!0,i.add(y),i.updateMatrixWorld(!0),y.bind(new Ni(a),y.matrixWorld),y.boundingSphere=new Gt(gn(0,.76,0),1.11)}return{make:h,finish:_}}function rm(i=0,e=2){let t=i===1,n=e===2,s=e>0,r=(J,A,re)=>n?J:s?A:re,o=r(32,12,8),a=r(12,6,4),l=r(6,3,3),c=r(7,3,2),u=Hs(null,"body"),f=Hs(u,"head",0,910,0),h=[],d=[],p=[],_=[],m=Hs(u,"scarf",-103,846,161),{make:g,finish:v}=t_(u,s),M=g(f,0,910,0),y=g(u),w=t?16771267:15024425,S=t?16773327:16759619,x=t?14790780:13661737,b=t?12000825:1530250,I=t?7543088:1126230,R=t?14235205:2520224,F=t?2060654:12070692,O=7420972,U=16168777,k=t?3284264:2957347,j=t?5516336:4665387,se=2168090,X=16762001,ie=15887970,Q=16774105,ne=7493,le=()=>(ne=Math.imul(ne,1664525)+1013904223>>>0)/4294967296;y.loft([[830,74,79,0,.44],[901,93,87,3,.64],[977,95,88,2,.8]],X,a,{k:Hr});let fe=[[898,2,2,43],[906,67,83,50],[924,118,137,39],[947,161,166,29],[976,195,188,22],[1005,211,198,16],[1048,218,202,9],[1095,219,204,4],[1143,215,200,1],[1194,199,184,0],[1245,144,141,0],[1275,2,2,0]],Te=(J,A)=>10*Uc(-J*J/300-(A-1016)**2/163)+4*Uc(-((fa(J)-123)**2)/2300-(A-1008)**2/930);function K(J,A){let re=1;for(;re<fe.length-1&&fe[re][0]<A;)re++;let B=fe[re-1],q=fe[re],N=(A-B[0])/(q[0]-B[0]),te=$=>os(B[$],q[$],N);return te(3)+te(2)*nm(Math.max(0,1-(J/te(1))**2))+Te(J,A)}let ye=r(43,13,6),Ee=r(64,26,10),me=M.dye(ie);M.grid(ye,Ee,(J,A)=>{let re=wi*A/Ee,B=898+377*J/ye,q=1;for(;fe[q][0]<B;)q++;let N=fe[q-1],te=fe[q],$=(B-N[0])/(te[0]-N[0]),oe=z=>os(N[z],te[z],$),E=ft(re)*oe(1),T=oe(3)+wt(re)*oe(2),L=as(wt(re),0,.5),V=.72*Uc(-(((fa(E)-126)/44)**2)-((B-1009)/25)**2)+.48*Uc(-E*E/289-((B-1017)/13)**2),G=M.dye(X).clone().lerp(me,V*L),P=.7+.3*as(B,912,968)-.23*as(B,1104,1186)-.09*(1-L);M.vertex(E,B,T+L*Te(E,B),G,P,.84,Hr)});for(let J of[1,-1]){let A=J===1?"L":"R",re=J*91,B=1055,q=K(re,B),N=Hs(f,"eye"+A,re,B-910,q),te=g(N,re,B,q);_.push(N),s&&M.oval(J*214,1024,-3,29,42,29,15964539,a,c,.86,Hr),s&&M.oval(J*222,1024,17,16,24,10,12145479,a,c,.8,Hr);let $=t?30:28,oe=t?37:34,E=r(28,12,7),T=n?[1,.87,.76,.66,.48,.04]:s?[1,.8,.56,.01]:[1,.01];te.grid(T.length-1,E,(V,G)=>{let P=G*wi/E,z=T[V],W=re+$*z*wt(P),Y=B+oe*z*ft(P),ae=s&&(V===1||V===2)?as(-ft(P),-.4,1):0,ce=te.dye(se).clone().lerp(te.dye(10836778),ae);te.vertex(W,Y,K(W,Y)+3+7*(1-z*z),ce,1,.26,Ti)});let L=(V,G,P)=>te.oval(V,G,K(V,G)+9,P,.97*P,.68*P,16777215,a,c,.16,Qy);if(L(re-8,B+12,7.8),s){n&&L(re+11,B-12,3.25);let V=[],G=[];for(let P=0;P<=c;P++){let z=P/c,W=Si*(.94-z*.9),Y=re+J*($+1)*wt(W),ae=B+oe*ft(W);V.push([Y,ae,K(Y,ae)+4,1+3*ft(z*Si*.81)]);let ce=re+J*(z-.5)*55,D=1113+8*ft(z*Si)-4*z;G.push([ce,D,K(ce,D)+3,1.1+4.6*ft(Si*z)**.6])}if(t&&V.push([re+J*39,B+16,K(re+J*39,B+16)+4,.6]),te.sweep(V,se,l),M.sweep(G,k,l),n)for(let P=0;P<3;P++){let z=J*(119+10*P),W=1007+2*ft(P*2);M.sweep([[z-2,W-3,K(z-2,W-3)+1,.55],[z+2,W+3,K(z+2,W+3)+1,1.3]],14641750,5,.8,Hr)}}}let _e=[];for(let J=0;J<=c;J++){let A=J/c,re=(A-.5)*(t?53:60),B=970+11*(re/29)**2+1.4*ft(A*wi);_e.push([re,B,K(re,B)+3,1.4+2.3*im(ft(Si*A),.42)])}M.sweep(_e,8600374,l),s&&!n&&M.oval(0,1016,215,11,8,9,16225650,a,c,.89,Hr),M.loft([[920,167,163,-15,.66],[956,209,195,-14,.92],[1027,232,219,-11],[1127,235,223,-8],[1201,213,210,-8],[1254,149,140,-6],[1288,2,2]],k,o,{r:.58,k:Oh,wales:124,warp:(J,A,re)=>{J.y+=as(wt(A),-.12,.79)*[224,199,141,56,15,0,0][re]}});function Ae(J,A,re=.48,B){M.sweep(J,A,r(9,5,3),.58,Oh,re,B)}let Pe=t?[[-173,-192,1071,33],[-148,-165,1107,40],[-102,-124,1142,47],[-62,-74,1143,43],[-31,-24,1140,37],[17,21,1146,38],[52,83,1137,46],[94,139,1136,42],[140,179,1102,39],[173,195,1068,34]]:[[-164,-189,1086,39],[-129,-167,1117,44],[-82,-132,1143,51],[-33,-93,1139,48],[9,-49,1115,46],[50,8,1128,44],[85,61,1147,41],[120,146,1129,50],[166,191,1086,40]];for(let[J,A,re,B]of Pe){if(!s&&fa(A)<150)continue;let q=[];for(let N=0;N<=c;N++){let te=N/c,$=os(J,A,te*te),oe=os(1222,re,te),E=K($,oe)+os(10,5,te)+21*ft(Si*te);q.push([$,oe,E,os(B,2,te**3),k,.69+.32*ft(te*Si)])}Ae(q,k,.48,gn(1,0,-A/200)),n&&M.sweep(q.slice(2,-1).map(([N,te,$,oe])=>[N-3,te,$+oe*.48,1.6]),j,5)}for(let J of[1,-1]){if(Ae([[202*J,1162,72,42],[220*J,1115,65,37],[220*J,1055,69,23],[201*J,t?978:1015,78,1]],k,.71,gn(0,0,1)),n)for(let A=0;A<7;A++){let re=(A+.24)*.213,B=ft(re)*J,q=-wt(re),N=t?953:917+le()*40;Ae([[204*B,1175,209*q-6,42],[226*B,1084,215*q-8,38],[229*B,1001,214*q-8,33],[214*B,N+20,192*q-23,24],[193*B+11*J,N,177*q-21,1]],A%3?k:3744554,.36,gn(-q,0,B))}if(t){let A=n?3:1,re=r(28,10,4);for(let q=0;q<A;q++){let N=[];for(let te=0;te<=re;te++){let $=te/re,oe=q*wi/3+$*wi*2.4;N.push([J*(171+54*ft($*2.11)+(n?17*ft(oe):0)),1023-280*$,-132-43*$+(n?11*wt(2*oe):0),(n?28:43+3*ft(oe*2))*(1-.29*$),q===1?4334892:k,.72+.27*ft($*2.7)])}Ae(N,k,.91)}let B=217*J;if(Ae([[B,759,-174,14],[B+3*J,718,-177,31],[B+13*J,680,-168,19],[B+6*J,660,-157,1]],k,.81),s)for(let q of[1,-1])M.sweep([[B,742,-192,9],[B+q*31,746,-193,24],[B+q*41,750,-190,4]],R,l,.86,Ti,.57,gn(0,1,0));M.oval(B,741,-202,14,15,11,U,a,c,.33,Gs)}}let Ne=r(144,24,10),Ze=(J,A,re)=>{let B=n?2.8*wt(36*A)+1.1*wt(72*A):0;return J.y+=25*wt(A)+6*ft(A),J.x+=ft(A)*B,J.z+=wt(A)*B,.95+.05*ft(9*A+re*.2)};M.loft([[1167,247,237,-10,.64],[1214,258,246,-13,.9],[1261,252,245,-20],[1305,230,226,-33],[1344,187,186,-48],[1371,130,125,-66],[1387,66,71,-74,.81],[1391,6,6,-77,.65]],w,Ne,{k:ls,wales:144,warp:(J,A,re)=>{let B=wt(12*A+.38*re)+.42*wt(20*A);return J.x+=ft(A)*B*3,J.z+=wt(A)*B*3,J.y+=23*wt(A)*(1-re/7),1+.065*B}}),M.loft([[1143,232,230,-7,.51],[1145,254,246,-8,.85],[1154,266,255,-9],[1174,269,258,-9],[1206,268,258,-11],[1218,265,254,-12],[1225,254,247,-12,.85],[1224,243,230,-11,.5]],w,Ne,{k:sm,wales:150,warp:Ze}),s&&(M.oval(-146,1200,208,23,24,8,O,a,c,.54),M.oval(-146,1200,214,15,16,7,U,a,c,.36,Gs));let Ge=t?Q:16737600;if(M.oval(0,1451,-81,75,74,75,Ge,r(36,12,7),r(20,7,4),1,Nc,(J,A,re)=>{let B=gn(J.x,J.y-1451,J.z+81).normalize(),q=3*wt(11*A+re*1.39)+2.4*ft(7*A-re*.57);return J.addScaledVector(B,q),.89+.033*q}),n)for(let A=0;A<380;A++){let re=2.39996*A,B=2*(A+.5)/380-1,q=nm(1-B*B),N=wt(re)*q,te=ft(re)*q,$=75+le()*9;M.sweep([[66*N,1451+66*B,-81+66*te,4.7],[75*N+te*2,1451+74*B,-81+75*te-N*2,2.6],[$*N+te*5,1451+$*B,-81+$*te-N*5,.14]],A%6?Ge:w,3,1,Nc)}let Xe=t?[[368,16,14],[369,198,156,0,.65],[377,218,171],[396,219,172],[430,215,168],[533,196,153],[596,182,145],[691,187,153],[747,198,158],[791,191,146],[832,133,112],[852,35,30]]:[[392,40,25],[395,173,132,0,.5],[408,191,148,0,.9],[420,192,150],[424,185,144,0,.66],[438,200,158],[471,205,162],[500,199,157],[510,189,150,0,.72],[525,201,160],[555,205,163],[586,201,160],[596,189,149,0,.7],[608,201,160],[645,207,166],[678,203,163],[688,192,153,0,.7],[701,204,162],[744,211,168],[771,202,158,0,.87],[805,189,146],[838,120,103],[848,24,22]],ot=.84,it=s?Xe:(t?[2,6,8,10]:[2,10,18,21]).map(J=>Xe[J]);if(y.loft(it,b,o,{power:ot,r:t?.94:.71,k:Fc,wales:172,warp:(J,A)=>(J.y+=3*wt(3*A)+1.5*ft(A*5+J.y*.03),(.76+.24*as(J.y,389,457)-.32*as(J.y,725,832))*(1-.16*as(-wt(A),.3,.87)))}),s){let J=Xe.slice(2,-2).map(([A,,re])=>[0,A,re+2,t?14:10]);if(y.sweep(J,t?I:1126219,l,.8,Ti,.38),n)for(let A of[-1,1]){let re=A*(t?9:6);for(let B=1;B<J.length;B++){let[,q,N]=J[B-1],[,te,$]=J[B],oe=Math.round((te-q)/12),E=T=>[re,os(q,te,T),os(N,$,T)+(t?4.5:3.5),1.15];for(let T=0;T<oe;T++)y.sweep([E((T+.1)/oe),E((T+.71)/oe)],R,3,.93)}}t||y.sweep(J.map(([A,re,B])=>[A,re,B+4,2.5]),8166569,l,.6);for(let A of[1,-1]){let re=A*119,B=t?137:147;y.sweep([[re+A*25,463,B-23,4],[re,507,B+2,11],[re-A*24,549,B+7,5]],I,l,.81),n&&y.sweep([[re+A*24,469,B-17,1.6],[re,507,B+12,2.4],[re-A*24,549,B+11,1.6]],R,l);let q=t?O:3681323;y.sweep([[A*169,519,-73,14],[A*185,545,42,17],[A*161,611,113,20],[A*142,719,138,20],[A*144,788,116,21],[A*149,823,31,22],[A*139,821,-79,21],[A*113,757,-150,18]],q,a,.66,Ti,.43),y.oval(A*158,641,133,18,11,6,U,a,c,.39,Gs)}for(let A of t?[486,593,697]:[524,624,716]){let re=t?A===486?161:A===593?147:155:165;t?(y.sweep([[-47,A,re-2,6],[-12,A,re+8,4],[29,A,re+7,4],[42,A,re,6]],O,l),y.sweep([[-31,A,re+13,3],[-26,A,re+15,9],[12,A,re+15,6],[20,A,re+15,2]],16041348,l,.45)):y.oval(0,A,re+4,6,6,4,U,a,c,.42,Gs)}}let pt=t?1406324:12413235,Z=t?1460306:7617069;if(y.loft([[435,11,9,-180,.5],[440,118,61,-180,.7],[463,153,76,-180],[518,161,86,-180],[639,160,85,-180],[710,151,80,-178],[748,126,61,-170],[762,68,38,-166],[765,7,7,-165]],pt,o,{power:.53,k:Fc,wales:154}),s){y.loft([[671,111,57,-193,.47],[678,141,77,-191],[708,151,81,-184],[742,138,71,-175],[759,102,56,-164],[767,15,15,-160]],Z,o,{power:.56}),y.sweep([[-53,748,-189,9],[-49,784,-183,10],[-30,795,-178,10],[29,795,-178,10],[49,784,-183,10],[53,748,-189,9]],O,l);for(let J of[1,-1]){let A=J*105;y.sweep([[A,623,-252,11],[A,654,-261,13],[A,707,-258,13],[A,749,-219,13]],O,l,.72,Ti,.49),y.oval(A,647,-265,14,12,5,U,a,c,.38,Gs),y.sweep([[J*138,499,-233,3],[J*143,543,-236,4],[J*142,640,-235,4],[J*131,669,-238,4]],x,l)}y.loft([[441,84,43,-177,.6],[449,138,73,-181],[482,158,85,-181],[491,157,85,-181,.86]],Z,o,{power:.55})}let xe=582;if(s&&y.oval(0,xe,-264,83,83,8,16306571,o,c,.89),y.oval(0,xe,-269,75,75,7,1586259,o,c,.95),y.oval(0,xe+10,-275,34,34,5,16746291,a,c,.84),s){for(let J=0;J<7;J++){let A=Si*(.08+.84*J/6),re=wt(A),B=ft(A);y.sweep([[42*re,xe+10+42*B,-277,2.7],[54*re,xe+10+54*B,-277,1.7]],U,l)}for(let J=0;J<4;J++){let A=[];for(let re=0;re<=a;re++){let B=(re/a*2-1)*(65-J*J*2.25);A.push([B,xe-6-14*J+3*ft(.115*B+J),-282,4.9])}y.sweep(A,J===0?Q:J===2?6410700:2724511,l)}if(n)for(let J=0;J<42;J++){let A=re=>[79*ft(re),xe+79*wt(re),-268,1.35];y.sweep([A(J*wi/42),A((J+.55)*wi/42)],O,5)}}if(n){y.sweep([[-111,648,-266,2],[-118,625,-273,3],[-111,602,-278,3],[-104,625,-273,3],[-111,648,-266,2]],U,l);for(let A of[1,-1])y.sweep([[-111,606,-278,4],[-111+15*A,619,-277,4],[-111+22*A,608,-278,4],[-111+16*A,596,-278,4],[-111,606,-278,4]],t?U:2606772,l);y.oval(-111,588,-277,9,11,9,U,a,c,.36,Gs);for(let A=0;A<19;A++){let re=le()-.5;y.sweep([[-111+9*re,581,-276,2.8],[-111+16*re,566,-276,3],[-111+31*re,513+le()*8,-274+le()*6,2]],A%4?13773109:U,5,.8)}}let Me=new Et;if(Me.name="waist",Me.position.set(.111,.648,-.275),u.add(Me),!s)y.loft([[776,146,138],[804,209,192],[884,209,194],[919,124,113]],S,o);else for(let J of[0,1]){let A=J?831:776;y.loft([[A,140,135,0,.53],[A+7,192,175,0,.88],[A+24,207,190],[A+55,208,193],[A+77,190,174],[A+84,159,133,0,.64],[A+77,108,99,0,.5]],S,o,{k:ls,wales:104,warp:(re,B)=>{re.y+=(J?1:-1)*(14*ft(B)+7*ft(2*B))+(J?13:10)*(1-wt(B))}})}let Le=g(m,-103,846,161),Ce=[[598,35,11,179,.78,-94],[605,39,13,179,1,-94],[627,40,13,185,1,-92],[643,41,13,184,1,-93],[685,42,14,178,1,-97],[753,41,14,177,.95,-103],[810,43,17,175,.79,-101],[842,38,14,157,.55,-103]];if(Le.loft(Ce,S,a,{k:ls,power:.49,wales:20,warp:J=>{J.y+=.15*(J.x+100)}}),s){for(let J of[619,633])Le.sweep([[-131,J-6,187,2.8],[-102,J,199,3],[-75,J+4,198,3],[-54,J+6,189,2.8]],x,l);if(n)for(let J=0;J<10;J++){let A=-127+J*7.3,re=599+(A+100)*.15;Le.sweep([[A,re+5,179,3.5],[A,re-11,180,3],[A+le()*6,re-24-le()*6,182,2.2]],S,5,.91,Nc)}}for(let J of[1,-1]){let A=J===1?"L":"R",re=Hs(u,"arm"+A,192*J,785,0),B=Hs(u,"leg"+A,101*J,445,0);h.push(re),d.push(B);let q=Hs(u,"boot"+A,101*J);p.push(q);let N=g(re),te=g(B),$=g(q,0,-445),oe=[[-283,41,43,36,.6,68*J],[-264,64,66,32,1,68*J],[-205,70,72,16,1,63*J],[-173,65,66,11,.8,60*J],[-151,76,76,7,1,58*J],[-104,79,80,0,1,49*J],[-76,75,76,0,.84,43*J],[-55,84,83,0,1,38*J],[-8,87,86,0,1,22*J],[23,77,78,0,.92,12*J],[46,50,59,0,.76,1*J],[55,6,6,0,.56]];N.loft(s?oe:[1,4,8,10].map(L=>oe[L]),b,r(22,9,6),{r:t?.95:.74,k:Fc,wales:68}),N.loft([[-310,48,48,45,.6,69*J],[-301,58,57,42,1,69*J],[-265,61,61,32,1,67*J],[-261,48,46,32,.6,67*J]],I,a,{k:ls,wales:32}),N.loft([[-422,8,6,66,.8,71*J],[-411,35,37,64,.95,71*J],[-383,50,59,64,1,72*J],[-345,53,62,57,1,71*J],[-304,44,46,44,.8,70*J],[-293,15,18,41,.55,68*J]],F,a,{k:ls,wales:32}),s&&N.sweep([[66*J,-320,76,9],[46*J,-337,99,24],[40*J,-362,117,22],[42*J,-381,124,4]],F,a,.94,Nc),s&&(N.loft([[-321,46,51,49,.7,70*J],[-318,49,54,48,1,70*J],[-310,48,53,46,1,70*J]],S,a,{k:ls,wales:36}),N.oval(128*J,-376,47,5,17,17,S,a,c)),te.loft([[-289,61,65,-3,.55],[-233,71,73,-5,.83],[-198,71,74,-4,1],[-166,75,76,1],[-114,76,79,6],[-81,78,82,2,.88],[-17,87,92,0,.65],[38,37,46,0,.52]],t?4664642:2308185,r(16,8,6),{k:Fc,wales:68});let E=J*8,T=3155243;if(!s){$.loft([[-445,75,106,37,.6,E],[-410,89,130,37,1,E],[-357,83,112,26,1,E,O],[-238,78,82,-4,.8,0,O]],T,6,{power:.7});continue}if($.loft([[-445,.3,.4,37,.46,E],[-445,67,106,37,.46,E],[-441,87,129,37,.77,E],[-420,89,130,37,1,E],[-416,89,130,37,.77,E],[-412,89,130,37,1,E,13075795],[-408,80,122,37,.61,E]],T,a,{power:.73}),n){let L=(V,G,P)=>[E+89*Oc(ft(V),.73),G,37+130*Oc(wt(V),.73),P];for(let V=0;V<32;V++){let G=wi*V/32;fa(wt(G)+.17)>.18&&$.sweep([L(G,-440,3),L(G,-433,5),L(G,-424,4)],T,4,.76,Ti,1.65,gn(ft(G),0,wt(G))),$.sweep([L(G,-413,1.35),L(G+.115,-413,1.35)],16765850,4,.85)}}if($.loft([[-413,83,123,37,.71,E],[-393,87,128,37,1,E],[-365,84,122,33,1,E],[-345,82,105,20,1,E],[-324,79,84,0],[-265,79,84,-4,.9],[-253,74,79,-4,.53]],t?O:9851433,a,{power:.83,r:.58}),$.loft([[-275,77,83,-5,.71],[-267,85,89,-4],[-238,84,89,-5],[-230,73,78,-5,.71],[-233,60,63,-5,.32],[-243,1,1,-5,.17]],t?Q:13871739,a,{k:ls,wales:42}),s){for(let L=0;L<3;L++){let V=-282-L*23,G=[80,85,109][L];if($.sweep([[-44,V,G-10,3],[3,V-6,G+7,4],[47,V+1,G-7,3]],x,l),n)for(let P of[1,-1])$.oval(46*P,V,G-10,6,6,4,U,8,4,.41,Gs)}$.sweep([[-18,-295,-86,5],[-15,-248,-98,6],[0,-228,-95,6],[15,-248,-98,6],[18,-295,-86,5]],O,l)}}return v(),{body:u,head:f,arms:h,legs:d,boots:p,eyes:_,scarf:m,waist:Me}}var Ws=i=>Number.isInteger(i)&&i>=0&&i<=1352,Bh=i=>Number.isInteger(i)&&i>=1e4&&i<=99999,om=["\uC548\uB155\uD558\uC138\uC694!","\uC0C8\uD574 \uBCF5 \uB9CE\uC774 \uBC1B\uC73C\uC138\uC694!","\uACE0\uB9C8\uC6CC\uC694! \uC0C8\uD574 \uBCF5 \uB9CE\uC774 \uBC1B\uC73C\uC138\uC694!"],Jn=i=>Math.atan2(Math.sin(i),Math.cos(i)),Wr=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z);function zh(i=new Set){let e=crypto.getRandomValues(new Uint32Array(1))[0]%9e4;for(let t=0;t<9e4;t++){let n=1e4+(e+t)%9e4;if(!i.has(n))return n}throw Error("No free number")}var n_=["\uC8FC\uD64D","\uB2E4\uD64D","\uCABD\uBE5B","\uCCAD\uB85D","\uC5F0\uBD84\uD64D","\uC625\uC0C9","\uC790\uC8FC","\uBBF8\uC0C9"],kh=["#b40f29","#dc3928","#183971","#00625c","#e38095","#57aaa0","#732054","#ebcf98"],Vh=["#ffcf69","#fff7d7","#fa9286","#9ce7d0","#ee4c32","#58b5f5","#872047","#302355"],Gh="\u798F \uC5FD\uC804 \uD559 \uAC70\uBD81\uC774 \uBAA8\uB780 \uB9E4\uD654 \uC5F0\uAF43 \uB098\uBE44 \uAE4C\uCE58 \uC18C\uB098\uBB34 \uD574 \uB2EC \uAD6C\uB984 \uC0B0 \uBB3C\uACB0 \uC11D\uB958 \uC5EC\uC758\uC8FC \uB178\uB9AC\uAC1C \uC625 \uAE08\uC885 \uC591".split(" "),aS="\uB5A1\uAD6D \uC57D\uACFC \uD55C\uACFC \uADE4 \uACF6\uAC10 \uCC3B\uC794 \uB2EC\uD56D\uC544\uB9AC \uC5F0 \uC737\uB180\uC774 \uD33D\uC774 \uC81C\uAE30 \uBCF5\uC870\uB9AC \uC7A5\uB3C5\uB300 \uB9E4\uD654\uBCD1 \uC5F0\uB4F1 \uBCF5\uC8FC\uBA38\uB2C8 \uC5FD\uC804\uD568 \uC5FD\uC804".split(" "),i_=()=>({silk:0,sky:0,lights:0,marks:[],paths:[],items:[]}),am=()=>({...i_(),lights:6,marks:[[0,128,95,0,7,0],[12,91,84,0,4,0],[12,165,85,0,4,0],[5,104,116,1,2,0],[5,152,116,1,2,0],[20,0,95,0,8,0]],items:[[13,31,89,0,4,1],[5,214,151,0,4,0],[1,203,184,0,3,0],[17,55,185,0,3,0]]}),lS=[{name:"\uC124\uC911\uB9E4",id:5,silk:0,sky:1,lights:6,marks:am().marks,items:am().items},{name:"\uCCAD\uC6B4\uD559",id:2,silk:2,sky:0,lights:4,marks:[[2,128,98,1,7,0],[12,93,103,0,3,0],[12,164,80,0,4,0],[10,151,121,0,2,0],[14,126,62,3,4,0],[20,0,95,0,7,0]],items:[[6,39,113,0,4,1],[5,199,158,0,3,0],[2,54,185,0,3,0],[14,219,91,0,3,0]]},{name:"\uC0C8\uBCBD\uBE5B",id:10,silk:3,sky:2,lights:5,marks:[[10,128,112,0,6,0],[13,128,79,1,6,0],[12,91,89,3,4,0],[12,165,105,0,4,0],[20,0,95,0,7,0]],items:[[14,36,110,0,4,0],[7,215,99,0,4,2],[3,57,173,0,4,0],[1,199,170,0,3,0]]}],s_="M-18 -21C-31 -46 -57 -21 -45 -2C-39 8 -23 3 -27 -10C-29 -17 -39 -15 -36 -8M18 -21C31 -46 57 -21 45 -2C39 8 23 3 27 -10C29 -17 39 -15 36 -8M-19 -7Q-20 11 -13 21Q0 40 13 21Q20 11 19 -7M-18 0Q-39 1 -38 15Q-25 17 -17 10M18 0Q39 1 38 15Q25 17 17 10M-16 -7C-28 -8 -26 -23 -17 -23C-17 -32 -5 -36 0 -30C6 -36 17 -32 17 -23C26 -23 28 -8 16 -7Q8 0 0 -6Q-8 0 -16 -7ZM-13 4L-9 6M13 4L9 6M-4 17L0 20L4 17M0 20V24",da=Math.PI*2;function r_(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function Xr(i,e,t,n,s){i.beginPath(),i.arc(e,t,n,0,da),s?(i.fillStyle=s,i.fill()):i.stroke()}var lm=["M-31 -35L-22 -26M-41 -18H-17Q-21 -6 -43 13M-30 -2V37M-29 -4L-17 9M-9 -34H39M-4 -23H33V-9H-4ZM-8 2H38V34H-8ZM15 3V34M-6 18H37","M-13 -13H13V13H-13ZM0 -42A42 42 0 1 0 .01 -42M0 -34A34 34 0 1 0 .01 -34","M-40 6Q-17 12 0 -11Q27 -38 41 -22L26 -21Q9 -28 13 -3Q8 29 -40 6ZM-4 -3Q-16 -39 -43 -36Q-18 -21 -23 6M-4 -1Q10 -40 22 -40M-13 16L-26 38M-4 15L-17 40","M-31 8Q-28 -32 3 -24Q22 -22 27 6Q-9 23 -31 8ZM-2 -23V13M-28 -3H24M25 0Q42 -19 43 -4Q43 6 27 8M-18 12L-27 24M15 11L24 25",null,null,"M0 20Q-24 0 0 -36Q24 0 0 20ZM0 20Q-28 18 -32 -19Q-14 -15 -10 0M0 20Q28 18 32 -19Q14 -15 10 0M-40 3Q-30 39 0 26Q30 39 40 3","M0 21V-17L-9 -30M0 -17L9 -30M0 0C-58 -79 -56 10 -14 5C-46 36 -12 50 0 9C12 50 46 36 14 5C56 10 58 -79 0 0Z","M-40 37L-16 5Q-4 -37 23 -27L40 -20L23 -17Q27 11 -9 11ZM-19 20L-3 18M-13 -4Q17 -24 0 3","M0 -43L-26 -10H-14L-35 10H-18L-40 28H40L18 10H35L14 -10H26ZM0 28V42",null,"M13 -38A40 40 0 1 0 38 15A32 32 0 0 1 13 -38Z","M-43 14H12Q39 14 39 -3C39 -20 16 -21 16 -6C16 4 29 4 28 -5M17 -15C4 -43 -24 -18 -10 -9Q1 -4 1 -15M-39 4H4M-40 -5Q-32 -23 -21 -12","M-44 23L-12 -29L20 23ZM7 0L21 -19L44 23H20M-25 -7L-12 -1L-1 -8","M-45 4Q-31 -8 -20 4T5 4T30 4L43 0M-41 17Q-29 5 -17 17T7 17T32 17M-35 -8Q-21 -21 -9 -8T16 -8T40 -8","M-9 -20Q-44 -10 -26 20Q0 43 26 20Q44 -10 9 -20L15 -35L0 -29L-15 -35ZM-11 2H-8M8 2H11M-2 16H2","M33 9C32 43 -34 43 -34 8L-28 -21L-18 -8Q0 -24 -5 -40Q30 -21 33 9ZM16 9A16 16 0 1 0 16 10","M0 -42L19 -21L0 0L-19 -21ZM0 0L0 40M-7 6L-14 39M7 6L14 39","M36 0A36 36 0 1 0 36 .01M12 0A12 12 0 1 0 12 .01","M-34 17Q-20 10 -22 -10Q0 -49 22 -10Q20 10 34 17ZM0 -28V-38M-9 24Q0 38 9 24"];function Hh(i,e,t){if(i.save(),i.lineJoin=i.lineCap="round",i.strokeStyle=t,i.lineWidth=e===0?6:4,e===0){i.lineWidth=2.3,Xr(i,0,0,53),Xr(i,0,0,65),i.lineWidth=1.4,Xr(i,0,0,50);for(let n=0;n<32;n++)i.rotate(da/32),i.stroke(new Path2D("M-6 -54Q-6 -60 0 -63Q6 -60 6 -54M-3 -54Q-3 -58 0 -60Q3 -58 3 -54")),Xr(i,0,-56,1.35,t);i.scale(.8,.86),i.lineWidth=7.65,i.lineJoin="miter",i.lineCap="square"}if(e===20)i.scale(1.15,1.15),i.lineWidth=3.4,i.stroke(new Path2D(s_));else if(lm[e])i.stroke(new Path2D(lm[e]));else if(e===10){Xr(i,0,0,22,t),i.fillStyle=t;for(let n=0;n<12;n++)i.rotate(da/12),i.fillRect(-2,28,4,11)}else{let n=e===4?9:5;for(let s=0;s<n;s++)i.rotate(da/n),i.beginPath(),i.ellipse(0,24,e===4?10:14,17,0,0,da),i.stroke(),i.fillStyle=t,i.fillRect(-1,14,2,14);Xr(i,0,0,7,t)}i.restore()}function o_(i,e){let t=i.getContext("2d"),n=r_(207),s="#ffd87e";t.setTransform(2,0,0,2,320,326),t.clearRect(-160,-163,320,320);function r(c,u,f,h,d){let p=t.createRadialGradient(c,u,0,c,u,f);return p.addColorStop(0,h),p.addColorStop(1,d),p}function o(c,u,f,h){t.beginPath(),t.arc(c,u,f,0,2*Math.PI),t.fillStyle=h,t.fill()}function a(c,u,f){t.lineCap="round",t.lineWidth=f,t.strokeStyle=u,t.stroke(c)}t.save(),t.scale(1,.13),o(0,916,132,r(0,916,132,"#000e","#0000")),t.restore();let l=new Path2D("M-64 -85Q-92 -121 -81 -133Q-63 -124 -48 -138Q-31 -123 -15 -143Q0 -128 19 -142Q39 -124 58 -136Q70 -128 85 -134Q96 -125 65 -85C113 -45 146 43 91 99Q71 126 0 121Q-85 127 -105 78Q-139 0 -64 -85Z");t.save(),t.clip(l),t.fillStyle=kh[e.silk],t.fillRect(-160,-160,320,320),t.fillStyle=r(-37,-32,164,"#fff5dd49","#1b000ac9"),t.fillRect(-160,-160,320,320);for(let c=-7;c<=7;c++){let u=c*10,f=t.createLinearGradient(u,-112,u+12,-110);f.addColorStop(0,"#25031399"),f.addColorStop(.55,"#ffeacf47"),f.addColorStop(1,"#45091677"),t.fillStyle=f,t.beginPath(),t.moveTo(u*1.3,-148),t.quadraticCurveTo(u*.7,-88,u*1.8,12-60*n()),t.quadraticCurveTo(u+9,-95,u*1.3+18,-148),t.fill()}for(let c=-165;c<165;c+=1.5)t.fillStyle=c%3?"#fff4d31c":"#29041916",t.fillRect(-150,c,300,.6);for(let[c,u,f,h,d,p]of e.marks){if(Math.abs(u-128)>54)continue;t.save(),t.translate((u-128)*2.12,19-(f-95)*1.6),t.rotate(p*Math.PI/8);let _=2**((d-4)/4)*.85;t.scale(_,_),t.shadowColor="#320512",t.shadowOffsetY=3,t.shadowBlur=4,Hh(t,c,Vh[h]),t.restore()}t.restore(),a(l,"#ffc68197",1.3);for(let c of[-1,1]){t.save(),t.scale(c,1);let u=new Path2D("M0 -78Q62 -74 93 -95C142 -128 160 -39 104 -71Q69 -96 0 -78");a(u,"#4b140c",8),a(u,"#bc711c",6),a(u,s,3),t.setLineDash([1,3]),a(u,"#fff9ce",3),t.restore()}o(0,-77,15,"#732e12"),o(0,-78,14,s),o(0,-78,11,r(-4,-84,18,"#fffde8","#075147"))}var a_=["\uAE08\uC0C9","\uBBF8\uC0C9","\uC0B0\uD638\uC0C9","\uBBFC\uD2B8","\uB2E4\uD64D","\uD558\uB298\uC0C9","\uC790\uC8FC","\uB0A8\uC0C9"];function Bc(i){return!Number.isInteger(i)||i<1||i>1352?null:i>=1345?{silk:i-1345,mark:21,tint:0}:{silk:Math.floor((i-1)/168),mark:Math.floor((i-1)/8)%21,tint:(i-1)%8}}function cm(i){if(typeof i!="string"||i.length!==8||!/^#h1\.[0-7](?:[0-9a-k][0-7]|l0)z$/.test(i))return 0;let e=Number(i[4]);return i[5]==="l"?1345+e:1+(e*21+parseInt(i[5],36))*8+Number(i[6])}function um(i,e){let{silk:t,mark:n,tint:s}=Bc(e);return i.width=i.height=640,o_(i,{silk:t,marks:n===21?[]:[[n,128,95,s,7,0]]}),n_[t]+" \uBE44\uB2E8 \xB7 "+(n===21?"\uC790\uC218 \uC5C6\uC74C":Gh[n]+" \uC790\uC218 \uD558\uB098 \xB7 "+a_[s]+" \uC2E4")}var{sin:cs,cos:us,PI:l_,floor:Wh}=Math,hm=2*l_,c_=kh.map(i=>new Fe(i)),u_=Vh.map(i=>new Fe(i)),Ai=new Fe(16761422),fm=new Fe(3129260),h_=new Fe(14492731),f_=new Fe,kc=new WeakMap;function d_(){if(typeof document>"u"||typeof Path2D>"u")return null;let i=document.createElement("canvas"),e=128;i.width=7*e,i.height=3*e;let t=i.getContext("2d");if(!t)return null;for(let s=0;s<Gh.length;s++){let r=e/(s===0?164:s===20?144:116);t.setTransform(r,0,0,r,(s%7+.5)*e,(Wh(s/7)+.5)*e),Hh(t,s,"#fff")}let n=new ri(i);return n.flipY=!1,n}function p_(){let i=new Rt({vertexColors:!0});return i.name="PouchSatin",i.onBeforeCompile=e=>{e.vertexShader=`attribute vec4 floss; flat varying vec4 embroidery;
`+e.vertexShader.replace("#include <color_vertex>",`
    vColor=vec4(color.rgb*(color.a<=0.?instanceColor:vec3(1.)),color.a);
    embroidery=floss;`),e.fragmentShader=`flat varying vec4 embroidery;
`+e.fragmentShader.replace("#include <map_fragment>",`
    diffuseColor.rgb=vColor.rgb;
    float raised=0.;
    #ifdef USE_MAP
      vec2 grid=vec2(7.,3.),p=vMapUv;
      vec2 dx=clamp(dFdx(p),-.10,.10)/grid,dy=clamp(dFdy(p),-.10,.10)/grid;
      if(embroidery.w<21. && abs(vColor.a)<.001 && max(abs(p.x),abs(p.y))<.46){
        vec2 cell=vec2(mod(embroidery.w,7.),floor(embroidery.w/7.));
        vec2 st=(cell+.5+p)/grid,d=vec2(.014,.022)/grid;
        float a=textureGrad(map,st,dx,dy).a;
        float under=textureGrad(map,st-d,dx,dy).a;
        float edge=textureGrad(map,st+d,dx,dy).a;
        // Broad satin stitches keep their weight down to the middle cut.
        raised=smoothstep(.018,.56,a);
        vec3 yarn=embroidery.rgb*(1.12+.19*(edge-under))+.048*max(0.,edge-under);
        diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.58*under),yarn,raised);
      }
    #endif`).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(vColor.a>0. ? .345 : .49,.32,raised);").replace("#include <metalnessmap_fragment>","float metalnessFactor=max(0.,vColor.a)+.18*raised;").replace("#include <opaque_fragment>",`
    float rim=1.-saturate(dot(normal,geometryViewDir));
    outgoingLight+=diffuseColor.rgb*(.08+.12*raised+.16*rim*rim);
    #include <opaque_fragment>`)},i}function m_(i){let e=[],t=[],n=[],s=[],r=i===2;function o(h,d,p,_,m,g){e.push((22-h)*.001,(d-178)*.001,(-46-p)*.001),t.push(_.r*m,_.g*m,_.b*m,g),n.push(h/92,(45-d)/92)}function a(h,d,p){for(let _=0;_<h;_++){let m=e.length/3;for(let g=0;g<d;g++)if(p(_,hm*g/d),_){let v=m+g,M=m+(g+1)%d;s.push(v-d,M-d,v,v,M-d,M)}}}let l=[[0,.1,.1,.47,0],[1,25,13,.65,1],[5,39,20,.85,1.2],[10,47,24,.95,1],[12,49,25,1,.9,Ai],[14,50,25,1,.8],[24,55,29,1,.45],[39,56,30,1,.25],[55,54,29,1,.55],[68,49,27,1,1.3],[78,42,24,.97,2.4],[87,32,19,.88,3.1],[93,24,14,.59,1],[94,26,17,.89,0,Ai],[98,26,17,1,0,Ai],[100,24,14,.6,1],[110,30,18,.91,3],[120,36,21,1,4.1],[124,38,22,1,4.5,Ai],[125,35,19,.9,4.4,Ai],[118,31,16,.47,3],[101,18,9,.2,1],[99,.1,.1,.16,0]],c=r?l:(i?[0,2,6,8,10,12,13,14,15,18,22]:[0,2,7,10,13,18,22]).map(h=>l[h]);a(c.length,r?56:i?12:8,(h,d)=>{let[p,_,m,g,v,M]=c[h],y=us(d),w=14*d+.83*cs(4*d+.55)+.55*cs(7*d+p*.024)+.018*(p-92)*cs(5*d),S=r?us(w)-.25*us(2*w):0,x=v*S,b=r?Math.max(0,(p-100)/25)*(3.7*cs(5*d+.4)+1.6*us(3*d)+S):0;o((_+x)*cs(d),p+b,(m+x)*y,M||f_,g*(1+.067*x),M?.48:y>0?0:-1)});function u(h,d=Ai,p=.44,_=5){let m=h.map(([y,w,S])=>new H(y,w,S)),g=new H(1,0,0),v=new H,M=new H;a(h.length,_,(y,w)=>{w||(M.subVectors(m[Math.min(y+1,h.length-1)],m[Math.max(0,y-1)]).normalize(),g.addScaledVector(M,-g.dot(M)),g.lengthSq()<.001&&g.set(0,1,0).addScaledVector(M,-M.y),g.normalize(),v.crossVectors(g,M));let S=m[y],x=h[y][3],b=x*cs(w),I=x*us(w);o(S.x+b*g.x+I*v.x,S.y+b*g.y+I*v.y,S.z+b*g.z+I*v.z,d,.92+.08*us(2*w),p)})}for(let h of[-1,1])u([[28,178,-56,3],[22,170,-42,3],[10+h*15,143,-26,2.3],[h*24,97,0,2.7]],Ai,.4,r?5:3);if(r){for(let p of[-1,1])u([[0,95,18,3],[p*23,97,16,2.5],[p*42,106,11,2.7],[p*52,105,10,2.6],[p*56,98,11,2.5],[p*51,92,13,2.6],[p*43,92,14,2.5],[p*25,99,16,2.4],[0,96,20,3]]);u([[0,87,20,1],[0,90,20,7],[0,96,20,9],[0,102,20,7],[0,105,20,1]],Ai,.55,10),u([[0,89,24,1],[0,92,24,5],[0,96,24,6.7],[0,100,24,5],[0,103,24,1]],fm,.09,10),u([[-43,94,13,2.5],[-53,87,12,2.1],[-60,69,10,2],[-62,54,9,2.3]]),u([[-62,43,9,2],[-62,50,9,6],[-62,57,9,1]],fm,.1,8),u([[-62,38,9,5],[-62,43,9,5.7],[-62,46,9,3]],Ai,.48,8);let h=20270101,d=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;for(let p=0;p<14;p++){let _=hm*p/14,m=us(_),g=cs(_);u([[-62+3*m,39,9+3*g,1.7],[-62+5*m,25,9+5*g,1.95],[-65+8*m,1+6*d(),11+6*g,1.2]],p%4?h_:Ai,.09,3)}}let f=new ut;return f.setAttribute("position",new Ve(e,3)),f.setAttribute("color",new Ve(t,4)),f.setAttribute("uv",new Ve(n,2)),f.setAttribute("floss",new Fi(new Float32Array(96),4).setUsage(ai)),f.setIndex(s),f.computeVertexNormals(),f.computeBoundingSphere(),f}function g_(i){let e=new Set,t=[],n=p_(),s=i.onBeforeRender,r=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),o=new Qe,a=new Hn,l=new Gt(new H,.114),c=0;function u(h){let d=new Ht(m_(h),n,24);return d.name="\uBCF5\uC8FC\uBA38\uB2C8 \xB7 "+h,d.receiveShadow=!0,d.frustumCulled=!1,d.instanceMatrix.setUsage(ai),d.instanceColor=new Fi(new Float32Array(72),3).setUsage(ai),d.count=0,i.add(d),d}function f(h,d,p,_){var M;s.call(this,h,d,p,_);let m=h.domElement.height,g=.065*m*p.projectionMatrix.elements[5],v=p.position;a.setFromProjectionMatrix(o.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse));for(let y of t)y&&(y.count=0);for(let y of e){let{root:w,waist:S,own:x,nav:b}=y;if(!w.visible||!w.layers.test(p.layers)){y.lod=-1;continue}if(l.center.set(.03,-.088,-.033).applyMatrix4(S.matrixWorld),!a.intersectsSphere(l)){y.lod=-1;continue}let I=-l.center.applyMatrix4(p.matrixWorldInverse).z;if(I<.5){y.lod=-1;continue}let R=g/I,F=(j,se)=>R>=j*(y.lod>=se?.85:1);if(y.lod=x||y.level===2&&F(32,2)?2:F(10,1)?1:F(4,0)?0:-1,y.lod<0||!x&&b&&y.level&&(y.time>=y.check&&(y.clear=b.sight(v.x,v.z,w.position.x-v.x,w.position.z-v.z)===1,y.check=y.time+.22),!y.clear))continue;let O=t[M=y.lod]??(t[M]=u(y.lod));if(O.count>=24)continue;let U=O.count++,k=y.thread;O.setMatrixAt(U,S.matrixWorld),O.setColorAt(U,y.silk),O.geometry.attributes.floss.setXYZW(U,k.r,k.g,k.b,y.lod?y.mark:21)}for(let y of t)y&&(y.visible=y.count>0,y.visible&&(y.instanceMatrix.needsUpdate=y.instanceColor.needsUpdate=y.geometry.attributes.floss.needsUpdate=!0))}return i.onBeforeRender=f,{items:e,motion:r,stamp(h){c+=h,h>0&&c===1&&(n.map=d_(),n.needsUpdate=!0),c||(n.map?.dispose(),n.map=null,n.needsUpdate=!0)},release(h){if(e.delete(h)&&(h.mark!==21&&this.stamp(-1),!e.size)){i.onBeforeRender===f&&(i.onBeforeRender=s);for(let d of t)d&&(i.remove(d),d.dispose(),d.geometry.dispose());n.dispose(),kc.delete(i)}}}}function dm(i,e,t,n){kc.has(i)||kc.set(i,g_(i));let s=kc.get(i),r=t.rotation,o=0,a=0,l={root:e,waist:t,own:e===n?.root,nav:n?.nav,mark:21,level:0,lod:0,time:0,check:0,set(c){let u=c-1,f=c>=1345,h=f?21:Wh(u/8)%21;h===21!=(l.mark===21)&&s.stamp(f?-1:1),l.id=c,l.silk=c_[f?c-1345:Wh(u/168)],l.thread=u_[f?0:u%8],l.mark=h},update(c,u,f,h,d,p){let _=d<=0||d>.15||p-l.time>.25||h>=.85;if(l.time=p,l.level=c,_&&(l.check=0),_||!c||!l.own&&l.lod<1||s.motion?.matches){o=a=0,r.set(0,0,0);return}let m=.087*f*us(u-.6),g=.14*f*cs(u-.32),v=Math.ceil(d*60),M=d/v,y=r.x,w=r.z;for(let S=0;S<v;S++)o+=(225*(m-y)-25.5*o)*M,a+=(225*(g-w)-25.5*a)*M,y+=o*M,w+=a*M;r.set(y,0,w)},release(){r.set(0,0,0),s.release(l)}};return s.items.add(l),l}var{PI:Kn,sin:cn,cos:xn,abs:x_,atan:pm,tan:mm,hypot:Gc,exp:ma}=Math,{clamp:pa,smoothstep:Gi}=bt,Xh=new Map,Vc=new WeakMap;function xm(i,e){let t=i*3+e;return Xh.has(t)||Xh.set(t,rm(i,e).body),Xh.get(t)}function v_(i,e){let t=xm(i,e).clone(),n=a=>t.getObjectByName(a),s=a=>[n(a+"L"),n(a+"R")],r=n("winter suit"),o=r.skeleton;return r.skeleton=new Ni(o.bones.map(a=>n(a.name)),o.boneInverses),t.updateMatrixWorld(!0),{body:t,head:n("head"),eyes:s("eye"),arms:s("arm"),legs:s("leg"),boots:s("boot"),scarf:n("scarf"),waist:n("waist"),suit:r}}var y_=new H(0,-1,0),qh=new H,vm=4.7;function __(i,e,t,n,s=-1,r=0,o=0){let a=s<0?0:Gi(r,0,.31)*(1-Gi(r,1.55,2.02)),l=a*(s===0||s===2),c=a*(s===1||s===2)*(.5-.5*xn(Kn*Math.min(2,r*1.21))),u=cn(t)*(.55+.22*n)*n,f=cn(e*2.74),h=c*.38+n*.065,d=-xn(t-.17)*n,p=(1-n)*cn(1.8*e),_=-.027*d+.007*p;i.body.position.set(.013*d+.007*p+.445*cn(_),.445*(1-xn(h)*xn(_))+n*(.016*xn(2*t)-.012)+.002*f,-.445*cn(h)),i.body.rotation.set(h,0,_,"ZXY"),i.head.rotation.set(-.02+.025*f+c*.47+.032*l,o+.067*cn(1.14*e),.033*xn(1.61*e)-.09*l),i.scarf.rotation.set(-.09-.1*n-.045*cn(5.3*e),.04*cn(3.7*e),.052*cn(4.1*e));let m=Gi(n,0,.83)*2*Kn/vm,g=Math.max(.07,Math.min(1,x_((e+1.3)%3.9-1.95)*10));for(let v=0;v<2;v++){let M=1-2*v,y=v?l:0;i.eyes[v].scale.y=g;let w=(t/(2*Kn)+.68+.5*v)%1,S=Gi(w,.36,1),x=cn(Kn*pa((w-.36)/.64,0,1)),b=(.18+S-w)*m,I=n*(.39*ma(-((w-.4)**2)/.024)-.19*xn(Kn*w)**12),R=cn(I),F=xn(I),O=.084*x**4*n,U=Math.max(.143*R,-.069*R,.166*R-.004*F,-.092*R-.004*F,.17*R-.005*F,-.096*R-.005*F),k=i.boots[v],j=i.legs[v];k.quaternion.copy(i.body.quaternion).invert(),k.position.set(M*.101,U+O,b-.044*R).sub(i.body.position).applyQuaternion(k.quaternion),k.rotateX(I),qh.set(0,.174,0).applyQuaternion(k.quaternion).add(k.position).sub(j.position),j.scale.y=qh.length()/.271,j.quaternion.setFromUnitVectors(y_,qh.normalize()),i.arms[v].rotation.set((M*.82*u-.035)*(1-y)-.42*y-c*.28,.09*M,M*(.075+.022*f+y*(2.06+.36*cn(r*13))))}}var M_=sa.slice(1).map((i,e)=>[...sa[e],...i]);function b_(i,e){if(i>104&&(ra.some(t=>Cc(i,e,t)<1.98)||oa.some(([t,n,s])=>Gc(t-i,n-e)<s)))return .039;for(let t of M_)if(Cc(i,e,t)<3.65)return .031;return-.009}var ga=new Ln(1,1).rotateX(-Kn/2);function S_(){let i=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let s=Gc((n-31.5)/32,(t-31.5)/32);i.set([18,11,25,Math.round(205*(1-Gi(s,.16,.98))**1.4)],4*(64*t+n))}let e=new Ot(i,64,64);return e.magFilter=ht,e.needsUpdate=!0,e}var w_=S_(),Yh=new bn({map:w_,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3}),gm=Yh.clone(),ym=Yh.clone();ym.vertexColors=!0;function T_(){let i=new ut,e=new At(new Float32Array(36),3),t=new At(new Float32Array(48).fill(1),4);i.setAttribute("position",e.setUsage(ai)),i.setAttribute("color",t.setUsage(ai)),i.setAttribute("uv",new Ve([...ga.attributes.uv.array,...ga.attributes.uv.array,...ga.attributes.uv.array],2)),i.setIndex([0,2,1,2,3,1,4,6,5,6,7,5,8,10,9,10,11,9]),i.boundingSphere=new Gt(new H,.87);function n(o,a,l,c,u,f){for(let h=0;h<4;h++)e.setXYZ(o+h,a+(h%2-.5)*c,.012,l+(h<2?-.5:.5)*u),t.setW(o+h,f)}n(0,0,0,1.04,.78,.58);let s=new yt(i,ym),r=new H;return{mesh:s,update(o){for(let a=0;a<2;a++){r.copy(o.boots[a].position).applyQuaternion(o.body.quaternion).add(o.body.position);let l=Gi(r.y,.01,.122);n(4+4*a,r.x,r.z+.037,.35+.08*l,.47+.1*l,.87-.72*l)}e.needsUpdate=t.needsUpdate=!0}}}function Zh(i,e,t){let n=new _n,s=T_(),r=s.mesh,o=new yt(ga,gm),a=v_(e,t),l=new yt(ga,Yh);l.scale.set(1.04,1,.78),l.position.y=.026,n.name="Winter walker",i.add(n,o),n.add(t?r:l,a.body);let c=t,u=0,f=0,h=-1,d=0,p,_=!1;function m(v){if(!(_||!Ws(v)||v===(p?.id??0))){if(!v){p.release(),p=void 0;return}p??(p=dm(i,n,a.waist,Vc.get(i))),p.set(v)}}function g(v){c!==v&&(a.suit.geometry=xm(e,v).getObjectByName("winter suit").geometry,(c===0||v===0)&&(n.remove(c?r:l),n.add(v?r:l)),c=v)}return{root:n,style:e,detail:g,wear:m,get worn(){return p?.id??0},say(v,M){h=v,d=M},get action(){return h},get level(){return c},hide(){n.visible=o.visible=!1},remove(){_||(m(0),_=!0,Vc.get(i)?.root===n&&Vc.delete(i),i.remove(n,o),r.geometry.dispose(),a.suit.skeleton.dispose())},draw(v,M,y,w,S,x,b,I=0,R=0){let F=w>0&&x<1?x/w:0;if(f+=(Math.min(1,F*.29)-f)*(1-ma(-w*14)),u+=Math.min(.85,x)*vm,S-d>2.02&&(h=-1),n.visible=!0,n.position.set(v,b_(v,M),M),n.rotation.y=Kn/2-y,__(a,S+I,u,f,h,S-d,R),p?.update(c,u,f,x,w,S),c>0&&s.update(a),o.visible=b.y>.003,o.visible){let O=1.15/Math.max(.25,b.y),U=-b.x*O,k=-b.z*O;o.rotation.y=Math.atan2(U,k),o.position.set(v+U*.5,n.position.y+.023,M+k*.5),o.scale.set(.96,1,Gc(U,k)*1.52+.6),gm.opacity=.61*Gi(b.y,.003,.19)}}}}function _m(i,e,t){let n=Array.from(document.querySelectorAll("[data-style]")),s=n.map((M,y)=>{let w=Zh(i,y,2);return M.onpointerenter=M.onfocus=()=>{w.focus=!0},M.onpointerleave=M.onblur=()=>{w.focus=!1},w.turn=0,w}),r=e.p,o,a=r.yaw,l=!0,c=0,u=r.x,f=r.z,h=!0,d=document.querySelector("#view");function p(M){l=M,h=!0,l||(c=0,o?.hide()),d.querySelector("span").textContent=l?"\uD48D\uACBD":"3\uC778\uCE6D",d.setAttribute("aria-label",l?"\uD48D\uACBD \uBCF4\uAE30":"3\uC778\uCE6D\uC73C\uB85C \uB3CC\uC544\uAC00\uAE30")}d.onclick=()=>{o&&p(!l)};function _({heading:M,third:y}){u=r.x,f=r.z,a=Jn(Number.isFinite(M)?M:r.yaw),p(y!==!1)}function m(M){if(!o){o=s[M],s[1-M].remove(),s.length=0,Vc.set(i,{root:o.root,nav:e.nav});for(let y of n)y.onpointerenter=y.onfocus=y.onpointerleave=y.onblur=null;e.enable(),document.body.classList.add("inside"),document.querySelector("#pick").hidden=!0}}function g(M,y,w,S){let x=M.aspect,b=Gi(1.2-x,0,.73),I=2*mm(M.fov*Kn/360),R=3.82+b*1.32,F=.773-b*.065,O=1.85,U=Math.min(.155,x*.222),k=pm((F-.5)*I)-pm(O/R),j=U*I*(R*xn(k)-O*cn(k)),se=t.yaw,X=xn(se),ie=cn(se),Q=77.82,ne=t.z;M.position.set(Q-R*X,O,ne-R*ie),M.rotation.set(k,-Kn/2-se,0,"YXZ");for(let le=0;le<2;le++){let fe=s[le],Te=2*le-1;fe.turn+=(+!!fe.focus-fe.turn)*(1-ma(-12*w)),fe.draw(Q-Te*j*ie,ne+Te*j*X,se+Kn+Te*(.17+.06*xn(S*1.8+le)+fe.turn*.2),w,S,0,y,1.3*le,Te*.06),n[le].style.left=`${50+Te*U/x*100}%`,n[le].style.top=`${100*F}%`}}function v(M,y,w,S){if(!o){g(M,y,w,S);return}let x=r.x-u,b=r.z-f,I=Gc(x,b);u=r.x,f=r.z,I>6e-4&&I<.85&&(a+=Jn(Math.atan2(b,x)-a)*(1-ma(-w*16)));let R=pa(r.pitch-.185,-1.05,.23),F=xn(r.yaw),O=cn(r.yaw),U=M.aspect*mm(M.fov*Kn/360),k=pa(1.55/U,4.43,6.3)*e.zoom,j=xn(R)*k,se=l?k*e.nav.sight(r.x,r.z,-j*F,-j*O):0;c=h?se:Math.min(se,c+(se-c)*(1-ma(-w*12))),h=!1;let X=Gi(c,1.08,2.68),ie=c*X,Q=l?R*X+r.pitch*(1-X):r.pitch,ne=1.62+X*(pa(.345*ie,.91,1.59)-1.62);M.position.set(r.x-ie*F*xn(Q),Math.max(.39,ne-ie*cn(Q)),r.z-ie*O*xn(Q)),M.rotation.set(Q,-Kn/2-r.yaw,0,"YXZ"),ie>1.42?o.draw(r.x,r.z,a,w,S,I,y,0,pa(Jn(a-r.yaw),-.47,.47)*.72):o.hide()}return{enter:m,follow:v,toggle:d,restore:_,get home(){return o},get heading(){return Jn(a)},get third(){return l},get reach(){return c},get active(){return!!o}}}var Mm="/v3/coast";function bm(i,e,t,n,s){let r=Math.hypot(t-i.x,n-i.z),o=e-i.at,a=Math.abs(Math.atan2(Math.sin(s-i.yaw),Math.cos(s-i.yaw)));if(Math.hypot(t-i.px,n-i.pz)>7e-4&&(i.changed=e),i.px=t,i.pz=n,r<=.004&&a<=.016)return!1;let c=r>.004&&e-i.changed>=85,u=a>1.1&&r>.24;return r>=2.84||o>=800||o>=245&&(c||u)}function C_(){return location.protocol==="file:"||new URLSearchParams(location.search).has("solo")?null:["127.0.0.1","localhost"].includes(location.hostname)?"ws://127.0.0.1:8787":location.origin==="https://arthong1.github.io"?"wss://new-year-village-2-square.banjjak-skdl3965.workers.dev":null}var Yr=()=>document.body.classList.contains("crafting"),Em=()=>Yr()||document.body.classList.contains("choosing"),li=()=>performance.now(),va=i=>Number.isFinite(i)&&Math.abs(i)<=3.142,Zr=i=>document.getElementById(i),qr=new H;function Cm(i){let e=document.createElement("div"),t=document.createElement("b"),n=document.createElement("span");e.append(n,t),e.hidden=!0,i?t.textContent=i:e.className="self",Zr("labels").append(e);let s=0,r=0,o=0;return{box:e,bubble:n,show(a,l){n.textContent=om[a],s=l+4200,r=0},draw(a,l,c,u,f){if(c>=s&&n.textContent&&(n.textContent="",r=0),!u||!i&&c>=s){e.hidden=!0;return}if(qr.set(l.x,1.62,l.z).project(a),Math.abs(qr.z)>=1||Math.abs(qr.x)>1||Math.abs(qr.y)>1){e.hidden=!0;return}r||(e.hidden=!1,r=e.offsetWidth*.5+5,o=e.offsetHeight+5);let h=bt.clamp((1+qr.x)*innerWidth*.5,r,innerWidth-r),d=(1-qr.y)*innerHeight*.5,p=d;for(let v of f)Math.abs(h-v.x)<r+v.half&&p>v.top&&p-o<v.bottom&&(p=v.top);let _=c<s?112:12;if(e.hidden=d-p>_||p-o<5||p>innerHeight-20,e.hidden)return;let m=p-o,g=f.length;for(;g&&f[g-1].top<m;)g--;f.splice(g,0,{x:h,half:r,top:m,bottom:p}),e.style.transform=`translate(${h.toFixed(1)}px,${p.toFixed(1)}px) translate(-50%,-100%)`}}}function Rm(i,e,t,n){let s=e.p,r=new Map,o=Zr("online"),a=Zr("name"),l=Cm(),c=Zr("reply"),u=Zr("wave"),f=Zr("bow"),h=C_(),d=(P,z)=>Number.isFinite(P)&&Number.isFinite(z)&&e.nav.valid(P,z),p=1,_,m,g,v=!1,M,y,w,S=0,x=900,b,I,R=0,F=0,O=0,U=12,k=0,j=0,se=!1,X=!1,ie=!1,Q=1/0,ne=0,le=0,fe=null,Te=1/0,K=0,ye=0,Ee=1/0,me=()=>Math.max(2e3,Math.min(8e3,O)),_e=1/0,Ae,Pe=()=>!X&&!document.hidden&&navigator.onLine,Ne=()=>v&&_?.readyState===1&&se,Ze=()=>Ne()&&Pe()&&!Yr();function Ge(){o.className=v?"live":"",o.textContent=v?r.size?`\uC8FC\uBCC0 ${r.size}\uBA85`:"\uD638\uBBF8\uACF6":!h||li()<j?"\uD63C\uC790 \uAC77\uAE30":_?"\uC5F0\uACB0 \uC911":"\uD63C\uC790 \uAC77\uAE30 \xB7 \uC7AC\uC5F0\uACB0 \uC911",a.textContent=b||"\xB7\xB7\xB7\xB7\xB7"}function Xe(P,z,W=0){P.until=W,P.worn!==z&&(P.worn=z,P.actor.wear(z))}function ot(P){let z=r.get(P);if(!z)return;I===P&&(c.hidden=!0);let W=z.until===_e;Xe(z,0),z.actor.remove(),z.badge.box.remove(),r.delete(P),W&&_&&Me(li())}function it(P){return Array.isArray(P)&&P.length===5&&Bh(P[0])&&(P[1]===0||P[1]===1)&&d(P[2],P[3])&&va(P[4])}function pt([P,z,W,Y,ae]){P===b||r.has(P)||r.size>=16||r.set(P,{id:P,style:z,x:W,z:Y,yaw:ae,to:{x:W,z:Y,yaw:ae},actor:Zh(i,z,1),badge:Cm(P),visible:!0,worn:0,until:0})}function Z(P){if(_?.readyState===1)try{return _.send(JSON.stringify(P)),!0}catch{}return xe(),!1}function xe(P=!1){p=1,O=0,U=12,k=0;let z=_;_=null,v=se=!1,g=void 0,clearTimeout(Ae),_e=Te=Ee=1/0,fe=null,ne=le=K=ye=R=0,I=void 0,c.hidden=!0,z&&(z.onopen=z.onclose=z.onerror=z.onmessage=null,z.close(1e3));for(let W of r.keys())ot(W);S=li()+x*(1+.28*Math.random()),x=Math.min(x*1.9,P?12e4:25e3),b??(b=zh()),Ge()}function Me(P){if(clearTimeout(Ae),_e=Math.min(Te,Ee,Q),P>=_e)return xe();for(let z of r.values())z.worn&&(P>=z.until?Xe(z,0):_e=Math.min(_e,z.until));_e<1/0&&(Ae=setTimeout(()=>Me(li()),Math.max(1,Math.ceil(_e-li()))))}function Le(P,z){return P?K=z+2e4:(Ee=1/0,fe>0&&(ye=1/0)),fe=P,Te=z+(P?me():2e3),Z(["w",P])?(M.ping=z,Me(z),!0):!1}function Ce(P){return ne&&fe===null&&P>=ye&&(!le||P>=K)&&Ze()?Le(ne,P):!0}function J(P){if(!Ws(P)||!Ne()||P&&!Ze())return!1;if(P===ne)return!0;let z=li();return ne=P,le||fe>0?(le=0,Le(0,z)):Ce(z)}function A(P,z){P!==fe||z>=Te||(w=z,fe=null,Te=1/0,(P||ye===1/0)&&(ye=z+1e3),P&&ne===P&&(le=P,Ee=K-2e4+45e3),Me(z),Ce(z))}function re(P,z,W,Y,ae){let ce=Math.hypot(z-P.x,W-P.z);ce>6||ce>1&&e.nav.sight(P.x,P.z,z-P.x,W-P.z)<1?(P.x=z,P.z=W,P.glide=0):P.glide=Math.min(800,Math.max(160,ae-(P.received??ae))),P.received=ae,P.to={x:z,z:W,yaw:Y}}function B(){if(!h||_||m==null||!Pe()||Yr()||li()<j)return;y=li();try{_=new WebSocket(h+Mm)}catch{xe(!0);return}let P=_,z;Ge(),P.onopen=()=>{if(P!==_)return;let{x:W,z:Y}=s,ae=t.heading;if(!Pe()||Yr()||!d(W,Y)||!va(ae))return xe();z={x:W,z:Y},Z(["hi",m,W,Y,ae])},P.onerror=()=>{P===_&&xe(!0)},P.onclose=W=>{P===_&&(W?.code===4012&&(j=li()+1e3*(Math.min(86400,Math.max(1,Number(W.reason)||60))+Math.random()*45)),xe(!0))},P.onmessage=({data:W})=>{if(P!==_)return;if(!Pe())return N();if(typeof W!="string"||W.length>4096)return xe(!0);let Y;try{Y=JSON.parse(W)}catch{return xe(!0)}if(!Array.isArray(Y))return xe(!0);let[ae,ce,D,ue]=Y,ge=li(),Se=Y.length;if(ge>=_e&&Me(ge),P===_)if(ae==="s"){if(v||!z||Se!==4||!it(ce)||ce[1]!==m||!Array.isArray(D)||D.length>16||!D.every(it)||new Set([ce[0],...D.map(ze=>ze[0])]).size!==D.length+1||!Number.isSafeInteger(ue)||ue<1)return xe(!0);v=!0,b=ce[0],g=ue,x=900,w=ge;let ve=s.x-z.x,we=s.z-z.z;s.x=ce[2],s.z=ce[3],e.nav.move(s,ve,we),M={x:ce[2],z:ce[3],px:ce[2],pz:ce[3],yaw:ce[4],changed:ge,at:ge-800,ping:ge,trail:[],sent:ge},D.forEach(pt),Ge()}else if(v){if(ae==="pace"&&Se===2&&Number.isInteger(ce)&&ce>=0&&ce<=19e3)O=ce,k=ge;else if(ae==="n"&&Se===2&&Number.isInteger(ce)&&ce>=1&&ce<=224)p=ce,Ge();else if(ae==="batch"){if(Se!==2||!Array.isArray(ce)||ce.length<2||ce.length>32||!ce.every(ve=>Array.isArray(ve)&&Bh(ve[1])&&(ve.length===5&&ve[0]==="m"&&d(ve[2],ve[3])&&va(ve[4])||ve.length===3&&ve[0]==="w"&&Ws(ve[2])))||new Set(ce.map(ve=>ve[0]+ve[1])).size!==ce.length)return xe();for(let[ve,we,ze,he,qe]of ce){let ke=r.get(we);ke&&(ve==="m"?re(ke,ze,he,qe,ge):Ne()&&Xe(ke,ze,ze?ge+45e3:0))}ge+45e3<_e&&ce.some(ve=>ve[0]==="w"&&ve[2])&&Me(ge)}else if(ae==="r"){if(Se!==3||!Array.isArray(ce)||ce.length>16||!ce.every(it)||new Set([b,...ce.map(we=>we[0])]).size!==ce.length+1||!Number.isInteger(D)||D<=ce.length||D>224)return xe();let ve=new Set(ce.map(we=>we[0]));for(let[we,ze]of r)ve.has(we)?Xe(ze,0):ot(we);for(let we of ce)pt(we),r.get(we[0]).to={x:we[2],z:we[3],yaw:we[4]};p=D,Ge()}else if(ae==="cap"&&Se===2)ce===1?se=!0:se&&xe();else if(ae==="wa"&&Ne()&&Se===2&&Ws(ce))A(ce,ge);else if(ae==="p"&&Se===1)w=ge;else if(ae==="c"&&Se===3&&d(ce,D))s.x=ce,s.z=D,M.x=ce,M.z=D,M.trail.length=0,M.sent=ge,w=ge;else if(ae==="+"&&Se===2&&it(ce))pt(ce),Ge();else if(ae==="-"&&Se===2&&r.has(ce))ot(ce),Ge();else if(r.has(ce)){let ve=r.get(ce);ae==="m"&&Se===5&&va(Y[4])&&d(D,ue)?re(ve,D,ue,Y[4],ge):ae==="g"&&Se===3&&[0,1,2].includes(D)&&!Yr()?(ve.actor.say(D,ge/1e3),ve.badge.show(D,ge),D!==2&&(I=ce,R=ge+7400,c.textContent=`${ce}\uB2D8\uAED8 \uB2F5\uC778\uC0AC`,c.hidden=!1)):Ne()&&Ws(D)&&(ae==="w"&&Se===3||ae==="ws"&&Se===4&&D>0&&Number.isInteger(ue)&&ue>=1&&ue<=45e3/1e3)&&(Xe(ve,D,D?ge+(ae==="ws"?ue*1e3:45e3):0),ve.until<_e&&Me(ge))}}else return}}function q(P,z=0){let W=li();m==null||Em()||W<F||P===2&&(c.hidden||W>=R)||(F=W+2050,t.home.say(P,W/1e3),l.show(P,W),v&&(E(W,!0),v&&Z(["g",P,z])),P===2&&(c.hidden=!0))}u.onclick=()=>q(0),f.onclick=()=>q(1),c.onclick=()=>q(2,I),addEventListener("keydown",P=>{P.repeat||P.metaKey||P.ctrlKey||P.altKey||m==null||Em()||(P.code==="KeyG"&&q(0),P.code==="KeyH"&&q(1),P.code==="KeyV"&&t.toggle.click())});function N(){_&&(Ne()&&(fe>0||le)&&J(0),_&&xe())}function te(){S=0,m!=null&&!_&&B()}addEventListener("pagehide",()=>{X=!0,N()}),addEventListener("pageshow",()=>{X=!1,te()}),addEventListener("offline",N),addEventListener("online",te),document.addEventListener("visibilitychange",()=>document.hidden?N():te());function $(P){m!=null||P!==0&&P!==1||(m=P,t.enter(P),(!h||!navigator.onLine)&&(b=zh()),Ge(),B())}function oe(P){if(m==null||!h)return;if(!Pe())return N();P>=_e&&Me(P);let z=Yr();if(z!==ie){if(ie=z,Q=z?P+3e4:1/0,z){if(v&&E(P,!0),c.hidden=!0,R=0,_&&!v)return xe();ne&&J(0)}else S=0;_&&Me(P)}if(!z){if(!_&&P>=S&&B(),_&&P-(v?w:y)>(v?33e3:9200))return xe(!0);v&&O&&!fe&&!z&&ne&&P>=K&&M.trail.length&&E(P,!0),Ce(P)}v&&P-M.ping>=(O?25e3:14e3)&&(M.ping=P,Z(["p"]))}function E(P,z){let{x:W,z:Y}=s,ae=t.heading,ce=M.trail;if(!va(ae))return;if(bm(M,P,W,Y,ae)||z&&(Wr(s,M)>.004||Math.abs(Jn(ae-M.yaw))>.016)){if(!d(W,Y))return;let ue=+W.toFixed(4),ge=+Y.toFixed(4);d(ue,ge)||(ue=W,ge=Y),ce.push(ue,ge),Object.assign(M,{at:P,x:ue,z:ge,yaw:ae})}if(ce.length){if(v&&_.bufferedAmount>8192){ce.length>=192&&xe(!0);return}if(O){if(U=Math.min(12,U+(P-k)/O),k=P,!z&&ce.length<192&&U<1&&P-M.sent<19e3)return;U=Math.max(0,U-1)}if(!O&&ce.length===2)Z(["m",ce[0],ce[1],+M.yaw.toFixed(4)]);else{let ue=O>=14e3&&U<1?2e4-O+500:500,ge=le&&le===ne&&fe===null&&P>=ye&&P>=K-ue?le:0;ge&&(K=P+2e4,fe=ge,Te=P+me(),Me(P)),M.ping=P,Z(["t",ce,+M.yaw.toFixed(4),ge])}M.sent=P,ce.length=0}}let T=new Qe,L=new Hn,V=new Gt(new H,1.08);function G(P,z,W,Y,ae=1){if(m==null||(oe(Y),ie))return;v&&E(Y,!1);let ce=Y<F;ce!==u.disabled&&(u.disabled=f.disabled=c.disabled=ce),!c.hidden&&(Y>=R||!r.has(I)||Wr(r.get(I),s)>13)&&(c.hidden=!0);let D=[],ue=P.position;l.draw(P,s,Y,t.home.root.visible,D);let ge=Math.hypot(s.x-ue.x,s.z-ue.z),Se=Math.cos(s.yaw),ve=Math.sin(s.yaw);r.size&&L.setFromProjectionMatrix(T.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse));let we=Math.max(1,Math.round((n?3:r.size>10?4:6)*ae)),ze=[...r.values()].sort((he,qe)=>Wr(he,s)-Wr(qe,s));for(let he of ze){let qe=he.to.x-he.x,ke=he.to.z-he.z,Ie=he.glide>0?Math.min(1,W*1e3/he.glide):1-Math.exp(-15*W),tt=Ie*Math.hypot(qe,ke);he.glide>0&&(he.glide-=W*1e3),he.x+=qe*Ie,he.z+=ke*Ie,he.yaw+=Ie*Jn(he.to.yaw-he.yaw);let St=Wr(he,ue),Dt=(he.x-s.x)*Se+(he.z-s.z)*ve,Wt=(he.z-s.z)*Se-(he.x-s.x)*ve,Ei=Dt<.12&&Dt>-ge&&Math.abs(Wt)<.56;V.center.set(he.x,.78,he.z);let Hi=t.third&&!Ei&&St<=(n?52:90)&&St>.63&&L.intersectsSphere(V);if(Hi){let ps=St<(he.actor.level?15:13)*ae&&we-- >0?!n&&St<(he.actor.level===2?5.75:5.1)*ae?2:1:0;he.actor.detail(ps),he.actor.draw(he.x,he.z,he.yaw,W,Y/1e3,tt,z,he.id%29)}else he.actor.hide();Hi&&St<19&&(Y-he.checked>220||!he.checked)&&(he.visible=e.nav.sight(ue.x,ue.z,he.x-ue.x,he.z-ue.z)===1,he.checked=Y),he.badge.draw(P,he,Y,Hi&&St<19&&he.visible,D)}}return{enter:$,tick:G,others:r,maintain:oe,publish:J,get own(){return b},get ready(){return v},get room(){return g},get population(){return p},get pace(){return O},get canShare(){return Ze()},get shared(){return le},get pending(){return ne!==0&&(!le||fe!==null)},get withdrawing(){return fe===0}}}function Im(i){let e=i?[1,.87,.73,.61]:[1,.91,.8,.69],t=i?34.9:20.2,n=i?25.6:17.9,s=0,r=0,o=0,a=0,l=0,c=0;function u(){r=o=a=l=c=0}function f(h){if(c>0)return c--,!1;if(o+=Math.min(h,75),a+=+(h>t),r++,r<48)return!1;let d=o/r,p=a/r;return r=o=a=0,d>t||p>.24?(l=0,s===e.length-1?!1:(s++,c=28,!0)):(l=d<n&&p<.045?l+1:0,l>=4&&s>0?(s--,l=0,c=75,!0):!1)}return{measure:f,reset:u,get scale(){return e[s]}}}var Pm={AdditiveBlending:Us,Box3:In,BoxGeometry:Wn,BufferAttribute:At,Camera:Is,CanvasTexture:ri,CatmullRomCurve3:vi,CircleGeometry:Eo,Color:Fe,CylinderGeometry:Oi,DataTexture:Ot,DataUtils:Xo,DepthTexture:oi,DirectionalLight:Ls,DoubleSide:Yt,EquirectangularReflectionMapping:Fs,Group:_n,HalfFloatType:dn,HemisphereLight:Rs,InstancedMesh:Ht,LatheGeometry:Fo,LinearFilter:ht,LinearMipmapLinearFilter:Ut,Matrix4:Qe,Mesh:yt,MeshBasicMaterial:bn,MeshPhysicalMaterial:zo,MeshStandardMaterial:Rt,NoColorSpace:Nn,NoToneMapping:Xn,Object3D:Et,OrthographicCamera:Ps,PCFShadowMap:Bi,PerspectiveCamera:Vt,Plane:Rn,PlaneGeometry:Ln,PointLight:Ho,RGBAFormat:Sn,Raycaster:Wo,RepeatWrapping:qt,RingGeometry:As,SRGBColorSpace:kt,Scene:ii,ShaderMaterial:$t,SphereGeometry:Es,SplineCurve:Ss,Sprite:So,SpriteMaterial:Sr,TorusGeometry:Cs,TubeGeometry:Bo,UnsignedByteType:jt,UnsignedIntType:Un,Vector2:Re,Vector3:H,WebGLRenderTarget:Qt,WebGLRenderer:Dr,mergeGeometries:Ec};var{sin:yn,cos:Bn,PI:Xs}=Math,On=2*Xs,{smoothstep:ds}=bt,Kh=2.6,vn=16760400,hs=16774361,jn=2109515,fs=13776195;function Lm(){let i=[],e=[],t=[],n=new Fe;function s(a,l,c,u,f=1){n.setHex(u),i.push(a,l,c),e.push(n.r*f,n.g*f,n.b*f)}function r(a,l,c){for(let u=0;u<=a;u++)for(let f=0;f<=l;f++){let h=i.length/3;c(u/a,f/l,u,f),u&&f&&t.push(h-l-2,h-1,h,h-l-2,h,h-l-1)}}function o(){let a=new ut;return a.setIndex(t),a.setAttribute("position",new Ve(i,3)),a.setAttribute("color",new Ve(e,3)),a}return{point:s,patch:r,finish:o,tri:t}}function R_({point:i,patch:e},t){let n=new H,s=new H,r=new H,o=new H;function a(u,f){let h=.136+.081*Bn(5*u);return f.set(h*yn(2*u),1.87+h*Bn(2*u),.234+.022*yn(5*u))}e(t?60:100,t?5:8,(u,f,h,d)=>{d||(a(u*On,n),a(u*On+1e-4,s).sub(n).normalize(),r.set(-s.y,s.x,0).normalize(),o.crossVectors(s,r));let p=.017*Bn(f*On),_=.017*yn(f*On);i(n.x+p*r.x+_*o.x,n.y+p*r.y+_*o.y,n.z+_*o.z,vn,.87+.13*Bn(30*u*On))});let l=6473904,c=[[2.28,.011,vn],[1.91,.011,vn],[1.9,.029,l],[1.87,.041,l],[1.84,.029,l],[1.83,.011,vn],[1.64,.011,vn],[1.62,.039,fs],[1.59,.042,fs],[1.58,.033,vn],[1.55,.033,vn],[1.54,.044,fs],[1.29,.069,fs],[1.288,.001,fs]];e(c.length-1,t?10:18,(u,f,h,d)=>{let[p,_,m]=c[h],g=.189+.044*ds(1.85-p,0,.52);i(_*Bn(f*On),p,g+_*yn(f*On),m,d%2?.7:1)})}function I_(i,e){let t=20270101,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=Lm(),r=e?7:12,o=e?5:8,a=[];for(let v=-2;v<=2;v++){let M=1.12-.054*Math.abs(v)+.028*n(),y=a.length*.57+.32*n();a.push(y),s.patch(r,o,(w,S,x,b)=>{let I=yn(On*S+.48*y+.54*w),R=x===r-1?vn:Math.abs(v)===2?9843530:2250854;s.point(.242*v+.232*(S-.5),2.274-w*M,.135+.016*I,R,(b===0||b===o?.55:1)*(.92+.22*I))})}let l=s.tri.length;R_(s,e);let c=s.finish(),u=c.attributes.position;c.computeVertexNormals(),u.setUsage(ai);let f=a.length*(r+1)*(o+1),h=u.array.slice(0,f*3),d=e?18:30,p=new Rt({side:Yt,vertexColors:!0,roughness:.53}),_=new Ht(c,p,2);for(let v=0;v<2;v++)_.setMatrixAt(v,new Qe().makeTranslation((2*v-1)*1.9,0,0));_.computeBoundingSphere(),_.boundingSphere.radius+=.04,i.add(_);let m,g=!0;return(v,M,y)=>{if(_.visible=v<(_.visible?46:40),!_.visible)return;g=v<(g?24:21),c.setDrawRange(0,g?c.index.count:l);let w=y||!g?null:Math.floor(M*d)/d;if(w===m)return;m=w;let S=0;for(let x of a)for(let b=0;b<=r;b++){let I=b/r,R=w===null?0:.031*I*I*yn(w*Xs/2+x-2*I);for(let F=0;F<=o;F++,S++)u.setZ(S,h[3*S+2]+R)}u.clearUpdateRanges(),u.addUpdateRange(0,h.length),u.needsUpdate=!0}}function P_({point:i,patch:e},t){for(let r of[-1,1])e(t?16:28,5,(o,a,l,c)=>{let u=[0,.08,.44,.69,.77,1][c],f=yn(Xs*o),h=.145+.045*f-.142*o**4,d=.052+.027*f-.21*o**3-h*u-(l%2?.014:0)*u**3,p=r*(.267*o+.032*f+.011*(1-u)),_=.043*f*yn(Xs*u)+.052*o*o,m=c===0?vn:o>.89||c>3?jn:c===3?12771307:hs;i(d,p,_,m,l%2||c<2?1:.79)});e(1,1,(r,o)=>i(-.123-.172*r,-.015-.043*r+.009*o,0,o?12771307:jn));let s=[[-314,-30,1,jn],[-295,-26,5,jn],[-148,-8,5,jn],[-145,-4,12,12771307],[-98,2,24,12771307],[-40,0,42,hs],[20,1,39,hs],[56,5,26,hs],[75,14,15,jn],[133,34,11,jn],[174,45,10,jn],[190,48,22,jn,fs],[204,50,26,hs,fs],[215,50,22,jn,fs],[223,50,12,jn],[226,50,8,vn],[295,54,1,vn]];return e(s.length-1,2,(r,o,a,l)=>{let[c,u,f,h,d]=s[a],p=(u+(2*o-1)*f)/1e3;i(c/1e3,p,.75*p,l===2?d??hs:l===0?jn:h)}),(r,o,a)=>{let l=ds(a,0,1),c=ds(a-.09*o,0,.4),u=9*a-o;r.position.set(.46*o-.36+.25*l,.15-.24*o+.23*(l-.5)+.015*yn(u),0),r.rotation.set(-1.25*(1-c)-.49*c*Bn(u),0,.22+.055*yn(u),"ZXY"),r.scale.setScalar(o?1:.78)}}function L_({point:i,patch:e},t){let n=t?8:14;e(n,n,(s,r,o,a)=>{let l=2*r-1,c=Math.sqrt(yn(Xs*s)),u=.124*l*c*(.67+.48*s),f=.27*s-.009*s**6*Bn(l*Xs),h=o===n||a===0||a===n?hs:s<.25?11869522:s<.63?16340611:16754606;i(u,f,.05*(s*s+l*l*c),h,.98-.24*l*l+.04*Bn(6*l*Xs))});for(let s=-1;s<=1;s++){let r=s*.033,o=s?.068:.094;e(1,1,(a,l)=>i(a*r+.005*(l-.5),o*a,.04,vn)),e(t?6:10,1,(a,l)=>i(r+.012*l*Bn(On*a),o+.012*l*yn(On*a),.046,l?vn:hs))}return(s,r,o)=>{let a=ds(o-.045*r,0,.45);s.position.set(0,.14*(o-.5),0),s.rotation.set(1.36-1.24*a,0,On*r/5+.34*o,"ZXY"),s.scale.setScalar(.3+.72*a)}}function D_({point:i,patch:e},t){let n=t?100:180,s=[9520413,vn,16776152,vn,12739863];return e(n,4,(r,o,a,l)=>{let c=On*(3*r-1.32*r*r),u=On*(3-2.64*r),f=.155-.091*r,h=f*u*Bn(c)-.091*yn(c),d=.31+.76*r-.055*u*yn(c),p=(o-.5)*(.026+.009*Bn(3*c))/Math.hypot(h,d);i(f*yn(c)+p*d,.31*r+.38*r*r-.35+.055*Bn(c)-p*h,.08*Bn(c),s[l])}),(r,o,a,l)=>{let c=Math.floor(n*.68*ds(a,.58,1)),u=Math.ceil(n*(.13+.87*ds(a,0,.8)));l.setDrawRange(c*24,(u-c)*24),r.rotation.z=-.11+.19*a}}function U_(i,e,t){let n=Lm(),s=new Et,r=(e===2?P_:e===5?L_:D_)(n,t),o=new bn({vertexColors:!0,side:Yt,forceSinglePass:!0,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1}),a=new Ht(n.finish(),o,e===2?2:e===5?5:1);a.name="\uC0C1\uC0DD\uC758 \uC190 \xB7 "+(e===2?"\uD559":e===5?"\uB9E4\uD654":"\uAE08\uC2E4"),a.instanceMatrix.setUsage(ai),a.renderOrder=1e3,a.frustumCulled=!1,i.add(a);let l;function c(u,f,h){let d=h?.72:f/Kh;if(d!==l){for(let m=0;m<a.count;m++)r(s,m,d,a.geometry),s.updateMatrix(),a.setMatrixAt(m,s.matrix);a.instanceMatrix.needsUpdate=!0,l=d}let p=u.projectionMatrix.elements,_=1.5;a.scale.setScalar(_/Math.max(p[0],p[5])),a.quaternion.copy(u.quaternion),a.position.set(0,.235*_/p[5],-_).applyQuaternion(u.quaternion).add(u.position),o.opacity=ds(f,0,.23)*(1-ds(f,2.08,Kh))}return{mesh:a,draw:c}}function Dm(i,e){let t=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),n=new Map,s,r,o,a;function l(){o&&(o.mesh.visible=!1),o=null}function c(f,h){l(),!(f!==2&&f!==5&&f!==10)&&(n.has(f)||n.set(f,U_(i,f,e)),o=n.get(f),o.mesh.visible=!0,a=0,o.draw(h,a,t?.matches))}function u(f,h,d){if(s||(s=i.getObjectByName("\uBCF5\uC8FC\uBA38\uB2C8 \uACF5\uBC29")),s){let p=f.position.distanceTo(s.position);!r&&p<40&&(r=I_(s,e)),r&&r(p,d,t?.matches)}o&&(a+=h,a+1e-6>=Kh?l():o.draw(f,a,t?.matches))}return{tick:u,play:c,stop:l}}var dt=i=>document.getElementById(i),N_="./workshop-9f2e13a5852c.js",Um=["localhost","127.0.0.1"].includes(location.hostname)?`http://${location.hostname}:5186/`:"https://arthong1.github.io/new-year-pouch/",Nm="nyv2:walk:1:",F_=()=>Array.from(crypto.getRandomValues(new Uint32Array(3)),i=>i.toString(36)).join("-"),O_=i=>typeof i=="string"&&/^[a-z0-9-]{5,32}$/.test(i);function B_(i,e){if(O_(i))try{let t=JSON.parse(sessionStorage.getItem(Nm+i)),n=Date.now()-t.at;return t.schema!==1||t.layout!==1||t.id!==i||!Number.isFinite(n)||n<0||n>18e5||![0,1].includes(t.style)||![t.x,t.z,t.heading,t.pitch,t.yaw,t.zoom,t.wide].every(Number.isFinite)||Math.abs(t.pitch)>1.42||t.zoom<.65||t.zoom>1.85||t.wide<0||t.wide>1||typeof t.third!="boolean"||typeof t.moved!="boolean"||t.wear!==0&&!Bc(t.wear)?void 0:{...t,yaw:Jn(t.yaw),heading:Jn(t.heading),valid:e.valid(t.x,t.z)}}catch{}}function Fm(){let i=location.hash;if(!i)return 0;try{history.replaceState(null,"",location.pathname+(location.search==="?solo"?"?solo":""))}catch{return-2}return cm(i)||-1}function Om(i){let e=document.createElement("a");e.href=Um,e.rel="noreferrer",e.textContent="\uC0C8\uD574 \uBCF5\uC8FC\uBA38\uB2C8\uB9CC \uC5F4\uAE30",i.append(document.createElement("br"),e)}function Bm({walker:i,view:e,square:t,renderer:n,scene:s,camera:r,low:o,transfer:a,pause:l,resume:c,getWide:u,setWide:f}){let{p:h,nav:d}=i,p=n.domElement,_=Dm(s,o),m=dt("giftPanel"),g=dt("studio"),v=dt("loom").attachShadow({mode:"open"}),M=history.state,y=a?null:B_(M?.walk,d),w=y?.id||F_(),S=0,x=!1,b=!1,I=0,R=0,F,O,U,k=0,j,se=0,X,ie,Q=0,ne,le,fe;function Te(A){clearTimeout(F),dt("news").textContent=A,F=setTimeout(()=>dt("news").textContent="",4200)}function K(){if(!e.active)return;let A={schema:1,layout:1,id:w,at:Date.now(),x:h.x,z:h.z,yaw:Jn(h.yaw),pitch:h.pitch,heading:e.heading,third:e.third,zoom:i.zoom,moved:i.moved,wide:u(),style:e.home.style,wear:S,attached:!0};try{sessionStorage.setItem(Nm+w,JSON.stringify(A))}catch{}}function ye(A,re=!1){try{return history[re?"pushState":"replaceState"]({walk:w,...A},""),!0}catch{return!1}}function Ee(A){S=A,e.home?.wear(A),dt("minePouch").hidden=!A,K(),t.canShare&&t.publish(A)}function me(A){e.active||m.open||(t.enter(A),S&&Ee(S),y||ye({}),K())}for(let A of document.querySelectorAll("[data-style]"))A.onclick=()=>me(Number(A.dataset.style));function _e(){m.open&&(m.close(),document.body.classList.remove("choosing"),e.active&&!g.open&&i.enable(),U?.isConnected&&U.focus({preventScroll:!0}))}function Ae(A,re,B=0){m.open||(U=document.activeElement,i.disable(),document.body.classList.add("choosing")),dt("giftTitle").textContent=A,dt("giftNote").textContent=re,dt("giftState").textContent="",dt("actions").replaceChildren(),dt("cloth").hidden=!B,B&&(dt("sample").textContent=um(dt("ornament"),B)),m.open||m.showModal(),m.scrollTop=0,dt("giftTitle").focus({preventScroll:!0})}function Pe(A,re,B,q=!1){let N=document.createElement("button");return N.type="button",N.id=A,N.textContent=re,N.classList.toggle("prime",q),N.onclick=B,dt("actions").append(N),N}m.oncancel=A=>{A.preventDefault(),_e()};for(let A of[m,g])A.addEventListener("keydown",re=>re.stopPropagation());function Ne(A){Ae("\uBCF5\uC8FC\uBA38\uB2C8\uB97C \uB2EC\uAE4C\uC694?","\uB2EC\uACE0 \uC788\uB294 \uB3D9\uC548 \uC8FC\uBCC0 \uC0AC\uB78C\uC5D0\uAC8C \uBE44\uB2E8\uC0C9\uACFC \uB300\uD45C \uC790\uC218\xB7\uC2E4 \uC0C9\uB9CC \uBCF4\uC5EC\uC694. \uC774\uB984\xB7\uD3B8\uC9C0\xB7\uC190\uADF8\uB9BC\uC740 \uAC00\uC838\uC624\uC9C0 \uC54A\uC544\uC694.",A),Pe("carry","\uBCF5\uC8FC\uBA38\uB2C8 \uB2EC\uAE30",()=>{Ee(A),_e()},!0),Pe("skipWear","\uADF8\uB0E5 \uAC77\uAE30",_e)}dt("minePouch").onclick=()=>{Ae("\uB0B4 \uBCF5\uC8FC\uBA38\uB2C8","\uC8FC\uBCC0 \uC0AC\uB78C\uC5D0\uAC8C \uC774 \uC7A5\uC2DD\uB9CC \uBCF4\uC5EC\uC694. \uD3B8\uC9C0\uC640 \uC774\uB984\uC740 \uBCF4\uC774\uC9C0 \uC54A\uC544\uC694.",S),Pe("detach","\uBCF5\uC8FC\uBA38\uB2C8 \uBE7C\uAE30",()=>{Ee(0),_e(),Te("\uBCF5\uC8FC\uBA38\uB2C8\uB97C \uBE90\uC5B4\uC694.")},!0),Pe("dismiss","\uACC4\uC18D \uAC77\uAE30",_e)};function Ze(A,re=!0){let B={id:A.id,slot:A.slot},q=se+(re?1:0);ye({editor:B,depth:q},re)&&(se=q),K()}function Ge(){fe=document.activeElement,K(),i.disable(),t.publish(0),document.body.classList.add("crafting"),t.maintain(performance.now()),l(),X=setInterval(()=>t.maintain(performance.now()),1e3);let{toneMapping:A,toneMappingExposure:re,shadowMap:B}=n;ne={toneMapping:A,toneMappingExposure:re,shadow:{type:B.type,enabled:B.enabled,autoUpdate:B.autoUpdate}},g.showModal()}function Xe(){if(g.open){k++,clearInterval(X),clearTimeout(ie),_e();try{j?.dispose()}finally{j=null,document.body.prepend(p),v.replaceChildren(),g.close(),document.body.classList.remove("crafting"),n.setRenderTarget(null),n.resetState(),n.toneMapping=ne.toneMapping,n.toneMappingExposure=ne.toneMappingExposure,Object.assign(n.shadowMap,ne.shadow,{needsUpdate:!0}),se=0,i.enable(),t.maintain(performance.now()),c(),fe?.isConnected&&fe.focus({preventScroll:!0}),!t.ready&&!location.search.includes("solo")&&Te("\uAC77\uB358 \uC790\uB9AC\uB85C \uB3CC\uC544\uC654\uC5B4\uC694. \uAD11\uC7A5\uC5D0 \uB2E4\uC2DC \uC5F0\uACB0\uD558\uACE0 \uC788\uC5B4\uC694.")}}}function ot(){if(!g.open)return;let A=se;Xe(),A&&A<history.length?history.go(-A):ye({})}function it(){if(!j||v.getElementById("draftWarning")?.hidden)return ot();Ae("\uC791\uC131 \uC911\uC778 \uD3B8\uC9C0\uAC00 \uC788\uC5B4\uC694","\uCD08\uC548\uC744 \uC800\uC7A5\uD560 \uC218 \uC5C6\uC5B4 \uB098\uAC00\uBA74 \uC0AC\uB77C\uC9C8 \uC218 \uC788\uC5B4\uC694."),Pe("continueWriting","\uACC4\uC18D \uC4F0\uAE30",_e,!0),Pe("keep","\uADF8\uB0E5 \uB098\uAC00\uAE30",ot)}function pt(){j?.back()||(se>1?history.back():ot())}g.oncancel=A=>{A.preventDefault(),pt()};function Z(A){dt("loom").hidden=!0,dt("waiting").hidden=!1,dt("retry").hidden=dt("independent").hidden=!A,dt("progress").textContent=A?"\uACF5\uBC29\uC774 \uB2A6\uC5B4\uC9C0\uACE0 \uC788\uC5B4\uC694.":"\uAC77\uB358 \uC790\uB9AC\uB97C \uAE30\uC5B5\uD588\uC5B4\uC694. \uACF5\uBC29\uC744 \uC5EC\uB294 \uC911\uC774\uC5D0\uC694."}async function xe(A,re){g.open||(Ge(),re||Ze({id:"loading"}));let B=++k;le=A,clearTimeout(ie),Z(!1),ie=setTimeout(()=>{k===B&&!j&&Z(!0)},3e3),dt("retry").onclick=()=>{Q++,xe(le,re)};try{let{mount:q}=await import(N_+(Q?"?retry="+Q:""));if(B!==k||!g.open)return;clearTimeout(ie),dt("waiting").hidden=!0,dt("loom").hidden=!1,j=q(Pm,v,{renderer:n,initial:re?.id==="loading"?null:re,preset:le,step:Ze,back:pt,leave:it,wear:N=>{Bc(N)&&(Ee(N),ot())}}),Ze(re?.id==="preview"?re:j.state(),!1)}catch{if(B!==k)return;clearTimeout(ie),v.replaceChildren(),Z(!0),dt("progress").textContent="\uACF5\uBC29\uC744 \uC5F4 \uC218 \uC5C6\uC5B4\uC694. \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uAC70\uB098 \uB3C5\uB9BD \uC81C\uC791\uC744 \uC774\uC6A9\uD574 \uC8FC\uC138\uC694."}}dt("retryExit").onclick=ot,dt("independent").onclick=()=>location.assign(Um);function Me(){I=0,_.stop(),dt("skipWish").hidden=!0}function Le(){Me(),_e(),xe()}dt("shop").onclick=dt("nearby").onclick=Le;function Ce(){Ae("\uC0C1\uC0DD\uC758 \uC190\uC5D0 \uC18C\uC6D0 \uBE4C\uAE30","\uC18C\uC6D0 \uD558\uB098\uB97C \uACE8\uB77C \uBCF4\uC138\uC694. \uB2E4\uB978 \uC0AC\uB78C\uC5D0\uAC8C \uC804\uB2EC\uB418\uC9C0 \uC54A\uC544\uC694.");for(let[A,re]of[[2,"\uAC74\uAC15 \xB7 \uD559"],[5,"\uD589\uBCF5 \xB7 \uB9E4\uD654"],[10,"\uB3C4\uC804 \xB7 \uAE08\uBE5B"]])Pe("wish"+A,re,()=>{_e(),b&&(O=A,I=A,R=performance.now()+2700,_.play(A,r),dt("skipWish").hidden=!1,matchMedia("(prefers-reduced-motion:reduce)").matches&&J())});Pe("cancelWish","\uADF8\uB9CC\uB450\uAE30",_e)}function J(){Me(),Ae("\uC18C\uC6D0\uC744 \uB2F4\uC558\uC5B4\uC694.","\uC774 \uBCF5\uC744 \uB2F4\uC544 \uC0C8 \uD3B8\uC9C0\uB97C \uC2DC\uC791\uD574 \uBCF4\uC138\uC694. \uAE30\uC874 \uC120\uBB3C\uACFC \uCD08\uC548\uC740 \uADF8\uB300\uB85C\uC608\uC694."),Pe("wishGift","\uC774 \uBCF5\uC73C\uB85C \uC0C8 \uC120\uBB3C \uB9CC\uB4E4\uAE30",()=>{_e(),xe(O)},!0),Pe("walkOn","\uACC4\uC18D \uAC77\uAE30",_e)}return dt("wish").onclick=Ce,dt("skipWish").onclick=J,addEventListener("pagehide",K),addEventListener("popstate",A=>{if(_e(),Me(),!e.active||!A.state?.editor||A.state.walk!==w||!Number.isInteger(A.state.depth)||A.state.depth<=0||A.state.depth>=history.length){Xe();return}se=A.state.depth,j?j.restore(A.state.editor):xe(0,A.state.editor)}),a>0?Ne(a):a<0?(Ae("\uC7A5\uC2DD\uC744 \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694.","\uADF8\uB0E5 \uAC77\uAC70\uB098 \uC6D0\uB798 \uC120\uBB3C\uC5D0\uC11C \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694."),Pe("ignore",a===-2?"\uAE68\uB057\uD55C \uC8FC\uC18C\uB85C \uC5F4\uAE30":"\uADF8\uB0E5 \uAC77\uAE30",a===-2?()=>location.replace(location.pathname):_e,!0)):y&&(y.valid?Object.assign(h,{x:y.x,z:y.z,yaw:y.yaw,pitch:y.pitch}):Te("\uC6D0\uB798 \uC790\uB9AC\uAC00 \uB9C9\uD600 \uC548\uC804\uD55C \uC785\uC7A5\uC810\uC73C\uB85C \uB3CC\uC544\uC654\uC5B4\uC694."),S=y.attached===!0?y.wear:0,me(y.style),e.restore(y),i.restore(y),f(y.wide),M.editor&&Number.isInteger(M.depth)&&M.depth>0&&M.depth<history.length&&(se=M.depth,xe(0,M.editor))),(A,re,B)=>{if(!e.active)return;let{x:q,z:N}=h,te=Math.hypot(q-23.95,N-42)<(x?3.6:3)&&N<45&&d.valid(q,N)&&d.sight(q,N,23.95-q,44.5-N)===1;x!==te&&(x=te,dt("nearby").hidden=!x);let $=Math.hypot(q,N);b=($>=6&&$<(b?10.5:10)||Math.hypot(q-78.8,N-1.8)<(b?3.5:3))&&d.valid(q,N),I&&!b?Me():I&&B>=R&&J(),dt("wish").hidden=!b||!!I,_.tick(r,A,re),S&&t.canShare&&t.shared!==S&&!t.pending&&t.publish(S)}}var z_=Fm(),Xc=document.querySelector("canvas"),ya=document.querySelector("main"),zm=matchMedia("(pointer: coarse)").matches,An=zm||navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4;function k_(){let i=new Dr({canvas:Xc,antialias:!An,powerPreference:"high-performance",alpha:!1});i.toneMapping=qo;let e=new ii,t=new Vt(21,1,.08,2600),n=Kp(i,e,An),s=Sp(),r=Hp(e,An,n),o=tm(e,r,An);for(let Ae of qp)s.block(...Ae);let a=Pp(e,{round:s.round,block:()=>{}},An,n),l=Xp(e,()=>{},n,An),c=Jp(e,n.sun,An,n.clock,a.field,n.skyCycle,n.solarRGB),u=Lp(Xc,s),f=u.p,h=document.querySelector("time"),d=document.querySelector("header span"),p,_=-1,m;function g(Ae){let Pe=Math.floor(Ae/1e3);Pe!==_&&(_=Pe,h.textContent=Lh(Ae,!0),(!p||Pc(Ae)!==p.day)&&(p=Uh(Ae),d.textContent=`\uC77C\uCD9C ${Dh(p.rise)} \xB7 \uC77C\uBAB0 ${Dh(p.set)}`))}let v=Date.now();g(v);let M=v>p.set?Uh(v+Yn).rise:p.rise,y=v<=M+45*6e4?bp(Lc(M).yaw):ks,w=s.valid(y.x,y.z)?y:ks;Object.assign(f,w);let S=_m(e,u,w),x=Rm(e,u,S,An),b=!1,I=Qp(i,e,t,c.sea,An),R=jp(i,e,c.sky,An,c.sea),F=Im(An),O=0,U=0,k=1,j=!1,se=!1,X=-1,ie=[],Q=0,ne=21,le=54,fe,Te;function K(){let Ae=Q*Q*(3-2*Q),Pe=fe??(S.active?S.third?le:ne+(le-ne)*Ae:45+(le-54)*.55);Pe!==t.fov&&(t.fov=Pe,t.updateProjectionMatrix())}function ye(){if(b)return;let Ae=innerWidth,Pe=innerHeight;if(!Ae||!Pe)return;t.aspect=Ae/Pe;let Ne=bt.smoothstep(1.2-Ae/Pe,0,.65);ne=21+15*Ne,le=54+10*Ne,K(),t.updateProjectionMatrix();let Ze=Math.min(An?1.85:1.6,devicePixelRatio,Math.sqrt((An?104e4:245e4)/(Ae*Pe)))*k;i.setSize(Math.round(Ae*Ze),Math.round(Pe*Ze),!1)}addEventListener("resize",ye),ye();let Ee=()=>{O=0,F.reset()};document.addEventListener("visibilitychange",Ee),addEventListener("pageshow",Ee),Xc.addEventListener("webglcontextlost",Ae=>{Ae.preventDefault(),j=!0,u.clear(),ya.textContent="\uADF8\uB798\uD53D \uC5F0\uACB0\uC744 \uBCF5\uAD6C\uD558\uB294 \uC911\uC785\uB2C8\uB2E4."}),Xc.addEventListener("webglcontextrestored",()=>{I.reset(),ye(),X=U+1,j=!1,Ee(),ya.textContent=""});let me=Bm({walker:u,view:S,square:x,renderer:i,scene:e,camera:t,low:An,transfer:z_,getWide:()=>Q,setWide:Ae=>Q=Ae,pause(){b=!0,i.setAnimationLoop(null)},resume(){b=!1,ye(),Ee(),i.setAnimationLoop(_e)}});function _e(Ae){if(b||j||document.hidden)return;let Pe=Date.now(),Ne=!O||Math.abs(Pe-m)>1500,Ze=O?Math.min(.1,(Ae-O)/1e3):0;O=Ae,m=Pe,g(Pe);let Ge=Te??Pe%24e5/1e3;if(u.advance(Ze),u.moved&&Q<1&&(Q=Math.min(1,Q+Ze/.88)),K(),n.update(Pe,Ge,k,Ne),S.follow(t,n.sun,Ze,Ae/1e3),t.updateMatrixWorld(),x.tick(t,n.sun,Ze,Ae,k),me(Ze,Ge,Ae),c(Ge,t,k),a(Ge,t,k),o(Ge),R(Pe,Ne,k),I(Ae,k),i.render(e,t),U||(ya.textContent="",document.body.classList.add("ready"),document.querySelector("small").textContent=zm?"\uC67C\uCABD \uD328\uB4DC\uB85C \uC774\uB3D9 \xB7 \uD654\uBA74\uC744 \uBC00\uC5B4 \uB458\uB7EC\uBCF4\uAE30":"W A S D \uB610\uB294 \uBC29\uD5A5\uD0A4\uB85C \uAC77\uAE30\u3000\xB7\u3000\uB4DC\uB798\uADF8\uB85C \uB458\uB7EC\uBCF4\uAE30"),U===1)i.initTexture(a.deck.material.map),i.compileAsync(a.deck,t,e);else if(U>1&&!se){let Xe=l.next();se=Xe.done,se&&(i.shadowMap.needsUpdate=!0,X=U+1,ie=[...Xe.value,a.canopy,a.bark])}else U===X?i.compileAsync(e,t):se&&U>X&&U<=X+ie.length&&i.initTexture(ie[U-X-1]);U++,U>15&&Ze>0&&F.measure(Ze*1e3)&&(k=F.scale,ye())}navigator.webdriver&&(window.__homi={p:f,nav:s,view:S,square:x,renderer:i,scene:e,camera:t,walker:u,sun:n.sun,get wallTime(){return m},get frames(){return U},get complete(){return se},get quality(){return k},review(Ae,Pe){fe=Ae,Te=Pe,K()}}),b||i.setAnimationLoop(_e)}try{k_()}catch(i){console.error(i),ya.textContent="3D \uC7A5\uBA74\uC744 \uC5F4\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. WebGL 2\uC640 \uD558\uB4DC\uC6E8\uC5B4 \uAC00\uC18D\uC774 \uCF1C\uC9C4 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.",Om(ya)}
