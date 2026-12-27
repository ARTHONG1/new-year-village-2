/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Zf=0,Lu=1,Jf=2;var Fi=1,Kf=2,Er=3,Qi=0,en=1,qt=2,Ls=0,Cr=1,Ds=2,Du=3,Uu=4,jf=5;var Us=100,Qf=101,$f=102,ed=103,td=104,nd=200,id=201,sd=202,rd=203,Nu=204,Fu=205,od=206,ad=207,ld=208,cd=209,ud=210,hd=211,fd=212,dd=213,pd=214,nl=0,il=1,sl=2,hr=3,rl=4,ol=5,al=6,ll=7,Ul=0,md=1,gd=2,Xn=0,Ou=1,Bu=2,zu=3,Xo=4,ku=5,Vu=6,Gu=7,vu="attached",xd="detached",Hu=300,Oi=301,$i=302,Ns=303,qo=304,Xt=1e3,fi=1001,cl=1002,Ut=1003,Nl=1004;var Wu=1005;var dt=1006,vd=1007;var Lt=1008;var Kt=1009,Xu=1010,qu=1011,Rr=1012,Fl=1013,Un=1014,on=1015,dn=1016,Ol=1017,Bl=1018,Fs=1020,Yu=35902,Zu=35899,Ju=1021,Ku=1022,Sn=1023,di=1026,vi=1027,Bi=1028,zl=1029,es=1030,kl=1031;var Vl=1033,Yo=33776,Zo=33777,Jo=33778,Ko=33779,Gl=35840,Hl=35841,Wl=35842,Xl=35843,ql=36196,Yl=37492,Zl=37496,Jl=37488,Kl=37489,jo=37490,jl=37491,Ql=37808,$l=37809,ec=37810,tc=37811,nc=37812,ic=37813,sc=37814,rc=37815,oc=37816,ac=37817,lc=37818,cc=37819,uc=37820,hc=37821,fc=36492,dc=36494,pc=36495,mc=36283,gc=36284,Qo=36285,xc=36286;var fo=2300,ul=2301,el=2302,yu=2303,_u=2400,Mu=2401,bu=2402;var yd=3200;var $o=0,_d=1,Nn="",kt="srgb",po="srgb-linear",mo="linear",Mt="srgb";var tl=7680;var Md=519,bd=512,Sd=513,wd=514,ju=515,Td=516,Ad=517,Qu=518,$u=519,eh=35044,ai=35048;var th="300 es",kn=2e3,fr=2001;function Bm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var zm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zm.Float16Array=Float16Array);function km(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ed(){let i=go("canvas");return i.style.display="block",i}var nf={},dr=null;function xo(...i){let e="THREE."+i.shift();dr?dr("log",e,...i):console.log(e,...i)}function Cd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=Cd(i);let e="THREE."+i.shift();if(dr)dr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=Cd(i);let e="THREE."+i.shift();if(dr)dr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Vn(...i){let e=i.join(" ");e in nf||(nf[e]=!0,je(...i))}function Rd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Id={[nl]:nl,[sl]:al,[rl]:rl,[hr]:ol,[il]:il,[al]:sl,[ll]:ll,[ol]:hr},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sf=1234567,lo=Math.PI/180,pr=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function nh(i,e){return(i%e+e)%e}function Vm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Gm(i,e,t){return i!==e?(t-i)/(e-i):0}function co(i,e,t){return(1-t)*i+t*e}function Hm(i,e,t,n){return co(i,e,1-Math.exp(-t*n))}function Wm(i,e=1){return e-Math.abs(nh(i,e*2)-e)}function Xm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function qm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ym(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Zm(i,e){return i+Math.random()*(e-i)}function Jm(i){return i*(.5-Math.random())}function Km(i){i!==void 0&&(sf=i);let e=sf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jm(i){return i*lo}function Qm(i){return i*pr}function $m(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function e0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ea(i){return Math.pow(2,Math.floor(Math.log2(i)))}function t0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*f,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*u,a*c);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ih(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function sh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var bt={DEG2RAD:lo,RAD2DEG:pr,generateUUID:yi,clamp:st,euclideanModulo:nh,mapLinear:Vm,inverseLerp:Gm,lerp:co,damp:Hm,pingpong:Wm,smoothstep:Xm,smootherstep:qm,randInt:Ym,randFloat:Zm,randFloatSpread:Jm,seededRandom:Km,degToRad:jm,radToDeg:Qm,isPowerOfTwo:$m,ceilPowerOfTwo:e0,floorPowerOfTwo:ea,setQuaternionFromProperEuler:t0,normalize:sh,denormalize:ih},uh=class uh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uh.prototype.isVector2=!0;var Ie=uh,Mn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(f!==_||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*_;m<0&&(h=-h,d=-d,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,a=Math.sin(a*v)/M,l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+_*a}else{l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+_*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-a*d,e[t+2]=c*p+u*d+a*h-l*f,e[t+3]=u*p-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hh=class hh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wc.copy(this).projectOnVector(e),this.sub(Wc)}reflect(e){return this.sub(Wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hh.prototype.isVector3=!0;var H=hh,Wc=new H,rf=new Mn,fh=class fh{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],M=s[4],y=s[7],T=s[2],w=s[5],x=s[8];return r[0]=o*_+a*v+l*T,r[3]=o*m+a*M+l*w,r[6]=o*g+a*y+l*x,r[1]=c*_+u*v+f*T,r[4]=c*m+u*M+f*w,r[7]=c*g+u*y+f*x,r[2]=h*_+d*v+p*T,r[5]=h*m+d*M+p*w,r[8]=h*g+d*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=f*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xc.makeScale(e,t)),this}rotate(e){return Vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xc.makeRotation(-e)),this}translate(e,t){return Vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fh.prototype.isMatrix3=!0;var nt=fh,Xc=new nt,of=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),af=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function n0(){let i={enabled:!0,workingColorSpace:po,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[po]:{primaries:e,whitePoint:n,transfer:mo,toXYZ:of,fromXYZ:af,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:of,fromXYZ:af,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var ut=n0();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xs,hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xs===void 0&&(Xs=go("canvas")),Xs.width=e.width,Xs.height=e.height;let s=Xs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=go("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},i0=0,mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qc(s[o].image)):r.push(qc(s[o]))}else r=qc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var s0=0,Yc=new H,fn=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fi,s=fi,r=dt,o=Lt,a=Sn,l=Kt,c=i.DEFAULT_ANISOTROPY,u=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=yi(),this.name="",this.source=new mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yc).x}get height(){return this.source.getSize(Yc).y}get depth(){return this.source.getSize(Yc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xt:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xt:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Hu;fn.DEFAULT_ANISOTROPY=1;var dh=class dh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(d+1)/2,T=(g+1)/2,w=(u+h)/4,x=(f+_)/4,S=(p+m)/4;return M>y&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=x/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-_)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dh.prototype.isVector4=!0;var gt=dh,fl=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends fl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vo=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qi=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Dl=class Dl{constructor(e,t,n,s,r,o,a,l,c,u,f,h,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,_,m)}set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/qs.setFromMatrixColumn(e,0).length(),r=1/qs.setFromMatrixColumn(e,1).length(),o=1/qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,_=c*f;t[0]=h+_*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,_=c*f;t[0]=h-_*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,_=a*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+_,t[1]=l*f,t[5]=_*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=_-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-_*f}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+_,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(r0,e,o0)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Gi.crossVectors(n,En),Gi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Gi.crossVectors(n,En)),Gi.normalize(),ba.crossVectors(En,Gi),s[0]=Gi.x,s[4]=ba.x,s[8]=En.x,s[1]=Gi.y,s[5]=ba.y,s[9]=En.y,s[2]=Gi.z,s[6]=ba.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],M=n[7],y=n[11],T=n[15],w=s[0],x=s[4],S=s[8],P=s[12],I=s[1],F=s[5],B=s[9],O=s[13],G=s[2],ne=s[6],se=s[10],W=s[14],Q=s[3],K=s[7],re=s[11],oe=s[15];return r[0]=o*w+a*I+l*G+c*Q,r[4]=o*x+a*F+l*ne+c*K,r[8]=o*S+a*B+l*se+c*re,r[12]=o*P+a*O+l*W+c*oe,r[1]=u*w+f*I+h*G+d*Q,r[5]=u*x+f*F+h*ne+d*K,r[9]=u*S+f*B+h*se+d*re,r[13]=u*P+f*O+h*W+d*oe,r[2]=p*w+_*I+m*G+g*Q,r[6]=p*x+_*F+m*ne+g*K,r[10]=p*S+_*B+m*se+g*re,r[14]=p*P+_*O+m*W+g*oe,r[3]=v*w+M*I+y*G+T*Q,r[7]=v*x+M*F+y*ne+T*K,r[11]=v*S+M*B+y*se+T*re,r[15]=v*P+M*O+y*W+T*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],_=e[7],m=e[11],g=e[15],v=l*d-c*h,M=a*d-c*f,y=a*h-l*f,T=o*d-c*u,w=o*h-l*u,x=o*f-a*u;return t*(_*v-m*M+g*y)-n*(p*v-m*T+g*w)+s*(p*M-_*T+g*x)-r*(p*y-_*w+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],_=e[13],m=e[14],g=e[15],v=t*a-n*o,M=t*l-s*o,y=t*c-r*o,T=n*l-s*a,w=n*c-r*a,x=s*c-r*l,S=u*_-f*p,P=u*m-h*p,I=u*g-d*p,F=f*m-h*_,B=f*g-d*_,O=h*g-d*m,G=v*O-M*B+y*F+T*I-w*P+x*S;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ne=1/G;return e[0]=(a*O-l*B+c*F)*ne,e[1]=(s*B-n*O-r*F)*ne,e[2]=(_*x-m*w+g*T)*ne,e[3]=(h*w-f*x-d*T)*ne,e[4]=(l*I-o*O-c*P)*ne,e[5]=(t*O-s*I+r*P)*ne,e[6]=(m*y-p*x-g*M)*ne,e[7]=(u*x-h*y+d*M)*ne,e[8]=(o*B-a*I+c*S)*ne,e[9]=(n*I-t*B-r*S)*ne,e[10]=(p*w-_*y+g*v)*ne,e[11]=(f*y-u*w-d*v)*ne,e[12]=(a*P-o*F-l*S)*ne,e[13]=(t*F-n*P+s*S)*ne,e[14]=(_*M-p*T-m*v)*ne,e[15]=(u*T-f*M+h*v)*ne,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,p=r*f,_=o*u,m=o*f,g=a*f,v=l*c,M=l*u,y=l*f,T=n.x,w=n.y,x=n.z;return s[0]=(1-(_+g))*T,s[1]=(d+y)*T,s[2]=(p-M)*T,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(h+g))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(p+M)*x,s[9]=(m-v)*x,s[10]=(1-(h+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=qs.set(s[0],s[1],s[2]).length(),a=qs.set(s[4],s[5],s[6]).length(),l=qs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),$n.copy(this);let c=1/o,u=1/a,f=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,t.setFromRotationMatrix($n),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=kn,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===kn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===fr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=kn,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===kn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===fr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Dl.prototype.isMatrix4=!0;var Qe=Dl,qs=new H,$n=new Qe,r0=new H(0,0,0),o0=new H(1,1,1),Gi=new H,ba=new H,En=new H,lf=new Qe,cf=new Mn,Gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cf.setFromEuler(this),this.setFromQuaternion(cf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},a0=0,uf=new H,Ys=new Mn,Ai=new Qe,Sa=new H,Kr=new H,l0=new H,c0=new Mn,hf=new H(1,0,0),ff=new H(0,1,0),df=new H(0,0,1),pf={type:"added"},u0={type:"removed"},Zs={type:"childadded",child:null},Zc={type:"childremoved",child:null},Jc=!0,Kc=!0,At=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Gn,n=new Mn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new nt}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=Jc,this.matrixWorldAutoUpdate=Kc,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(hf,e)}rotateY(e){return this.rotateOnAxis(ff,e)}rotateZ(e){return this.rotateOnAxis(df,e)}translateOnAxis(e,t){return uf.copy(e).applyQuaternion(this.quaternion),this.position.add(uf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hf,e)}translateY(e){return this.translateOnAxis(ff,e)}translateZ(e){return this.translateOnAxis(df,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sa.copy(e):Sa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Kr,Sa,this.up):Ai.lookAt(Sa,Kr,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(Ai),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pf),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u0),Zc.child=e,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pf),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,e,l0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,c0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kc=e}};At.DEFAULT_UP=new H(0,1,0);var _n=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},h0={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},gs={h:0,s:0,l:0};function jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=nh(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=jc(o,r,e+1/3),this.g=jc(o,r,e),this.b=jc(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=Pd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return ut.workingToColorSpace(rn.copy(this),e),Math.round(st(rn.r*255,0,255))*65536+Math.round(st(rn.g*255,0,255))*256+Math.round(st(rn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=kt){ut.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(gs),ei.s===0&&(ei.h=gs.h),gs.s===0&&(gs.h=ei.h);let n=co(ei.h,gs.h,t),s=co(ei.s,gs.s,t),r=co(ei.l,gs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Ne;Ne.NAMES=Pd;var yo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ii=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ti=new H,Ei=new H,Qc=new H,Ci=new H,Js=new H,Ks=new H,mf=new H,$c=new H,eu=new H,tu=new H,nu=new gt,iu=new gt,su=new gt,vr=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ti.subVectors(s,t),Ei.subVectors(n,t),Qc.subVectors(e,t);let o=ti.dot(ti),a=ti.dot(Ei),l=ti.dot(Qc),c=Ei.dot(Ei),u=Ei.dot(Qc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(o,Ci.y),l.addScaledVector(a,Ci.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return nu.setScalar(0),iu.setScalar(0),su.setScalar(0),nu.fromBufferAttribute(e,t),iu.fromBufferAttribute(e,n),su.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(nu,r.x),o.addScaledVector(iu,r.y),o.addScaledVector(su,r.z),o}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),Ei.subVectors(e,t),ti.cross(Ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),ti.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Js.subVectors(s,n),Ks.subVectors(r,n),$c.subVectors(e,n);let l=Js.dot($c),c=Ks.dot($c);if(l<=0&&c<=0)return t.copy(n);eu.subVectors(e,s);let u=Js.dot(eu),f=Ks.dot(eu);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Js,o);tu.subVectors(e,r);let d=Js.dot(tu),p=Ks.dot(tu);if(p>=0&&d<=p)return t.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ks,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return mf.subVectors(r,s),a=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(mf,a);let g=1/(m+_+h);return o=_*g,a=h*g,t.copy(n).addScaledVector(Js,o).addScaledVector(Ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},In=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(jr),Ta.subVectors(this.max,jr),js.subVectors(e.a,jr),Qs.subVectors(e.b,jr),$s.subVectors(e.c,jr),!ru(f0,js,Qs,$s,Ta)))return!1;Hi.subVectors(Qs,js),Wi.subVectors($s,Qs),xs.subVectors(js,$s);let t=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-xs.z,xs.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,xs.z,0,-xs.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-xs.y,xs.x,0];return ru(t,js,Qs,$s,Ta)?(Aa.crossVectors(Hi,Wi),t=[Aa.x,Aa.y,Aa.z],ru(t,js,Qs,$s,Ta)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new H,new H,new H,new H,new H,new H,new H,new H],ni=new H,wa=new In,js=new H,Qs=new H,$s=new H,Hi=new H,Wi=new H,xs=new H,jr=new H,Ta=new H,Aa=new H,vs=new H,f0=[1,0,0,0,1,0,0,0,1];function ru(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vs.fromArray(i,r);let a=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=e.dot(vs),c=t.dot(vs),u=n.dot(vs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var zt=new H,Ea=new Ie,d0=0,Tt=class extends pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=eh,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=e!==void 0?vc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ih(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sh(e,this.array)}};var si=class extends Tt{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var _o=class extends Tt{constructor(e,t,n){super(new Int16Array(e),t,n)}},mi=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yr=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var He=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},p0=new In,Qr=new H,ou=new H,Gt=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):p0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qr.subVectors(e,this.center);let t=Qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ou.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qr.copy(e.center).add(ou)),this.expandByPoint(Qr.copy(e.center).sub(ou))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},m0=0,zn=new Qe,au=new At,er=new H,Cn=new In,$r=new In,ui=new H,Ca=new H,Ra=new H,ht=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bm(e)?yr:mi)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return au.lookAt(e),au.updateMatrix(),this.applyMatrix4(au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ca.addVectors(this.boundingBox.min,Cn.min),Ra.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Ca),this.boundingBox.expandByPoint(Ra)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(Ca.addVectors(Cn.min,$r.min),Ra.addVectors(Cn.max,$r.max),Cn.expandByPoint(Ca),Cn.expandByPoint(Ra)):(Cn.expandByPoint($r.min),Cn.expandByPoint($r.max))}Cn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ui.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ui));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ui.fromBufferAttribute(a,c),l&&(er.fromBufferAttribute(e,c),ui.add(er)),s=Math.max(s,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Tt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new H,l[P]=new H;let u=new H,f=new H,h=new H,d=new Ie,p=new Ie,_=new Ie,m=new H,g=new H;function v(P,I,F){c[P]=c[I]=c[F]=1,u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,I),h.fromBufferAttribute(n,F),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,I),_.fromBufferAttribute(r,F),f.sub(u),h.sub(u),p.sub(d),_.sub(d);let B=1/(p.x*_.y-_.x*p.y);isFinite(B)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(B),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(B),a[P].add(m),a[I].add(m),a[F].add(m),l[P].add(g),l[I].add(g),l[F].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,I=M.length;P<I;++P){let F=M[P],B=F.start,O=F.count;for(let G=B,ne=Math.min(e.count,B+O);G<ne;G+=3)v(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let y=new H,T=new H,w=new H,x=new H;function S(P){w.fromBufferAttribute(s,P),x.copy(w);let I=a[P];y.copy(I),y.sub(w.multiplyScalar(w.dot(I))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),T.crossVectors(x,I);let B=T.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,B)}for(let P=0,I=n.count;P<I;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,u=new H,f=new H;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ui.fromBufferAttribute(e,t),ui.normalize(),e.setXYZ(t,ui.x,ui.y,ui.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new Tt(h,u,f)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=eh,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function gf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=yi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var hn=new H,_r=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?vc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){xo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ih(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sh(e,this.data.array)}},lu=new H,g0=new H,x0=new nt,Rn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=lu.subVectors(n,t).cross(g0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(lu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||x0.getNormalMatrix(e),s=this.coplanarPoint(lu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},v0=0,gi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=Cr,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nu,this.blendDst=Fu,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tl,this.stencilZFail=tl,this.stencilZPass=tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Mr=class extends gi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tr,eo=new H,nr=new H,ir=new H,sr=new Ie,to=new Ie,Ld=new Qe,Ia=new H,no=new H,Pa=new H,xf=new Ie,cu=new Ie,vf=new Ie,bo=class extends At{constructor(e=new Mr){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Mo(t,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new _r(n,3,0,!1)),tr.setAttribute("uv",new _r(n,2,3,!1))}this.geometry=tr,this.material=e,this.center=new Ie(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&$e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),Ld.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;La(Ia.set(-.5,-.5,0),ir,o,nr,s,r),La(no.set(.5,-.5,0),ir,o,nr,s,r),La(Pa.set(.5,.5,0),ir,o,nr,s,r),xf.set(0,0),cu.set(1,0),vf.set(1,1);let a=e.ray.intersectTriangle(Ia,no,Pa,!1,eo);if(a===null&&(La(no.set(-.5,.5,0),ir,o,nr,s,r),cu.set(0,1),a=e.ray.intersectTriangle(Ia,Pa,no,!1,eo),a===null))return;let l=e.ray.origin.distanceTo(eo);l<e.near||l>e.far||t.push({distance:l,point:eo.clone(),uv:vr.getInterpolation(eo,Ia,no,Pa,xf,cu,vf,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function La(i,e,t,n,s,r){sr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(to.x=r*sr.x-s*sr.y,to.y=s*sr.x+r*sr.y):to.copy(sr),i.copy(e),i.x+=to.x,i.y+=to.y,i.applyMatrix4(Ld)}var Ii=new H,uu=new H,Da=new H,Ua=new H,br=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){uu.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),Ua.copy(this.origin).sub(uu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Da),a=Ua.dot(this.direction),l=-Ua.dot(Da),c=Ua.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let _=1/u;f*=_,h*=_,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(uu).addScaledVector(Da,h),d}intersectSphere(e,t){if(e.radius<0)return null;Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=n.x-o.x,v=n.y-o.y,M=n.z-o.z,y=Math.abs(l),T=Math.abs(c),w=Math.abs(u),x,S,P,I,F,B,O,G,ne,se,W,Q;if(y>=T&&y>=w?(P=l,B=f,ne=p,Q=g,l>=0?(x=c,S=u,I=h,F=d,O=_,G=m,se=v,W=M):(x=u,S=c,I=d,F=h,O=m,G=_,se=M,W=v)):T>=w?(P=c,B=h,ne=_,Q=v,c>=0?(x=u,S=l,I=d,F=f,O=m,G=p,se=M,W=g):(x=l,S=u,I=f,F=d,O=p,G=m,se=g,W=M)):(P=u,B=d,ne=m,Q=M,u>=0?(x=l,S=c,I=f,F=h,O=p,G=_,se=g,W=v):(x=c,S=l,I=h,F=f,O=_,G=p,se=v,W=g)),P===0)return null;let K=x/P,re=S/P,oe=1/P,ce=I-K*B,be=F-re*B,te=O-K*ne,pe=G-re*ne,we=se-K*Q,fe=W-re*Q,ye=we*pe-fe*te,Ae=ce*fe-be*we,Be=te*be-pe*ce;if(s){if(ye<0||Ae<0||Be<0)return null}else if((ye<0||Ae<0||Be<0)&&(ye>0||Ae>0||Be>0))return null;let Fe=ye+Ae+Be;if(Fe===0)return null;let ke=oe*(ye*B+Ae*ne+Be*Q);return(Fe>0?ke<0:ke>0)?null:this.at(ke/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yf=new Qe,ys=new br,Na=new Gt,_f=new H,Fa=new H,Oa=new H,Ba=new H,Mf=new H,bf=new H,Sf=new H,za=new Ie,ka=new Ie,Va=new Ie,hu=new gt,Ga=new gt,wf=new H,Ha=new H,yt=class extends At{constructor(e=new ht,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Ga.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(hu.fromBufferAttribute(o[c],t),a?Ga.addScaledVector(hu,f):Ga.addScaledVector(hu.sub(n),f))}n.add(Ga)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(Na.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Na,_f)===null||ys.origin.distanceToSquared(_f)>(e.far-e.near)**2))&&(yf.copy(r).invert(),ys.copy(e.ray).applyMatrix4(yf),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,T=M;y<T;y+=3){let w=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);s=Wa(this,g,e,n,c,u,f,w,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=Wa(this,o,e,n,c,u,f,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,T=M;y<T;y+=3){let w=y,x=y+1,S=y+2;s=Wa(this,g,e,n,c,u,f,w,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=m,M=m+1,y=m+2;s=Wa(this,o,e,n,c,u,f,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function y0(i,e,t,n,s,r,o,a){let l;if(e.side===en?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Qi,a),l===null)return null;Ha.copy(a),Ha.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ha);return c<t.near||c>t.far?null:{distance:c,point:Ha.clone(),object:i}}function Wa(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Fa),i.getVertexAttribute("position",l,Oa),i.getVertexAttribute("position",c,Ba);let u=y0(i,e,t,n,Fa,Oa,Ba,wf);if(u){let f=new H;vr.getBarycoord(wf,Fa,Oa,Ba,f),s&&(i.getVertexAttribute("uv",a,za),i.getVertexAttribute("uv",l,ka),i.getVertexAttribute("uv",c,Va),u.uv=new Ie().addScaledVector(za,f.x).addScaledVector(ka,f.y).addScaledVector(Va,f.z)),r&&(i.getVertexAttribute("uv1",a,za),i.getVertexAttribute("uv1",l,ka),i.getVertexAttribute("uv1",c,Va),u.uv1=new Ie().addScaledVector(za,f.x).addScaledVector(ka,f.y).addScaledVector(Va,f.z)),o&&(i.getVertexAttribute("normal",a,Mf),i.getVertexAttribute("normal",l,bf),i.getVertexAttribute("normal",c,Sf),u.normal=new H().addScaledVector(Mf,f.x).addScaledVector(bf,f.y).addScaledVector(Sf,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new H,materialIndex:0};vr.getNormal(Fa,Oa,Ba,h.normal),u.face=h,u.barycoord=f}return u}var io=new gt,Tf=new gt,Af=new gt,Ef=new gt,so=new gt,Xa=new H,fu=new Gt,Cf=new Qe,du=new br,Ms=class extends yt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vu,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xa),this.boundingBox.expandByPoint(Xa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xa),this.boundingSphere.expandByPoint(Xa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fu.copy(this.boundingSphere),fu.applyMatrix4(s),e.ray.intersectsSphere(fu)!==!1&&(Cf.copy(s).invert(),du.copy(e.ray).applyMatrix4(Cf),!(this.boundingBox!==null&&du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,du)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(so.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,so),n.x=so.x,n.y=so.y,n.z=so.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xd?this.bindMatrixInverse.copy(this.bindMatrix).invert():je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Tf.fromBufferAttribute(s.attributes.skinIndex,e),Af.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(io.copy(t),t.set(0,0,0,0)):(io.set(t.x,t.y,t.z,1),t.set(0,0,0)),io.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Af.getComponent(r);if(o!==0){let a=Tf.getComponent(r);Ef.copy(io).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Ef,o)}}return t.isVector4&&(t.w=io.w),t.applyMatrix4(this.bindMatrixInverse)}},Yi=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},Nt=class extends fn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ut,u=Ut,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rf=new Qe,_0=new Qe,Di=class i{constructor(e=[],t=[]){this.uuid=yi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:_0;Rf.multiplyMatrices(a,t[r]),Rf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Nt(t,e,e,Sn,on);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(je("Skeleton: No bone found with UUID:",r),o=new Yi),this.bones.push(o),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ui=class extends Tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new Qe,If=new Qe,qa=[],Pf=new In,M0=new Qe,ro=new yt,oo=new Gt,Ht=class extends yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,M0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),Pf.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(Pf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),oo.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(n),e.ray.intersectsSphere(oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),If.multiplyMatrices(n,rr),ro.matrixWorld=If,ro.raycast(e,qa);for(let o=0,a=qa.length;o<a;o++){let l=qa[o];l.instanceId=r,l.object=this,t.push(l)}qa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nt(new Float32Array(s*this.count),s,this.count,Bi,on));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new Gt,b0=new Ie(.5,.5),Ya=new H,Hn=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,r=new Rn,o=new Rn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],M=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-o,d-u,g-p,T-v).normalize(),s[1].setComponents(c+o,d+u,g+p,T+v).normalize(),s[2].setComponents(c+a,d+f,g+_,T+M).normalize(),s[3].setComponents(c-a,d-f,g-_,T-M).normalize(),n)s[4].setComponents(l,h,m,y).normalize(),s[5].setComponents(c-l,d-h,g-m,T-y).normalize();else if(s[4].setComponents(c-l,d-h,g-m,T-y).normalize(),t===kn)s[5].setComponents(c+l,d+h,g+m,T+y).normalize();else if(t===fr)s[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);let t=b0.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ya.x=s.normal.x>0?e.max.x:e.min.x,Ya.y=s.normal.y>0?e.max.y:e.min.y,Ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lf=new Qe,dl=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Lf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hn),n[s].setFromProjectionMatrix(Lf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var So=class extends fn{constructor(e=[],t=Oi,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ri=class extends fn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oi=class extends fn{constructor(e,t,n=Un,s,r,o,a=Ut,l=Ut,c,u=di,f=1){if(u!==di&&u!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wo=class extends oi{constructor(e,t=Un,n=Oi,s,r,o=Ut,a=Ut,l,c=di){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},To=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wn=class i extends ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(f,2));function p(_,m,g,v,M,y,T,w,x,S,P){let I=y/x,F=T/S,B=y/2,O=T/2,G=w/2,ne=x+1,se=S+1,W=0,Q=0,K=new H;for(let re=0;re<se;re++){let oe=re*F-O;for(let ce=0;ce<ne;ce++){let be=ce*I-B;K[_]=be*v,K[m]=oe*M,K[g]=G,c.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[g]=w>0?1:-1,u.push(K.x,K.y,K.z),f.push(ce/x),f.push(1-re/S),W+=1}}for(let re=0;re<S;re++)for(let oe=0;oe<x;oe++){let ce=h+oe+ne*re,be=h+oe+ne*(re+1),te=h+(oe+1)+ne*(re+1),pe=h+(oe+1)+ne*re;l.push(ce,be,pe),l.push(be,te,pe),Q+=6}a.addGroup(d,Q,P),d+=Q,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ao=class i extends ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new H,u=new Ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(a,3)),this.setAttribute("uv",new He(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ni=class i extends ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,_=[],m=n/2,g=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(d,2));function v(){let y=new H,T=new H,w=0,x=(t-e)/n;for(let S=0;S<=r;S++){let P=[],I=S/r,F=I*(t-e)+e;for(let B=0;B<=s;B++){let O=B/s,G=O*l+a,ne=Math.sin(G),se=Math.cos(G);T.x=F*ne,T.y=-I*n+m,T.z=F*se,f.push(T.x,T.y,T.z),y.set(ne,x,se).normalize(),h.push(y.x,y.y,y.z),d.push(O,1-I),P.push(p++)}_.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let I=_[P][S],F=_[P+1][S],B=_[P+1][S+1],O=_[P][S+1];(e>0||P!==0)&&(u.push(I,F,O),w+=3),(t>0||P!==r-1)&&(u.push(F,B,O),w+=3)}c.addGroup(g,w,0),g+=w}function M(y){let T=p,w=new Ie,x=new H,S=0,P=y===!0?e:t,I=y===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,m*I,0),h.push(0,I,0),d.push(.5,.5),p++;let F=p;for(let B=0;B<=s;B++){let G=B/s*l+a,ne=Math.cos(G),se=Math.sin(G);x.x=P*se,x.y=m*I,x.z=P*ne,f.push(x.x,x.y,x.z),h.push(0,I,0),w.x=ne*.5+.5,w.y=se*.5*I+.5,d.push(w.x,w.y),p++}for(let B=0;B<s;B++){let O=T+B,G=F+B;y===!0?u.push(G,G+1,O):u.push(G+1,G,O),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pl=class i extends ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new H,y=new H,T=new H;for(let w=0;w<t.length;w+=3)d(t[w+0],M),d(t[w+1],y),d(t[w+2],T),l(M,y,T,v)}function l(v,M,y,T){let w=T+1,x=[];for(let S=0;S<=w;S++){x[S]=[];let P=v.clone().lerp(y,S/w),I=M.clone().lerp(y,S/w),F=w-S;for(let B=0;B<=F;B++)B===0&&S===w?x[S][B]=P:x[S][B]=P.clone().lerp(I,B/F)}for(let S=0;S<w;S++)for(let P=0;P<2*(w-S)-1;P++){let I=Math.floor(P/2);P%2===0?(h(x[S][I+1]),h(x[S+1][I]),h(x[S][I])):(h(x[S][I+1]),h(x[S+1][I+1]),h(x[S+1][I]))}}function c(v){let M=new H;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let v=new H;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=m(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;o.push(y,1-T)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let M=o[v+0],y=o[v+2],T=o[v+4],w=Math.max(M,y,T),x=Math.min(M,y,T);w>.9&&x<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function d(v,M){let y=v*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function p(){let v=new H,M=new H,y=new H,T=new H,w=new Ie,x=new Ie,S=new Ie;for(let P=0,I=0;P<r.length;P+=9,I+=6){v.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),w.set(o[I+0],o[I+1]),x.set(o[I+2],o[I+3]),S.set(o[I+4],o[I+5]),T.copy(v).add(M).add(y).divideScalar(3);let F=m(T);_(w,I+0,v,F),_(x,I+2,M,F),_(S,I+4,y,F)}}function _(v,M,y,T){T<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ie:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new Qe;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(st(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(st(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Sr=class extends Pn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ml=class extends Sr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Df=new H,Uf=new H,pu=new rh,mu=new rh,gu=new rh,xi=class extends Pn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Uf.subVectors(s[0],s[1]).add(s[0]),c=Uf);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Df.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Df),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),pu.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,_,m),mu.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,_,m),gu.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(pu.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),mu.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),gu.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(pu.calc(l),mu.calc(l),gu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function S0(i,e){let t=1-i;return t*t*e}function w0(i,e){return 2*(1-i)*i*e}function T0(i,e){return i*i*e}function uo(i,e,t,n){return S0(i,e)+w0(i,t)+T0(i,n)}function A0(i,e){let t=1-i;return t*t*t*e}function E0(i,e){let t=1-i;return 3*t*t*i*e}function C0(i,e){return 3*(1-i)*i*i*e}function R0(i,e){return i*i*i*e}function ho(i,e,t,n,s){return A0(i,e)+E0(i,t)+C0(i,n)+R0(i,s)}var Eo=class extends Pn{constructor(e=new Ie,t=new Ie,n=new Ie,s=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ie){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ho(e,s.x,r.x,o.x,a.x),ho(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gl=class extends Pn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ho(e,s.x,r.x,o.x,a.x),ho(e,s.y,r.y,o.y,a.y),ho(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Co=class extends Pn{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends Pn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends Pn{constructor(e=new Ie,t=new Ie,n=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ie){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(uo(e,s.x,r.x,o.x),uo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends Pn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(uo(e,s.x,r.x,o.x),uo(e,s.y,r.y,o.y),uo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bs=class extends Pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Nf(a,l.x,c.x,u.x,f.x),Nf(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ie().fromArray(s))}return this}},Su=Object.freeze({__proto__:null,ArcCurve:ml,CatmullRomCurve3:xi,CubicBezierCurve:Eo,CubicBezierCurve3:gl,EllipseCurve:Sr,LineCurve:Co,LineCurve3:xl,QuadraticBezierCurve:Ro,QuadraticBezierCurve3:Io,SplineCurve:bs}),vl=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Su[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Su[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Po=class extends vl{constructor(e){super(),this.type="Path",this.currentPoint=new Ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Co(this.currentPoint.clone(),new Ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ro(this.currentPoint.clone(),new Ie(e,t),new Ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Eo(this.currentPoint.clone(),new Ie(e,t),new Ie(n,s),new Ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new bs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Sr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wr=class extends Po{constructor(e){super(e),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Po().fromJSON(s))}return this}};function I0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Dd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=N0(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,f=l;for(let h=t;h<s;h+=t){let d=i[h],p=i[h+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Lo(r,o,t,a,l,c,0),o}function Dd(i,e,t,n,s){let r;if(s===q0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ff(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ff(o/n|0,i[o],i[o+1],r);return r&&Tr(r,r.next)&&(Uo(r),r=r.next),r}function Ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Tr(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Uo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Lo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&k0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?L0(i,n,s,r):P0(i)){e.push(l.i,i.i,c.i),Uo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=D0(Ss(i),e),Lo(i,e,t,n,s,r,2)):o===2&&U0(i,e,t,n,s,r):Lo(Ss(i),e,t,n,s,r,1);break}}}function P0(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),f=Math.min(a,l,c),h=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&ao(s,a,r,l,o,c,p.x,p.y)&&Dt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function L0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Dt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,h=o.y,d=Math.min(a,l,c),p=Math.min(u,f,h),_=Math.max(a,l,c),m=Math.max(u,f,h),g=wu(d,p,e,t,n),v=wu(_,m,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&ao(a,u,l,f,c,h,M.x,M.y)&&Dt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&ao(a,u,l,f,c,h,y.x,y.y)&&Dt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&ao(a,u,l,f,c,h,M.x,M.y)&&Dt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&ao(a,u,l,f,c,h,y.x,y.y)&&Dt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function D0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Tr(n,s)&&Nd(n,t,t.next,s)&&Do(n,s)&&Do(s,n)&&(e.push(n.i,t.i,s.i),Uo(t),Uo(t.next),t=i=s),t=t.next}while(t!==i);return Ss(t)}function U0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&H0(o,a)){let l=Fd(o,a);o=Ss(o,o.next),l=Ss(l,l.next),Lo(o,e,t,n,s,r,0),Lo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function N0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Dd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(G0(c))}s.sort(F0);for(let r=0;r<s.length;r++)t=O0(s[r],t);return t}function F0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function O0(i,e){let t=B0(i,e);if(!t)return e;let n=Fd(t,i);return Ss(n,n.next),Ss(t,t.next)}function B0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Tr(i,t))return t;do{if(Tr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ud(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Do(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&z0(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function z0(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function k0(i,e,t,n){let s=i;do s.z===0&&(s.z=wu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,V0(s)}function V0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function wu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function G0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ud(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ao(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Ud(i,e,t,n,s,r,o,a)}function H0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!W0(i,e)&&(Do(i,e)&&Do(e,i)&&X0(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||Tr(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Tr(i,e){return i.x===e.x&&i.y===e.y}function Nd(i,e,t,n){let s=Ja(Dt(i,e,t)),r=Ja(Dt(i,e,n)),o=Ja(Dt(t,n,i)),a=Ja(Dt(t,n,e));return!!(s!==r&&o!==a||s===0&&Za(i,t,e)||r===0&&Za(i,n,e)||o===0&&Za(t,i,n)||a===0&&Za(t,e,n))}function Za(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ja(i){return i>0?1:i<0?-1:0}function W0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Nd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Do(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function X0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Fd(i,e){let t=Tu(i.i,i.x,i.y),n=Tu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ff(i,e,t,n){let s=Tu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function q0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Au=class{static triangulate(e,t,n=2){return I0(e,t,n)}},ur=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Of(e),Bf(n,e);let o=e.length;t.forEach(Of);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Bf(n,t[l]);let a=Au.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Of(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ws=class i extends pl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},No=class i extends ht{constructor(e=[new Ie(0,-.5),new Ie(.5,0),new Ie(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=st(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,f=new H,h=new Ie,d=new H,p=new H,_=new H,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let v=0;v<=t;v++){let M=n+v*u*s,y=Math.sin(M),T=Math.cos(M);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*y,f.y=e[w].y,f.z=e[w].x*T,o.push(f.x,f.y,f.z),h.x=v/t,h.y=w/(e.length-1),a.push(h.x,h.y);let x=l[3*w+0]*y,S=l[3*w+1],P=l[3*w+0]*T;c.push(x,S,P)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){let y=M+v*e.length,T=y,w=y+e.length,x=y+e.length+1,S=y+1;r.push(T,w,S),r.push(x,S,w)}this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("uv",new He(a,2)),this.setAttribute("normal",new He(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ln=class i extends ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,d=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let v=g*h-o;for(let M=0;M<c;M++){let y=M*f-r;p.push(y,-v,0),_.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let M=v+c*g,y=v+c*(g+1),T=v+1+c*(g+1),w=v+1+c*g;d.push(M,y,w),d.push(y,T,w)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(_,3)),this.setAttribute("uv",new He(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ts=class i extends ht{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],f=e,h=(t-e)/s,d=new H,p=new Ie;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}f+=h}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let v=g+m,M=v,y=v+n+1,T=v+n+2,w=v+1;a.push(M,y,w),a.push(y,T,w)}}this.setIndex(a),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Fo=class i extends ht{constructor(e=new wr([new Ie(0,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(r,3)),this.setAttribute("uv",new He(o,2));function c(u){let f=s.length/3,h=u.extractPoints(t),d=h.shape,p=h.holes;ur.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];ur.isClockWise(v)===!0&&(p[m]=v.reverse())}let _=ur.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];d=d.concat(v)}for(let m=0,g=d.length;m<g;m++){let v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=_.length;m<g;m++){let v=_[m],M=v[0]+f,y=v[1]+f,T=v[2]+f;n.push(M,y,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Y0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Y0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var As=class i extends ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new H,h=new H,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,y=o+M*a,T=e*Math.cos(y),w=Math.sqrt(e*e-T*T),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let P=S/t,I=s+P*r;f.x=-w*Math.cos(I),f.y=T,f.z=w*Math.sin(I),p.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),m.push(P+x,1-M),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let M=u[g][v+1],y=u[g][v],T=u[g+1][v],w=u[g+1][v+1];(g!==0||o>0)&&d.push(M,y,w),(g!==n-1||l<Math.PI)&&d.push(y,T,w)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(_,3)),this.setAttribute("uv",new He(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Es=class i extends ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new H,d=new H,p=new H;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(g/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,M=(s+1)*(_-1)+m,y=(s+1)*_+m;l.push(g,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Oo=class i extends ht{constructor(e=new Io(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new Ie,u=new H,f=[],h=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(d,2));function _(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),v(),g()}function m(M){u=e.getPointAt(M/t,u);let y=o.normals[M],T=o.binormals[M];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,S=Math.sin(x),P=-Math.cos(x);l.x=P*y.x+S*T.x,l.y=P*y.y+S*T.y,l.z=P*y.z+S*T.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let T=(s+1)*(M-1)+(y-1),w=(s+1)*M+(y-1),x=(s+1)*M+y,S=(s+1)*(M-1)+y;p.push(T,w,S),p.push(w,x,S)}}function v(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Su[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(zf(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(zf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=Os(i[t]);for(let s in n)e[s]=n[s]}return e}function zf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Z0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function oh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var yc={clone:Os,merge:an},J0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J0,this.fragmentShader=K0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=Z0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yl=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ct=class extends gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bo=class extends Ct{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var zo=class extends gi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_l=class extends gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ml=class extends gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function or(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bl=class extends Zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_u,endingEnd:_u}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mu:r=e,a=2*t-n;break;case bu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mu:o=e,l=2*n-t;break;case bu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-h*m+2*h*_-h*p,v=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,M=(-1-d)*m+(1.5+d)*_+.5*p,y=d*m-d*_;for(let T=0;T!==a;++T)r[T]=g*o[u+T]+v*o[c+T]+M*o[l+T]+y*o[f+T];return r}},Sl=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},wl=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Tl=class extends Zi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=d*h+p*2,v=f[g],M=f[g+1],y=e*h+p*2,T=u[y],w=u[y+1],x=Q0(n,t,v,T,s);r[p]=Od(x,_,M,w,m)}return r}};function Od(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function j0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Q0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Od(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=j0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=or(t,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:or(e.times,Array),values:or(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ka(e.settings)&&(n.settings={inTangents:or(e.settings.inTangents,Array),outTangents:or(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fo:t=this.InterpolantFactoryMethodDiscrete;break;case ul:t=this.InterpolantFactoryMethodLinear;break;case el:t=this.InterpolantFactoryMethodSmooth;break;case yu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return el;case this.InterpolantFactoryMethodBezier:return yu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ka(this.settings)&&(kf(this.settings.inTangents,e),kf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ka(this.settings)&&(Vf(this.settings.inTangents,e),Vf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){$e("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&km(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===el,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let _=t[f+p];if(_!==t[h+p]||_!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Vf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=ul;var Ji=class extends Dn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=fo;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Al.prototype.ValueTypeName="color";var El=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};El.prototype.ValueTypeName="number";var Cl=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Mn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ko=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Dn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=fo;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Rl.prototype.ValueTypeName="vector";var Il=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bd=new Il,Pl=class{constructor(e){this.manager=e!==void 0?e:Bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=class extends At{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Cs=class extends Ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xu=new Qe,Gf=new H,Hf=new H,Vo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=Kt,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hn,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Gf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gf),Hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){xu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===fr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(xu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ja=new H,Qa=new Mn,hi=new H,Rs=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ja,Qa,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ja,Qa,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Xi=new H,Wf=new Ie,Xf=new Ie,Vt=class extends Rs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,Wf,Xf),t.subVectors(Xf,Wf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Eu=class extends Vo{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}},Go=class extends Ar{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Eu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Is=class extends Rs{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cu=class extends Vo{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends Ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Cu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ar=-90,lr=1,ji=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(ar,lr,e,t);s.layers=this.layers,this.add(s);let r=new Vt(ar,lr,e,t);r.layers=this.layers,this.add(r);let o=new Vt(ar,lr,e,t);o.layers=this.layers,this.add(o);let a=new Vt(ar,lr,e,t);a.layers=this.layers,this.add(a);let l=new Vt(ar,lr,e,t);l.layers=this.layers,this.add(l);let c=new Vt(ar,lr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ll=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ah="\\[\\]\\.:\\/",$0=new RegExp("["+ah+"]","g"),lh="[^"+ah+"]",eg="[^"+ah.replace("\\.","")+"]",tg=/((?:WC+[\/:])*)/.source.replace("WC",lh),ng=/(WCOD+)?/.source.replace("WCOD",eg),ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),rg=new RegExp("^"+tg+ng+ig+sg+"$"),og=["material","materials","bones","map"],$a=["__proto__","constructor","prototype"],Ru=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($0,"")}static parseTrackName(e){let t=rg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);og.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if($a.includes(n)||$a.includes(t.objectIndex)||$a.includes(s)||$a.includes(r)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Ru;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F_=new Float32Array(1);var _t=class i{constructor(e){this.value=e}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}};var qf=new Qe,Ho=class{constructor(e,t,n=0,s=1/0){this.ray=new br(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qf),this}intersectObject(e,t=!0,n=[]){return Iu(e,this,n,t),n.sort(Yf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Iu(e[s],this,n,t);return n.sort(Yf),n}};function Yf(i,e){return i.distance-e.distance}function Iu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Iu(r[o],e,t,!0)}}var ph=class ph{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ph.prototype.isMatrix2=!0;var Pu=ph;var Pi=ag();function ag(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function lg(i){Math.abs(i)>65504&&je("DataUtils.toHalfFloat(): Value out of range."),i=st(i,-65504,65504),Pi.floatView[0]=i;let e=Pi.uint32View[0],t=e>>23&511;return Pi.baseTable[t]+((e&8388607)>>Pi.shiftTable[t])}function cg(i){let e=i>>10;return Pi.uint32View[0]=Pi.mantissaTable[Pi.offsetTable[e]+(i&1023)]+Pi.exponentTable[e],Pi.floatView[0]}var Wo=class{static toHalfFloat(e){return lg(e)}static fromHalfFloat(e){return cg(e)}};function ch(i,e,t,n){let s=ug(n);switch(t){case Ju:return i*e;case Bi:return i*e/s.components*s.byteLength;case zl:return i*e/s.components*s.byteLength;case es:return i*e*2/s.components*s.byteLength;case kl:return i*e*2/s.components*s.byteLength;case Ku:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case Vl:return i*e*4/s.components*s.byteLength;case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jo:case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:case Xl:return Math.max(i,16)*Math.max(e,8)/4;case Gl:case Wl:return Math.max(i,8)*Math.max(e,8)/2;case ql:case Yl:case Jl:case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zl:case jo:case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fc:case dc:case pc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mc:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qo:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ug(i){switch(i){case Kt:case Xu:return{byteLength:1,components:1};case Rr:case qu:case dn:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case Un:case Fl:case on:return{byteLength:4,components:1};case Yu:case Zu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function op(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mg(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let _=h[d],m=h[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,_=h.length;p<_;p++){let m=h[p];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xg=`#ifdef USE_ALPHAHASH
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
#endif`,vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_g=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bg=`#ifdef USE_AOMAP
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
#endif`,Sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wg=`#ifdef USE_BATCHING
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
#endif`,Tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ig=`#ifdef USE_BUMPMAP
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zg=`#define PI 3.141592653589793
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
} // validated`,kg=`vec3 transformedNormal = objectNormal;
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
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n1=`#ifdef USE_GRADIENTMAP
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
}`,i1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,a1=`#ifdef USE_ANISOTROPY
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
#endif`,l1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f1=`PhysicalMaterial material;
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
#endif`,d1=`uniform sampler2D dfgLUT;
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
}`,p1=`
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
#endif`,m1=`#if defined( RE_IndirectDiffuse )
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
#endif`,g1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,v1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T1=`#if defined( USE_POINTS_UV )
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
#endif`,A1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R1=`#if defined( USE_MORPHCOLORS )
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
#endif`,I1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P1=`#ifdef USE_MORPHTARGETS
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
#endif`,L1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,B1=`#ifdef USE_NORMALMAP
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
#endif`,z1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ex=`float getShadowMask() {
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
}`,tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,ux=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gx=`uniform sampler2D t2D;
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform float backgroundBlurriness;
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`#include <common>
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
}`,bx=`#if DEPTH_PACKING == 3200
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
}`,Sx=`#define DISTANCE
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
}`,wx=`#define DISTANCE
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`uniform float scale;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Px=`#define LAMBERT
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
}`,Lx=`#define LAMBERT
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
}`,Dx=`#define MATCAP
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
}`,Ux=`#define MATCAP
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
}`,Nx=`#define NORMAL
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
}`,Fx=`#define NORMAL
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
}`,Ox=`#define PHONG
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
}`,Bx=`#define PHONG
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
}`,zx=`#define STANDARD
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
}`,kx=`#define STANDARD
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
}`,Vx=`#define TOON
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
}`,Gx=`#define TOON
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
}`,Hx=`uniform float size;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Xx=`#include <common>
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
}`,qx=`uniform vec3 color;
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
}`,Yx=`uniform float rotation;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:gg,alphahash_pars_fragment:xg,alphamap_fragment:vg,alphamap_pars_fragment:yg,alphatest_fragment:_g,alphatest_pars_fragment:Mg,aomap_fragment:bg,aomap_pars_fragment:Sg,batching_pars_vertex:wg,batching_vertex:Tg,begin_vertex:Ag,beginnormal_vertex:Eg,bsdfs:Cg,iridescence_fragment:Rg,bumpmap_pars_fragment:Ig,clipping_planes_fragment:Pg,clipping_planes_pars_fragment:Lg,clipping_planes_pars_vertex:Dg,clipping_planes_vertex:Ug,color_fragment:Ng,color_pars_fragment:Fg,color_pars_vertex:Og,color_vertex:Bg,common:zg,defaultnormal_vertex:kg,displacementmap_pars_vertex:Vg,displacementmap_vertex:Gg,emissivemap_fragment:Hg,emissivemap_pars_fragment:Wg,colorspace_fragment:Xg,colorspace_pars_fragment:qg,envmap_fragment:Yg,envmap_common_pars_fragment:Zg,envmap_pars_fragment:Jg,envmap_pars_vertex:Kg,envmap_physical_pars_fragment:a1,envmap_vertex:jg,fog_vertex:Qg,fog_pars_vertex:$g,fog_fragment:e1,fog_pars_fragment:t1,gradientmap_pars_fragment:n1,lightmap_pars_fragment:i1,lights_lambert_fragment:s1,lights_lambert_pars_fragment:r1,lights_pars_begin:o1,lights_toon_fragment:l1,lights_toon_pars_fragment:c1,lights_phong_fragment:u1,lights_phong_pars_fragment:h1,lights_physical_fragment:f1,lights_physical_pars_fragment:d1,lights_fragment_begin:p1,lights_fragment_maps:m1,lights_fragment_end:g1,lightprobes_pars_fragment:x1,logdepthbuf_fragment:v1,logdepthbuf_pars_fragment:y1,logdepthbuf_pars_vertex:_1,logdepthbuf_vertex:M1,map_fragment:b1,map_pars_fragment:S1,map_particle_fragment:w1,map_particle_pars_fragment:T1,metalnessmap_fragment:A1,metalnessmap_pars_fragment:E1,morphinstance_vertex:C1,morphcolor_vertex:R1,morphnormal_vertex:I1,morphtarget_pars_vertex:P1,morphtarget_vertex:L1,normal_fragment_begin:D1,normal_fragment_maps:U1,normal_pars_fragment:N1,normal_pars_vertex:F1,normal_vertex:O1,normalmap_pars_fragment:B1,clearcoat_normal_fragment_begin:z1,clearcoat_normal_fragment_maps:k1,clearcoat_pars_fragment:V1,iridescence_pars_fragment:G1,opaque_fragment:H1,packing:W1,premultiplied_alpha_fragment:X1,project_vertex:q1,dithering_fragment:Y1,dithering_pars_fragment:Z1,roughnessmap_fragment:J1,roughnessmap_pars_fragment:K1,shadowmap_pars_fragment:j1,shadowmap_pars_vertex:Q1,shadowmap_vertex:$1,shadowmask_pars_fragment:ex,skinbase_vertex:tx,skinning_pars_vertex:nx,skinning_vertex:ix,skinnormal_vertex:sx,specularmap_fragment:rx,specularmap_pars_fragment:ox,tonemapping_fragment:ax,tonemapping_pars_fragment:lx,transmission_fragment:cx,transmission_pars_fragment:ux,uv_pars_fragment:hx,uv_pars_vertex:fx,uv_vertex:dx,worldpos_vertex:px,background_vert:mx,background_frag:gx,backgroundCube_vert:xx,backgroundCube_frag:vx,cube_vert:yx,cube_frag:_x,depth_vert:Mx,depth_frag:bx,distance_vert:Sx,distance_frag:wx,equirect_vert:Tx,equirect_frag:Ax,linedashed_vert:Ex,linedashed_frag:Cx,meshbasic_vert:Rx,meshbasic_frag:Ix,meshlambert_vert:Px,meshlambert_frag:Lx,meshmatcap_vert:Dx,meshmatcap_frag:Ux,meshnormal_vert:Nx,meshnormal_frag:Fx,meshphong_vert:Ox,meshphong_frag:Bx,meshphysical_vert:zx,meshphysical_frag:kx,meshtoon_vert:Vx,meshtoon_frag:Gx,points_vert:Hx,points_frag:Wx,shadow_vert:Xx,shadow_frag:qx,sprite_vert:Yx,sprite_frag:Zx},Bs=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new So(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Ls});r.uniforms.tEquirect.value=t;let o=new yt(s,r),a=t.minFilter;return t.minFilter===Lt&&(t.minFilter=dt),new ji(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},bc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ji(1,10,null),this._boxMesh=new yt(new Wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Oi||e.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=kd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sc(i,e,t){return new Bs(i,{minFilter:Lt,generateMipmaps:e,type:dn,colorSpace:po,depthBuffer:t})}function Lr(i,e,t){return new $t({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:en,blending:Ls,depthTest:!1,depthWrite:!1})}function zd(i){return Lr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kd(i){return Lr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jx=256,Vd=256,Kx=512,xh=class{constructor(e){this._cubeMapGenerator=new bc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ea(6/r),16),Jx),a=Math.min(2*o,Vd),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Sc(o,!1,!1),n.texture.minFilter=dt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=jx());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Oi||e.mapping===$i?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ea(s),Vd),Kx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function jx(){return Lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Oe={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Mi={basic:{uniforms:an([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:an([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:an([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:an([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:an([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Ne(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:an([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:an([Oe.points,Oe.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:an([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:an([Oe.common,Oe.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:an([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:an([Oe.sprite,Oe.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:an([Oe.common,Oe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:an([Oe.lights,Oe.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Mi.physical={uniforms:an([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var _c={r:0,b:0,g:0},Qx=new Qe,ap=new nt;ap.set(-1,0,0,0,1,0,0,0,1);function $x(i,e,t,n,s,r){let o=new Ne(0),a=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function _(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Oi||x===$i||x===Ns||x===qo)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(T):w=e.get(w)}return w}function m(T){let w=T.background,x=d.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(T,x));let S=T.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==S){let P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new xh(i)),x.renderTarget=p.fromTexture(w,S,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(T){let w=!1,x=_(T);x===null?M(o,a):x&&x.isColor&&(M(x,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,w){let x=_(w);x&&x.isCubeTexture?(c===void 0&&(c=new yt(new Wn(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Os(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ap),c.material.toneMapped=ut.getTransfer(x.colorSpace)!==Mt,(u!==x||f!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new yt(new Ln(2,2),new $t({name:"BackgroundMaterial",uniforms:Os(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ut.getTransfer(x.colorSpace)!==Mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function M(T,w){T.getRGB(_c,oh(i)),t.buffers.color.setClear(_c.r,_c.g,_c.b,w,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,w=1){o.set(T),a=w,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,M(o,a)},render:g,addToRenderList:v,dispose:y}}function ev(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(F,B,O,G,ne){let se=!1,W=f(F,G,O,B);r!==W&&(r=W,c(r.object)),se=d(F,G,O,ne),se&&p(F,G,O,ne),ne!==null&&e.update(ne,i.ELEMENT_ARRAY_BUFFER),(se||o)&&(o=!1,y(F,B,O,G),ne!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function f(F,B,O,G){let ne=G.wireframe===!0,se=n[B.id];se===void 0&&(se={},n[B.id]=se);let W=F.isInstancedMesh===!0?F.id:0,Q=se[W];Q===void 0&&(Q={},se[W]=Q);let K=Q[O.id];K===void 0&&(K={},Q[O.id]=K);let re=K[ne];return re===void 0&&(re=h(l()),K[ne]=re),re}function h(F){let B=[],O=[],G=[];for(let ne=0;ne<t;ne++)B[ne]=0,O[ne]=0,G[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:O,attributeDivisors:G,object:F,attributes:{},index:null}}function d(F,B,O,G){let ne=r.attributes,se=B.attributes,W=0,Q=O.getAttributes();for(let K in Q)if(Q[K].location>=0){let oe=ne[K],ce=se[K];if(ce===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(ce=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(ce=F.instanceColor)),oe===void 0||oe.attribute!==ce||ce&&oe.data!==ce.data)return!0;W++}return r.attributesNum!==W||r.index!==G}function p(F,B,O,G){let ne={},se=B.attributes,W=0,Q=O.getAttributes();for(let K in Q)if(Q[K].location>=0){let oe=se[K];oe===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(oe=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(oe=F.instanceColor));let ce={};ce.attribute=oe,oe&&oe.data&&(ce.data=oe.data),ne[K]=ce,W++}r.attributes=ne,r.attributesNum=W,r.index=G}function _(){let F=r.newAttributes;for(let B=0,O=F.length;B<O;B++)F[B]=0}function m(F){g(F,0)}function g(F,B){let O=r.newAttributes,G=r.enabledAttributes,ne=r.attributeDivisors;O[F]=1,G[F]===0&&(i.enableVertexAttribArray(F),G[F]=1),ne[F]!==B&&(i.vertexAttribDivisor(F,B),ne[F]=B)}function v(){let F=r.newAttributes,B=r.enabledAttributes;for(let O=0,G=B.length;O<G;O++)B[O]!==F[O]&&(i.disableVertexAttribArray(O),B[O]=0)}function M(F,B,O,G,ne,se,W){W===!0?i.vertexAttribIPointer(F,B,O,ne,se):i.vertexAttribPointer(F,B,O,G,ne,se)}function y(F,B,O,G){_();let ne=G.attributes,se=O.getAttributes(),W=B.defaultAttributeValues;for(let Q in se){let K=se[Q];if(K.location>=0){let re=ne[Q];if(re===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(re=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(re=F.instanceColor)),re!==void 0){let oe=re.normalized,ce=re.itemSize,be=e.get(re);if(be===void 0)continue;let te=be.buffer,pe=be.type,we=be.bytesPerElement,fe=pe===i.INT||pe===i.UNSIGNED_INT||re.gpuType===Fl;if(re.isInterleavedBufferAttribute){let ye=re.data,Ae=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,Be=re.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Fe=0;Fe<K.locationSize;Fe++)g(K.location+Fe,ye.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Fe=0;Fe<K.locationSize;Fe++)m(K.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Fe=0;Fe<K.locationSize;Fe++)M(K.location+Fe,ce/K.locationSize,pe,oe,Ae*we,(Be+ce/K.locationSize*Fe)*we,fe)}else{if(re.isInstancedBufferAttribute){for(let ye=0;ye<K.locationSize;ye++)g(K.location+ye,re.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ye=0;ye<K.locationSize;ye++)m(K.location+ye);i.bindBuffer(i.ARRAY_BUFFER,te);for(let ye=0;ye<K.locationSize;ye++)M(K.location+ye,ce/K.locationSize,pe,oe,ce*we,ce/K.locationSize*ye*we,fe)}}else if(W!==void 0){let oe=W[Q];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(K.location,oe);break;case 3:i.vertexAttrib3fv(K.location,oe);break;case 4:i.vertexAttrib4fv(K.location,oe);break;default:i.vertexAttrib1fv(K.location,oe)}}}}v()}function T(){P();for(let F in n){let B=n[F];for(let O in B){let G=B[O];for(let ne in G){let se=G[ne];for(let W in se)u(se[W].object),delete se[W];delete G[ne]}}delete n[F]}}function w(F){if(n[F.id]===void 0)return;let B=n[F.id];for(let O in B){let G=B[O];for(let ne in G){let se=G[ne];for(let W in se)u(se[W].object),delete se[W];delete G[ne]}}delete n[F.id]}function x(F){for(let B in n){let O=n[B];for(let G in O){let ne=O[G];if(ne[F.id]===void 0)continue;let se=ne[F.id];for(let W in se)u(se[W].object),delete se[W];delete ne[F.id]}}}function S(F){for(let B in n){let O=n[B],G=F.isInstancedMesh===!0?F.id:0,ne=O[G];if(ne!==void 0){for(let se in ne){let W=ne[se];for(let Q in W)u(W[Q].object),delete W[Q];delete ne[se]}delete O[G],Object.keys(O).length===0&&delete n[B]}}}function P(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function tv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function nv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Sn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Kt&&x!==on&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:T,samples:w}}function iv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Rn,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=u(p,h,M,d);for(let T=0;T!==M;++T)y[T]=t[T];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=d;M!==_;++M,y+=4)o.copy(f[M]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Gd=256,sv=3,rv=20,lp=256,cp=16,ov=3,av=new H,lv=new Ne,wc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=av}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(lv));let m=new ji(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gd,ea(e))}_fromTexture(e,t){e.mapping===Oi||e.mapping===$i?this._setSize(e.image.length===0?Gd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sc(e,!1,!1),n=Math.log2(e)-sv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cv(),this._integrationMaterial=uv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ov)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(lp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function cv(){return Lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lp}u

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
	`)}function uv(){return Lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cp}},`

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
	`)}function hv(){return Lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rv}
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
	`)}function fv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Ns||d===qo)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new Bs(p.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Ns||d===qo,_=d===Oi||d===$i;if(p||_){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new wc(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new wc(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===Ns?h.mapping=Oi:d===qo&&(h.mapping=$i),h}function l(h){let d=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function dv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Vn("WebGLRenderer: "+n+" extension not supported."),s}}}function pv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,M=m.count>=65535?yr:mi,y=new M(Math.ceil(v/3)*6,1),T=y.array;if(_!==null){let x=_.array;g=_.version;for(let S=0,P=0;S<v;S+=3){let I=x[S+0],F=x[S+1],B=x[S+2];T[P++]=I,T[P++]=F,T[P++]=F,T[P++]=B,T[P++]=B,T[P++]=I}}else{g=m.version;for(let x=0,S=0;x<v;x+=3){let P=x+0,I=x+1,F=x+2;T[S++]=P,T[S++]=I,T[S++]=I,T[S++]=F,T[S++]=F,T[S++]=P}}y.version=g;let w=r.get(p);w&&e.remove(w),r.set(p,y)}function h(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function mv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=h[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function gv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xv(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let y=a.attributes.position.count*M,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*T*4*f),x=new vo(w,y,T,f);x.type=on,x.needsUpdate=!0;let S=M*4;for(let I=0;I<f;I++){let F=m[I],B=g[I],O=v[I],G=y*T*4*I;for(let ne=0;ne<F.count;ne++){let se=ne*S;d===!0&&(s.fromBufferAttribute(F,ne),w[G+se+0]=s.x,w[G+se+1]=s.y,w[G+se+2]=s.z,w[G+se+3]=0),p===!0&&(s.fromBufferAttribute(B,ne),w[G+se+4]=s.x,w[G+se+5]=s.y,w[G+se+6]=s.z,w[G+se+7]=0),_===!0&&(s.fromBufferAttribute(O,ne),w[G+se+8]=s.x,w[G+se+9]=s.y,w[G+se+10]=s.z,w[G+se+11]=O.itemSize===4?s.w:1)}}h={count:f,texture:x,size:new Ie(y,T)},n.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function vv(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var yv={[Ou]:"LINEAR_TONE_MAPPING",[Bu]:"REINHARD_TONE_MAPPING",[zu]:"CINEON_TONE_MAPPING",[Xo]:"ACES_FILMIC_TONE_MAPPING",[Vu]:"AGX_TONE_MAPPING",[Gu]:"NEUTRAL_TONE_MAPPING",[ku]:"CUSTOM_TONE_MAPPING"};function _v(i,e,t,n,s,r){let o=new Qt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new ht;u.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new He([0,2,0,0,2,0],2));let f=new yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new yt(u,f),d=new Is(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,M=[],y=!1,T=performance.now();this.setSize=function(w,x){o.setSize(w,x),a!==null&&a.setSize(w,x),l!==null&&l.setSize(w,x);for(let S=0;S<M.length;S++){let P=M[S];P.setSize&&P.setSize(w,x)}},this.setEffects=function(w){M=w,y=M.length>0&&M[0].isRenderPass===!0;let x=o.width,S=o.height;M.length>0&&a===null&&(a=new Qt(x,S,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new Qt(x,S,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&M.some(I=>I.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new oi(x,S),r===!0&&(c.format=vi,c.type=Fs)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let I=0;I<M.length;I++){let F=M[I];F.setSize&&F.setSize(x,S),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===Xn&&M.length===0)return!1;if(v=x,x!==null){let S=x.width,P=x.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return y===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Xn,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),S=(x-T)/1e3;T=x;let P=o,I=a;for(let F=0;F<M.length;F++){let B=M[F];B.enabled!==!1&&(B.render(w,I,P,S),B.needsSwap!==!1&&(P=I,I=I===a?l:a))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,f.defines={},ut.getTransfer(p)===Mt&&(f.defines.SRGB_TRANSFER="");let F=yv[_];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(v),w.render(h,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var up=new fn,hp=new oi(1,1),fp=new wo(1),dp=new vo,pp=new qi,mp=new So,Hd=[],Wd=[],Xd=new Float32Array(16),qd=new Float32Array(9),Yd=new Float32Array(4);function Dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hd[s];if(r===void 0&&(r=new Float32Array(s),Hd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tc(i,e){let t=Wd[e];t===void 0&&(t=new Int32Array(e),Wd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function Tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Yd.set(n),i.uniformMatrix2fv(this.addr,!1,Yd),Zt(t,n)}}function Av(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;qd.set(n),i.uniformMatrix3fv(this.addr,!1,qd),Zt(t,n)}}function Ev(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Xd.set(n),i.uniformMatrix4fv(this.addr,!1,Xd),Zt(t,n)}}function Cv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function Lv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function Ac(i){return i.version===0&&(i.compareFunction=$u,i.needsUpdate=!0),i}function Fv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ac(hp):r=up,t.setTexture2D(e||r,s)}function Ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pp,s)}function Bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ac(fp):r=mp,t.setTextureCube(e||r,s)}function zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dp,s)}function kv(i){switch(i){case 5126:return Mv;case 35664:return bv;case 35665:return Sv;case 35666:return wv;case 35674:return Tv;case 35675:return Av;case 35676:return Ev;case 5124:case 35670:return Cv;case 35667:case 35671:return Rv;case 35668:case 35672:return Iv;case 35669:case 35673:return Pv;case 5125:return Lv;case 36294:return Dv;case 36295:return Uv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Ov;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return zv}}function Vv(i,e){i.uniform1fv(this.addr,e)}function Gv(i,e){let t=Dr(e,this.size,2);i.uniform2fv(this.addr,t)}function Hv(i,e){let t=Dr(e,this.size,3);i.uniform3fv(this.addr,t)}function Wv(i,e){let t=Dr(e,this.size,4);i.uniform4fv(this.addr,t)}function Xv(i,e){let t=Dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qv(i,e){let t=Dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yv(i,e){let t=Dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zv(i,e){i.uniform1iv(this.addr,e)}function Jv(i,e){i.uniform2iv(this.addr,e)}function Kv(i,e){i.uniform3iv(this.addr,e)}function jv(i,e){i.uniform4iv(this.addr,e)}function Qv(i,e){i.uniform1uiv(this.addr,e)}function $v(i,e){i.uniform2uiv(this.addr,e)}function e2(i,e){i.uniform3uiv(this.addr,e)}function t2(i,e){i.uniform4uiv(this.addr,e)}function n2(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ac(hp):o=up;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function i2(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||pp,r[o])}function s2(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ac(fp):o=mp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function r2(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dp,r[o])}function o2(i){switch(i){case 5126:return Vv;case 35664:return Gv;case 35665:return Hv;case 35666:return Wv;case 35674:return Xv;case 35675:return qv;case 35676:return Yv;case 5124:case 35670:return Zv;case 35667:case 35671:return Jv;case 35668:case 35672:return Kv;case 35669:case 35673:return jv;case 5125:return Qv;case 36294:return $v;case 36295:return e2;case 36296:return t2;case 35678:case 36198:case 36298:case 36306:case 35682:return n2;case 35679:case 36299:case 36307:return i2;case 35680:case 36300:case 36308:case 36293:return s2;case 36289:case 36303:case 36311:case 36292:return r2}}var vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kv(t.type)}},yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o2(t.type)}},_h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},mh=/(\w+)(\])?(\[|\.)?/g;function Zd(i,e){i.seq.push(e),i.map[e.id]=e}function a2(i,e,t){let n=i.name,s=n.length;for(mh.lastIndex=0;;){let r=mh.exec(n),o=mh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Zd(t,c===void 0?new vh(a,i,e):new yh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new _h(a),Zd(t,f)),t=f}}}var Ir=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);a2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Jd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var l2=37297,c2=0;function u2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Kd=new nt;function h2(i){ut._getMatrix(Kd,ut.workingColorSpace,i);let e=`mat3( ${Kd.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case mo:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+u2(i.getShaderSource(e),a)}else return r}function f2(i,e){let t=h2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var d2={[Ou]:"Linear",[Bu]:"Reinhard",[zu]:"Cineon",[Xo]:"ACESFilmic",[Vu]:"AgX",[Gu]:"Neutral",[ku]:"Custom"};function p2(i,e){let t=d2[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Mc=new H;function m2(){ut.getLuminanceCoefficients(Mc);let i=Mc.x.toFixed(4),e=Mc.y.toFixed(4),t=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function x2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function v2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function na(i){return i!==""}function Qd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $d(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var y2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(i){return i.replace(y2,_2)}function _2(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mh(t)}var M2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(i){return i.replace(M2,b2)}function b2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var S2={[Fi]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function w2(i){return S2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var T2={[$i]:"ENVMAP_MODE_REFRACTION"};function A2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":T2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var E2={[Ul]:"ENVMAP_BLENDING_MULTIPLY",[md]:"ENVMAP_BLENDING_MIX",[gd]:"ENVMAP_BLENDING_ADD"};function C2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":E2[i.combine]||"ENVMAP_BLENDING_NONE"}function R2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=w2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=A2(t),f=C2(t),h=g2(t),d=x2(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(na).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(na).join(`
`),m.length>0&&(m+=`
`)):(_=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),m=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?rt.tonemapping_pars_fragment:"",t.toneMapping!==Xn?p2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,f2("linearToOutputTexel",t.outputColorSpace),m2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(na).join(`
`)),o=Mh(o),o=Qd(o,t),o=$d(o,t),a=Mh(a),a=Qd(a,t),a=$d(a,t),o=ep(o),a=ep(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+o,M=g+m+a,y=Jd(s,s.VERTEX_SHADER,v),T=Jd(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(I){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(y)||"",O=s.getShaderInfoLog(T)||"",G=F.trim(),ne=B.trim(),se=O.trim(),W=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,T);else{let K=jd(s,y,"vertex"),re=jd(s,T,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+K+`
`+re)}else G!==""?je("WebGLProgram: Program Info Log:",G):(ne===""||se==="")&&(Q=!1);Q&&(I.diagnostics={runnable:W,programLog:G,vertexShader:{log:ne,prefix:_},fragmentShader:{log:se,prefix:m}})}s.deleteShader(y),s.deleteShader(T),x=new Ir(s,p),S=v2(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,l2)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var I2=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sh(e),t.set(e,n)),n}},Sh=class{constructor(e){this.id=I2++,this.code=e,this.usedTimes=0}};function P2(i){return i===es||i===jo||i===Qo}function L2(i,e,t,n,s,r){let o=new gr,a=new bh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,P,I,F,B){let O=I.fog,G=F.geometry,ne=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,se=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||ne,se),Q=h[x.type],K=n.precision;x.precision!==null&&(K=n.getMaxPrecision(x.precision),K!==x.precision&&je("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));let re=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,oe=re!==void 0?re.length:0,ce=0;G.morphAttributes.position!==void 0&&(ce=1),G.morphAttributes.normal!==void 0&&(ce=2),G.morphAttributes.color!==void 0&&(ce=3);let be,te,pe,we;if(Q){let Le=Mi[Q];be=Le.vertexShader,te=Le.fragmentShader}else{be=x.vertexShader,te=x.fragmentShader;let Le=a.getVertexShaderStage(x),tt=a.getFragmentShaderStage(x);a.update(x,Le,tt),pe=Le.id,we=tt.id}let fe=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),Ae=F.isInstancedMesh===!0,Be=F.isBatchedMesh===!0,Fe=!!x.map,ke=!!x.matcap,Ve=!!W,Re=Ve&&W.isPMREMTexture===!0,ot=!!x.aoMap,it=!!x.lightMap,ft=!!x.bumpMap&&x.wireframe===!1,j=!!x.normalMap,xe=!!x.displacementMap,ge=!!x.emissiveMap,Pe=!!x.metalnessMap,Ce=!!x.roughnessMap,J=x.anisotropy>0,E=x.clearcoat>0,ae=x.diffuseRoughness>0,V=x.dispersion>0,Z=x.retroreflectivity>0,k=x.iridescence>0,ie=x.sheen>0,U=x.transmission>0,N=J&&!!x.anisotropyMap,A=E&&!!x.clearcoatMap,b=E&&!!x.clearcoatNormalMap,C=E&&!!x.clearcoatRoughnessMap,D=ae&&!!x.diffuseRoughnessMap,z=k&&!!x.iridescenceMap,X=k&&!!x.iridescenceThicknessMap,q=ie&&!!x.sheenColorMap,Y=ie&&!!x.sheenRoughnessMap,$=!!x.specularMap,de=!!x.specularColorMap,Te=!!x.specularIntensityMap,L=U&&!!x.transmissionMap,he=U&&!!x.thicknessMap,_e=!!x.gradientMap,Se=!!x.alphaMap,Me=x.alphaTest>0,Ee=!!x.alphaHash,We=!!x.extensions,ve=Xn;x.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(ve=i.toneMapping);let Ze=Re?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ge={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:be,fragmentShader:te,defines:x.defines,customVertexShaderID:pe,customFragmentShaderID:we,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:Be,batchingColor:Be&&F._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&F.instanceColor!==null,instancingMorph:Ae&&F.morphTexture!==null,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Fe,matcap:ke,envMap:Ve,envMapMode:Ve&&W.mapping,envMapPMREM:Re,envMapMaxLod:Re?Ze.length-1:null,envMapSize:Re?Ze[0].width:null,aoMap:ot,lightMap:it,bumpMap:ft,normalMap:j,displacementMap:xe,emissiveMap:ge,normalMapObjectSpace:j&&x.normalMapType===_d,normalMapTangentSpace:j&&x.normalMapType===$o,packedNormalMap:j&&x.normalMapType===$o&&P2(x.normalMap.format),metalnessMap:Pe,roughnessMap:Ce,anisotropy:J,anisotropyMap:N,clearcoat:E,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:C,diffuseRoughness:ae,diffuseRoughnessMap:D,dispersion:V,retroreflection:Z,iridescence:k,iridescenceMap:z,iridescenceThicknessMap:X,sheen:ie,sheenColorMap:q,sheenRoughnessMap:Y,specularMap:$,specularColorMap:de,specularIntensityMap:Te,transmission:U,transmissionMap:L,thicknessMap:he,gradientMap:_e,opaque:x.transparent===!1&&x.blending===Cr&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:Me,alphaHash:Ee,combine:x.combine,mapUv:Fe&&d(x.map.channel),aoMapUv:ot&&d(x.aoMap.channel),lightMapUv:it&&d(x.lightMap.channel),bumpMapUv:ft&&d(x.bumpMap.channel),normalMapUv:j&&d(x.normalMap.channel),displacementMapUv:xe&&d(x.displacementMap.channel),emissiveMapUv:ge&&d(x.emissiveMap.channel),metalnessMapUv:Pe&&d(x.metalnessMap.channel),roughnessMapUv:Ce&&d(x.roughnessMap.channel),anisotropyMapUv:N&&d(x.anisotropyMap.channel),clearcoatMapUv:A&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:C&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:D&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:z&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:X&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:q&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(x.sheenRoughnessMap.channel),specularMapUv:$&&d(x.specularMap.channel),specularColorMapUv:de&&d(x.specularColorMap.channel),specularIntensityMapUv:Te&&d(x.specularIntensityMap.channel),transmissionMapUv:L&&d(x.transmissionMap.channel),thicknessMapUv:he&&d(x.thicknessMap.channel),alphaMapUv:Se&&d(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(j||J),vertexNormals:!!G.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(Fe||Se),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||G.attributes.normal===void 0&&j===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ce,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:Fe&&x.map.isVideoTexture===!0&&ut.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:ge&&x.emissiveMap.isVideoTexture===!0&&ut.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===qt,flipSided:x.side===en,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:We&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&x.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let S=h[x.type],P;if(S){let I=Mi[S];P=yc.clone(I.uniforms)}else P=x.uniforms;return P}function M(x,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new R2(i,S,x,s),c.push(P),u.set(S,P)),P}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:w}}function D2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function U2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function np(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ip(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,_,m,g){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:g},i[e]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=p,v.materialVariant=o(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=m,v.group=g),e++,v}function l(h,d,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let M=a(h,d,p,_,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(h,d,p,_,m,g){let v=a(h,d,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,d){t.length>1&&t.sort(h||U2),n.length>1&&n.sort(d||np),s.length>1&&s.sort(d||np)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function N2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ip,i.set(n,[o])):s>=r.length?(o=new ip,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function F2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Ne};break;case"SpotLight":t={position:new H,direction:new H,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function O2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var B2=0;function z2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function k2(i){let e=new F2,t=O2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new Qe,o=new Qe;function a(c){let u=0,f=0,h=0,d=0,p=0,_=0,m=0,g=0,v=0,M=0,y=0,T=0,w=0,x=0,S=0,P=0;c.sort(z2);for(let F=0,B=c.length;F<B;F++){let O=c[F],G=O.color,ne=O.intensity,se=O.distance,W=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===es?W=O.shadow.map.texture:W=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=G.r*ne,f+=G.g*ne,h+=G.b*ne;else if(O.isSunLight){let Q=e.get(O);if(Q.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let K=O.shadow,re=t.get(O);re.shadowIntensity=K.intensity,re.shadowBias=K.bias,re.shadowNormalBias=K.normalBias,re.shadowRadius=K.radius,re.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=re,n.sunShadowMap[p]=W;let oe=K.getViewportCount();for(let ce=0;ce<oe;ce++)n.sunShadowMatrix[_+ce]=K.getMatrix(ce),n.sunShadowCascade[_+ce]=K._cascadeData[ce];_+=oe,p++}n.sun[d]=Q,d++}else if(O.isDirectionalLight){let Q=e.get(O);if(Q.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let K=O.shadow,re=t.get(O);re.shadowIntensity=K.intensity,re.shadowBias=K.bias,re.shadowNormalBias=K.normalBias,re.shadowRadius=K.radius,re.shadowMapSize=K.mapSize,n.directionalShadow[m]=re,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=O.shadow.matrix,T++}n.directional[m]=Q,m++}else if(O.isSpotLight){let Q=e.get(O);Q.position.setFromMatrixPosition(O.matrixWorld),Q.color.copy(G).multiplyScalar(ne),Q.distance=se,Q.coneCos=Math.cos(O.angle),Q.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),Q.decay=O.decay,n.spot[v]=Q;let K=O.shadow;if(O.map&&(n.spotLightMap[S]=O.map,S++,K.updateMatrices(O),O.castShadow&&P++),n.spotLightMatrix[v]=K.matrix,O.castShadow){let re=t.get(O);re.shadowIntensity=K.intensity,re.shadowBias=K.bias,re.shadowNormalBias=K.normalBias,re.shadowRadius=K.radius,re.shadowMapSize=K.mapSize,n.spotShadow[v]=re,n.spotShadowMap[v]=W,x++}v++}else if(O.isRectAreaLight){let Q=e.get(O);Q.color.copy(G).multiplyScalar(ne),Q.halfWidth.set(O.width*.5,0,0),Q.halfHeight.set(0,O.height*.5,0),n.rectArea[M]=Q,M++}else if(O.isPointLight){let Q=e.get(O);if(Q.color.copy(O.color).multiplyScalar(O.intensity),Q.distance=O.distance,Q.decay=O.decay,O.castShadow){let K=O.shadow,re=t.get(O);re.shadowIntensity=K.intensity,re.shadowBias=K.bias,re.shadowNormalBias=K.normalBias,re.shadowRadius=K.radius,re.shadowMapSize=K.mapSize,re.shadowCameraNear=K.camera.near,re.shadowCameraFar=K.camera.far,n.pointShadow[g]=re,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=O.shadow.matrix,w++}n.point[g]=Q,g++}else if(O.isHemisphereLight){let Q=e.get(O);Q.skyColor.copy(O.color).multiplyScalar(ne),Q.groundColor.copy(O.groundColor).multiplyScalar(ne),n.hemi[y]=Q,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==M||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==T||I.numPointShadows!==w||I.numSpotShadows!==x||I.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,I.sunLength=d,I.directionalLength=m,I.pointLength=g,I.spotLength=v,I.rectAreaLength=M,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=T,I.numPointShadows=w,I.numSpotShadows=x,I.numSpotMaps=S,n.version=B2++)}function l(c,u){let f=0,h=0,d=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),h++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function sp(i){let e=new k2(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function V2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new sp(i),e.set(s,[a])):r>=o.length?(a=new sp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var G2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H2=`uniform sampler2D shadow_pass;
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
}`,W2=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],X2=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],rp=new Qe,ta=new H,gh=new H;function q2(i,e,t){let n=new Hn,s=new Ie,r=new Ie,o=new gt,a=new _l,l=new Ml,c={},u=t.maxTextureSize,f={[Qi]:en,[en]:Qi,[qt]:qt},h=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:G2,fragmentShader:H2}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new ht;p.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new yt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fi;let g=this.type;this.render=function(w,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Kf&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fi);let P=i.getRenderTarget(),I=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ls),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let O=g!==this.type;O&&x.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(ne=>ne.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,ne=w.length;G<ne;G++){let se=w[G],W=se.shadow;if(W===void 0){je("WebGLShadowMap:",se,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let Q=W.getFrameExtents();s.multiply(Q),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,W.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=K,W.map===null||O===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Er){if(se.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Qt(s.x,s.y,{format:es,type:dn,minFilter:dt,magFilter:dt,generateMipmaps:!1}),W.map.texture.name=se.name+".shadowMap",W.map.depthTexture=new oi(s.x,s.y,on),W.map.depthTexture.name=se.name+".shadowMapDepth",W.map.depthTexture.format=di,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ut,W.map.depthTexture.magFilter=Ut}else se.isPointLight?(W.map=new Bs(s.x),W.map.depthTexture=new wo(s.x,Un)):(W.map=new Qt(s.x,s.y),W.map.depthTexture=new oi(s.x,s.y,Un)),W.map.depthTexture.name=se.name+".shadowMap",W.map.depthTexture.format=di,this.type===Fi?(W.map.depthTexture.compareFunction=K?Qu:ju,W.map.depthTexture.minFilter=dt,W.map.depthTexture.magFilter=dt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ut,W.map.depthTexture.magFilter=Ut);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let re=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();se.isPointLight!==!0&&W.updateMatrices(se,S);let oe=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let ce=0;ce<re;ce++){let be=W.getCamera(ce);if(se.isPointLight){let te=W.camera,pe=W.matrix,we=se.distance||te.far;we!==te.far&&(te.far=we,te.updateProjectionMatrix()),ta.setFromMatrixPosition(se.matrixWorld),te.position.copy(ta),gh.copy(te.position),gh.add(W2[ce]),te.up.copy(X2[ce]),te.lookAt(gh),te.updateMatrixWorld(),pe.makeTranslation(-ta.x,-ta.y,-ta.z),rp.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),W._frustum.setFromProjectionMatrix(rp,te.coordinateSystem,te.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(W.map),i.clear());let te=W.getViewport(ce);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),B.viewport(o)}n=W.getFrustum(ce),y(x,S,be,se,oe,this.type)}W.isPointLightShadow!==!0&&this.type===Er&&v(W,S),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,I,F)};function v(w,x){let S=e.update(_);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Qt(s.x,s.y,{format:es,type:dn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,S,h,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,S,d,_,null)}function M(w,x,S,P){let I=null,F=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)I=F;else if(I=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=I.uuid,O=x.uuid,G=c[B];G===void 0&&(G={},c[B]=G);let ne=G[O];ne===void 0&&(ne=I.clone(),G[O]=ne,x.addEventListener("dispose",T)),I=ne}if(I.visible=x.visible,I.wireframe=x.wireframe,P===Er?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:f[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=i.properties.get(I);B.light=S}return I}function y(w,x,S,P,I,F){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===Er)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let G=e.update(w),ne=w.material;if(Array.isArray(ne)){let se=G.groups;for(let W=0,Q=se.length;W<Q;W++){let K=se[W],re=ne[K.materialIndex];if(re&&re.visible){let oe=M(w,re,P,F);w.onBeforeShadow(i,w,x,S,G,oe,K),i.renderBufferDirect(S,null,G,oe,w,K),w.onAfterShadow(i,w,x,S,G,oe,K)}}}else if(ne.visible){let se=M(w,ne,P,F);w.onBeforeShadow(i,w,x,S,G,se,null),i.renderBufferDirect(S,null,G,se,w,null),w.onAfterShadow(i,w,x,S,G,se,null)}}let O=w.children;for(let G=0,ne=O.length;G<ne;G++)y(O[G],x,S,P,I,F)}function T(w){w.target.removeEventListener("dispose",T);for(let S in c){let P=c[S],I=w.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function Y2(i,e){function t(){let L=!1,he=new gt,_e=null,Se=new gt(0,0,0,0);return{setMask:function(Me){_e!==Me&&!L&&(i.colorMask(Me,Me,Me,Me),_e=Me)},setLocked:function(Me){L=Me},setClear:function(Me,Ee,We,ve,Ze){Ze===!0&&(Me*=ve,Ee*=ve,We*=ve),he.set(Me,Ee,We,ve),Se.equals(he)===!1&&(i.clearColor(Me,Ee,We,ve),Se.copy(he))},reset:function(){L=!1,_e=null,Se.set(-1,0,0,0)}}}function n(){let L=!1,he=!1,_e=null,Se=null,Me=null;return{setReversed:function(Ee){if(he!==Ee){let We=e.get("EXT_clip_control");Ee?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),he=Ee;let ve=Me;Me=null,this.setClear(ve)}},getReversed:function(){return he},setTest:function(Ee){Ee?ye(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(Ee){_e!==Ee&&!L&&(i.depthMask(Ee),_e=Ee)},setFunc:function(Ee){if(he&&(Ee=Id[Ee]),Se!==Ee){switch(Ee){case nl:i.depthFunc(i.NEVER);break;case il:i.depthFunc(i.ALWAYS);break;case sl:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case rl:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case al:i.depthFunc(i.GREATER);break;case ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Ee}},setLocked:function(Ee){L=Ee},setClear:function(Ee){Me!==Ee&&(Me=Ee,he&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){L=!1,_e=null,Se=null,Me=null,he=!1}}}function s(){let L=!1,he=null,_e=null,Se=null,Me=null,Ee=null,We=null,ve=null,Ze=null;return{setTest:function(Ge){L||(Ge?ye(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(Ge){he!==Ge&&!L&&(i.stencilMask(Ge),he=Ge)},setFunc:function(Ge,Le,tt){(_e!==Ge||Se!==Le||Me!==tt)&&(i.stencilFunc(Ge,Le,tt),_e=Ge,Se=Le,Me=tt)},setOp:function(Ge,Le,tt){(Ee!==Ge||We!==Le||ve!==tt)&&(i.stencilOp(Ge,Le,tt),Ee=Ge,We=Le,ve=tt)},setLocked:function(Ge){L=Ge},setClear:function(Ge){Ze!==Ge&&(i.clearStencil(Ge),Ze=Ge)},reset:function(){L=!1,he=null,_e=null,Se=null,Me=null,Ee=null,We=null,ve=null,Ze=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,T=null,w=null,x=null,S=new Ne(0,0,0),P=0,I=!1,F=null,B=null,O=null,G=null,ne=null,se=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(K)[1]),W=Q>=1):K.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),W=Q>=2);let re=null,oe={},ce=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),te=new gt().fromArray(ce),pe=new gt().fromArray(be);function we(L,he,_e,Se){let Me=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(L,Ee),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<_e;We++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(he+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return Ee}let fe={};fe[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(i.DEPTH_TEST),o.setFunc(hr),j(!1),xe(Lu),ye(i.CULL_FACE),it(Ls);function ye(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Ae(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Be(L,he){return L===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===he&&h[i.READ_FRAMEBUFFER]===he?!1:(i.bindFramebuffer(i.FRAMEBUFFER,he),h[i.DRAW_FRAMEBUFFER]=he,h[i.READ_FRAMEBUFFER]=he,!0):h[L]===he?!1:(i.bindFramebuffer(L,he),h[L]=he,!0)}function Fe(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),h[L]||null}function ke(L,he){let _e=p,Se=!1;if(L){_e=d.get(he),_e===void 0&&(_e=[],d.set(he,_e));let Me=L.textures;if(_e.length!==Me.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,We=Me.length;Ee<We;Ee++)_e[Ee]=i.COLOR_ATTACHMENT0+Ee;_e.length=Me.length,Se=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Se=!0);Se&&i.drawBuffers(_e)}function Ve(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let Re={[Us]:i.FUNC_ADD,[Qf]:i.FUNC_SUBTRACT,[$f]:i.FUNC_REVERSE_SUBTRACT};Re[ed]=i.MIN,Re[td]=i.MAX;let ot={[nd]:i.ZERO,[id]:i.ONE,[sd]:i.SRC_COLOR,[Nu]:i.SRC_ALPHA,[ud]:i.SRC_ALPHA_SATURATE,[ld]:i.DST_COLOR,[od]:i.DST_ALPHA,[rd]:i.ONE_MINUS_SRC_COLOR,[Fu]:i.ONE_MINUS_SRC_ALPHA,[cd]:i.ONE_MINUS_DST_COLOR,[ad]:i.ONE_MINUS_DST_ALPHA,[hd]:i.CONSTANT_COLOR,[fd]:i.ONE_MINUS_CONSTANT_COLOR,[dd]:i.CONSTANT_ALPHA,[pd]:i.ONE_MINUS_CONSTANT_ALPHA};function it(L,he,_e,Se,Me,Ee,We,ve,Ze,Ge){if(L===Ls){m===!0&&(Ae(i.BLEND),m=!1);return}if(m===!1&&(ye(i.BLEND),m=!0),L!==jf){if(L!==g||Ge!==I){if((v!==Us||T!==Us)&&(i.blendEquation(i.FUNC_ADD),v=Us,T=Us),Ge)switch(L){case Cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ds:i.blendFunc(i.ONE,i.ONE);break;case Du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",L);break}else switch(L){case Cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Du:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uu:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",L);break}M=null,y=null,w=null,x=null,S.set(0,0,0),P=0,g=L,I=Ge}return}Me=Me||he,Ee=Ee||_e,We=We||Se,(he!==v||Me!==T)&&(i.blendEquationSeparate(Re[he],Re[Me]),v=he,T=Me),(_e!==M||Se!==y||Ee!==w||We!==x)&&(i.blendFuncSeparate(ot[_e],ot[Se],ot[Ee],ot[We]),M=_e,y=Se,w=Ee,x=We),(ve.equals(S)===!1||Ze!==P)&&(i.blendColor(ve.r,ve.g,ve.b,Ze),S.copy(ve),P=Ze),g=L,I=!1}function ft(L,he){L.side===qt?Ae(i.CULL_FACE):ye(i.CULL_FACE);let _e=L.side===en;he&&(_e=!_e),j(_e),L.blending===Cr&&L.transparent===!1?it(Ls):it(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let Se=L.stencilWrite;a.setTest(Se),Se&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Pe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ye(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(L){F!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),F=L)}function xe(L){L!==Zf?(ye(i.CULL_FACE),L!==B&&(L===Lu?i.cullFace(i.BACK):L===Jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),B=L}function ge(L){L!==O&&(W&&i.lineWidth(L),O=L)}function Pe(L,he,_e){L?(ye(i.POLYGON_OFFSET_FILL),(G!==he||ne!==_e)&&(G=he,ne=_e,o.getReversed()&&(he=-he,_e=-_e),i.polygonOffset(he,_e))):Ae(i.POLYGON_OFFSET_FILL)}function Ce(L){L?ye(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function J(L){L===void 0&&(L=i.TEXTURE0+se-1),re!==L&&(i.activeTexture(L),re=L)}function E(L,he,_e){_e===void 0&&(re===null?_e=i.TEXTURE0+se-1:_e=re);let Se=oe[_e];Se===void 0&&(Se={type:void 0,texture:void 0},oe[_e]=Se),(Se.type!==L||Se.texture!==he)&&(re!==_e&&(i.activeTexture(_e),re=_e),i.bindTexture(L,he||fe[L]),Se.type=L,Se.texture=he)}function ae(){let L=oe[re];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function V(){try{i.compressedTexImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function k(){try{i.texSubImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function ie(){try{i.texSubImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function U(){try{i.compressedTexSubImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function N(){try{i.compressedTexSubImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function A(){try{i.texStorage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function b(){try{i.texStorage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function C(){try{i.texImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function D(){try{i.texImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function z(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function X(L,he){f[L]!==he&&(i.pixelStorei(L,he),f[L]=he)}function q(L){te.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),te.copy(L))}function Y(L){pe.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),pe.copy(L))}function $(L,he){let _e=c.get(he);_e===void 0&&(_e=new WeakMap,c.set(he,_e));let Se=_e.get(L);Se===void 0&&(Se=i.getUniformBlockIndex(he,L.name),i.uniformBlockBinding(he,Se,Se),_e.set(L,Se))}function de(L,he,_e){let Me=c.get(he).get(L);l[Me]!==_e&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,_e),l[Me]=_e)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},re=null,oe={},h={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,T=null,w=null,x=null,S=new Ne(0,0,0),P=0,I=!1,F=null,B=null,O=null,G=null,ne=null,te.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ye,disable:Ae,bindFramebuffer:Be,getBoundFramebuffer:Fe,drawBuffers:ke,useProgram:Ve,setBlending:it,setMaterial:ft,setFlipSided:j,setCullFace:xe,setLineWidth:ge,setPolygonOffset:Pe,setScissorTest:Ce,activeTexture:J,bindTexture:E,unbindTexture:ae,compressedTexImage2D:V,compressedTexImage3D:Z,texImage2D:C,texImage3D:D,pixelStorei:X,getParameter:z,updateUBOMapping:$,uniformBlockBinding:de,texStorage2D:A,texStorage3D:b,texSubImage2D:k,texSubImage3D:ie,compressedTexSubImage2D:U,compressedTexSubImage3D:N,scissor:q,viewport:Y,reset:Te}}function Z2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,_=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return m?new OffscreenCanvas(A,b):go("canvas")}function v(A,b,C){let D=1,z=N(A);if((z.width>C||z.height>C)&&(D=C/Math.max(z.width,z.height)),D<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let X=Math.floor(D*z.width),q=Math.floor(D*z.height);h===void 0&&(h=g(X,q));let Y=b?g(X,q):h;return Y.width=X,Y.height=q,Y.getContext("2d").drawImage(A,0,0,X,q),je("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+X+"x"+q+")."),Y}else return"data"in A&&je("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),A;return A}function M(A){return A.type===on&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function y(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,b,C,D,z,X=!1){if(A!==null){if(i[A]!==void 0)return i[A];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q;D&&(q=e.get("EXT_texture_norm16"),q||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=b;if(b===i.RED&&(C===i.FLOAT&&(Y=i.R32F),C===i.HALF_FLOAT&&(Y=i.R16F),C===i.UNSIGNED_BYTE&&(Y=i.R8),C===i.UNSIGNED_SHORT&&q&&(Y=q.R16_EXT),C===i.SHORT&&q&&(Y=q.R16_SNORM_EXT)),b===i.RED_INTEGER&&(C===i.UNSIGNED_BYTE&&(Y=i.R8UI),C===i.UNSIGNED_SHORT&&(Y=i.R16UI),C===i.UNSIGNED_INT&&(Y=i.R32UI),C===i.BYTE&&(Y=i.R8I),C===i.SHORT&&(Y=i.R16I),C===i.INT&&(Y=i.R32I)),b===i.RG&&(C===i.FLOAT&&(Y=i.RG32F),C===i.HALF_FLOAT&&(Y=i.RG16F),C===i.UNSIGNED_BYTE&&(Y=i.RG8),C===i.UNSIGNED_SHORT&&q&&(Y=q.RG16_EXT),C===i.SHORT&&q&&(Y=q.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(C===i.UNSIGNED_BYTE&&(Y=i.RG8UI),C===i.UNSIGNED_SHORT&&(Y=i.RG16UI),C===i.UNSIGNED_INT&&(Y=i.RG32UI),C===i.BYTE&&(Y=i.RG8I),C===i.SHORT&&(Y=i.RG16I),C===i.INT&&(Y=i.RG32I)),b===i.RGB_INTEGER&&(C===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),C===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),C===i.UNSIGNED_INT&&(Y=i.RGB32UI),C===i.BYTE&&(Y=i.RGB8I),C===i.SHORT&&(Y=i.RGB16I),C===i.INT&&(Y=i.RGB32I)),b===i.RGBA_INTEGER&&(C===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),C===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),C===i.UNSIGNED_INT&&(Y=i.RGBA32UI),C===i.BYTE&&(Y=i.RGBA8I),C===i.SHORT&&(Y=i.RGBA16I),C===i.INT&&(Y=i.RGBA32I)),b===i.RGB&&(C===i.UNSIGNED_SHORT&&q&&(Y=q.RGB16_EXT),C===i.SHORT&&q&&(Y=q.RGB16_SNORM_EXT),C===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),C===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),b===i.RGBA){let $=X?mo:ut.getTransfer(z);C===i.FLOAT&&(Y=i.RGBA32F),C===i.HALF_FLOAT&&(Y=i.RGBA16F),C===i.UNSIGNED_BYTE&&(Y=$===Mt?i.SRGB8_ALPHA8:i.RGBA8),C===i.UNSIGNED_SHORT&&q&&(Y=q.RGBA16_EXT),C===i.SHORT&&q&&(Y=q.RGBA16_SNORM_EXT),C===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),C===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(A,b){let C;return A?b===null||b===Un||b===Fs?C=i.DEPTH24_STENCIL8:b===on?C=i.DEPTH32F_STENCIL8:b===Rr&&(C=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Un||b===Fs?C=i.DEPTH_COMPONENT24:b===on?C=i.DEPTH_COMPONENT32F:b===Rr&&(C=i.DEPTH_COMPONENT16),C}function S(A,b){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ut&&A.minFilter!==dt?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function P(A){let b=new WeakRef(A);n.get(A).__ref=b,p.add(b),_.register(A,b,b)}function I(A){let b=n.get(A).__ref;b!==void 0&&(p.delete(b),_.unregister(b))}function F(A){O(A.target)}function B(A){G(A.target)}function O(A){A.removeEventListener("dispose",F),I(A),se(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&f.delete(A)}function G(A){A.removeEventListener("dispose",B),I(A),Q(A)}function ne(){for(let A of p){let b=A.deref();b!==void 0&&(b.isRenderTarget===!0?G(b):O(b))}p.clear(),f.clear()}function se(A){let b=n.get(A);if(b.__webglInit===void 0)return;let C=A.source,D=d.get(C);if(D){let z=D[b.__cacheKey];z.usedTimes--,z.usedTimes===0&&W(A),Object.keys(D).length===0&&d.delete(C)}n.remove(A)}function W(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let C=A.source,D=d.get(C);delete D[b.__cacheKey],o.memory.textures--}function Q(A){let b=n.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();let C=A.depthTexture;if(C&&C.renderTarget===A&&O(C),A.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(b.__webglFramebuffer[z]))for(let X=0;X<b.__webglFramebuffer[z].length;X++)i.deleteFramebuffer(b.__webglFramebuffer[z][X]);else i.deleteFramebuffer(b.__webglFramebuffer[z]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[z])}else{if(Array.isArray(b.__webglFramebuffer))for(let z=0;z<b.__webglFramebuffer.length;z++)i.deleteFramebuffer(b.__webglFramebuffer[z]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let z=0;z<b.__webglColorRenderbuffer.length;z++)b.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[z]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let D=A.textures;for(let z=0,X=D.length;z<X;z++){let q=n.get(D[z]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(D[z])}n.remove(A)}let K=0;function re(){K=0}function oe(){return K}function ce(A){K=A}function be(){let A=K;return A>=s.maxTextures&&je("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,A}function te(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function pe(A,b){let C=n.get(A);if(A.isVideoTexture&&ie(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&C.__version!==A.version){let D=A.image;if(D===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(D.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{it(C,A,b);return}}else A.isExternalTexture&&(C.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,C.__webglTexture,i.TEXTURE0+b)}function we(A,b){let C=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&C.__version!==A.version){it(C,A,b);return}else A.isExternalTexture&&(C.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,C.__webglTexture,i.TEXTURE0+b)}function fe(A,b){let C=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&C.__version!==A.version){it(C,A,b);return}t.bindTexture(i.TEXTURE_3D,C.__webglTexture,i.TEXTURE0+b)}function ye(A,b){let C=n.get(A);if(A.version>0&&C.__version!==A.version){ft(C,A,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+b)}let Ae={[Xt]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[cl]:i.MIRRORED_REPEAT},Be={[Ut]:i.NEAREST,[Nl]:i.NEAREST_MIPMAP_NEAREST,[Wu]:i.NEAREST_MIPMAP_LINEAR,[dt]:i.LINEAR,[vd]:i.LINEAR_MIPMAP_NEAREST,[Lt]:i.LINEAR_MIPMAP_LINEAR},Fe={[bd]:i.NEVER,[$u]:i.ALWAYS,[Sd]:i.LESS,[ju]:i.LEQUAL,[wd]:i.EQUAL,[Qu]:i.GEQUAL,[Td]:i.GREATER,[Ad]:i.NOTEQUAL};function ke(A,b){let C=b.magFilter,D=b.minFilter;if(b.type===on&&b.format!==di&&b.format!==vi&&e.has("OES_texture_float_linear")===!1&&((C!==Ut||D!==Ut&&D!==Nl)&&Vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),C=Ut,D=D!==Ut&&D!==dt&&b.mipmaps.length>0?Nl:Ut),i.texParameteri(A,i.TEXTURE_WRAP_S,Ae[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ae[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ae[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Be[C]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Be[D]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Fe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ut||b.minFilter!==Wu&&b.minFilter!==Lt||b.type===on&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ve(A,b){let C=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",F),P(b));let D=b.source,z=d.get(D);z===void 0&&(z={},d.set(D,z));let X=te(b);if(X!==A.__cacheKey){z[X]===void 0&&(z[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,C=!0),z[X].usedTimes++;let q=z[A.__cacheKey];q!==void 0&&(z[A.__cacheKey].usedTimes--,q.usedTimes===0&&W(b)),A.__cacheKey=X,A.__webglTexture=z[X].texture}return C}function Re(A,b,C){return Math.floor(Math.floor(A/C)/b)}function ot(A,b,C,D){let X=A.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,C,D,b.data);else{X.sort((Te,L)=>Te.start-L.start);let q=0;for(let Te=1;Te<X.length;Te++){let L=X[q],he=X[Te],_e=L.start+L.count,Se=Re(he.start,b.width,4),Me=Re(L.start,b.width,4);he.start<=_e+1&&Se===Me&&Re(he.start+he.count-1,b.width,4)===Se?L.count=Math.max(L.count,he.start+he.count-L.start):(++q,X[q]=he)}X.length=q+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Te=0,L=X.length;Te<L;Te++){let he=X[Te],_e=Math.floor(he.start/4),Se=Math.ceil(he.count/4),Me=_e%b.width,Ee=Math.floor(_e/b.width),We=Se,ve=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,Me,Ee,We,ve,C,D,b.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function it(A,b,C){let D=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(D=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(D=i.TEXTURE_3D);let z=Ve(A,b),X=b.source;t.bindTexture(D,A.__webglTexture,i.TEXTURE0+C);let q=n.get(X);if(X.version!==q.__version||z===!0){if(t.activeTexture(i.TEXTURE0+C),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ve=ut.getPrimaries(ut.workingColorSpace),Ze=b.colorSpace===Nn?null:ut.getPrimaries(b.colorSpace),Ge=b.colorSpace===Nn||ve===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let $=v(b.image,!1,s.maxTextureSize);$=U(b,$);let de=r.convert(b.format,b.colorSpace),Te=r.convert(b.type),L=w(b.internalFormat,de,Te,b.normalized,b.colorSpace,b.isVideoTexture);ke(D,b);let he,_e=b.mipmaps,Se=b.isVideoTexture!==!0,Me=q.__version===void 0||z===!0,Ee=X.dataReady,We=S(b,$);if(b.isDepthTexture)L=x(b.format===vi,b.type),Me&&(Se?t.texStorage2D(i.TEXTURE_2D,1,L,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,L,$.width,$.height,0,de,Te,null));else if(b.isDataTexture)if(_e.length>0){Se&&Me&&t.texStorage2D(i.TEXTURE_2D,We,L,_e[0].width,_e[0].height);for(let ve=0,Ze=_e.length;ve<Ze;ve++)he=_e[ve],Se?Ee&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,he.width,he.height,de,Te,he.data):t.texImage2D(i.TEXTURE_2D,ve,L,he.width,he.height,0,de,Te,he.data);b.generateMipmaps=!1}else Se?(Me&&t.texStorage2D(i.TEXTURE_2D,We,L,$.width,$.height),Ee&&ot(b,$,de,Te)):t.texImage2D(i.TEXTURE_2D,0,L,$.width,$.height,0,de,Te,$.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Se&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,L,_e[0].width,_e[0].height,$.depth);for(let ve=0,Ze=_e.length;ve<Ze;ve++)if(he=_e[ve],b.format!==Sn)if(de!==null)if(Se){if(Ee)if(b.layerUpdates.size>0){let Ge=ch(he.width,he.height,b.format,b.type);for(let Le of b.layerUpdates){let tt=he.data.subarray(Le*Ge/he.data.BYTES_PER_ELEMENT,(Le+1)*Ge/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,Le,he.width,he.height,1,de,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,he.width,he.height,$.depth,de,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,L,he.width,he.height,$.depth,0,he.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,he.width,he.height,$.depth,de,Te,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,L,he.width,he.height,$.depth,0,de,Te,he.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Se&&Me&&t.texStorage2D(i.TEXTURE_2D,We,L,_e[0].width,_e[0].height);for(let ve=0,Ze=_e.length;ve<Ze;ve++)he=_e[ve],b.format!==Sn?de!==null?Se?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,he.width,he.height,de,he.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,L,he.width,he.height,0,he.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ee&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,he.width,he.height,de,Te,he.data):t.texImage2D(i.TEXTURE_2D,ve,L,he.width,he.height,0,de,Te,he.data)}else if(b.isDataArrayTexture)if(Se){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,L,$.width,$.height,$.depth),Ee)if(b.layerUpdates.size>0){let ve=ch($.width,$.height,b.format,b.type);for(let Ze of b.layerUpdates){let Ge=$.data.subarray(Ze*ve/$.data.BYTES_PER_ELEMENT,(Ze+1)*ve/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,$.width,$.height,1,de,Te,Ge)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,de,Te,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,$.width,$.height,$.depth,0,de,Te,$.data);else if(b.isData3DTexture)Se?(Me&&t.texStorage3D(i.TEXTURE_3D,We,L,$.width,$.height,$.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,de,Te,$.data)):t.texImage3D(i.TEXTURE_3D,0,L,$.width,$.height,$.depth,0,de,Te,$.data);else if(b.isFramebufferTexture){if(Me)if(Se)t.texStorage2D(i.TEXTURE_2D,We,L,$.width,$.height);else{let ve=$.width,Ze=$.height;for(let Ge=0;Ge<We;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,L,ve,Ze,0,de,Te,null),ve>>=1,Ze>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ve=i.canvas;if(ve.getAttribute("content")!=="drawable"&&ve.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ve){ve.appendChild($),f.add(b),ve.onpaint=tt=>{let Ft=tt.changedElements;for(let Bt of f)Ft.includes(Bt.image)&&(Bt.needsUpdate=!0)},ve.requestPaint();return}let Ze;try{Ze=ve.getElementImageDefaultSize($)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;ve.requestPaint();return}let Ge=Math.ceil(Ze.width),Le=Math.ceil(Ze.height);if(Ge===0||Le===0)return;(Me||A.__width!==Ge||A.__height!==Le)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ge,Le,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Ge,A.__height=Le),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Ge,height:Le}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(Se&&Me){let ve=N(_e[0]);t.texStorage2D(i.TEXTURE_2D,We,L,ve.width,ve.height)}for(let ve=0,Ze=_e.length;ve<Ze;ve++)he=_e[ve],Se?Ee&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,de,Te,he):t.texImage2D(i.TEXTURE_2D,ve,L,de,Te,he);b.generateMipmaps=!1}else if(Se){if(Me){let ve=N($);t.texStorage2D(i.TEXTURE_2D,We,L,ve.width,ve.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,Te,$)}else t.texImage2D(i.TEXTURE_2D,0,L,de,Te,$);M(b)&&b.mipmapsAutoUpdate===!0&&y(D),q.__version=X.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ft(A,b,C){if(b.image.length!==6)return;let D=Ve(A,b),z=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+C);let X=n.get(z);if(z.version!==X.__version||D===!0){t.activeTexture(i.TEXTURE0+C);let q=ut.getPrimaries(ut.workingColorSpace),Y=b.colorSpace===Nn?null:ut.getPrimaries(b.colorSpace),$=b.colorSpace===Nn||q===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let de=b.isCompressedTexture||b.image[0].isCompressedTexture,Te=b.image[0]&&b.image[0].isDataTexture,L=[];for(let Le=0;Le<6;Le++)!de&&!Te?L[Le]=v(b.image[Le],!0,s.maxCubemapSize):L[Le]=Te?b.image[Le].image:b.image[Le],L[Le]=U(b,L[Le]);let he=L[0],_e=r.convert(b.format,b.colorSpace),Se=r.convert(b.type),Me=w(b.internalFormat,_e,Se,b.normalized,b.colorSpace),Ee=b.isVideoTexture!==!0,We=X.__version===void 0||D===!0,ve=z.dataReady,Ze=S(b,he);ke(i.TEXTURE_CUBE_MAP,b);let Ge;if(b.isDepthTexture){if(Me=x(b.format===vi,b.type),We)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,he.width,he.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Me,he.width,he.height,0,_e,Se,null)}else if(de){Ee&&We&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Me,he.width,he.height);for(let Le=0;Le<6;Le++){Ge=L[Le].mipmaps;for(let tt=0;tt<Ge.length;tt++){let Ft=Ge[tt];b.format!==Sn?_e!==null?Ee?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,tt,0,0,Ft.width,Ft.height,_e,Ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,tt,Me,Ft.width,Ft.height,0,Ft.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,tt,0,0,Ft.width,Ft.height,_e,Se,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,tt,Me,Ft.width,Ft.height,0,_e,Se,Ft.data)}}}else{if(Ge=b.mipmaps,Ee&&We){Ge.length>0&&Ze++;let Le=N(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Me,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(Te){Ee?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,L[Le].width,L[Le].height,_e,Se,L[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Me,L[Le].width,L[Le].height,0,_e,Se,L[Le].data);for(let tt=0;tt<Ge.length;tt++){let Bt=Ge[tt].image[Le].image;Ee?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,tt+1,0,0,Bt.width,Bt.height,_e,Se,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,tt+1,Me,Bt.width,Bt.height,0,_e,Se,Bt.data)}}else{Ee?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,_e,Se,L[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Me,_e,Se,L[Le]);for(let tt=0;tt<Ge.length;tt++){let Ft=Ge[tt];Ee?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,tt+1,0,0,_e,Se,Ft.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,tt+1,Me,_e,Se,Ft.image[Le])}}}M(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),X.__version=z.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function j(A,b,C,D,z,X){let q=r.convert(C.format,C.colorSpace),Y=r.convert(C.type),$=w(C.internalFormat,q,Y,C.normalized,C.colorSpace),de=n.get(b),Te=n.get(C);if(Te.__renderTarget=b,!de.__hasExternalTextures){let L=Math.max(1,b.width>>X),he=Math.max(1,b.height>>X);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?t.texImage3D(z,X,$,L,he,b.depth,0,q,Y,null):t.texImage2D(z,X,$,L,he,0,q,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),k(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,D,z,Te.__webglTexture,0,Z(b)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,D,z,Te.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(A,b,C){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let D=b.depthTexture,z=D&&D.isDepthTexture?D.type:null,X=x(b.stencilBuffer,z),q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;k(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z(b),X,b.width,b.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z(b),X,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,X,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,A)}else{let D=b.textures;for(let z=0;z<D.length;z++){let X=D[z],q=r.convert(X.format,X.colorSpace),Y=r.convert(X.type),$=w(X.internalFormat,q,Y,X.normalized,X.colorSpace);k(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z(b),$,b.width,b.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z(b),$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(A,b,C){let D=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=n.get(b.depthTexture);z.__renderTarget=b;let X=D?b.depthTexture.image[0]:b.depthTexture.image;(!z.__webglTexture||X.width!==b.width||X.height!==b.height)&&(X.width=b.width,X.height=b.height,b.depthTexture.needsUpdate=!0),D?ye(b.depthTexture,0):pe(b.depthTexture,0);let q=z.__webglTexture,Y=Z(b),$=D?i.TEXTURE_CUBE_MAP_POSITIVE_X+C:i.TEXTURE_2D,de=b.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===di)k(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,$,q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,de,$,q,0);else if(b.depthTexture.format===vi)k(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,$,q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,de,$,q,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pe(A){let b=n.get(A),C=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let D=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),D){let z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,D.removeEventListener("dispose",z)};D.addEventListener("dispose",z),b.__depthDisposeCallback=z}b.__boundDepthTexture=D}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(C)for(let D=0;D<6;D++)ge(b.__webglFramebuffer[D],A,D);else A.texture.mipmaps.length>0?ge(b.__webglFramebuffer[0],A,0):ge(b.__webglFramebuffer,A,0);else if(C){b.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[D]),b.__webglDepthbuffer[D]===void 0)b.__webglDepthbuffer[D]=i.createRenderbuffer(),xe(b.__webglDepthbuffer[D],A,!1);else{let z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer[D];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,X)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),xe(b.__webglDepthbuffer,A,!1);else{let z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,X)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(A,b,C){let D=n.get(A);b!==void 0&&j(D.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),C!==void 0&&Pe(A)}function J(A){let b=A.texture,C=n.get(A),D=n.get(b);A.addEventListener("dispose",B),P(A);let z=A.textures,X=A.isWebGLCubeRenderTarget===!0,q=z.length>1;if(q||(D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture()),D.__version=b.version,o.memory.textures++),X){C.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(b.mipmaps.length>0){C.__webglFramebuffer[Y]=[];for(let $=0;$<b.mipmaps.length;$++)C.__webglFramebuffer[Y][$]=i.createFramebuffer()}else C.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(b.mipmaps.length>0){C.__webglFramebuffer=[];for(let Y=0;Y<b.mipmaps.length;Y++)C.__webglFramebuffer[Y]=i.createFramebuffer()}else C.__webglFramebuffer=i.createFramebuffer();if(q)for(let Y=0,$=z.length;Y<$;Y++){let de=n.get(z[Y]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&k(A)===!1){C.__webglMultisampledFramebuffer=i.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let Y=0;Y<z.length;Y++){let $=z[Y];C.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,C.__webglColorRenderbuffer[Y]);let de=r.convert($.format,$.colorSpace),Te=r.convert($.type),L=w($.internalFormat,de,Te,$.normalized,$.colorSpace,A.isXRRenderTarget===!0),he=Z(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,he,L,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,C.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(C.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(C.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture),ke(i.TEXTURE_CUBE_MAP,b);for(let Y=0;Y<6;Y++)if(b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)j(C.__webglFramebuffer[Y][$],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,$);else j(C.__webglFramebuffer[Y],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);M(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(q){for(let Y=0,$=z.length;Y<$;Y++){let de=z[Y],Te=n.get(de),L=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Te.__webglTexture),ke(L,de),j(C.__webglFramebuffer,A,de,i.COLOR_ATTACHMENT0+Y,L,0),M(de)&&y(L)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,D.__webglTexture),ke(Y,b),b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)j(C.__webglFramebuffer[$],A,b,i.COLOR_ATTACHMENT0,Y,$);else j(C.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,Y,0);M(b)?y(Y):b.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Pe(A)}function E(A){let b=A.textures;for(let C=0,D=b.length;C<D;C++){let z=b[C];if(M(z)&&z.mipmapsAutoUpdate===!0){let X=T(A),q=n.get(z).__webglTexture;t.bindTexture(X,q),y(X),t.unbindTexture()}}}let ae=[];function V(A){if(A.samples>0){if(k(A)===!1){let b=A.textures,C=A.width,D=A.height,z=i.COLOR_BUFFER_BIT,X=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=n.get(A),Y=b.length>1;if(Y)for(let de=0;de<b.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let de=0;de<b.length;de++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,q.__webglColorRenderbuffer[de]);let Te=n.get(b[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,C,D,0,0,C,D,z,i.NEAREST),l===!0&&(ae.length=0,ae.push(i.COLOR_ATTACHMENT0+de),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ae.push(X),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let de=0;de<b.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,q.__webglColorRenderbuffer[de]);let Te=n.get(b[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,Te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Z(A){return Math.min(s.maxSamples,A.samples)}function k(A){let b=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ie(A){let b=o.render.frame;u.get(A)!==b&&(u.set(A,b),A.update())}function U(A,b){let C=A.colorSpace,D=A.format,z=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||C!==po&&C!==Nn&&(ut.getTransfer(C)===Mt?(D!==Sn||z!==Kt)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",C)),b}function N(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=be,this.resetTextureUnits=re,this.getTextureUnits=oe,this.setTextureUnits=ce,this.setTexture2D=pe,this.setTexture2DArray=we,this.setTexture3D=fe,this.setTextureCube=ye,this.rebindTextures=Ce,this.setupRenderTarget=J,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=V,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=j,this.useMultisampledRTT=k,this.dispose=ne}function J2(i,e){function t(n,s=Nn){let r,o=ut.getTransfer(s);if(n===Kt)return i.UNSIGNED_BYTE;if(n===Ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xu)return i.BYTE;if(n===qu)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===Fl)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===Ju)return i.ALPHA;if(n===Ku)return i.RGB;if(n===Sn)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===Bi)return i.RED;if(n===zl)return i.RED_INTEGER;if(n===es)return i.RG;if(n===kl)return i.RG_INTEGER;if(n===Vl)return i.RGBA_INTEGER;if(n===Yo||n===Zo||n===Jo||n===Ko)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gl||n===Hl||n===Wl||n===Xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ql||n===Yl||n===Zl||n===Jl||n===Kl||n===jo||n===jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ql||n===Yl)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jl)return r.COMPRESSED_R11_EAC;if(n===Kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jo)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ql||n===$l||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===uc||n===hc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ql)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$l)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ic)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ac)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===dc||n===pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fc)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mc||n===gc||n===Qo||n===xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var K2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j2=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new To(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:K2,fragmentShader:j2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends pi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new wh,g={},v=t.getContextAttributes(),M=null,y=null,T=[],w=[],x=new Ie,S=null,P=null,I=new Vt;I.viewport=new gt;let F=new Vt;F.viewport=new gt;let B=[I,F],O=new Ll,G=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let pe=T[te];return pe===void 0&&(pe=new xr,T[te]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(te){let pe=T[te];return pe===void 0&&(pe=new xr,T[te]=pe),pe.getGripSpace()},this.getHand=function(te){let pe=T[te];return pe===void 0&&(pe=new xr,T[te]=pe),pe.getHandSpace()};function se(te){let pe=w.indexOf(te.inputSource);if(pe===-1)return;let we=T[pe];we!==void 0&&(we.update(te.inputSource,te.frame,c||o),we.dispatchEvent({type:te.type,data:te.inputSource}))}function W(){s.removeEventListener("select",se),s.removeEventListener("selectstart",se),s.removeEventListener("selectend",se),s.removeEventListener("squeeze",se),s.removeEventListener("squeezestart",se),s.removeEventListener("squeezeend",se),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Q);for(let te=0;te<T.length;te++){let pe=w[te];pe!==null&&(w[te]=null,T[te].disconnect(pe))}G=null,ne=null,m.reset();for(let te in g)delete g[te];if(e.setRenderTarget(M),d=null,h=null,f=null,s=null,y=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),P!==null){let te=P.camera;te.fov=P.fov,te.zoom=P.zoom,te.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",se),s.addEventListener("selectstart",se),s.addEventListener("selectend",se),s.addEventListener("squeeze",se),s.addEventListener("squeezestart",se),s.addEventListener("squeezeend",se),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,fe=null,ye=null;v.depth&&(ye=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=v.stencil?vi:di,fe=v.stencil?Fs:Un);let Ae={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Ae),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Qt(h.textureWidth,h.textureHeight,{format:Sn,type:Kt,depthTexture:new oi(h.textureWidth,h.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let we={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Qt(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:Kt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(te){for(let pe=0;pe<te.removed.length;pe++){let we=te.removed[pe],fe=w.indexOf(we);fe>=0&&(w[fe]=null,T[fe].disconnect(we))}for(let pe=0;pe<te.added.length;pe++){let we=te.added[pe],fe=w.indexOf(we);if(fe===-1){for(let Ae=0;Ae<T.length;Ae++)if(Ae>=w.length){w.push(we),fe=Ae;break}else if(w[Ae]===null){w[Ae]=we,fe=Ae;break}if(fe===-1)break}let ye=T[fe];ye&&ye.connect(we)}}function K(te,pe){pe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(pe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let pe=te.near,we=te.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(we=m.depthFar)),O.near=F.near=I.near=pe,O.far=F.far=I.far=we,(G!==O.near||ne!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),G=O.near,ne=O.far),O.layers.mask=te.layers.mask|6,I.layers.mask=O.layers.mask&-5,F.layers.mask=O.layers.mask&-3;let fe=te.parent,ye=O.cameras;K(O,fe);for(let Ae=0;Ae<ye.length;Ae++)K(ye[Ae],fe);O.projectionMatrix.copy(I.projectionMatrix),O.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&te.isPerspectiveCamera&&(P={camera:te,fov:te.fov,zoom:te.zoom}),re(te,O,fe)};function re(te,pe,we){we===null?te.matrix.copy(pe.matrixWorld):(te.matrix.copy(we.matrixWorld),te.matrix.invert(),te.matrix.multiply(pe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(pe.projectionMatrix),te.projectionMatrixInverse.copy(pe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=pr*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(te){l=te,h!==null&&(h.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(te){return g[te]};let oe=null;function ce(te,pe){if(u=pe.getViewerPose(c||o),p=pe,u!==null){let we=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let fe=!1;we.length!==O.cameras.length&&(O.cameras.length=0,fe=!0);for(let Fe=0;Fe<we.length;Fe++){let ke=we[Fe],Ve=null;if(d!==null)Ve=d.getViewport(ke);else{let ot=f.getViewSubImage(h,ke);Ve=ot.viewport,Fe===0&&(e.setRenderTargetTextures(y,ot.colorTexture,ot.depthStencilTexture),e.setRenderTarget(y))}let Re=B[Fe];Re===void 0&&(Re=new Vt,Re.layers.enable(Fe),Re.viewport=new gt,B[Fe]=Re),Re.matrix.fromArray(ke.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(ke.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Fe===0&&(O.matrix.copy(Re.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),fe===!0&&O.cameras.push(Re)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Fe=f.getDepthInformation(we[0]);Fe&&Fe.isValid&&Fe.texture&&m.init(Fe,s.renderState)}if(ye&&ye.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let Fe=0;Fe<we.length;Fe++){let ke=we[Fe].camera;if(ke){let Ve=g[ke];Ve||(Ve=new To,g[ke]=Ve);let Re=f.getCameraImage(ke);Ve.sourceTexture=Re}}}}for(let we=0;we<T.length;we++){let fe=w[we],ye=T[we];fe!==null&&ye!==void 0&&ye.update(fe,pe,c||o)}oe&&oe(te,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),p=null}let be=new op;be.setAnimationLoop(ce),this.setAnimationLoop=function(te){oe=te},this.dispose=function(){}}},Q2=new Qe,gp=new nt;gp.set(-1,0,0,0,1,0,0,0,1);function $2(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,oh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===en&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===en&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Q2.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ey(i,e,t,n){let s={},r={};function o(v,M){let y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,M){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(v,T);let w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let M=i.createBuffer(),y=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],y=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,x=y.length;w<x;w++){let S=y[w];if(Array.isArray(S))for(let P=0,I=S.length;P<I;P++)u(S[P],w,P,T);else u(S,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,M,y,T){if(h(v,M,y,T)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let I=x[P],F=_(I,!0);f(I,v.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function f(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function h(v,M,y,T){let w=v.value,x=M+"_"+y;if(Array.isArray(w)){T[x]===void 0&&(T[x]=[]);let S=T[x],P=!1;for(let I=0;I<w.length;I++)d(w[I],S,I)===!0&&(P=!0);return P}return d(w,T,x)}function d(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let T=M[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let M=v.uniforms,y=0,T=16;for(let x=0,S=M.length;x<S;x++){let P=Array.isArray(M[x])?M[x]:[M[x]];for(let I=0,F=P.length;I<F;I++){let B=P[I],O=Array.isArray(B.value)?B.value:[B.value],G=Array.isArray(M[x])||Array.isArray(B.value),ne=y;for(let W=0,Q=O.length;W<Q;W++){let K=O[W],re=_(K,G),oe=y%T,ce=oe%re.boundary,be=oe+ce;y+=ce,be!==0&&T-be<re.storage&&(y+=T-be),W===0&&(ne=y),y+=re.storage}let se=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new se((y-ne)/Float32Array.BYTES_PER_ELEMENT),B.__offset=ne}}let w=y%T;return w>0&&(y+=T-w),v.__size=y,v.__cache={},this}function _(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):je("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var ty=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function ny(){return _i===null&&(_i=new Nt(ty,16,16,es,dn),_i.name="DFG_LUT",_i.minFilter=dt,_i.magFilter=dt,_i.wrapS=fi,_i.wrapT=fi,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var Pr=class{constructor(e={}){let{canvas:t=Ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Kt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,m=new Set([Vl,kl,zl]),g=new Set([Kt,Un,Rr,Fs,Ol,Bl]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,x=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,B=null,O=null,G=null,ne=null;this._outputColorSpace=kt;let se=0,W=0,Q=null,K=-1,re=null,oe=new gt,ce=new gt,be=null,te=new Ne(0),pe=0,we=t.width,fe=t.height,ye=1,Ae=null,Be=null,Fe=new gt(0,0,we,fe),ke=new gt(0,0,we,fe),Ve=!1,Re=new Hn,ot=new dl,it=!1,ft=!1,j=new Qe,xe=new H,ge=new gt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function J(){return Q===null?ye:1}let E=n;function ae(R,ee){return t.getContext(R,ee)}let V,Z,k,ie,U,N,A,b,C,D,z,X,q,Y,$,de,Te,L,he,_e,Se,Me,Ee;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Le,!1),E===null){let ee="webgl2";if(E=ae(ee,R),E===null)throw ae(ee)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(R){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),$e("WebGLRenderer: "+R.message),R}function We(){V=new dv(E),V.init(),Se=new J2(E,V),Z=new nv(E,V,e,Se),k=new Y2(E,V),Z.reversedDepthBuffer&&h&&k.buffers.depth.setReversed(!0),O=E.createFramebuffer(),G=E.createFramebuffer(),ne=E.createFramebuffer(),ie=new gv(E),U=new D2,N=new Z2(E,V,k,U,Z,Se,ie),A=new fv(I),b=new mg(E),Me=new ev(E,b),C=new pv(E,b,ie,Me),D=new vv(E,C,b,Me,ie),L=new xv(E,Z,N),$=new iv(U),z=new L2(I,A,V,Z,Me,$),X=new $2(I,U),q=new N2,Y=new V2(V),Te=new $x(I,A,k,D,p,l),de=new q2(I,D,Z),Ee=new ey(E,ie,Z,k),he=new tv(E,V,ie),_e=new mv(E,V,ie),ie.programs=z.programs,I.capabilities=Z,I.extensions=V,I.properties=U,I.renderLists=q,I.shadowMap=de,I.state=k,I.info=ie}_!==Kt&&(P=new _v(_,t.width,t.height,a,s,r));let ve=new Th(I,E);this.xr=ve,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let R=V.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=V.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(R){R===void 0||R===ye||(ye=R,this.setSize(we,fe,!1))},this.getSize=function(R){return R.set(we,fe)},this.setSize=function(R,ee,me=!0){if(ve.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}we=R,fe=ee,t.width=Math.floor(R*ye),t.height=Math.floor(ee*ye),me===!0&&(t.style.width=R+"px",t.style.height=ee+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,R,ee)},this.getDrawingBufferSize=function(R){return R.set(we*ye,fe*ye).floor()},this.setDrawingBufferSize=function(R,ee,me){we=R,fe=ee,ye=me,t.width=Math.floor(R*me),t.height=Math.floor(ee*me),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,R,ee)},this.setEffects=function(R){if(_===Kt){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let ee=0;ee<R.length;ee++)if(R[ee].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(oe)},this.getViewport=function(R){return R.copy(Fe)},this.setViewport=function(R,ee,me,le){R.isVector4?Fe.set(R.x,R.y,R.z,R.w):Fe.set(R,ee,me,le),k.viewport(oe.copy(Fe).multiplyScalar(J()).round())},this.getScissor=function(R){return R.copy(ke)},this.setScissor=function(R,ee,me,le){R.isVector4?ke.set(R.x,R.y,R.z,R.w):ke.set(R,ee,me,le),k.scissor(ce.copy(ke).multiplyScalar(J()).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(R){k.setScissorTest(Ve=R)},this.setOpaqueSort=function(R){Ae=R},this.setTransparentSort=function(R){Be=R},this.getClearColor=function(R){return R.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(R=!0,ee=!0,me=!0){let le=0;if(R){let ue=!1;if(Q!==null){let De=Q.texture.format;ue=m.has(De)}if(ue){let De=Q.texture.type,Xe=g.has(De),Ue=Te.getClearColor(),ze=Te.getClearAlpha(),Ke=Ue.r,et=Ue.g,ct=Ue.b;Xe?(v[0]=Ke,v[1]=et,v[2]=ct,v[3]=ze,E.clearBufferuiv(E.COLOR,0,v)):(M[0]=Ke,M[1]=et,M[2]=ct,M[3]=ze,E.clearBufferiv(E.COLOR,0,M))}else le|=E.COLOR_BUFFER_BIT}ee&&(le|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),me&&(le|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),le!==0&&E.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),B=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),P!==null&&P.dispose(),Te.dispose(),q.dispose(),Y.dispose(),N.dispose(),U.dispose(),A.dispose(),D.dispose(),C.dispose(),Me.dispose(),Ee.dispose(),z.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",ya),ve.removeEventListener("sessionend",Zr),li.stop()};function Ze(R){R.preventDefault(),xo("WebGLRenderer: Context Lost."),F=!0}function Ge(){xo("WebGLRenderer: Context Restored."),F=!1;let R=ie.autoReset,ee=de.enabled,me=de.autoUpdate,le=de.needsUpdate,ue=de.type;We(),ie.autoReset=R,de.enabled=ee,de.autoUpdate=me,de.needsUpdate=le,de.type=ue}function Le(R){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function tt(R){let ee=R.target;ee.removeEventListener("dispose",tt),Ft(ee)}function Ft(R){Bt(R),U.remove(R)}function Bt(R){let ee=U.get(R).programs;ee!==void 0&&(ee.forEach(function(me){z.releaseProgram(me)}),(R.isShaderMaterial||R.isNodeMaterial)&&z.releaseShaderCache(R))}this.renderBufferDirect=function(R,ee,me,le,ue,De){ee===null&&(ee=Pe);let Xe=ue.isMesh&&ue.matrixWorld.determinantAffine()<0,Ue=Nm(R,ee,me,le,ue);k.setMaterial(le,Xe);let ze=me.index,Ke=1;if(le.wireframe===!0){if(ze=C.getWireframeAttribute(me),ze===void 0)return;Ke=2}let et=me.drawRange,ct=me.attributes.position,Ye=et.start*Ke,lt=(et.start+et.count)*Ke;De!==null&&(Ye=Math.max(Ye,De.start*Ke),lt=Math.min(lt,(De.start+De.count)*Ke)),ze!==null?(Ye=Math.max(Ye,0),lt=Math.min(lt,ze.count)):ct!=null&&(Ye=Math.max(Ye,0),lt=Math.min(lt,ct.count));let Ot=lt-Ye;if(Ot<0||Ot===1/0)return;Me.setup(ue,le,Ue,me,ze);let Et,wt=he;if(ze!==null&&(Et=b.get(ze),wt=_e,wt.setIndex(Et)),ue.isMesh)le.wireframe===!0?(k.setLineWidth(le.wireframeLinewidth*J()),wt.setMode(E.LINES)):wt.setMode(E.TRIANGLES);else if(ue.isLine){let tn=le.linewidth;tn===void 0&&(tn=1),k.setLineWidth(tn*J()),ue.isLineSegments?wt.setMode(E.LINES):ue.isLineLoop?wt.setMode(E.LINE_LOOP):wt.setMode(E.LINE_STRIP)}else ue.isPoints?wt.setMode(E.POINTS):ue.isSprite&&wt.setMode(E.TRIANGLES);if(ue.isBatchedMesh)if(V.get("WEBGL_multi_draw"))wt.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else{let tn=ue._multiDrawStarts,qe=ue._multiDrawCounts,un=ue._multiDrawCount,vt=ze?b.get(ze).bytesPerElement:1,ps=U.get(le).currentProgram.getUniforms();for(let nn=0;nn<un;nn++)ps.setValue(E,"_gl_DrawID",nn),wt.render(tn[nn]/vt,qe[nn])}else if(ue.isInstancedMesh)wt.renderInstances(Ye,Ot,ue.count);else if(me.isInstancedBufferGeometry){let tn=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,qe=Math.min(me.instanceCount,tn);wt.renderInstances(Ye,Ot,qe)}else wt.render(Ye,Ot)};function jt(R,ee,me,le){B!==null&&R.isNodeMaterial&&B.setObject(le,R),it===!0&&$.setState(R,me,!1),R.transparent===!0&&R.side===qt&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,Jr(R,ee,le),R.side=Qi,R.needsUpdate=!0,Jr(R,ee,le),R.side=qt):Jr(R,ee,le)}this.compile=function(R,ee,me=null){me===null&&(me=R),B!==null&&B.renderStart(R,ee,me),w=Y.get(me),w.init(ee),S.push(w),me.traverseVisible(function(ue){ue.isLight&&ue.layers.test(ee.layers)&&(w.pushLight(ue),ue.castShadow&&w.pushShadow(ue))}),R!==me&&R.traverseVisible(function(ue){ue.isLight&&ue.layers.test(ee.layers)&&(w.pushLight(ue),ue.castShadow&&w.pushShadow(ue))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),ft=this.localClippingEnabled,it=$.init(this.clippingPlanes,ft),it===!0&&$.setGlobalState(this.clippingPlanes,ee),B!==null&&de.render(w.state.shadowsArray,me,ee);let le=new Set;return R.traverse(function(ue){if(!(ue.isMesh||ue.isPoints||ue.isLine||ue.isSprite))return;let De=ue.material;if(De)if(Array.isArray(De))for(let Xe=0;Xe<De.length;Xe++){let Ue=De[Xe];jt(Ue,me,ee,ue),le.add(Ue)}else jt(De,me,ee,ue),le.add(De)}),w=S.pop(),B!==null&&B.renderEnd(),le},this.compileAsync=function(R,ee,me=null){let le=this.compile(R,ee,me);return new Promise(ue=>{function De(){if(le.forEach(function(Xe){let ze=U.get(Xe).currentProgram;(ze===void 0||ze.isReady())&&le.delete(Xe)}),le.size===0){ue(R);return}setTimeout(De,10)}V.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let ds=null;function va(R){ds&&ds(R)}function ya(){li.stop()}function Zr(){li.start()}let li=new op;li.setAnimationLoop(va),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(R){ds=R,ve.setAnimationLoop(R),R===null?li.stop():li.start()},ve.addEventListener("sessionstart",ya),ve.addEventListener("sessionend",Zr),this.render=function(R,ee){if(ee!==void 0&&ee.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(R,ee);let me=ve.enabled===!0&&ve.isPresenting===!0,le=P!==null&&(Q===null||me)&&P.begin(I,Q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(ee),ee=ve.getCamera()),R.isScene===!0&&R.onBeforeRender(I,R,ee,Q),w=Y.get(R,S.length),w.init(ee),w.state.textureUnits=N.getTextureUnits(),S.push(w),j.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),ee.isArrayCamera?ot.setFromArrayCamera(ee):Re.setFromProjectionMatrix(j,kn,ee.reversedDepth),ft=this.localClippingEnabled,it=$.init(this.clippingPlanes,ft),T=q.get(R,x.length),T.init(),x.push(T),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let Xe=I.xr.getDepthSensingMesh();Xe!==null&&Ws(Xe,ee,-1/0,I.sortObjects)}Ws(R,ee,0,I.sortObjects),T.finish(),B!==null&&B.updateLights(w.state.lightsArray),I.sortObjects===!0&&T.sort(Ae,Be),Ce=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Ce&&Te.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),it===!0&&$.beginShadows();let ue=w.state.shadowsArray;if(de.render(ue,R,ee),it===!0&&$.endShadows(),(le&&P.hasRenderPass())===!1){let Xe=T.opaque,Ue=T.transmissive;if(w.setupLights(),ee.isArrayCamera){let ze=ee.cameras;if(Ue.length>0)for(let Ke=0,et=ze.length;Ke<et;Ke++){let ct=ze[Ke];Jh(Xe,Ue,R,ct)}Ce&&Te.render(R);for(let Ke=0,et=ze.length;Ke<et;Ke++){let ct=ze[Ke];Zh(T,R,ct,ct.viewport)}}else Ue.length>0&&Jh(Xe,Ue,R,ee),Ce&&Te.render(R),Zh(T,R,ee)}Q!==null&&W===0&&(N.updateMultisampleRenderTarget(Q),N.updateRenderTargetMipmap(Q)),le&&P.end(I),R.isScene===!0&&R.onAfterRender(I,R,ee),Me.resetDefaultState(),K=-1,re=null,S.pop(),S.length>0?(w=S[S.length-1],N.setTextureUnits(w.state.textureUnits),it===!0&&$.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,B!==null&&B.renderEnd()};function Ws(R,ee,me,le){if(R.visible===!1)return;if(R.layers.test(ee.layers)){if(R.isGroup)me=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(ee);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let Xe=ee.isArrayCamera?ot:Re;if(!R.frustumCulled||R.intersectsFrustum(Xe)){le&&ge.setFromMatrixPosition(R.matrixWorld).applyMatrix4(j);let Ue=D.update(R),ze=R.material;ze.visible&&T.push(R,Ue,ze,me,ge.z,null,ee)}}else if(R.isMesh||R.isLine||R.isPoints){let Xe=ee.isArrayCamera?ot:Re;if(!R.frustumCulled||R.intersectsFrustum(Xe)){let Ue=D.update(R),ze=R.material;if(le&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ge.copy(R.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),ge.copy(Ue.boundingSphere.center)),ge.applyMatrix4(R.matrixWorld).applyMatrix4(j)),Array.isArray(ze)){let Ke=Ue.groups;for(let et=0,ct=Ke.length;et<ct;et++){let Ye=Ke[et],lt=ze[Ye.materialIndex];lt&&lt.visible&&T.push(R,Ue,lt,me,ge.z,Ye,ee)}}else ze.visible&&T.push(R,Ue,ze,me,ge.z,null,ee)}}}let De=R.children;for(let Xe=0,Ue=De.length;Xe<Ue;Xe++)Ws(De[Xe],ee,me,le)}function Zh(R,ee,me,le){let{opaque:ue,transmissive:De,transparent:Xe}=R;w.setupLightsView(me),it===!0&&$.setGlobalState(I.clippingPlanes,me),le&&k.viewport(oe.copy(le)),ue.length>0&&_a(ue,ee,me),De.length>0&&_a(De,ee,me),Xe.length>0&&_a(Xe,ee,me),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function Jh(R,ee,me,le){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[le.id]===void 0){let Ye=V.has("EXT_color_buffer_half_float")||V.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[le.id]=new Qt(1,1,{generateMipmaps:!0,type:Ye?dn:Kt,minFilter:Lt,samples:Math.max(4,Z.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let De=w.state.transmissionRenderTarget[le.id],Xe=le.viewport||oe;De.setSize(Xe.z*I.transmissionResolutionScale,Xe.w*I.transmissionResolutionScale);let Ue=I.getRenderTarget(),ze=I.getActiveCubeFace(),Ke=I.getActiveMipmapLevel();I.setRenderTarget(De),I.getClearColor(te),pe=I.getClearAlpha(),pe<1&&I.setClearColor(16777215,.5),I.clear(),Ce&&Te.render(me);let et=I.toneMapping;I.toneMapping=Xn;let ct=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),w.setupLightsView(le),it===!0&&$.setGlobalState(I.clippingPlanes,le),_a(R,me,le),N.updateMultisampleRenderTarget(De),N.updateRenderTargetMipmap(De),V.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let lt=0,Ot=ee.length;lt<Ot;lt++){let Et=ee[lt],{object:wt,geometry:tn,material:qe,group:un}=Et;if(qe.side===qt&&wt.layers.test(le.layers)){let vt=qe.side;qe.side=en,qe.needsUpdate=!0,Kh(wt,me,le,tn,qe,un),qe.side=vt,qe.needsUpdate=!0,Ye=!0}}Ye===!0&&(N.updateMultisampleRenderTarget(De),N.updateRenderTargetMipmap(De))}I.setRenderTarget(Ue,ze,Ke),I.setClearColor(te,pe),ct!==void 0&&(le.viewport=ct),I.toneMapping=et}function _a(R,ee,me){let le=ee.isScene===!0?ee.overrideMaterial:null;for(let ue=0,De=R.length;ue<De;ue++){let Xe=R[ue],{object:Ue,geometry:ze,group:Ke}=Xe,et=Xe.material;et.allowOverride===!0&&le!==null&&(et=le),Ue.layers.test(me.layers)&&Kh(Ue,ee,me,ze,et,Ke)}}function Kh(R,ee,me,le,ue,De){B!==null&&ue.isNodeMaterial&&B.setObject(R,ue),R.onBeforeRender(I,ee,me,le,ue,De),R.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ue.onBeforeRender(I,ee,me,le,R,De),ue.transparent===!0&&ue.side===qt&&ue.forceSinglePass===!1?(ue.side=en,ue.needsUpdate=!0,I.renderBufferDirect(me,ee,le,ue,R,De),ue.side=Qi,ue.needsUpdate=!0,I.renderBufferDirect(me,ee,le,ue,R,De),ue.side=qt):I.renderBufferDirect(me,ee,le,ue,R,De),R.onAfterRender(I,ee,me,le,ue,De)}function jh(R){let ee=0;for(let me of R)me.texture!==null&&ee++;return ee}function Jr(R,ee,me){ee.isScene!==!0&&(ee=Pe);let le=U.get(R),ue=w.state.lights,De=w.state.shadowsArray,Xe=ue.state.version,Ue=z.getParameters(R,ue.state,De,ee,me,w.state.lightProbeGridArray),ze=z.getProgramCacheKey(Ue),Ke=le.programs;le.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?ee.environment:null,le.fog=ee.fog;let et=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;le.envMap=A.get(R.envMap||le.environment,et),le.envMapRotation=le.environment!==null&&R.envMap===null?ee.environmentRotation:R.envMapRotation,Ke===void 0&&(R.addEventListener("dispose",tt),Ke=new Map,le.programs=Ke,le.programVariants=new Map);let ct=Ke.get(ze);if(ct!==void 0){if(le.currentProgram===ct&&le.lightsStateVersion===Xe)return $h(R,Ue),ct}else Ue.uniforms=z.getUniforms(R),B!==null&&R.isNodeMaterial&&B.build(R,me,Ue),R.onBeforeCompile(Ue,I),ct=z.acquireProgram(Ue,ze),Ke.set(ze,ct),le.uniforms=Ue.uniforms;let Ye=le.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ye.clippingPlanes=$.uniform),$h(R,Ue),le.needsLights=Om(R),le.lightsStateVersion=Xe,le.needsLights&&(Ye.ambientLightColor.value=ue.state.ambient,Ye.sunLights.value=ue.state.sun,Ye.sunLightShadows.value=ue.state.sunShadow,Ye.directionalLights.value=ue.state.directional,Ye.directionalLightShadows.value=ue.state.directionalShadow,Ye.spotLights.value=ue.state.spot,Ye.spotLightShadows.value=ue.state.spotShadow,Ye.rectAreaLights.value=ue.state.rectArea,Ye.ltc_1.value=ue.state.rectAreaLTC1,Ye.ltc_2.value=ue.state.rectAreaLTC2,Ye.pointLights.value=ue.state.point,Ye.pointLightShadows.value=ue.state.pointShadow,Ye.hemisphereLights.value=ue.state.hemi,Ye.sunShadowMatrix.value=ue.state.sunShadowMatrix,Ye.sunShadowCascade.value=ue.state.sunShadowCascade,Ye.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ue.state.spotLightMatrix,Ye.spotLightMap.value=ue.state.spotLightMap,Ye.pointShadowMatrix.value=ue.state.pointShadowMatrix),le.numLightProbeGrids=jh(w.state.lightProbeGridArray),le.currentProgram=ct,le.uniformsList=null,ct}function Um(R,ee,me,le,ue){let De=U.get(R),Xe=De.currentProgram.id+","+le+","+ue,Ue=De.programVariants.get(Xe);return Ue===void 0?(Ue=Jr(R,ee,me),De.programVariants.set(Xe,Ue)):(De.currentProgram=Ue,De.uniformsList=null,De.outputColorSpace=le,De.toneMapping=ue),Ue}function Qh(R){if(R.uniformsList===null){let ee=R.currentProgram.getUniforms();R.uniformsList=Ir.seqWithValue(ee.seq,R.uniforms)}return R.uniformsList}function $h(R,ee){let me=U.get(R);me.outputColorSpace=ee.outputColorSpace,me.batching=ee.batching,me.batchingColor=ee.batchingColor,me.instancing=ee.instancing,me.instancingColor=ee.instancingColor,me.instancingMorph=ee.instancingMorph,me.skinning=ee.skinning,me.morphTargets=ee.morphTargets,me.morphNormals=ee.morphNormals,me.morphColors=ee.morphColors,me.morphTargetsCount=ee.morphTargetsCount,me.numClippingPlanes=ee.numClippingPlanes,me.numIntersection=ee.numClipIntersection,me.vertexAlphas=ee.vertexAlphas,me.vertexTangents=ee.vertexTangents,me.toneMapping=ee.toneMapping}function Nm(R,ee,me,le,ue){ee.isScene!==!0&&(ee=Pe),N.resetTextureUnits();let De=ee.fog,Xe=le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial?ee.environment:null,Ue=Q===null?I.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ut.workingColorSpace,ze=le.isMeshStandardMaterial||le.isMeshLambertMaterial&&!le.envMap||le.isMeshPhongMaterial&&!le.envMap,Ke=A.get(le.envMap||Xe,ze),et=le.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,ct=!!me.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Ye=!!me.morphAttributes.position,lt=!!me.morphAttributes.normal,Ot=!!me.morphAttributes.color,Et=Xn;le.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Et=I.toneMapping);let wt=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,tn=wt!==void 0?wt.length:0,qe=U.get(le),un=w.state.lights;if(it===!0&&(ft===!0||R!==re)){let Rt=R===re&&le.id===K;$.setState(le,R,Rt)}let vt=!1,ps=!1;le.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==un.state.version||ue.isBatchedMesh&&qe.batching===!1||!ue.isBatchedMesh&&qe.batching===!0||ue.isBatchedMesh&&qe.batchingColor===!0&&ue._colorsTexture===null||ue.isBatchedMesh&&qe.batchingColor===!1&&ue._colorsTexture!==null||ue.isInstancedMesh&&qe.instancing===!1||!ue.isInstancedMesh&&qe.instancing===!0||ue.isSkinnedMesh&&qe.skinning===!1||!ue.isSkinnedMesh&&qe.skinning===!0||ue.isInstancedMesh&&qe.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&qe.instancingColor===!1&&ue.instanceColor!==null||ue.isInstancedMesh&&qe.instancingMorph===!0&&ue.morphTexture===null||ue.isInstancedMesh&&qe.instancingMorph===!1&&ue.morphTexture!==null||qe.envMap!==Ke||le.fog===!0&&qe.fog!==De||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==$.numPlanes||qe.numIntersection!==$.numIntersection)||qe.vertexAlphas!==et||qe.vertexTangents!==ct||qe.morphTargets!==Ye||qe.morphNormals!==lt||qe.morphColors!==Ot||qe.morphTargetsCount!==tn||qe.numLightProbeGrids!==jh(w.state.lightProbeGridArray)?vt=!0:(qe.outputColorSpace!==Ue||qe.toneMapping!==Et)&&(ps=!0):(vt=!0,qe.__version=le.version);let nn=qe.currentProgram;(vt===!0||ps===!0)&&(nn=ps===!0?Um(le,ee,ue,Ue,Et):Jr(le,ee,ue),B&&le.isNodeMaterial&&B.onUpdateProgram(le,nn,qe));let Ma=!1,Vi=!1,ms=!1,mt=nn.getUniforms(),Jt=qe.uniforms;if(k.useProgram(nn.program)&&(Ma=!0,Vi=!0,ms=!0),le.id!==K&&(K=le.id,Vi=!0),Ma||re!==R){k.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),mt.setValue(E,"projectionMatrix",R.projectionMatrix),mt.setValue(E,"viewMatrix",R.matrixWorldInverse);let Wt=mt.map.cameraPosition;Wt!==void 0&&Wt.setValue(E,xe.setFromMatrixPosition(R.matrixWorld)),Z.logarithmicDepthBuffer&&mt.setValue(E,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&mt.setValue(E,"isOrthographic",R.isOrthographicCamera===!0),re!==R&&(re=R,Vi=!0,ms=!0)}if(qe.needsLights&&(un.state.sunShadowMap.length>0&&mt.setValue(E,"sunShadowMap",un.state.sunShadowMap,N),un.state.directionalShadowMap.length>0&&mt.setValue(E,"directionalShadowMap",un.state.directionalShadowMap,N),un.state.spotShadowMap.length>0&&mt.setValue(E,"spotShadowMap",un.state.spotShadowMap,N),un.state.pointShadowMap.length>0&&mt.setValue(E,"pointShadowMap",un.state.pointShadowMap,N)),ue.isSkinnedMesh){mt.setOptional(E,ue,"bindMatrix"),mt.setOptional(E,ue,"bindMatrixInverse");let Rt=ue.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),mt.setValue(E,"boneTexture",Rt.boneTexture,N))}ue.isBatchedMesh&&(mt.setOptional(E,ue,"batchingTexture"),mt.setValue(E,"batchingTexture",ue._matricesTexture,N),mt.setOptional(E,ue,"batchingIdTexture"),mt.setValue(E,"batchingIdTexture",ue._indirectTexture,N),mt.setOptional(E,ue,"batchingColorTexture"),ue._colorsTexture!==null&&mt.setValue(E,"batchingColorTexture",ue._colorsTexture,N));let Qn=me.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&L.update(ue,me,nn),(Vi||qe.receiveShadow!==ue.receiveShadow)&&(qe.receiveShadow=ue.receiveShadow,mt.setValue(E,"receiveShadow",ue.receiveShadow)),(le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial)&&le.envMap===null&&ee.environment!==null&&(Jt.envMapIntensity.value=ee.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=ny()),Vi){if(mt.setValue(E,"toneMappingExposure",I.toneMappingExposure),qe.needsLights&&Fm(Jt,ms),De&&le.fog===!0&&X.refreshFogUniforms(Jt,De),X.refreshMaterialUniforms(Jt,le,ye,fe,w.state.transmissionRenderTarget[R.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Rt=y,Wt=0;for(let ci of w.state.lightProbeGridArray)ci.texture!==null&&(Rt.textures[Wt]=ci.texture,Rt.min[Wt]=ci.boundingBox.min,Rt.max[Wt]=ci.boundingBox.max,Rt.resolution[Wt]=ci.resolution,Rt.intensity[Wt]=ci.intensity,Wt++);for(let ci in Rt)Rt[ci].length=Wt;Jt.probesSH.value=Rt.textures,Jt.probesMin.value=Rt.min,Jt.probesMax.value=Rt.max,Jt.probesResolution.value=Rt.resolution,Jt.probesIntensity.value=Rt.intensity}Ir.upload(E,Qh(qe),Jt,N)}if(le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Ir.upload(E,Qh(qe),Jt,N),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&mt.setValue(E,"center",ue.center),mt.setValue(E,"modelViewMatrix",ue.modelViewMatrix),mt.setValue(E,"normalMatrix",ue.normalMatrix),mt.setValue(E,"modelMatrix",ue.matrixWorld),le.uniformsGroups!==void 0){let Rt=le.uniformsGroups;for(let Wt=0,ci=Rt.length;Wt<ci;Wt++){let tf=Rt[Wt];Ee.update(tf,nn),Ee.bind(tf,nn)}}return nn}function Fm(R,ee){R.ambientLightColor.needsUpdate=ee,R.sunLights.needsUpdate=ee,R.sunLightShadows.needsUpdate=ee,R.directionalLights.needsUpdate=ee,R.directionalLightShadows.needsUpdate=ee,R.pointLights.needsUpdate=ee,R.pointLightShadows.needsUpdate=ee,R.spotLights.needsUpdate=ee,R.spotLightShadows.needsUpdate=ee,R.rectAreaLights.needsUpdate=ee,R.hemisphereLights.needsUpdate=ee}function Om(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(R,ee,me){let le=U.get(R);le.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),U.get(R.texture).__webglTexture=ee,U.get(R.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:me,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,ee){let me=U.get(R);me.__webglFramebuffer=ee,me.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(R,ee=0,me=0){Q=R,se=ee,W=me;let le=null,ue=!1,De=!1;if(R){let Ue=U.get(R);if(Ue.__useDefaultFramebuffer!==void 0){k.bindFramebuffer(E.FRAMEBUFFER,Ue.__webglFramebuffer),oe.copy(R.viewport),ce.copy(R.scissor),be=R.scissorTest,k.viewport(oe),k.scissor(ce),k.setScissorTest(be),K=-1;return}else if(Ue.__webglFramebuffer===void 0)N.setupRenderTarget(R);else if(Ue.__hasExternalTextures)N.rebindTextures(R,U.get(R.texture).__webglTexture,U.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let et=R.depthTexture;if(Ue.__boundDepthTexture!==et){if(et!==null&&U.has(et)&&(R.width!==et.image.width||R.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(R)}}let ze=R.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(De=!0);let Ke=U.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ke[ee])?le=Ke[ee][me]:le=Ke[ee],ue=!0):R.samples>0&&N.useMultisampledRTT(R)===!1?le=U.get(R).__webglMultisampledFramebuffer:Array.isArray(Ke)?le=Ke[me]:le=Ke,oe.copy(R.viewport),ce.copy(R.scissor),be=R.scissorTest}else oe.copy(Fe).multiplyScalar(ye).round(),ce.copy(ke).multiplyScalar(ye).round(),be=Ve;if(me!==0&&(le=O),k.bindFramebuffer(E.FRAMEBUFFER,le)&&k.drawBuffers(R,le),k.viewport(oe),k.scissor(ce),k.setScissorTest(be),ue){let Ue=U.get(R.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ue.__webglTexture,me)}else if(De){let Ue=ee;for(let ze=0;ze<R.textures.length;ze++){let Ke=U.get(R.textures[ze]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+ze,Ke.__webglTexture,me,Ue)}}else if(R!==null&&me!==0){let Ue=U.get(R.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ue.__webglTexture,me)}K=-1};function ef(R){let ee=U.get(R);return(ee.__readFormat!==R.format||ee.__readType!==R.type)&&(ee.__readFormat=R.format,ee.__readType=R.type,ee.__formatReadable=Z.textureFormatReadable(R.format),ee.__typeReadable=Z.textureTypeReadable(R.type)),ee}this.readRenderTargetPixels=function(R,ee,me,le,ue,De,Xe,Ue=0){if(!(R&&R.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=U.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe]),Array.isArray(ze)&&(ze=ze[0]),ze){let Ke=k.getBoundFramebuffer(E.READ_FRAMEBUFFER);k.bindFramebuffer(E.READ_FRAMEBUFFER,ze);try{let et=R.textures[Ue],ct=et.format,Ye=et.type;R.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ue);let lt=ef(et);if(lt.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=R.width-le&&me>=0&&me<=R.height-ue&&E.readPixels(ee,me,le,ue,Se.convert(ct),Se.convert(Ye),De)}finally{k.bindFramebuffer(E.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(R,ee,me,le,ue,De,Xe,Ue=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=U.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe]),Array.isArray(ze)&&(ze=ze[0]),ze)if(ee>=0&&ee<=R.width-le&&me>=0&&me<=R.height-ue){let Ke=k.getBoundFramebuffer(E.READ_FRAMEBUFFER);k.bindFramebuffer(E.READ_FRAMEBUFFER,ze);let et=R.textures[Ue],ct=et.format,Ye=et.type;R.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ue);let lt=ef(et);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Ot),E.bufferData(E.PIXEL_PACK_BUFFER,De.byteLength,E.STREAM_READ),E.readPixels(ee,me,le,ue,Se.convert(ct),Se.convert(Ye),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),k.bindFramebuffer(E.READ_FRAMEBUFFER,Ke);let Et=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Rd(E,Et,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Ot),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,De),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer(Ot),E.deleteSync(Et),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,ee=null,me=0){let le=Math.pow(2,-me),ue=Math.floor(R.image.width*le),De=Math.floor(R.image.height*le),Xe=ee!==null?ee.x:0,Ue=ee!==null?ee.y:0;N.setTexture2D(R,0),k.activeTexture(E.TEXTURE0),E.copyTexSubImage2D(E.TEXTURE_2D,me,0,0,Xe,Ue,ue,De),k.unbindTexture()},this.copyTextureToTexture=function(R,ee,me=null,le=null,ue=0,De=0){let Xe,Ue,ze,Ke,et,ct,Ye,lt,Ot,Et=R.isCompressedTexture?R.mipmaps[De]:R.image;if(me!==null)Xe=me.max.x-me.min.x,Ue=me.max.y-me.min.y,ze=me.isBox3?me.max.z-me.min.z:1,Ke=me.min.x,et=me.min.y,ct=me.isBox3?me.min.z:0;else{let mt=Math.pow(2,-ue);Xe=Math.floor(R.width*mt),Ue=Math.floor(R.height*mt),R.isDataArrayTexture?ze=Et.depth:R.isData3DTexture?ze=Math.floor(Et.depth*mt):ze=1,Ke=0,et=0,ct=0}le!==null?(Ye=le.x,lt=le.y,Ot=le.z):(Ye=0,lt=0,Ot=0);let wt=Se.convert(ee.format),tn=Se.convert(ee.type),qe;ee.isData3DTexture?(N.setTexture3D(ee,0),qe=E.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(N.setTexture2DArray(ee,0),qe=E.TEXTURE_2D_ARRAY):(N.setTexture2D(ee,0),qe=E.TEXTURE_2D),k.activeTexture(E.TEXTURE0),k.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,ee.flipY),k.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),k.pixelStorei(E.UNPACK_ALIGNMENT,ee.unpackAlignment);let un=k.getParameter(E.UNPACK_ROW_LENGTH),vt=k.getParameter(E.UNPACK_IMAGE_HEIGHT),ps=k.getParameter(E.UNPACK_SKIP_PIXELS),nn=k.getParameter(E.UNPACK_SKIP_ROWS),Ma=k.getParameter(E.UNPACK_SKIP_IMAGES);k.pixelStorei(E.UNPACK_ROW_LENGTH,Et.width),k.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Et.height),k.pixelStorei(E.UNPACK_SKIP_PIXELS,Ke),k.pixelStorei(E.UNPACK_SKIP_ROWS,et),k.pixelStorei(E.UNPACK_SKIP_IMAGES,ct);let Vi=R.isDataArrayTexture||R.isData3DTexture,ms=ee.isDataArrayTexture||ee.isData3DTexture;if(R.isDepthTexture){let mt=U.get(R),Jt=U.get(ee),Qn=U.get(mt.__renderTarget),Rt=U.get(Jt.__renderTarget);k.bindFramebuffer(E.READ_FRAMEBUFFER,Qn.__webglFramebuffer),k.bindFramebuffer(E.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Wt=0;Wt<ze;Wt++)Vi&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,U.get(R).__webglTexture,ue,ct+Wt),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,U.get(ee).__webglTexture,De,Ot+Wt)),E.blitFramebuffer(Ke,et,Ke+Xe,et+Ue,Ye,lt,Ye+Xe,lt+Ue,E.DEPTH_BUFFER_BIT,E.NEAREST);k.bindFramebuffer(E.READ_FRAMEBUFFER,null),k.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(ue!==0||R.isRenderTargetTexture||U.has(R)){let mt=U.get(R),Jt=U.get(ee);k.bindFramebuffer(E.READ_FRAMEBUFFER,G),k.bindFramebuffer(E.DRAW_FRAMEBUFFER,ne);for(let Qn=0;Qn<ze;Qn++)Vi?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,mt.__webglTexture,ue,ct+Qn):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,mt.__webglTexture,ue),ms?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Jt.__webglTexture,De,Ot+Qn):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Jt.__webglTexture,De),ue!==0?E.blitFramebuffer(Ke,et,Ke+Xe,et+Ue,Ye,lt,Ye+Xe,lt+Ue,E.COLOR_BUFFER_BIT,E.NEAREST):ms?E.copyTexSubImage3D(qe,De,Ye,lt,Ot+Qn,Ke,et,Xe,Ue):E.copyTexSubImage2D(qe,De,Ye,lt,Ke,et,Xe,Ue);k.bindFramebuffer(E.READ_FRAMEBUFFER,null),k.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else ms?R.isDataTexture||R.isData3DTexture?E.texSubImage3D(qe,De,Ye,lt,Ot,Xe,Ue,ze,wt,tn,Et.data):ee.isCompressedArrayTexture?E.compressedTexSubImage3D(qe,De,Ye,lt,Ot,Et.width,Et.height,ze,wt,Et.data):E.texSubImage3D(qe,De,Ye,lt,Ot,Xe,Ue,ze,wt,tn,Et):R.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,De,Ye,lt,Xe,Ue,wt,tn,Et.data):R.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,De,Ye,lt,Et.width,Et.height,wt,Et.data):E.texSubImage2D(E.TEXTURE_2D,De,Ye,lt,Xe,Ue,wt,tn,Et);k.pixelStorei(E.UNPACK_ROW_LENGTH,un),k.pixelStorei(E.UNPACK_IMAGE_HEIGHT,vt),k.pixelStorei(E.UNPACK_SKIP_PIXELS,ps),k.pixelStorei(E.UNPACK_SKIP_ROWS,nn),k.pixelStorei(E.UNPACK_SKIP_IMAGES,Ma),De===0&&ee.generateMipmaps===!0&&ee.mipmapsAutoUpdate===!0&&E.generateMipmap(qe),k.unbindTexture()},this.initRenderTarget=function(R){U.get(R).__webglFramebuffer===void 0&&N.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?N.setTextureCube(R,0):R.isData3DTexture?N.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?N.setTexture2DArray(R,0):N.setTexture2D(R,0),k.unbindTexture()},this.resetState=function(){se=0,W=0,Q=null,k.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};function Ec(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ht;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=xp(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][h]);let p=xp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function xp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?on:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Tt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,d=u.count;h<d;h++)for(let p=0;p<t;p++){let _=u.getComponent(h,p);a.setComponent(h+f,p,_)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var iy=new Float64Array(1),Tb=new Int32Array(iy.buffer);var vp=[[-510,-300],[-255,-238],[-152,-210],[-45,-189],[9,-169],[73,-130],[97,-101],[108,-95],[140,-103],[109,-51],[92,-43],[90,-38],[89,31],[72,56],[68,65],[67,77],[68,96],[74,158],[76,177],[109,268],[190,390],[72,495],[-490,560]],sy=[[106,-77],[105,-69],[99,-59],[90,-51],[81,-44],[81,-24],[81,28],[78,34],[64,55],[62,73],[62,88],[69,151]],ia=[[68,180],[56,84],[57,66],[62,32],[61,25],[56,10],[56,-6],[62,-28],[61,-44],[78,-48],[90,-55],[99,-65],[102,-75],[100,-84],[95,-90],[-3,-162],[-64,-184]],sa=[[104,-77,146,-77],[146,-77,170.5,-64.7]],ra=[[146,-77,4.35],[170.5,-64.7,6.5]],zs={x:78.8,z:-20.16,yaw:.499,pitch:.018};function yp(i){let e=Math.min(31,1.79-(120.77-zs.x)*Math.tan(i-.081));return{...zs,z:e,yaw:i-.041}}function Cc(i,e,[t,n,s,r]){let o=s-t,a=r-n,l=Math.max(0,Math.min(1,((i-t)*o+(e-n)*a)/(o*o+a*a)));return Math.hypot(i-t-o*l,e-n-a*l)}function ry(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[o,a]=t[s],[l,c]=t[r];a>e!=c>e&&i<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}var oy=[[-210,-100],[61,-100],[87,-93],[101,-85],[106,-78],...sy,[-210,151]];function _p(){let i=[],e=[[0,0,5.55]],t=(l,c,u,f)=>i.push([l,c,u*.5+.32,f*.5+.32]),n=(l,c,u)=>e.push([l,c,u+.3]);function s(l,c){return!ry(l,c,oy)&&!sa.some(u=>Cc(l,c,u)<1.48)&&!ra.some(([u,f,h])=>Math.hypot(l-u,c-f)<h-.38)?!1:r(l,c)}function r(l,c){return!i.some(([u,f,h,d])=>Math.abs(l-u)<h&&Math.abs(c-f)<d)&&!e.some(([u,f,h])=>(l-u)**2+(c-f)**2<h*h)}function o(l,c,u,f){let h=Math.max(1,Math.ceil(Math.hypot(u,f)/.18));for(let d=1;d<=h;d++)if(!r(l+u*d/h,c+f*d/h))return(d-1)/h;return 1}function a(l,c,u){let f=Math.max(1,Math.ceil(Math.hypot(c,u)/.14));c/=f,u/=f;for(let h=0;h<f;h++)s(l.x+c,l.z+u)?(l.x+=c,l.z+=u):s(l.x+c,l.z)?l.x+=c:s(l.x,l.z+u)&&(l.z+=u)}return{block:t,round:n,valid:s,move:a,sight:o}}var Ur=`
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
`;var{sin:ts,cos:Rc,abs:bp,exp:ay,pow:ly,min:Nr,max:oa}=Math,Ah=(i,e)=>Math.sign(i)*ly(bp(i),e);function Mp(i,e,t){let n=new As(1,e?t?17:23:10,e?t?11:14:7),s=n.attributes.position,r=[],o=new Ne,a=new H;for(let l=0;l<s.count;l++){a.fromBufferAttribute(s,l);let{x:c,y:u,z:f}=a;c=Ah(c,.79),f=Ah(f,.72),u=Ah(u,.8);let h=c*.95+f*.37+u*.36,d=f*.93-c*.43,p=ay(-bp(ts(3.1*h+.38*ts(d*4.6)+i))*11),_=.082*ts(4.1*c+8*f+i)*Rc(6*u+1.9*i)+.045*Rc(13*u+c*5+i+7*f),m=.09*ts(5*f-u*4+i)+.06*c-.066*f,g=1+_-.098*p,v=.62+.05*ts(i*1.8);s.setXYZ(l,c*g+.072*u,Nr(u*.89,v+u*.14)+m+_-.065*p,f*g+.065*ts(i+u*4)),o.setHex([8618366,7695720,6907749,8353132,8090475,8617592][i]),o.multiplyScalar(oa(.25,.79+.28*u+1.12*_-.32*p)).toArray(r,l*3)}return n.computeVertexNormals(),n.setAttribute("color",new He(r,3)),n}function cy(i,e){let t=Uint8Array.from({length:110592},()=>e()*256),n=new qi(t,48,48,48);n.format=Bi,n.magFilter=dt,n.minFilter=Lt,n.wrapS=n.wrapT=n.wrapR=Xt,n.generateMipmaps=!0,n.needsUpdate=!0;let s=new Ct({vertexColors:!0,roughness:.79});return s.onBeforeCompile=r=>{r.uniforms.screeTime=i,r.uniforms.crystal={value:n},r.vertexShader=Ur+`varying vec3 littoral;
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
    normal=normalize(mix(normal,mat3(viewMatrix)*vec3(0.,1.,0.),pool));`)},s}function Sp(i,e,t,{clock:n=new _t(0)}={}){let s=773541,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,o=cy(n,r),a=[],l=[],c=512,u=1024,f=new Uint8Array(c*u),h=(v,M,y,T,w)=>{let x=Rc(w),S=ts(w),P=(v-52)*4,I=(M+118)*4,F=Math.ceil((oa(y,T)+2.2)*4);for(let B=oa(0,Math.floor(I)-F);B<=Nr(u-1,I+F);B++)for(let O=oa(0,Math.floor(P)-F);O<=Nr(c-1,P+F);O++){let G=(O+.5-P)*.25,ne=(B+.5-I)*.25,se=(Math.sqrt(((x*G-S*ne)/y)**2+((S*G+x*ne)/T)**2)-1)*Nr(y,T),W=B*c+O;f[W]=oa(f[W],Nr(255,Math.round(191.25-85*se)))}};e.forEach((v,M)=>{let y=Mp(M,!1,t),T=Mp(M,!0,t),w=[[],[],[],[]];for(let[x,S]of v){let P=new H,I=new Mn,F=new H;x.decompose(P,I,F);let{x:B,z:O}=P;if(B>85&&B<100&&O>-38&&O<30){let se=bt.smoothstep(B,85,89)*(1-bt.smoothstep(B,95,100));F.y*=1-.64*se,P.y-=.2*se;let W=new Gn().setFromQuaternion(I,"YXZ");W.x*=.45,W.z*=.36,I.setFromEuler(W),x.compose(P,I,F)}let G=Math.atan2(-x.elements[2],x.elements[0]);P.y+F.y*.9>-2.84&&h(B,O,F.x*.925,F.z*.925,G);let ne=B>92&&O<-32&&O>-110?B>124?3:0:O>-45&&O<45&&B>74?1:2;if(w[ne].push([x,S]),B>72&&O>-105&&O<53&&F.x>.94)for(let se=0;se<(t?2:4);se++){let W=r()*Math.PI*2,Q=.06+r()*.28,K=B+Rc(W)*F.x,re=O+ts(W)*F.z,oe=new At;oe.position.set(K,-2.77+r()*.17,re),oe.scale.set(Q*1.6,Q*.72,Q),oe.rotation.set(r(),r()*3,r()*.33),oe.updateMatrix(),l.push([oe.matrix,new Ne().setScalar(.36+r()*.74)])}}w.forEach((x,S)=>{if(!x.length)return;let P=new Ht(y,o,x.length);P.name="Littoral basalt",P.userData.reef=!0,x.forEach(([I,F],B)=>{P.setMatrixAt(B,I),P.setColorAt(B,F)}),P.computeBoundingSphere(),P.boundingSphere.radius+=3,P.receiveShadow=!0,P.castShadow=S!==2,i.add(P),S!==2&&a.push({mesh:P,coarse:y,fine:T,i:S})})});let d=new ws(1,0),p=[];for(let v=0;v<d.attributes.position.count;v++){let M=.13+.046*d.attributes.position.getY(v);p.push(M,M*.95,M*.91)}d.setAttribute("color",new He(p,3));let _=new Ht(d,o,l.length);l.forEach(([v,M],y)=>{_.setMatrixAt(y,v),_.setColorAt(y,M)}),_.name="Tide pebbles",_.receiveShadow=!0,i.add(_);let m=new Nt(f,c,u,Bi);return m.magFilter=m.minFilter=dt,m.needsUpdate=!0,Object.assign((v,M)=>{let{x:y,z:T}=v.position,w=Math.hypot(Math.max(0,97-y,y-159),Math.max(0,-103-T,T+32)),x=Math.hypot(Math.max(0,85-y),Math.max(0,Math.abs(T)-40)),S=Math.hypot(Math.max(0,124-y,y-151),Math.max(0,-70-T,T+29));for(let P of a){let F=(P.i===1?x:P.i===3?S:w)<(t?11:24)*M+(P.mesh.geometry===P.fine?5:0);P.mesh.geometry=F?P.fine:P.coarse}_.visible=Nr(x,w)<(t?35:58)*M},{field:m})}var uy="aGrceVJv8nhjYPWDX3f3iHNS8oZ0Yvh5d3T2cXdy8ZNocPtzcH39dntu/XJ6ev5ra3D6k3pq+45ve/yMe3b9gml22LhoWOSiVmvvp3dv7bloY/WsdFf0qmZ58LJ3ePWzcWP5nmxu+q97aPupd3H8pl14+Klue/upeXv8mnl4/baFWPVzhVn2lIRq+XqIa/yPi3v3b4d1/nGCdfaWhXn9jaFb6Y+YWvWBknntgady8YKUbfl3mXf7e5Jp+JaWd/qRg03osqNU4LiJduezqXPktYle8KyHdvKwnl3yraBv86eBYfmrhW/7ppFg+K2Sbfqsg3r+pYN5+beMev2wk3n2qU2H7ZNdivaYdovpgHCL9pdghee7eYnqtGCH9bV2hvSuWKbfolub7adzrumNd7Xhu2Cc8YR3nvaDaqD0oHil8bJngvtxY471d2mE+4tskPyPeYb8cHiC/YZ0kPl2eI38j2WD+6lxh/ywd4j9nnuB/bFmkPmsb5b4rnuP+q94n/mnh4raoZCL7aeJiPOMiI/ztoux64yHofaIhp7nuYuo8qqwiOqQrY7ltqCv3LOgoeyppYj0ip6d7HulhO+0m5zztoeC/XmEkvt3hYb8j4KU+5KUhPpxk5H0d5SE+ZGSlviWhYP5oYWE+7eEjvyohp73qJGF/KqlfviqkJP5tp2O9qliYcDUZ1LY21Bw2tZzbdziZV3p0XlX6NpdcujWdnflzl9m8cZxZu/HfmHzxnpp8N5fd/LMbXbw1Hl58sV4e/Dhp2XI1Ylx09WHStjXmHTe3IZj5dSgYOPViHjp4Jx26deKWvLRhm7zxIV88MSJdfPflWbvzKhr8MGUdvHDonjz02GUxtxtrtXZU4ze2HiR2tNfiOzbY6LmyXaL5tx7o+jcXYnzymyG8sNjmvDGcJHw1HyH88B8i/Lde5Xww3ij8syUi7XYmZHV1Iys3dazltjZkIzmz4yu6c+uhefVnpzm1ImH8MSMivDfiZTzy4qg8MuWhfLLpozzzJuV8NGWpO/PaWr3z3Vk+Mpxc/vEc3T61Hpu+bp6avrbe3L6x31y/dFrevjBdHz6yml5+Nl2e/7Zfnn4xXt7/sl8evzPfn7644Jo+8WEcfvFhmz51YN0/NyOafnGiXb9zo9y982adPjNh3r3yoV7/ceHfPjWgn3+0416+sGWevrDi3r92JN7+t1sg/nBdIP9xWqD+NhygvvSeIP3xX2B/MN7gvnTeoT+1G6L+MpvmPjOdI37w3OL+9h9ivzDeov6z3qW98N8lPnag4L4woSF/cqChffQg4P92oWL+cOGivzbgY/8zoOc+MeNgf3GjIP81pKE98CXhfnYjIj5z4qT+tKXjfrLk5T20C/Xl5uPwBQUOJjM6l/3XldXcnJyfd3GnraxoKAHFYoXzR0JCVBQcXNwCyVHTXt7X01yLzkKIjY2mcyMHBnEP/rb0sbI56zztpOAEhg3tqYZlIuUmkNzXkVvt7mPj6Sk0pCQlIGCAQghNpyKxBo4OhOOFlJwbbOyooISFRs50iMsbN2clIuIFBkaOtfM8EVZc3NzV3J81sbdtpGBAgIENDQawBseVlZxVQsLJXau9+/3TU1xcA4PLjacmUSoWXlvuu3zzs3OztOfkIABCiu2EBwbODaXzB8X+r3fm8+PhhIGNpKSgREBCAopKTgaGzk4IznmU2Vts6OCghQ5PDw9JHRuPdAgIAIMGUVh+szR0dt6Xl9fQ3nHx5e2kQICAQUjLjgZGjtiV10JCwokbPqs9npUQkJUDg4jNp2ZFkRdb76ayfHk4eXl59+VhAEKK5UTRlxeYTs4idi9vrnPi4uGAVA5mJgEAQhQCS0sIzk8HzwlL/nvv7e0hoKCGT58c3d7dz0KCgoFGA0PcrH85M7f+fnx9u+r48fVn5ERBQgDDycvNR08Ly/lQ1BQVHR/+uzsWQkFBQUNDA0undTBw5q42cfOPR/IzNnn89+mTFQtN9KHXHpiDwoinba+raSLxcJEAw8mO5ZDUVAJcHAPIzk8cnB835u9to+GghI9YW97e7r0CiVUUAwPJQ8nN93k5/v62drx5MrLy96dlAIFBlJTYmGuXWN0PtnsXU5fZ3742czhQ1EJDw4OVXaf0sPP3tbRzdnMxMDH1szmvK6qTHEtLjlVVQ9VVXBos7amoozFFQJSV1dif7RMUVZwcFVyPDx4dnzz37aTj8qiqHtvt7vv58lWcGASAw8lD2JsfuTn+NzZ3D3CyeHr89QgBSJ2rk5lv+7p7VRy/PTq6fe69OXN2c3hXV9fU1dzf//t9e/2+dnx5cnDyvL529qeNUVEUSUtMg8PDw8PYW2zuYeCEggKCmJlTWRrrqhMU3Fxc3N6eDwvP+ffn5uLyqSqu7+5rejjR4fEGhIIJHVlZ2+64+fZ3NzZ5cnl4eHhHg0iL7z8rru7r+nrYne79OzhWh49mvHxzeXh4+1dX3t+uu72uu7s8fHk4+f2/fbP3t6ZmYwBCywuDw8PDw8vs5OWpoIBCAolLC9ga7Kq4qtOTWV7X197X3d88fmf0ouEhu3//fzMjcoXGhobQU1tb7+//e3o6+f5+Hns6uHhyc1ZQm2y/f67u7urquv9b67q7OpSDg052M3Z5eLL2/b3935+6uzwrOHx287J5vH06urx09Obq0AJJSw1Dw8PcGwzlZSHgkACIiUlKm6xuaTi7a5Pe2buuq6uRfH4+N7TxRTEvPzxjhOJwTg8PGNPZ7+/u/fv7eTr7/X+el7h4cgbOR+0s6Cuvr65raRG6v+4yc7Z5AMDDy/aztnZ4+vz+XnsfvTkzc3w9O7rzsna+/zqXlpaW9aHqFFxdXgeVXJ3a2ncmIWBEggiKnV3vNeWpKTt8EflxtLSxsLD2/q45T0dHXr62BcNAgIaG3x+fru7u/+6rq6r66339/R5R8jIDBs5PG6zoKm2uY+Pj6nq8pnBipzMQQMPJCfz8c7m7e/z+Pg+E46697u1p6rJw968/F5dWVpeemOlSWVn7utad39pYY7MwBIDUlUraf/53dSL4uvlF8KL3tvN5rSn9ZEbPB5b+PjyWwlQUFU8fvy8nrS4uDU1W6ni3jJFWz4XyMpSQnd+vbOghpWVi4vFjcCLFRUhNjIWUVRwfPnly9ry5OfV1T6O/L6yo6aDgsCb+fu8uq9PS09nZ6/pr+7r7+96njExmqyoQVJTVWy2vPLz1cbFpqeljPL+9e20v7AWJkUexNPf3vHuQlBQVHo+OdCYMTAwICw1Fhk5OtDRxInD6+lfZ2OelYCCITGYxZvKhhQVES4uNo5GWnze2MzL3tjLy9PV0dGXloWFhYSIw/n+/r2+tbKhS0tLpejJ4anzrB0NISgxlBZBUlJTbGm89PLy44+9sKBE/v7yy/uxRBZ6o+DLz9/7uJpEA1BUYiYnGxgpNCAsfTWMDDk/3MzBGDmaY2ZFExUwkhFDbp+blo+GHBk4Nz99uEYdPt7Tx9vx8efn89vH0JiYFYrBwOe6+J6ebra3tKamp6OCjMbCw9UbDA4nLighNBZSVk13afrM8u3g5ZOSgMKe1szL35aNqezM4fbv//+HiYkWUAslcCcdUHQ/Kmy8zIxBHj/6qRwMIzcyE4kRAiEpKDIylZSYhYQSHBs3fb1jRkF8/+3z+Pjx8vb26OPH0iMPPc3s9F7k05ydtpOWh4OBgYHAx8LHxBoMHnJyciM3jlxeum+82Nj5ycjCmIXBzNjV1e37m8XS5OHz9uyaMhEVnI1QCyVzch1RdXd1abjkRU5fb2+qSVInK5ESAhgMHiMrKBEgMDAwFBRYWn1ubvCpTmdm6u3x+PHb2/Cp4Ov1cg8n+Ox5R8jM3Z2VlYWBgYGEhMXRwh8bOXhzc3NXcnz87u7x+vDy+djCyI3HzeHZ2NXduPDOzvDw5/XxyBgVFDidmlFWc69TVVW8/77+kY4TkWZmY0dJSVN2o0AMJ3NDVy8rYEJCBhoXRU5Pa73dzMzuruzlrOz08vatz8vg6vZaCXD6PT0bGR8/NzOchYSEiMDD09nnWVphd2dnSkpf/PqsWeXV1tzYxsbAw9vl4c7T0pycNeT0uObO+PBGHBgMYGlmTl976FxTcny9vocYBAQoM2NjR1yqTmemQFNzc0JTcmixSktcH2C3S0q///zO2vxeo7uj7v339+7p6+vt9l5WYrjJPVtZHz43M5yJicDK4+vz2c5be2u/urqupenz3j0fycPSOorBxcPL8eXh446KISkxmbyajRsuNYYcYGZraqGq7/Tj6E5Nd7a0RAgICyszMjUXyOCur6RBUlUnck1la2lgRIwZM7Onpa782vP5/l5msqHpY366rqrp6e737q/39O7u7lxZPC42MAUNxcvz7VkePDxhabjZmhMWys/e1T3k6x4KIiIFDTnY5VrrUAgFICkomJSJHicujUlnarOwgBCa2O7vr09OL5UQAQtUbJ/WmcTCzo6OjAMIDyd/Z2e/moqEiBmdtpatq+bb8/ndPT+whhY5M76nparq7PReXejlY2Ne6FxXci4uBgvZ8fPnWVdXcmxuFz2aH8LK59vZ2c3hHAklJQ8PLC8ncldRUU1xdCo0MC4nHnZ+r2dtJCoAUWJ+rq26rqpDLoUDcHFrvNWZxMnMxBQCAwgnbLf//K2NFAIcWX22l4+kytPV1dSZODARGA03sJOjpaquul7g4MncPczjT0pKSndFVHL29q3qV0NDbG5gZmZEyMPL09XZxhkMVHBwcU1lYR54d01KTU1xYx0/LyMmdm+7Z2VlZEhKZXvk5LhFqatCrOd+frj42dXMH+XIAg0OUnFstPnajxwDDkNPb7aThYSJOJjS0tDQ0A0NJi4xkpKDpqenq+Li49vY2eb8sWRLS65XY46OiokVFSEokJywkaOo4cvz+c4fW3p7ZWVlZ7JOWT76Y09OTl9eXWMvJmJ/bjImm5aREF2urOTk8I6NR6zq9vH42dnZ29l5rIwDHh5ad3Q/2vmNAw5VcmAynJyJFBghITrU0tLEGyM4FSEwMZKSlIvKyuPn5vHx29XUk5Gi4OV5whg4GhgYODo2NjAwkoLIzdvZW1p6/fb9u7tjRUQdPDczNeDpXfdPX3d3Z/ycNDSUhYWFE5qOjo+OiRQ0NRcf0dHR1dnlzdEQEhweeHx3d3za2o0DDlUnIxg71xcMDA0jLjvT0R8fxNDEGTs6Npg0mIvK5u3t7fLlzD02kojC8fRcTmdfTl1afH0/PD8jDR5VcCUPcHJ55fmbipQRFBg5Ozcyjs3t9+7p9764ycWYioohLtHSmcaFioURFSE0mR/N1dz4+OXJwRgMQ3tzeGH/uuEbGchaV3JVHT43BwMMDycvbvPxW15eXl6uZkc+npnUmczy9O7urMjCGjs4F/Lx9OqvZqpdTl13f3d6eVVwYlVVDyUlJz7ZxYoVISEHeFs8P57H2/H26uj22tXm49vRCiUtNYuYhTg4BBUaPz/ZzOX4+ri4jo3CW1pzYEMeLjO0qlxSDh5yVVVHHTc1QVJycmy0z5kyfk9PT2dLXXo+1dPf2NnYrEcWwBg4Ojo/8vD69O7kyB1aXXt/eDw9HicHBQ8PcHAn0dqNDA0mJ3hFWzw/+vHx+mNd6O3n+fLiHgsKJCrSwBU0eHJDHTJutM7Z2dk1MzJEFMQmVXI8CQ52aGmnSU5TQ2JiZaVGPyocDCdifzUYDSu2Zk9PrujqXvT9///yzIoVFRUUGBghNjc1GzsyMo2pXXtfX3x57M7DGg0iKmVlTVr4vKpBHnJydtgdeXz6eez6YUep5Ft4FwwLCwt0tOaoRnliYkJOZ7Hmy9vb0Tg2lRAcJi8ncmNWVm1otq2lSU5Oc2tqoUl7YRwOJy0sIg8JLTO0raaGGcbM+f1j8MzAFBUVFRgYDSp9blVUJSIhi4+tuqZFcoeDhRoND2Bqakuq6/m8o0llZ3t77erx+93c8PieF8AbeHgOCQtUcX645qvpXicnHl608/P17R8bGzeQgBJydnJ+u09Od2m+ua2hSEFyabGiSE9PQVpidHALcFR0aZeWhhIYONTXvPDMwsAZDAwMDAwnbGj+Yk1WVgkKI5fayx0eBwINDydwbLCwEIzK05wyXXtmru6u7+/z39bRmZmJGHh3rkxWcXFj+o7NzMgeelp629vz9fXoWEVha7ACBSp2a7r0Rer8l5WUm6agQHNpk4KorkRBWnB0cXFwVHVol5aCEg05P268rMjDylhSV1NSHnZsaXZ8Y01WUVBwLDXm4kVJTHNzcXVoaIEUwsgf1JyZNSYXzPTu7uve1pmZFBg/b7RFRU5NRc3ExMTN4V7qWefn9f79/V1OZ2ujAQEKLWy0rMzEH83SnJyVk6JJX7aRhMjgRlxPZWVlTWVlbWu0j4ISOT4+bjOJiAfmXFNXUlIedmhsJC24qalSUFRwL9GHGhBDZWVlc2xuj0YdHR85Li4iIibe2fDq6OU9OTIMHn2RiRghMo7CxsbG0dn0Y8LDx9PZvP737q+7u6lAUFR0N52ZF87T5/b0edSVg4LJlorQyeDo6fe79/f397tvvpaGghI+Pj43kgQAKmZJTFNSQXN3bHR0bJqNwI0OCyU1lBgaO3l7e19FP5WLFhwdHVsnJyIiL97a3I7hWloeOSYeLzoFBSI0xMjlW+H43PqawsMfOT59vbmr7bhjqkBRVnAsNjrEy/P59Hms5dGKwcbM8fBb5OHt8XmOzNjM1ZuUhYSCHD76eTkgBnWzsKBEDlhTc3V0dGxu5IzKGAUicAcZGjxpa7WvphAYKDLIHB1ZenJVDyItm84mIgZUVUMdOSYjIgoGCiyUzF5bW3k+NY7j4lp4f729luLy9EdHQFFWVAst19HN8fiOx9HZ7OHn7PF5PVvlrOzs5cfH1dnV0sSKzERIsmZeRWK/v7aAAEJCXVdzdHR0bvoXFhIICnB1q1g8Pm5qZquCEg0vYOBZXl5zclUJcC0qCiUlJSVw7l16QgwiIiUJJSyeE8Q95XnczeHqWXp/vfvPy9655MiMQVBUcXV/8fH4zsfT3vjs6uzl5Y4amdnZzOWsrva6tbWnqVuerK9LS6r3vrnYkxJCt6PpX01xdW360cSIAwlwdHfoXF5/aWlgRKJAYn2eW+rv715NU1ZxdSUNIyRwcvTtq+5EAyIsJAlUdpYZ0NHZ+PDkzOTue3+9+++rz9PDyutcTE1lb2P09/btq/P43D5b4eEfGw053PLmurW1p7WysqGk4trWnrhFqu/8zMyLCHK85OvuTWVttOHOzB1DTWV3uORRX2+9bjKGpKVP/txbW+PP9btPSmRKVh48L57cmtj0rqIBDy0tVHL586lFMtjV0R/Z2fy/v//5z+LL08/o7alEXn5jfmeuWfCmy97e3XnIwh0ODycvh/K8saOjo5aTg6Li896enhNErruu6MIJKt3Mw9q4Y7S0rursWl16tLjyFwtxb76emYmMqav1+D0fwpb7vLRmZqVMWDw5IyEhOjKOpElNbf559fX9o2a1pczQ0dX5/re/7/KLjeLz2kfIw8Pa+m9vu0YdNabr8/PfPcgZDg4PJyM4ijqVkpKFkpKBhOLmz9aciTK3sqGoHQ8s3R/D3p7Mlr6yqllH4ObT044LC3S8uMyJhBQN2Obb0RQYLp7dnjKOjaIcPDw5IyMpKDKo6a+79/b18fpjsbKhpambsr++k5ObjYmLj87MxMjCzvy+vv+tqFx+o+mjFzqZwuNaDg8NDSEhNjMyh4uLlNLG5+3vrcnAnZCxoKJBCSwuDQ9ydmG+t6ak4B/JyZb/QlBwf724h4QEBSUuzsvFDAgsK93YmYOEEhk8PDwnDycrnqnr/ffu9vbxPTQxkKGhoUuhsntiLj+GwNDQxMGKwsvz/r25m4uDFz+W6qNIci/m6+pTUgwNDSN9abKnr6/39vby5JqHjcvWlZWDoEAJdHVycXFxd7O0h6JGycnJ+7GhUXX/vq2GAgUKCimUGwkOWnZu+s6LgRQHWloeeGJVJ32f5O3weV7q7OwfFDCQkKGhoaOjq6thYaSox4rBitLy6v36npuPhhghIZyZtKFLakuvX1xBUg4nL2y2uaurXl7q5eTJxBnEx9idk4OCAWJtZqyaMjQxk5aHghLExs3XabBIZr65jYIBCgUFKSwLVFZadm685owSB3dnX197ZVdzfZWKiSAseObk4cgcBSiQsaOjhYWLj2GxgoLDx8XT+/pe9vjc3s+kWHh23diXsaGhoaGlqqpBU3J3aLb7puBbyMjNyeFZWR8f0JeVg4JBd7QQFIoVISgxlYQSAQ/Mz5+2sKDik5aGggMKCAg3KyQkcU97vriOpEFif2Pu97uvX+4eIiAVNC14ycPCjUZcfTGQkYGBkpIxM5GBiNNb4fPdPz1b5dnU0sLq7v252p6QkYOmpqSkqqpOZW+9tt+NyeXI4vPmH1lZWVs9n5CEwOH8hxQXBx4eJjaSlEdOTe7r+zOQoKLZi4SMqFNSWT8rLXZhe2a4ExgUHGFrru30Y+7pXU1xc11vaLjIwMHEHVl8nTGSgQAEKJCQgYjD/XtPq9k70MSZ0dHRxMbM2NjOmTGSkpKSg4bg6Omv/fuflIXGzODq9uvhWVlZWVszk4zG0dXm6F5CHSYHLjZpt6elqun9fTORoqrkyOioQVNcY2x2l56ZkRUYGBgNaLej4tqerOrp7ntfr2e0ycgcHR8fHz59NwQASE1skIGEh/6+/6elq/HMxdDSmdDQ0NDUmdGZMDAwkjAwFRoXPefz1dSYxdLRzOXl4+vq6l1dWW6xouPV1fmuUAYdFxs/brOxpo+r6ff415WDokasqahSVFN3bXI1mJgVOBoZGz9otqKk09cyzObmzMzyuI6Hq1xcWVsfYX9iBkIGZbGUFY7+/7m5tKGl6skdHjk40NTQ0NTU0cACAgUonDkjDTk8zc7R1NLe+PDG2PDh5+e6r6VJb7Gg4t7e+6xBVk1OTnydkJOPra3v7+3ZnZOChvRERlNXc2JiVR450Dk5GxkbLzOQgcrz2tLV5uvPz96ZwJSxSVxZWVt9aWACBS12owg1+P772t+TpqKoHR5aDh7c1cbH193wFgEIQmi8JycnJzzL5+bb+PrczMve8OHn8/u5q6X3noLK897dPUZeY09OX2E2lZibra3i483XnIKruagDVVVyciZVDh41NXh6X3N3Lzo4xtjY2vy67u/v9eaMMrZJSV1dXCUoAAIGbXYXUfS9ffmbi5WUhkQOHh4OJ/nbzdv7+nlEQFF1vj8nJycn+Of27fX43NDQ09zw4ef19drPq6odwuvt89f44Mg/uF1OXWGfnNSbi8PJ5dXUxrStqEFVJ1UnJw8OHmFme7v37l56PDnU1Nz4+twXjo7m7aNqt6RJQUNRCSwhB3FheI5R/f7dPcWJLpGBAg4nHg5y9efn8/v68KlGTbt4DSMnJ3b58/Hn89jGxdPemhOH3trPz5uPhozn7ers+fupRny85F1fZXLW1tTBxNj09vHN1pakQVJVVScnDwwebGmu/KwWHTw8G9HX3NzdmRgFITSUtLGmpIYSBQMIJCYvbCYmeHH3/dzGzeMmkhUMB2JzTXvv6+/2/t2ayOvv7lNVJycnfPnazsvPDQ052vzYFjSc09PT04vAyvKsDlV23UdTc3zz9l5XDiPW0tLV3Pr07OrblsqoU1dXekcOCiUtn87ZHxlbPFsfPtfd+NyZCAsLCiI3kIYWEhINB1F1YCcoNC5ud/fq583Z5B0NIwdib2a7r+nr9vf28A0PtLVPTkpkZGB83tPHwxkKCiIu3JpEG5XS0sWLicDFmxcDDSkvcFRwcvX27FIOJ5nH3tXd3dzl4ePRi8rgXur26lJUdH3+9ezh4VtbW1s83d3c2MYeVlZWcW6ViRYcRnNzZWRKSSNhYW5pR+Dj29HG4ENyYriaNDKaq+/99F5XQgtssaevtbJLpUMmGhqJBQoKLC/UmRYcOpyKhYUEBSMuJgMILCskC3B29efmWFNeW9ne3t/d3NnJ4+bO4OHs7O2uT0pka//27qngFzxbWVt83dHR0dnx9O56+tKKFxxcXmP/b65JTk+7/vo9yMrLx9V5R1665g0FIDGa7fR5eV6lVmy2re//p6eiQA8KBQUKCgskP9aZhxIbOhUVISAKJSwkCFB0KywlJHy67e3oWexZW9zf+/j42c7n7eHq6uzu6ve1S0tm9vAXRAwbOTV4en7wx9LW+PDMxtg9PcwfHR1bPvr6mqtO5vn53MbCyePL3tXN8fTqUgklKZzH2czMzI7of7a59bmmpqJAVkNSVHALcHa5jooVGUVhBxk5IyUlJSRQUHAvLCUl19jk4ePjzVlefv7++Nnb283Dx+Xs9u5PZ76mEBMbORYDCAkPIz95eeXL3t2ePcLH0tA9PVtZWWZnfvT0rKnt9fg9wsLJ5OPT1dPb1fCpUVRsfdrbx8ea8u3YnJyblpaHgkRFrk5NVnF7/YeEFTg5YWZBWHhhYXh2dFRWWj4tJS373tnk6OLLzfH8/PjZ29vOw8DFJnLsY7unz4QUJnh6RlEJCQkiLtTR2ev1/NzEy/Pz09LRzOVjZ7JiYngH5O3sPR/Cw8fM4PH529vemomNcry8/OXn5v60pomYmJWUhYGCwNr07k5OermahhIbP39/o0FOZ2dkTWVxWkdHPC0lbLa6uq6uqujn8fjZ1d759eQMCAosLdncl4/Khh5+/66qQFAJCSRs3t758fb05dvz9e3v89XZ8X60rUcmByb0zB8fHx/J2+Xh5tnMzd6HAg0jN9fczHn0/paCFJnW1zQVicDm/f1eQ1NXHnhdqk9va2+uXU+1u2VWVlRSRUVHPC1sbjIyNROpqe3xzjk73N75qQMODS+fztLUi8CJ+77/rqqiUQlWZbv99fz08OX09vb29u3t8fDwnpmLi8QYOZ7GxBobH1t57Ofn29vP+URMZWV/3dHQO9abi4gZO5yeNUfo7fR+eldDQ1NXcrpPT2d+fPTu97r0rENQVEJkoUhHbDecMDAwMDCO4Y4ZDS4uP7ykHBkbbpfDi9aKhDgzbn9FqaJJTWRn9/b19ebT2Xn09GPu5MnF1JnR1AUFBRWc1PJHGxo5P/rs6+v29vb86l9PrrTRwTg6lZuPHBwNOjacNeTt9Pp5WldDV1d6PRd4Rzw/NY6JlNjy7k1NbbKggBk3NjAEICAgKZTMjQwPIytuvERJT2dqkRQ4mIkZP25uNRMTpaFLS0vp7Pb15s/b0ZncNROJixghOpnWrFFQBiyfmodZW3n4+uzjDie89PTsRwcMIpkZGjs3n6ZAUAkKKTacmeTy3D3MyeHkc65bPDwbGzs5FBUhNJO0qkOxkYISFz4jIgoKCgosN5SICA8iKzMyE6OnsqMMDBs4FcRuabQaijV/sqenoUnh/P3uq+PH0tSKBATEVQ8iOtSZFkNWdX+K0Lju7vv5zlIJCjO0rkccCAgKNRs8fH+2h0BQCQskP52f5Ozx8MzJycz8pkY8Gxc8fBsZHSUsK5ASGDCSEkl791dUCwsKJSRshxQbGzkrLCAgNJeHEgweWh0bOZ2Qg8HQ1DOTj4+koqjevKzg4+PalhQIKn9dVgkiOiEFCj8ylCM73Zrk+fnx61EONzMTExYICSR4Xn5rvpaCAQtQVHR/aZPw8OTweeTJz9+tqFk8W3l4HVlUVCUrKAIFIiGH6a+vTlALCwskbWkWHFted3UlCiIsnYkcDB4eHVV2bjfQx9XVnZeHj42iqPPe0cji6/RFCAl0saZRUQkiICIiIzgNYn/6x8fe+JqsRBx9KwUMDlJTerr3vre5ixIICglUd3+0Ii6ZwZmZzMnz39riXV7u9ltaWldWVHQjBQoPJS7a/a5JTEpKTWVrtFxcc2VkZFYLJS2fxkZYelpTV3Zu+vj89vGfl4uPjYao7dvVzOGsVQ5QCS2TG2FKUQklJCRVDyZrtK3z9fz4xouGHH0tBlRU7u/v/Pzf35uGEgYKCiR/vAYFKNbDxdLVzvHV0o+vT0/u6llaV1dXclUPDw8PLTee8ulPZ0tPZ2/9SkpKZGtFQUJtbWunqk5nZ09Kej85P7xj6tWVlIuJjUepydvOzR5iQlAGJitia6BITHFtZlNyd7Tmy/P8+uXKGBEZM2hWVnGu4ubO1ZvS0hYDCQsLdCoGBSY/l+bn89rZ2Li6v7VLpUbh7FpaV1dzTU1NcVVwLX387azkjuTy/LG1S6GnRRYMYmu/v6ekq767r6VOeDk3tmOp59SShYUVMDAaOT3mWmKhSEpkZGuxh0FOZ7+jXHNsnIvP+fr6rKkDAw59sEVNR+TKw8fT0ouZjUFRVnF1Yg4eeT47mcnH1ry6v7KysaOiqOjLw+VjZ2RKSkpMUCRsbrh5qcrT2vG0t7GjooKGAgdsvbmWj6QfnJ64pUhcPG62RanjyQwFBQUEICAgLpmHM7FLS2ZmuBMHDFf9mhMHByMjO97x8JrMHVJTQ2xuMkXIwMPPy9Obm9+5qk5KZ2dzQ1o9PTuYwcfXvbe0uZaWloaiyMPL3/u3p6OuREBCdWu02DXIytPcYWuzloeCghIYOSuTlpuPhgwunZdFSEFafZAwicTgU1FQCAkiLCwsBw0pMzKOjsyOyAkPJ8wUAgUKCnRs+vDM0JkmUlNzd24yiYgUGNLPz9r1//+ur6+1T0NSDjk5G9TSx5+Xl5aWlpaFgYTAy8/fn5yFgYGERHNruMzH0cAZ0TVstpaLi4YSWFlbNpKVlIsUDicrM5SCQAcjKSAgIjXjqANQCXB0bHVCQmJobq3v9qlBCXAmwgIICgsLdW9j5I0bIzJCTWd7eBoVAggKLpvP/P//uGOurrhFQUEDDTkbPt7Pn5+cnJSUgYGEFdLb9vXemBUVNDJjZvDGxs3Gwx1Vdr2fi4uLEKWlTlwfOjYxJg5Vci8uMBIDAw8sLCQimcbKHFBUcW9ra7unZ7+9tK+npQMJDxMICAslJSRru+ztqQ4iLJFju0cdGQwJCQkv3/X/urz5mheJijQQSUxSPD0++PW5nDAwkpKBMBUb1Nb48e3CGRd+b2Pkw8fGwcXFzld2l5SFipljoKCopFxbO50yQ1UnJyIYBwNRVS0tIjnWx8NYU3tnb7d+9Lq7uv62t6eiAQYPCggICyUlbWqu7q5EUA8iKJ/MFh0dHlUJCXS9/7r8/PyOEhghLjOhSEFXfH7+ekUMBAQEBAQ6ORk5190+6l1fe//+rMituqPK09PVNSM0MDSe15OFgYjK6+5efW4eVVUPDg9iSkxWdSR4enlbW1lXd2+3tWau2J49tLOxo4IBDw8JCQkLJXRoaayurqVISkp1M5kWWB1aVVZNd770sbW1r+hJTnNhbrBASV97fn54HVJSUlVVDy81GTVu3d097K6m89/k4Lq/oaXp8dUbDQ0hN5/fi8DAyq2/sktqsq5aVQ4HJ2igQEJhe2d7Xl5eVVV2bGuxp6Wr2JlusYOCggEJcAkJVlZxdWi8rPK4ZqGhoBA2nUdcZmZKSme7/WO3saOr6KuqrkWckKNIS196PDwdU01NU1NVdjUffG76+NzZzubz36zo+JGjoFwOzT1DDid9n9rOyuKtv7WysqGg6exYAwoqN4cBLJf7tK5PT05TVXZoabSmpKTi1JWQgYESQVNVVVZlZGRka5qb2pqDgYGAAiudMkVrsqFLr+/9/7aTh6St6+ipiQQpkLGhSV14G2BmS6GqTk13Xll/bmN5+PDt7Obe2MjHmJIRAAlwfF5Tc2yfz87g6/22kZGQgIDA5IxQCy2TREAkn9/79bmmSUFXdmiQlIWFhobBMZIwMBtDU1Nzc2O0u7K6i4uUlIWEAQNSL5UwMWm0pqqvu6etNDCRj62rpIwUDSMoMZOjpU5aaLCgoKrpp19dXnxu+nk9mTVH5Pn44MvHGAUICwt0eF97b//m8uTr+ZyFipiYmNA9RlAIIigQROvf19eb0osXSU53fZyFMDCFhBggICk3PB4dWl5VIjucno6FBCAgMIQWQ1NwLCAos7Smq6enphIEIDGVlIeMjEFVDyMrlZGipAcokICAjKysWUdaPH2eFxk4NhMf2Pjq6OtZVAsLJXR29fW8+szw5O3nw8XHx9v5+jVGAQgKLDoYPPj719LF0pnkrntjxIgUODSJAw8lK24eHh4eHgkJLJyYhQUKCiIgIAcHV1ZVcWizlo+mpoeCEggNLjGcjuKoSVNXZX+dlYQSCCIpBAQNJhsHekdHbm7kFhs6nMfV3B/k6qkDBgokdvvb29aZ0NHMzOTo6+bb3vncPchAUVR2PB54fv742cfFmJXa5MbD4lkfPodBCXBsbkdeWVlVCQlwP4sYCwsLVHALCiUnV1dxabaWj4OBgYTAUh0bKZAyq6uqTl+6/NXUwRxTV3J4eCYNJmF7Tl9vuu5ERj7X1dXR0NAXFgIKCnR9+fHlxtCY1NHMzMnh5c7V1tw9yahMX2d7c3N/fvTnjcA4NpeO4+bpXFg++KtOZG1uuK7q6lVUVHPzww5NTVZUVFRUcC9yc2Vuk5SDgRERMpGuSRwjKJ2OqalG4PD07fPxXu7p7/27Zkp7b2aqX//6R6hc9N7evGOmwsGJQVR1f/7x5eXIw9LX3NnMwsLExtXd8OXm6FFNZ3tfZ29+7O2rREd9bo7j2/BEqnt+9q+7Zvo9F1lZWlrs9ufmXq6l6VdUVHFlZXt+MjuVkoEQYE+muLGiRjwrM5kTiRTEPris7fHy5uS0v7WyoUu7uOrr89wXjOLn27xvsqGq4/WvSmW+/KwfHx3q8d3W0cbAGSZ4/7676uSOBgaajpq4uPSs5O2qT2+82snO0c3u9/f2uPC4uPCOFBPO583O4/W6ionD7V1NZWdmq1UNItSYk7ehoaQyk0RGemw3mYmIGT0+3fqur6foj763u7SyoaqOzMnO0cHAws24vba0q6Wq92NP9/2sEw05zuXk09LSxAwPcndrt62kwsYGCyYNIzeePY7C2O3uudLSzcvb2/DMyRcmJiaOiYQEINTTzg8KJpw4ODl57f2++pqpUAoi1J62s5GCqPqTRFhefJ7RiRkfPj98vbenoaLmtpePuZGCosqKwcTBwcHHzL22vZuPpKrqzImZ2I0ZIi3y8ePP3tkbDlUvbGiWi4TDxkJi4hk5Ly6KiTLc5ebKz9rZ5PHYGw0KDw8iITAEBAUsN9oPCAogITk8PDw++dramRMDHTncbraTgYCInpGIHVs+OzkZHR8+N92fk4OBgsudk4uUkoukqKkZxBrFz8vZvbbfz8+PpKjih9CcjUFwdrjh5O3x8UdXV3ZskYWFis4edaOoHWFhDw0YO5fM8Ovv9fF57OUdDyUPBgUEBQUGBnVgHgoICCIjNDs+PHz+rcgyB0FZeX9ptoOAEZnQisEfW1s+Ix5HWicvn9bSisDA29eYhZicm49EqFgfMman6fbdnZ+tz8/KjI0Qmm6sXU13uMgfE83ZrEdH+ZeLwIvX3Al0kRxZf2BDT09+PdCZzHms5Xl5rk9NcVUDCAgKCgZ0bbBQBggICiE3fXphb2+rAyqxSUxXbrORgBF67cvL23le7lonJ0dSDy0v3/zk4uPGNDrU3Zubi4kWRlt/t6Gq7tydlZaPjYSIDDJvu6yprNiayBka0Z64RePe3s3q7fvcVXaHHDVpt09moxYTODo4OMQ9PnyxskulXFFRUVALJGhoEAEgQkpKR2drZ2drY6hAbbFMTFEtkIMQe/fp6ev1/mNFDicvJlJVLSu82I7KjQwKLC7d0piLwRkcrG6Xg4LJzNedlYWEwMADbLFFwsHBxdIXFh+xsbKhq/X18uTy/vRX2I0SNWhpRUUWQAgNIyM4NNTWnm6xoKKkX09KSkpkbbBIQGJvtUtKZ7+6/5oTjFppuVZRTHErh1+yrqjIyfP7hwMOJy94Q1FwK7zZjuLiHAktLd3Mx8XCGR08kJSBwcnn+dechYSLDFVsMozDy8vb3uVGYLOwEIDj/fLn49j6rOTOyFh8aCuUE6lETE1zJx4719Y3M5CDguK697VLSkqwkYCgRZ4yYU+u9drYjsLCH5+Xo1FRVnVh97REAQIFIZyLAw4nKn9DTmVrvMaa5KhYVnVt/67p9qkdGzk4ITW89Oz1+I4VBDR4c/7WyePj49v4eUd+sIERMNba8q3KmZ49yc7IU3QtLCDSHgNgoUpNU3LXOSyVMJKEw9r8tEVEABEwEQQFIipoY+Hz8/Hh4eHJ35WUEghUdfrwjRIBAgUpKzJSVWJsYV5eZv+aGTmWpKVkZ7+1r6dLqlhZHicnfLzx7Oz0qAEaN5+589vO5eDj29x5Rz6SAgd2vPK5h4gaO9TMzMkJJC0kdWADCCuwoEhJQyciLCEhBJTS2p68MhCCREVCDg8qbGhjjcfS0sTG5erzOyEFCiUqnsyIAQEMDSpssUxTc241W3g8PRsMOTe5tUu1v7Wnp6Glqu9fc2dru6/q7LikQB19N57j29vN4ert+PpHRRkMYn//urRERnlh+PDkyQglLC6RgAIFKSiAERERKnRyPA8iLJXY+p4yEBb3tUtKTW1rYY7FxdPHxsc9F+E8CgoLJSueyYYBCA4qbLa0RFx4NTJhRVseHh0efba3S7u3tLm3paKlr++7arKyoen29BABUnx9nsnOzdl5Wer8+mNEAw8tbpaRlICpfmA9iorBCCUtIiAgBQdiQgIEBAd2vu+tUlUiKJeamYQRmba+p6FLv7iZicvT1dXOzsfR0R4LCwsl3Z6OpEhMTHVsvZuNWA4KK7OhT0VDQ3i9trajrbyWm5emoqSl6fG2saaiqOzkA1BCZ2u87azs8Xlb7f24rBIBIi0tIgUFBSZ8FwwNGhoKJXQLCyUqbWpIUVIeL52T2ubiCQ8rM6OMiBSdtpuWpKnwjsbDW8ve3OXky9PVDwsLVHD73tirS0tKZL+52q1PTlYrkJGjoUlffrmflZaPi5Gcl4eipOKoy52Th4aMzslBTGWxt7quru7s+PTu9/SHAQMvbHVNVkJCc3paU1paWh52d2VKcW1qoKABUg45Ojae5utDVWxpsEAARb22m5aHjMTBxR8e4fHYzM3N8/VyVFRxd7r28vK6o6ChrfLx/GalTFUpMZGDoquam5+fm4+GipWXk6KMwMrL15WFhBnN8e6qq9qck2CprKz0uLisrERAUnZsYUVFZ0tLT19dU1NaV3y9v0hKbbOCggNSVVt4fZcbPalTbGmwQEK199+Li4kZwhgjI3jk29nNzefz/OxzZWV+8fCs/LgQEQAHh5memRZBHBopMZiHwMGbvfubm4bJ1JWTgobC4OHcOorBxvHlPUXiyzk2koWKE5QwMDSaqEBTdX8yGCppsqCrr09OSkpKZ768REqzo6JATk5Tenp/NQ0jwhdoaRBAdbCm5sfGxs7gDicvuMvb2eXlWx/V2H5jY+XOzNi4joQCICQGIi6ZFxZBWmw3vKOijZ+2m9PFixk4NpWBiMQfH8bQ0NP5/FkfzehdXA0gICAEBAQhKJfiSVF0vI4eLTORg8O5tKWvtUuv//ztb7GDqKqqSUxzfnwPDycfz52QB0NFKpGky+bn2+hDc3rPy9vb2cwfH9Xf3T4fzcnzvJqMAQgkJFQLJzs9R0lTdn22saClvra5rY+NwIo2koSIwdDGx9Pf+/5j4Ob2u0tIQQ4lIg8PDy8rn+akUXCexls+nZKL05uUhIWcmqz29PS8l40WyOKoQXpiDw9wcufn1TYoKqILkI3L5vPy6+6v7+vt7efxyR883N/dPdHZ5fyamYYBQnUkCws+P2GjRA4vN52QgKC0l5OWh4aI0NSYwcPH1c7n9fu9f16p5/y3sqFITldwcFdVdmi+5uJcc+bb+NnW1NX5jhQUNJzWmdiajpnUE8jIy+BcWg8PYnWu4ezx2CszoAEpnOby8uTj2/Pr5PSs48aJGjnd+/jZ8fHw8MmLhgB1ZEJQHj41M4BAVTw7OjAwMJIwkpKFhBTH09Pz6+v19Oz9//o1F8jn/LaxoqKlXXNxQlJsaLTg6Oju6s3c2dvX3dnkRklhvt7W2M7P3tXBwMLJychSVWJ1Zujr7fHy/pOCASw32NqaGRgu1s7H2IeIwRoaO5+8/Li4rPTwyI0SCGixSExYPD03MkFTWT47PDw5FSEhISEFHtv1/PHs49vcednR1CEhmc28tpONoqJOZWVRUmy2vOTo4eRY4dXZ5t7X2PmrXbu68tra8vXzzsPCwsbCyB0HLTM1F+jt9f1vloxAdW7a0okUGC7U0MWYFRgbGx8/fb1jY6zw8I7JqUABKzOjokZbYWFiVUJYPD4+ellaJycnJ3J6/f+67OHjx949GiEgIiI71deXlouGqKa6o0lObLa89EbgH1nq9H7s89/d2Obm8tzk5t7a8fHkqcrDxsbIDg8tLSInRer9/vqPDFJzvNqLFBQYN27GGRoaGx4eeH99vbiaycwXwYqJhgEsMZGCRGNvamRKSElZPt35Rg4PJyd2d7v3Y3nl4+Pn/BcICiUlJS0+15WUi8rgzBsjRU+/+90yFuDsXln0fF7n+dfW8q3th4mU2trYzBdEqavo5alYcHQlIi/crPH4PcIMHmH85soZGA19sRZcXmdnT197d32f1pnM5MkXBwwDAyYoMRBFb2pqsqGhQFx5fbxGAw9wcGy3ukUHIjzq6u6sAwgldCV0dfze0tKYi8jhDyUqY/f9+T0X6OxeWXl8R8ne39/6Y0WCACv7uJrEFDK7p6ro6FxxcXFxYtbZ+PRaQ1IPLpfyqKhYPH2XRE57Z7WlT19zLy40mJmOye2uTkxMSnMuIT9psWmTpqJATl98vERBcnAlLSuREgB0fFvhW0cDUCV0dW339u3t5tPQxMLCCiw3uEXJ2MzJ5VtZ9HwW5vz8+7z6RBBCt7m4RcjC+rSrpKn06V9lZe7v+fn+uEddXFInL5riqFx6f71F7mZvskhJQ1ceJyM6mJjB0JSHQ2ZIUVUnKzOdl5OmoqSrXX74yEZacHAtK5EAdLSsH8IfH0FQcHRta67t9u+r6+bOw8kPIjeehxnQmcbN5eHxmkWs/Lj6+j9ESbW/uf+mqEW9uY+GHXnl7fRj6uv9fpqKhZSpUXF/8uPo6f3/+nk9tLOxoUhJUx4eHh45nD9CACE0KgADDycraG6XkYGCjMvt9OTJ4llyVHQrkUP+/OXJyDnYUlNlbW9jR+T9uqvr6+3o6lokbp4UGRo61vLm48OKipTR3Nw+NcLhubn1+Y2MuL71yozI2Nvb29jk5/o1FBUhNJRHZf/t4ePr9fj43DJus5ODoKJBWh4eHnxpaqFJCCIgBAIPIyszl5aKNIzi9fLkyMvjVXpzc3bYz/vxycgDKvhaX3exkzKO9GOsq+np6l5H6Hq8FxkZGzqd2MnAFBSRYDWYnNTQ0Jnc3tqLwIy8to+GhsLx8fHz2ubm2BMUCAsiKZGevOTJy+f28fjZ0ZWVlIWBjKhcWh4ef2mxgkBRDgoKDw8PLzGVm667p6js5eDg41ULcPD8/Nr5+czCDEJ1v+7uRRMhMZzc8OXkrqrgH8LJ3tYfHR0dPn2ejYgZsGqhRCA2ldLH0d3c08XAybyXj4aMmv3259r58eTJjlJWVgkiKSgxisvn9uzs8c4aNjEwhYrM6OhZWnp/toOEA0FTVHFWTWV3aLZuu6emqOHMyehWVFQlOdX5/v394UdDZWu7ruikAwYrndTczMw9REbCyefz3tvqXFl6vZqIGWBqsKBAViUrl8PT19zNwhkbO5eDhgx8/qzi29jY5eDLrFdRUAkiKSk2+fbs7Ozmwx05OpzW3NHJ6+vqfr2ThsAOUk5NcWVf9363t765lqSkWD3lrFZUCQsk+vv7fu7q7ve7Y2NHROKoV7TX19zM0T0WFsrn7Oz19fbpXX6+q6pParORhqhPTW1h5/P7+uSpUg8jNoECJn/6rODn1dU94MvZuE5MUVUlLWz+7Ozs7OjiUlUnP9eZNdnmyR0nN5TAw80OV/fu9vbr9Z+2l5uPjYYMJjm4Q1BQVHR39fv6eequu7tmjocTyMjCNJWdno7G0MTI6Pbs8fz19e3v/f/ur7WypoSEiYsytLituvw9PY4DDg8hFQwvvPzm4O32/D3g4/Pfrk5MTXFsaP5H7PHs6KhBCQ83n5oPno7IDCMuOMfLyw9y+e327evz152ci4uEhBQaOjSRUlBCbb/v///397uyo6ASBSEWGRkaOp2djsPFx+Surqzy/PT27+31/GNjua2kHBQUODqYmJiUExU6xBwODyYmYn++9urq7Ozszc3r7///r0lMTW1o+uTk8PDj4kFSVS29hw4umkYOJyd88svLHif69vbt6PX535SFhRUCGR89O5xjTWVvuu7///25uZaHggEGYRwcHR0/Nzacj/Py8BMTGp769P2t6fX8Y6y5uaRAWFg8OTqYOiEVODvcWFJVc2Z7//s9W+TNzMzOzo7Mnp60pUlKZGtjyMbY5OPiqFBVLZ+OUna86Fxadn+sys95cn/09Orq9v38jhQYDQ0eW3l5brRHY/ub2Pqbm5uLgYERAHVmQUZYWXx9OzbX/KyNFAUgKTrXvKbi7fjc8Lm0pKJBWFp4eDU7OTVhfD/gXWV3fv382dHExMLH2+bhGxo0nJ0ypK+3uBMMJzs95OuoUFVwfbhO9/3uqk53YMrL3vJ+fnl5F8jM+vSpXFpaHh5yY15/P3hF2tKZmJiYhYERBABtu+3oSU5fe2M8N52ehxICCiUsK5+fh43D0dbYm5ODokBYW3phZ3t7frR8Pnnu7vR5eY7G0MfHx9757VgdGxo2nYqJlpuJGA8HIZzY46hRcXF/vu729PRFqvbM4ufz2djcPT3Iw9OeNUfoXVlaW3B0dWFykabLx8SKmJiFAgBCbbGu4sqp6e57X158fZ6GAQgLJS0tlZyKwMXQ1NAVMJKBEhmsY2+yp6dHOT07O5nL1T0TwMHQ0Mfb+PztRlgdW/qf0gUglBgFBRE4Np7mqk5lZGu85I4TihOOyebm7ebG0DqZPUfo5taeF8jgHR5idW11RVIu0sPOF8LROwxCdbe0msLKyDzs6/ZFX35vtEQDCQskdCwgIZKLxdA6OBUwFREYF3y9vriPjwwNODs70sfZxsHBxcfROSf6+vKrql17/fnmUnBiDAwCGj5uabrk6We1r+2NiBU4NIqJ2PDgyR85Ozs1xBOH2p49FhkMYG1qSnVFAwrU1eXh4VUlClVpvI7Gx8kdYLLp7c2auLyaREBWVHF2IgoiIZjFxTo4GBoXQ156fH0zj63vSVImPt3W0dHCysvT29vZL57c2eSqr/fv9fXv76YdUlhjb2ux8Nvx+ripjYgZGzw5Gho7nuDgWVs8OzgVFYqYnJnIDkJtarKnRRYBCCwumuXsWgsKIiueycvMExlpsKFEidA6OpmNRFJxc1UKCgslI8XQ1DkdW3leX3p6PjeW5rqiQB6e397V2ubr6+fx8VsnN57wxo5HrO31/ObJGR/ur2e/fzXO8Xk+PeGoHB1bWnhaWvjf5OBZXno+PR0dHzU2nltCZGq3pqaGiAEIJCwj2ezgUAolKzfDz8MZNWmwoIISOC47OonAHmJVVVRWBid4Hjw/PFtbeHhaPCY8f7z18uhAUj8/YW9nta+q6PHZHlUvl8QaGjg4zPHwyQwOfLquu7gn3vP07OXZ8KpERnh4d3td8/v0XV1eXnp5WVleenxub2S1uZaWgoAWAQskJS1/7FxCTWRrZuvP4kZ8trCAghw8Pjs5GAwjKlVzTVEOeHhaeGF4Hh4vJg4eOTt9kdryrKpOe3dsa7WyoaWo4VsPDywuDQ0NOTnV1czICCI3vPCaBiz7/fDMzNqaqaJGYWtnS6gf155HWXpPe09dU1RUcH1pt6aPj4OAAKNMUSR0bP/sWEOxZmtm6e+rr/+9nIRAQXp8PB4eJmJ3ZXOjQUN8eGBnskpTHicjJ1JaLywsP/HwXaVdcmi2uaaChkZZVQ8PLy8eHnJ4edXV0cgDDyyVNBMILW76F8y4urqsREl+sbQQEho6NtJ5fmf3r6VRCQslLWiTpoOEEQej96FMZWV+2snIJtaZnDXJ9u6v9/S8pkBBeHx4el9zb7+vQgcSHT94a7OySElaVXBwVVdxcHS85T01RlgeaLaWi4iIF1lTVVV8dlp68MzR0dHRHVJVCiE0igovnzXEPbS3p6uqSV07kYQSGzk3n7m8mhcXjAEGCwstK5WUgog8uLisqV27ZuTF04wm+tnW0dnb2trm5vqwQBwyf2d7X/f/tEWGDAxga2tvs7SiSE5fcXBidXFxdp7N2T0XXENoto+MEhk99F1NT2e67ebCw9HR1dhHQ1IJDy46JS+fmdCetrGmpMhGSR00ERwbOX22uJkhIg2GASp1VnArnZSG4rnazMaOzJrGw8uLhC7X5dXV1drah4cTnBNESWu3Zu3m29qZERJYWmpqoe6Xk6alSF1NVHRgc3F8283Zx83hXX+zragcHT//r6/3ta/r4+DK1dzZ+PRdUVBVdn90dt3Q1deQkIOGwMmoRh0ZHB18vZOKhQUgIhZRcWBTc39u1uPo5seKiorRjsfM5IwCKZ2a8djV+PoQDAUumamvtbrk4+fz2sQYG1pFa7OgqNeclIOi6e5WcC8y5fjx8fLn8+XqabOmpEAdfW5H7Li46Kno4OLO3Nz4+qxJUU13b3r62cfY0jExg4zJwsKoWFlDXX+9ExQVODsscKdNeB56f7705eQdBgYFIzSKx9GHAQglNzOZ2NXdMhZCQicv2u3yh87r6/WPHB48GzJpsYIW3NScicLh6kMJJ9HH3D5596/27Kxps6GiQFg3N8TZ0dHM4ODg6Ov5+PjdmlxOZWe6897O2disbraPjcjCyalGWVp6fj0ZHXp8dXVxe19OWmFru+jh5ENQUAkKIi7V0cIBUHp9OjSc1CM0mbhLSm+5jok4mczn9upcWh54a7Oxghzc1dXOyeXsR1Bw+M34Yb67r+nJtLOwo6BISXKe0djZ0ZnC4eqqXHn4mzJtTU1FRY7H1cfVnr63uY/DyMDGjuhdX3p6Wlpzc3d/YfS4t0tLarFFqeDkQ1BQUAkLcD48F1BWeno8NTucCgounZpFuqaIFDg61NPYR0Rde/ezs4CCwJvfmo7b8/KpUXFjXn63v7nrpKi2kJGRgqKiBtbW3MzGOMQ9rOhBVSUqbWpLRBQRFNDS09U=",Fn;function wp(){if(Fn)return Fn;let i=atob(uy),e=new Uint8Array(16384*4);for(let t=0;t<16384;t++){let n=4*i.charCodeAt(1024+t);for(let s=0;s<4;s++)e[4*t+s]=i.charCodeAt(n+s)}return Fn=new Nt(e,128,128),Fn.colorSpace=Nn,Fn.flipY=!1,Fn.wrapS=Fn.wrapT=Xt,Fn.generateMipmaps=!0,Fn.minFilter=Lt,Fn.magFilter=dt,Fn.anisotropy=2,Fn.needsUpdate=!0,Fn}var hy=`
 float hashCell(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
 float groove(float d,float r,float aa){return (1.-smoothstep(max(.0,r-aa),r+aa,d))*min(1.,r/aa);}
 vec2 jointMask(vec2 d,vec2 r,vec2 aa){
  return (1.-smoothstep(max(vec2(0.),r-aa),r+aa,d))*min(vec2(1.),r/aa);
 }
`,fy=`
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
`,dy=`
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
`;function Tp(i,e){return i.normalMap=wp(),i.customProgramCacheKey=()=>e?"coastal-pine":"flamed-granite",i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("void main() {",hy+`
void main() {`).replace("#include <color_fragment>",`#include <color_fragment>
`+(e?dy:fy)).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(finishRough,.16,.98);").replace("#include <normal_fragment_maps>","normal=normalize(tbn*vec3(slope,1.));").replace("#include <aomap_fragment>",`#include <aomap_fragment>
     reflectedLight.indirectDiffuse*=occlusion;
     reflectedLight.indirectSpecular*=occlusion;`)},i}var ks=Math.PI,qn=2*ks,Tn=(i,e,t)=>new H(i,e,t),py=Tn(0,1,0),Fr=i=>()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296;function Ic(i,e,t){let n=i==="stone",s=i==="wood",r=i==="grass",o=i==="tar",a=n?320:256,l=256,c=new Uint8ClampedArray(a*l*4),u=n?[177,171,164]:s?[148,112,88]:r?[141,125,78]:[85,85,90],f=Float32Array.from({length:160},()=>22*e()-11);for(let p=0;p<l;p++){let _=15-(p>>4),m=f[31-(p>>3)];for(let g=0;g<a;g++){let v=(p*a+g)*4,M=(g+(_&1)*16)%a>>5,T=(n?f[_*10+M]:s?m:0)+(e()+e()-1)*(o?63:r?57:35);c[v]=u[0]+T,c[v+1]=u[1]+T,c[v+2]=u[2]+T;let w=(p>>5)*8,x=w+8&63,S=g>>5,P=S+1&7,I=(g&31)/32,F=(p&31)/32;c[v+3]=n||s?255:128+11*((f[w+S]*(1-I)+f[w+P]*I)*(1-F)+(f[x+S]*(1-I)+f[x+P]*I)*F)}}if(r)for(let p=0;p<5800;p++){let _=e()*a,m=e()*l,g=e()-.78,v=e()-.58,M=3+e()*7,y=e()<.47?-43:51;for(let T=0;T<M;T++){let w=((m&255)*a+(_&255))*4;c[w]=c[w]*.58+(u[0]+y)*.42,c[w+1]=c[w+1]*.58+(u[1]+y)*.42,c[w+2]=c[w+2]*.58+(u[2]+y*.78)*.42,_+=g,m+=v}}let h=new Nt(new Uint8Array(c.buffer),a,l);h.colorSpace=kt,h.wrapS=h.wrapT=Xt,h.generateMipmaps=!0,h.magFilter=dt,h.minFilter=Lt,h.anisotropy=t?2:4,h.needsUpdate=!0;let d=new Ct({map:h,vertexColors:!0,roughness:.88});return s||n?Tp(d,s):(d.customProgramCacheKey=()=>i,d.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec4 grain=texture2D(map,${r?"mat2(9.,-3.,2.,4.)":"mat2(5.,-3.,3.,5.)"}*vMapUv);
   float patchiness=texture2D(map,vMapUv*.193).a+.46*sampledDiffuseColor.a-.73;
   float speck=grain.r-${r?".269":".099"};
   diffuseColor.rgb*=max(.37,1.+${r?"1.52":"2.3"}*speck+.49*patchiness);
   ${r?"diffuseColor.rgb*=mix(vec3(.73,.92,.87),vec3(1.14,1.02,1.12),smoothstep(-.29,.26,patchiness+.29*grain.a-.145));":""}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(.85+.23*patchiness+.32*speck,.54,.99);").replace("#include <normal_fragment_maps>",`vec2 slope=vec2(dFdx(speck),dFdy(speck));
    normal=normalize(normal-vec3(slope*1.7,0.));`)},d)}function my(i){let e=Fr(20097),t=i?128:256,n=t-1,s=Float32Array.from({length:384},e),r=new Float32Array(t*t),o=new Uint8ClampedArray(t*t*4);for(let c=0;c<t;c++){let u=c/t,f=.21*Math.sin(qn*u*3)+.059*Math.sin(qn*u*14);for(let h=0;h<t;h++){let d=h/t,p=16*d+f+.063*(e()-.5),_=8*u+.17*Math.sin(qn*d*6+f),m=Math.floor(p),g=Math.floor(_),v=10,M=10,y=0;for(let x=g-1;x<=g+1;x++)for(let S=m-1;S<=m+1;S++){let P=((x&7)*16+(S&15))*3,I=p-S-s[P],F=_-x-s[P+1],B=I*I+F*F;B<v?(M=v,v=B,y=s[P+2]):B<M&&(M=B)}let T=Math.min(1,(M-v)*5),w=h+t*c;r[w]=.23+(.43+.23*y)*T+.15*(e()-.5)-.18*v,o[w*4+2]=r[w]*255,o[w*4+3]=255*(.63*y+.37*e())}}for(let c=0;c<t;c++)for(let u=0;u<t;u++){let f=4*(c*t+u);o[f]=127.5+.36*t*(r[c*t+(u-1&n)]-r[c*t+(u+1&n)]),o[f+1]=127.5+.27*t*(r[(c-1&n)*t+u]-r[(c+1&n)*t+u])}let a=new Nt(new Uint8Array(o.buffer),t,t);a.wrapS=a.wrapT=Xt,a.magFilter=dt,a.minFilter=Lt,a.generateMipmaps=!0,a.needsUpdate=!0;let l=new Ct({vertexColors:!0,normalMap:a,roughness:.91});return l.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec4 plate=texture2D(normalMap,vNormalMapUv);
    vec4 flake=texture2D(normalMap,vNormalMapUv*vec2(3.7,2.8));
    float crust=smoothstep(.62,.89,.67*plate.a+.41*flake.a);
    vec3 rind=mix(vec3(.79,.84,.88),vec3(1.14,1.02,.95),plate.a);
    diffuseColor.rgb=mix(diffuseColor.rgb*rind,vec3(.205,.218,.153),crust*.72);
    diffuseColor.rgb*=max(.18,(.06+1.47*plate.b)*(.54+.73*flake.b));`).replace("#include <normal_fragment_maps>","normal=normalize(tbn*vec3(2.2*(plate.rg-.5)+1.2*(flake.rg-.5),1.));")},l}function Ap(i,e,t,n,s,r){let{p:o,uv:a,rgb:l,indices:c}=i,u=Tn(),f=Tn(),h=Tn(),d=Tn(),p=new Ne(r),_=s*qn,m=0;for(let g=0;g<e.length;g++){let v=o.length/3,M=t[g],y=e[g];g&&(m+=y.distanceTo(e[g-1])),u.subVectors(e[Math.min(g+1,e.length-1)],e[Math.max(g-1,0)]).normalize(),f.set(u.y,-u.x,0).normalize(),h.crossVectors(f,u);for(let T=0;T<=n;T++){let w=qn*T/n+_,x=Math.cos(w*5+s)+.53*Math.cos(w*3-.27*m),S=M*(1+x*(y.y<.1?.145:.047));d.copy(y).addScaledVector(f,S*Math.cos(w)).addScaledVector(h,S*Math.sin(w)),o.push(d.x,d.y,d.z),a.push(T/n,s+m/(n>6?1.19:.63));let P=255*(y.y<.1?.52:1+.075*x);if(l.push(Math.round(p.r*P),Math.round(p.g*P),Math.round(p.b*P)),g&&T<n){let I=v+T,F=I-n-1;c.push(F,I,F+1,I,I+1,F+1)}}}}function Ch({p:i,uv:e,rgb:t,indices:n,normals:s}){let r=new ht;return r.setAttribute("position",new He(i,3)),r.setAttribute("uv",new He(e,2)),r.setAttribute("color",new si(t,3,!0)),r.setIndex(n),s?r.setAttribute("normal",new He(s,3)):r.computeVertexNormals(),r}function gy(i){let e=document.createElement("canvas"),t=i?256:384;e.width=e.height=t;let n=e.getContext("2d"),s=Fr(7341),r=Array.from({length:7},()=>[]),o=(c,u,f,h,d)=>r[c].push(u,f,h,d);for(let c=-5;c<=5;c++){let f=249-Math.abs(c)*2,h=c*.23+(s()-.5)*.18,d=198-Math.abs(c)*22+s()*14,p=Math.sin(h)*d,_=-Math.cos(h)*d;o(0,128,f,128+p,f+_);for(let m=0;m<13;m++){let g=.16+.064*m,v=h+(m%2?1:-1)*(.39+.74*s())*(1.32-.71*g),M=128+p*g,y=f+_*g,T=(.14+.12*s())*d,w=Math.sin(v)*T,x=-Math.cos(v)*T;o(1,M,y,M+w,y+x);for(let S=0;S<28;S++){let P=.23+s()*.77,I=v+(S%2?1:-1)*s()*1.18,F=7+s()*13,B=M+P*w,O=y+P*x,G=2+Math.min(4,Math.floor(1.57*g+1.16*P+s()*2.36));o(G,B,O,B+Math.sin(I)*F,O-Math.cos(I)*F)}}}n.translate(t*.5,t*.974),n.scale(t/324,t/290),n.translate(-128,-249),n.lineCap="round";let a=["#b38865","#967554","#728067","#94a47c","#bcc896","#d2dca6","#f5eab4"];r.forEach((c,u)=>{n.beginPath(),n.strokeStyle=a[u],n.lineWidth=[3.5,1.75,1.72,1.54,1.32,1.06,.81][u];for(let f=0;f<c.length;f+=4)n.moveTo(c[f],c[f+1]),n.lineTo(c[f+2],c[f+3]);n.stroke()});let l=new ri(e);return l.colorSpace=kt,l.anisotropy=i?1:2,l}function Eh(i){let e=[],t=[],n=[],s=[],r=[];for(let o=0;o<i;o++){let a=o*2.4,l=Math.cos(a),c=Math.sin(a),u=.76+.12*Math.sin(o*17),f=.91+.26*Math.cos(o*7),h=e.length/3;for(let d=0;d<=2;d++)for(let p of[-1,1]){let _=d*.5,m=p*u,g=(_-.035)*1.32*f;e.push(m*l+g*c,(_-.035)*(.42+.83*Math.sin(o*5.5))+_*_*.33,g*l-m*c),r.push(.61*c+p*.52*l,.19+.33*_,.61*l-p*.52*c),t.push((p+1)*.5,_);let v=106+139*_;if(n.push(v,v,v),d&&p===1){let M=h+2*d;s.push(M-2,M-1,M,M,M-1,M+1)}}}return Ch({p:e,uv:t,rgb:n,indices:s,normals:r})}function xy(i){let e=Fr(5591),t=[],n=[],s=[],r=[],o=[];for(let a=0;a<(i?10:17);a++){let l=2.4*a,c=Math.cos(l),u=Math.sin(l),f=.22*e(),h=a<2,d=h?.011:.014+.022*e(),p=h?.26:.27+.49*e(),_=h?1.28+e()*.25:.45+.62*e(),m=h?[0,.7,.82,1]:[0,.56,1];for(let g of m){let v=h&&g===.82?.036:d*(1-.97*g),M=t.length/3,y=(.31+.68*g)*(.78+.21*e());for(let T of g===1?[0]:[-1,1]){let w=f+g*g*p;t.push(c*w-u*v*T,g*_*(h?1:1.45-.6*g),u*w+c*v*T),o.push(.43*c,.73,.43*u),n.push((T+1)*.5,g),s.push(255*y,(h?231:194)*y,(h?163:99)*y)}g>0&&r.push(M-2,M-1,M),g>0&&g<1&&r.push(M-1,M+1,M)}}return Ch({p:t,uv:n,rgb:s,indices:r,normals:o})}function Ep(i,e,t,n){let s=new zo({map:e,vertexColors:!0,side:qt,alphaTest:e?.29:0,alphaToCoverage:!!e&&!t});return s.customProgramCacheKey=()=>e?"windbreak":"tussock",s.onBeforeCompile=r=>{r.uniforms.breezeClock=i,e||(r.uniforms.grassRange=n),r.vertexShader=`uniform float breezeClock, grassRange;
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
   diffuseColor.rgb/=max(.34,sampledDiffuseColor.a);`))},s}function Cp(i,e,t,n={}){let s=Fr(82171),r=Fr(712039),o=[],a=(j,xe,ge,Pe,Ce)=>o.push([j,xe,ge,Pe,Ce]);a(0,.021,0,14.6,14.6),a(41,-.015,-63,12,12);let l=Ic("stone",s,t),c=Ic("grass",s,t),u=Ic("wood",s,t),f=Ic("tar",s,t),h=Fr(1487584939),d=new Ct({vertexColors:!0,roughness:.41,metalness:.37}),p=new Ct({vertexColors:!0,roughness:.82}),_=new bn({vertexColors:!0}),m=new Map;function g(j,xe,ge,Pe,Ce,J,E=0,ae=0){if(ae){let ie=j.attributes.position,U=j.attributes.normal;for(let N=0;N<ie.count;N++){let A=Math.abs(U.getY(N))<.6,b=A&&Math.abs(U.getX(N))>.7?ie.getZ(N):ie.getX(N);j.attributes.uv.setXY(N,(b+Pe)/ae,((A?-ie.getY(N):ie.getZ(N))+J)/ae)}}typeof E=="number"?j.rotateY(E):j.applyQuaternion(E),j.translate(Pe,Ce,J);let V=j.attributes.position,Z=new Ne(ge).multiplyScalar(255),k=new Uint8ClampedArray(V.count*3);for(let ie=0;ie<V.count;ie++)Z.toArray(k,ie*3);j.setAttribute("color",new Tt(new Uint8Array(k.buffer),3,!0)),m.has(xe)||m.set(xe,[]),m.get(xe).push(j)}let v=(j,xe,ge,Pe,Ce,J,E,ae,V=0,Z=0)=>g(new Wn(J,E,ae),j,xe,ge,Pe,Ce,V,Z),M=(j,xe,ge,Pe,Ce,J,E,ae,V=16)=>g(new Ni(J,E,ae,V),j,xe,ge,Pe,Ce);function y(j,xe,ge,Pe,Ce,J=7){let E=Pe.clone().sub(ge),ae=ge.clone().lerp(Pe,.5);g(new Ni(Ce,Ce,E.length(),J),j,xe,ae.x,ae.y,ae.z,new Mn().setFromUnitVectors(py,E.normalize()))}function T(j,xe,ge,Pe,Ce){let J=new Fo(new wr(ge.map(([E,ae])=>new Ie(E,-ae))));J.rotateX(-ks/2),g(J,j,xe,0,Pe,0,0,Ce)}let w=vp.map(j=>j[0]===140?[110,-92]:j[0]===109&&j[1]===-51?[107,-56]:j);T(c,12829613,w.flatMap(j=>j[0]===90?[[90,-38],[89,-38],[82.25,-38]]:j[0]===89?[[82.25,29],[89,29],[89,31]]:[j]),-.045,7),T(l,16777215,[[-211,-27],[0,-27],[82.28,-24],[82.28,29],[79,35],[63,53],[60,40],[-11,40],[-11,24],[-211,20]],-.012,6),T(l,15657705,[[2,-42],[80,-42],[95,-55],[106,-72],[109,-86],[96,-99],[0,-168],[-5,-114]],-.022,6),T(l,14800850,[[57,53],[65,51],[65,93],[73,159],[64,159],[53,91]],-.02,6);function x(j,xe){for(let ge=1;ge<j.length;ge++){let[Pe,Ce]=j[ge-1],[J,E]=j[ge],ae=Math.hypot(J-Pe,E-Ce),V=Math.atan2(Ce-E,J-Pe);xe(ae,V,(k,ie=0)=>[Pe+(J-Pe)*k+Math.sin(V)*ie,Ce+(E-Ce)*k+Math.cos(V)*ie],ge)}}x(ia,(j,xe,ge,Pe)=>{let[Ce,J]=ge(.5);v(f,16777215,Ce,-.101+Pe*6e-4,J,j+1.5,.22,7.2,xe,5);for(let E of[-3.24,3.24,0]){let[ae,V]=ge(.5,E);v(p,E?13814200:14983996,ae,.034,V,j,.007,.105,xe)}});for(let j=-4;j<=4;j++)v(p,16117469,56,.046,j,6.2,.008,.46);for(let j of[-23,-21,18,20,-5,5])v(l,9867148,-80,-.003,j,252,.015,.37,0,5);for(let j=-203;j<49;j+=12)v(l,13286316,j,-.005,-1,1,.01,44,0,6);for(let j of[8,8.38,12.5,13.3,18]){let xe=new Ts(j,j+(j===13.3?.68:.18),128);xe.rotateX(-ks/2),g(xe,l,11571577,0,.011,0,0,6)}for(let[j,xe,ge,Pe]of[[5.32,.075,.18,9537670],[5.04,.19,.16,11839902],[4.83,.285,.1,4802641],[4.51,.34,.08,5399915],[2.1,.415,.2,4012857],[1.87,.598,.246,7561817]])M(p,Pe,0,xe,0,j,j+.018,ge,96);for(let j of[4.68,3.7,2.38])g(new Es(j,.047,8,100).rotateX(ks/2),d,13209929,0,.39,0);for(let j=0;j<48;j++)v(d,11766359,3.03*Math.cos(j*qn/48),.389,3.03*Math.sin(j*qn/48),1.08,.025,.056,-j*qn/48);let S=Array.from({length:6},()=>[]);function P(j,xe,ge,Pe){let Ce=new At;Ce.position.set(j,xe,ge),Ce.rotation.set(h()*.38,h()*ks,h()*.32),Ce.scale.set(Pe*(1+h()),Pe*(.34+h()*.62),Pe),Ce.updateMatrix(),S[Math.floor(h()*6)].push([Ce.matrix,new Ne().setScalar(.51+h()*.7)])}x([...w,w[0]],(j,xe,ge,Pe)=>{for(let Ce=0;Ce<Math.ceil(j/2);Ce++){let[J,E]=ge(Ce/Math.ceil(j/2));if((J<88||E<-38||E>29||J>90)&&v(f,8947594,J,-2.1,E,2.5,4,.6,xe,2),Math.abs(E)<205&&J>42)for(let ae=0;ae<3;ae++){let[V,Z]=ge((Ce+h())/Math.ceil(j/2),-h()*7);P(V,-2.82,Z,.34+h()*1.8)}}});for(let j=0;j<106;j++)P(135+(h()+h()-1)*17,-2.6,-44+(h()+h()-1)*21,1+h()*3.35);for(let j=0;j<74;j++)P(116+(h()-.5)*22,-2.95,-83+(h()-.5)*33,.55+h()*2.45);for(let j=0;j<176;j++)h();let I=Sp(i,S,t,n);for(let j=0;j<=12;j++)v(l,j>9?7761512:12761515,82.65+j*.53,-.14-j*.207,-4.5,1.1,.263,67.4,0,3.8);function F(j,xe=.02){x(j,(ge,Pe,Ce)=>{let J=Math.ceil(ge/2.15);for(let E=0;E<=J;E++){let[ae,V]=Ce(E/J);M(d,3883335,ae,xe+.52,V,.047,.073,1.04,8),M(p,6513251,ae,xe+.08,V,.1,.12,.16,8)}for(let E of[.24,.49,.73,1.03])y(d,E>1?10387555:9606037,Tn(Ce(0)[0],xe+E,Ce(0)[1]),Tn(Ce(1)[0],xe+E,Ce(1)[1]),E>1?.057:.019)})}F([[107,-74],[106,-69],[100,-58],[91,-50],[82,-43],[82,-20]]),F([[82,-5],[82,29],[79,35],[65,56],[63,73],[63,88],[70,151]]);for(let[j,xe,ge]of ra){g(new Ni(ge,ge,.51,48),u,16777215,j,-.216,xe,0,4);let Pe=[];for(let Ce=0;Ce<=64;Ce++){let J=Ce*qn/64,E=j+(ge-.09)*Math.cos(J),ae=xe+(ge-.09)*Math.sin(J);if(Math.abs(J-ks)<(j<150?.51:0)||Math.abs(J-3.61)<(j>150?.35:0)||j<150&&Math.abs(J-.465)<.54){F(Pe.splice(0));continue}Pe.push([E,ae]),Ce%7===0&&M(p,4931904,E,-2.31,ae,.18,.3,4.2)}F(Pe)}sa.forEach(([j,xe,ge,Pe],Ce)=>x([[j,xe],[ge,Pe]],(J,E,ae)=>{let V=Ce?3.83:0,Z=Ce?5.98:3.85,[k,ie]=ae(.5);v(u,16447990,k,-.21,ie,J,.484,3.9,E,4);for(let U of[-1.85,1.85]){F([ae(V/J,U),ae(1-Z/J,U)]);for(let N=V+1;N<J-Z;N+=5){let[A,b]=ae(N/J,U*.8);M(p,4932928,A,-2.47,b,.17,.28,4.7)}}}));let B=[];function O(j,xe,ge=5.6){B.push([j,xe]),a(j,.026,xe,.86,.86),e.round(j,xe,.19),M(d,4210496,j,ge*.5,xe,.055,.108,ge),M(d,4735818,j,.32,xe,.14,.2,.64);for(let Pe of[-1,1])y(d,4735558,Tn(j,ge-.65,xe),Tn(j+Pe*.82,ge,xe),.044),M(_,16768941,j+.82*Pe,ge,xe,.18,.12,.22),M(d,4342342,j+.82*Pe,ge+.15,xe,.08,.26,.12)}for(let j=-198;j<=42;j+=24)O(j,-21.8),O(j,19.8);for(let j of[-36,-19,17,36,62,82,108])O(j<35?66:54,j);for(let j=-8;j<=8;j++)for(let xe of[49,64])if(Math.abs(j)>2){let ge=j*2.3;M(d,5460309,xe,.39,ge,.097,.1,.78,10),M(d,12296056,xe,.71,ge,.102,.102,.064,10),e.round(xe,ge,.11)}for(let j of[-19,19])for(let xe=-184;xe<39;xe+=24){e.block(xe,j,2.35,.65),a(xe,.019,j,3.85,1.52);for(let ge of[-.88,.88])v(d,3419952,xe+ge,.235,j,.11,.46,.55);for(let ge=-2;ge<=2;ge++)v(p,9330751,xe,.47,j+ge*.109,2.35,.072,.096);for(let ge=0;ge<3;ge++)v(p,8673084,xe,.605+ge*.14,j+Math.sign(j)*.28,2.35,.11,.063)}let G=new Map,ne=my(t),se=n.clock??new _t(0),W=new At;function Q(j,xe,ge){let Pe=j<-248,Ce=Pe?"ridge":j>0?"strip":Math.floor(j/65)*2+(xe>0?1:0);G.has(Ce)||G.set(Ce,{foliage:[],tufts:[],leaders:[],forks:[],distant:Pe});let{foliage:J,tufts:E,leaders:ae,forks:V}=G.get(Ce);a(j,-.037,xe,ge*.62,ge*.58),e.round(j,xe,.18);let Z=Tn(j+h()*1.3-.65,ge*.78,xe+h()-.5),k=Tn(j,-.15,xe),ie=k.clone().lerp(Z,.46).add(Tn(-.22,.012,.16*Math.sin(j))),U=k.clone().lerp(ie,.17),N=k.clone().lerp(ie,.51);N.z+=.058*Math.cos(xe),N.x+=.053*Math.sin(j),ae.push([[k,U,N,ie,Z],[.035*ge,.031*ge,.026*ge,.022*ge,.008*ge],Pe?6:t?9:12,r(),7427912]);let A=qn*r();for(let b=0;b<9;b++){let C=A+b*2.38+.38*(r()-.5),D=ge*(.32-b*.032),z=Z.clone().add(Tn(D*Math.sin(C),(.05*b-.19)*ge,D*Math.cos(C))),X=ie.clone().lerp(Z,.084+b*.105),q=X.clone().lerp(z,.62);if(q.y-=.135,q.x+=r()*.16-.08,q.z+=r()*.16-.08,ae.push([[X,q,z],[.061,.039,.013],Pe?3:5,r(),6573633]),!Pe)for(let Y of[-1,1]){let $=z.clone().add(Tn(.098+Y*ge*.103*Math.cos(C),.132,-Y*ge*.112*Math.sin(C)));V.push([[q,$],[.027,.009],4,r(),6705216])}W.position.copy(z),W.rotation.set(h()*.4-.2,C,h()*.36-.18,"YXZ"),W.scale.set(ge*.23,ge*(.07+h()*.07),ge*.18),W.updateMatrix(),J.push([W.matrix.clone(),new Ne([5465922,6320967,5269321,7501893][b%4]).multiplyScalar(.77+h()*.63)])}if(!Pe)for(let b=0;b<8;b++){let C=qn*r(),D=.31+r()**2*2.6,z=j+Math.cos(C)*D,X=xe+Math.sin(C)*D,q=r(),Y=.065+.19*r()**2;for(let $=0;$<4;$++){let de=z+(r()-.5)*.64,Te=X+(r()-.5)*.38,L=Y*(.54+r()*.85);de>0&&(Te<-41.5||Te>-27+.0365*de-.4)||(W.position.set(de,-.048,Te),W.rotation.set(0,qn*r(),0),W.scale.set(L,L*(.85+r()*.47),L),W.updateMatrix(),E.push([W.matrix.clone(),new Ne(q<.26?10067544:q<.69?13084780:15324833)]))}}}for(let j=0;j<155;j++){let xe=-219+h()*229,ge=(h()<.48?-1:1)*(30+h()*61);xe>-169&&xe<-109&&ge<0||xe>-95&&xe<-47&&ge<0||xe<-163&&ge>0&&ge<40||xe>-14||Q(xe,ge,3+h()*6)}for(let j=0;j<26;j++)Q(4+h()*42,-30-h()*10,3.4+h()*3.6);for(let j=0;j<40;j++)Q(-274-h()*95,h()*368-180,8+h()*10);let K=128,re=new Uint8Array(K*K*4);for(let j=0;j<K*K;j++){let xe=Math.hypot((j%K+.5)/64-1,((j/K|0)+.5)/64-1);re.set([24,16,21,Math.round(138*Math.min(1,Math.max(0,(1-xe)*1.68))**2)],j*4)}let oe=new Nt(re,K,K);oe.magFilter=dt,oe.needsUpdate=!0;let ce=new Ht(new Ln(1,1).rotateX(-ks/2),new bn({map:oe,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),o.length);o.forEach(([j,xe,ge,Pe,Ce],J)=>ce.setMatrixAt(J,new Qe().makeScale(Pe,1,Ce).setPosition(j,xe,ge))),i.add(ce);let be=new Nt(re.map((j,xe)=>xe%4===3?j:255),K,K);be.magFilter=dt,be.needsUpdate=!0;let te=new bn({transparent:!0,depthWrite:!1,blending:Ds,map:be,color:16760693,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),pe=new Ht(ce.geometry,te,B.length);B.forEach(([j,xe],ge)=>pe.setMatrixAt(ge,new Qe().makeScale(14,1,11).setPosition(j,.017,xe))),i.add(pe);let we=new _t(30),fe=Ep(se,gy(t),t),ye=Ep(se,null,t,we),Ae=Eh(t?6:9),Be=Eh(5),Fe=Eh(3),ke=xy(t),Ve=[];function Re(j,xe,ge,Pe){let Ce=new Ht(j,xe,ge.length);return ge.forEach(([J,E],ae)=>{Ce.setMatrixAt(ae,J),Ce.setColorAt(ae,E)}),Ce.name=Pe,Ce.receiveShadow=!0,Ce.computeBoundingBox(),Ce.computeBoundingSphere(),Ce.boundingSphere.radius+=.25,i.add(Ce),Ce}for(let{foliage:j,tufts:xe,leaders:ge,forks:Pe,distant:Ce}of G.values()){let J={p:[],rgb:[],uv:[],indices:[]};for(let k of ge)Ap(J,...k);let E=J.indices.length;for(let k of Pe)Ap(J,...k);let ae=new yt(Ch(J),ne);ae.name="Black pine \xB7 split bark",ae.castShadow=ae.receiveShadow=!0,i.add(ae);let V=Re(Ae,fe,j,"Black pine \xB7 terminal sprays");if(V.castShadow=!0,Ce){V.geometry=Fe;continue}let Z=Re(ke,ye,xe,"Winter sedge");Ve.push({trunks:ae,leaves:V,grass:Z,coarse:E})}G.clear();for(let j=0;j<18*(1+258*2+216);j++)h();let ot=new ws(1,1);ot.setAttribute("color",new si(new Uint8Array(ot.attributes.position.count*3).fill(255),3,!0));let it=new Ht(ot,p,55);for(let j=0;j<55;j++){let xe=1.21+j*.07,ge=540+h()*164,Pe=12+h()*62;it.setMatrixAt(j,new Qe().makeScale(118,Pe,145).setPosition(ge*Math.cos(xe),-10,ge*Math.sin(xe))),it.setColorAt(j,new Ne(5396322))}it.name="Inland ridge",i.add(it);let ft;for(let[j,xe]of m){let ge=new yt(Ec(xe),j);ge.castShadow=j!==_&&j!==c&&j!==f,ge.receiveShadow=!0,i.add(ge),j===u&&(ft=ge)}return Object.assign((j,xe,ge)=>{let Pe=1-bt.smoothstep(n.sun?.y??1,-.092,.028);_.color.setScalar(.52+2.9*Pe),te.opacity=.41*Pe,pe.visible=Pe>.001,I(xe,ge),we.value=(t?18:30)*ge;for(let{leaves:Ce,trunks:J,grass:E,coarse:ae}of Ve){let V=Ce.boundingBox.distanceToPoint(xe.position),Z=Ce.geometry,k=V<(t?17:32)*ge+(Z===Ae?4:0),ie=V<(t?66:104)*ge+(Z!==Fe?9:0);Ce.geometry=k?Ae:ie?Be:Fe,J.geometry.setDrawRange(0,k?1/0:ae),E.visible=E.boundingBox.distanceToPoint(xe.position)<we.value+(E.visible?4:0)}},{field:I.field,deck:ft,canopy:fe.map,bark:ne.normalMap})}function Rp(i,e){let t={...zs},n=new Set,s=document.querySelector("aside"),r=s.firstElementChild,o,a,l,c=0,u=0,f=0,h=0,d=1,p=!1,_=!1,m=T=>{d=Math.max(.65,Math.min(1.85,d*T))};i.addEventListener("wheel",T=>{p&&!T.ctrlKey&&(m(Math.exp(.001*T.deltaY)),T.preventDefault())},{passive:!1});let g=(T,w)=>{(T||w)&&(_=!0),t.yaw+=T,t.pitch=Math.max(-1.42,Math.min(1.42,t.pitch+w))};function v(){n.clear(),o=a=l=null,c=u=f=h=0,r.style.transform="",s.className="",s.style.cssText=""}addEventListener("blur",v),document.addEventListener("visibilitychange",v),addEventListener("keydown",T=>{!p||T.ctrlKey||T.metaKey||T.altKey||(n.add(T.code),T.code.startsWith("Arrow")&&T.preventDefault())}),addEventListener("keyup",T=>n.delete(T.code)),i.oncontextmenu=T=>T.preventDefault(),i.onpointerdown=T=>{if(!p)return;let w=T.pointerType!=="mouse",x={id:T.pointerId,x:T.clientX,y:T.clientY};if(w&&x.x<innerWidth*.43&&x.y>innerHeight*.53&&!a)a=x,s.style.left=a.x+"px",s.style.top=a.y+"px",s.className="active";else if(!o)o=x;else if(w&&!l&&!a)l=x;else return;i.setPointerCapture(T.pointerId)},i.onpointermove=T=>{if(a?.id===T.pointerId){let w=T.clientX-a.x,x=T.clientY-a.y,S=Math.max(38,Math.hypot(w,x));c=w/S,u=-x/S,r.style.transform=`translate(${38*c}px,${-38*u}px)`}else if(o&&l&&(o.id===T.pointerId||l.id===T.pointerId)){let w=()=>Math.max(12,Math.hypot(o.x-l.x,o.y-l.y)),x=w(),S=o.id===T.pointerId?o:l;S.x=T.clientX,S.y=T.clientY,m(x/w())}else if(o?.id===T.pointerId){let w=2.25/Math.max(320,Math.min(innerWidth,innerHeight));g((o.x-T.clientX)*w,(T.clientY-o.y)*w),o.x=T.clientX,o.y=T.clientY}},i.onpointercancel=i.onlostpointercapture=i.onpointerup=T=>{a?.id===T.pointerId&&(a=null,c=u=0,r.style.transform="",s.className="",s.style.cssText=""),o?.id===T.pointerId&&(o=l,l=null),l?.id===T.pointerId&&(l=null)};let M=(...T)=>+T.some(w=>n.has(w));function y(T){if(!p)return;g((M("KeyE")-M("KeyQ"))*1.65*T,(M("PageUp")-M("PageDown"))*T);let w=c+M("KeyD","ArrowRight")-M("KeyA","ArrowLeft"),x=u+M("KeyW","ArrowUp")-M("KeyS","ArrowDown"),S=(M("ShiftLeft","ShiftRight")?6:a?3.9:2.85)/Math.max(1,Math.hypot(x,w)),P=1-Math.exp(-T*18),I=Math.cos(t.yaw),F=Math.sin(t.yaw);f+=((I*x-F*w)*S-f)*P,h+=((F*x+I*w)*S-h)*P,(x||w)&&(_=!0),e.move(t,f*T,h*T)}return{p:t,nav:e,advance:y,clear:v,disable(){p=!1;for(let T of[o,a,l])T&&i.hasPointerCapture(T.id)&&i.releasePointerCapture(T.id);v()},restore(T){d=T.zoom,_=T.moved},enable(){v(),p=!0},get zoom(){return d},get moved(){return _}}}var la=Object.freeze({latitude:36.0767677,longitude:129.5687222}),ln=Math.PI/180,ca=16/60*ln,Dp=-50/60*ln,Yn=864e5,Ip=9*36e5,Up=la.latitude*ln,{sin:pn,cos:Or,tan:Np,atan2:vy,asin:yy,sqrt:_y,floor:aa}=Math,Pp=pn(Up),Lp=Or(Up),Pc=i=>aa((i+Ip)/Yn)*Yn-Ip,Rh=i=>String(i).padStart(2,"0");function Ih(i,e=!1){let t=aa((i-Pc(i))/1e3);return Rh(aa(t/3600))+":"+Rh(aa(t/60)%60)+(e?":"+Rh(t%60):"")}var Ph=i=>Ih(i+3e4);function Fp(i,e){let t=i/Yn-10957.5,n=t/36525,s=(280.46646+n*(36000.76983+3032e-7*n))%360*ln,r=(357.52911+n*(35999.05029-1537e-7*n))*ln,o=.016708634-n*(42037e-9+1267e-10*n),a=pn(r)*(1.914602-n*(.004817+14e-6*n))+pn(2*r)*(.019993-101e-6*n)+289e-6*pn(3*r),l=(125.04-1934.136*n)*ln,c=s+(a-.00569-.00478*pn(l))*ln,u=(23+(26+(21.448-n*(46.815+n*(59e-5-.001813*n)))/60)/60+.00256*Or(l))*ln,f=Np(u/2)**2,h=f*pn(2*s)-2*o*pn(r)+4*o*f*pn(r)*Or(2*s)-.5*f*f*pn(4*s)-1.25*o*o*pn(2*r),d=(i%Yn/Yn*360+la.longitude-180)*ln+h,p=pn(u)*pn(c),_=_y(1-p*p),m=_*Or(d),g=yy(Pp*p+Lp*m);return e&&(e.yaw=vy(Pp*m-Lp*p,-_*pn(d)),e.sidereal=(280.46061837+360.98564736629*t+la.longitude)%360*ln),g}function Op(i){return 1.02/(60*Np((i+10.3/(i+5.11))*ln))}var My=34/60/Op(-50/60);function by(i){let e=i/ln;if(i<Dp){let n=e+.8333333333333334,s=Math.max(0,1+n/3);return(34/60-.14*n)*ln*s*s*(3-2*s)}let t=1-Math.min(1,(e+50/60)/6);return ln*Op(e)*(1+(My-1)*t*t)}function Lc(i,e={}){e.altitude=Fp(i,e),e.apparent=e.altitude+by(e.altitude);let t=Or(e.apparent);return e.x=t*Or(e.yaw),e.y=pn(e.apparent),e.z=t*pn(e.yaw),e}function Lh(i){let e=Pc(i);function t(n){let s=n?e:e+Yn/2,r=s+Yn/2;for(;r-s>1;){let o=aa((s+r)/2);Fp(o)>=Dp===n?r=o:s=o}return r}return{day:e,rise:t(!0),set:t(!1)}}var{sin:Zn,cos:Br,PI:Bp,exp:Sy,abs:zr}=Math,Je=i=>Sy(-i*i),xt=(i,e,t)=>bt.smoothstep(t,i,e);function Dh({points:i,faces:e}){let t=i.length/6,n=e.length/4,s=new Map,r=new Float32Array((t+3*n)*6),o=new Uint16Array(n*16),a=new Uint8Array(t),l=new Uint16Array(4),c=0;for(let u=0;u<n;u++){let f=t+u;for(let h=0;h<4;h++){let d=e[u*4+h],p=e[u*4+(h+1)%4],_=d<p?d*t+p:p*t+d,m=s.get(_);if(m===void 0){m=t+n+s.size,s.set(_,m);for(let g=0;g<6;g++)r[6*m+g]=(i[6*d+g]+i[6*p+g])*.25}l[h]=m,a[d]++;for(let g=0;g<6;g++)r[6*f+g]+=i[6*d+g]*.25}for(let h=0;h<4;h++){let d=e[u*4+h],p=e[u*4+(h+1)%4],_=l[h];o[c++]=d,o[c++]=_,o[c++]=f,o[c++]=l[(h+3)%4];for(let m=0;m<6;m++)r[6*_+m]+=r[6*f+m]*.25,r[6*d+m]+=i[6*p+m]+r[6*f+m]}}for(let u=0;u<t;u++){let f=a[u];for(let h=6*u;h<6*u+6;h++)r[h]=r[h]/(f*f)+i[h]*(1-2/f)}return{points:r,faces:o}}var wy=[[0,0,0,1.49,1.14],[.12,0,0,1.48,1.13],[1.31,.07,.05,1.31,.98],[2.53,.12,.15,1.095,.786],[3.04,.11,.145,1.16,.748],[3.54,.08,.05,1.08,.665],[4.02,.02,-.15,1.42,.76],[4.58,-.08,-.37,1.7,.695],[5.14,-.2,-.57,1.875,.57],[5.61,-.26,-.685,1.96,.475],[5.91,-.29,-.655,1.985,.41]],Ty=[[[-1.81,5.55,-.1],[-2.21,6.46,.25],[-2.28,7.22,.89],[-2.29,7.68,1.45]],[[-.86,5.86,-.5],[-1.14,7.04,-.14],[-1.19,7.86,.55],[-1.03,8.34,1.29]],[[.17,5.98,-.66],[.04,7.29,-.41],[.09,8.12,.26],[.17,8.53,1.09]],[[1.2,5.88,-.4],[1.4,6.97,-.1],[1.58,7.7,.58],[1.63,8.08,1.32]],[[2.18,4.16,.09],[2.44,5.31,.73],[2.36,6.25,1.31],[1.975,6.97,1.88]]],Ay=[[.124,1.035],[.297,.885],[.422,1.055],[.553,.817],[.706,.956],[.804,.874],[.92,.79],[.978,.55]],Ey=[.39,.449,.469,.433,.539],Uh=(i,e,t)=>new H(i,e,t);function Cy(i){let e=[],t=[],n=[];function s(c,u,f,h=0,d=0,p=0){return e.push(c,u,f,h,d,p),e.length/6-1}function r(c,u,f=!1){for(let h=0;h<u.length;h++){if(f&&(h===8||h===9))continue;let d=(h+1)%u.length;t.push(c[h],c[d],u[d],u[h])}}function o(c,u,f=!1){for(let h=0;h<c.length;h+=2){let d=c[h],p=c[h+1],_=c[(h+2)%c.length];f?t.push(_,p,d,u):t.push(d,p,_,u)}}for(let[c,[u,f,h,d,p]]of wy.entries()){let _=[],m=xt(3,5.31,u),g=xt(4.57,5.9,u);for(let v=0;v<20;v++){if(c===6&&v===9){_.push(null);continue}let M=(v-4)*Bp/10,y=v<=8?v:v===9?8:v===19?0:18-v,T=(y-4)/4,w=v<=8?1:v>=10&&v<=18?-1:0,x=w&&zr(T)===1?.83:1,S=f+d*((1-m)*Zn(M)+m*T*(w?.975:1.03)),P=u+g*(-.295*T*T+.185*T+(y%2?.108:-.05)),I=p*((1-m)*Br(M)+m*x*w),F=h+I+T*T*m*(.426-.181*T)+g*w*(y%2?.105:-.074);_.push(s(S,P,F))}c?r(n[c-1],_,c===6||c===7):o(_,s(0,0,0),!0),n.push(_)}let a=n.at(-1),l=[a[19]];for(let c=2;c<=6;c+=2){let u=a[c]*6,f=a[18-c]*6;l.push(s(e[u],e[u+1]-(c===2?.202:c===4?.148:.175),.42*e[u+2]+.58*e[f+2]))}l.push(a[9]);for(let[c,u]of Ty.entries()){let f=c*2,h=c===4,d=h?[n[7][8],n[6][8],n[5][8],n[5][9],n[5][10],n[6][10],n[7][10],n[7][9]]:[a[f],a[f+1],a[f+2],l[c+1],a[16-f],a[17-f],a[18-f],l[c]],p=new xi(u.map(([m,g,v],M)=>Uh(m+(i?0:(c-1.55)*.028*M),g,v+(i?0:.036*M*M))));for(let[m,g]of Ay){let v=p.getPointAt(m),M=p.getTangentAt(m),y=Uh(1,0,0);h&&y.set(.65,-1+1.1*m,m*.87);let T=y.clone().cross(M).normalize();y.crossVectors(M,T);let w=[];for(let x=0;x<8;x++){let S=(x-1)*Bp/4+(h?.285:.135*(c-1.7))*m,P=Zn(S),I=Br(S),F=Ey[c]*g*(x%2?1.058:1.19),B=v.clone().addScaledVector(y,F*P).addScaledVector(T,F*I*(I>0?1.11:.94-.115*xt(.73,.92,m))).addScaledVector(M,.049*I*xt(.75,.985,m));w.push(s(B.x,B.y,B.z,h?-m:m,P,I))}r(d,w),d=w}let _=p.getPointAt(1).addScaledVector(p.getTangentAt(1),.045);o(d,s(_.x,_.y,_.z,h?-1.03:1.03,0,0))}return{points:e,faces:t}}var zp=[.421,.705],Ry=[.365,.687];function Iy(i,e,t,n,s,r,o,a){let l=0,c=0,u=0,f=a?.035:.044;if(n<.12){let h=xt(-.39,.23,t+.67*xt(3.57,5.7,e)),d=1-h,p=Je((e-3.3)/1.3),_=xt(3.22,4.15,e)*(1-xt(5.2,5.9,e)),m=.17+.455*(e-4.29)**2+.016*Zn(9*e),g=Je((i+.22)/.84)*Je((e-4.86)/.68);l+=h*_*(.31*Je((i-m-.55)/.68)+.203*Je((i+1.16+.24*(e-4.3))/.485)-.137*g),l+=h*(.139*Je((i-.56-1.08*(e-3.74))/.54)*Je((e-4.14)/.67)-.087*Je((i-1.42)/.335)*Je((e-5.06)/.36)),u=h*(.42*g+.57*Je((i-1.44)/.47)*Je((e-5.24)/.6));let v=a?.085:.059;c+=h*_*(Je((i-m+.05)/v)+.41*Je((i-m+.173)/(.82*v)));let M=e-4.88-.325*i+.086*i*i+.026*Zn(6*i);if(c+=h*Je((i+.7)/1.08)*Je((e-5.19+.069*i-.13*i*i)/v),c+=h*Je((i-.1)/1.12)*(Je(M/v)+.49*Je((M-.14+.12*i)/(.84*v))),c+=h*Je((i+.32)/.37)*Je((i+.4-.21*(e-4.39)**2)/v)*Je((e-4.3)/.64)*.53,c+=h*Je(i/.85)*(Je((e-3.49-.083*i*i-.081*i)/v)+.68*Je((e-3.28+.074*i)/v)),h&&e>4.66){let T=i+.285,w=e-5.56+.083*T*T-.092*T;l+=h*Je(w/.237)*(.082-.048*Br(6.47*T))*xt(4.66,5.18,e)}if(l+=p*(.096*h*Je((i+.16-.105*(e-3))/.164)+.074*Je((i-.41+.15*(e-3))/.136)),l+=.126*Je((i+1.012)/.225)*Je((e-3.115)/.215),l+=.096*Je((i-1.14)/.24)*Je((e-3.29)/.278),l+=h*.082*Je((i+.694+.34*(e-3.5))/.247)*Je((e-3.62)/.5),l+=h*Je((e-1.89)/1.27)*(.066*Je((i-.69+.14*e)/.222)+.052*Je((i+.74-.172*e)/.115)),d>0){for(let w=0;w<4;w++){let x=i+.13-(w-1.65)*(.38+.226*(e-3.22));l+=d*(.067*Je(x/.152)*Je((e-4.54)/1.61)+.118*Je(x/.31)*Je((e-5.8+.043*i*i)/.24))}let T=i+.46-.123*Zn(3*e)-.053*Zn(6.2*e)-.19*(e-3);l+=d*(.047*Je(T/.074)*Je((e-3.16)/2.5)+.033*Je((T+.64*(e-4.3))/.062)*Je((e-4.88)/.61))}let y=1-xt(0,.12,n);l*=y,c*=y,u*=y}if(n>.04){let h=xt(.01,.71,r),d=xt(.1,.62,-r),p=n+.034*s*s-.012*s+.004*Zn(18*i),_=1-(o?xt(2.04,2.32,i):xt(1.84,2.13,-i)),m=a?.009*_:0;f=bt.lerp(.049,f,_);for(let y=0;y<2;y++){let T=o?bt.lerp(zp[y],Ry[y],_):zp[y],w=p-T;c+=h*(Je(w/(.017+m))+.45*Je((w-.048)/(.014+m))),c+=.39*d*(Je((w+.035)/(.012+m))+Je((w-.017)/(.013+m))),l+=(.052*d+.022*s*s)*Je(w/.044)}let g=Je((n-.245)/.107),v=Je((n-.56)/.089);c+=.8*h*Je((p-.121)/(.019+m))*(o?1-_:1),l+=h*(.051*Je((n-.861)/.083)+.025*Je((n-.29)/.093)),l+=_*(h*((o?.074:.025)*g+.048*v)-s*s*(o?.012:.033)*g);let M=o?-s:s*(i+.3)<0?zr(s):zr(s)*(1-xt(.7,1.38,zr(i+.3)));if(u+=xt(.03,.14,n)*(1-xt(.15,.58,n))*xt(.1,.83,M),d&&n>.735){let y=((s/(o?.63:.564))**4+((n-.867+.009*s*s)/.087)**4)**.25;l+=d*.033*(1-xt(.82,1.05,y)),c+=d*.72*Je((y-1.07)/.129)}}return[l-f*c,Math.min(1,u+.68*c)]}function Py(i,e){let t=Dh(Dh(Cy(i)));e||(t=Dh(t));let{points:n,faces:s}=t,r=n.length/6,o=new ht,a=new Float32Array(r*3),l=new Uint8Array(r*2),c=new Uint16Array(s.length*1.5);for(let d=0,p=0;d<s.length;d+=4){let _=s[d],m=s[d+1],g=s[d+2],v=s[d+3];c[p++]=_,c[p++]=m,c[p++]=g,c[p++]=g,c[p++]=v,c[p++]=_}for(let d=0;d<r;d++)for(let p=0;p<3;p++)a[3*d+p]=n[6*d+p];o.setIndex(new Tt(c,1)),o.setAttribute("position",new Tt(a,3)),o.computeVertexNormals();let u=o.attributes.normal.array,f=0;for(let d=0;d<r;d++){let p=3*d,_=a[p],m=a[p+1],g=a[p+2],v=n[2*p+3],M=zr(v),[y,T]=Iy(_,m,g,M,n[2*p+4],n[2*p+5],v<0,e),w=Zn(4*_+3*m+Zn(8*g))*Zn(5*g-4*m)+.52*Br(11*_+9*m)*Zn(12*g+3*_),x=xt(5.12,5.44,m)*(1-xt(.025,.128,M)),S=(y+.012*w+.004*Zn(27*_+11*g)*Br(21*m-7*g))*xt(.06,.4,m)*(1-x),P=i?1:.735,I=(i?1:.53)*(.241*xt(0,3.46,m)-.65*xt(3.37,6.69,m));a[p]=(i?-1:1)*P*(g+S*u[p+2]-.22*xt(3.22,6.3,m)),a[p+1]=m+S*u[p+1]-(i?0:1.26*xt(0,3.67,m)),a[p+2]=P*(_+S*u[p]+I),f=Math.max(f,a[p+1]);let F=x*xt(5.42,5.9,m)*xt(-.28,.62,Br((_+.29)*6.48))*(1-xt(1.5,1.92,zr(_+.29))),B=Math.min(1,T+.67*F+.78*(1-xt(0,.165,m)));l[d*2]=Math.round(255*B),l[d*2+1]=Math.round(255*(1-B)*xt(.009,.114,y+.023*w+.037*xt(.78,.925,M)))}if(!i)for(let d=0;d<c.length;d+=3){let p=c[d];c[d]=c[d+1],c[d+1]=p}let h=(i?8.5:5.5)/f;for(let d=1;d<a.length;d+=3)a[d]*=h;return o.setAttribute("castSurface",new Tt(l,2,!0)),o.computeVertexNormals(),o}function Ly({sun:i=Uh(.876,.065,.477),clock:e=new _t(0),solarRGB:t=new _t(new Ne(1,.48,.19))}){let n=new Uint8Array(32768),s=713;for(let a=0;a<n.length;a++)s=Math.imul(s,1664525)+1013904223>>>0,n[a]=s>>>24;let r=new qi(n,32,32,32);r.format=Bi,r.wrapS=r.wrapT=r.wrapR=Xt,r.magFilter=dt,r.minFilter=Lt,r.generateMipmaps=!0,r.needsUpdate=!0;let o=new Ct({metalness:.74,roughness:.39});return o.onBeforeCompile=a=>{a.uniforms.castNoise=new _t(r),a.uniforms.castSun=new _t(i),a.uniforms.castTime=e,a.uniforms.castTint=t;let l=`varying vec4 castPos; varying vec4 castWear;
`;a.vertexShader=Ur+`uniform float castTime; attribute vec2 castSurface;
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
        #include <opaque_fragment>`)},o.addEventListener("dispose",()=>r.dispose()),o}function kp(i,e,t={}){let n=Ly(t);function s(r,o,a,l,c){let u=new yt(Py(r,e),n);return u.name=r?"Homigot \u2022 Sea right hand":"Homigot \u2022 Land left hand",u.castShadow=u.receiveShadow=!0,u.position.set(o,a,l),u.rotation.y=c,i.add(u),u}return s(!1,0,.72,0,-.21),s(!0,120.77,-3.04,1.79,-.275)}function Dc(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function Vp(i,e,t,n){let s=new Nt(new Uint8Array(i.buffer),e,t);return s.wrapS=s.wrapT=Xt,s.magFilter=dt,s.minFilter=Lt,s.generateMipmaps=!0,s.anisotropy=n?1:4,s.needsUpdate=!0,s}function Dy(i){let e=i?128:256,t=Dc(9321),n=new Uint8ClampedArray(e*e*4),s=new Float32Array(64*e);for(let o=0;o<s.length;o++)s[o]=t()-.5;function r(o,a,l,c){let u=o*l,f=a*c,h=Math.floor(u),d=Math.floor(f),p=d*e,_=(d+1&c-1)*e,m=h+1&l-1,g=s[p+h]*(1-u+h)+s[p+m]*(u-h),v=s[_+h]*(1-u+h)+s[_+m]*(u-h);return g+(v-g)*(f-d)}for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=a/e,c=o/e,u=4*(o*e+a);n[u]=128+173*r(l,c,8,8)+91*r(l,c,32,32),n[u+1]=128+159*r(l,c,64,4)+113*r(l,c,128,16),n[u+2]=128+225*r(l,c,64,64),n[u+3]=t()*255}return Vp(n,e,e,i)}function Uy(i){let e=i?16:24,t=e*8,n=t*2,s=Dc(714),r=new Uint8ClampedArray(n*t*4),o=new Float32Array(n*t),a=Float32Array.from({length:64},s);for(let l=0;l<t;l++){let c=Math.floor(l/e),u=(l%e+.5)/e,f=c%2*e;for(let h=0;h<n;h++){let d=(h+f)%n,p=(d%(2*e)+.5)/e,_=a[c*8+Math.floor(d/(2*e))]-.5,m=s()-.5,g=l*n+h,v=Math.min(p,2-p)*110,M=Math.min(u,1-u)*80,y=Math.min(v,M)-.047*Math.max(0,8-Math.abs(v-M))**2+1.85*m,T=bt.smoothstep(y,1.3,9.6+2.4*_);r[4*g+2]=185+56*T+16*_+11*m,r[4*g+3]=255*(1-T),o[g]=T*(.0032+.0015*_)+56e-5*m}}for(let l=0;l<t;l++)for(let c=0;c<n;c++){let u=l*n+c,f=c?u-1:u+n-1,h=c===n-1?u-n+1:u+1,d=l?u-n:u+n*(t-1),p=l===t-1?u-n*(t-1):u+n;r[4*u]=127.5*(1+(o[f]-o[h])*n/(2*1.76)),r[4*u+1]=127.5*(1+(o[d]-o[p])*t/(2*.64))}return{normalMap:Vp(r,n,t,i)}}function Ny(i,e){let t=new _t(Dy(e)),n=new _t(i.sun??new H);function s(r,o,a,l){let c=new Ct({vertexColors:!0,roughness:o,metalness:a,...l});return c.defines[r]=1,e&&(c.defines.ARCH_LOW=1),c.onBeforeCompile=u=>{u.uniforms.coastalWear=t,u.uniforms.facadeSun=n,u.vertexShader=`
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
        #include <opaque_fragment>`))},c}return{weather:t.value,solid:s("ARCH_COAT",.8,0),alloy:s("ARCH_ALLOY",.32,.47),brick:s("ARCH_BRICK",.84,0,Uy(e)),glass:s("ARCH_GLASS",.165,.18)}}function*Gp(i,e,t={},n=!1){let s=Math.PI,r=s/2,o=s,a=-r,{sin:l,cos:c,tan:u}=Math,f=16052712,h=11907238,d=12174280,p=7569029,_=3424328,m=2238764,g=4350059,v=11371867,M=new _n;M.name="\uD638\uBBF8\uACF6 \uAC74\uCD95",i.add(M);let y=Dc(3264873162),T=Dc(1947),{weather:w,solid:x,alloy:S,brick:P,glass:I}=Ny(t,n);yield;let F=typeof document<"u"?document.createElement("canvas"):null,B,O,G=new Map;if(F){F.width=2048,F.height=1024,B=F.getContext("2d");let V=new ri(F);V.colorSpace=kt,V.anisotropy=4,O=new Ct({map:V,alphaTest:.32,roughness:.6,vertexColors:!0})}let ne=new Map,se=new Ne,W=new Map,Q,K,re,oe;function ce(V,Z,k=0){Q=V,K=Z,re=c(k),oe=l(k)}function be(V){for(let[Z,k]of ne){let ie=new ht;ie.setAttribute("position",new He(k.p,3)),ie.setAttribute("color",new si(k.rgb,3,!0)),k.uv.length&&ie.setAttribute("uv",new He(k.uv,2)),k.edges.length&&ie.setAttribute("edgeDistance",new mi(k.edges,4)),ie.setAttribute("normal",new _o(k.normals,3,!0));let U=k.index.length;ie.setIndex(k.trim.length?k.index.concat(k.trim):k.index),ie.computeBoundingSphere();let N=new yt(ie,Z);if(N.name=V,N.castShadow=!O||Z.map!==O.map,N.receiveShadow=!0,N.matrixAutoUpdate=!1,k.trim.length&&U){let{center:A,radius:b}=ie.boundingSphere,C=ie.index.count;N.onBeforeShadow=()=>ie.setDrawRange(0,U);let D=!0;N.onBeforeRender=(z,X,q)=>{D=q.position.distanceTo(A)-b<(D?56:49)*Math.max(1,q.projectionMatrix.elements[5]*.5),ie.setDrawRange(0,D?C:U)}}M.add(N)}ne.clear()}function te(V,Z,k=x,ie,U){let N=ne.get(k);N||(N={p:[],rgb:[],normals:[],index:[],trim:[],uv:[],edges:[]},ne.set(k,N));let A=N.p.length/3,b=k===S||k===I||k===x&&!n,C=b&&V.length===4,D=V[0],z=V[1],X=V[V.length-1],q=z[0]-D[0],Y=z[1]-D[1],$=z[2]-D[2],de=X[0]-D[0],Te=X[1]-D[1],L=X[2]-D[2],he=Y*L-$*Te,_e=$*de-q*L,Se=q*Te-Y*de,Me=32767/(Math.sqrt(he*he+_e*_e+Se*Se)||1),Ee=Math.round((he*re+Se*oe)*Me),We=Math.round(_e*Me),ve=Math.round((Se*re-he*oe)*Me),Ze=C?Math.round(512*Math.sqrt(q*q+Y*Y+$*$)):0,Ge=C?Math.round(512*Math.sqrt(de*de+Te*Te+L*L)):0,tt=(k===S||k===x)&&V.length===4&&Math.min(q*q+Y*Y+$*$,de*de+Te*Te+L*L)<.06*.06&&(D[1]<19||Math.max(q*q+Y*Y+$*$,de*de+Te*Te+L*L)<.0225)?N.trim:N.index,Ft=k===I?T():0,Bt=W.get(Z);Bt||(se.setHex(Z),Bt=[Math.round(255*se.r),Math.round(255*se.g),Math.round(255*se.b)],W.set(Z,Bt));for(let jt=0;jt<V.length;jt++){let ds=V[jt],va=ds[0],ya=ds[1],Zr=ds[2];if(N.p.push(Q+va*re+Zr*oe,ya,K+Zr*re-va*oe),N.normals.push(Ee,We,ve),U?N.rgb.push(Math.round(Bt[0]*U[jt]),Math.round(Bt[1]*U[jt]),Math.round(Bt[2]*U[jt])):N.rgb.push(Bt[0],Bt[1],Bt[2]),k===I?N.uv.push(ie??0,Ft):ie&&N.uv.push(ie[jt*2],ie[jt*2+1]),C){let li=jt===1||jt===2?Ze:0,Ws=jt>=2?Ge:0;N.edges.push(li,Ws,Ze-li,Ge-Ws)}else b&&N.edges.push(512,512,512,512);jt>=2&&tt.push(A,A+jt-1,A+jt)}}function pe(V,Z,k,ie,U,N,A,b,C){let D=V-ie/2,z=D+ie,X=Z-U/2,q=X+U;te([[D,X,k],[z,X,k],[z,q,k],[D,q,k]],N,A,b,C)}function we(V,Z,k,ie,U=!0){U&&(te(V.slice().reverse(),k,ie),te(Z,k,ie));for(let N=0;N<V.length;N++){let A=(N+1)%V.length;te([V[N],V[A],Z[A],Z[N]],k,ie)}}function fe(V,Z,k,ie,U,N,A,b,C){let D=V-ie/2,z=D+ie,X=k+N/2,q=X-N,Y=$=>[[D,$,X],[z,$,X],[z,$,q],[D,$,q]];we(Y(Z-U/2),Y(Z+U/2),A,b,C)}function ye(V,Z,k,ie,U=x,N=k){let A=new H().fromArray(Z).sub(new H().fromArray(V)).normalize(),b=new H(0,0,1);Math.abs(A.z)>.96&&b.set(0,1,0),b.cross(A).normalize().multiplyScalar(k/2);let C=A.clone().cross(b).normalize().multiplyScalar(N/2),D=z=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([X,q])=>[z[0]+X*b.x+q*C.x,z[1]+X*b.y+q*C.y,z[2]+X*b.z+q*C.z]);we(D(V),D(Z),ie,U)}function Ae(V,Z,k,ie,U,N,A=f,b=0){if(!B)return;let C=G.get(V)??G.size,D=C%4*512,z=Math.floor(C/4)*128;G.has(V)||(G.set(V,C),B.fillStyle="#fff",B.font='800 94px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',B.textAlign="center",B.textBaseline="middle",B.fillText(V,D+256,z+68,488),O.map.needsUpdate=!0);let X=(D+5)/2048,q=(D+507)/2048,Y=1-(z+124)/1024,$=1-(z+4)/1024,de=b?O.clone():O;b&&de.emissive.setHex(b),pe(Z,k,ie,U,N,A,de,[X,Y,q,Y,q,$,X,$])}function Be(V,Z,k,ie,U,N,A,b,C=x,D=!0,z=null){let X=2*s/k,q=u(s/k),Y=[];for(let $=0;$<k;$++){ce(V,Z,$*X);let de=N*q,Te=A*q,L=$*3/8,he=C===P?[L-de/1.76,ie/.64,L+de/1.76,ie/.64,L+Te/1.76,U/.64,L-Te/1.76,U/.64]:z;te([[-de,ie,N],[de,ie,N],[Te,U,A],[-Te,U,A]],b,C,he),Y.push([-Te*re+A*oe,U,A*re+Te*oe])}ce(V,Z),D&&te(Y,b,C)}function Fe(V,Z,k,ie,U=!0){let N=Math.ceil(V/ie);for(let A=0;A<N+(U?0:1);A++){let b=-V/2+V*A/N;fe(b,Z+.53,k,.042,1.06,.042,_,S,!1),A%3||(fe(b,Z+.035,k,.106,.07,.094,p,S),fe(b,Z+.987,k,.072,.054,.064,6452091,S,!1))}for(let A of[.17,.59,1.04])fe(0,Z+A,k,V+.025,A===1.04?.055:.032,.045,A===1.04?4740186:_,S)}function ke(){let k=u(s/8),ie=1.5/k,U=(b,C,D,z,X=f,q=x)=>Be(41,-63,8,b,b+C,D,z,X,q,!1),N=b=>ie-.073*b;e(41,-63,7.68,3.35),e(41,-63,3.35,7.68),e(41,-63,5.72,5.72),U(0,.26,ie+.24,ie+.24,h),U(.26,0,ie+.24,ie+.19,h),U(.26,.25,ie+.19,ie+.05),U(.51,.18,ie+.05,N(.69)),U(.69,18.46,N(.69),N(19.15),f,P);for(let b of[3.75,6.89,10.03,13.17,16.31]){let C=N(b);U(b,0,C,C+.015,h),U(b,.08,C+.015,C+.077,13289151),U(b+.08,.09,C+.077,C+.077),U(b+.17,.08,C+.077,N(b+.25))}for(let b=0;b<8;b++){ce(41,-63,b*s/4);let C=N(.69),D=N(19.15);ye([-C*k+.055,.69,C],[-D*k+.055,19.15,D],.104,15592163,x,.082);for(let z of[-1,1])fe(z*.56,18.93,2.32,.24,.59,.35,f),ye([z*.56,18.62,2.26],[z*.56,19.23,2.78],.19,14210251,x,.23);for(let z=0;z<6;z++){let X=b===0&&z===0;if(!X&&(b%2||(b===2||b===6)&&z%2===0))continue;let q=X?.45:1.05+z*3.14,Y=X?2.36:1.47,$=X?1.31:.79,de=N(q)+.042,Te=q+Y,L=N(Te)+.042,he=(Me,Ee,We,ve,Ze,Ge)=>{let Le=de-.073*Ee+ve,tt=de-.073*We+ve;te([[-Me/2,q+Ee,Le],[Me/2,q+Ee,Le],[Me/2,q+We,tt],[-Me/2,q+We,tt]],Ze,Ge)};he($+.3,-.07,Y+.14,0,9341313),he($+.06,0,Y,.017,m),he($-.07,.055,Y-.055,.03,X?4015431:2506572,X?x:I);for(let Me of[-1,1]){let Ee=Me*($/2+.091);ye([Ee,q,de+.061],[Ee,Te,L+.061],.15,f,x,.18),fe(Ee,Te-.059,L+.09,.226,.126,.24,f),fe(Ee,q+.094,de+.092,.205,.19,.23,f);let We=Me*($/2-.024);if(ye([We,q,de+.048],[We,Te,L+.048],.034,X?_:h,S,.04),X){for(let ve of[.44,1.28]){let Ze=de-.073*ve+.088;fe(Me*.312,q+ve,Ze-.033,.49,.62,.065,5594461),pe(Me*.312,q+ve,Ze,.418,.55,3226686),pe(Me*.312,q+ve,Ze+.003,.386,.512,4674131)}for(let ve of[.31,1.62])fe(Me*.58,q+ve,de-.073*ve+.055,.085,.123,.036,p,S);pe(Me*.312,q+2.105,L+.071,.53,.294,3426646,I,.76);for(let ve of[.92,1.2])fe(Me*.112,q+ve,de-.073*ve+.07,.052,.042,.105,v,S);fe(Me*.112,1.51,de+.04,.038,.34,.052,v,S)}}ye([0,q,de+.055],[0,Te,L+.055],.048,X?m:h);for(let Me of X?[.81]:[.38,.71])fe(0,q+Y*Me,de-.073*Y*Me+.06,$,.055,.05,h);fe(0,q-.055,de+.07,$+.49,.136,.39,f),fe(0,q-.147,de+.048,$+.33,.05,.29,h),fe(0,Te+.033,L+.081,$+.54,.135,.38,f),fe(0,Te-.055,L+.061,$+.32,.042,.25,14078664);let _e=$/2+.28,Se=Te+.118;te([[-_e,Se,L+.1],[_e,Se,L+.1],[0,Se+.39,L+.1]],14342092);for(let Me of[-1,1])ye([Me*_e,Se,L+.1],[0,Se+.42,L+.1],.107,f,x,.35);if(fe(0,Se+.1,L+.153,.132,.19,.163,f),X){for(let Me=0;Me<3;Me++)fe(0,.067+Me*.13,4.3-.275*Me,2.06-Me*.08,.14,.38,h);e(41,-63+4.08,2.06,.84),fe(1.02,1.58,de-.066,.39,.57,.088,_);for(let Me of[-1,1])for(let Ee of[-1,1])fe(1.02+Me*.158,1.58+Ee*.247,de-.02,.017,.017,.012,v,S);Ae("\uD638\uBBF8\uACF6\uB4F1\uB300",1.02,1.61,de-.016,.355,.127,15385745)}}}U(19.15,0,N(19.15),2.26,h),U(19.15,.23,2.26,2.76),U(19.38,.12,2.76,2.82,h),U(19.5,0,2.82,2.94,h),U(19.5,.25,2.94,2.94),U(19.75,0,2.94,2.98,_,S),Be(41,-63,8,19.75,19.82,2.98,2.98,p,S),U(19.82,1.69,1.98,1.9,f,P),U(21.51,.27,1.9,2.33),U(21.78,0,2.33,2.39,h),Be(41,-63,8,21.78,21.97,2.39,2.39,f);for(let b=0;b<8;b++)ce(41,-63,b*s/4),Fe(5.72*k,19.82,2.86,.37),Fe(4.56*k,21.97,2.28,.58),b%2||(fe(0,20.61,1.96,.69,1.46,.11,_),pe(0,20.74,2.022,.57,1.01,g,I));let A=(b,C,D,z,X,q=S)=>Be(41,-63,16,b,b+C,D,z,X,q,!1);A(21.97,.46,1.64,1.64,f,x),A(22.43,0,1.64,1.7,p),A(22.43,.14,1.7,1.7,_),A(22.57,0,1.7,1.53,p),Be(41,-63,16,22.57,24.31,1.53,1.53,7377047,I,!1,-1);for(let b=0;b<16;b++)ce(41,-63,b*s/8),fe(-1.53*u(s/16),23.44,1.55,.058,1.78,.075,_,S),ye([-.3,22.57,1.55],[.3,24.31,1.55],.022,_,S),fe(0,23.44,1.55,.62,.028,.043,_,S);A(24.31,0,1.53,1.62,p),A(24.31,.16,1.62,1.86,_),A(24.47,.09,1.86,1.86,p),A(24.56,.57,1.86,1.12,4410706),A(25.13,.34,1.12,.32,5266785),A(25.47,0,.32,.27,p),A(25.47,.17,.27,.27,_),Be(41,-63,16,25.64,25.64,.27,.055,p,S),Be(41,-63,8,25.64,26.4,.046,.022,_,S)}ke(),be("\uD638\uBBF8\uACF6\uB4F1\uB300"),yield;function Ve(V,Z,k,ie,U,N,A=!1,b=d){let C=ie/N,D=b===f?x:S,z=T();function X(Y,$){let de=$===N?.033:.0325;pe(Y,Z+U/2,k+.066,de*2,U,b,D);for(let Te of[-1,1]){if(!A&&(Te<0?$!==0:$!==N))continue;let L=Y+Te*de,he=k+.066,_e=k+.012,Se=Te<0?_e:he,Me=Te<0?he:_e;te([[L,Z,Se],[L,Z,Me],[L,Z+U,Me],[L,Z+U,Se]],b,D,null,[.71,.71,.62,.62])}}function q(Y,$,de,Te){let L=V-$/2,he=V+$/2,_e=Y-de/2,Se=Y+de/2,Me=ve=>[[L,_e,ve],[he,_e,ve],[he,Se,ve],[L,Se,ve]],Ee=Me(k-.044),We=Me(Te);te(We,b,D);for(let ve=0;ve<4;ve++){let Ze=(ve+1)%4;te([Ee[ve],Ee[Ze],We[Ze],We[ve]],b,D)}}pe(V,Z+U/2,k+.018,ie+.14,U+.15,m);for(let Y=0;Y<N;Y++){let $=V-ie/2+Y*C,de=[g,4348002,5400691,3559001][Math.floor(y()*4)];pe($+C/2,Z+U/2,k+.034,C-.055,U-.06,de,I,z,[.82,.82,.53,.53]),X($,Y)}if(X(V+ie/2,N),q(Z,ie+.17,.09,k+.166),q(Z+U,ie+.18,.092,k+.188),pe(V,Z+U*.76,k+.074,ie,.055,b,D),A){for(let Y of[-1,1]){fe(V+Y*C,Z+U*.38,k+.09,.08,U*.76,.1,b,D,!1),fe(V+Y*.114,Z+1.03,k+.146,.037,.59,.047,d,S);for(let $ of[.8,1.26])fe(V+Y*.114,Z+$,k+.089,.049,.047,.114,p,S);pe(V+Y*C*.5,Z+.158,k+.079,C-.084,.21,p,S)}pe(V,Z+.51,k+.084,C*2,.105,f)}}function Re(V,Z,k){fe(V,Z+.14,k,2.38,.28,1.57,p),fe(V,Z+.77,k,2.16,1.14,1.31,14013900),pe(V,Z+.73,k+.662,1.88,.83,_);for(let ie=0;ie<6;ie++)pe(V,Z+.39+ie*.136,k+.68,1.9,.06,d);fe(V+1.55,Z+.71,k,.99,.56,.65,d,S),fe(V+2,Z+.49,k,.58,.97,.65,p,S)}function ot(V,Z,k,ie,U){let N=V/2+.38,A=k/2+.38,b=N*.64,C=(z,X)=>[z,Z,X],D=z=>[z,Z+ie,0];fe(0,Z-.103,0,2*N,.22,2*A,_);for(let z of[-1,1]){te([C(-N*z,A*z),C(N*z,A*z),D(b*z),D(-b*z)],U,S),te([C(N*z,A*z),C(N*z,-A*z),D(b*z)],U,S);for(let X of[-1,1])ye(D(b*z),C(N*z,X*A),.11,_);for(let X=-Math.floor(b);X<=Math.floor(b);X++)ye(D(X),C(X,A*z),.046,p)}fe(0,Z+ie,0,b*2+.24,.155,.165,_)}function it(V,Z,k,ie,U,N,A){let b=Math.abs(N)===r;e(V,Z,b?ie:k,b?k:ie),ce(V,Z,N);for(let C=0;C<4;C++){ce(V,Z,N+C*r);let D=C%2?ie:k,z=(C%2?k:ie)/2;pe(0,.58,z,D,1.16,A,x,null,[.5,.5,1,1]),pe(0,U/2+.32,z,D,U-1.68,A),pe(0,U-.26,z,D,.52,A,x,null,[1,1,.52,.52])}ce(V,Z,N),fe(0,.238,0,k+.13,.48,ie+.13,h),fe(0,U-.23,0,k+.14,.13,ie+.14,p),fe(0,U-.069,0,k+.32,.16,ie+.32,f)}function ft(V,Z,k,ie,U,N,A,b){it(V,Z,k,ie,N,U,f),A?ot(k,N+.12,ie,1.54,5793397):Re(k*.16,N,0);for(let C=0;C<4;C++){ce(V,Z,U+C*r);let D=C%2?ie:k,z=(C%2?k:ie)/2,X=2*Math.floor(D/7)+1;for(let q=0;q<X;q++){let Y=!C&&q===(X-1)/2,$=(q-(X-1)/2)*D/X;Ve($,Y?.09:.91,z,Y?2.16:D/X*.61,Y?2.64:1.73,2,Y,f)}for(let q of[-1,1])fe(q*(D/2-.28),N/2,z+.052,.102,N-.19,.105,p,S);if(!C){fe(0,2.98,z+.67,3.55,.168,1.58,p,S);for(let q of[-1,1])ye([q*1.46,3.66,z],[q*1.46,3.02,z+1.35],.047,_);b&&Ae(b,0,4.39,z+.12,9,1.3,_)}}}ft(21,-75,18,16,0,4.11,!0),ft(24.5,-51.5,19,11,0,3.89,!0),ft(57.5,-60,12,15,a,3.82,!1),ft(57,-75,12,10,r,3.98,!0),ft(50.5,-85.5,19,11,o,4.04,!1),ft(19.5,-108,21,22,0,6.35,!0,"\uB4F1\uB300\uC5ED\uC0AC\uAD00"),be("\uB4F1\uB300 \uAD00\uC0AC\uC640 \uC5ED\uC0AC\uAD00"),yield;function j(V,Z,k,ie,U,N,A){it(V,Z,k,ie,U,N,A);for(let b=0;b<4;b++){ce(V,Z,N+b*r);let C=b%2?ie:k,D=(b%2?k:ie)/2,z=Math.max(2,Math.round(C/6));for(let X=0;X<z;X++){let q=(X+.5-z/2)*C/z;fe(q-C/z/2+.24,U/2,D+.09,.34,U,.34,f),Ve(q,1.12,D,C/z*.65,2.35,3,!1,_),U>8&&Ve(q,U-3.71,D,C/z*.78,2.26,3,!1,_)}fe(0,4.24,D+.27,C+.32,.27,.82,d,S),fe(0,U+.26,D,C+.36,.55,.39,f)}ce(V,Z,N);for(let b=-1;b<=1;b++)Re(k*.26*b,U,0)}j(-57,-155,122,30,9.25,0,14013905),j(-99,-125.5,38,29,11.72,0,12041662),j(-18,-127.5,44,25,7.26,0,15591386),j(-60,-134,40,12,5.2,0,_);let xe=(V,Z,k,ie,U=S)=>Be(-60,-124,24,V,Z,k,k,ie,U);e(-60,-124,23,12),e(-60,-124,12,23),e(-60,-124,18,18),xe(0,.45,11.45,h,x),xe(.45,6.15,11.38,g,I),xe(6.15,7.99,11.87,f,x),xe(7.99,8.26,12.28,d),xe(8.26,10.2,8.1,g,I),Be(-60,-124,24,10.2,11.4,8.46,2.65,d,S);for(let V=0;V<24;V++)ce(-60,-124,s*V/12),fe(-1.5,3.24,11.43,.13,5.94,.24,d,S),fe(0,4.2,11.41,3.06,.09,.12,d,S),fe(-1.07,9.25,8.13,.09,2,.13,f);ce(-60,-124),Ve(0,.06,11.57,5.75,3.25,4,!0),fe(0,3.68,11.75,10.42,.38,2.42,f),fe(0,7.02,11.78,13.12,1.7,.33,f),Ae("\uAD6D\uB9BD\uB4F1\uB300\uBC15\uBB3C\uAD00",0,7.02,11.97,10.4,1.53,_),be("\uAD6D\uB9BD\uB4F1\uB300\uBC15\uBB3C\uAD00"),yield;function ge(){it(-259,-11.5,42,38,16.8,r,12108229);for(let C of[-1,1]){ce(-259,-11.5+21*C,C>0?0:o);for(let D=0;D<3;D++)Ve(0,2.17+4.71*D,0,34,2.42,18);for(let D=-4;D<=4;D++)fe(D*4,8.37,.29,.32,16.73,.89,d,S);fe(0,16.97,0,38.4,.48,1.72,d,S)}ce(-259,-11.5,a);for(let C=0;C<3;C++)Ve(0,2.1+4.72*C,19,38.75,2.3,20);for(let C of[-12,0,12])Re(C,16.85,6);let k=40,ie=40,U=24.28,N=2*s/k;for(let C=0;C<16;C++){let D=(C-7.5)*U/8,z=ie*Math.sqrt(1-(D/U)**2);e(-255+z/2,-11.5+D,z,U/8)}let A=(C,D,z=0)=>[-255+(ie+z)*c(N*C),D,-11.5-(U+z)*l(N*C)];ce(0,0);for(let C=-10;C<10;C++){let D=(z,X,q,Y,$,de=S)=>{te([A(C,z,q),A(C+1,z,q),A(C+1,X,Y),A(C,X,Y)],$,de)};for(let z=0;z<4;z++){let X=z*4.72,q=1.15+z*.34;D(X,X+3.22,0,0,z===0?g:5533820,I),D(X+3.22,X+3.32,0,q,_),D(X+3.32,X+4.01,q,q+.13,12897229),D(X+4.01,X+4.06,q+.13,q+.13,p),D(X+4.06,X+4.66,q+.13,q+.24,d),D(X+4.66,X+4.72,q+.24,0,f),ye(A(C,X,.058),A(C,X+3.22,.058),.13,d,S),ye(A(C,X+3.32,q+.018),A(C,X+4.66,q+.265),.049,p);for(let Y of[1.02,2.48])ye(A(C,X+Y,.03),A(C+1,X+Y,.03),.077,p)}te([[-255,18.88,-11.5],A(C,18.88),A(C+1,18.88)],h),ye(A(C,18.88),A(C,20.08),.09,p,S);for(let z of[19.32,20.07])ye(A(C,z),A(C+1,z),.066,d,S)}fe(-247,18.01,-11.5,16,1.74,42,d,S);for(let C of[-1,1])fe(-255+.055,9.43,-11.5+C*22.46,.22,18.86,7.93,d,S),fe(-255+7.85,9.44,-11.5+C*21.28,15.7,18.88,.46,p,S);let b=(C,D,z,X,q=S)=>Be(-241,-11.5,32,C,D,z,z,X,q);b(18.88,20.12,11.7,d),b(20.12,23.63,10.86,g,I),b(23.63,24.24,12.44,f),Be(-241,-11.5,32,24.24,25.77,12.44,3.75,d,S);for(let C=0;C<32;C++)ce(-241,-11.5,s*C/16),fe(1.07,21.85,10.9,.14,3.61,.23,d,S),ye([0,24.28,12.45],[0,25.8,3.72],.078,p);ce(-215,-11.5,r),Ve(0,.05,.16,7.48,3.12,6,!0),fe(0,3.85,.48,16.5,.49,4.85,d,S),fe(0,8.72,1.51,17.47,1.31,.58,d,S),Ae("\uC0C8\uCC9C\uB144\uAE30\uB150\uAD00",0,8.71,1.83,12.8,1.46,_)}ge(),be("\uC0C8\uCC9C\uB144\uAE30\uB150\uAD00"),yield;function Pe(){ce(-137.5,-44.5),e(-137.5,-44.5,45,21.9),e(-137.5,-44.5,46.5,7),fe(0,.637,0,45,1.274,21.9,h),fe(0,1.31,0,45.38,.16,22.26,13945271),fe(0,5.2,-8,32,7.7,5,7433577),pe(0,5.24,-5.47,22.4,7.1,m),pe(0,5.22,-5.43,21.87,6.64,2700343);for(let Z of[-1,1]){for(let k=0;k<7;k++)fe(Z*(11.6+.64*k),5.29,-5.43,.53,7.66,.28,10779483);fe(Z*18.86,3.31,-6.2,5.4,3.9,8.3,f),fe(Z*18.86,5.3,-6.2,5.6,.21,8.5,p),fe(Z*18.86,2.65,-2.01,1.62,2.57,.18,_);for(let k=0;k<7;k++)fe(Z*16.62,8.31+k*.42,4.1,.94,.38,.78,m);ye([Z*16.62,11.2,4.1],[Z*16.62,13.36,4.1],.07,_)}let V=(Z,k,ie=0)=>{let U=s*(Z/32-.5),N=k/8;return[(18.4+6.1*N)*l(U),1.41+(10.34+5.92*N)*c(U)+ie,-11.5+23*N]};for(let Z=0;Z<32;Z++){for(let k=0;k<8;k++){let ie=U=>[V(Z,k,U),V(Z+1,k,U),V(Z+1,k+1,U),V(Z,k+1,U)];te(ie(0),13554385),te(ie(.35).reverse(),Z%4?f:14804454,S),Z%2===0&&ye(V(Z,k,.36),V(Z,k+1,.36),.09,p,S),k%2===0&&ye(V(Z,k),V(Z+1,k),.19,d,S)}ye(V(Z,8),V(Z+1,8),.67,f,x,.48),ye(V(Z,8,-.94),V(Z+1,8,-.94),.18,d,S),ye(V(Z,8,Z%2?-.94:0),V(Z+1,8,Z%2?0:-.94),.096,p,S),ye(V(Z,0),V(Z+1,0),.41,f)}for(let Z of[-1,1])ye([Z*21.35,1.31,-6],[Z*24.45,1.31,11.5],1.02,f),e(-137.5+Z*23.6,-37.75,2.52,9.5);for(let Z=0;Z<4;Z++){let k=.33*(Z+1);fe(0,k/2,11.46-Z*.32,27,k,.36,h)}e(-137.5,-33.13,27,.66)}Pe(),be("\uD574\uB9DE\uC774\uAD11\uC7A5 \uC57C\uC678\uBB34\uB300"),yield;let Ce=["\uD574\uB9DE\uC774\uC2DD\uB2F9","\uBC14\uB2E4\uB9C8\uC744","\uD638\uBBF8\uACF6 \uAE30\uB150\uD488","\uD574\uB3CB\uC774 \uCE74\uD398","\uB3D9\uD574 \uD69F\uC9D1","\uD3EC\uD56D\uBB3C\uD68C","\uD574\uD48D \uAC74\uC5B4\uBB3C","\uB4F1\uB300\uB2E4\uBC29","\uAD6C\uB8E1\uD3EC \uACFC\uBA54\uAE30","\uBC14\uB2E4\uAD6D\uC218","\uB3CC\uBB38\uC5B4\uC9D1","\uC0C8\uBCBD\uC0C1\uD68C","\uD574\uB9DE\uC774\uBE75","\uBB38\uC5B4\uB77C\uBA74","\uC218\uD3C9\uC120","\uC624\uC9D5\uC5B4\uAD6C\uC774","\uD574\uC548\uC2DD\uB2F9","\uD574\uB140\uC758 \uC9D1"],J=[2380401,9780786,3301208,5850168,3097416,10041653],E=[15328213,13290177,14340543,12032387,9936799,15197665];function ae(V,Z,k,ie,U,N,A){let b=J[V%6],C=4.51+(A-1)*3.31+y()*.43,D=U/2;it(Z,k,ie,U,C,N,E[V*5%6]);let z=ie-1.15;if(Ve(0,.1,D,z,2.76,2*Math.max(3,Math.round(z/2.8)),!0,_),fe(0,3.65,D+.147,ie-.29,1.04,.31,b),Ae(Ce[V],0,3.68,D+.315,Math.min(ie*.91,Ce[V].length*1.08),1.04),fe(0,4.211,D+.18,ie-.09,.081,.51,d,S),V===2){let X=new _n;X.name="\uBCF5\uC8FC\uBA38\uB2C8 \uACF5\uBC29",X.position.set(Z+D*oe,0,k+D*re),X.rotation.y=N,M.add(X),fe(0,2.276,D+.157,z/2+.07,.05,.076,11827257,S),fe(0,2.02,D+.123,2.46,.46,.11,4793893),pe(0,2.02,D+.181,2.414,.424,14921563,S),pe(0,2.02,D+.184,2.384,.394,6627378);for(let q of[-.97,.97]){let Y=($,de,Te)=>te([[q-$,2.02,D+de],[q,2.02-$,D+de],[q+$,2.02,D+de],[q,2.02+$,D+de]],Te);Y(.121,.187,14921563),Y(.092,.19,6627378),Y(.048,.193,10145965)}Ae(X.name,0,2.02,D+.189,1.54,.376,16772811,8674098)}for(let X of[-1,1])fe(X*(ie/2-.26),1.52,D+.1,.39,3.04,.27,p),fe(X*(ie/2-.113),C*.5,D+.264,.092,C-.27,.11,d,S),V%3===1&&(fe(X*ie*.343,1.39,D+.09,1.34,.68,.03,b),Ae("\uC601\uC5C5\uC911",X*ie*.343,1.4,D+.111,1.17,.43));if(V%3!==1){let X=Math.ceil(ie/.57);for(let q=0;q<X;q++){let Y=(q/X-.5)*ie,$=Y+ie/X,de=q%2&&V%2?f:b;te([[Y,2.49,D+1.32],[$,2.49,D+1.32],[$,3.12,D+.19],[Y,3.12,D+.19]],de),te([[Y,3.12,D+.19],[$,3.12,D+.19],[$,2.49,D+1.32],[Y,2.49,D+1.32]],11250339),pe((Y+$)/2,2.405,D+1.32,$-Y,.175,de)}for(let q of[-1,1])ye([q*z/2,2.98,D],[q*z/2,2.45,D+1.32],.046,_)}for(let X=1;X<A;X++){let q=4.69+(X-1)*3.31;Ve(0,q,D,z,2.28,Math.ceil(z/1.52),!1,V%2?f:_),V%3===0&&(fe(0,q-.18,D+.42,z,.22,1.05,h),Fe(z,q-.09,D+.87,.63,!1))}if(V%5===2)ot(ie,C+.12,U,1.19,5989480);else{for(let X of[-1,1])fe(0,C+.19,X*D,ie,.45,.193,h),fe(X*ie/2,C+.19,0,.19,.45,U,h);Re(-ie*.18,C,-U*.21),A>1&&(fe(ie*.233,C+1.21,-U*.17,3.24,2.42,3.7,h),fe(ie*.233,C+2.47,-U*.17,3.56,.16,4.01,p))}for(let X of[-1,1])ce(Z,k,N+X*r),Ve(0,1.03,ie/2,U*.58,1.6,4),A>1&&Ve(0,5.13,ie/2,U*.74,1.74,5),fe(-X*U*.32,C/2,ie/2+.083,.082,C,.116,p,S);ce(Z,k,N+s),Ve(-ie*.186,1.61,D,ie*.38,.96,3),fe(ie*.303,1.206,D+.086,1.36,2.41,.18,p)}ae(0,-2.7,53.2,12.6,16.4,o,2),ae(1,11.45,52.8,12.5,14.7,o,1),ae(2,23.95,52.2,11.28,14.4,o,1),ae(3,38.86,52.23,15.42,14.46,o,2),ae(4,38.4,67.11,12.96,17.2,r,2),ae(5,39.4,82.65,13.83,15.2,r,1),ae(6,20.91,71.29,14.69,14.19,a,1),ae(7,-.54,79.05,14.56,15.27,0,2),be("\uAD11\uC7A5 \uC0C1\uAC00"),yield;for(let V=0;V<5;V++){let Z=13.5+y()*2.8;ae(8+V,49-Z/2,96+V*12,10.55+y()*.99,Z,r,[2,1,2,1,3][V]),ae(13+V,19.54,96+V*12,10.32+y()*.87,14.72,r,1+V%2)}return be("\uD574\uC548 \uC0C1\uAC00"),[O?.map,w,P.normalMap].filter(Boolean)}var Hp=[[-184,-19,2.35,.65],[-160,-19,2.35,.65],[-136,-19,2.35,.65],[-112,-19,2.35,.65],[-88,-19,2.35,.65],[-64,-19,2.35,.65],[-40,-19,2.35,.65],[-16,-19,2.35,.65],[8,-19,2.35,.65],[32,-19,2.35,.65],[-184,19,2.35,.65],[-160,19,2.35,.65],[-136,19,2.35,.65],[-112,19,2.35,.65],[-88,19,2.35,.65],[-64,19,2.35,.65],[-40,19,2.35,.65],[-16,19,2.35,.65],[8,19,2.35,.65],[32,19,2.35,.65],[41,-63,7.68,3.35],[41,-63,3.35,7.68],[41,-63,5.72,5.72],[41,-58.92,2.06,.84],[21,-75,18,16],[24.5,-51.5,19,11],[57.5,-60,15,12],[57,-75,10,12],[50.5,-85.5,19,11],[19.5,-108,21,22],[-57,-155,122,30],[-99,-125.5,38,29],[-18,-127.5,44,25],[-60,-134,40,12],[-60,-124,23,12],[-60,-124,12,23],[-60,-124,18,18],[-259,-11.5,38,42],[-248.0402945464625,-34.2625,13.919410907075044,3.035],[-243.34077618363898,-31.2275,23.318447632722044,3.035],[-240.47631245172218,-28.192500000000003,29.04737509655562,3.035],[-238.4640543058463,-25.1575,33.07189138830738,3.035],[-237.0156317875773,-22.122500000000002,35.968736424845396,3.035],[-236.00164480803667,-19.0875,37.99671038392666,3.035],[-235.35470794312286,-16.052500000000002,39.29058411375428,3.035],[-235.03910072166087,-13.0175,39.921798556678276,3.035],[-235.03910072166087,-9.9825,39.921798556678276,3.035],[-235.35470794312286,-6.9475,39.29058411375428,3.035],[-236.00164480803667,-3.9124999999999996,37.99671038392666,3.035],[-237.0156317875773,-.8774999999999995,35.968736424845396,3.035],[-238.4640543058463,2.1575000000000006,33.07189138830738,3.035],[-240.47631245172218,5.192500000000003,29.04737509655562,3.035],[-243.34077618363898,8.2275,23.318447632722044,3.035],[-248.0402945464625,11.262500000000003,13.919410907075044,3.035],[-137.5,-44.5,45,21.9],[-137.5,-44.5,46.5,7],[-161.1,-37.75,2.52,9.5],[-113.9,-37.75,2.52,9.5],[-137.5,-33.13,27,.66],[-2.7,53.2,12.6,16.4],[11.45,52.8,12.5,14.7],[23.95,52.2,11.28,14.4],[38.86,52.23,15.42,14.46],[38.4,67.11,17.2,12.96],[39.4,82.65,15.2,13.83],[20.91,71.29,14.19,14.69],[-.54,79.05,14.56,15.27],[40.868228586018084,96,16.26354282796383,10.969585624404719],[19.54,96,14.72,10.402401915814263],[41.3295889002271,108,15.340822199545801,11.268700858883095],[19.54,108,14.72,10.598459845371545],[41.655411957390605,120,14.689176085218786,11.110141690878663],[19.54,120,14.72,10.45216709283879],[40.891711762454364,132,16.21657647509128,10.733217756447848],[19.54,132,14.72,11.145290840039962],[41.62007422931492,144,14.759851541370153,10.779075208504219],[19.54,144,14.72,10.361939358254896]];var Oy=-2.7;function By(){let e=new Uint8ClampedArray(262144),t=new Float32Array(256*256),n=new Float32Array(256*256),s=748913,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296),o=c=>c*c*(3-2*c);for(let c=4;c<=128;c*=2){let u=Float32Array.from({length:c*c},()=>r()-.5),f=c/256,h=.57**Math.log2(c/4);for(let d=0;d<256;d++){let p=Math.floor(d*f),_=o(d*f-p),m=p*c,g=(p+1)%c*c;for(let v=0;v<256;v++){let M=Math.floor(v*f),y=(M+1)%c,T=o(v*f-M),w=u[m+M]*(1-T)+u[m+y]*T,x=u[g+M]*(1-T)+u[g+y]*T,S=(w+_*(x-w))*h;n[d*256+v]+=S,c>=16&&(t[d*256+v]+=S)}}}let a=Float32Array.from({length:256*2},r);for(let c=0;c<256;c++)for(let u=0;u<256;u++){let f=c*256+u,h=t[c*256+(u+1&255)]-t[c*256+(u-1&255)],d=t[f+256&65535]-t[f-256&65535],p=8,_=8;for(let m=(c>>4)-1;m<=(c>>4)+1;m++)for(let g=(u>>4)-1;g<=(u>>4)+1;g++){let v=2*((m&15)*16+(g&15)),M=g+a[v]-u/16,y=m+a[v+1]-c/16,T=M*M+y*y;_=Math.min(_,Math.max(p,T)),p=Math.min(p,T)}e[4*f]=127.5+1230*h,e[4*f+1]=127.5+1230*d,e[4*f+2]=127.5+160*n[f],e[4*f+3]=330*(Math.sqrt(_)-Math.sqrt(p))}let l=new Nt(new Uint8Array(e.buffer),256,256);return l.wrapS=l.wrapT=Xt,l.magFilter=dt,l.minFilter=Lt,l.generateMipmaps=!0,l.needsUpdate=!0,l}var Wp=`
    gl_FragColor = vec4(radiance, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    // Interleaved gradient noise, at most half an output code value.
    float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    gl_FragColor.rgb += (grain - 0.5) / 255.0;
`,zy=`
  varying vec3 sight;
  void main() {
    sight = position;
    vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
    gl_Position = clip.xyww;
  }
`;function ky(i){function e(o,a,l){let c=[];for(let u=o;u<a;u+=l)c.push(u);c.push(a);for(let u=l;u<395;u*=1.205)c.unshift(c[0]-u),c.push(c[c.length-1]+u);return c}let t=e(68,163,i?.9:.51),n=e(-91,72,i?1.21:.73),s=new Ln(1,1,t.length-1,n.length-1),r=s.attributes.position;for(let o=0;o<n.length;o++)for(let a=0;a<t.length;a++)r.setXYZ(o*t.length+a,t[a],Oy,n[o]);return s.deleteAttribute("normal"),s.deleteAttribute("uv"),s}var Xp=`
 uniform vec3 sunlight;
 uniform float seconds;
 uniform float quality;
 uniform sampler2D field;
 uniform vec3 skyCycle; // UTC day fraction, cos and sin of local sidereal angle
 const float radius=${ca};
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
`,Vy=`
 ${Xp}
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
  const float lat=${la.latitude*ln};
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
  ${Wp}
 }
`,Gy=`
 ${Ur}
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
`,Hy=`
 ${Xp}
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
  ${Wp}
 }
`;function qp(i,e,t,n=new _t(0),s=null,r=new _t(new H(0,1,0)),o=new _t(new Ne)){let a=new _t(t?.78:1),l={seconds:n,quality:a,skyCycle:r,solarRGB:o,sunlight:new _t(e),field:new _t(By())},c=t?{LIGHTWEIGHT:1}:{},u=new yt(new Wn,new $t({uniforms:l,defines:c,vertexShader:zy,fragmentShader:Vy,side:en,depthWrite:!1})),f={...yc.clone(Oe.lights),...l,horizon:new _t(null),wetRocks:new _t(s),reflection:new _t(null),mirrorVP:new _t(new Qe)},h=new yt(ky(t),new $t({uniforms:f,lights:!0,defines:c,vertexShader:Gy,fragmentShader:Hy}));return h.receiveShadow=!0,u.name="Dawn sky",h.name="East Sea",u.frustumCulled=h.frustumCulled=!1,h.renderOrder=900,u.renderOrder=901,i.add(u,h),Object.assign((p,_,m=1)=>{n.value=p,a.value=t?Math.min(.78,m):m},{sky:u,sea:h})}var{smoothstep:ua}=bt;function Yp(i,e,t){let n=new H,s=new _t(0),r=new _t(new H),o={},a=new _t(new Ne),l=new Cs(12637430,8876908,.71),c=new Ps(16759404,3.15);c.target.position.set(18,0,-12),c.castShadow=!0,e.add(c,c.target,l);let u=i.shadowMap;u.enabled=!0,u.type=Fi,u.autoUpdate=!1;let f=c.shadow;f.mapSize.set(t?1536:3072,t?768:1536),f.bias=-57e-6,f.normalBias=.031,f.radius=1.25,Object.assign(f.camera,{left:-192,right:192,top:49,bottom:-29,near:15,far:850}),f.camera.updateProjectionMatrix(),e.fog=new yo(10982289,.00335);let h=-1/0;function d(p,_,m,g){n.copy(Lc(p,o)),s.value=_,r.value.set(p%Yn/Yn,Math.cos(o.sidereal),Math.sin(o.sidereal));let v=n.y,M=ua(v,-.18,.048),y=ua(v,.05,.315),T=ua(o.apparent,-ca,ca),w=ua(v,-.005,.068),x=1-ua(v,-.195,-.063),S=Math.max(0,o.apparent)*180/Math.PI,P=1/(Math.max(0,v)+.50572*(6.07995+S)**-1.6364),I=Math.exp(-.064*P),F=M*(1-w);a.value.setRGB(1,.966*Math.exp(-.037*P),.949*Math.exp(-.101*P)),c.color.copy(a.value),c.intensity=T*(.34+7.85*I),i.toneMappingExposure=1.19-.18*M-.29*y+.16*x-.046*T,l.color.setRGB(.31+.251*M-.045*F,.49+.195*M,.947+.045*F),l.groundColor.setRGB(.119+.145*M,.145+.052*M,.25-.077*M),l.intensity=.142+1.05*M+.48*y+.128*x,e.environmentIntensity=.42+.184*M+.097*y,e.fog.color.setRGB(.011+.358*M+.107*y,.022+.278*M+.314*y,.047+.276*M+.469*y),e.fog.density=.00432-89e-5*M-.00104*y+37e-5*F,c.position.copy(c.target.position).addScaledVector(n,460);let B=(t?1470:640)*(m<.72?3:m<.9?1.6:1);if(g||T>0&&Math.abs(p-h)>B){let O=Math.max(0,v)*185;f.camera.top=49+O,f.camera.bottom=-29-O,f.camera.updateProjectionMatrix(),i.shadowMap.needsUpdate=!0,h=p}}return{sun:n,clock:s,skyCycle:r,solarRGB:a,update:d,state:o}}function Zp(i,e,t,n,s){let r=new Bs(n?64:128,{type:i.extensions.has("EXT_color_buffer_float")?dn:Kt}),o=new ji(.1,10,r),a=new ii,l=t.clone();l.material=t.material.clone(),l.material.uniforms=t.material.uniforms,l.material.defines={...t.material.defines,PROBE:1},l.material.toneMapped=!1,a.add(l),s.material.uniforms.horizon.value=r.texture;let c=-1/0;return function(f,h=!1,d=1){let p=Math.abs(t.material.uniforms.sunlight.value.y)<.12;!h&&Math.abs(f-c)<(p?7500:26e3)*(n?1.8:1)/d||(c=f,o.update(i,a),e.environment=r.texture,i.shadowMap.needsUpdate=!0)}}function Jp(i,e,t,n,s){let r=new Vt,o=new ii,a=-2.7,l=new Qt(s?384:832,s?288:624,{minFilter:Lt,generateMipmaps:!0}),c=new $t({vertexShader:`varying float height;
 void main(){vec4 p=vec4(position,1.);
 #ifdef USE_INSTANCING
 p=instanceMatrix*p;
 #endif
 p=modelMatrix*p;height=p.y;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:"varying float height;void main(){if(height < -2.74)discard;gl_FragColor=vec4(0.,0.,0.,smoothstep(-2.74,-2.63,height));}"});e.traverse(v=>{if(v.isMesh&&(v.userData.reef||v.name.includes("Sea right hand"))){let M=v.isInstancedMesh?new Ht(v.geometry,c,v.count):new yt(v.geometry,c);v.isInstancedMesh&&(M.instanceMatrix=v.instanceMatrix),v.updateWorldMatrix(!0,!1),M.matrix.copy(v.matrixWorld),M.matrixAutoUpdate=!1,o.add(M)}});let u=n.material.uniforms;u.reflection.value=l.texture;let f=new H,h=new H,d=new Qe,p=new Ne,_=!0,m=-1/0,g=(v,M)=>{if(t.updateMatrixWorld(),!_&&d.equals(t.matrixWorld)&&r.fov===t.fov&&r.aspect===t.aspect)return;let y=M<.72?82:M<.89?48:s?30:0;if(!_&&v-m<y&&t.aspect===r.aspect&&Math.abs(r.fov-t.fov)<1)return;_=!1,m=v,d.copy(t.matrixWorld),r.zoom=.83,r.fov=t.fov,r.aspect=t.aspect,r.near=.08,r.far=550,r.updateProjectionMatrix(),f.copy(t.position),f.y=2*a-f.y,r.position.copy(f),t.getWorldDirection(h),h.y*=-1,r.lookAt(h.add(f)),r.updateMatrixWorld(),u.mirrorVP.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i.getClearColor(p);let T=i.getClearAlpha(),w=i.getRenderTarget(),x=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1,i.setRenderTarget(l),i.setClearColor(0,0),i.render(o,r),i.setRenderTarget(w),i.setClearColor(p,T),i.shadowMap.needsUpdate=x};return g.reset=()=>{_=!0},g}var{sin:mn,cos:kr,PI:ns,atan2:Kp}=Math,Pt=(i,e,t)=>bt.smoothstep(t,i,e),jp=bt.lerp,zi=i=>new Ne(i);function Wy(i){let e=i.geometry.attributes.position,t=1/0,n=-1/0,s=0;for(let r=0;r<e.count;r++)t=Math.min(t,e.getZ(r));for(let r=0;r<e.count;r++)e.getZ(r)<t+.77&&e.getY(r)>n&&(n=e.getY(r),s=r);return i.localToWorld(new H().fromBufferAttribute(e,s))}function Xy(i){let e=[],t=[],n=[],s=[],r=[],o=[],a=[],l=zi(16775401),c=zi(14870249),u=zi(10792891),f=zi(7898777),h=zi(2106162),d=zi(16758069),p=zi(14764324),_=zi(14257197),m=zi(1052179);function g(W,Q,K,re){let oe=new Yi;return oe.position.set(Q/1e3,K/1e3,re/1e3),W&&W.add(oe),a.push(oe),oe}let v=g(null,0,0,0),M=g(v,93,72,0),y=g(v,-98,8,0),T=g(null,0,-50,0),w=g(T,0,-91,0),x=[];function S(W,Q,K,re,oe,ce=oe,be=0,te=[W,Q,K]){e.push(W/1e3,Q/1e3,K/1e3),t.push(te[0]/1e3,te[1]/1e3,te[2]/1e3),n.push(re.r,re.g,re.b),r.push(a.indexOf(oe),a.indexOf(ce),0,0),o.push(1-be,be,0,0)}function P(W,Q,K,re=!1,oe=!1){let ce=e.length/3;for(let be=0;be<W;be++)for(let te=0;te<Q;te++){if(K(be,te),!be||!re&&!te)continue;let pe=ce+(be-1)*Q+te,we=ce+(be-1)*Q+(te+Q-1)%Q;oe?s.push(we,we+Q,pe,pe,we+Q,pe+Q):s.push(we,pe,we+Q,pe,pe+Q,we+Q)}}function I(W,Q,K=i?10:16,re=0){P(Q.length,K,(oe,ce)=>{let[be,te,pe,we,fe,ye]=Q[oe],Ae=2*ns*ce/K,Be=ye?fe.clone().lerp(ye,Pt(.12,.8,kr(Ae))):fe;S(be,te+pe*kr(Ae),re+we*mn(Ae),Be,W)},!0)}I(v,[[-167,8,1,2,l],[-140,6,19,31,l,u],[-104,3,32,47,c,u],[-62,0,51,58,c,f],[-12,-4,66,64,l,u],[28,-4,70,62,l,u],[65,2,63,55,l,c],[94,11,48,43,l],[109,20,32,29,l],[114,24,5,7,l]]);let F=[[3,66,40],[33,76,46],[62,86,39],[85,99,33]];P(F.length,12,(W,Q)=>{let[K,re,oe]=F[W],ce=Q*ns/6;S(re+oe*kr(ce),K,oe*mn(ce),l,v,M,Pt(18,81,K))},!0,!0),I(M,[[50,77,5,4,c],[57,79,24,23,c],[73,81,36,34,l],[94,84,41,39,l],[114,84,38,36,l],[132,82,30,28,l],[146,80,16,16,l],[149,81,4,4,l]]),I(M,[[130,80,13,14,_],[145,80,11,11,d],[169,79,8,7,d],[175,79,9,7,d],[176,79,9,7,h],[184,79,9,6,h],[185,78,9,6,p],[191,76,7,5,p],[195,71,1,1,_]],8);for(let W of[-1,1]){for(let[re,oe,ce]of[[34,7,p],[35,5.9,d],[36,4.1,m],[37.1,1,l]]){let be=oe===1?115:117,te=oe===1?94:92;I(M,[[be-oe,te,.3,.4,ce],[be,te,oe,2,ce],[be+oe,te,.3,.4,ce]],8,W*re)}let Q=W*23,K=[[-45,5,8],[-86,-9,4],[-93,-10,5.6],[-99,-8,4],[-143,0,3.6]];P(K.length,7,(re,oe)=>{let[ce,be,te]=K[re],pe=oe*2*ns/7;S(be+te*kr(pe),ce,Q+te*mn(pe),re?d:c,T)},!0),P(2,3,(re,oe)=>S(re?oe===1?34:25:0,re?-148:-141,Q+(oe-1)*(re?17:4),_,w));for(let re=-1;re<=1;re++){let oe=re?30:39;P(3,5,(ce,be)=>{let te=be*2*ns/5,pe=3.3-ce*1.2;S(-3+oe*ce*.5,-142-ce*3+pe*kr(te),Q+9*re*ce+pe*mn(te),d,w)},!0)}}let B=i?8:12;for(let W=0;W<B;W++)P(6,3,(Q,K)=>{let re=[0,.61,.65,.91,.94,1][Q],oe=(2*W+1)/B-1,ce=oe*(32+24*re)+(K-1)*(Q===5?49:70)/B;S(-95-re*(139-11*oe*oe),10+5*re-6*oe*oe-(K-1)**2,ce,Q===2||Q===3?h:l,y)},!1,!0);let O=[[31,65,-90,22,17,72,8,26,33,42],[82,54,-102,26,18,66,-9,49,49,65],[152,33,-119,30,14,25,-22,58,69,79],[225,49,-117,25,11,-33,-21,52,65,74],[294,81,-96,14,10,-82,-14,40,58,60],[360,78,-86,8,8,-118,-7,32,54,47],[425,56,-94,2,6,-151,1,23,42,36],[493,10,-110,-5,4,-185,9,14,33,24],[542,-42,-112,-11,2,-216,15,8,21,13],[575,-97,-100,-15,1,-242,19,4,2,3]];for(let W of[-1,1]){let re=function(ce,be,te,pe){let we=1;for(;O[we][0]<ce;)we++;let fe=O[we-1],ye=O[we],Ae=(ce-fe[0])/(ye[0]-fe[0]),[,Be,Fe,ke,Ve,Re,ot,it,ft,j]=fe.map((ge,Pe)=>jp(ge,ye[Pe],Ae)),xe=mn(ns*be)*Ve+te;S(jp(Be,Fe,be),ke+xe,W*ce,pe,Q,K,Pt(230,352,ce),[Re-ft*be,ot+j*be,W*(it+xe*.8-11*be*be)])},Q=g(v,28,22,W*38),K=g(Q,0,-8,W*256);x.push({arm:Q,wrist:K,side:W});let oe=i?16:24;for(let ce=0;ce<oe;ce++){let be=538/oe,te=32+be*(ce+.5),pe=18+112*Pt(230,570,te),we=Pt(350,478,te),fe=f.clone().lerp(h,we);P(5,3,(ye,Ae)=>{let Be=[0,.58,.83,.95,1][ye],Fe=[.67,.74,.65,.49,.16][ye],ke=bt.clamp(te-pe*(1-Be)+(Ae-1)*be*Fe,31,575),Ve=fe.clone().lerp(l,Pt(.8,1,Be)*(we<.8?1:.29));Ve.multiplyScalar(Ae===1?1.13:.91),re(ke,.29+.71*Be,(Ae===1?1.3:0)-1.7*(1-Be),Ve)},!1,W>0)}P(O.length,6,(ce,be)=>{let te=O[ce][0],pe=u.clone().lerp(h,Pt(346,528,te));re(te,[0,.1,.29,.44,.58,.68][be],be===0?-3:1.5,pe.multiplyScalar(be===5?.82:1))},!1,W<0)}let G=new ht;G.setIndex(s),G.setAttribute("color",new He(n,3)),G.setAttribute("skinIndex",new mi(r,4)),G.setAttribute("skinWeight",new He(o,4)),G.setAttribute("position",new He(t,3)),G.computeVertexNormals(),G.morphAttributes.position=[G.attributes.position],G.morphAttributes.normal=[G.attributes.normal],G.deleteAttribute("normal"),G.setAttribute("position",new He(e,3)),G.computeVertexNormals();let ne=new Ct({side:qt,vertexColors:!0,roughness:.84});ne.onBeforeCompile=W=>{W.fragmentShader=W.fragmentShader.replace("#include <opaque_fragment>",`
      #if NUM_DIR_LIGHTS > 0
        vec3 lightDir=directionalLights[0].direction;
        float back=smoothstep(.82,1.,-dot(geometryViewDir,lightDir));
        float rim=pow(1.-saturate(dot(normal,geometryViewDir)),3.);
        outgoingLight+=directionalLights[0].color*diffuseColor.rgb*back*(.018+.24*rim);
      #endif
      #include <opaque_fragment>`)};let se=new Ms(G,ne);return se.name="Black-tailed gull",se.add(v,T),se.bind(new Di(a)),se.boundingSphere=new Gt(new H,.72),{bird:se,body:v,legs:T,feet:w,head:M,tail:y,wings:x}}function Qp(i,e,t){let n=Wy(e),{bird:s,body:r,head:o,tail:a,legs:l,feet:c,wings:u}=Xy(t);i.add(s);let f=ns/2-.499,h=new H(0,1,0),d=new xi([[0,0,0],[1,.62,-.2],[3.7,1.5,-1],[6.1,2,-3.9],[6.8,1.87,-8],[5.9,.8,-13.4],[4.2,-.63,-17.8],[1.8,-1.62,-20.35],[-.6,-1.88,-19.35],[-1.36,-1.54,-15.8],[.2,-.58,-10.9],[3,.45,-5],[5.5,1.45,2.6],[6.4,1.5,8.9],[5,1,14.4],[2.1,1.02,16.45],[-.87,1.92,14.8],[-1.48,2.38,10.5],[-1.32,2.08,5.4],[-1,1.57,2.45],[-.56,.93,.65],[-.24,.42,.12],[0,0,0]].map(v=>new H(...v)));d.arcLengthDivisions=420;let p=new H,_=new H,m=new H;function g(v){let M=v%24-5.6,y=13.5-M,T=v*(2*ns/2400),w=Pt(-.38,.03,M)*Pt(-.73,-.05,y),x=Pt(0,.54,M)*Pt(0,.8,y),S=Pt(.16,.91,M)*Pt(.4,1.36,y),P=Pt(-.45,.05,y)*(1-Pt(.2,1.43,y)),I=Pt(-.56,-.19,M)*(1-Pt(-.19,.09,M))+.75*Pt(-.04,.1,-y)*(1-Pt(.1,.46,-y)),F=0,B=0,O=0;if(s.position.copy(n),M>0&&y>0){let re=(M-.48+Math.max(0,.96-M)**2/1.92-Math.max(0,1.5-y)**2/3)/12.27;d.getPointAt(re,m),s.position.add(m.applyAxisAngle(h,f)),d.getPointAt(Math.max(0,re-.014),p).sub(d.getPointAt(re,m)).negate(),d.getPointAt(Math.min(1,re+.014),_).sub(m),m.addVectors(p,_).normalize(),F=-Kp(m.z,m.x)*Pt(0,.38,M)*Pt(0,.5,y),B=.82*x*Kp(p.x*_.z-p.z*_.x,p.x*_.x+p.z*_.z),O=bt.clamp(m.y,-.28,.42)*x}let G=(re,oe)=>Pt(re-.3,re,M)*(1-Pt(oe,oe+.33,M)),ne=G(0,1.68)+.74*G(4.35,5.54)+.55*G(6.44,7.21)+.7*G(9.55,10.69)+G(12.14,13.32),se=2*ns*(3.12*Math.max(M,0)+.13*mn(Math.max(0,M)*2.7)),W=kr(se),Q=ne*w;s.position.y+=.148-.018*W*Q*x,s.rotation.set(B,f+F,O+.035*x,"YZX"),r.position.y=-.023*I+.002*mn(1261*T)*(1-x),r.rotation.z=.17*P-.085*I+.026*mn(se)*Q,o.position.set(.093+.029*x,.072-.044*x-.006*I,0);let K=Pt(.78,1.03,M+5.6)-Pt(2.2,2.51,M+5.6);o.rotation.set(-.48*B,(.13*mn(630*T)+.61*K)*(1-x),-.59*O-.17*P-.17*K+.055*mn(1108*T),"YXZ"),l.rotation.z=-1.31*S+.19*P*x,c.rotation.z=-1.47*S,a.scale.z=1+.32*x+.6*P+.26*Q,a.rotation.z=.055+.31*P+.041*mn(se)*Q,s.morphTargetInfluences[0]=1-w;for(let{arm:re,wrist:oe,side:ce}of u){let be=.106+.035*mn(802*T+ce)+.19*P+.71*ne*W+.63*(1-x);re.rotation.set(-ce*be*w,-ce*.1*Q*(1-W),0),oe.rotation.set(ce*w*(.21+.49*ne*mn(se+.48)),-ce*w*(.08+.28*ne*(1-mn(se))*.5),-.1*Q*mn(se))}}return g(0),g}var{sin:pt,cos:St,abs:ha,sqrt:$p,pow:em,PI:bi,exp:Uc}=Math,Si=2*bi,is=(i,e,t)=>i+(e-i)*t,Oc=(i,e)=>Math.sign(i)*em(ha(i),e),ss=(i,e,t)=>bt.smoothstep(i,e,t),gn=(i,e,t)=>new H(i,e,t),wi=0,rs=1,Nc=2,Vs=3,Vr=4,qy=5,tm=6,Nh=7,Fc=8;function Yy(){let i=new Ct({vertexColors:!0});return i.name="\uB3D9\uD574 \xB7 winter cloth",i.onBeforeCompile=e=>{e.vertexShader=`attribute vec4 yarn; varying vec4 weave;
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
    #include <opaque_fragment>`)},i}var Zy=Yy();function Gs(i,e,t=0,n=0,s=0){let r=new Yi;return r.name=e,r.position.set(t*.001,n*.001,s*.001),i&&i.add(r),r}function Jy(i,e){let t=[],n=[],s=[],r=[],o=[],a=[],l=[],c=[],u=new Map,f=m=>m.isColor?m:(u.has(m)||u.set(m,new Ne(m)),u.get(m));function h(m,g=0,v=0,M=0){let y=a.push(m)-1,T=gn(g,v,M);for(let x=m;x;x=x.parent)T.addScaledVector(x.position,-1e3);function w(x,S,P,I,F,B,O,G=0,ne=0){let se=f(I);l.push(y,0,0,0),c.push(1,0,0,0),t.push((x-T.x)*.001,(S-T.y)*.001,(P-T.z)*.001),n.push(se.r*F,se.g*F,se.b*F),s.push(G,ne,B,!e&&(O===rs||O>=tm)?wi:O)}return{grid:d,vertex:w,dye:f,...p(w)}}function d(m,g,v,M=!1){let y=M?g+1:g;for(let T=0;T<=m;T++){let w=t.length/3;for(let x=0;x<y;x++)if(v(T,x%g,x/g),T&&x<g){let S=w+x,P=w+(M?x+1:(x+1)%g);r.push(S-y,P-y,S,S,P-y,P)}M&&o.push(w,w+g)}}function p(m){function g(y,T,w,{power:x=1,r:S=.85,k:P=wi,wales:I=0,warp:F}={}){let B=e?y.length-1:Math.min(y.length-1,3);d(B,w,(O,G,ne)=>{let se=Math.round(O*(y.length-1)/B),[W,Q,K,re=0,oe=1,ce=0,be=T]=y[se],te=G*Si/w,pe=gn(ce+Q*Oc(pt(te),x),W,re+K*Oc(St(te),x)),we=oe;F&&(we*=F(pe,te,se)??1),m(pe.x,pe.y,pe.z,be,we,S,P,ne*I,(W-y[0][0])/6)},e&&!!I)}function v(y,T,w,x,S,P,I,F,B,O=.68,G=wi,ne){let se=[];for(let W=0;W<=B;W++){let Q=bi*(W/B-.5),K=Math.max(.004,St(Q));se.push([T+S*pt(Q),x*K,P*K,w,.91+.09*pt(Q),y])}g(se,I,F,{r:O,k:G,warp:ne})}function M(y,T,w,x=.65,S=wi,P=1,I){let F=y.map(ne=>gn(...ne)),B=I?.clone()||gn(1,0,0),O=gn(),G=gn();d(F.length-1,w,(ne,se,W)=>{let Q=F[ne],K=y[ne][3],re=Si*se/w;se||(G.subVectors(F[Math.min(ne+1,F.length-1)],F[Math.max(0,ne-1)]).normalize(),B.addScaledVector(G,-B.dot(G)),B.lengthSq()<.001&&B.set(0,1,0).addScaledVector(G,-G.y),B.normalize(),O.crossVectors(B,G));let oe=K*pt(re),ce=K*P*St(re);m(Q.x+B.x*oe+O.x*ce,Q.y+B.y*oe+O.y*ce,Q.z+B.z*oe+O.z*ce,y[ne][4]??T,(y[ne][5]??1)*(.92+.08*St(2*re)),x,S,W*24,ne/(F.length-1))},e&&S===Nh)}return{loft:g,sweep:M,oval:v}}function _(){let m=new ht;m.setAttribute("position",new He(t,3)),m.setAttribute("color",new He(n,3)),m.setAttribute("yarn",new He(s,4)),m.setAttribute("skinIndex",new si(l,4)),m.setAttribute("skinWeight",new si(c,4)),m.setIndex(r),m.computeVertexNormals();let g=m.attributes.normal,v=gn(),M=gn();for(let T=0;T<o.length;T+=2){let w=o[T],x=o[T+1];v.fromBufferAttribute(g,w).add(M.fromBufferAttribute(g,x)).normalize(),g.setXYZ(w,v.x,v.y,v.z),g.setXYZ(x,v.x,v.y,v.z)}let y=new Ms(m,Zy);y.name="winter suit",y.receiveShadow=!0,i.add(y),i.updateMatrixWorld(!0),y.bind(new Di(a),y.matrixWorld),y.boundingSphere=new Gt(gn(0,.76,0),1.11)}return{make:h,finish:_}}function nm(i=0,e=2){let t=i===1,n=e===2,s=e>0,r=(J,E,ae)=>n?J:s?E:ae,o=r(32,12,8),a=r(12,6,4),l=r(6,3,3),c=r(7,3,2),u=Gs(null,"body"),f=Gs(u,"head",0,910,0),h=[],d=[],p=[],_=[],m=Gs(u,"scarf",-103,846,161),{make:g,finish:v}=Jy(u,s),M=g(f,0,910,0),y=g(u),T=t?16771267:15024425,w=t?16773327:16759619,x=t?14790780:13661737,S=t?12000825:1530250,P=t?7543088:1126230,I=t?14235205:2520224,F=t?2060654:12070692,B=7420972,O=16168777,G=t?3284264:2957347,ne=t?5516336:4665387,se=2168090,W=16762001,Q=15887970,K=16774105,re=7493,oe=()=>(re=Math.imul(re,1664525)+1013904223>>>0)/4294967296;y.loft([[830,74,79,0,.44],[901,93,87,3,.64],[977,95,88,2,.8]],W,a,{k:Vr});let ce=[[898,2,2,43],[906,67,83,50],[924,118,137,39],[947,161,166,29],[976,195,188,22],[1005,211,198,16],[1048,218,202,9],[1095,219,204,4],[1143,215,200,1],[1194,199,184,0],[1245,144,141,0],[1275,2,2,0]],be=(J,E)=>10*Uc(-J*J/300-(E-1016)**2/163)+4*Uc(-((ha(J)-123)**2)/2300-(E-1008)**2/930);function te(J,E){let ae=1;for(;ae<ce.length-1&&ce[ae][0]<E;)ae++;let V=ce[ae-1],Z=ce[ae],k=(E-V[0])/(Z[0]-V[0]),ie=U=>is(V[U],Z[U],k);return ie(3)+ie(2)*$p(Math.max(0,1-(J/ie(1))**2))+be(J,E)}let pe=r(43,13,6),we=r(64,26,10),fe=M.dye(Q);M.grid(pe,we,(J,E)=>{let ae=Si*E/we,V=898+377*J/pe,Z=1;for(;ce[Z][0]<V;)Z++;let k=ce[Z-1],ie=ce[Z],U=(V-k[0])/(ie[0]-k[0]),N=q=>is(k[q],ie[q],U),A=pt(ae)*N(1),b=N(3)+St(ae)*N(2),C=ss(St(ae),0,.5),D=.72*Uc(-(((ha(A)-126)/44)**2)-((V-1009)/25)**2)+.48*Uc(-A*A/289-((V-1017)/13)**2),z=M.dye(W).clone().lerp(fe,D*C),X=.7+.3*ss(V,912,968)-.23*ss(V,1104,1186)-.09*(1-C);M.vertex(A,V,b+C*be(A,V),z,X,.84,Vr)});for(let J of[1,-1]){let E=J===1?"L":"R",ae=J*91,V=1055,Z=te(ae,V),k=Gs(f,"eye"+E,ae,V-910,Z),ie=g(k,ae,V,Z);_.push(k),s&&M.oval(J*214,1024,-3,29,42,29,15964539,a,c,.86,Vr),s&&M.oval(J*222,1024,17,16,24,10,12145479,a,c,.8,Vr);let U=t?30:28,N=t?37:34,A=r(28,12,7),b=n?[1,.87,.76,.66,.48,.04]:s?[1,.8,.56,.01]:[1,.01];ie.grid(b.length-1,A,(D,z)=>{let X=z*Si/A,q=b[D],Y=ae+U*q*St(X),$=V+N*q*pt(X),de=s&&(D===1||D===2)?ss(-pt(X),-.4,1):0,Te=ie.dye(se).clone().lerp(ie.dye(10836778),de);ie.vertex(Y,$,te(Y,$)+3+7*(1-q*q),Te,1,.26,wi)});let C=(D,z,X)=>ie.oval(D,z,te(D,z)+9,X,.97*X,.68*X,16777215,a,c,.16,qy);if(C(ae-8,V+12,7.8),s){n&&C(ae+11,V-12,3.25);let D=[],z=[];for(let X=0;X<=c;X++){let q=X/c,Y=bi*(.94-q*.9),$=ae+J*(U+1)*St(Y),de=V+N*pt(Y);D.push([$,de,te($,de)+4,1+3*pt(q*bi*.81)]);let Te=ae+J*(q-.5)*55,L=1113+8*pt(q*bi)-4*q;z.push([Te,L,te(Te,L)+3,1.1+4.6*pt(bi*q)**.6])}if(t&&D.push([ae+J*39,V+16,te(ae+J*39,V+16)+4,.6]),ie.sweep(D,se,l),M.sweep(z,G,l),n)for(let X=0;X<3;X++){let q=J*(119+10*X),Y=1007+2*pt(X*2);M.sweep([[q-2,Y-3,te(q-2,Y-3)+1,.55],[q+2,Y+3,te(q+2,Y+3)+1,1.3]],14641750,5,.8,Vr)}}}let ye=[];for(let J=0;J<=c;J++){let E=J/c,ae=(E-.5)*(t?53:60),V=970+11*(ae/29)**2+1.4*pt(E*Si);ye.push([ae,V,te(ae,V)+3,1.4+2.3*em(pt(bi*E),.42)])}M.sweep(ye,8600374,l),s&&!n&&M.oval(0,1016,215,11,8,9,16225650,a,c,.89,Vr),M.loft([[920,167,163,-15,.66],[956,209,195,-14,.92],[1027,232,219,-11],[1127,235,223,-8],[1201,213,210,-8],[1254,149,140,-6],[1288,2,2]],G,o,{r:.58,k:Nh,wales:124,warp:(J,E,ae)=>{J.y+=ss(St(E),-.12,.79)*[224,199,141,56,15,0,0][ae]}});function Ae(J,E,ae=.48,V){M.sweep(J,E,r(9,5,3),.58,Nh,ae,V)}let Be=t?[[-173,-192,1071,33],[-148,-165,1107,40],[-102,-124,1142,47],[-62,-74,1143,43],[-31,-24,1140,37],[17,21,1146,38],[52,83,1137,46],[94,139,1136,42],[140,179,1102,39],[173,195,1068,34]]:[[-164,-189,1086,39],[-129,-167,1117,44],[-82,-132,1143,51],[-33,-93,1139,48],[9,-49,1115,46],[50,8,1128,44],[85,61,1147,41],[120,146,1129,50],[166,191,1086,40]];for(let[J,E,ae,V]of Be){if(!s&&ha(E)<150)continue;let Z=[];for(let k=0;k<=c;k++){let ie=k/c,U=is(J,E,ie*ie),N=is(1222,ae,ie),A=te(U,N)+is(10,5,ie)+21*pt(bi*ie);Z.push([U,N,A,is(V,2,ie**3),G,.69+.32*pt(ie*bi)])}Ae(Z,G,.48,gn(1,0,-E/200)),n&&M.sweep(Z.slice(2,-1).map(([k,ie,U,N])=>[k-3,ie,U+N*.48,1.6]),ne,5)}for(let J of[1,-1]){if(Ae([[202*J,1162,72,42],[220*J,1115,65,37],[220*J,1055,69,23],[201*J,t?978:1015,78,1]],G,.71,gn(0,0,1)),n)for(let E=0;E<7;E++){let ae=(E+.24)*.213,V=pt(ae)*J,Z=-St(ae),k=t?953:917+oe()*40;Ae([[204*V,1175,209*Z-6,42],[226*V,1084,215*Z-8,38],[229*V,1001,214*Z-8,33],[214*V,k+20,192*Z-23,24],[193*V+11*J,k,177*Z-21,1]],E%3?G:3744554,.36,gn(-Z,0,V))}if(t){let E=n?3:1,ae=r(28,10,4);for(let Z=0;Z<E;Z++){let k=[];for(let ie=0;ie<=ae;ie++){let U=ie/ae,N=Z*Si/3+U*Si*2.4;k.push([J*(171+54*pt(U*2.11)+(n?17*pt(N):0)),1023-280*U,-132-43*U+(n?11*St(2*N):0),(n?28:43+3*pt(N*2))*(1-.29*U),Z===1?4334892:G,.72+.27*pt(U*2.7)])}Ae(k,G,.91)}let V=217*J;if(Ae([[V,759,-174,14],[V+3*J,718,-177,31],[V+13*J,680,-168,19],[V+6*J,660,-157,1]],G,.81),s)for(let Z of[1,-1])M.sweep([[V,742,-192,9],[V+Z*31,746,-193,24],[V+Z*41,750,-190,4]],I,l,.86,wi,.57,gn(0,1,0));M.oval(V,741,-202,14,15,11,O,a,c,.33,Vs)}}let Fe=r(144,24,10),ke=(J,E,ae)=>{let V=n?2.8*St(36*E)+1.1*St(72*E):0;return J.y+=25*St(E)+6*pt(E),J.x+=pt(E)*V,J.z+=St(E)*V,.95+.05*pt(9*E+ae*.2)};M.loft([[1167,247,237,-10,.64],[1214,258,246,-13,.9],[1261,252,245,-20],[1305,230,226,-33],[1344,187,186,-48],[1371,130,125,-66],[1387,66,71,-74,.81],[1391,6,6,-77,.65]],T,Fe,{k:rs,wales:144,warp:(J,E,ae)=>{let V=St(12*E+.38*ae)+.42*St(20*E);return J.x+=pt(E)*V*3,J.z+=St(E)*V*3,J.y+=23*St(E)*(1-ae/7),1+.065*V}}),M.loft([[1143,232,230,-7,.51],[1145,254,246,-8,.85],[1154,266,255,-9],[1174,269,258,-9],[1206,268,258,-11],[1218,265,254,-12],[1225,254,247,-12,.85],[1224,243,230,-11,.5]],T,Fe,{k:tm,wales:150,warp:ke}),s&&(M.oval(-146,1200,208,23,24,8,B,a,c,.54),M.oval(-146,1200,214,15,16,7,O,a,c,.36,Vs));let Ve=t?K:16737600;if(M.oval(0,1451,-81,75,74,75,Ve,r(36,12,7),r(20,7,4),1,Nc,(J,E,ae)=>{let V=gn(J.x,J.y-1451,J.z+81).normalize(),Z=3*St(11*E+ae*1.39)+2.4*pt(7*E-ae*.57);return J.addScaledVector(V,Z),.89+.033*Z}),n)for(let E=0;E<380;E++){let ae=2.39996*E,V=2*(E+.5)/380-1,Z=$p(1-V*V),k=St(ae)*Z,ie=pt(ae)*Z,U=75+oe()*9;M.sweep([[66*k,1451+66*V,-81+66*ie,4.7],[75*k+ie*2,1451+74*V,-81+75*ie-k*2,2.6],[U*k+ie*5,1451+U*V,-81+U*ie-k*5,.14]],E%6?Ve:T,3,1,Nc)}let Re=t?[[368,16,14],[369,198,156,0,.65],[377,218,171],[396,219,172],[430,215,168],[533,196,153],[596,182,145],[691,187,153],[747,198,158],[791,191,146],[832,133,112],[852,35,30]]:[[392,40,25],[395,173,132,0,.5],[408,191,148,0,.9],[420,192,150],[424,185,144,0,.66],[438,200,158],[471,205,162],[500,199,157],[510,189,150,0,.72],[525,201,160],[555,205,163],[586,201,160],[596,189,149,0,.7],[608,201,160],[645,207,166],[678,203,163],[688,192,153,0,.7],[701,204,162],[744,211,168],[771,202,158,0,.87],[805,189,146],[838,120,103],[848,24,22]],ot=.84,it=s?Re:(t?[2,6,8,10]:[2,10,18,21]).map(J=>Re[J]);if(y.loft(it,S,o,{power:ot,r:t?.94:.71,k:Fc,wales:172,warp:(J,E)=>(J.y+=3*St(3*E)+1.5*pt(E*5+J.y*.03),(.76+.24*ss(J.y,389,457)-.32*ss(J.y,725,832))*(1-.16*ss(-St(E),.3,.87)))}),s){let J=Re.slice(2,-2).map(([E,,ae])=>[0,E,ae+2,t?14:10]);if(y.sweep(J,t?P:1126219,l,.8,wi,.38),n)for(let E of[-1,1]){let ae=E*(t?9:6);for(let V=1;V<J.length;V++){let[,Z,k]=J[V-1],[,ie,U]=J[V],N=Math.round((ie-Z)/12),A=b=>[ae,is(Z,ie,b),is(k,U,b)+(t?4.5:3.5),1.15];for(let b=0;b<N;b++)y.sweep([A((b+.1)/N),A((b+.71)/N)],I,3,.93)}}t||y.sweep(J.map(([E,ae,V])=>[E,ae,V+4,2.5]),8166569,l,.6);for(let E of[1,-1]){let ae=E*119,V=t?137:147;y.sweep([[ae+E*25,463,V-23,4],[ae,507,V+2,11],[ae-E*24,549,V+7,5]],P,l,.81),n&&y.sweep([[ae+E*24,469,V-17,1.6],[ae,507,V+12,2.4],[ae-E*24,549,V+11,1.6]],I,l);let Z=t?B:3681323;y.sweep([[E*169,519,-73,14],[E*185,545,42,17],[E*161,611,113,20],[E*142,719,138,20],[E*144,788,116,21],[E*149,823,31,22],[E*139,821,-79,21],[E*113,757,-150,18]],Z,a,.66,wi,.43),y.oval(E*158,641,133,18,11,6,O,a,c,.39,Vs)}for(let E of t?[486,593,697]:[524,624,716]){let ae=t?E===486?161:E===593?147:155:165;t?(y.sweep([[-47,E,ae-2,6],[-12,E,ae+8,4],[29,E,ae+7,4],[42,E,ae,6]],B,l),y.sweep([[-31,E,ae+13,3],[-26,E,ae+15,9],[12,E,ae+15,6],[20,E,ae+15,2]],16041348,l,.45)):y.oval(0,E,ae+4,6,6,4,O,a,c,.42,Vs)}}let ft=t?1406324:12413235,j=t?1460306:7617069;if(y.loft([[435,11,9,-180,.5],[440,118,61,-180,.7],[463,153,76,-180],[518,161,86,-180],[639,160,85,-180],[710,151,80,-178],[748,126,61,-170],[762,68,38,-166],[765,7,7,-165]],ft,o,{power:.53,k:Fc,wales:154}),s){y.loft([[671,111,57,-193,.47],[678,141,77,-191],[708,151,81,-184],[742,138,71,-175],[759,102,56,-164],[767,15,15,-160]],j,o,{power:.56}),y.sweep([[-53,748,-189,9],[-49,784,-183,10],[-30,795,-178,10],[29,795,-178,10],[49,784,-183,10],[53,748,-189,9]],B,l);for(let J of[1,-1]){let E=J*105;y.sweep([[E,623,-252,11],[E,654,-261,13],[E,707,-258,13],[E,749,-219,13]],B,l,.72,wi,.49),y.oval(E,647,-265,14,12,5,O,a,c,.38,Vs),y.sweep([[J*138,499,-233,3],[J*143,543,-236,4],[J*142,640,-235,4],[J*131,669,-238,4]],x,l)}y.loft([[441,84,43,-177,.6],[449,138,73,-181],[482,158,85,-181],[491,157,85,-181,.86]],j,o,{power:.55})}let xe=582;if(s&&y.oval(0,xe,-264,83,83,8,16306571,o,c,.89),y.oval(0,xe,-269,75,75,7,1586259,o,c,.95),y.oval(0,xe+10,-275,34,34,5,16746291,a,c,.84),s){for(let J=0;J<7;J++){let E=bi*(.08+.84*J/6),ae=St(E),V=pt(E);y.sweep([[42*ae,xe+10+42*V,-277,2.7],[54*ae,xe+10+54*V,-277,1.7]],O,l)}for(let J=0;J<4;J++){let E=[];for(let ae=0;ae<=a;ae++){let V=(ae/a*2-1)*(65-J*J*2.25);E.push([V,xe-6-14*J+3*pt(.115*V+J),-282,4.9])}y.sweep(E,J===0?K:J===2?6410700:2724511,l)}if(n)for(let J=0;J<42;J++){let E=ae=>[79*pt(ae),xe+79*St(ae),-268,1.35];y.sweep([E(J*Si/42),E((J+.55)*Si/42)],B,5)}}if(n){y.sweep([[-111,648,-266,2],[-118,625,-273,3],[-111,602,-278,3],[-104,625,-273,3],[-111,648,-266,2]],O,l);for(let E of[1,-1])y.sweep([[-111,606,-278,4],[-111+15*E,619,-277,4],[-111+22*E,608,-278,4],[-111+16*E,596,-278,4],[-111,606,-278,4]],t?O:2606772,l);y.oval(-111,588,-277,9,11,9,O,a,c,.36,Vs);for(let E=0;E<19;E++){let ae=oe()-.5;y.sweep([[-111+9*ae,581,-276,2.8],[-111+16*ae,566,-276,3],[-111+31*ae,513+oe()*8,-274+oe()*6,2]],E%4?13773109:O,5,.8)}}let ge=new At;if(ge.name="waist",ge.position.set(.111,.648,-.275),u.add(ge),!s)y.loft([[776,146,138],[804,209,192],[884,209,194],[919,124,113]],w,o);else for(let J of[0,1]){let E=J?831:776;y.loft([[E,140,135,0,.53],[E+7,192,175,0,.88],[E+24,207,190],[E+55,208,193],[E+77,190,174],[E+84,159,133,0,.64],[E+77,108,99,0,.5]],w,o,{k:rs,wales:104,warp:(ae,V)=>{ae.y+=(J?1:-1)*(14*pt(V)+7*pt(2*V))+(J?13:10)*(1-St(V))}})}let Pe=g(m,-103,846,161),Ce=[[598,35,11,179,.78,-94],[605,39,13,179,1,-94],[627,40,13,185,1,-92],[643,41,13,184,1,-93],[685,42,14,178,1,-97],[753,41,14,177,.95,-103],[810,43,17,175,.79,-101],[842,38,14,157,.55,-103]];if(Pe.loft(Ce,w,a,{k:rs,power:.49,wales:20,warp:J=>{J.y+=.15*(J.x+100)}}),s){for(let J of[619,633])Pe.sweep([[-131,J-6,187,2.8],[-102,J,199,3],[-75,J+4,198,3],[-54,J+6,189,2.8]],x,l);if(n)for(let J=0;J<10;J++){let E=-127+J*7.3,ae=599+(E+100)*.15;Pe.sweep([[E,ae+5,179,3.5],[E,ae-11,180,3],[E+oe()*6,ae-24-oe()*6,182,2.2]],w,5,.91,Nc)}}for(let J of[1,-1]){let E=J===1?"L":"R",ae=Gs(u,"arm"+E,192*J,785,0),V=Gs(u,"leg"+E,101*J,445,0);h.push(ae),d.push(V);let Z=Gs(u,"boot"+E,101*J);p.push(Z);let k=g(ae),ie=g(V),U=g(Z,0,-445),N=[[-283,41,43,36,.6,68*J],[-264,64,66,32,1,68*J],[-205,70,72,16,1,63*J],[-173,65,66,11,.8,60*J],[-151,76,76,7,1,58*J],[-104,79,80,0,1,49*J],[-76,75,76,0,.84,43*J],[-55,84,83,0,1,38*J],[-8,87,86,0,1,22*J],[23,77,78,0,.92,12*J],[46,50,59,0,.76,1*J],[55,6,6,0,.56]];k.loft(s?N:[1,4,8,10].map(C=>N[C]),S,r(22,9,6),{r:t?.95:.74,k:Fc,wales:68}),k.loft([[-310,48,48,45,.6,69*J],[-301,58,57,42,1,69*J],[-265,61,61,32,1,67*J],[-261,48,46,32,.6,67*J]],P,a,{k:rs,wales:32}),k.loft([[-422,8,6,66,.8,71*J],[-411,35,37,64,.95,71*J],[-383,50,59,64,1,72*J],[-345,53,62,57,1,71*J],[-304,44,46,44,.8,70*J],[-293,15,18,41,.55,68*J]],F,a,{k:rs,wales:32}),s&&k.sweep([[66*J,-320,76,9],[46*J,-337,99,24],[40*J,-362,117,22],[42*J,-381,124,4]],F,a,.94,Nc),s&&(k.loft([[-321,46,51,49,.7,70*J],[-318,49,54,48,1,70*J],[-310,48,53,46,1,70*J]],w,a,{k:rs,wales:36}),k.oval(128*J,-376,47,5,17,17,w,a,c)),ie.loft([[-289,61,65,-3,.55],[-233,71,73,-5,.83],[-198,71,74,-4,1],[-166,75,76,1],[-114,76,79,6],[-81,78,82,2,.88],[-17,87,92,0,.65],[38,37,46,0,.52]],t?4664642:2308185,r(16,8,6),{k:Fc,wales:68});let A=J*8,b=3155243;if(!s){U.loft([[-445,75,106,37,.6,A],[-410,89,130,37,1,A],[-357,83,112,26,1,A,B],[-238,78,82,-4,.8,0,B]],b,6,{power:.7});continue}if(U.loft([[-445,.3,.4,37,.46,A],[-445,67,106,37,.46,A],[-441,87,129,37,.77,A],[-420,89,130,37,1,A],[-416,89,130,37,.77,A],[-412,89,130,37,1,A,13075795],[-408,80,122,37,.61,A]],b,a,{power:.73}),n){let C=(D,z,X)=>[A+89*Oc(pt(D),.73),z,37+130*Oc(St(D),.73),X];for(let D=0;D<32;D++){let z=Si*D/32;ha(St(z)+.17)>.18&&U.sweep([C(z,-440,3),C(z,-433,5),C(z,-424,4)],b,4,.76,wi,1.65,gn(pt(z),0,St(z))),U.sweep([C(z,-413,1.35),C(z+.115,-413,1.35)],16765850,4,.85)}}if(U.loft([[-413,83,123,37,.71,A],[-393,87,128,37,1,A],[-365,84,122,33,1,A],[-345,82,105,20,1,A],[-324,79,84,0],[-265,79,84,-4,.9],[-253,74,79,-4,.53]],t?B:9851433,a,{power:.83,r:.58}),U.loft([[-275,77,83,-5,.71],[-267,85,89,-4],[-238,84,89,-5],[-230,73,78,-5,.71],[-233,60,63,-5,.32],[-243,1,1,-5,.17]],t?K:13871739,a,{k:rs,wales:42}),s){for(let C=0;C<3;C++){let D=-282-C*23,z=[80,85,109][C];if(U.sweep([[-44,D,z-10,3],[3,D-6,z+7,4],[47,D+1,z-7,3]],x,l),n)for(let X of[1,-1])U.oval(46*X,D,z-10,6,6,4,O,8,4,.41,Vs)}U.sweep([[-18,-295,-86,5],[-15,-248,-98,6],[0,-228,-95,6],[15,-248,-98,6],[18,-295,-86,5]],B,l)}}return v(),{body:u,head:f,arms:h,legs:d,boots:p,eyes:_,scarf:m,waist:ge}}var im="/v1/coast",sm="/v2/coast";var Gr=i=>Number.isInteger(i)&&i>=0&&i<=1352,rm=i=>Number.isInteger(i)&&i>=1e4&&i<=99999,om=["\uC548\uB155\uD558\uC138\uC694!","\uC0C8\uD574 \uBCF5 \uB9CE\uC774 \uBC1B\uC73C\uC138\uC694!","\uACE0\uB9C8\uC6CC\uC694! \uC0C8\uD574 \uBCF5 \uB9CE\uC774 \uBC1B\uC73C\uC138\uC694!"],Jn=i=>Math.atan2(Math.sin(i),Math.cos(i)),Hr=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z);function Fh(i=new Set){let e=crypto.getRandomValues(new Uint32Array(1))[0]%9e4;for(let t=0;t<9e4;t++){let n=1e4+(e+t)%9e4;if(!i.has(n))return n}throw Error("No free number")}var Ky=["\uC8FC\uD64D","\uB2E4\uD64D","\uCABD\uBE5B","\uCCAD\uB85D","\uC5F0\uBD84\uD64D","\uC625\uC0C9","\uC790\uC8FC","\uBBF8\uC0C9"],Oh=["#b40f29","#dc3928","#183971","#00625c","#e38095","#57aaa0","#732054","#ebcf98"],Bh=["#ffcf69","#fff7d7","#fa9286","#9ce7d0","#ee4c32","#58b5f5","#872047","#302355"],zh="\u798F \uC5FD\uC804 \uD559 \uAC70\uBD81\uC774 \uBAA8\uB780 \uB9E4\uD654 \uC5F0\uAF43 \uB098\uBE44 \uAE4C\uCE58 \uC18C\uB098\uBB34 \uD574 \uB2EC \uAD6C\uB984 \uC0B0 \uBB3C\uACB0 \uC11D\uB958 \uC5EC\uC758\uC8FC \uB178\uB9AC\uAC1C \uC625 \uAE08\uC885 \uC591".split(" "),nS="\uB5A1\uAD6D \uC57D\uACFC \uD55C\uACFC \uADE4 \uACF6\uAC10 \uCC3B\uC794 \uB2EC\uD56D\uC544\uB9AC \uC5F0 \uC737\uB180\uC774 \uD33D\uC774 \uC81C\uAE30 \uBCF5\uC870\uB9AC \uC7A5\uB3C5\uB300 \uB9E4\uD654\uBCD1 \uC5F0\uB4F1 \uBCF5\uC8FC\uBA38\uB2C8 \uC5FD\uC804\uD568 \uC5FD\uC804".split(" "),jy=()=>({silk:0,sky:0,lights:0,marks:[],paths:[],items:[]}),am=()=>({...jy(),lights:6,marks:[[0,128,95,0,7,0],[12,91,84,0,4,0],[12,165,85,0,4,0],[5,104,116,1,2,0],[5,152,116,1,2,0],[20,0,95,0,8,0]],items:[[13,31,89,0,4,1],[5,214,151,0,4,0],[1,203,184,0,3,0],[17,55,185,0,3,0]]}),iS=[{name:"\uC124\uC911\uB9E4",id:5,silk:0,sky:1,lights:6,marks:am().marks,items:am().items},{name:"\uCCAD\uC6B4\uD559",id:2,silk:2,sky:0,lights:4,marks:[[2,128,98,1,7,0],[12,93,103,0,3,0],[12,164,80,0,4,0],[10,151,121,0,2,0],[14,126,62,3,4,0],[20,0,95,0,7,0]],items:[[6,39,113,0,4,1],[5,199,158,0,3,0],[2,54,185,0,3,0],[14,219,91,0,3,0]]},{name:"\uC0C8\uBCBD\uBE5B",id:10,silk:3,sky:2,lights:5,marks:[[10,128,112,0,6,0],[13,128,79,1,6,0],[12,91,89,3,4,0],[12,165,105,0,4,0],[20,0,95,0,7,0]],items:[[14,36,110,0,4,0],[7,215,99,0,4,2],[3,57,173,0,4,0],[1,199,170,0,3,0]]}],Qy="M-18 -21C-31 -46 -57 -21 -45 -2C-39 8 -23 3 -27 -10C-29 -17 -39 -15 -36 -8M18 -21C31 -46 57 -21 45 -2C39 8 23 3 27 -10C29 -17 39 -15 36 -8M-19 -7Q-20 11 -13 21Q0 40 13 21Q20 11 19 -7M-18 0Q-39 1 -38 15Q-25 17 -17 10M18 0Q39 1 38 15Q25 17 17 10M-16 -7C-28 -8 -26 -23 -17 -23C-17 -32 -5 -36 0 -30C6 -36 17 -32 17 -23C26 -23 28 -8 16 -7Q8 0 0 -6Q-8 0 -16 -7ZM-13 4L-9 6M13 4L9 6M-4 17L0 20L4 17M0 20V24",fa=Math.PI*2;function $y(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function Wr(i,e,t,n,s){i.beginPath(),i.arc(e,t,n,0,fa),s?(i.fillStyle=s,i.fill()):i.stroke()}var lm=["M-31 -35L-22 -26M-41 -18H-17Q-21 -6 -43 13M-30 -2V37M-29 -4L-17 9M-9 -34H39M-4 -23H33V-9H-4ZM-8 2H38V34H-8ZM15 3V34M-6 18H37","M-13 -13H13V13H-13ZM0 -42A42 42 0 1 0 .01 -42M0 -34A34 34 0 1 0 .01 -34","M-40 6Q-17 12 0 -11Q27 -38 41 -22L26 -21Q9 -28 13 -3Q8 29 -40 6ZM-4 -3Q-16 -39 -43 -36Q-18 -21 -23 6M-4 -1Q10 -40 22 -40M-13 16L-26 38M-4 15L-17 40","M-31 8Q-28 -32 3 -24Q22 -22 27 6Q-9 23 -31 8ZM-2 -23V13M-28 -3H24M25 0Q42 -19 43 -4Q43 6 27 8M-18 12L-27 24M15 11L24 25",null,null,"M0 20Q-24 0 0 -36Q24 0 0 20ZM0 20Q-28 18 -32 -19Q-14 -15 -10 0M0 20Q28 18 32 -19Q14 -15 10 0M-40 3Q-30 39 0 26Q30 39 40 3","M0 21V-17L-9 -30M0 -17L9 -30M0 0C-58 -79 -56 10 -14 5C-46 36 -12 50 0 9C12 50 46 36 14 5C56 10 58 -79 0 0Z","M-40 37L-16 5Q-4 -37 23 -27L40 -20L23 -17Q27 11 -9 11ZM-19 20L-3 18M-13 -4Q17 -24 0 3","M0 -43L-26 -10H-14L-35 10H-18L-40 28H40L18 10H35L14 -10H26ZM0 28V42",null,"M13 -38A40 40 0 1 0 38 15A32 32 0 0 1 13 -38Z","M-43 14H12Q39 14 39 -3C39 -20 16 -21 16 -6C16 4 29 4 28 -5M17 -15C4 -43 -24 -18 -10 -9Q1 -4 1 -15M-39 4H4M-40 -5Q-32 -23 -21 -12","M-44 23L-12 -29L20 23ZM7 0L21 -19L44 23H20M-25 -7L-12 -1L-1 -8","M-45 4Q-31 -8 -20 4T5 4T30 4L43 0M-41 17Q-29 5 -17 17T7 17T32 17M-35 -8Q-21 -21 -9 -8T16 -8T40 -8","M-9 -20Q-44 -10 -26 20Q0 43 26 20Q44 -10 9 -20L15 -35L0 -29L-15 -35ZM-11 2H-8M8 2H11M-2 16H2","M33 9C32 43 -34 43 -34 8L-28 -21L-18 -8Q0 -24 -5 -40Q30 -21 33 9ZM16 9A16 16 0 1 0 16 10","M0 -42L19 -21L0 0L-19 -21ZM0 0L0 40M-7 6L-14 39M7 6L14 39","M36 0A36 36 0 1 0 36 .01M12 0A12 12 0 1 0 12 .01","M-34 17Q-20 10 -22 -10Q0 -49 22 -10Q20 10 34 17ZM0 -28V-38M-9 24Q0 38 9 24"];function kh(i,e,t){if(i.save(),i.lineJoin=i.lineCap="round",i.strokeStyle=t,i.lineWidth=e===0?6:4,e===0){i.lineWidth=2.3,Wr(i,0,0,53),Wr(i,0,0,65),i.lineWidth=1.4,Wr(i,0,0,50);for(let n=0;n<32;n++)i.rotate(fa/32),i.stroke(new Path2D("M-6 -54Q-6 -60 0 -63Q6 -60 6 -54M-3 -54Q-3 -58 0 -60Q3 -58 3 -54")),Wr(i,0,-56,1.35,t);i.scale(.8,.86),i.lineWidth=7.65,i.lineJoin="miter",i.lineCap="square"}if(e===20)i.scale(1.15,1.15),i.lineWidth=3.4,i.stroke(new Path2D(Qy));else if(lm[e])i.stroke(new Path2D(lm[e]));else if(e===10){Wr(i,0,0,22,t),i.fillStyle=t;for(let n=0;n<12;n++)i.rotate(fa/12),i.fillRect(-2,28,4,11)}else{let n=e===4?9:5;for(let s=0;s<n;s++)i.rotate(fa/n),i.beginPath(),i.ellipse(0,24,e===4?10:14,17,0,0,fa),i.stroke(),i.fillStyle=t,i.fillRect(-1,14,2,14);Wr(i,0,0,7,t)}i.restore()}function e_(i,e){let t=i.getContext("2d"),n=$y(207),s="#ffd87e";t.setTransform(2,0,0,2,320,326),t.clearRect(-160,-163,320,320);function r(c,u,f,h,d){let p=t.createRadialGradient(c,u,0,c,u,f);return p.addColorStop(0,h),p.addColorStop(1,d),p}function o(c,u,f,h){t.beginPath(),t.arc(c,u,f,0,2*Math.PI),t.fillStyle=h,t.fill()}function a(c,u,f){t.lineCap="round",t.lineWidth=f,t.strokeStyle=u,t.stroke(c)}t.save(),t.scale(1,.13),o(0,916,132,r(0,916,132,"#000e","#0000")),t.restore();let l=new Path2D("M-64 -85Q-92 -121 -81 -133Q-63 -124 -48 -138Q-31 -123 -15 -143Q0 -128 19 -142Q39 -124 58 -136Q70 -128 85 -134Q96 -125 65 -85C113 -45 146 43 91 99Q71 126 0 121Q-85 127 -105 78Q-139 0 -64 -85Z");t.save(),t.clip(l),t.fillStyle=Oh[e.silk],t.fillRect(-160,-160,320,320),t.fillStyle=r(-37,-32,164,"#fff5dd49","#1b000ac9"),t.fillRect(-160,-160,320,320);for(let c=-7;c<=7;c++){let u=c*10,f=t.createLinearGradient(u,-112,u+12,-110);f.addColorStop(0,"#25031399"),f.addColorStop(.55,"#ffeacf47"),f.addColorStop(1,"#45091677"),t.fillStyle=f,t.beginPath(),t.moveTo(u*1.3,-148),t.quadraticCurveTo(u*.7,-88,u*1.8,12-60*n()),t.quadraticCurveTo(u+9,-95,u*1.3+18,-148),t.fill()}for(let c=-165;c<165;c+=1.5)t.fillStyle=c%3?"#fff4d31c":"#29041916",t.fillRect(-150,c,300,.6);for(let[c,u,f,h,d,p]of e.marks){if(Math.abs(u-128)>54)continue;t.save(),t.translate((u-128)*2.12,19-(f-95)*1.6),t.rotate(p*Math.PI/8);let _=2**((d-4)/4)*.85;t.scale(_,_),t.shadowColor="#320512",t.shadowOffsetY=3,t.shadowBlur=4,kh(t,c,Bh[h]),t.restore()}t.restore(),a(l,"#ffc68197",1.3);for(let c of[-1,1]){t.save(),t.scale(c,1);let u=new Path2D("M0 -78Q62 -74 93 -95C142 -128 160 -39 104 -71Q69 -96 0 -78");a(u,"#4b140c",8),a(u,"#bc711c",6),a(u,s,3),t.setLineDash([1,3]),a(u,"#fff9ce",3),t.restore()}o(0,-77,15,"#732e12"),o(0,-78,14,s),o(0,-78,11,r(-4,-84,18,"#fffde8","#075147"))}var t_=["\uAE08\uC0C9","\uBBF8\uC0C9","\uC0B0\uD638\uC0C9","\uBBFC\uD2B8","\uB2E4\uD64D","\uD558\uB298\uC0C9","\uC790\uC8FC","\uB0A8\uC0C9"];function Bc(i){return!Number.isInteger(i)||i<1||i>1352?null:i>=1345?{silk:i-1345,mark:21,tint:0}:{silk:Math.floor((i-1)/168),mark:Math.floor((i-1)/8)%21,tint:(i-1)%8}}function cm(i){if(typeof i!="string"||i.length!==8||!/^#h1\.[0-7](?:[0-9a-k][0-7]|l0)z$/.test(i))return 0;let e=Number(i[4]);return i[5]==="l"?1345+e:1+(e*21+parseInt(i[5],36))*8+Number(i[6])}function um(i,e){let{silk:t,mark:n,tint:s}=Bc(e);return i.width=i.height=640,e_(i,{silk:t,marks:n===21?[]:[[n,128,95,s,7,0]]}),Ky[t]+" \uBE44\uB2E8 \xB7 "+(n===21?"\uC790\uC218 \uC5C6\uC74C":zh[n]+" \uC790\uC218 \uD558\uB098 \xB7 "+t_[s]+" \uC2E4")}var{sin:os,cos:as,PI:n_,floor:Vh}=Math,hm=2*n_,i_=Oh.map(i=>new Ne(i)),s_=Bh.map(i=>new Ne(i)),Ti=new Ne(16761422),fm=new Ne(3129260),r_=new Ne(14492731),o_=new Ne,zc=new WeakMap;function a_(){if(typeof document>"u"||typeof Path2D>"u")return null;let i=document.createElement("canvas"),e=128;i.width=7*e,i.height=3*e;let t=i.getContext("2d");if(!t)return null;for(let s=0;s<zh.length;s++){let r=e/(s===0?164:s===20?144:116);t.setTransform(r,0,0,r,(s%7+.5)*e,(Vh(s/7)+.5)*e),kh(t,s,"#fff")}let n=new ri(i);return n.flipY=!1,n}function l_(){let i=new Ct({vertexColors:!0});return i.name="PouchSatin",i.onBeforeCompile=e=>{e.vertexShader=`attribute vec4 floss; flat varying vec4 embroidery;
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
    #include <opaque_fragment>`)},i}function c_(i){let e=[],t=[],n=[],s=[],r=i===2;function o(h,d,p,_,m,g){e.push((22-h)*.001,(d-178)*.001,(-46-p)*.001),t.push(_.r*m,_.g*m,_.b*m,g),n.push(h/92,(45-d)/92)}function a(h,d,p){for(let _=0;_<h;_++){let m=e.length/3;for(let g=0;g<d;g++)if(p(_,hm*g/d),_){let v=m+g,M=m+(g+1)%d;s.push(v-d,M-d,v,v,M-d,M)}}}let l=[[0,.1,.1,.47,0],[1,25,13,.65,1],[5,39,20,.85,1.2],[10,47,24,.95,1],[12,49,25,1,.9,Ti],[14,50,25,1,.8],[24,55,29,1,.45],[39,56,30,1,.25],[55,54,29,1,.55],[68,49,27,1,1.3],[78,42,24,.97,2.4],[87,32,19,.88,3.1],[93,24,14,.59,1],[94,26,17,.89,0,Ti],[98,26,17,1,0,Ti],[100,24,14,.6,1],[110,30,18,.91,3],[120,36,21,1,4.1],[124,38,22,1,4.5,Ti],[125,35,19,.9,4.4,Ti],[118,31,16,.47,3],[101,18,9,.2,1],[99,.1,.1,.16,0]],c=r?l:(i?[0,2,6,8,10,12,13,14,15,18,22]:[0,2,7,10,13,18,22]).map(h=>l[h]);a(c.length,r?56:i?12:8,(h,d)=>{let[p,_,m,g,v,M]=c[h],y=as(d),T=14*d+.83*os(4*d+.55)+.55*os(7*d+p*.024)+.018*(p-92)*os(5*d),w=r?as(T)-.25*as(2*T):0,x=v*w,S=r?Math.max(0,(p-100)/25)*(3.7*os(5*d+.4)+1.6*as(3*d)+w):0;o((_+x)*os(d),p+S,(m+x)*y,M||o_,g*(1+.067*x),M?.48:y>0?0:-1)});function u(h,d=Ti,p=.44,_=5){let m=h.map(([y,T,w])=>new H(y,T,w)),g=new H(1,0,0),v=new H,M=new H;a(h.length,_,(y,T)=>{T||(M.subVectors(m[Math.min(y+1,h.length-1)],m[Math.max(0,y-1)]).normalize(),g.addScaledVector(M,-g.dot(M)),g.lengthSq()<.001&&g.set(0,1,0).addScaledVector(M,-M.y),g.normalize(),v.crossVectors(g,M));let w=m[y],x=h[y][3],S=x*os(T),P=x*as(T);o(w.x+S*g.x+P*v.x,w.y+S*g.y+P*v.y,w.z+S*g.z+P*v.z,d,.92+.08*as(2*T),p)})}for(let h of[-1,1])u([[28,178,-56,3],[22,170,-42,3],[10+h*15,143,-26,2.3],[h*24,97,0,2.7]],Ti,.4,r?5:3);if(r){for(let p of[-1,1])u([[0,95,18,3],[p*23,97,16,2.5],[p*42,106,11,2.7],[p*52,105,10,2.6],[p*56,98,11,2.5],[p*51,92,13,2.6],[p*43,92,14,2.5],[p*25,99,16,2.4],[0,96,20,3]]);u([[0,87,20,1],[0,90,20,7],[0,96,20,9],[0,102,20,7],[0,105,20,1]],Ti,.55,10),u([[0,89,24,1],[0,92,24,5],[0,96,24,6.7],[0,100,24,5],[0,103,24,1]],fm,.09,10),u([[-43,94,13,2.5],[-53,87,12,2.1],[-60,69,10,2],[-62,54,9,2.3]]),u([[-62,43,9,2],[-62,50,9,6],[-62,57,9,1]],fm,.1,8),u([[-62,38,9,5],[-62,43,9,5.7],[-62,46,9,3]],Ti,.48,8);let h=20270101,d=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;for(let p=0;p<14;p++){let _=hm*p/14,m=as(_),g=os(_);u([[-62+3*m,39,9+3*g,1.7],[-62+5*m,25,9+5*g,1.95],[-65+8*m,1+6*d(),11+6*g,1.2]],p%4?r_:Ti,.09,3)}}let f=new ht;return f.setAttribute("position",new He(e,3)),f.setAttribute("color",new He(t,4)),f.setAttribute("uv",new He(n,2)),f.setAttribute("floss",new Ui(new Float32Array(96),4).setUsage(ai)),f.setIndex(s),f.computeVertexNormals(),f.computeBoundingSphere(),f}function u_(i){let e=new Set,t=[],n=l_(),s=i.onBeforeRender,r=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),o=new Qe,a=new Hn,l=new Gt(new H,.114),c=0;function u(h){let d=new Ht(c_(h),n,24);return d.name="\uBCF5\uC8FC\uBA38\uB2C8 \xB7 "+h,d.receiveShadow=!0,d.frustumCulled=!1,d.instanceMatrix.setUsage(ai),d.instanceColor=new Ui(new Float32Array(72),3).setUsage(ai),d.count=0,i.add(d),d}function f(h,d,p,_){var M;s.call(this,h,d,p,_);let m=h.domElement.height,g=.065*m*p.projectionMatrix.elements[5],v=p.position;a.setFromProjectionMatrix(o.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse));for(let y of t)y&&(y.count=0);for(let y of e){let{root:T,waist:w,own:x,nav:S}=y;if(!T.visible||!T.layers.test(p.layers)){y.lod=-1;continue}if(l.center.set(.03,-.088,-.033).applyMatrix4(w.matrixWorld),!a.intersectsSphere(l)){y.lod=-1;continue}let P=-l.center.applyMatrix4(p.matrixWorldInverse).z;if(P<.5){y.lod=-1;continue}let I=g/P,F=(ne,se)=>I>=ne*(y.lod>=se?.85:1);if(y.lod=x||y.level===2&&F(32,2)?2:F(10,1)?1:F(4,0)?0:-1,y.lod<0||!x&&S&&y.level&&(y.time>=y.check&&(y.clear=S.sight(v.x,v.z,T.position.x-v.x,T.position.z-v.z)===1,y.check=y.time+.22),!y.clear))continue;let B=t[M=y.lod]??(t[M]=u(y.lod));if(B.count>=24)continue;let O=B.count++,G=y.thread;B.setMatrixAt(O,w.matrixWorld),B.setColorAt(O,y.silk),B.geometry.attributes.floss.setXYZW(O,G.r,G.g,G.b,y.lod?y.mark:21)}for(let y of t)y&&(y.visible=y.count>0,y.visible&&(y.instanceMatrix.needsUpdate=y.instanceColor.needsUpdate=y.geometry.attributes.floss.needsUpdate=!0))}return i.onBeforeRender=f,{items:e,motion:r,stamp(h){c+=h,h>0&&c===1&&(n.map=a_(),n.needsUpdate=!0),c||(n.map?.dispose(),n.map=null,n.needsUpdate=!0)},release(h){if(e.delete(h)&&(h.mark!==21&&this.stamp(-1),!e.size)){i.onBeforeRender===f&&(i.onBeforeRender=s);for(let d of t)d&&(i.remove(d),d.dispose(),d.geometry.dispose());n.dispose(),zc.delete(i)}}}}function dm(i,e,t,n){zc.has(i)||zc.set(i,u_(i));let s=zc.get(i),r=t.rotation,o=0,a=0,l={root:e,waist:t,own:e===n?.root,nav:n?.nav,mark:21,level:0,lod:0,time:0,check:0,set(c){let u=c-1,f=c>=1345,h=f?21:Vh(u/8)%21;h===21!=(l.mark===21)&&s.stamp(f?-1:1),l.id=c,l.silk=i_[f?c-1345:Vh(u/168)],l.thread=s_[f?0:u%8],l.mark=h},update(c,u,f,h,d,p){let _=d<=0||d>.15||p-l.time>.25||h>=.85;if(l.time=p,l.level=c,_&&(l.check=0),_||!c||!l.own&&l.lod<1||s.motion?.matches){o=a=0,r.set(0,0,0);return}let m=.087*f*as(u-.6),g=.14*f*os(u-.32),v=Math.ceil(d*60),M=d/v,y=r.x,T=r.z;for(let w=0;w<v;w++)o+=(225*(m-y)-25.5*o)*M,a+=(225*(g-T)-25.5*a)*M,y+=o*M,T+=a*M;r.set(y,0,T)},release(){r.set(0,0,0),s.release(l)}};return s.items.add(l),l}var{PI:Kn,sin:cn,cos:xn,abs:h_,atan:pm,tan:mm,hypot:Vc,exp:pa}=Math,{clamp:da,smoothstep:ki}=bt,Gh=new Map,kc=new WeakMap;function xm(i,e){let t=i*3+e;return Gh.has(t)||Gh.set(t,nm(i,e).body),Gh.get(t)}function f_(i,e){let t=xm(i,e).clone(),n=a=>t.getObjectByName(a),s=a=>[n(a+"L"),n(a+"R")],r=n("winter suit"),o=r.skeleton;return r.skeleton=new Di(o.bones.map(a=>n(a.name)),o.boneInverses),t.updateMatrixWorld(!0),{body:t,head:n("head"),eyes:s("eye"),arms:s("arm"),legs:s("leg"),boots:s("boot"),scarf:n("scarf"),waist:n("waist"),suit:r}}var d_=new H(0,-1,0),Hh=new H,vm=4.7;function p_(i,e,t,n,s=-1,r=0,o=0){let a=s<0?0:ki(r,0,.31)*(1-ki(r,1.55,2.02)),l=a*(s===0||s===2),c=a*(s===1||s===2)*(.5-.5*xn(Kn*Math.min(2,r*1.21))),u=cn(t)*(.55+.22*n)*n,f=cn(e*2.74),h=c*.38+n*.065,d=-xn(t-.17)*n,p=(1-n)*cn(1.8*e),_=-.027*d+.007*p;i.body.position.set(.013*d+.007*p+.445*cn(_),.445*(1-xn(h)*xn(_))+n*(.016*xn(2*t)-.012)+.002*f,-.445*cn(h)),i.body.rotation.set(h,0,_,"ZXY"),i.head.rotation.set(-.02+.025*f+c*.47+.032*l,o+.067*cn(1.14*e),.033*xn(1.61*e)-.09*l),i.scarf.rotation.set(-.09-.1*n-.045*cn(5.3*e),.04*cn(3.7*e),.052*cn(4.1*e));let m=ki(n,0,.83)*2*Kn/vm,g=Math.max(.07,Math.min(1,h_((e+1.3)%3.9-1.95)*10));for(let v=0;v<2;v++){let M=1-2*v,y=v?l:0;i.eyes[v].scale.y=g;let T=(t/(2*Kn)+.68+.5*v)%1,w=ki(T,.36,1),x=cn(Kn*da((T-.36)/.64,0,1)),S=(.18+w-T)*m,P=n*(.39*pa(-((T-.4)**2)/.024)-.19*xn(Kn*T)**12),I=cn(P),F=xn(P),B=.084*x**4*n,O=Math.max(.143*I,-.069*I,.166*I-.004*F,-.092*I-.004*F,.17*I-.005*F,-.096*I-.005*F),G=i.boots[v],ne=i.legs[v];G.quaternion.copy(i.body.quaternion).invert(),G.position.set(M*.101,O+B,S-.044*I).sub(i.body.position).applyQuaternion(G.quaternion),G.rotateX(P),Hh.set(0,.174,0).applyQuaternion(G.quaternion).add(G.position).sub(ne.position),ne.scale.y=Hh.length()/.271,ne.quaternion.setFromUnitVectors(d_,Hh.normalize()),i.arms[v].rotation.set((M*.82*u-.035)*(1-y)-.42*y-c*.28,.09*M,M*(.075+.022*f+y*(2.06+.36*cn(r*13))))}}var m_=ia.slice(1).map((i,e)=>[...ia[e],...i]);function g_(i,e){if(i>104&&(sa.some(t=>Cc(i,e,t)<1.98)||ra.some(([t,n,s])=>Vc(t-i,n-e)<s)))return .039;for(let t of m_)if(Cc(i,e,t)<3.65)return .031;return-.009}var ma=new Ln(1,1).rotateX(-Kn/2);function x_(){let i=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let s=Vc((n-31.5)/32,(t-31.5)/32);i.set([18,11,25,Math.round(205*(1-ki(s,.16,.98))**1.4)],4*(64*t+n))}let e=new Nt(i,64,64);return e.magFilter=dt,e.needsUpdate=!0,e}var v_=x_(),Wh=new bn({map:v_,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3}),gm=Wh.clone(),ym=Wh.clone();ym.vertexColors=!0;function y_(){let i=new ht,e=new Tt(new Float32Array(36),3),t=new Tt(new Float32Array(48).fill(1),4);i.setAttribute("position",e.setUsage(ai)),i.setAttribute("color",t.setUsage(ai)),i.setAttribute("uv",new He([...ma.attributes.uv.array,...ma.attributes.uv.array,...ma.attributes.uv.array],2)),i.setIndex([0,2,1,2,3,1,4,6,5,6,7,5,8,10,9,10,11,9]),i.boundingSphere=new Gt(new H,.87);function n(o,a,l,c,u,f){for(let h=0;h<4;h++)e.setXYZ(o+h,a+(h%2-.5)*c,.012,l+(h<2?-.5:.5)*u),t.setW(o+h,f)}n(0,0,0,1.04,.78,.58);let s=new yt(i,ym),r=new H;return{mesh:s,update(o){for(let a=0;a<2;a++){r.copy(o.boots[a].position).applyQuaternion(o.body.quaternion).add(o.body.position);let l=ki(r.y,.01,.122);n(4+4*a,r.x,r.z+.037,.35+.08*l,.47+.1*l,.87-.72*l)}e.needsUpdate=t.needsUpdate=!0}}}function Xh(i,e,t){let n=new _n,s=y_(),r=s.mesh,o=new yt(ma,gm),a=f_(e,t),l=new yt(ma,Wh);l.scale.set(1.04,1,.78),l.position.y=.026,n.name="Winter walker",i.add(n,o),n.add(t?r:l,a.body);let c=t,u=0,f=0,h=-1,d=0,p,_=!1;function m(v){if(!(_||!Gr(v)||v===(p?.id??0))){if(!v){p.release(),p=void 0;return}p??(p=dm(i,n,a.waist,kc.get(i))),p.set(v)}}function g(v){c!==v&&(a.suit.geometry=xm(e,v).getObjectByName("winter suit").geometry,(c===0||v===0)&&(n.remove(c?r:l),n.add(v?r:l)),c=v)}return{root:n,style:e,detail:g,wear:m,get worn(){return p?.id??0},say(v,M){h=v,d=M},get action(){return h},get level(){return c},hide(){n.visible=o.visible=!1},remove(){_||(m(0),_=!0,kc.get(i)?.root===n&&kc.delete(i),i.remove(n,o),r.geometry.dispose(),a.suit.skeleton.dispose())},draw(v,M,y,T,w,x,S,P=0,I=0){let F=T>0&&x<1?x/T:0;if(f+=(Math.min(1,F*.29)-f)*(1-pa(-T*14)),u+=Math.min(.85,x)*vm,w-d>2.02&&(h=-1),n.visible=!0,n.position.set(v,g_(v,M),M),n.rotation.y=Kn/2-y,p_(a,w+P,u,f,h,w-d,I),p?.update(c,u,f,x,T,w),c>0&&s.update(a),o.visible=S.y>.003,o.visible){let B=1.15/Math.max(.25,S.y),O=-S.x*B,G=-S.z*B;o.rotation.y=Math.atan2(O,G),o.position.set(v+O*.5,n.position.y+.023,M+G*.5),o.scale.set(.96,1,Vc(O,G)*1.52+.6),gm.opacity=.61*ki(S.y,.003,.19)}}}}function _m(i,e,t){let n=Array.from(document.querySelectorAll("[data-style]")),s=n.map((M,y)=>{let T=Xh(i,y,2);return M.onpointerenter=M.onfocus=()=>{T.focus=!0},M.onpointerleave=M.onblur=()=>{T.focus=!1},T.turn=0,T}),r=e.p,o,a=r.yaw,l=!0,c=0,u=r.x,f=r.z,h=!0,d=document.querySelector("#view");function p(M){l=M,h=!0,l||(c=0,o?.hide()),d.querySelector("span").textContent=l?"\uD48D\uACBD":"3\uC778\uCE6D",d.setAttribute("aria-label",l?"\uD48D\uACBD \uBCF4\uAE30":"3\uC778\uCE6D\uC73C\uB85C \uB3CC\uC544\uAC00\uAE30")}d.onclick=()=>{o&&p(!l)};function _({heading:M,third:y}){u=r.x,f=r.z,a=Jn(Number.isFinite(M)?M:r.yaw),p(y!==!1)}function m(M){if(!o){o=s[M],s[1-M].remove(),s.length=0,kc.set(i,{root:o.root,nav:e.nav});for(let y of n)y.onpointerenter=y.onfocus=y.onpointerleave=y.onblur=null;e.enable(),document.body.classList.add("inside"),document.querySelector("#pick").hidden=!0}}function g(M,y,T,w){let x=M.aspect,S=ki(1.2-x,0,.73),P=2*mm(M.fov*Kn/360),I=3.82+S*1.32,F=.773-S*.065,B=1.85,O=Math.min(.155,x*.222),G=pm((F-.5)*P)-pm(B/I),ne=O*P*(I*xn(G)-B*cn(G)),se=t.yaw,W=xn(se),Q=cn(se),K=77.82,re=t.z;M.position.set(K-I*W,B,re-I*Q),M.rotation.set(G,-Kn/2-se,0,"YXZ");for(let oe=0;oe<2;oe++){let ce=s[oe],be=2*oe-1;ce.turn+=(+!!ce.focus-ce.turn)*(1-pa(-12*T)),ce.draw(K-be*ne*Q,re+be*ne*W,se+Kn+be*(.17+.06*xn(w*1.8+oe)+ce.turn*.2),T,w,0,y,1.3*oe,be*.06),n[oe].style.left=`${50+be*O/x*100}%`,n[oe].style.top=`${100*F}%`}}function v(M,y,T,w){if(!o){g(M,y,T,w);return}let x=r.x-u,S=r.z-f,P=Vc(x,S);u=r.x,f=r.z,P>6e-4&&P<.85&&(a+=Jn(Math.atan2(S,x)-a)*(1-pa(-T*16)));let I=da(r.pitch-.185,-1.05,.23),F=xn(r.yaw),B=cn(r.yaw),O=M.aspect*mm(M.fov*Kn/360),G=da(1.55/O,4.43,6.3)*e.zoom,ne=xn(I)*G,se=l?G*e.nav.sight(r.x,r.z,-ne*F,-ne*B):0;c=h?se:Math.min(se,c+(se-c)*(1-pa(-T*12))),h=!1;let W=ki(c,1.08,2.68),Q=c*W,K=l?I*W+r.pitch*(1-W):r.pitch,re=1.62+W*(da(.345*Q,.91,1.59)-1.62);M.position.set(r.x-Q*F*xn(K),Math.max(.39,re-Q*cn(K)),r.z-Q*B*xn(K)),M.rotation.set(K,-Kn/2-r.yaw,0,"YXZ"),Q>1.42?o.draw(r.x,r.z,a,T,w,P,y,0,da(Jn(a-r.yaw),-.47,.47)*.72):o.hide()}return{enter:m,follow:v,toggle:d,restore:_,get home(){return o},get heading(){return Jn(a)},get third(){return l},get reach(){return c},get active(){return!!o}}}function S_(){return location.protocol==="file:"||new URLSearchParams(location.search).has("solo")?null:["127.0.0.1","localhost"].includes(location.hostname)?"ws://127.0.0.1:8787":location.origin==="https://arthong1.github.io"?"wss://new-year-village-2-square.banjjak-skdl3965.workers.dev":null}var qr=()=>document.body.classList.contains("crafting"),bm=()=>qr()||document.body.classList.contains("choosing"),cs=()=>performance.now(),Gc=i=>Number.isFinite(i)&&Math.abs(i)<=3.142,Yr=i=>document.getElementById(i),Xr=new H;function Sm(i){let e=document.createElement("div"),t=document.createElement("b"),n=document.createElement("span");e.append(n,t),e.hidden=!0,i?t.textContent=i:e.className="self",Yr("labels").append(e);let s=0,r=0,o=0;return{box:e,bubble:n,show(a,l){n.textContent=om[a],s=l+4200,r=0},draw(a,l,c,u,f){if(c>=s&&n.textContent&&(n.textContent="",r=0),!u||!i&&c>=s){e.hidden=!0;return}if(Xr.set(l.x,1.62,l.z).project(a),Math.abs(Xr.z)>=1||Math.abs(Xr.x)>1||Math.abs(Xr.y)>1){e.hidden=!0;return}r||(e.hidden=!1,r=e.offsetWidth*.5+5,o=e.offsetHeight+5);let h=bt.clamp((1+Xr.x)*innerWidth*.5,r,innerWidth-r),d=(1-Xr.y)*innerHeight*.5,p=d;for(let v of f)Math.abs(h-v.x)<r+v.half&&p>v.top&&p-o<v.bottom&&(p=v.top);let _=c<s?112:12;if(e.hidden=d-p>_||p-o<5||p>innerHeight-20,e.hidden)return;let m=p-o,g=f.length;for(;g&&f[g-1].top<m;)g--;f.splice(g,0,{x:h,half:r,top:m,bottom:p}),e.style.transform=`translate(${h.toFixed(1)}px,${p.toFixed(1)}px) translate(-50%,-100%)`}}}function wm(i,e,t,n){let s=e.p,r=new Map,o=Yr("online"),a=Yr("name"),l=Sm(),c=Yr("reply"),u=Yr("wave"),f=Yr("bow"),h=S_(),d=(U,N)=>Number.isFinite(U)&&Number.isFinite(N)&&e.nav.valid(U,N),p,_,m,g=!1,v,M,y,T=0,w=900,x,S,P=0,I=0,F=2,B=!1,O=!1,G=!1,ne=1/0,se=0,W=0,Q=null,K=1/0,re=0,oe=0,ce=1/0,be=1/0,te,pe=()=>!O&&!document.hidden&&navigator.onLine,we=()=>g&&p?.readyState===1&&F===2&&B,fe=()=>we()&&pe()&&!qr();function ye(){o.className=g?"live":"",o.textContent=g?`${m}\uAD11\uC7A5 \xB7 ${r.size+1}\uBA85`:h?p?"\uC5F0\uACB0 \uC911":"\uD63C\uC790 \uAC77\uAE30 \xB7 \uC7AC\uC5F0\uACB0 \uC911":"\uD63C\uC790 \uAC77\uAE30",a.textContent=x||"\xB7\xB7\xB7\xB7\xB7"}function Ae(U,N,A=0){U.until=A,U.worn!==N&&(U.worn=N,U.actor.wear(N))}function Be(U){let N=r.get(U);if(!N)return;S===U&&(c.hidden=!0);let A=N.until===be;Ae(N,0),N.actor.remove(),N.badge.box.remove(),r.delete(U),A&&p&&ot(cs())}function Fe(U){return Array.isArray(U)&&U.length===5&&rm(U[0])&&(U[1]===0||U[1]===1)&&d(U[2],U[3])&&Gc(U[4])}function ke([U,N,A,b,C]){U===x||r.has(U)||r.size>=23||r.set(U,{id:U,style:N,x:A,z:b,yaw:C,to:{x:A,z:b,yaw:C},actor:Xh(i,N,1),badge:Sm(U),visible:!0,worn:0,until:0})}function Ve(U){if(p?.readyState===1)try{return p.send(JSON.stringify(U)),!0}catch{}return Re(),!1}function Re(U=!1){F=U&&!g&&F===2?1:2;let N=p;p=null,g=B=!1,m=void 0,clearTimeout(te),be=K=ce=1/0,Q=null,se=W=re=oe=P=0,S=void 0,c.hidden=!0,N&&(N.onopen=N.onclose=N.onerror=N.onmessage=null,N.close());for(let A of r.keys())Be(A);T=cs()+w*(1+.28*Math.random()),w=Math.min(w*1.9,25e3),x??(x=Fh()),ye()}function ot(U){if(clearTimeout(te),be=Math.min(K,ce,ne),U>=be)return Re();for(let N of r.values())N.worn&&(U>=N.until?Ae(N,0):be=Math.min(be,N.until));be<1/0&&(te=setTimeout(()=>ot(cs()),Math.max(1,Math.ceil(be-cs()))))}function it(U,N){return U?re=N+2e4:(ce=1/0,Q>0&&(oe=1/0)),Q=U,K=N+2e3,Ve(["w",U])?(ot(N),!0):!1}function ft(U){return se&&Q===null&&U>=oe&&(!W||U>=re)&&fe()?it(se,U):!0}function j(U){if(!Gr(U)||!we()||U&&!fe())return!1;if(U===se)return!0;let N=cs();return se=U,W||Q>0?(W=0,it(0,N)):ft(N)}function xe(U,N){U!==Q||N>=K||(Q=null,K=1/0,(U||oe===1/0)&&(oe=N+1e3),U&&se===U&&(W=U,ce=re-2e4+45e3),ot(N),ft(N))}function ge(){if(!h||p||_==null||!pe()||qr())return;M=cs();try{p=new WebSocket(h+(F===2?sm:im))}catch{Re(!0);return}let U=p,N;ye(),U.onopen=()=>{if(U!==p)return;let{x:A,z:b}=s,C=t.heading;if(!pe()||qr()||!d(A,b)||!Gc(C))return Re();N={x:A,z:b},Ve(F===2?["hi",_,A,b,C]:["hi",_,A,b,C,""])},U.onclose=U.onerror=()=>{U===p&&Re(!0)},U.onmessage=({data:A})=>{if(U!==p)return;if(!pe())return Ce();if(typeof A!="string"||A.length>4096)return Re(!0);let b;try{b=JSON.parse(A)}catch{return Re(!0)}if(!Array.isArray(b))return Re(!0);let[C,D,z,X]=b,q=cs(),Y=b.length;if(q>=be&&ot(q),U===p)if(C==="s"){if(g||!N||Y!==(F===2?4:5)||!Fe(D)||D[1]!==_||!Array.isArray(z)||z.length>=24||!z.every(Fe)||new Set([D[0],...z.map(Te=>Te[0])]).size!==z.length+1||!Number.isInteger(X)||X<1||X>Math.ceil(240/24))return Re(!0);g=!0,x=D[0],m=X,w=900,y=q;let $=s.x-N.x,de=s.z-N.z;s.x=D[2],s.z=D[3],e.nav.move(s,$,de),v={x:D[2],z:D[3],yaw:D[4],at:q,ping:q},z.forEach(ke),ye()}else if(g){if(C==="cap"&&F===2&&Y===2)D===1?B=!0:B&&Re();else if(C==="wa"&&we()&&Y===2&&Gr(D))xe(D,q);else if(C==="p"&&Y===1)y=q;else if(C==="c"&&Y===3&&d(D,z))s.x=D,s.z=z,v.x=D,v.z=z;else if(C==="+"&&Y===2&&Fe(D))ke(D),ye();else if(C==="-"&&Y===2&&r.has(D))Be(D),ye();else if(r.has(D)){let $=r.get(D);C==="m"&&Y===5&&Gc(b[4])&&d(z,X)?$.to={x:z,z:X,yaw:b[4]}:C==="g"&&Y===3&&[0,1,2].includes(z)&&!qr()?($.actor.say(z,q/1e3),$.badge.show(z,q),z!==2&&(S=D,P=q+7400,c.textContent=`${D}\uB2D8\uAED8 \uB2F5\uC778\uC0AC`,c.hidden=!1)):we()&&Gr(z)&&(C==="w"&&Y===3||C==="ws"&&Y===4&&z>0&&Number.isInteger(X)&&X>=1&&X<=45e3/1e3)&&(Ae($,z,z?q+(C==="ws"?X*1e3:45e3):0),$.until<be&&ot(q))}}else return}}function Pe(U,N=0){let A=cs();_==null||bm()||A<I||U===2&&(c.hidden||A>=P)||(I=A+2050,t.home.say(U,A/1e3),l.show(U,A),g&&Ve(["g",U,N]),U===2&&(c.hidden=!0))}u.onclick=()=>Pe(0),f.onclick=()=>Pe(1),c.onclick=()=>Pe(2,S),addEventListener("keydown",U=>{U.repeat||U.metaKey||U.ctrlKey||U.altKey||_==null||bm()||(U.code==="KeyG"&&Pe(0),U.code==="KeyH"&&Pe(1),U.code==="KeyV"&&t.toggle.click())});function Ce(){p&&(we()&&(Q>0||W)&&j(0),p&&Re())}function J(){T=0,_!=null&&!p&&ge()}addEventListener("pagehide",()=>{O=!0,Ce()}),addEventListener("pageshow",()=>{O=!1,J()}),addEventListener("offline",Ce),addEventListener("online",J),document.addEventListener("visibilitychange",()=>document.hidden?Ce():J());function E(U){_!=null||U!==0&&U!==1||(_=U,t.enter(U),(!h||!navigator.onLine)&&(x=Fh()),ye(),ge())}function ae(U){if(_==null||!h)return;if(!pe())return Ce();U>=be&&ot(U);let N=qr();if(N!==G){if(G=N,ne=N?U+3e4:1/0,N){if(c.hidden=!0,P=0,p&&!g)return Re();se&&j(0)}else T=0;p&&ot(U)}if(!N){if(!p&&U>=T&&ge(),p&&U-(g?y:M)>(g?33e3:9200))return Re(!0);ft(U)}g&&U-v.ping>14e3&&(v.ping=U,Ve(["p"]))}let V=new Qe,Z=new Hn,k=new Gt(new H,1.08);function ie(U,N,A,b,C=1){if(_==null||(ae(b),G))return;if(g&&b-v.at>=(r.size>=12?200:127)){let{x:L,z:he}=s,_e=t.heading;(Hr(s,v)>.004||Math.abs(Jn(_e-v.yaw))>.016)&&Gc(_e)&&d(L,he)&&(Ve(["m",L,he,_e]),Object.assign(v,{at:b,x:L,z:he,yaw:_e}))}let D=b<I;D!==u.disabled&&(u.disabled=f.disabled=c.disabled=D),!c.hidden&&(b>=P||!r.has(S)||Hr(r.get(S),s)>13)&&(c.hidden=!0);let z=[],X=U.position;l.draw(U,s,b,t.home.root.visible,z);let q=Math.hypot(s.x-X.x,s.z-X.z),Y=Math.cos(s.yaw),$=Math.sin(s.yaw);r.size&&Z.setFromProjectionMatrix(V.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse));let de=Math.max(1,Math.round((n?3:r.size>10?4:6)*C)),Te=[...r.values()].sort((L,he)=>Hr(L,s)-Hr(he,s));for(let L of Te){let he=L.to.x-L.x,_e=L.to.z-L.z,Se=1-Math.exp(-15*A),Me=Se*Math.hypot(he,_e);L.x+=he*Se,L.z+=_e*Se,L.yaw+=Se*Jn(L.to.yaw-L.yaw);let Ee=Hr(L,X),We=(L.x-s.x)*Y+(L.z-s.z)*$,ve=(L.z-s.z)*Y-(L.x-s.x)*$,Ze=We<.12&&We>-q&&Math.abs(ve)<.56;k.center.set(L.x,.78,L.z);let Ge=t.third&&!Ze&&Ee<=(n?52:90)&&Ee>.63&&Z.intersectsSphere(k);if(Ge){let tt=Ee<(L.actor.level?15:13)*C&&de-- >0?!n&&Ee<(L.actor.level===2?5.75:5.1)*C?2:1:0;L.actor.detail(tt),L.actor.draw(L.x,L.z,L.yaw,A,b/1e3,Me,N,L.id%29)}else L.actor.hide();Ge&&Ee<19&&(b-L.checked>220||!L.checked)&&(L.visible=e.nav.sight(X.x,X.z,L.x-X.x,L.z-X.z)===1,L.checked=b),L.badge.draw(U,L,b,Ge&&Ee<19&&L.visible,z)}}return{enter:E,tick:ie,others:r,maintain:ae,publish:j,get own(){return x},get ready(){return g},get room(){return m},get canShare(){return fe()},get shared(){return W},get pending(){return se!==0&&(!W||Q!==null)},get withdrawing(){return Q===0}}}function Tm(i){let e=i?[1,.87,.73,.61]:[1,.91,.8,.69],t=i?34.9:20.2,n=i?25.6:17.9,s=0,r=0,o=0,a=0,l=0,c=0;function u(){r=o=a=l=c=0}function f(h){if(c>0)return c--,!1;if(o+=Math.min(h,75),a+=+(h>t),r++,r<48)return!1;let d=o/r,p=a/r;return r=o=a=0,d>t||p>.24?(l=0,s===e.length-1?!1:(s++,c=28,!0)):(l=d<n&&p<.045?l+1:0,l>=4&&s>0?(s--,l=0,c=75,!0):!1)}return{measure:f,reset:u,get scale(){return e[s]}}}var Am={AdditiveBlending:Ds,Box3:In,BoxGeometry:Wn,BufferAttribute:Tt,Camera:Rs,CanvasTexture:ri,CatmullRomCurve3:xi,CircleGeometry:Ao,Color:Ne,CylinderGeometry:Ni,DataTexture:Nt,DataUtils:Wo,DepthTexture:oi,DirectionalLight:Ps,DoubleSide:qt,EquirectangularReflectionMapping:Ns,Group:_n,HalfFloatType:dn,HemisphereLight:Cs,InstancedMesh:Ht,LatheGeometry:No,LinearFilter:dt,LinearMipmapLinearFilter:Lt,Matrix4:Qe,Mesh:yt,MeshBasicMaterial:bn,MeshPhysicalMaterial:Bo,MeshStandardMaterial:Ct,NoColorSpace:Nn,NoToneMapping:Xn,Object3D:At,OrthographicCamera:Is,PCFShadowMap:Fi,PerspectiveCamera:Vt,Plane:Rn,PlaneGeometry:Ln,PointLight:Go,RGBAFormat:Sn,Raycaster:Ho,RepeatWrapping:Xt,RingGeometry:Ts,SRGBColorSpace:kt,Scene:ii,ShaderMaterial:$t,SphereGeometry:As,SplineCurve:bs,Sprite:bo,SpriteMaterial:Mr,TorusGeometry:Es,TubeGeometry:Oo,UnsignedByteType:Kt,UnsignedIntType:Un,Vector2:Ie,Vector3:H,WebGLRenderTarget:Qt,WebGLRenderer:Pr,mergeGeometries:Ec};var{sin:yn,cos:Bn,PI:Hs}=Math,On=2*Hs,{smoothstep:fs}=bt,Yh=2.6,vn=16760400,us=16774361,jn=2109515,hs=13776195;function Em(){let i=[],e=[],t=[],n=new Ne;function s(a,l,c,u,f=1){n.setHex(u),i.push(a,l,c),e.push(n.r*f,n.g*f,n.b*f)}function r(a,l,c){for(let u=0;u<=a;u++)for(let f=0;f<=l;f++){let h=i.length/3;c(u/a,f/l,u,f),u&&f&&t.push(h-l-2,h-1,h,h-l-2,h,h-l-1)}}function o(){let a=new ht;return a.setIndex(t),a.setAttribute("position",new He(i,3)),a.setAttribute("color",new He(e,3)),a}return{point:s,patch:r,finish:o,tri:t}}function w_({point:i,patch:e},t){let n=new H,s=new H,r=new H,o=new H;function a(u,f){let h=.136+.081*Bn(5*u);return f.set(h*yn(2*u),1.87+h*Bn(2*u),.234+.022*yn(5*u))}e(t?60:100,t?5:8,(u,f,h,d)=>{d||(a(u*On,n),a(u*On+1e-4,s).sub(n).normalize(),r.set(-s.y,s.x,0).normalize(),o.crossVectors(s,r));let p=.017*Bn(f*On),_=.017*yn(f*On);i(n.x+p*r.x+_*o.x,n.y+p*r.y+_*o.y,n.z+_*o.z,vn,.87+.13*Bn(30*u*On))});let l=6473904,c=[[2.28,.011,vn],[1.91,.011,vn],[1.9,.029,l],[1.87,.041,l],[1.84,.029,l],[1.83,.011,vn],[1.64,.011,vn],[1.62,.039,hs],[1.59,.042,hs],[1.58,.033,vn],[1.55,.033,vn],[1.54,.044,hs],[1.29,.069,hs],[1.288,.001,hs]];e(c.length-1,t?10:18,(u,f,h,d)=>{let[p,_,m]=c[h],g=.189+.044*fs(1.85-p,0,.52);i(_*Bn(f*On),p,g+_*yn(f*On),m,d%2?.7:1)})}function T_(i,e){let t=20270101,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=Em(),r=e?7:12,o=e?5:8,a=[];for(let v=-2;v<=2;v++){let M=1.12-.054*Math.abs(v)+.028*n(),y=a.length*.57+.32*n();a.push(y),s.patch(r,o,(T,w,x,S)=>{let P=yn(On*w+.48*y+.54*T),I=x===r-1?vn:Math.abs(v)===2?9843530:2250854;s.point(.242*v+.232*(w-.5),2.274-T*M,.135+.016*P,I,(S===0||S===o?.55:1)*(.92+.22*P))})}let l=s.tri.length;w_(s,e);let c=s.finish(),u=c.attributes.position;c.computeVertexNormals(),u.setUsage(ai);let f=a.length*(r+1)*(o+1),h=u.array.slice(0,f*3),d=e?18:30,p=new Ct({side:qt,vertexColors:!0,roughness:.53}),_=new Ht(c,p,2);for(let v=0;v<2;v++)_.setMatrixAt(v,new Qe().makeTranslation((2*v-1)*1.9,0,0));_.computeBoundingSphere(),_.boundingSphere.radius+=.04,i.add(_);let m,g=!0;return(v,M,y)=>{if(_.visible=v<(_.visible?46:40),!_.visible)return;g=v<(g?24:21),c.setDrawRange(0,g?c.index.count:l);let T=y||!g?null:Math.floor(M*d)/d;if(T===m)return;m=T;let w=0;for(let x of a)for(let S=0;S<=r;S++){let P=S/r,I=T===null?0:.031*P*P*yn(T*Hs/2+x-2*P);for(let F=0;F<=o;F++,w++)u.setZ(w,h[3*w+2]+I)}u.clearUpdateRanges(),u.addUpdateRange(0,h.length),u.needsUpdate=!0}}function A_({point:i,patch:e},t){for(let r of[-1,1])e(t?16:28,5,(o,a,l,c)=>{let u=[0,.08,.44,.69,.77,1][c],f=yn(Hs*o),h=.145+.045*f-.142*o**4,d=.052+.027*f-.21*o**3-h*u-(l%2?.014:0)*u**3,p=r*(.267*o+.032*f+.011*(1-u)),_=.043*f*yn(Hs*u)+.052*o*o,m=c===0?vn:o>.89||c>3?jn:c===3?12771307:us;i(d,p,_,m,l%2||c<2?1:.79)});e(1,1,(r,o)=>i(-.123-.172*r,-.015-.043*r+.009*o,0,o?12771307:jn));let s=[[-314,-30,1,jn],[-295,-26,5,jn],[-148,-8,5,jn],[-145,-4,12,12771307],[-98,2,24,12771307],[-40,0,42,us],[20,1,39,us],[56,5,26,us],[75,14,15,jn],[133,34,11,jn],[174,45,10,jn],[190,48,22,jn,hs],[204,50,26,us,hs],[215,50,22,jn,hs],[223,50,12,jn],[226,50,8,vn],[295,54,1,vn]];return e(s.length-1,2,(r,o,a,l)=>{let[c,u,f,h,d]=s[a],p=(u+(2*o-1)*f)/1e3;i(c/1e3,p,.75*p,l===2?d??us:l===0?jn:h)}),(r,o,a)=>{let l=fs(a,0,1),c=fs(a-.09*o,0,.4),u=9*a-o;r.position.set(.46*o-.36+.25*l,.15-.24*o+.23*(l-.5)+.015*yn(u),0),r.rotation.set(-1.25*(1-c)-.49*c*Bn(u),0,.22+.055*yn(u),"ZXY"),r.scale.setScalar(o?1:.78)}}function E_({point:i,patch:e},t){let n=t?8:14;e(n,n,(s,r,o,a)=>{let l=2*r-1,c=Math.sqrt(yn(Hs*s)),u=.124*l*c*(.67+.48*s),f=.27*s-.009*s**6*Bn(l*Hs),h=o===n||a===0||a===n?us:s<.25?11869522:s<.63?16340611:16754606;i(u,f,.05*(s*s+l*l*c),h,.98-.24*l*l+.04*Bn(6*l*Hs))});for(let s=-1;s<=1;s++){let r=s*.033,o=s?.068:.094;e(1,1,(a,l)=>i(a*r+.005*(l-.5),o*a,.04,vn)),e(t?6:10,1,(a,l)=>i(r+.012*l*Bn(On*a),o+.012*l*yn(On*a),.046,l?vn:us))}return(s,r,o)=>{let a=fs(o-.045*r,0,.45);s.position.set(0,.14*(o-.5),0),s.rotation.set(1.36-1.24*a,0,On*r/5+.34*o,"ZXY"),s.scale.setScalar(.3+.72*a)}}function C_({point:i,patch:e},t){let n=t?100:180,s=[9520413,vn,16776152,vn,12739863];return e(n,4,(r,o,a,l)=>{let c=On*(3*r-1.32*r*r),u=On*(3-2.64*r),f=.155-.091*r,h=f*u*Bn(c)-.091*yn(c),d=.31+.76*r-.055*u*yn(c),p=(o-.5)*(.026+.009*Bn(3*c))/Math.hypot(h,d);i(f*yn(c)+p*d,.31*r+.38*r*r-.35+.055*Bn(c)-p*h,.08*Bn(c),s[l])}),(r,o,a,l)=>{let c=Math.floor(n*.68*fs(a,.58,1)),u=Math.ceil(n*(.13+.87*fs(a,0,.8)));l.setDrawRange(c*24,(u-c)*24),r.rotation.z=-.11+.19*a}}function R_(i,e,t){let n=Em(),s=new At,r=(e===2?A_:e===5?E_:C_)(n,t),o=new bn({vertexColors:!0,side:qt,forceSinglePass:!0,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1}),a=new Ht(n.finish(),o,e===2?2:e===5?5:1);a.name="\uC0C1\uC0DD\uC758 \uC190 \xB7 "+(e===2?"\uD559":e===5?"\uB9E4\uD654":"\uAE08\uC2E4"),a.instanceMatrix.setUsage(ai),a.renderOrder=1e3,a.frustumCulled=!1,i.add(a);let l;function c(u,f,h){let d=h?.72:f/Yh;if(d!==l){for(let m=0;m<a.count;m++)r(s,m,d,a.geometry),s.updateMatrix(),a.setMatrixAt(m,s.matrix);a.instanceMatrix.needsUpdate=!0,l=d}let p=u.projectionMatrix.elements,_=1.5;a.scale.setScalar(_/Math.max(p[0],p[5])),a.quaternion.copy(u.quaternion),a.position.set(0,.235*_/p[5],-_).applyQuaternion(u.quaternion).add(u.position),o.opacity=fs(f,0,.23)*(1-fs(f,2.08,Yh))}return{mesh:a,draw:c}}function Cm(i,e){let t=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),n=new Map,s,r,o,a;function l(){o&&(o.mesh.visible=!1),o=null}function c(f,h){l(),!(f!==2&&f!==5&&f!==10)&&(n.has(f)||n.set(f,R_(i,f,e)),o=n.get(f),o.mesh.visible=!0,a=0,o.draw(h,a,t?.matches))}function u(f,h,d){if(s||(s=i.getObjectByName("\uBCF5\uC8FC\uBA38\uB2C8 \uACF5\uBC29")),s){let p=f.position.distanceTo(s.position);!r&&p<40&&(r=T_(s,e)),r&&r(p,d,t?.matches)}o&&(a+=h,a+1e-6>=Yh?l():o.draw(f,a,t?.matches))}return{tick:u,play:c,stop:l}}var at=i=>document.getElementById(i),I_="./workshop-daf3ce897844.js",ga=["localhost","127.0.0.1"].includes(location.hostname)?`http://${location.hostname}:5186/`:"https://arthong1.github.io/new-year-pouch/",Rm="nyv2:walk:1:",P_=()=>Array.from(crypto.getRandomValues(new Uint32Array(3)),i=>i.toString(36)).join("-"),L_=i=>typeof i=="string"&&/^[a-z0-9-]{5,32}$/.test(i);function D_(i,e){if(L_(i))try{let t=JSON.parse(sessionStorage.getItem(Rm+i)),n=Date.now()-t.at;return t.schema!==1||t.layout!==1||t.id!==i||!Number.isFinite(n)||n<0||n>18e5||![0,1].includes(t.style)||![t.x,t.z,t.heading,t.pitch,t.yaw,t.zoom,t.wide].every(Number.isFinite)||Math.abs(t.pitch)>1.42||t.zoom<.65||t.zoom>1.85||t.wide<0||t.wide>1||typeof t.third!="boolean"||typeof t.moved!="boolean"||t.wear!==0&&!Bc(t.wear)?void 0:{...t,yaw:Jn(t.yaw),heading:Jn(t.heading),valid:e.valid(t.x,t.z)}}catch{}}function Im(){let i=location.hash;if(!i)return 0;try{history.replaceState(null,"",location.pathname+(location.search==="?solo"?"?solo":""))}catch{return-2}return cm(i)||-1}function Pm(i){let e=document.createElement("a");e.href=ga,e.rel="noreferrer",e.textContent="\uC0C8\uD574 \uBCF5\uC8FC\uBA38\uB2C8\uB9CC \uC5F4\uAE30",i.append(document.createElement("br"),e)}function Lm({walker:i,view:e,square:t,renderer:n,scene:s,camera:r,low:o,transfer:a,pause:l,resume:c,getWide:u,setWide:f}){let{p:h,nav:d}=i,p=n.domElement,_=Cm(s,o),m=at("giftPanel"),g=at("studio"),v=at("loom").attachShadow({mode:"open"}),M=history.state,y=a?null:D_(M?.walk,d),T=y?.id||P_(),w=0,x="",S=!1,P=!1,I=0,F=0,B,O,G,ne,se=!1,W=0,Q,K=0,re,oe,ce=0,be,te,pe,we;function fe(N){clearTimeout(O),at("news").textContent=N,O=setTimeout(()=>at("news").textContent="",4200)}function ye(){if(!e.active)return;let N={schema:1,layout:1,id:T,at:Date.now(),x:h.x,z:h.z,yaw:Jn(h.yaw),pitch:h.pitch,heading:e.heading,third:e.third,zoom:i.zoom,moved:i.moved,wide:u(),style:e.home.style,wear:w};try{sessionStorage.setItem(Rm+T,JSON.stringify(N))}catch{}}function Ae(N,A=!1){try{return history[A?"pushState":"replaceState"]({walk:T,...N},""),!0}catch{return!1}}function Be(N){(t.shared||t.pending)&&t.publish(0),w=N,e.home?.wear(N),at("minePouch").hidden=!N,x="",ye()}function Fe(N){e.active||m.open||(t.enter(N),w&&Be(w),y||Ae({}),ye())}for(let N of document.querySelectorAll("[data-style]"))N.onclick=()=>Fe(Number(N.dataset.style));function ke(){m.open&&(m.close(),document.body.classList.remove("choosing"),B=we=null,e.active&&!g.open&&i.enable(),ne?.isConnected&&ne.focus({preventScroll:!0}))}function Ve(N,A,b=0){m.open||(ne=document.activeElement,i.disable(),document.body.classList.add("choosing")),at("giftTitle").textContent=N,at("giftNote").textContent=A,at("giftState").textContent="",at("actions").replaceChildren(),at("cloth").hidden=!b,b&&(at("sample").textContent=um(at("ornament"),b)),B=we=null,m.open||m.showModal(),m.scrollTop=0,at("giftTitle").focus({preventScroll:!0})}function Re(N,A,b,C=!1){let D=document.createElement("button");return D.type="button",D.id=N,D.textContent=A,D.classList.toggle("prime",C),D.onclick=b,at("actions").append(D),D}let ot=()=>we?we():ke();m.oncancel=N=>{N.preventDefault(),ot()};for(let N of[m,g])N.addEventListener("keydown",A=>A.stopPropagation());function it(N,A=!1){Ve(A?"\uD638\uBBF8\uACF6\uC5D0 \uAC00\uC838\uC628 \uBCF5":"\uC774 \uC7A5\uC2DD\uC73C\uB85C \uBC14\uAFC0\uAE4C\uC694?","\uC774 \uACAC\uBCF8\uB9CC \uC791\uC740 \uD5C8\uB9AC \uC7A5\uC2DD\uC73C\uB85C \uB2EC\uC544\uC694. \uC774\uB984\xB7\uD3B8\uC9C0\xB7\uC190\uADF8\uB9BC\uC740 \uAC00\uC838\uC624\uC9C0 \uC54A\uC544\uC694. \uCC98\uC74C\uC5D4 \uB098\uB9CC \uBCF4\uACE0, \uC785\uC7A5 \uD6C4 \u2018\uB0B4 \uBCF5\uC8FC\uBA38\uB2C8\u2019\uC5D0\uC11C \uACF5\uAC1C\uD560 \uC218 \uC788\uC5B4\uC694.",N),Re("carry","\uB098\uB9CC \uBCF4\uAE30\uB85C \uB2EC\uAE30",()=>{Be(N),ke(),A||Ce()},!0),Re("skipWear",A?"\uC7A5\uCC29 \uC548 \uD568":"\uACC4\uC18D \uC4F0\uAE30",ke)}function ft(){Ve("\uB0B4 \uBCF5\uC8FC\uBA38\uB2C8","\uAC19\uC740 \uAD11\uC7A5\uC5D0 \uC788\uB294 \uBD84\uC5D0\uAC8C \uBE44\uB2E8\uC0C9\uACFC \uB300\uD45C \uC790\uC218\xB7\uC2E4 \uC0C9\uB9CC \uBCF4\uC5EC\uC694. \uACF5\uBC29\uC5D0 \uB4E4\uC5B4\uAC00\uAC70\uB098 \uC5F0\uACB0\uC774 \uB04A\uAE30\uBA74 \uACF5\uAC1C\uAC00 \uB05D\uB098\uC694.",w);let N=Re("publish","\uB2E4\uB978 \uCC38\uAC00\uC790\uC5D0\uAC8C \uBCF4\uC5EC\uC8FC\uAE30",()=>{Ve("\uC774 \uAD11\uC7A5\uC5D0 \uBCF4\uC5EC\uC904\uAE4C\uC694?","\uD604\uC7AC \uAD11\uC7A5\uC758 \uB2E4\uB978 \uCC38\uAC00\uC790\uC5D0\uAC8C \uC774 \uC7A5\uC2DD\uB9CC \uBCF4\uC5EC\uC694. \uC774\uB984\uACFC \uD3B8\uC9C0\uB294 \uBCF4\uB0B4\uC9C0 \uC54A\uC544\uC694. \uB2E4\uC2DC \uC811\uC18D\uD558\uBA74 \uB098\uB9CC \uBCF4\uAE30\uB85C \uB3CC\uC544\uC640\uC694.",w),Re("agree","\uBCF4\uC5EC\uC8FC\uAE30",()=>{let C=t.publish(w);ft(),C||(at("giftState").textContent="\uC9C0\uAE08\uC740 \uACF5\uAC1C\uD560 \uC218 \uC5C6\uC5B4\uC694. \uB098\uB9CC \uBCF4\uACE0 \uC788\uC5B4\uC694.")},!0),Re("cancelPublic","\uCDE8\uC18C",ft),we=ft},!0),A=Re("private","\uB098\uB9CC \uBCF4\uAE30",()=>{t.publish(0),B?.()},!0);Re("detach","\uC7A5\uCC29 \uD574\uC81C",()=>{Be(0),ke(),fe("\uD5C8\uB9AC \uC7A5\uC2DD\uC744 \uD480\uC5C8\uC5B4\uC694.")}),Re("dismiss","\uACC4\uC18D \uAC77\uAE30",ke);let b;B=()=>{let C=j(),D=C+t.canShare;if(D===b)return;b=D;let z=!!t.shared||t.pending;A.hidden=!z,N.hidden=z,N.disabled=!t.canShare||t.withdrawing,at("giftState").textContent=C+(t.canShare?"":" \xB7 \uC5F0\uACB0\uB41C \uAD11\uC7A5\uC5D0\uC11C \uACF5\uAC1C\uD560 \uC218 \uC788\uC5B4\uC694.")},B()}function j(){return t.withdrawing?"\uACF5\uAC1C \uD574\uC81C \uC911":t.shared?"\uAD11\uC7A5\uC5D0 \uACF5\uAC1C \uC911":t.pending?"\uACF5\uAC1C \uD655\uC778 \uC911":"\uB098\uB9CC \uBCF4\uAE30"}at("minePouch").onclick=ft;function xe(N,A=!0){let b={id:N.id,slot:N.slot},C=K+(A?1:0);Ae({editor:b,depth:C},A)&&(K=C),ye()}function ge(){pe=document.activeElement,ye(),i.disable(),t.publish(0),document.body.classList.add("crafting"),t.maintain(performance.now()),l(),re=setInterval(()=>t.maintain(performance.now()),1e3);let{toneMapping:N,toneMappingExposure:A,shadowMap:b}=n;be={toneMapping:N,toneMappingExposure:A,shadow:{type:b.type,enabled:b.enabled,autoUpdate:b.autoUpdate}},g.showModal()}function Pe(){if(g.open){W++,clearInterval(re),clearTimeout(oe),ke();try{Q?.dispose()}finally{Q=null,document.body.prepend(p),v.replaceChildren(),g.close(),document.body.classList.remove("crafting"),n.setRenderTarget(null),n.resetState(),n.toneMapping=be.toneMapping,n.toneMappingExposure=be.toneMappingExposure,Object.assign(n.shadowMap,be.shadow,{needsUpdate:!0}),K=0,i.enable(),t.maintain(performance.now()),c(),pe?.isConnected&&pe.focus({preventScroll:!0}),!t.ready&&!location.search.includes("solo")&&fe("\uAC77\uB358 \uC790\uB9AC\uB85C \uB3CC\uC544\uC654\uC5B4\uC694. \uAD11\uC7A5\uC5D0 \uB2E4\uC2DC \uC5F0\uACB0\uD558\uACE0 \uC788\uC5B4\uC694.")}}}function Ce(){if(!g.open)return;let N=K;Pe(),N&&N<history.length?history.go(-N):Ae({})}function J(){if(!Q||Q.state().id==="home")return Ce();Ve("\uAC77\uB358 \uACF3\uC73C\uB85C \uB3CC\uC544\uAC08\uAE4C\uC694?",v.getElementById("draftWarning").hidden?"\uCD08\uC548\uC740 \uC774 \uD0ED\uC758 \uACF5\uBC29\uC5D0\uC11C \uB2E4\uC2DC \uC5F4 \uC218 \uC788\uC5B4\uC694. \uACF5\uAC1C\uB294 \uC790\uB3D9\uC73C\uB85C \uB2E4\uC2DC \uCF1C\uC9C0\uC9C0 \uC54A\uC544\uC694.":"\uC774 \uD658\uACBD\uC5D0\uC120 \uCD08\uC548\uC774 \uC0AC\uB77C\uC9C8 \uC218 \uC788\uC5B4\uC694. \uACC4\uC18D \uC4F0\uAC70\uB098 \uBA3C\uC800 \uC120\uBB3C \uB9C1\uD06C\uB97C \uBCF5\uC0AC\uD574 \uC8FC\uC138\uC694."),Re("keep","\uCD08\uC548 \uB0A8\uAE30\uACE0 \uAC77\uAE30",Ce,!0),Re("continueWriting","\uACC4\uC18D \uC4F0\uAE30",ke),Re("standalone","\uB3C5\uB9BD \uC81C\uC791\uC73C\uB85C \uC5F4\uAE30",()=>{let N=new URL(ga).origin===location.origin;Ve("\uAC19\uC740 \uD0ED\uC5D0\uC11C \uC774\uC5B4 \uC4F8\uAE4C\uC694?",N?"\uC774 \uCD08\uC548\uB9CC \uBCF5\uC0AC\uD574\uC694. \uC6D0\uBCF8\uC740 \uB0A8\uC544 \uC788\uACE0, \uC8FC\uC18C\uC5D0 \uD3B8\uC9C0\uB294 \uB123\uC9C0 \uC54A\uC544\uC694.":"\uC8FC\uC18C\uAC00 \uB2EC\uB77C \uCD08\uC548\uC740 \uC62E\uACA8\uC9C0\uC9C0 \uC54A\uC544\uC694."),N&&Re("copyDraft","\uC774 \uCD08\uC548 \uC774\uC5B4 \uC4F0\uAE30",()=>{Q.offer()?location.assign(ga):at("giftState").textContent="\uCD08\uC548\uC744 \uC62E\uAE38 \uC218 \uC5C6\uC5B4\uC694. \uC5EC\uAE30\uC5D0\uC11C \uACC4\uC18D \uC368 \uC8FC\uC138\uC694."},!0),Re("newGift","\uC0C8 \uD3B8\uC9C0\uB85C \uC5F4\uAE30",()=>location.assign(ga)),Re("stay","\uC5EC\uAE30\uC11C \uACC4\uC18D",ke)})}function E(){Q?.back()||(K>1?history.back():Ce())}g.oncancel=N=>{N.preventDefault(),E()};function ae(N){at("loom").hidden=!0,at("waiting").hidden=!1,at("retry").hidden=at("independent").hidden=!N,at("progress").textContent=N?"\uACF5\uBC29\uC774 \uB2A6\uC5B4\uC9C0\uACE0 \uC788\uC5B4\uC694.":"\uAC77\uB358 \uC790\uB9AC\uB97C \uAE30\uC5B5\uD588\uC5B4\uC694. \uACF5\uBC29\uC744 \uC5EC\uB294 \uC911\uC774\uC5D0\uC694."}async function V(N,A){g.open||(ge(),A||xe({id:"loading"}));let b=++W;te=N,clearTimeout(oe),ae(!1),oe=setTimeout(()=>{W===b&&!Q&&ae(!0)},3e3),at("retry").onclick=()=>{ce++,V(te,A)};try{let{mount:C}=await import(I_+(ce?"?retry="+ce:""));if(b!==W||!g.open)return;clearTimeout(oe),at("waiting").hidden=!0,at("loom").hidden=!1,Q=C(Am,v,{renderer:n,initial:A?.id==="loading"?null:A,preset:te,step:xe,back:E,leave:J,wear:D=>{Bc(D)&&it(D)}}),xe(A?.id==="preview"?A:Q.state(),!1)}catch{if(b!==W)return;clearTimeout(oe),v.replaceChildren(),ae(!0),at("progress").textContent="\uACF5\uBC29\uC744 \uC5F4 \uC218 \uC5C6\uC5B4\uC694. \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uAC70\uB098 \uB3C5\uB9BD \uC81C\uC791\uC744 \uC774\uC6A9\uD574 \uC8FC\uC138\uC694."}}at("retryExit").onclick=Ce,at("independent").onclick=()=>location.assign(ga);function Z(){I=0,_.stop(),at("skipWish").hidden=!0}function k(){Z(),ke(),V()}at("shop").onclick=at("nearby").onclick=k;function ie(){Ve("\uC0C1\uC0DD\uC758 \uC190\uC5D0 \uC18C\uC6D0 \uBE4C\uAE30","\uC774 \uC790\uB9AC\uC5D0\uC11C \uB098\uB9CC \uBCF4\uB294 \uC9E7\uC740 \uC5F0\uCD9C\uC774\uC5D0\uC694. \uC2E4\uC81C \uD558\uB298\uACFC \uC77C\uCD9C \uC2DC\uAC01\uC740 \uBC14\uB00C\uC9C0 \uC54A\uC544\uC694.");for(let[N,A]of[[2,"\uAC74\uAC15 \xB7 \uD559"],[5,"\uD589\uBCF5 \xB7 \uB9E4\uD654"],[10,"\uB3C4\uC804 \xB7 \uAE08\uBE5B"]])Re("wish"+N,A,()=>{Ve(A,"\uC120\uD0DD\uD55C \uC18C\uC6D0\uC740 \uB2E4\uB978 \uC0AC\uB78C\uC5D0\uAC8C \uC804\uB2EC\uB418\uC9C0 \uC54A\uC544\uC694."),Re("wishNow","\uC774 \uC18C\uC6D0 \uBE4C\uAE30",()=>{ke(),P&&(G=N,I=N,F=performance.now()+2700,_.play(N,r),at("skipWish").hidden=!1,matchMedia("(prefers-reduced-motion:reduce)").matches&&U())},!0),Re("chooseAgain","\uB2E4\uC2DC \uACE0\uB974\uAE30",ie),Re("quitWish","\uADF8\uB9CC\uB450\uAE30",ke),we=ie});Re("cancelWish","\uADF8\uB9CC\uB450\uAE30",ke)}function U(){Z(),Ve("\uC18C\uC6D0\uC744 \uB2F4\uC558\uC5B4\uC694.","\uC774 \uBCF5\uC744 \uB2F4\uC544 \uC0C8 \uD3B8\uC9C0\uB97C \uC2DC\uC791\uD574 \uBCF4\uC138\uC694. \uAE30\uC874 \uC120\uBB3C\uACFC \uCD08\uC548\uC740 \uADF8\uB300\uB85C\uC608\uC694."),Re("wishGift","\uC774 \uBCF5\uC73C\uB85C \uC0C8 \uC120\uBB3C \uB9CC\uB4E4\uAE30",()=>{ke(),V(G)},!0),Re("walkOn","\uACC4\uC18D \uAC77\uAE30",ke)}return at("wish").onclick=ie,at("skipWish").onclick=U,addEventListener("pagehide",ye),addEventListener("popstate",N=>{if(ke(),Z(),!e.active||!N.state?.editor||N.state.walk!==T||!Number.isInteger(N.state.depth)||N.state.depth<=0||N.state.depth>=history.length){Pe();return}K=N.state.depth,Q?Q.restore(N.state.editor):V(0,N.state.editor)}),a>0?it(a,!0):a<0?(Ve("\uC7A5\uC2DD\uC744 \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694.","\uADF8\uB0E5 \uAC77\uAC70\uB098 \uC6D0\uB798 \uC120\uBB3C\uC5D0\uC11C \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694."),Re("ignore",a===-2?"\uAE68\uB057\uD55C \uC8FC\uC18C\uB85C \uC5F4\uAE30":"\uADF8\uB0E5 \uAC77\uAE30",a===-2?()=>location.replace(location.pathname):ke,!0)):y&&(y.valid?Object.assign(h,{x:y.x,z:y.z,yaw:y.yaw,pitch:y.pitch}):fe("\uC6D0\uB798 \uC790\uB9AC\uAC00 \uB9C9\uD600 \uC548\uC804\uD55C \uC785\uC7A5\uC810\uC73C\uB85C \uB3CC\uC544\uC654\uC5B4\uC694."),w=y.wear,Fe(y.style),e.restore(y),i.restore(y),f(y.wide),M.editor&&Number.isInteger(M.depth)&&M.depth>0&&M.depth<history.length&&(K=M.depth,V(0,M.editor))),(N,A,b)=>{if(!e.active)return;let{x:C,z:D}=h,z=Math.hypot(C-23.95,D-42)<(S?3.6:3)&&D<45&&d.valid(C,D)&&d.sight(C,D,23.95-C,44.5-D)===1;S!==z&&(S=z,at("nearby").hidden=!S);let X=Math.hypot(C,D);if(P=(X>=6&&X<(P?10.5:10)||Math.hypot(C-78.8,D-1.8)<(P?3.5:3))&&d.valid(C,D),I&&!P?Z():I&&b>=F&&U(),at("wish").hidden=!P||!!I,_.tick(r,N,A),B?.(),w){let q=j();q!==x&&(at("scope").textContent=q,x=q),se&&!t.shared&&!t.ready&&fe("\uC5F0\uACB0\uC774 \uB04A\uACA8 \uBCF5\uC8FC\uBA38\uB2C8\uB97C \uB098\uB9CC \uBCF4\uAE30\uB85C \uBC14\uAFE8\uC5B4\uC694."),se=!!t.shared}}}var U_=Im(),Hc=document.querySelector("canvas"),xa=document.querySelector("main"),Dm=matchMedia("(pointer: coarse)").matches,An=Dm||navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4;function N_(){let i=new Pr({canvas:Hc,antialias:!An,powerPreference:"high-performance",alpha:!1});i.toneMapping=Xo;let e=new ii,t=new Vt(21,1,.08,2600),n=Yp(i,e,An),s=_p(),r=kp(e,An,n),o=Qp(e,r,An);for(let Ae of Hp)s.block(...Ae);let a=Cp(e,{round:s.round,block:()=>{}},An,n),l=Gp(e,()=>{},n,An),c=qp(e,n.sun,An,n.clock,a.field,n.skyCycle,n.solarRGB),u=Rp(Hc,s),f=u.p,h=document.querySelector("time"),d=document.querySelector("header span"),p,_=-1,m;function g(Ae){let Be=Math.floor(Ae/1e3);Be!==_&&(_=Be,h.textContent=Ih(Ae,!0),(!p||Pc(Ae)!==p.day)&&(p=Lh(Ae),d.textContent=`\uC77C\uCD9C ${Ph(p.rise)} \xB7 \uC77C\uBAB0 ${Ph(p.set)}`))}let v=Date.now();g(v);let M=v>p.set?Lh(v+Yn).rise:p.rise,y=v<=M+45*6e4?yp(Lc(M).yaw):zs,T=s.valid(y.x,y.z)?y:zs;Object.assign(f,T);let w=_m(e,u,T),x=wm(e,u,w,An),S=!1,P=Jp(i,e,t,c.sea,An),I=Zp(i,e,c.sky,An,c.sea),F=Tm(An),B=0,O=0,G=1,ne=!1,se=!1,W=-1,Q=[],K=0,re=21,oe=54,ce,be;function te(){let Ae=K*K*(3-2*K),Be=ce??(w.active?w.third?oe:re+(oe-re)*Ae:45+(oe-54)*.55);Be!==t.fov&&(t.fov=Be,t.updateProjectionMatrix())}function pe(){if(S)return;let Ae=innerWidth,Be=innerHeight;if(!Ae||!Be)return;t.aspect=Ae/Be;let Fe=bt.smoothstep(1.2-Ae/Be,0,.65);re=21+15*Fe,oe=54+10*Fe,te(),t.updateProjectionMatrix();let ke=Math.min(An?1.85:1.6,devicePixelRatio,Math.sqrt((An?104e4:245e4)/(Ae*Be)))*G;i.setSize(Math.round(Ae*ke),Math.round(Be*ke),!1)}addEventListener("resize",pe),pe();let we=()=>{B=0,F.reset()};document.addEventListener("visibilitychange",we),addEventListener("pageshow",we),Hc.addEventListener("webglcontextlost",Ae=>{Ae.preventDefault(),ne=!0,u.clear(),xa.textContent="\uADF8\uB798\uD53D \uC5F0\uACB0\uC744 \uBCF5\uAD6C\uD558\uB294 \uC911\uC785\uB2C8\uB2E4."}),Hc.addEventListener("webglcontextrestored",()=>{P.reset(),pe(),W=O+1,ne=!1,we(),xa.textContent=""});let fe=Lm({walker:u,view:w,square:x,renderer:i,scene:e,camera:t,low:An,transfer:U_,getWide:()=>K,setWide:Ae=>K=Ae,pause(){S=!0,i.setAnimationLoop(null)},resume(){S=!1,pe(),we(),i.setAnimationLoop(ye)}});function ye(Ae){if(S||ne||document.hidden)return;let Be=Date.now(),Fe=!B||Math.abs(Be-m)>1500,ke=B?Math.min(.1,(Ae-B)/1e3):0;B=Ae,m=Be,g(Be);let Ve=be??Be%24e5/1e3;if(u.advance(ke),u.moved&&K<1&&(K=Math.min(1,K+ke/.88)),te(),n.update(Be,Ve,G,Fe),w.follow(t,n.sun,ke,Ae/1e3),t.updateMatrixWorld(),x.tick(t,n.sun,ke,Ae,G),fe(ke,Ve,Ae),c(Ve,t,G),a(Ve,t,G),o(Ve),I(Be,Fe,G),P(Ae,G),i.render(e,t),O||(xa.textContent="",document.body.classList.add("ready"),document.querySelector("small").textContent=Dm?"\uC67C\uCABD \uD328\uB4DC\uB85C \uC774\uB3D9 \xB7 \uD654\uBA74\uC744 \uBC00\uC5B4 \uB458\uB7EC\uBCF4\uAE30":"W A S D \uB610\uB294 \uBC29\uD5A5\uD0A4\uB85C \uAC77\uAE30\u3000\xB7\u3000\uB4DC\uB798\uADF8\uB85C \uB458\uB7EC\uBCF4\uAE30"),O===1)i.initTexture(a.deck.material.map),i.compileAsync(a.deck,t,e);else if(O>1&&!se){let Re=l.next();se=Re.done,se&&(i.shadowMap.needsUpdate=!0,W=O+1,Q=[...Re.value,a.canopy,a.bark])}else O===W?i.compileAsync(e,t):se&&O>W&&O<=W+Q.length&&i.initTexture(Q[O-W-1]);O++,O>15&&ke>0&&F.measure(ke*1e3)&&(G=F.scale,pe())}navigator.webdriver&&(window.__homi={p:f,nav:s,view:w,square:x,renderer:i,scene:e,camera:t,walker:u,sun:n.sun,get wallTime(){return m},get frames(){return O},get complete(){return se},get quality(){return G},review(Ae,Be){ce=Ae,be=Be,te()}}),S||i.setAnimationLoop(ye)}try{N_()}catch(i){console.error(i),xa.textContent="3D \uC7A5\uBA74\uC744 \uC5F4\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. WebGL 2\uC640 \uD558\uB4DC\uC6E8\uC5B4 \uAC00\uC18D\uC774 \uCF1C\uC9C4 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.",Pm(xa)}
